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

	}

	if(window.GPUAdapter && GPUAdapter.prototype.requestAdapterInfo){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapter/requestAdapterInfo **/
		let _GPUAdapter_requestAdapterInfo = GPUAdapter.prototype.requestAdapterInfo;
		GPUAdapter.prototype.requestAdapterInfo = function(){
			return _GPUAdapter_requestAdapterInfo.apply(this, arguments);
		}
		SURF.registerPatch(GPUAdapter.prototype.requestAdapterInfo, _GPUAdapter_requestAdapterInfo);
	}

	if(window.GPUAdapterInfo){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/architecture **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/description **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/device **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/isFallbackAdapter **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/subgroupMaxSize **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/subgroupMinSize **/

		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapterInfo/vendor **/
	}

	if(window.GPUSupportedFeatures){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUSupportedFeatures **/

	}

	if(window.GPUSupportedLimits){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GPUSupportedLimits **/
	}

}