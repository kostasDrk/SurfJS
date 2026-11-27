var excludePatterns;
let init = async function(){
	excludePatterns = [];
	let configs = await browser.storage.local.get(null); // Get all domain configs
	for(let host of Object.keys(configs)){
		setExcludePattersFromConfig(host, configs[host]);
		setUserScriptConfigs(host, configs[host]);
	}
	
	setContentScripts();
}

let setExcludePattersFromConfig = function(host, config){
	let hostPattern = `*://${host}/*`;

	if(config["disabled"]){
		excludePatterns.push(hostPattern); // Exclude entire host
		return; // No need to check for specific URLs
	}

	if("disabledPages" in config){
		for(let url of config["disabledPages"]){
			excludePatterns.push(`*://${url}`); // Exclude specific URLs
			excludePatterns.push(`*://${url}\?*`); // Account for URL parameters
			excludePatterns.push(`*://${url}#*`); // and fragments
		}
	}
}

let setUserScriptConfigs = async function(host, config){
	/**
	 * Register a dynamic user script carrying the given host's configuration. This is needed *only* for fine-grained, script-specific
	 * configurations (e.g., allow `example.com/tracker.js` to call `fetch`). Whitelisting entire domains or pages does not need this feature.
	 * Only possible if the `Allow User Scripts` toggle has been turned on.
	 **/
	if(browser.userScripts){ // Only if user scripts are allowed
		try{ await browser.userScripts.unregister({ids: [host]}); } // First remove previous config-carrying user script for given domain (if any)
		catch(e){ }

		browser.userScripts.register([{
			"id": host,
			"js": [{code: `surfConfig = ${JSON.stringify(config)}`}], // Add config as global variable -- will be removed by MAIN world content scripts *before* any page code executes
			"matches": [`*://${host}/*`], // Register only for given host
			"excludeMatches" : excludePatterns, // Don't inject in pages/domains that are whitelisted entirely
			"runAt" : "document_start",
			"allFrames" : true,
			"world" : "MAIN"
		}]);
	} else console.warn("userScripts API is not permitted.");
}

let setContentScripts = async function(){
	let registeredContentScripts = await browser.scripting.getRegisteredContentScripts();

	let setContentScriptsFunc;
	if(registeredContentScripts.length) setContentScriptsFunc = browser.scripting.updateContentScripts; // Alredy registered; update
	else setContentScriptsFunc = browser.scripting.registerContentScripts; // Initial registration

	await setContentScriptsFunc([{ // Initialization + sAPI generation in ISOLATED world
		"id" : "init",
		"js" : ["contentScripts/core/init.js"],
		"matches" : ["<all_urls>"],
		"excludeMatches" : excludePatterns,
		"runAt" : "document_start",
		"allFrames" : true,
		"matchOriginAsFallback" : true,
		"world" : "ISOLATED"
	}]);

	await setContentScriptsFunc([{ // In-page initialization + surrogate APIs in MAIN world
		"id" : "main",
		"js" : ["contentScripts/core/surf.js", "contentScripts/core/API_refs.js",
			"contentScripts/APIs/cookies.js", "contentScripts/APIs/storage.js", "contentScripts/APIs/requests.js",
			"contentScripts/APIs/staticFingerprinting.js", "contentScripts/APIs/fontFingerprinting.js",
			"contentScripts/APIs/graphicsFingerprinting.js", "contentScripts/APIs/hardwareFingerprinting.js",
			"contentScripts/APIs/geolocation.js", "contentScripts/APIs/sensors.js", "contentScripts/APIs/performance.js"],
		"matches" : ["<all_urls>"],
		"excludeMatches" : excludePatterns,
		"runAt" : "document_start",
		"allFrames" : true,
		"matchOriginAsFallback" : true,
		"world" : "MAIN"
	}]);

	await setContentScriptsFunc([{ // In-page cleanup in ISOLATED world
		"id" : "cleanup",
		"js" : ["contentScripts/core/cleanup.js"],
		"runAt" : "document_start",
		"matches" : ["<all_urls>"],
		"excludeMatches" : excludePatterns,
		"allFrames" : true,
		"matchOriginAsFallback" : true,
		"world" : "ISOLATED"
	}]);
}

browser.runtime.onStartup.addListener(async function(){ init(); }); // Set `excludePatterns` and initialize content scripts accordingly on startup,
browser.runtime.onInstalled.addListener(async function(){ init(); }); // when installed / reloaded,
browser.storage.local.onChanged.addListener(async function(){ init(); }); // and when a config is changed from the popup or a settings page