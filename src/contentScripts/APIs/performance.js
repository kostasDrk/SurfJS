{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.PerformanceEntry){
		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEntry/duration **/
		let _performanceEntry_duration_get = Object.getOwnPropertyDescriptor(PerformanceEntry.prototype, "duration").get;
		Object.defineProperty(PerformanceEntry.prototype, "duration", {
			get: function(){
				return _performanceEntry_duration_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformanceEntry.prototype, "duration").get, _performanceEntry_duration_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEntry/startTime **/
		let _performanceEntry_startTime_get = Object.getOwnPropertyDescriptor(PerformanceEntry.prototype, "startTime").get;
		Object.defineProperty(PerformanceEntry.prototype, "startTime", {
			get: function(){
				return _performanceEntry_startTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformanceEntry.prototype, "startTime").get, _performanceEntry_startTime_get);
	}

	if(window.PerformanceEventTiming){
		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming/processingStart **/
		let _performanceEventTiming_processingStart_get = Object.getOwnPropertyDescriptor(PerformanceEventTiming.prototype, "processingStart").get;
		Object.defineProperty(PerformanceEventTiming.prototype, "processingStart", {
			get: function(){
				return _performanceEventTiming_processingStart_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformanceEventTiming.prototype, "processingStart").get, _performanceEventTiming_processingStart_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming/processingEnd **/
		let _performanceEventTiming_processingEnd_get = Object.getOwnPropertyDescriptor(PerformanceEventTiming.prototype, "processingEnd").get;
		Object.defineProperty(PerformanceEventTiming.prototype, "processingEnd", {
			get: function(){
				return _performanceEventTiming_processingEnd_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformanceEventTiming.prototype, "processingEnd").get, _performanceEventTiming_processingEnd_get);
	}

	if(window.LargestContentfulPaint){
		/** https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint/renderTime **/
		let _largestContentfulPaint_renderTime_get = Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "renderTime").get;
		Object.defineProperty(LargestContentfulPaint.prototype, "renderTime", {
			get: function(){
				return _largestContentfulPaint_renderTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "renderTime").get, _largestContentfulPaint_renderTime_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint/loadTime **/
		let _largestContentfulPaint_loadTime_get = Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "loadTime").get;
		Object.defineProperty(LargestContentfulPaint.prototype, "loadTime", {
			get: function(){
				return _largestContentfulPaint_loadTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "loadTime").get, _largestContentfulPaint_loadTime_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint/paintTime **/
		let _largestContentfulPaint_paintTime_get = Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "paintTime").get;
		Object.defineProperty(LargestContentfulPaint.prototype, "paintTime", {
			get: function(){
				return _largestContentfulPaint_paintTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "paintTime").get, _largestContentfulPaint_paintTime_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint/presentationTime **/
		let _largestContentfulPaint_presentationTime_get = Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "presentationTime").get;
		Object.defineProperty(LargestContentfulPaint.prototype, "presentationTime", {
			get: function(){
				return _largestContentfulPaint_presentationTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(LargestContentfulPaint.prototype, "presentationTime").get, _largestContentfulPaint_presentationTime_get);
	}

	if(window.PerformancePaintTiming){
		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformancePaintTiming/paintTime **/
		let _performancePaintTiming_paintTime_get = Object.getOwnPropertyDescriptor(PerformancePaintTiming.prototype, "paintTime").get;
		Object.defineProperty(PerformancePaintTiming.prototype, "paintTime", {
			get: function(){
				return _performancePaintTiming_paintTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformancePaintTiming.prototype, "paintTime").get, _performancePaintTiming_paintTime_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/PerformancePaintTiming/presentationTime **/
		let _performancePaintTiming_presentationTime_get = Object.getOwnPropertyDescriptor(PerformancePaintTiming.prototype, "presentationTime").get;
		Object.defineProperty(PerformancePaintTiming.prototype, "presentationTime", {
			get: function(){
				return _performancePaintTiming_presentationTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(PerformancePaintTiming.prototype, "presentationTime").get, _performancePaintTiming_presentationTime_get);
	}

	if(window.NetworkInformation){
		/** https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/downlink **/
		let _networkInformation_downlink_get = Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "downlink").get;
		Object.defineProperty(NetworkInformation.prototype, "downlink", {
			get: function(){
				return _networkInformation_downlink_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "downlink").get, _networkInformation_downlink_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/downlinkMax **/
		let _networkInformation_downlinkMax_get = Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "downlinkMax")?.get;
		if(_networkInformation_downlinkMax_get){
			Object.defineProperty(NetworkInformation.prototype, "downlinkMax", {
				get: function(){
					return _networkInformation_downlinkMax_get.apply(this);
				},
				configurable: true, enumerable: true
			});
			SURF.registerPatch(Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "downlinkMax").get, _networkInformation_downlinkMax_get);
		}

		/** https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/effectiveType **/
		let _networkInformation_effectiveType_get = Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "effectiveType").get;
		Object.defineProperty(NetworkInformation.prototype, "effectiveType", {
			get: function(){
				return _networkInformation_effectiveType_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "effectiveType").get, _networkInformation_effectiveType_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/rtt **/
		let _networkInformation_rtt_get = Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "rtt").get;
		Object.defineProperty(NetworkInformation.prototype, "rtt", {
			get: function(){
				return _networkInformation_rtt_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(NetworkInformation.prototype, "rtt").get, _networkInformation_rtt_get);
	}
}