{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.DeviceMotionEvent){
		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/acceleration **/
		let _deviceMotionEvent_acceleration_get = Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "acceleration").get;
		Object.defineProperty(DeviceMotionEvent.prototype, "acceleration", {
			get: function(){
				return _deviceMotionEvent_acceleration_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "acceleration").get, _deviceMotionEvent_acceleration_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/accelerationIncludingGravity **/
		let _deviceMotionEvent_accelerationIncludingGravity_get = Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "accelerationIncludingGravity").get;
		Object.defineProperty(DeviceMotionEvent.prototype, "accelerationIncludingGravity", {
			get: function(){
				return _deviceMotionEvent_accelerationIncludingGravity_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "accelerationIncludingGravity").get, _deviceMotionEvent_accelerationIncludingGravity_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/rotationRate **/
		let _deviceMotionEvent_rotationRate_get = Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "rotationRate").get;
		Object.defineProperty(DeviceMotionEvent.prototype, "rotationRate", {
			get: function(){
				return _deviceMotionEvent_rotationRate_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "rotationRate").get, _deviceMotionEvent_rotationRate_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/interval **/
		let _deviceMotionEvent_interval_get = Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "interval").get;
		Object.defineProperty(DeviceMotionEvent.prototype, "interval", {
			get: function(){
				return _deviceMotionEvent_interval_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceMotionEvent.prototype, "interval").get, _deviceMotionEvent_interval_get);
	}

	if(window.DeviceOrientationEvent){
		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/absolute **/
		let _deviceOrientationEvent_absolute_get = Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "absolute").get;
		Object.defineProperty(DeviceOrientationEvent.prototype, "absolute", {
			get: function(){
				return _deviceOrientationEvent_absolute_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "absolute").get, _deviceOrientationEvent_absolute_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/alpha **/
		let _deviceOrientationEvent_alpha_get = Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "alpha").get;
		Object.defineProperty(DeviceOrientationEvent.prototype, "alpha", {
			get: function(){
				return _deviceOrientationEvent_alpha_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "alpha").get, _deviceOrientationEvent_alpha_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/beta **/
		let _deviceOrientationEvent_beta_get = Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "beta").get;
		Object.defineProperty(DeviceOrientationEvent.prototype, "beta", {
			get: function(){
				return _deviceOrientationEvent_beta_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "beta").get, _deviceOrientationEvent_beta_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/gamma **/
		let _deviceOrientationEvent_gamma_get = Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "gamma").get;
		Object.defineProperty(DeviceOrientationEvent.prototype, "gamma", {
			get: function(){
				return _deviceOrientationEvent_gamma_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DeviceOrientationEvent.prototype, "gamma").get, _deviceOrientationEvent_gamma_get);
	}

	if(window.Accelerometer){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Accelerometer/x **/
		let _accelerometer_x_get = Object.getOwnPropertyDescriptor(Accelerometer.prototype, "x").get;
		Object.defineProperty(Accelerometer.prototype, "x", {
			get: function(){
				return _accelerometer_x_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Accelerometer.prototype, "x").get, _accelerometer_x_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Accelerometer/y **/
		let _accelerometer_y_get = Object.getOwnPropertyDescriptor(Accelerometer.prototype, "y").get;
		Object.defineProperty(Accelerometer.prototype, "y", {
			get: function(){
				return _accelerometer_y_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Accelerometer.prototype, "y").get, _accelerometer_y_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Accelerometer/z **/
		let _accelerometer_z_get = Object.getOwnPropertyDescriptor(Accelerometer.prototype, "z").get;
		Object.defineProperty(Accelerometer.prototype, "z", {
			get: function(){
				return _accelerometer_z_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Accelerometer.prototype, "z").get, _accelerometer_z_get);
	}

	if(window.Gyroscope){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Gyroscope/x **/
		let _gyroscope_x_get = Object.getOwnPropertyDescriptor(Gyroscope.prototype, "x").get;
		Object.defineProperty(Gyroscope.prototype, "x", {
			get: function(){
				return _gyroscope_x_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Gyroscope.prototype, "x").get, _gyroscope_x_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Gyroscope/y **/
		let _gyroscope_y_get = Object.getOwnPropertyDescriptor(Gyroscope.prototype, "y").get;
		Object.defineProperty(Gyroscope.prototype, "y", {
			get: function(){
				return _gyroscope_y_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Gyroscope.prototype, "y").get, _gyroscope_y_get);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Gyroscope/z **/
		let _gyroscope_z_get = Object.getOwnPropertyDescriptor(Gyroscope.prototype, "z").get;
		Object.defineProperty(Gyroscope.prototype, "z", {
			get: function(){
				return _gyroscope_z_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(Gyroscope.prototype, "z").get, _gyroscope_z_get);
	}

	if(window.OrientationSensor){
		/** https://developer.mozilla.org/en-US/docs/Web/API/OrientationSensor/quaternion **/
		let _orientationSensor_quaternion_get = Object.getOwnPropertyDescriptor(OrientationSensor.prototype, "quaternion").get;
		Object.defineProperty(OrientationSensor.prototype, "quaternion", {
			get: function(){
				return _orientationSensor_quaternion_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(OrientationSensor.prototype, "quaternion").get, _orientationSensor_quaternion_get);
	}
}