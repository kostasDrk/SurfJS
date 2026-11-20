{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	/** https://developer.mozilla.org/en-US/docs/Web/API/Document/fonts **/
	let _document_fonts_get = Object.getOwnPropertyDescriptor(Document.prototype, "fonts").get;
	Object.defineProperty(Document.prototype, "fonts", {
		get: function(){
			return _document_fonts_get.apply(this);
		},
		configurable: true, enumerable: true
	});
	SURF.registerPatch(Object.getOwnPropertyDescriptor(Document.prototype, "fonts").get, _document_fonts_get);

	/** https://developer.mozilla.org/en-US/docs/Web/API/FontFace/FontFace **/
	if(window.FontFace){
		let _fontface_proto = FontFace.prototype;
		let _fontface_constructor = FontFace.prototype.constructor;
		FontFace = function(){
			return new _fontface_constructor(...arguments);
		}
		_fontface_proto.constructor = FontFace;
		FontFace.prototype = _fontface_proto;
		Object.setPrototypeOf(FontFace, _fontface_constructor);
		SURF.registerPatch(FontFace.prototype.constructor, _fontface_constructor);
		SURF.registerPatch(FontFace, _fontface_constructor);
	}
	
	/** https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect **/
	let _element_getBoundingClientRect = Element.prototype.getBoundingClientRect;
	Element.prototype.getBoundingClientRect = function(){
		return _element_getBoundingClientRect.apply(this, arguments);
	}
	SURF.registerPatch(Element.prototype.getBoundingClientRect, _element_getBoundingClientRect);

	/** https://developer.mozilla.org/en-US/docs/Web/API/Element/getClientRects **/
	let _element_getClientRects = Element.prototype.getClientRects;
	Element.prototype.getClientRects = function(){
		return _element_getClientRects.apply(this, arguments);
	}
	SURF.registerPatch(Element.prototype.getClientRects, _element_getClientRects);

	if(window.getComputedStyle){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle **/
		let _window_getComputedStyle = getComputedStyle;
		getComputedStyle = function(){
			return _window_getComputedStyle.apply(this, arguments);
		}
		SURF.registerPatch(getComputedStyle, _window_getComputedStyle);
	}

	if(window.SVGTextContentElement){
		/** https://developer.mozilla.org/en-US/docs/Web/API/SVGTextContentElement/getComputedTextLength **/
		let _SVGTextContentElement_getComputedTextLength = SVGTextContentElement.prototype.getComputedTextLength;
		SVGTextContentElement.prototype.getComputedTextLength = function(){
			return _SVGTextContentElement_getComputedTextLength.apply(this, arguments);
		}
		SURF.registerPatch(SVGTextContentElement.prototype.getComputedTextLength, _SVGTextContentElement_getComputedTextLength);
	}

	if(window.SVGGraphicsElement){
		/** https://developer.mozilla.org/en-US/docs/Web/API/SVGGraphicsElement/getBBox **/
		let _SVGGraphicsElement_getBBox = SVGGraphicsElement.prototype.getBBox;
		SVGGraphicsElement.prototype.getBBox = function(){
			return _SVGGraphicsElement_getBBox.apply(this, arguments);
		}
		SURF.registerPatch(SVGGraphicsElement.prototype.getBBox, _SVGGraphicsElement_getBBox);
	}
}