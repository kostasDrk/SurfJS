{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.HTMLCanvasElement){
		/** https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL **/
		let _HTMLCanvasElement_toDataURL = HTMLCanvasElement.prototype.toDataURL;
		HTMLCanvasElement.prototype.toDataURL = function(){
			return _HTMLCanvasElement_toDataURL.apply(this, arguments);
		}
		SURF.registerPatch(HTMLCanvasElement.prototype.toDataURL, _HTMLCanvasElement_toDataURL);

		/** https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob **/
		let _HTMLCanvasElement_toBlob = HTMLCanvasElement.prototype.toBlob;
		HTMLCanvasElement.prototype.toBlob = function(){
			return _HTMLCanvasElement_toBlob.apply(this, arguments);
		}
		SURF.registerPatch(HTMLCanvasElement.prototype.toBlob, _HTMLCanvasElement_toBlob);
	}

	if(window.CanvasRenderingContext2D){
		/** https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData **/
		let _canvasRenderingContext2D_getImageData = CanvasRenderingContext2D.prototype.getImageData;
		CanvasRenderingContext2D.prototype.getImageData = function(){
			return _canvasRenderingContext2D_getImageData.apply(this, arguments);
		}
		SURF.registerPatch(CanvasRenderingContext2D.prototype.getImageData, _canvasRenderingContext2D_getImageData);

		/** https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText **/
		let _canvasRenderingContext2D_measureText = CanvasRenderingContext2D.prototype.measureText;
		CanvasRenderingContext2D.prototype.measureText = function(){
			return _canvasRenderingContext2D_measureText.apply(this, arguments);
		}
		SURF.registerPatch(CanvasRenderingContext2D.prototype.measureText, _canvasRenderingContext2D_measureText);
	}

	if(window.OffscreenCanvas){
		let _offscreenCanvas_proto = OffscreenCanvas.prototype;
		let _offscreenCanvas_constructor = OffscreenCanvas.prototype.constructor;
		OffscreenCanvas = function(){
			return new _offscreenCanvas_constructor(...arguments);
		}
		_offscreenCanvas_proto.constructor = OffscreenCanvas;
		OffscreenCanvas.prototype = _offscreenCanvas_proto;
		Object.setPrototypeOf(OffscreenCanvas, _offscreenCanvas_constructor);
		SURF.registerPatch(OffscreenCanvas.prototype.constructor, _offscreenCanvas_constructor);
		SURF.registerPatch(OffscreenCanvas, _offscreenCanvas_constructor);
	}

	WebGLRenderingContext.prototype.getParameter
	if(window.WebGLRenderingContext){
		/** https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getParameter **/
		let _webGLRenderingContext_getParameter = WebGLRenderingContext.prototype.getParameter;
		WebGLRenderingContext.prototype.getParameter = function(){
			return _webGLRenderingContext_getParameter.apply(this, arguments);
		}
		SURF.registerPatch(WebGLRenderingContext.prototype.getParameter, _webGLRenderingContext_getParameter);

		/** https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getSupportedExtensions **/
		/** https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info **/
		let _webGLRenderingContext_getSupportedExtensions = WebGLRenderingContext.prototype.getSupportedExtensions;
		WebGLRenderingContext.prototype.getSupportedExtensions = function(){
			return _webGLRenderingContext_getSupportedExtensions.apply(this, arguments);
		}
		SURF.registerPatch(WebGLRenderingContext.prototype.getSupportedExtensions, _webGLRenderingContext_getSupportedExtensions);

		/** https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getExtension **/
		/** https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info **/
		let _webGLRenderingContext_getExtension = WebGLRenderingContext.prototype.getExtension;
		WebGLRenderingContext.prototype.getExtension = function(){
			return _webGLRenderingContext_getExtension.apply(this, arguments);
		}
		SURF.registerPatch(WebGLRenderingContext.prototype.getExtension, _webGLRenderingContext_getExtension);

		/** https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/readPixels **/
		let _webGLRenderingContext_readPixels = WebGLRenderingContext.prototype.readPixels;
		WebGLRenderingContext.prototype.readPixels = function(){
			return _webGLRenderingContext_readPixels.apply(this, arguments);
		}
		SURF.registerPatch(WebGLRenderingContext.prototype.readPixels, _webGLRenderingContext_readPixels);
	}

	if(window.WebGL2RenderingContext){
		/** Extension to WebGL1: https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext **/
		let _webGLRenderingContext_getParameter = WebGL2RenderingContext.prototype.getParameter;
		WebGL2RenderingContext.prototype.getParameter = function(){
			return _webGLRenderingContext_getParameter.apply(this, arguments);
		}
		SURF.registerPatch(WebGL2RenderingContext.prototype.getParameter, _webGLRenderingContext_getParameter);

		let _webGLRenderingContext_getSupportedExtensions = WebGL2RenderingContext.prototype.getSupportedExtensions;
		WebGL2RenderingContext.prototype.getSupportedExtensions = function(){
			return _webGLRenderingContext_getSupportedExtensions.apply(this, arguments);
		}
		SURF.registerPatch(WebGL2RenderingContext.prototype.getSupportedExtensions, _webGLRenderingContext_getSupportedExtensions);

		let _webGLRenderingContext_getExtension = WebGL2RenderingContext.prototype.getExtension;
		WebGL2RenderingContext.prototype.getExtension = function(){
			return _webGLRenderingContext_getExtension.apply(this, arguments);
		}
		SURF.registerPatch(WebGL2RenderingContext.prototype.getExtension, _webGLRenderingContext_getExtension);

		let _webGLRenderingContext_readPixels = WebGL2RenderingContext.prototype.readPixels;
		WebGL2RenderingContext.prototype.readPixels = function(){
			return _webGLRenderingContext_readPixels.apply(this, arguments);
		}
		SURF.registerPatch(WebGL2RenderingContext.prototype.readPixels, _webGLRenderingContext_readPixels);
	}

	if(window.GPUDevice){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/label **/
		let _gpuDevice_label_get = Object.getOwnPropertyDescriptor(GPUDevice.prototype, "label").get;
		Object.defineProperty(GPUDevice.prototype, "label", {
			get: function(){
				return _gpuDevice_label_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUDevice.prototype, "label").get, _gpuDevice_label_get);
	}

	if(window.GPUAdapterInfo){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/architecture **/
		let _gpuAdapterInfo_architecture_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "architecture").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "architecture", {
			get: function(){
				return _gpuAdapterInfo_architecture_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "architecture").get, _gpuAdapterInfo_architecture_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/description **/
		let _gpuAdapterInfo_description_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "description").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "description", {
			get: function(){
				return _gpuAdapterInfo_description_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "description").get, _gpuAdapterInfo_description_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/device **/
		let _gpuAdapterInfo_device_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "device").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "device", {
			get: function(){
				return _gpuAdapterInfo_device_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "device").get, _gpuAdapterInfo_device_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/isFallbackAdapter **/
		let _gpuAdapterInfo_isFallbackAdapter_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "isFallbackAdapter").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "isFallbackAdapter", {
			get: function(){
				return _gpuAdapterInfo_isFallbackAdapter_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "isFallbackAdapter").get, _gpuAdapterInfo_isFallbackAdapter_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/subgroupMaxSize **/
		let _gpuAdapterInfo_subgroupMaxSize_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "subgroupMaxSize").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "subgroupMaxSize", {
			get: function(){
				return _gpuAdapterInfo_subgroupMaxSize_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "subgroupMaxSize").get, _gpuAdapterInfo_subgroupMaxSize_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/subgroupMinSize **/
		let _gpuAdapterInfo_subgroupMinSize_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "subgroupMinSize").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "subgroupMinSize", {
			get: function(){
				return _gpuAdapterInfo_subgroupMinSize_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "subgroupMinSize").get, _gpuAdapterInfo_subgroupMinSize_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/vendor **/
		let _gpuAdapterInfo_vendor_get = Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "vendor").get;
		Object.defineProperty(GPUAdapterInfo.prototype, "vendor", {
			get: function(){
				return _gpuAdapterInfo_vendor_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUAdapterInfo.prototype, "vendor").get, _gpuAdapterInfo_vendor_get);
	}

	if(window.GPUSupportedFeatures){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUSupportedFeatures **/
		let _GPUSupportedFeatures_size_get = Object.getOwnPropertyDescriptor(GPUSupportedFeatures.prototype, "size").get;
		Object.defineProperty(GPUSupportedFeatures.prototype, "size", {
			get: function(){
				return _GPUSupportedFeatures_size_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUSupportedFeatures.prototype, "size").get, _GPUSupportedFeatures_size_get);

		let _gpuSupportedFeatures_has = GPUSupportedFeatures.prototype.has;
		GPUSupportedFeatures.prototype.has = function(){
			return _gpuSupportedFeatures_has.apply(this, arguments);
		}
		SURF.registerPatch(GPUSupportedFeatures.prototype.has, _gpuSupportedFeatures_has);

		let _gpuSupportedFeatures_values = GPUSupportedFeatures.prototype.values;
		GPUSupportedFeatures.prototype.values = function(){ // return Iterator.from(new Set());
			return _gpuSupportedFeatures_values.apply(this, arguments);
		}
		SURF.registerPatch(GPUSupportedFeatures.prototype.values, _gpuSupportedFeatures_values);

		let _gpuSupportedFeatures_keys = GPUSupportedFeatures.prototype.keys;
		GPUSupportedFeatures.prototype.keys = function(){ // return Iterator.from(new Set());
			return _gpuSupportedFeatures_keys.apply(this, arguments);
		}
		SURF.registerPatch(GPUSupportedFeatures.prototype.keys, _gpuSupportedFeatures_keys);

		let _gpuSupportedFeatures_entries = GPUSupportedFeatures.prototype.entries;
		GPUSupportedFeatures.prototype.entries = function(){ // return Iterator.from(new Set());
			return _gpuSupportedFeatures_entries.apply(this, arguments);
		}
		SURF.registerPatch(GPUSupportedFeatures.prototype.entries, _gpuSupportedFeatures_entries);

		let _gpuSupportedFeatures_forEach = GPUSupportedFeatures.prototype.forEach;
		GPUSupportedFeatures.prototype.forEach = function(){ // return
			return _gpuSupportedFeatures_forEach.apply(this, arguments);
		}
		SURF.registerPatch(GPUSupportedFeatures.prototype.forEach, _gpuSupportedFeatures_forEach);
	}

	if(window.GPUSupportedLimits){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUSupportedLimits **/
		let limits = ["maxTextureDimension1D", "maxTextureDimension2D", "maxTextureDimension3D", "maxTextureArrayLayers", "maxBindGroups", "maxBindingsPerBindGroup", "maxDynamicUniformBuffersPerPipelineLayout", "maxDynamicStorageBuffersPerPipelineLayout", "maxSampledTexturesPerShaderStage", "maxSamplersPerShaderStage", "maxStorageBuffersInFragmentStage", "maxStorageBuffersInVertexStage", "maxStorageBuffersPerShaderStage", "maxStorageTexturesInFragmentStage", "maxStorageTexturesInVertexStage", "maxStorageTexturesPerShaderStage", "maxUniformBuffersPerShaderStage", "maxUniformBufferBindingSize", "maxStorageBufferBindingSize", "minUniformBufferOffsetAlignment", "minStorageBufferOffsetAlignment", "maxVertexBuffers", "maxBufferSize", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxInterStageShaderComponents", "maxInterStageShaderVariables", "maxColorAttachments", "maxColorAttachmentBytesPerSample", "maxComputeWorkgroupStorageSize", "maxComputeInvocationsPerWorkgroup", "maxComputeWorkgroupSizeX", "maxComputeWorkgroupSizeY", "maxComputeWorkgroupSizeZ", "maxComputeWorkgroupsPerDimension"];
		for(let limit of limits){
			let _gpuSupportedLimits_limit_get = Object.getOwnPropertyDescriptor(GPUSupportedLimits.prototype, limit)?.get;
			if(_gpuSupportedLimits_limit_get){
				Object.defineProperty(GPUSupportedLimits.prototype, limit, {
					get: function(){
						return _gpuSupportedLimits_limit_get.apply(this);
					},
					configurable: true, enumerable: true
				});
				SURF.registerPatch(Object.getOwnPropertyDescriptor(GPUSupportedLimits.prototype, limit).get, _gpuSupportedLimits_limit_get);
			}
		}
	}

}