{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.GeolocationCoordinates){
		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/latitude **/
		let _geolocationCoordinates_latitude_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "latitude").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "latitude", {
			get: function(){
				return _geolocationCoordinates_latitude_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "latitude").get, _geolocationCoordinates_latitude_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/longitude **/
		let _geolocationCoordinates_longitude_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "longitude").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "longitude", {
			get: function(){
				return _geolocationCoordinates_longitude_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "longitude").get, _geolocationCoordinates_longitude_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/altitude **/
		let _geolocationCoordinates_altitude_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "altitude").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "altitude", {
			get: function(){
				return _geolocationCoordinates_altitude_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "altitude").get, _geolocationCoordinates_altitude_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/accuracy **/
		let _geolocationCoordinates_accuracy_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "accuracy").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "accuracy", {
			get: function(){
				return _geolocationCoordinates_accuracy_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "accuracy").get, _geolocationCoordinates_accuracy_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/altitudeAccuracy **/
		let _geolocationCoordinates_altitudeAccuracy_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "altitudeAccuracy").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "altitudeAccuracy", {
			get: function(){
				return _geolocationCoordinates_altitudeAccuracy_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "altitudeAccuracy").get, _geolocationCoordinates_altitudeAccuracy_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/heading **/
		let _geolocationCoordinates_heading_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "heading").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "heading", {
			get: function(){
				return _geolocationCoordinates_heading_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "heading").get, _geolocationCoordinates_heading_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/speed **/
		let _geolocationCoordinates_speed_get = Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "speed").get;
		Object.defineProperty(GeolocationCoordinates.prototype, "speed", {
			get: function(){
				return _geolocationCoordinates_speed_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(GeolocationCoordinates.prototype, "speed").get, _geolocationCoordinates_speed_get);

	}
}