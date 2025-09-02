function init() {
    // 引入套件 smartDNS
    if (!document.getElementById("smartDNS")) {
        // get version from JSUtils.js src
        let version = document.currentScript.src.split('v=')[1];
        const script = document.createElement('script');
        script.setAttribute('async', '');
        script.setAttribute('id', 'smartDNS');
        script.setAttribute('src', 'https://dl.lfyanwei.com/rum/24/29694297926057461.js?v=' + version);
        document.head.appendChild(script);
    }
}
// TODO 暫時關閉引入套件 smartDNS等討論(CRMPSCRMPS-9146)
// if(!/page\/admin/.test(window.location.href)){
 	// init();
// }

(function(){
	StringUtil = {};
	StringUtil.startsWith = function(target, prefix) {
		return (target.substr(0, prefix.length) == prefix);
	}
	StringUtil.endsWith = function(target, suffix) {
		return target.substring(target.length - suffix.length) == suffix;
	}
	StringUtil.concat = function(target, str) {
		return new String(target.toString() + str);
	}
	StringUtil.trim = function(target) {
		return target.replace(/(^\s*)|(\s*$)/g, "");
	}
	StringUtil.isOnlyNumber = function(text) {
		return /^[\d]+$/.test(text);
	}
	StringUtil.isOnlyNumberAndColon = function(text) {
		return /^[\d:]+$/.test(text)
	}
	StringUtil.isContainsEmoji = function(text) {
		var regExp = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/ig;
		if (regExp.test(text)) {
			return true;
		}
		return false;
	}
	StringUtil.upper = (val) => (val || '').toString().toUpperCase();
	StringUtil.lower = (val) => (val || '').toString().toLowerCase();
})();

(function() {
	ArrayUtil = {};
	ArrayUtil.max = function (target) {
		var i, max = target[0];
		for (i = 1; i < target.length; i++) {
			if (max < target[i]) {
				max = target[i];
			}
		}
		return max;
	}
	ArrayUtil.min = function (target) {
		var i, min = target[0];
		for (i = 1; i < target.length; i++) {
			if (min > target[i]) {
				min = target[i];
			}
		}
		return min;
	}
	ArrayUtil.contains = function (target, element) {
		for (var i = 0; i < target.length; i++) {
			if (target[i] == element) {
				return true;
			}
		}
		return false;
	}
	ArrayUtil.remove = function (target, element) {
		for (var i = 0; i < target.length; i++) {
			if (target[i] == element) {
				target.splice(i, 1);
				return true;
			}
		}
		return false;
	}
	ArrayUtil.isArray = function (o) {
		return Object.prototype.toString.call(o) === '[object Array]';
	}
})();
//--------

if (typeof (JCache) == 'undefined') {
	JCache = {};

	(function () {
		var pool = {};
		JCache.get = function (element) {
			if (element == null || element.length == 0) {
				return null;
			}
			var result = pool[element];
			if (!result) {
				result = $j(element);
				if(result.length>0){
					pool[element] = result;
				}
			}
			return result;
		};
		JCache.clone = function (element) {
			var obj = JCache.get(element);
			if (obj == null) {
				return null;
			}
			return obj.clone();
		};
		JCache.multiGet = function(...elements){
			var result = $j();
			for(var key of elements){
				result = result.add( JCache.get(key) );
			}
			return result;
		}
		JCache.clear = function(){
			pool = {};
		}
		JCache.remove = (ele) => {
		    pool[ele] = undefined;
		}
	}());
}

if (typeof (GameEleCache) == 'undefined') {
	GameEleCache = {};

	(function () {
		let pool = {};
		GameEleCache.get = function (game) {
			let key = buildKey(game);
			if (key == null || key.length == 0) {
				return null;
			}
			let result = pool[key];
			if (!result) {
				result = [];
				pool[key] = result;
			}
			return result;
		};
		GameEleCache.put = function(game, ele){
			let eleArray = GameEleCache.get(game);
			if(!eleArray.includes(ele)) {
				eleArray.push(ele);
			}
		}
		function buildKey(game) {
			if(typeof game == 'object') {
				return game.platform + '_' + game.gameCode;
			} else {
				return game;
			}
		}
		/** Deprecated **/
		GameEleCache.buildKey = function(game){
			return game.platform + '_' + game.gameCode;
		}
		GameEleCache.getPool = function() {
			return pool;
		}
		/** TODO activate after 2024.07
		if(GameEleCache.nativeCloneNode !== HTMLElement.prototype.cloneNode) {
			GameEleCache.nativeCloneNode = HTMLElement.prototype.cloneNode;
			HTMLElement.prototype.cloneNode = function(isDeepClone) {
				// console.log('overwritten cloneNode')
				let newNode = GameEleCache.nativeCloneNode.call(this, isDeepClone);
				// ATTENTION this key depends on GameHallHandler.buildGame
				let key = this.getAttribute('platform') + '_' +this.getAttribute('game_code');
				GameEleCache.put(key, newNode);

				return newNode;
			}
		}
		**/
	}());
}

/** ************* postAjax ******************* 
 * showWarning: 顯示錯誤訊息的方法
 * loadingMask: 遮罩元件，有傳入的話才由postAjax控制顯示
 * */
var postAjax = function(options){
	
	if(!options.url){
		alert('Error : url is empty!!');
		return;
	}
	
	options.type = "POST";
		
	if(!options.dataType){
		options.dataType = "json";
	}
	
	var _showWarning = options.showWarning;
	var _loadingMask = $j(options.loadingMask);
	var body = $j("html,body");
	
	var _beforeSend = options.beforeSend;
	options.beforeSend = function(){
		if(typeof _beforeSend=='function'){
			_beforeSend.apply(null, arguments);
		}
		
		if(_loadingMask.length>0){
			if(!options.stopScrollTop){
				_loadingMask.css({top: body.scrollTop()});
			}
			_loadingMask.show();
			body.css('overflow','hidden');
		}
		
	};

	var _complete = options.complete;
	options.complete = function(){
		if(_loadingMask.length>0){
			_loadingMask.hide();
			body.css('overflow','');
		}

		if(typeof _complete=='function'){
			_complete.apply(null, arguments);
		}
	};

	var _error = options.error;
	options.error = function(){
		var response = arguments[0];
		if(typeof _error=='function'){
			_error.apply(null, arguments);
		}

		if(typeof _showWarning == 'function'){
			_showWarning( response.responseText || 'post Ajax error!' );
		}

		// possible session timeout reload page
		if ( /html/.test(response.responseText) || /true/i.test(response.getResponseHeader('refreshPage'))) {
			// location.reload(); // Disabled to prevent auto reload
			console.log('Auto reload prevented - session timeout detected');
		}
		
		// reset session key
		if(/true/i.test(response.getResponseHeader('renewSession'))){
			let sessionKey = response.getResponseHeader('Authorization');
			if (!!sessionKey) {
				if(typeof options.resetSessionKey == 'function'){
					options.resetSessionKey(sessionKey);
				}else{
					alert('Session is Expired. Please Relogin.');
				}
			}
		}
	}

	return $j.ajax(options);
}

if (typeof (PageUtil) == 'undefined') {
	PageUtil = {};
}

(function () {
	PageUtil.handlePagination = function (pageEleId, pageResult, pageClickCb) {
		if(!pageResult || !pageResult.pageInfo){
			return;
		}
		
//		if (pageResult.pageInfo.totalCount < pageResult.pageInfo.pageSize) {
//			JCache.get('#' + pageEleId).hide();
//			return;
//		}

		var pageInfo = pageResult.pageInfo;
		JCache.get('#' + pageEleId).pagination({
			items : pageInfo.totalCount,
			itemsOnPage : pageInfo.pageSize,
			currentPage : pageInfo.pageNumber,
			onPageClick : function (pageNumber, event) {
				pageClickCb(pageNumber);
			}
		});
		JCache.get('#' + pageEleId).show();
		
	};
	
	PageUtil.initPagination = function(pageSizeEleId, pageSize, text, pageClickCb, initialSearch){
		if(typeof pageClickCb=='function'){
			if(!text){
				text = ' / page';
			}
			
			if(!pageSize){
				pageSize = 500;
			}

			let pageSet = {500:1, 1000:1};
			pageSet[pageSize] = 1;
			let options = Object.keys(pageSet).sort((a,b) => a-b)
				.map( key => '<option value="'+key+'">' + key + text + '</option>')
				.join();

			JCache.get('#'+pageSizeEleId).html( options);

			JCache.get('#'+pageSizeEleId).val(pageSize).change();
			
			if(initialSearch){
				pageClickCb(1);
			}
			
			JCache.get('#'+pageSizeEleId).change(function(){
				pageClickCb(1);
			});
		}
	};

}());

if (typeof (NumberFormatUtil) == 'undefined') {
	NumberFormatUtil = {};
}

(function () {
	NumberFormatUtil.formatNumber = function(value, decimalPlace, negativeCssStyle) {
		
		// -1. set decimalPlace as original's floating length
		if (decimalPlace == -1) {
			var floatPart = (value + "").split(".")[1];
			decimalPlace = floatPart ? floatPart.length : 0;
		}
		
		// 0. set default decimalPlace to 2
		if (!decimalPlace && decimalPlace != 0) {
			decimalPlace = 2;
		}
		
		// 1. Check is number or not
		isNaN(parseFloat(value)) ? value = 0 : value = parseFloat(value);

		
		// 2. 無條件捨去
		// var k = Math.pow(10, decimalPlace);
		// value = Math.floor(parseFloat((value * k).toFixed(decimalPlace))) / k;
		value = MathUtil.roundDown(value, decimalPlace);
		
		// 3. Format to string with comma, force use en-US format
		var valueStr = numberWithCommas(value, decimalPlace);
		
		// 4. 小於零把負號拿掉用括號括起來
		if (value < 0) {
			
			// 4.1 有傳css style的話用span tag包起來
			if (!!negativeCssStyle) {
				valueStr = "<span class='" + negativeCssStyle + "'>" + valueStr+ "</span>";
			}
		}
		
		return valueStr;
	}
	NumberFormatUtil.formatNumberForExcel = function(value, decimalPlace) {

		// -1. set decimalPlace as original's floating length
		if (decimalPlace == -1) {
			var floatPart = (value + "").split(".")[1];
			decimalPlace = floatPart ? floatPart.length : 0;
		}

		// 0. set default decimalPlace to 2
		if (!decimalPlace && decimalPlace != 0) {
			decimalPlace = 2;
		}

		// 1. Check is number or not
		isNaN(parseFloat(value)) ? value = 0 : value = parseFloat(value);

		// 2. 無條件捨去
		return MathUtil.roundDown(value, decimalPlace);
		/**
		var k = Math.pow(10, decimalPlace);
		return Math.floor(value * k) / k;
		**/
	}

	function numberWithCommas(x, decimalPlace) {
		var parts = x.toString().split(".");
		parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
		if(decimalPlace > 0) {
			parts[1] = parts[1] == undefined ? '' : parts[1].toString().substr(0, decimalPlace);
			parts[1] = parts[1].padEnd(decimalPlace,'0');
		}
		return parts.join(".");
	}
	
	// 用來format已format過的數字，bind oninput事件時用
	NumberFormatUtil.formatFormattedNumber = function(value, decimalPlace, negativeCssStyle) {
		return NumberFormatUtil.formatNumber(NumberFormatUtil.parseFormattedNumber(value), decimalPlace, negativeCssStyle);
	}
	NumberFormatUtil.formatInput = function(ele, decimalPlace){
		let val = NumberFormatUtil.formatNumber(NumberFormatUtil.parseFormattedNumber($j(ele).val()), decimalPlace);
		$j(ele).val(val);
	}

	NumberFormatUtil.parseFormattedNumber = function(formattedStr) {
		// Empty comma
		var numberStr = formattedStr.replace(/,/g,"");
		
		// Handle negative number
		if (numberStr.indexOf('(') != -1 && numberStr.indexOf(')') != -1) {
			numberStr = numberStr.replace('(', '').replace(')', '');
			numberStr = "-" + numberStr;
		}
		return parseFloat(numberStr) || 0;
	}
	NumberFormatUtil.balanceInputFormat = function (id,enterFunction) {
		let _this = $j('#'+id);
		_this.keyup(function(k){NumberFormatUtil.balanceKeyUp(k,_this)});
		_this.keydown(function(k){NumberFormatUtil.balanceKeyDown(k,_this,enterFunction)});
		_this.bind('input',function() {
			NumberFormatUtil.checkAmount(_this);
		});

	}
	NumberFormatUtil.balanceKeyUp = function (k,_this) {
		let keyCode = KeyEventUtils.keyCode(k);
		if(keyCode.isNumber || keyCode.isBackspace || keyCode.isDelete){
			// BackspaceKey to ','
			if(keyCode.isBackspace && setCurrencyFieldCursor(_this)){
				let sel = _this[0].selectionStart;
				let key = _this.val().substr(sel);
				let newText = _this.val().substr(0, sel - 2) + _this.val().substr(sel - 1, _this.val().length);
				_this.val(CurrencyUtil.formatter(newText.replace(/\,/g, "")));
				// reset cursor by key position
				_this.prop('selectionStart', newText.lastIndexOf(key)).prop('selectionEnd', newText.lastIndexOf(key));
				return;
			}

			// DeleteKey to ','
			if(keyCode.isDelete && _this[0].selectionStart != 0 && setCurrencyFieldCursor(_this)){
				let sel = _this[0].selectionStart + 1;
				let key = _this.val().substr(sel);
				let newText = _this.val().substr(0, sel - 1) + _this.val().substr(sel);
				_this.val(CurrencyUtil.formatter(newText.replace(/\,/g, "")));
				// reset cursor by key position
				_this.prop('selectionStart', newText.lastIndexOf(key) - 1).prop('selectionEnd', newText.lastIndexOf(key) - 1);
				return;
			}

			// 避免0造成的錯誤
			if(_this.val().indexOf('0') == 0 && _this.val().length > 1){
				if(_this.val().indexOf('.') < 0){
					_this.val(parseInt(_this.val().replace(/\,/g, "")));
				}
			}

			// set cursor position with 千分位符
			setCurrencyFieldCursor(_this);
		}
	}
	function setCurrencyFieldCursor(obj){
		let pos = (obj[0].selectionStart);
		let posEnd = (obj[0].selectionEnd);

		let beforeStrLen = obj.val().length;
		let decimalPoint = obj.val().indexOf('.');
		let ps = obj.val().split('.');
		if(ps[0].length > 3){
			obj.val(CurrencyUtil.format(obj.val()));
		}
		let afterStrLen = obj.val().length;

		if(afterStrLen > beforeStrLen ){
			obj[0].selectionStart = pos + (afterStrLen - beforeStrLen);
			obj[0].selectionEnd = posEnd + (afterStrLen - beforeStrLen);
			return true;
		}else{
			obj[0].selectionStart = pos;
			obj[0].selectionEnd = posEnd;
			return false;
		}
	}
	NumberFormatUtil.balanceKeyDown = function (k,_this,enterFunction) {
		let keyCode = KeyEventUtils.keyCode(k);
		if (keyCode.isSubtract) {
			WindowEventUtil.stopEvent(k, false, true);
		}

		NumberFormatUtil.integerDecimalKeydown(k);

		let decimalPoint = _this.val().indexOf('.');

		if(decimalPoint > 0 && _this.val().substring(decimalPoint).length > 2){
			if (keyCode.isNumber) {
				WindowEventUtil.stopEvent(k, false, true);
			}
		}

		// decimal point check
		if(keyCode.isDecimalPoint){
			// block decimal point at first place or already existed in input box.
			if(_this[0].selectionStart == 0 || decimalPoint > 0){
				WindowEventUtil.stopEvent(k, false, true);
			}
		}

		if (keyCode.isEnter) {
			typeof enterFunction=='function' && enterFunction();
		}
	}
	NumberFormatUtil.integerDecimalKeydown = function (k) {
		let keyCode = KeyEventUtils.keyCode(k);
		if (keyCode.isNumber || keyCode.isBackspace
			|| keyCode.isDelete || keyCode.isArrow
			|| keyCode.isTab || keyCode.isDecimalPoint) {
			return;
		}
		WindowEventUtil.stopEvent(k, false, true);
	}
	NumberFormatUtil.checkAmount = function(element) {
		if (ValidateUtil.isBlank(element.value)) {
			return;
		}
		let value = element.value.replace(/\,/g, "");

		let valid = /^[0-9]+(\.[0-9]{1,2})?$/.test(value);
		if(!valid) {
			element.value = Math.floor(element.value * 100) / 100;
		}
	}
}());

if (typeof (ScrollUtil) == 'undefined') {
	ScrollUtil = {};
}
(function () {
	ScrollUtil.scrollTo = function (target, fixedHeight, callBack) {
		if($j(target).offset()==undefined){
			return;
		}
		
		if (!fixedHeight) {
			fixedHeight = JCache.get("header").height() + 10
					+ JCache.get(".ulAnchor").height() + 10;// 10為div之間的灰底
		}
		
		var scroller = $j('html,body').animate({scrollTop:$j(target).offset().top - fixedHeight + 'px'}, 'fast');
		
		if(typeof callBack=='function'){
			scroller.promise().then(callBack)
		}
	}
	
	ScrollUtil.setTableHeadSticky = function(table){
		try{
			var thTop = 0;
			var fixed = $j('.fixed');
			if(fixed.length>0){
				thTop = parseInt(fixed.css('top')) + parseInt(fixed.css('height'));
			}
			
			var trList = $j(table).find('thead tr');
			for(var i=0; i<trList.length; i++){
				var thList = trList.eq(i).find('th');
				thList.css('top', thTop+'px');
				
				var minHeight = parseInt(thList.eq(0).css('height'));
				thList.each(function(){
					var thHeight = parseInt($j(this).css('height'));
					if(minHeight > thHeight){
						minHeight = thHeight
					}
				})
				
				thTop += minHeight;
			}	
		}catch(e){
			console.log('setTableHeadSticky fail');
		}
	}

	ScrollUtil.ScrollToTopAndRefreshPage = function(){
		window.scrollTo({ top: 0, behavior: 'smooth' });
		// setTimeout(function(){ window.location.reload(); }, 500); // Disabled to prevent auto reload
	}
}());


if (typeof (CurrencyUtil) == 'undefined') {
	CurrencyUtil = {};
}

( function() {
	
	CurrencyUtil.formatAmount = function(value, arg){
		var fixed = arg || 0;
		isNaN(parseFloat(value)) ? value = 0 : value = parseFloat(value);

		if (fixed > 0) {
			var size = Math.pow(10, fixed);
			value = Math.round(value * size) / size;
		}
		
		v = value.toFixed(fixed).toString();
		var ps = v.split('.');
		var whole = ps[0];
		var sub = ps[1] ? '.' + ps[1] : '';
		var r = /(\d+)(\d{3})/;
		while (r.test(whole)) {
			whole = whole.replace(r, '$1' + ',' + '$2');
		}
		v = whole + sub;
		
		var amount = parseFloat(value);
		if(amount < 0){
			var amountString = amount.toString();
			amountString = amountString.substring(1,amountString.length);
			return "<span class='red_word'>(" + PageConfig.currencySymbol + v.split('-')[1]+")</span>";
		}
		return PageConfig.currencySymbol + v;
	}

	CurrencyUtil.format = function(arg) {
		var value = new String(arg).replace(/,/g, '');
		var ps = value.split('.');
		var whole = ps[0];
		var sub = ps[1] ? '.' + ps[1] : '';
		var r = /(\d+)(\d{3})/;
		while (r.test(whole)) {
			whole = whole.replace(r, '$1' + ',' + '$2');
		}
		return v = whole + sub;
	};

	CurrencyUtil.getSpanHtml = function(curr){
		return `<span>${curr}</span>`;
	};

	CurrencyUtil.getCurrencyHtml = function(curr){
		return `<span class="currency-module ${curr}">${curr}</span>`;
	};

})();


if (typeof (DateUtil) == 'undefined') {
	DateUtil = {};
}

( function() {
	
	var listener = [];
	let systemTz = 8;
	let settleHour = 12;

	DateUtil.setSystemTz = function(tz){
		systemTz = tz;
	}

	DateUtil.setSettleHour = function(hour){
		settleHour = hour;
	}
	
	//目前只接受這個格式 2024-03-22 12:00:00
	DateUtil.getAllDatesBetween = function(startDate, endDate) {
	    let dates = [];
	    let currentDate = new Date(startDate + ':00:00' );
		let targetDate = new Date(endDate + ':00:00');
	
	    while (currentDate < targetDate) {
	        dates.push(new Date(currentDate).toISOString().split('T')[0]);	        
	        currentDate.setDate(currentDate.getDate() + 1);
	    }
	
	    return dates;
	}

	DateUtil.format = function(date, format) {
		
		// Passing date through Date applies Date.parse, if necessary
		date = date ? new Date(date) : new Date;
		if (isNaN(date)) throw SyntaxError("invalid date");

		format = format.replace(/yyyy/, date.getFullYear());
		
		var temp = date.getMonth() + 1;
		format = format.replace(/MM/, (temp < 10 ? "0"+temp:temp));
		
		temp = date.getDate();
		format = format.replace(/dd/, (temp < 10 ? "0"+temp:temp));
		
		temp = date.getHours();
		format = format.replace(/hh/, (temp < 10 ? "0"+temp:temp));
		format = format.replace(/TT/, temp < 12 ? "AM" : "PM");
		
		temp = date.getMinutes();
		format = format.replace(/mm/, (temp < 10 ? "0"+temp:temp));
		
		temp = date.getSeconds();
		format = format.replace(/ss/, (temp < 10 ? "0"+temp:temp));

		if(/Z/.test(format)){
			let offset = date.getTimezoneOffset();
			let timeZoneStr = '(GMT' + (offset>0?"":"+") + (parseInt(offset/-60) + (offset%60 == 0 ? '': ':' + Math.abs(offset%60))) + ')';
			format = format.replace(/Z/, timeZoneStr);
		}

		return format;
	};

	DateUtil.formatTimeZone = function(dateStr, format) {
		let tzPattern = (systemTz>=0 ?' +':' ') + systemTz;
		if(/(\d{2})-(\d{2})-(\d{4})/.test(dateStr)){
			let date = new Date(dateStr.replace( /(\d{2})-(\d{2})-(\d{4})/, "$2/$1/$3") + tzPattern)
			return DateUtil.format(date, format);
		} else if(/(\d{4})-(\d{2})-(\d{2})/.test(dateStr)){
			let date = new Date(dateStr.replace( /(\d{4})-(\d{2})-(\d{2})/, "$1/$2/$3") + tzPattern)
			return DateUtil.format(date, format);
		} else {
			return dateStr;
		}
	};

	DateUtil.getLocalDate = function(dateStr) {
		let tzPattern = (systemTz>=0 ?' +':' ') + systemTz;
		if(/(\d{2})-(\d{2})-(\d{4})/.test(dateStr)){
			return new Date(dateStr.replace( /(\d{2})-(\d{2})-(\d{4})/, "$2/$1/$3") + tzPattern)
		} else if(/(\d{4})-(\d{2})-(\d{2})/.test(dateStr)){
			return new Date(dateStr.replace( /(\d{4})-(\d{2})-(\d{2})/, "$1/$2/$3") + tzPattern)
		} else {
			return new Date(dateStr);
		}
	};

	DateUtil.getNextSettleTime = function () {
		let date = new Date();
		let diffTz = (systemTz * 60 + date.getTimezoneOffset()) / 60;
		date.setHours(date.getHours() - settleHour + 24 + diffTz);
		date.setMinutes(0);
		date.setSeconds(0);
		date.setMilliseconds(0);
		date.setHours(settleHour);
		date.setMinutes( date.getMinutes() - diffTz * 60 )
		return date;
	}

	DateUtil.getPrevSettleTime = function () {
		let date = DateUtil.getNextSettleTime();
		date.setDate(date.getDate()-1);
		return date;
	}

	DateUtil.addListener = function(obj) {
		listener[listener.length] = obj;
	};
	
	DateUtil.countTime = function(date) {
		//加一分鐘 60 * 1000
		date.setTime(date.getTime() + 60000);
		setTimeout(function(){
			DateUtil.countTime(date);
	    }, 60000);
		for(var i=0;i<listener.length;i++) {
			listener[i].notify(date);
		}
	};
	
	//PageConfig.serverCurrentTimeMillis
	DateUtil.startCount = function(timeMilis) {
		var date = new Date(timeMilis);
		var sec = date.getSeconds();
		//去除多餘秒數
		date.setTime(date.getTime() - (sec * 1000));
		setTimeout(function(){
			DateUtil.countTime(date);
	    }, (60 - sec) * 1000);
		return date;
	};

	DateUtil.getRealRaceDateTimeStr = function(simpleRaceDateStr, raceTimeStr) {

		if (parseInt(raceTimeStr) >= 2400) {
			var time = (parseInt(raceTimeStr) - 2400) + '';
			while (time.length < 4) {
				time = '0' + time;
			}
			var dt = simpleRaceDateStr.split(/\-|\s/);
			var dateObj = (new Date(dt.slice(0,3).reverse().join('/')));
			// change day to tomorrow
			dateObj.setDate(dateObj.getDate()+1);

			var dateStr = dateObj.getDate() + '';
			if (dateStr.length == 1) {
				dateStr = '0' + dateStr;
			}

			var monthStr = (dateObj.getMonth() + 1) + '';
			if (monthStr.length == 1) {
				monthStr = '0' + monthStr;
			}

			return dateStr + '-' + monthStr + '-' + dateObj.getFullYear() + ' - ' + time.substr(0,2)+':'+time.substr(2,2);

		} else {
			return simpleRaceDateStr + " - " + raceTimeStr.substring(0,2) + ":" + raceTimeStr.substring(2,4);
		}
	};

	DateUtil.getRealRaceTimeStr = function(raceTimeStr) {

		if (parseInt(raceTimeStr) >= 2400) {
			raceTimeStr = (parseInt(raceTimeStr) - 2400) + '';
			while (raceTimeStr.length < 4) {
				raceTimeStr = '0' + raceTimeStr;
			}
		}

		return raceTimeStr;
	};

	DateUtil.onInputHHmm = function(value) {
		// console.info(value);

		if (value.length > 0 && !StringUtil.isOnlyNumberAndColon(value)) {
			return '';
		}

		var count = (value.match(/:/g) || []).length;
		// console.info(count);

		if (count > 2) {
			value = value.replace(/:/g, '');
		}

		if (value.length == 1) {
			if (value.charAt(0) == ':') {
				return '';
			}
		}
		if (value.length == 2) {
			if (parseInt(value) > 23) {
				value = '23';
			}
			if (value.charAt(1) == ':') {
				value = value.replace(/:/g, '');
			}
			return value;
		}
		if (value.length > 2) {
			var char2 = value.charAt(2);
			if (char2 != ':') {
				value = value.replace(/:/g, '');
				value = value.substr(0, 2) + ':' + value.substr(2, value.length);
				return value;
			}
		}
		
		if(value.length > 5){
			var char5 = value.charAt(5);
			if (char5 != ':') {
				value = value.replace(/:/g, '');
				value = value.substr(0, 2) + ':' + value.substr(2, 2) +':' + value.substr(4, value.length);
				return value;
			}
		}
		if (value.length == 5) {
			var mm = value.substr(3,5);
			if (parseInt(mm) > 59) {
				mm = '59';
				value = value.substr(0,3) + mm;
			}
			return value;
		}
		
		if (value.length == 8) {
			var mm = value.substr(6,2);
			if (parseInt(mm) > 59) {
				mm = '59';
				value = value.substr(0,6) + mm;
			}
			return value;
		}
		if (value.length > 7) {
			return value.substr(0,8);
		}
		return value;
	};

	DateUtil.getTimeZoneGMT = function () {
		var offset = new Date().getTimezoneOffset();
		var timeZone = '(GMT' + (offset>0?"":"+") + (parseInt(offset/-60) + (offset%60 == 0 ? '': ':' + Math.abs(offset%60))) + ')';

		return timeZone;
	};

	DateUtil.getTimeZoneStr = function () {
		let offset = new Date().getTimezoneOffset();
		let timeZone = 'GMT' + (offset>0?"":"+") + (parseInt(offset/-60) + (offset%60 == 0 ? '': ':' + Math.abs(offset%60)));
		return timeZone;
	};

	DateUtil.truncate = function(date) {
		date = date ? new Date(date) : new Date;
		if (isNaN(date)) throw SyntaxError("invalid date");
		return new Date(date.toDateString());
	};

	DateUtil.getDayOfYear = (date) => {
		date = date ? new Date(date) : new Date;
		let startOfYear = new Date(date.getFullYear(), 0, 0);
		let diff = (date - startOfYear) + ((startOfYear.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
		let oneDay = 1000 * 60 * 60 * 24;
		return Math.floor(diff / oneDay);
	}
})();


if (typeof (MathUtil) == 'undefined') {
	MathUtil = {};
}

( function() {
	MathUtil.decimal = {};
	
	MathUtil.decimal.sum = function() {
		if (typeof math === 'object') {
			let temp = [];
			for(let i = 0; i < arguments.length; i++) {
				temp.push(math.bignumber(arguments[i]));
			}
			return math.sum(temp);
		} else {
			let temp = [];
			for(let i = 0; i < arguments.length; i++) {
				temp.push(new Decimal(arguments[i]));
			}
			return Decimal.sum(...temp);
		}
	}
	
	MathUtil.decimal.floor = function(value, decimalPlace) {
		if (!decimalPlace && decimalPlace != 0) {
			decimalPlace = 2;
		}
		if (typeof math === 'object') {
			let k = math.pow(10, decimalPlace);
			return math.fix(math.floor(value * k)) / k;
		} else {
			let k = Decimal.pow(10, decimalPlace);
			return Decimal.floor(value * k).toFixed() / k;
		}
	}

	//依照起始跟結尾還有scale去建立陣列
	MathUtil.decimal.createDecimalSet = function(start, end, scale) {
		var temp = new Array();
		for ( var i = start; i <= end; i = MathUtil.decimal.add(i, scale)) {
			temp.push(i);
		}
		return temp;
	};
	MathUtil.decimal.add = function(v1, v2) {
		return function(arg1, arg2) {
			if(arg1==null || arg1.length==0){arg1=0;};
			if(arg2==null || arg2.length==0){arg2=0;};			
			var r1, r2, m;
			try {
				r1 = arg1.toString().split(".")[1].length;
			} catch (e) {
				r1 = 0;
			}
			try {
				r2 = arg2.toString().split(".")[1].length;
			} catch (e) {
				r2 = 0;
			}
			m = Math.pow(10, Math.max(r1, r2));
			return (mul(arg1, m) + mul(arg2, m)) / m;
		}(v1, v2);
	};
	MathUtil.decimal.subtract = function(v1, v2) {
		return function(arg1, arg2) {
			if(arg1==null || arg1.length==0){arg1=0;};
			if(arg2==null || arg2.length==0){arg2=0;};			
			var r1, r2, m;
			try {
				r1 = arg1.toString().split(".")[1].length;
			} catch (e) {
				r1 = 0;
			}
			try {
				r2 = arg2.toString().split(".")[1].length;
			} catch (e) {
				r2 = 0;
			}
			m = Math.pow(10, Math.max(r1, r2));
			return (mul(arg1, m) - mul(arg2, m)) / m;// .toFixed(n);
		}(v1, v2);
	};
	/**
	MathUtil.decimal.multiply = function(v1, v2) {
		return function(arg1, arg2) {
			if(arg1==null || arg1.length==0){arg1=0;};
			if(arg2==null || arg2.length==0){arg2=0;};
			return mul(arg1, arg2);
		}(v1, v2);
	};
	**/
	MathUtil.decimal.multiply = function(...values) {
		return values.reduce((v1, v2)=>{
			if(v1==null || v1.length==0){v1=0;};
			if(v2==null || v2.length==0){v2=0;};
			return mul(v1, v2)
		}, 1)
	};

	// 除完位數太多會產生科學記號，位數判斷會錯誤
	MathUtil.decimal.divide = function(v1, v2) {
		return function(arg1, arg2) {
			var t1 = 0, t2 = 0, r1, r2;
			try {
				t1 = arg1.toString().split(".")[1].length;
			} catch (e) {
			}
			try {
				t2 = arg2.toString().split(".")[1].length;
			} catch (e) {
			}

			r1 = Number(arg1.toString().replace(".", ""));
			r2 = Number(arg2.toString().replace(".", ""));
			return mul((r1 / r2), Math.pow(10, t2 - t1));
		}(v1, v2);
	};

	MathUtil.decimal.percentage = function(v1, v2) {
		let r = MathUtil.decimal.divide(v1||0, v2||0);
		if (r === Infinity || r === -Infinity) {
			return 0;
		}
		return MathUtil.decimal.multiply(r, 100);
	}

	MathUtil.isInteger = function(value) {
	    if (value.match(/^\d+$/) == null)
	        return false; 
	    else 
	        return true; 
	};
	MathUtil.isNaN = function(value){
		return isNaN(parseFloat(value));
	}
	// MathUtil.isNumeric = function(sText,decimals,negatives) {
	// 	var isNumber=true;
	// 	var numDecimals = 0;
	// 	var validChars = "0123456789";
	// 	if (decimals)  validChars += ".";
	// 	if (negatives) validChars += "-";
	// 	var thisChar;
	// 	if(sText.length==0) return false;
	// 	for (var i=0; i < sText.length && isNumber == true; i++) {
	// 		thisChar = sText.charAt(i);
	// 		if (negatives && thisChar == "-" && i > 0) isNumber = false;
	// 		if (decimals && thisChar == "."){
	// 			numDecimals = numDecimals + 1;
	// 			if (i==0 || i == sText.length-1) isNumber = false;
	// 			if (numDecimals > 1) isNumber = false;
	// 		}
	// 		if (validChars.indexOf(thisChar) == -1) isNumber = false;
	// 	}
	// 	return isNumber;
	// };
	
	MathUtil.isPositive = function(number) {
		return (number >= 0);
		/*
		var isPositive=true;
		if (number<0)  isPositive = false;
		return isPositive;
		*/
	};
	
	
	MathUtil.roundp = function(num, pos) {
		var size = Math.pow(10, pos);
		return Math.round(num * size) / size;
	}

	MathUtil.roundDown = function(value, decimalPlace){
		let k = Math.pow(10, decimalPlace);
		let roundedNum = Math.floor(MathUtil.decimal.multiply(value, k));
		return MathUtil.decimal.divide(roundedNum, k);
		/**
		return Math.floor(value * k) / k;
		**/
	}

	/** Deprecated : error occurs on scientific notation **/
	var mul = function(arg1, arg2) {
		var t1 = 0, t2 = 0, r1, r2, s1 = arg1.toString(), s2 = arg2.toString();
		try {
			t1 = s1.split(".")[1].length;
		} catch (e) {
		}
		try {
			t2 = s2.split(".")[1].length;
		} catch (e) {
		}
		r1 = Number(s1.toString().replace(".", ""));
		r2 = Number(s2.toString().replace(".", ""));
		return r1 * r2 / Math.pow(10, t1 + t2);
	};


	/** deal with scientific notation TODO use this only if NumberFormatUtil support scientific notation
	var mul = function(arg1, arg2) {
		let sn1 = specialScientificNotation(arg1);
		let sn2 = specialScientificNotation(arg2);
		let pow = sn1.pow + sn2.pow;
		if(pow >= 0) {
			return sn1.num * sn2.num * Math.pow(10, pow)
		} else {
			return sn1.num * sn2.num / Math.pow(10, -pow)
		}
	}
	**/
	let specialScientificNotation = (arg) => {
		let scientificArray = (""+arg).split('e');
		let powPart = scientificArray[1] || 0;
		let numberPart = scientificArray[0];

		return {
			num: Number(numberPart.replace(".", "")),
			pow: parseInt(powPart) - (numberPart.split('.')[1] || '').length
		};
	}
})();

if (typeof (ValidateUtil) == 'undefined') {
	ValidateUtil = {};
}

( function() {
	ValidateUtil.isEmpty = function (str) {
		if(!str){ //0、NaN、null、undefined、''
			return true;
		}
		
		for (var i = 0; i < str.length; i++) {
			if (" " != str.charAt(i)) {
				return false;
			}
		}
		return true;
	};
	
	ValidateUtil.isBlank = function (sValue) {
		if (sValue == "" || !sValue || sValue == null || sValue == 'null') {
			return true;
		}
		return sValue.replace(/\s/g, '') == '';
	}
	
	ValidateUtil.isValidInt = function(value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		var pattern = /^(0|[1-9][0-9]*)$/;
		return pattern.test(value);
	}
	
	ValidateUtil.isValidPassword = function (value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		//		var pattern = /^(?=.*[a-zA-Z])[0-9a-zA-Z]{8,15}$/;//可避免特殊符號!@#$%^&*()
		var pattern = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,15}$/;//至少一個大寫, 一個小寫, 一個數字
		return pattern.test(value);
	};
	
	ValidateUtil.isValidSubAccount = function (value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		var pattern = /^[0-9a-zA-Z]{2,2}$/;
		return pattern.test(value);
	};
	
	ValidateUtil.isValidSecurityCode = function (value) {
		var pattern = /^[0-9]{6,6}/;
		if (!pattern.test(value)) {
			return false;
		}
	
		if (/^(\d)\1+$/.test(value)) { // All same digit
			return false;
		}
	
		var str = value.replace(/\d/g, function ($0, pos) {
			return parseInt($0) - pos;
		});
	
		if (/^(\d)\1+$/.test(str)) { // rising consecutive numbers
			return false;
		}
	
		str = value.replace(/\d/g, function ($0, pos) {
			return parseInt($0) + pos;
		});
		if (/^(\d)\1+$/.test(str)) { // Descending consecutive numbers
			return false;
		}
		return true;
	}
	
	ValidateUtil.isValidPt = function (value, parentValue) {
		if( value!==0 && (!value || (''+value).trim().length==0 )){
			return false;
		}
		return value >= 0 && value <= parseFloat(parentValue);
	};
	
	ValidateUtil.isValidComm = function (value, parentValue) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		return value >= 0 && value <= parseFloat(parentValue);
	};
	
	ValidateUtil.isValidTax = function (value, parentValue) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		var dlTax = parseFloat(value);
		var parentTax = parseFloat(parentValue);
		return (dlTax >= 0) && (dlTax <= 0.01) && (dlTax >= parentTax);
	};
	
	ValidateUtil.isValidSv388GroupType = function(value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		var pattern = /^[A-D]$/;
		return pattern.test(value);
	}

	ValidateUtil.isValidICFGroupType = function(value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		var pattern = /^[A-D]$/;
		return pattern.test(value);
	}
	
	ValidateUtil.isValidHRBComm = function (value) {
		if (ValidateUtil.isEmpty(value)) {
			return false;
		}
		
		return value >= 0 && value <= 0.0025;
	};

	ValidateUtil.isMoney = function (amount) {
		return /^[0-9]{1,10}(\.[0-9]{1,2})?$/.test(amount);
	};
	
})();


if (typeof (I18N) == 'undefined') {
	I18N = {};
}

(function() {
		
	I18N.setResource = function(resourceMap) {
		// I18N.resource = resourceMap;
		I18N.resource = Object.assign({}, I18N.resource, resourceMap);
	};

	I18N.get = function(key, values) {
		key = key.toString() || '';
		var str = key;
		if (typeof I18N.resource !== 'undefined') {
			str = (I18N.resource[key] ? I18N.resource[key] : key);
		}
		if (typeof values !== 'undefined' && values.length > 0) {
			var pattern = new RegExp('{([0-' + values.length + '])}', 'g');
			return String(str).replace(pattern, function(match, index) {
				return values[index]; 
			});
		} else {
			return str;
		}			
	};
	
	I18N.set = function(key, value){
		if(key && value){
			if(!I18N.resource){
				I18N.resource = {};
			}
			I18N.resource[key] = value;
		}
	}
})();


if (typeof (EncryptUtil) == 'undefined') {
	EncryptUtil = {};
}

(function() {
	
	var rotate_left = function (n, s) {
		return ((n << s) | (n >>> (32 - s)));
	};

	var cvt_hex = function (val) {
		var i,v,str = "";
		for (i = 7; i >= 0; i--) {
			v = (val >>> (i * 4)) & 0x0f;
			str += v.toString(16);
		}
		return str;
	};
	
	var Utf8Encode = function (string) {
		string = string.replace(/\r\n/g, "\n");
		var utftext = "";
		
		for (var n = 0, len = string.length; n < len; n++) {
			var c = string.charCodeAt(n);
			if (c < 128) {
				utftext += String.fromCharCode(c);
			} else if ((c > 127) && (c < 2048)) {
				utftext += String.fromCharCode((c >> 6) | 192);
				utftext += String.fromCharCode((c & 63) | 128);
			} else {
				utftext += String.fromCharCode((c >> 12) | 224);
				utftext += String.fromCharCode(((c >> 6) & 63) | 128);
				utftext += String.fromCharCode((c & 63) | 128);
			}
		}
		
		return utftext;
	};
	
	EncryptUtil.mask = function(msg) {
		var blockstart, i,	j, A,	B,	C,	D,	E, temp;
		var W = new Array(80);
		var H0 = 0x67452301;
		var H1 = 0xEFCDAB89;
		var H2 = 0x98BADCFE;
		var H3 = 0x10325476;
		var H4 = 0xC3D2E1F0;
		
		msg = Utf8Encode(msg);
		
		var msg_len = msg.length;
		
		var word_array = new Array();
		for (i = 0; i < msg_len - 3; i += 4) {
			j = msg.charCodeAt(i) << 24 | msg.charCodeAt(i + 1) << 16 | msg.charCodeAt(i + 2) << 8 | msg.charCodeAt(i + 3);
			word_array.push(j);
		}
		
		switch (msg_len % 4) {
		case 0:
			i = 0x080000000;
			break;
		case 1:
			i = msg.charCodeAt(msg_len - 1) << 24 | 0x0800000;
			break;
			
		case 2:
			i = msg.charCodeAt(msg_len - 2) << 24 | msg.charCodeAt(msg_len - 1) << 16 | 0x08000;
			break;
			
		case 3:
			i = msg.charCodeAt(msg_len - 3) << 24 | msg.charCodeAt(msg_len - 2) << 16 | msg.charCodeAt(msg_len - 1) << 8 | 0x80;
			break;
		}
		
		word_array.push(i);
		
		while ((word_array.length % 16) != 14) {
			word_array.push(0);
		}
		
		word_array.push(msg_len >>> 29);
		word_array.push((msg_len << 3) & 0x0ffffffff);
		
		for (blockstart = 0; blockstart < word_array.length; blockstart += 16) {
			
			for (i = 0; i < 16; i++)
				W[i] = word_array[blockstart + i];
			for (i = 16; i <= 79; i++)
				W[i] = rotate_left(W[i - 3]^W[i - 8]^W[i - 14]^W[i - 16], 1);
			
			A = H0;
			B = H1;
			C = H2;
			D = H3;
			E = H4;
			
			for (i = 0; i <= 19; i++) {
				temp = (rotate_left(A, 5) + ((B & C) | (~B & D)) + E + W[i] + 0x5A827999) & 0x0ffffffff;
				E = D;
				D = C;
				C = rotate_left(B, 30);
				B = A;
				A = temp;
			}
			
			for (i = 20; i <= 39; i++) {
				temp = (rotate_left(A, 5) + (B^C^D) + E + W[i] + 0x6ED9EBA1) & 0x0ffffffff;
				E = D;
				D = C;
				C = rotate_left(B, 30);
				B = A;
				A = temp;
			}
			
			for (i = 40; i <= 59; i++) {
				temp = (rotate_left(A, 5) + ((B & C) | (B & D) | (C & D)) + E + W[i] + 0x8F1BBCDC) & 0x0ffffffff;
				E = D;
				D = C;
				C = rotate_left(B, 30);
				B = A;
				A = temp;
			}
			
			for (i = 60; i <= 79; i++) {
				temp = (rotate_left(A, 5) + (B^C^D) + E + W[i] + 0xCA62C1D6) & 0x0ffffffff;
				E = D;
				D = C;
				C = rotate_left(B, 30);
				B = A;
				A = temp;
			}
			
			H0 = (H0 + A) & 0x0ffffffff;
			H1 = (H1 + B) & 0x0ffffffff;
			H2 = (H2 + C) & 0x0ffffffff;
			H3 = (H3 + D) & 0x0ffffffff;
			H4 = (H4 + E) & 0x0ffffffff;
		}
		var temp = cvt_hex(H0) + cvt_hex(H1) + cvt_hex(H2) + cvt_hex(H3) + cvt_hex(H4);
		return temp.toLowerCase();
	};

	EncryptUtil.toggleEye = function(ele){
		let oldClose = $j(ele).is('.icon-eye-closed');

		let newClose = !oldClose;
		let newType = newClose ? 'password' : 'text';

		let eyes = $j(ele);
		let group = $j(ele).attr('eyegroup');
		if(group){
			eyes = $j('[eyegroup='+group+']');
		}

		eyes.each(function(){
			$j(this).toggleClass('icon-eye-closed', newClose);
			$j(this).toggleClass('icon-eye-opened', !newClose);
			let target = $j(this).attr('for');
			$j(target).attr('type', newType);
		});
	}

	EncryptUtil.xorEncrypt = function(key, text) {
        return [...text].map((x, i) =>
        (x.codePointAt() ^ key.charCodeAt(i % key.length) % 255)
         .toString(16)
         .padStart(2,"0")
       ).join('');
    }
})();

if (typeof(WindowEventUtil) == 'undefined') {
	WindowEventUtil = {};
}

(function () {
	WindowEventUtil.stopEvent = function (e, isStopBubble, isStopPrevent) {
		if (!e) var e = window.event;

		if (!isStopBubble && !isStopPrevent) {
			isStopBubble  = true;
			isStopPrevent = true;
		}

		if (isStopBubble) {
			if (e.stopPropagation) {
				e.stopPropagation();
			} else {
				e.cancelBubble = true; //e.cancelBubble is supported by IE -
			}
		}

		if (isStopPrevent) {
			if (e.preventDefault) {
				e.preventDefault();
			} else {
				e.returnValue = false;
			}
		}

		return false;
	};
}());

if (typeof (PopupUtil) == 'undefined') {
	PopupUtil = {};
}

(function(){
	PopupUtil.popupMap = {};
	PopupUtil.windowHandler = {};
	PopupUtil.pushPopupMap = function(id, object){
		PopupUtil.popupMap[id] = object;
	}
	PopupUtil.removePopup = function(id){
		delete PopupUtil.popupMap[id];
		if(sessionStorage.getItem("justLoggedIn") === "true" && Object.keys(PopupUtil.popupMap).length === 0){
			$j("#currencymsg").slideDown(1000).delay(4000).slideUp(1000);
			sessionStorage.removeItem("justLoggedIn");
		}
	}
	PopupUtil.popup = function(url, title, w, h, handleKey, kickOtherWindow){
		
		if(kickOtherWindow===true){
			PopupUtil.closeAllExcept(handleKey);
		}
		
		if(PopupUtil.windowHandler[handleKey] && !PopupUtil.windowHandler[handleKey].closed){
			PopupUtil.windowHandler[handleKey].focus();
			return;
		}
		
		popupCenter(url, title, w, h, handleKey);
	};
	
	PopupUtil.close = function(handleKey){
		try{
			PopupUtil.windowHandler[handleKey].close();
			delete PopupUtil.windowHandler[key];
		}catch(e){}
	}
	
	PopupUtil.closeAllExcept = function(handleKey){
		for(var key in PopupUtil.windowHandler){
			if(key!==handleKey){
				PopupUtil.close(key);
			}
		}
	}
	
	PopupUtil.bindUnload = function(){
		$j(window).on('unload',function(){
			PopupUtil.closeAllExcept();
		});
	}
	
	function popupCenter(url, title, w, h, handleKey) {
		// Fixes dual-screen position Most browsers      Firefox
		var dualScreenLeft = window.top.screenLeft || window.screenX;
		var dualScreenTop = window.top.screenTop || window.screenY;

		var width = window.top.innerWidth || document.documentElement.clientWidth || screen.width;
		var height = window.top.innerHeight || document.documentElement.clientHeight || screen.height;

		var systemZoom = width / window.top.screen.availWidth;
		var left = (width - w) / 2 / systemZoom + dualScreenLeft
		var top = (height - h) / 2 / systemZoom + dualScreenTop
		PopupUtil.windowHandler[handleKey] = window.open(url, title, 'toolbar=no,menubar=no,resizable=yes,scrollbars=yes,status=no,location=no,directories=no,'
				+'width=' + w / systemZoom + ', height=' + h / systemZoom + ', top=' + top + ', left=' + left);

		// Puts focus on the newWindow
		PopupUtil.windowHandler[handleKey].focus();
	}
		
	let defaultFrameId = 'extremeLargeFrame';
	let popupConfig = {
		'smallFrame': {'class':'popup-S','height':'420px'},
		'mediumFrame': {'class':'popup-M','height':'420px'},
		'mediumLargeFrame': {'class':'popup-ML'},
		'largeFrame': {'class':'popup-L','height':'80vh'},
		'doubleLargeFrame': {'class':'popup-2L','height':'95vh'},
		'extremeLargeFrame': {'class':'popup-XL','height':'95vh'},
	};

	function getIframeTemplate(frameId, frameSeq, config){
		let defaultFrameConfig = popupConfig[frameId];
		let clazz = defaultFrameConfig.class;

		return '<div class="bgBlack setFlex-center target" id="'+frameId+frameSeq+'">'
					+'<div class="'+clazz+' popup modal-dialog">'
						+'<a class="close" href="javascript:void(0)"></a>'
						+'<iframe src="javascript:void(0)" frameborder="0" width="100%" scrolling="no"></iframe>'
					+'</div>'
				+'</div>';
	}
	
	PopupUtil.openIframe = function(url, config = {}) {

		let targetWindow = config.window || window;

		let frameId = config.frameId || defaultFrameId;
		let frameSeq = config.frameSeq || ''; // ATTENTION used for opening iframe in iframe
		let div = targetWindow.$j('#'+frameId+frameSeq);
		if(div.length==0){
			let newFrame = targetWindow.$j(getIframeTemplate(frameId, frameSeq, config));
			targetWindow.$j('body').append( newFrame );
			div = targetWindow.$j('#'+frameId+frameSeq);
		}

		let closeFunction = function(){
			targetWindow.$j('#'+frameId+frameSeq).find('iframe').attr('src','');
			PopupUtil.toggleBK(false, frameId+frameSeq, targetWindow);
			if(typeof config.afterClose == 'function'){
				config.afterClose.call();
			}
		}

		div.off('click');
		if(config.closeByClickingMask !== false) {
			div.on('click', closeFunction);
		}
		div.find('.close').off('click').on('click', closeFunction);

		let iframe = div.find('iframe');
		
		if(url.indexOf('?')>0){
			url += '&frameId='+frameId+frameSeq;
		}else{
			url += '?frameId='+frameId+frameSeq;
		}
		
		iframe.attr('src', url);

		let scrolling = config.scrolling || iframe.attr('scrolling');

		if(scrolling){
			iframe.attr('scrolling',scrolling);
		}

		//這邊再指定高度, 因為每次開啟iframe時候可能都會用到同一個iframe區塊, 所以高度屬性需要每次開啟都依照前端指定的高度為主
		let defaultFrameConfig = popupConfig[frameId];
		//如果外面有指定高度優先, 沒有的話依frameId預設的高度, 最後沒有就用畫面計算
		let height = config.height || defaultFrameConfig.height || (window.screen.availHeight - 160) + 'px'
		if (height) {
			iframe.height(height);
		}

		PopupUtil.toggleBK(true, frameId+frameSeq, targetWindow);
	}
	
	PopupUtil.toggleBK = function(showBK, id, targetWindow){
		targetWindow = targetWindow||window;
		targetWindow.$j('#'+id).toggleClass('target',showBK!=true);
		targetWindow.$j('body').toggleClass('modal-open',showBK==true);
	}

	PopupUtil.openModalIframe = function(config){
		let iframe = $j('#'+config.frameId).find('iframe');
		let url = config.url + '?frameId='+config.frameId;

		iframe.attr('src', url);

		if(config.height) {
			iframe.height(config.height);
		}
		PopupUtil.openModal(`#${config.frameId}`);
	}

	PopupUtil.closeWindow = function() {
		if (self === top) {
			window.close();
		} else {
			parent.closePopframe();
		}
	}
	PopupUtil.openModal = function (id){
		let $el = $j(id);
		if ($el.length > 0) {
			$el.show();
			$el.addClass("show");
			$el.removeClass("hide");
			$j('body').addClass("modal-open");
		}

	}
	PopupUtil.closeModal = function (id){
		let $el = $j(id);
		if ($el.length > 0) {
			$el.addClass("hide");
			$el.removeClass("show");
			// .modal-box.show 目前還有開啟的時候 不能remove modal-open
			if ($j('.modal-box.show').length === 0) {
				$j('body').removeClass("modal-open");
			}
			// 0.5 秒後在把Modal 隱藏 給動畫一點時間
			setTimeout(() => {
				$el.hide();
			}, 500);
		}
	}
})();

if (typeof (SortUtil) == 'undefined') {
	SortUtil = {};
}

(function () {
	SortUtil.sortTable = function (n, tableId, filterId) {
		let table, rows, switching, i, x, y, shouldSwitch, dir, switchcount = 0, childClass;
		table = document.getElementById(tableId);
		switching = true;
		// Set the sorting direction to ascending:
		dir = "desc";
		/* Make a loop that will continue until
        no switching has been done: */
		while (switching) {
			// Start by saying: no switching is done:
			switching = false;
			let i =0;
			if(filterId === undefined) {
				rows = table.rows;
				i++;
			} else {
				rows = table.querySelectorAll("."+filterId);
			}
			/* Loop through all table rows (except the
            first, which contains table headers): */

			for (i; i < (rows.length - 1); i++) {

				// Start by saying there should be no switching:
				shouldSwitch = false;
				/* Get the two elements you want to compare,
                one from current row and one from the next: */
				x = rows[i].getElementsByTagName("TD")[n];
				y = rows[i + 1].getElementsByTagName("TD")[n];
				/* Check if the two rows should switch place,
                based on the direction, asc or desc: */
				let trValueX = x.getAttribute("value");
				let trValueY = y.getAttribute("value");
				let isNotNumber = isNaN(x.innerHTML);
				if (dir === "asc") {
					if (trValueX == null && isNotNumber && x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
						// If so, mark as a switch and break the loop:
						shouldSwitch = true;
						break;
					} else if (Number(trValueX) > Number(trValueY)) {
						shouldSwitch = true;
						break;
					}
				} else if (dir === "desc") {
					if (trValueX == null && isNotNumber && x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
						// If so, mark as a switch and break the loop:
						shouldSwitch = true;
						break;
					} else if (Number(trValueX) < Number(trValueY)) {
						shouldSwitch = true;
						break;
					}
				}
			}
			if (shouldSwitch) {
				/* If a switch has been marked, make the switch
                and mark that a switch has been done: */
				if (filterId !== undefined) {
					childClass = rows[i+1].nextElementSibling.className;
				}
				rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
				if(filterId !== undefined) {
					table.querySelectorAll("."+childClass).forEach(function (item, index) {
						rows[i].parentNode.insertBefore(item, rows[i]);
					});
				}
				switching = true;
				// Each time a switch is done, increase this count by 1:
				switchcount++;
			} else {
				/* If no switching has been done AND the direction is "asc",
                set the direction to "desc" and run the while loop again. */
				if (switchcount === 0 && dir === "desc") {
					dir = "asc";
					switching = true;
				}
			}
		}
	}

	/** ele = TH, must has attr "sort" , value is TD's name **/
	/** all TD must hass class "sortXXXX", XXXX means TD's name **/
	/** compare by TD's attr "value" **/
	SortUtil.sort = function(ele) {
		// var resultBody;
		// var arr;
		var loadingMask = document.getElementById('loading');
		loadingMask && (loadingMask.style.display = '');

		setTimeout(function () {
			// resultBody = resultBody || document.getElementById('resultBody');
			// arr = arr || [].slice.call(resultBody.getElementsByTagName('tr'));
			var resultBody = $j(ele).closest('table').find('tbody')[0];
			// var resultBoy = document.getElementById(tableId).getElementsByTagName('tbody');
			var arr = [].slice.call(resultBody.getElementsByTagName('tr'));

			var sort = 'sort' + ele.getAttribute('sort');
			var order = ele.getAttribute('order') || 1;

			arr.sort(function (a, b) {
				var va, vb;
				try {
					var sa = a.getElementsByClassName(sort)[0].getAttribute('value') || a.getElementsByClassName(sort)[0].innerHTML;
					var sb = b.getElementsByClassName(sort)[0].getAttribute('value') || b.getElementsByClassName(sort)[0].innerHTML;

					va = NumberFormatUtil.parseFormattedNumber(sa,2);
					vb = NumberFormatUtil.parseFormattedNumber(sb,2);

					isNaN(va) && (va = sa);
					isNaN(vb) && (vb = sb);

					return va > vb ? order : va < vb ? -order : 0
				} catch (e) {
					//console.log(e);
					return 1;
				}
			});

			for (var i = 0; i < arr.length; i++) {
				resultBody.appendChild(arr[i]);
			}

			ele.setAttribute('order', -order);

			loadingMask && (loadingMask.style.display = 'none');

		}, 1);
	}
})();

if (typeof (CountDownUtil) == 'undefined') {
	CountDownUtil = {};
}

(function(){
	var defaultSetting = {
		interval : 1000,
		countArea : '#countDownSecond',
		totalBeats : 120,
		func : function(){},
		showMinutes : false,
		showHours : false
	}

	var setting = {};
	var timeIntervalId;
	var beatsCount = 120;
	
	CountDownUtil.init = function(inputSetting){
		setting = Object.assign({}, defaultSetting, inputSetting);
		initRefreshBtn();
	}

	function updateRefreshBtn() {
		beatsCount--;
		JCache.get(setting.countArea).text( formatter(beatsCount) );
		if (beatsCount<=0) {
			initRefreshBtn();
			typeof setting.func=='function' && setting.func();
			return;
		}
	}
	
	function initRefreshBtn() {
		beatsCount = setting.totalBeats;
		JCache.get(setting.countArea).text( formatter(beatsCount) );

		clearInterval(timeIntervalId);
		timeIntervalId = setInterval(function() { 
			updateRefreshBtn();
		}, setting.interval);
	}

	CountDownUtil.pauseRefreshBtn = function(){
		clearInterval(timeIntervalId);
	}

	CountDownUtil.resumeRefreshBtn = function(){
		timeIntervalId = setInterval(function() {
			updateRefreshBtn();
		}, setting.interval);
	}

	function formatter(beat){
		if(setting.showHours===true) {
			let hh = (''+Math.floor(beat/3600)).padStart(2,'0'),
				mm = (''+Math.floor((beat%3600)/60)).padStart(2,'0'),
				ss = (''+(beat%60)).padStart(2,'0');
			return hh + ':' + mm + ':'+ ss;

		} else if(setting.showMinutes===true){
			let minute = (''+Math.floor(beat/60)).padStart(2,'0'),
				second = (''+(beat%60)).padStart(2,'0');
			return minute + ':'+ second;
		}else{
			return beat+'s';
		}
	}

	/** new feature **/
	CountDownUtil.countToTime = function(param){
		param = Object.assign({}, param);
		clearInterval( $j(param.countArea).data('timeIntervalId') );

		let keepCountDown = updateExpireArea(param)
		if(!keepCountDown){
			return;
		}

		$j(param.countArea).data('timeIntervalId',
			setInterval(function() {
				updateExpireArea(param);
			}, 1000)
		);
	}

	function updateExpireArea(param) {
		param.count = Math.max(0, parseInt( (param.expireTime - new Date())/1000 ));
		$j(param.countArea).html( buildTimerHtml(param) );

		if (param.count <= 0) {
			if (param.expireCallBack) {
				param.expireCallBack();
			} else if(param.expireText){
				$j(param.countArea).text(param.expireText);
			}
			clearInterval( $j(param.countArea).data('timeIntervalId') );
			return false;
		}
		return true;
	}

	CountDownUtil.countToTime = function(param){
		param = Object.assign({}, param);
		clearInterval( $j(param.countArea).data('timeIntervalId') );

		let keepCountDown = updateExpireArea(param)
		if(!keepCountDown){
			return;
		}

		$j(param.countArea).data('timeIntervalId',
			setInterval(function() {
				updateExpireArea(param);
			}, 1000)
		);
	}

	function buildTimerHtml(param) {
		if(param.showHours) {
			let hh = (''+Math.floor(param.count/3600)).padStart(2,'0'),
				mm = (''+Math.floor((param.count%3600)/60)).padStart(2,'0'),
				ss = (''+(param.count%60)).padStart(2,'0');
			if(param.wrapSpan) {
				return '<span>'+ hh + '</span>:<span>' + mm + '</span>:<span>'+ ss + '</span>';
			} else {
				return hh + ':' + mm + ':'+ ss;
			}
		} else if(param.showMinutes){
			let minute = (''+Math.floor(param.count/60)).padStart(2,'0'),
				second = (''+(param.count%60)).padStart(2,'0');
			if(param.wrapSpan) {
				return '<span>'+ minute + '</span>:<span>' + second + '</span>';
			} else {
				return minute + ':'+ second;
			}

		}else{
			return param.count+'s';
		}
	}

})();

if (typeof (ImageUtil) == 'undefined') {
	ImageUtil = {};
}

(function(){
	let _config = {
		loadingMask : '#loading',
		maxSizeMB : 1,
		maxFileSizeKB: 100,
		jsCompressImage : true,
		compressMimeType : 'image/webp',
		quality : 0.8
	};

	ImageUtil.init = function(config){
		_config = Object.assign({}, _config, config);
		return ImageUtil;
	}

	ImageUtil.chooseFileToSrc = function(imgEle , anotherPreview){
		if(!imgEle || !/img/i.test(imgEle.tagName)){
			throw 'not image element';
		}

		if(!imgEle.imageProcessor){
			imgEle.imageProcessor = document.createElement('input');
			imgEle.imageProcessor.type = "file";
			imgEle.imageProcessor.accept = "image/*";
		}

		if(!imgEle.getAttribute('origin_img')){
			imgEle.setAttribute('origin_img', imgEle.src)
		}

		imgEle.imageProcessor.onchange = function(){
			ImageUtil.compressImageAndPreview(this, imgEle);
			if(anotherPreview) {
				ImageUtil.compressImageAndPreview(this, anotherPreview);
			}
		}
		imgEle.imageProcessor.click();
	}

	ImageUtil.checkSize = function(file){
		if(file && file.size && (file.size > _config.maxSizeMB * 1024 * 1024)){
			throw file.key + ' ' + (file.size/1024/1024).toFixed(2) + ' MB is over ' + _config.maxSizeMB + 'MB';
		}
	}

	ImageUtil.compressPromise = function(imgEle, fileKey){
		return ImageUtil.compressImagePromise(imgEle.imageProcessor, imgEle.src, fileKey);
	}

	ImageUtil.convertToSrc = function(content){
		return 'data:image/png;base64,'+content;
	}

	ImageUtil.convertToBase64 = function(file){
		return new Promise((resolve) => {
			const reader = new FileReader();
			reader.onload = function(e) {
				resolve(e.target.result.split(',')[1]);
			};
			reader.readAsDataURL(file); // 將圖片讀取為 Base64 Data URL
		});
	}

	ImageUtil.recoveryOriginImage = function(img){
        if(img.getAttribute('origin_img')){
            img.setAttribute('src', img.getAttribute('origin_img'));
        }else{
            img.setAttribute('src', '');
            img.style.display = 'none';
        }
	}

	ImageUtil.compressImageAndPreview = function(inputFile, imgEle, chain) {
		let file = null;
		let input = $j(inputFile);
		if (input && input[0].files.length > 0) {
			file = input[0].files[0];
		}
		let isNotImage = file && file.type.indexOf("image") != 0;
		if(!file || isNotImage){
			ImageUtil.recoveryOriginImage(imgEle);
			if (typeof chain === 'function') {
				chain();
			}
			if(isNotImage){
				input[0].value = '';
				alert("Cannot upload not image file.");
			}
			return;
		}

		$j(_config.loadingMask).show();
		let reader = new FileReader();
		let newImage = new Image();
		reader.onload = function(e) {
			newImage.setAttribute('src', e.target.result);
		}
		reader.readAsDataURL(file);

		newImage.onload = function(e) {
			imgEle.setAttribute('src', this.src);
			imgEle.style.display = '';
			$j(_config.loadingMask).hide();
			if (typeof chain === 'function') {
				chain();
			}
		}
	}

    ImageUtil.compressImagePromise = function(inputFile, src, fileKey){
        return new Promise((resolve) => {
			if(!src || src.indexOf('base64') == -1){
                resolve(null);
            }
            let file = null;
            let input = $j(inputFile);
            if(input.length > 0 && input[0].files.length > 0){
                file = input[0].files[0];
                file.key = fileKey;
            }
			
            if(_config.jsCompressImage == true && FileUtil.isOverSize(file, _config.maxSizeMB)){
                const image = new Image();
                image.onload = function(e){
					let width = this.width;
					let height = this.height;
					if(file && _config.maxSizeMB){
						let ratio = Math.sqrt(file.size / (_config.maxSizeMB * 1024 * 1024));
						width = width / ratio;
						height = height / ratio;
					}
                    canvas = document.createElement("canvas");
                    canvas.width = width;
                    canvas.height = height;
                    context = canvas.getContext("2d");
                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.drawImage(image, 0, 0, canvas.width, canvas.height);

                    let newFileName = "uploadImg.webp";
                    canvas.toBlob((blob) => {
                        let uploadFile = new File([blob], newFileName, { type: _config.compressMimeType });
                        uploadFile.key = fileKey;
                        resolve(uploadFile);
                    }, _config.compressMimeType, _config.quality);
                }
                image.src = src;
            }else{
                resolve(file);
            }
        })
    }

	/** new feature **/
	ImageUtil.fileToSrc = function(imgEle){
		return new Promise((resolve, reject) => {
			if(!imgEle || !/img/i.test(imgEle.tagName)){
				alert('not image element');
				reject();
				return;
			}

			// if (!imgEle.hasAttribute('originalSrc')) {
			// 	alert('Image must has originalSrc attribute');
			// 	reject();
			// 	return;
			// }

			if(!imgEle.imageProcessor){
				imgEle.imageProcessor = document.createElement('input');
				imgEle.imageProcessor.type = "file";
				imgEle.imageProcessor.accept = "image/*";
			}

			imgEle.imageProcessor.onchange = function(){
				// do nothing if no file
				if (this.files.length == 0) {
					reject();
				} else {
					imgEle.chosenFile = this.files[0];
					ImageUtil.preview(this, imgEle)
						.then(resolve)
						.catch(reject);
				}
			}
			imgEle.imageProcessor.click();
		});
	}

	ImageUtil.preview = function(inputFile, imgEle) {
		return new Promise((resolve, reject) => {
			let file = inputFile && inputFile.files && inputFile.files[0];
			if (!file) {
				resolve();
				return;
			}

			if (!/image/.test(file.type)) {
				inputFile.value = '';
				alert('Not image file. Cannot upload.');
				reject();
				return;
			}

			$j(_config.loadingMask).show();
			let reader = new FileReader();
			let newImage = new Image();
			reader.onload = function(e) {
				newImage.setAttribute('src', e.target.result);
			}
			reader.readAsDataURL(file);

			newImage.onload = function(e) {
				imgEle.setAttribute('src', this.src);
				imgEle.style.display = '';
				$j(_config.loadingMask).hide();
				resolve();
			}
		});
	}

	ImageUtil.tryCompress = function(imgEle, fileKey) {
		return new Promise((resolve) => {
			let chosenFile = imgEle.chosenFile;
			if(chosenFile) {
				chosenFile.key = fileKey;
			}

			if(!imgEle.src || imgEle.src.indexOf('base64') == -1){
				resolve(chosenFile);
				return;
			}

			let needCompress = _config.jsCompressImage == true && FileUtil.isOverSizeKB(chosenFile, _config.maxFileSizeKB);
			if (!needCompress) { // TODO add argument to clear metadata
				resolve(chosenFile);
				return;
			}

			// using canvas to compress & clear metadata
			const image = new Image();
			image.onload = function(e){
				let ratio = Math.sqrt(chosenFile.size / (_config.maxFileSizeKB * 1024));

				let canvas = document.createElement("canvas");
				canvas.width = this.width / ratio;
				canvas.height = this.height / ratio;

				let context = canvas.getContext("2d");
				context.clearRect(0, 0, canvas.width, canvas.height);
				context.drawImage(image, 0, 0, canvas.width, canvas.height);

				let newFileName = "uploadImg.webp";
				canvas.toBlob((blob) => {
					let compressedFile = new File([blob], newFileName, { type: _config.compressMimeType });
					compressedFile.key = fileKey;
					resolve(compressedFile);
				}, _config.compressMimeType, _config.quality);
			}

			image.onerror = function(){
				resolve(chosenFile);
			}

			image.src = imgEle.src;
		});
	}
	/** new feature **/
})();

if (typeof (FileUtil) == 'undefined') {
	FileUtil = {};
}

(function(){
	FileUtil.isOverSize = function(file, maxFileSizeMB) {
		return file && file.size && (file.size > maxFileSizeMB * 1024 * 1024);
	}

	FileUtil.isOverSizeKB = function(file, maxFileSizeKB) {
		return file && file.size && (file.size > maxFileSizeKB * 1024);
	}

	FileUtil.getFileName = function(fullName) {
		if (ValidateUtil.isBlank(fullName)) {
			return "";
		}
        return fullName.replace(/\.[^/.]+$/, "");
	}
	
	FileUtil.getFileExtension = function(fullName) {
		if (ValidateUtil.isBlank(fullName)) {
			return "";
		}
        return fullName.split('.').pop();
	}
})();

if (typeof (CopyUtil) == 'undefined') {
	CopyUtil = {};
}

(function(){
	CopyUtil.copy = function(elem){
		if($j(elem).length==0){
			return;
		}

		let copyText = $j(elem).is(':input') ? $j(elem).val() : $j(elem).text();
		let temp = $j('<input>');
		$j('body').append(temp);
		temp.val(copyText).select();
		document.execCommand("copy");
		temp.remove();
	};

	CopyUtil.addInnerCopyBtn = function(elem){
		$j('<a href="javascript:void(0);" class="btn-xs"><i class="icon-copy"></i></a>').click(function(){
			CopyUtil.copy(elem);
		}).appendTo( $j(elem) );
	}
})();

if (typeof (TemplateCache) == 'undefined') {
	TemplateCache = {};
}

(function () {
	const templates = {};
	
    TemplateCache.registerTemplates = function(templateObj) {
        Object.assign(templates, templateObj);
    };

    TemplateCache.renderTemplate = function(templateId, data) {
        const templateFunction = templates[templateId];
        if (!templateFunction || typeof templateFunction !== 'function') {
			return 'Template not found or is not a function, id = ' + templateId;
        }
        return templateFunction(data);
    };

	TemplateCache.renderTemplateEle = function(templateId, data) {
		const container = document.createElement('div');
		container.innerHTML = TemplateCache.renderTemplate(templateId, data);
		return container.firstElementChild;
	};
})();

var once = function(func, interval){
	if(typeof func=='function' && interval>=0){
		func.lastExecTime = Date.now()-interval;
		return function(){
			if(Date.now()-func.lastExecTime < interval){
				console.log('exec once at the same time');
				return;
			}
			func.lastExecTime = Date.now();
			return func.apply(null,arguments);
		}
	}else{
		return func;
	}
};

(function(){
	let dummy = document.createElement('td');
	DocumentFragment.prototype.safeSelector = function(key){
	  return this.querySelector(key)||dummy;
	}

	HTMLElement.prototype.safeSelector = function(key){
		return this.querySelector(key)||dummy;
	}
})();

document.addEventListener("DOMContentLoaded", function(event) {
	console.time('hrefFixer');
	let list = document.getElementsByTagName('a');
	try {
		for(let item of list){
			if(item.getAttribute('href')=='#'){
				item.setAttribute('href','javascript:void(2)');
			}
		}
	} catch (e) {
		console.log(e)
	}
	console.timeEnd('hrefFixer');
});
