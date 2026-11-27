{
	let sAPI = document.scripts[0].getAttribute("sAPI");
	let SURF = window[`s${sAPI}`];

	if(window.MediaDevices){
		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/enumerateDevices **/
		let _mediaDevices_enumerateDevices = MediaDevices.prototype.enumerateDevices;
		MediaDevices.prototype.enumerateDevices = function(){ // return [];
			return _mediaDevices_enumerateDevices.apply(this, arguments);
		}
		SURF.registerPatch(MediaDevices.prototype.enumerateDevices, _mediaDevices_enumerateDevices);

		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getSupportedConstraints **/
		let _mediaDevices_getSupportedConstraints = MediaDevices.prototype.getSupportedConstraints;
		MediaDevices.prototype.getSupportedConstraints = function(){ // return {};
			return _mediaDevices_getSupportedConstraints.apply(this, arguments);
		}
		SURF.registerPatch(MediaDevices.prototype.getSupportedConstraints, _mediaDevices_getSupportedConstraints);

		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia **/
		let _mediaDevices_getDisplayMedia = MediaDevices.prototype.getDisplayMedia;
		MediaDevices.prototype.getDisplayMedia = function(){
			return _mediaDevices_getDisplayMedia.apply(this, arguments);
		}
		SURF.registerPatch(MediaDevices.prototype.getDisplayMedia, _mediaDevices_getDisplayMedia);

		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia **/
		let _mediaDevices_getUserMedia = MediaDevices.prototype.getUserMedia;
		MediaDevices.prototype.getUserMedia = function(){
			return _mediaDevices_getUserMedia.apply(this, arguments);
		}
		SURF.registerPatch(MediaDevices.prototype.getUserMedia, _mediaDevices_getUserMedia);
	}

	if(window.USB){
		/** https://developer.mozilla.org/en-US/docs/Web/API/USB/requestDevice **/
		let _usb_requestDevice = USB.prototype.requestDevice;
		USB.prototype.requestDevice = function(){ // mess with filters to return error
			return _usb_requestDevice.apply(this, arguments);
		}
		SURF.registerPatch(USB.prototype.requestDevice, _usb_requestDevice);
	}

	if(window.Serial){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Serial/requestPort **/
		let _serial_requestPort = Serial.prototype.requestPort;
		Serial.prototype.requestPort = function(){ // mess with filters to return error
			return _serial_requestPort.apply(this, arguments);
		}
		SURF.registerPatch(Serial.prototype.requestPort, _serial_requestPort);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Serial/getPorts **/
		let _serial_getPorts = Serial.prototype.getPorts;
		Serial.prototype.getPorts = function(){ // mess with filters to return error
			return _serial_getPorts.apply(this, arguments);
		}
		SURF.registerPatch(Serial.prototype.getPorts, _serial_getPorts);
	}

	if(window.HID){
		/** https://developer.mozilla.org/en-US/docs/Web/API/HID/requestDevice **/
		let _hid_requestDevice = HID.prototype.requestDevice;
		HID.prototype.requestDevice = function(){ // mess with filters to return error
			return _hid_requestDevice.apply(this, arguments);
		}
		SURF.registerPatch(HID.prototype.requestDevice, _hid_requestDevice);
	}

	if(window.MIDIInputMap){
		/** https://developer.mozilla.org/en-US/docs/Web/API/MIDIInputMap **/
		/** https://developer.mozilla.org/en-US/docs/Web/API/MIDIOutputMap **/
		let interfaces = [MIDIInputMap, MIDIOutputMap]
		for(let iface of interfaces){
			let _midiIO_size_get = Object.getOwnPropertyDescriptor(iface.prototype, "size").get;
			Object.defineProperty(iface.prototype, "size", {
				get: function(){
					return _midiIO_size_get.apply(this);
				},
				configurable: true, enumerable: true
			});
			SURF.registerPatch(Object.getOwnPropertyDescriptor(iface.prototype, "size").get, _midiIO_size_get);

			let _midiIO_entries = iface.prototype.entries;
			iface.prototype.entries = function(){
				return _midiIO_entries.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.entries, _midiIO_entries);

			let _midiIO_forEach = iface.prototype.forEach;
			iface.prototype.forEach = function(){
				return _midiIO_forEach.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.forEach, _midiIO_forEach);

			let _midiIO_get = iface.prototype.get;
			iface.prototype.get = function(){
				return _midiIO_get.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.get, _midiIO_get);

			let _midiIO_has = iface.prototype.has;
			iface.prototype.has = function(){
				return _midiIO_has.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.has, _midiIO_has);

			let _midiIO_keys = iface.prototype.keys;
			iface.prototype.keys = function(){
				return _midiIO_keys.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.keys, _midiIO_keys);

			let _midiIO_values = iface.prototype.values;
			iface.prototype.values = function(){
				return _midiIO_values.apply(this, arguments);
			}
			SURF.registerPatch(iface.prototype.values, _midiIO_values);
		}
	}

	if(window.Navigator){
		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/getGamepads **/
		let _navigator_getGamepads = Navigator.prototype.getGamepads;
		Navigator.prototype.getGamepads = function(){
			return _navigator_getGamepads.apply(this, arguments);
		}
		SURF.registerPatch(Navigator.prototype.getGamepads, _navigator_getGamepads);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/getInstalledRelatedApps **/
		let _navigator_getInstalledRelatedApps = Navigator.prototype.getInstalledRelatedApps;
		Navigator.prototype.getInstalledRelatedApps = function(){
			return _navigator_getInstalledRelatedApps.apply(this, arguments);
		}
		SURF.registerPatch(Navigator.prototype.getInstalledRelatedApps, _navigator_getInstalledRelatedApps);

		/** https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate **/
		let _navigator_vibrate = Navigator.prototype.vibrate;
		Navigator.prototype.vibrate = function(){
			return _navigator_vibrate.apply(this, arguments);
		}
		SURF.registerPatch(Navigator.prototype.vibrate, _navigator_vibrate);
	}

	if(window.MediaCapabilities){
		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaCapabilities/decodingInfo **/
		let _mediaCapabilities_decodingInfo = MediaCapabilities.prototype.decodingInfo;
		MediaCapabilities.prototype.decodingInfo = function(){
			return _mediaCapabilities_decodingInfo.apply(this, arguments);
		}
		SURF.registerPatch(MediaCapabilities.prototype.decodingInfo, _mediaCapabilities_decodingInfo);

		/** https://developer.mozilla.org/en-US/docs/Web/API/MediaCapabilities/encodingInfo **/
		let _mediaCapabilities_encodingInfo = MediaCapabilities.prototype.encodingInfo;
		MediaCapabilities.prototype.encodingInfo = function(){
			return _mediaCapabilities_encodingInfo.apply(this, arguments);
		}
		SURF.registerPatch(MediaCapabilities.prototype.encodingInfo, _mediaCapabilities_encodingInfo);
	}

	if(window.BatteryManager){
		/** https://developer.mozilla.org/en-US/docs/Web/API/BatteryManager **/
		let _batteryManager_charging_get = Object.getOwnPropertyDescriptor(BatteryManager.prototype, "charging").get;
		Object.defineProperty(BatteryManager.prototype, "charging", {
			get: function(){
				return _batteryManager_charging_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(BatteryManager.prototype, "charging").get, _batteryManager_charging_get);

		let _batteryManager_chargingTime_get = Object.getOwnPropertyDescriptor(BatteryManager.prototype, "chargingTime").get;
		Object.defineProperty(BatteryManager.prototype, "chargingTime", {
			get: function(){
				return _batteryManager_chargingTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(BatteryManager.prototype, "chargingTime").get, _batteryManager_chargingTime_get);

		let _batteryManager_dischargingTime_get = Object.getOwnPropertyDescriptor(BatteryManager.prototype, "dischargingTime").get;
		Object.defineProperty(BatteryManager.prototype, "dischargingTime", {
			get: function(){
				return _batteryManager_dischargingTime_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(BatteryManager.prototype, "dischargingTime").get, _batteryManager_dischargingTime_get);

		let _batteryManager_level_get = Object.getOwnPropertyDescriptor(BatteryManager.prototype, "level").get;
		Object.defineProperty(BatteryManager.prototype, "level", {
			get: function(){
				return _batteryManager_level_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(BatteryManager.prototype, "level").get, _batteryManager_level_get);
	}

	if(window.DevicePosture){
		/** https://developer.mozilla.org/en-US/docs/Web/API/DevicePosture/type **/
		let _devicePosture_type_get = Object.getOwnPropertyDescriptor(DevicePosture.prototype, "type").get;
		Object.defineProperty(DevicePosture.prototype, "type", {
			get: function(){
				return _devicePosture_type_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(DevicePosture.prototype, "type").get, _devicePosture_type_get);
	}

	if(window.VirtualKeyboard){
		/** https://developer.mozilla.org/en-US/docs/Web/API/VirtualKeyboard/boundingRect **/
		let _virtualKeyboard_boundingRect_get = Object.getOwnPropertyDescriptor(VirtualKeyboard.prototype, "boundingRect").get;
		Object.defineProperty(VirtualKeyboard.prototype, "boundingRect", {
			get: function(){
				return _virtualKeyboard_boundingRect_get.apply(this);
			},
			configurable: true, enumerable: true
		});
		SURF.registerPatch(Object.getOwnPropertyDescriptor(VirtualKeyboard.prototype, "boundingRect").get, _virtualKeyboard_boundingRect_get);
	}
}