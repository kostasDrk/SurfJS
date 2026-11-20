{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.Navigator){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgent **/
		let _navigator_userAgent_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "userAgent").get;
		Object.defineProperty(Navigator.prototype, "userAgent", {
			get: function(){
				return _navigator_userAgent_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "userAgent").get, _navigator_userAgent_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData **/
		let _navigator_userAgentData_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "userAgentData").get;
		Object.defineProperty(Navigator.prototype, "userAgentData", {
			get: function(){
				return _navigator_userAgentData_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "userAgentData").get, _navigator_userAgentData_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/platform **/
		let _navigator_platform_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "platform").get;
		Object.defineProperty(Navigator.prototype, "platform", {
			get: function(){
				return _navigator_platform_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "platform").get, _navigator_platform_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vendor **/
		let _navigator_vendor_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "vendor").get;
		Object.defineProperty(Navigator.prototype, "vendor", {
			get: function(){
				return _navigator_vendor_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "vendor").get, _navigator_vendor_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/appVersion **/
		let _navigator_appVersion_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "appVersion").get;
		Object.defineProperty(Navigator.prototype, "appVersion", {
			get: function(){
				return _navigator_appVersion_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "appVersion").get, _navigator_appVersion_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/language **/
		let _navigator_language_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "language").get;
		Object.defineProperty(Navigator.prototype, "language", {
			get: function(){
				return _navigator_language_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "language").get, _navigator_language_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/languages **/
		let _navigator_languages_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "languages").get;
		Object.defineProperty(Navigator.prototype, "languages", {
			get: function(){
				return _navigator_languages_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "languages").get, _navigator_languages_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency **/
		let _navigator_hardwareConcurrency_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "hardwareConcurrency").get;
		Object.defineProperty(Navigator.prototype, "hardwareConcurrency", {
			get: function(){
				return _navigator_hardwareConcurrency_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "hardwareConcurrency").get, _navigator_hardwareConcurrency_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory **/
		let _navigator_deviceMemory_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "deviceMemory").get;
		Object.defineProperty(Navigator.prototype, "deviceMemory", {
			get: function(){
				return _navigator_deviceMemory_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "deviceMemory").get, _navigator_deviceMemory_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/maxTouchPoints **/
		let _navigator_maxTouchPoints_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "maxTouchPoints").get;
		Object.defineProperty(Navigator.prototype, "maxTouchPoints", {
			get: function(){
				return _navigator_maxTouchPoints_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "maxTouchPoints").get, _navigator_maxTouchPoints_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/pdfViewerEnabled **/
		let _navigator_pdfViewerEnabled_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "pdfViewerEnabled").get;
		Object.defineProperty(Navigator.prototype, "pdfViewerEnabled", {
			get: function(){
				return _navigator_pdfViewerEnabled_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "pdfViewerEnabled").get, _navigator_pdfViewerEnabled_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/plugins **/
		let _navigator_plugins_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "plugins").get;
		Object.defineProperty(Navigator.prototype, "plugins", {
			get: function(){
				return _navigator_plugins_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "plugins").get, _navigator_plugins_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/mimeTypes **/
		let _navigator_mimeTypes_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "mimeTypes").get;
		Object.defineProperty(Navigator.prototype, "mimeTypes", {
			get: function(){
				return _navigator_mimeTypes_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "mimeTypes").get, _navigator_mimeTypes_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/webdriver **/
		let _navigator_webdriver_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "webdriver").get;
		Object.defineProperty(Navigator.prototype, "webdriver", {
			get: function(){
				return _navigator_webdriver_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "webdriver").get, _navigator_webdriver_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/gpu **/
		let _navigator_gpu_get = Object.getOwnPropertyDescriptor(Navigator.prototype, "gpu").get;
		Object.defineProperty(Navigator.prototype, "gpu", {
			get: function(){
				return _navigator_gpu_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Navigator.prototype, "gpu").get, _navigator_gpu_get);
	}

	if(window.Screen){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/width **/
		let _screen_width_get = Object.getOwnPropertyDescriptor(Screen.prototype, "width").get;
		Object.defineProperty(Screen.prototype, "width", {
			get: function(){
				return _screen_width_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "width").get, _screen_width_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/height **/
		let _screen_height_get = Object.getOwnPropertyDescriptor(Screen.prototype, "height").get;
		Object.defineProperty(Screen.prototype, "height", {
			get: function(){
				return _screen_height_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "height").get, _screen_height_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/availWidth **/
		let _screen_availWidth_get = Object.getOwnPropertyDescriptor(Screen.prototype, "availWidth").get;
		Object.defineProperty(Screen.prototype, "availWidth", {
			get: function(){
				return _screen_availWidth_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "availWidth").get, _screen_availWidth_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/availHeight **/
		let _screen_availHeight_get = Object.getOwnPropertyDescriptor(Screen.prototype, "availHeight").get;
		Object.defineProperty(Screen.prototype, "availHeight", {
			get: function(){
				return _screen_availHeight_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "availHeight").get, _screen_availHeight_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/colorDepth **/
		let _screen_colorDepth_get = Object.getOwnPropertyDescriptor(Screen.prototype, "colorDepth").get;
		Object.defineProperty(Screen.prototype, "colorDepth", {
			get: function(){
				return _screen_colorDepth_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "colorDepth").get, _screen_colorDepth_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Screen/pixelDepth **/
		let _screen_pixelDepth_get = Object.getOwnPropertyDescriptor(Screen.prototype, "pixelDepth").get;
		Object.defineProperty(Screen.prototype, "pixelDepth", {
			get: function(){
				return _screen_pixelDepth_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Screen.prototype, "pixelDepth").get, _screen_pixelDepth_get);
	}

	
	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/innerWidth **/
	let _window_innerWidth_get = Object.getOwnPropertyDescriptor(window, "innerWidth").get;
	Object.defineProperty(window, "innerWidth", {
		get: function(){
			return _window_innerWidth_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "innerWidth").get, _window_innerWidth_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/innerHeight **/
	let _window_innerHeight_get = Object.getOwnPropertyDescriptor(window, "innerHeight").get;
	Object.defineProperty(window, "innerHeight", {
		get: function(){
			return _window_innerHeight_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "innerHeight").get, _window_innerHeight_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/outerWidth **/
	let _window_outerWidth_get = Object.getOwnPropertyDescriptor(window, "outerWidth").get;
	Object.defineProperty(window, "outerWidth", {
		get: function(){
			return _window_outerWidth_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "outerWidth").get, _window_outerWidth_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/outerHeight **/
	let _window_outerHeight_get = Object.getOwnPropertyDescriptor(window, "outerHeight").get;
	Object.defineProperty(window, "outerHeight", {
		get: function(){
			return _window_outerHeight_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "outerHeight").get, _window_outerHeight_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio **/
	let _window_devicePixelRatio_get = Object.getOwnPropertyDescriptor(window, "devicePixelRatio").get;
	Object.defineProperty(window, "devicePixelRatio", {
		get: function(){
			return _window_devicePixelRatio_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "devicePixelRatio").get, _window_devicePixelRatio_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/screenX **/
	let _window_screenX_get = Object.getOwnPropertyDescriptor(window, "screenX").get;
	Object.defineProperty(window, "screenX", {
		get: function(){
			return _window_screenX_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "screenX").get, _window_screenX_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/screenY **/
	let _window_screenY_get = Object.getOwnPropertyDescriptor(window, "screenY").get;
	Object.defineProperty(window, "screenY", {
		get: function(){
			return _window_screenY_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "screenY").get, _window_screenY_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/visualViewport **/
	let _window_visualViewport_get = Object.getOwnPropertyDescriptor(window, "visualViewport").get;
	Object.defineProperty(window, "visualViewport", {
		get: function(){
			return _window_visualViewport_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(window, "visualViewport").get, _window_visualViewport_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia **/
	if(window.matchMedia){
		let _window_matchMedia = matchMedia;
		matchMedia = function(){
			return _window_matchMedia.apply(this, arguments);
		}
		SURF.registerPatch(matchMedia, _window_matchMedia);
	}
	
	if(window.Date){
		/** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date **/
		let _date_proto = Date.prototype;
		let _date_constructor = Date.prototype.constructor;
		Date = function(){
			return new _date_constructor(...arguments);
		}
		_date_proto.constructor = Date;
		Date.prototype = _date_proto;
		Object.setPrototypeOf(Date, _date_constructor);
		SURF.registerPatch(Date.prototype.constructor, _date_constructor);
		SURF.registerPatch(Date, _date_constructor);

		/** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset **/
		let _date_getTimezoneOffset = Date.prototype.getTimezoneOffset;
		Date.prototype.getTimezoneOffset = function(){
			return _date_getTimezoneOffset.apply(this, arguments);
		}
		SURF.registerPatch(Date.prototype.getTimezoneOffset, _date_getTimezoneOffset);
	}

	if(window.Performance){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Performance/now **/
		let _performance_now = Performance.prototype.now;
		Performance.prototype.now = function(){
			return _performance_now.apply(this, arguments);
		}
		SURF.registerPatch(Performance.prototype.now, _performance_now);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Performance/timeOrigin **/
		let _performance_timeOrigin_get = Object.getOwnPropertyDescriptor(Performance.prototype, "timeOrigin").get;
		Object.defineProperty(Performance.prototype, "timeOrigin", {
			get: function(){
				return _performance_timeOrigin_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Performance.prototype, "timeOrigin").get, _performance_timeOrigin_get);
	}
}