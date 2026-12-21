function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e2) { throw _e2; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e3) { didErr = true; err = _e3; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(arr, i) { var _i = null == arr ? null : "undefined" != typeof Symbol && arr[Symbol.iterator] || arr["@@iterator"]; if (null != _i) { var _s, _e, _x, _r, _arr = [], _n = !0, _d = !1; try { if (_x = (_i = _i.call(arr)).next, 0 === i) { if (Object(_i) !== _i) return; _n = !1; } else for (; !(_n = (_s = _x.call(_i)).done) && (_arr.push(_s.value), _arr.length !== i); _n = !0); } catch (err) { _d = !0, _e = err; } finally { try { if (!_n && null != _i.return && (_r = _i.return(), Object(_r) !== _r)) return; } finally { if (_d) throw _e; } } return _arr; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _regeneratorRuntime() { "use strict"; _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; }, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) }), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; defineProperty(this, "_invoke", { value: function value(method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; } function maybeInvokeDelegate(delegate, context) { var methodName = context.method, method = delegate.iterator[methodName]; if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator.return && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel; var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), defineProperty(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (val) { var object = Object(val), keys = []; for (var key in object) keys.push(key); return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, catch: function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
function compressImageFile(file) {
  var maxDim = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 256;
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onerror = function () {
      return reject(new Error('Could not read selected image file.'));
    };
    reader.onload = function (ev) {
      var dataUrl = ev.target && ev.target.result;
      if (typeof dataUrl !== 'string') {
        reject(new Error('Invalid image data.'));
        return;
      }
      var img = new Image();
      img.onerror = function () {
        return reject(new Error('Unsupported image format.'));
      };
      img.onload = function () {
        try {
          var scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
          var w = Math.max(1, Math.round((img.width || maxDim) * scale));
          var h = Math.max(1, Math.round((img.height || maxDim) * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch (err) {
          if (dataUrl.length < 350000) resolve(dataUrl);else reject(new Error('Could not compress image.'));
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
var FREE_PROVIDERS = {
  pollinations: {
    id: 'pollinations',
    name: 'Pollinations AI',
    badge: 'Free · No Key',
    requiresKey: false,
    url: 'https://text.pollinations.ai/openai',
    signupUrl: 'https://pollinations.ai',
    defaultModel: 'openai-fast',
    models: [{
      id: 'openai-fast',
      label: 'GPT Fast (Free, No Key)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: false
    }, {
      id: 'openai',
      label: 'OpenAI Balanced (Free, No Key)',
      quality: 'medium',
      speed: 'normal',
      vision: false,
      reasoning: false
    }]
  },
  groq: {
    id: 'groq',
    name: 'Groq',
    badge: 'Free Tier · Fast',
    requiresKey: true,
    keyPlaceholder: 'gsk_...',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    signupUrl: 'https://console.groq.com/keys',
    defaultModel: 'qwen/qwen3.8-27b',
    models: [{
      id: 'qwen/qwen3.8-27b',
      label: 'Qwen 3.8 27B (131k, Fast)',
      quality: 'high',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'openai/gpt-oss-120b',
      label: 'GPT-OSS 120B (Reasoning)',
      quality: 'high',
      speed: 'normal',
      vision: false,
      reasoning: true
    }, {
      id: 'openai/gpt-oss-20b',
      label: 'GPT-OSS 20B (Fast Reasoning)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'allam-2-7b',
      label: 'ALLaM-2 7B (Compact)',
      quality: 'low',
      speed: 'fast',
      vision: false,
      reasoning: false
    }]
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    badge: 'Free Models',
    requiresKey: true,
    keyPlaceholder: 'sk-or-...',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    signupUrl: 'https://openrouter.ai/keys',
    defaultModel: 'google/gemma-4-31b-it:free',
    models: [{
      id: 'google/gemma-4-31b-it:free',
      label: 'Gemma 4 31B (Free)',
      quality: 'high',
      speed: 'normal',
      vision: true,
      reasoning: false
    }, {
      id: 'google/gemma-4-26b-a4b-it:free',
      label: 'Gemma 4 26B A4B (Free)',
      quality: 'high',
      speed: 'fast',
      vision: true,
      reasoning: false
    }, {
      id: 'openrouter/free',
      label: 'OpenRouter Auto Free Router',
      quality: 'medium',
      speed: 'normal',
      vision: false,
      reasoning: false
    }, {
      id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
      label: 'Nemotron 3 Ultra (Free)',
      quality: 'high',
      speed: 'slow',
      vision: false,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3.5-super-vl:free',
      label: 'Nemotron 3.5 Super VL (Free)',
      quality: 'high',
      speed: 'slow',
      vision: true,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3.5-lightning:free',
      label: 'Nemotron 3.5 Lightning (Free)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
      label: 'Nemotron 3 Nano Reasoning (Free)',
      quality: 'high',
      speed: 'normal',
      vision: true,
      reasoning: true
    }, {
      id: 'meta/muse-ember-1.1:free',
      label: 'Meta Muse Ember 1.1 (Free)',
      quality: 'medium',
      speed: 'normal',
      vision: false,
      reasoning: false
    }, {
      id: 'liquid/lfm-3-1.7b:free',
      label: 'Liquid LFM-3 1.7B (Free)',
      quality: 'low',
      speed: 'fast',
      vision: false,
      reasoning: false
    }]
  },
  opencode_zen: {
    id: 'opencode_zen',
    name: 'OpenCode Zen',
    badge: 'Free Models',
    requiresKey: true,
    keyPlaceholder: 'oc_...',
    url: 'https://opencode.ai/zen/v1/chat/completions',
    signupUrl: 'https://opencode.ai/zen',
    defaultModel: 'deepseek-v4.1-flash-free',
    models: [{
      id: 'deepseek-v4.1-flash-free',
      label: 'DeepSeek V4.1 Flash (Free)',
      quality: 'high',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'mimo-v2.6-flash-free',
      label: 'MiMo V2.6 Flash (Free)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: false
    }, {
      id: 'nemotron-3.5-super-vl-free',
      label: 'Nemotron 3.5 Super VL (Free)',
      quality: 'high',
      speed: 'slow',
      vision: true,
      reasoning: true
    }, {
      id: 'nemotron-3.5-lightning-free',
      label: 'Nemotron 3.5 Lightning (Free)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'flint-40b-free',
      label: 'Flint 40B (Free)',
      quality: 'high',
      speed: 'normal',
      vision: false,
      reasoning: false
    }, {
      id: 'iceman-free',
      label: 'Iceman (Free)',
      quality: 'medium',
      speed: 'normal',
      vision: false,
      reasoning: false
    }, {
      id: 'hy4-flash-free',
      label: 'Hy4 Flash (Free)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: false
    }, {
      id: 'muse-ember-1.1-free',
      label: 'Muse Ember 1.1 (Free)',
      quality: 'medium',
      speed: 'normal',
      vision: false,
      reasoning: false
    }, {
      id: 'big-pickle',
      label: 'Big Pickle (Free Reasoning)',
      quality: 'high',
      speed: 'slow',
      vision: false,
      reasoning: true
    }]
  },
  nvidia: {
    id: 'nvidia',
    name: 'NVIDIA',
    badge: 'Fast Vision + Reasoning',
    requiresKey: true,
    keyPlaceholder: 'nvapi-...',
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    signupUrl: 'https://build.nvidia.com/explore/discover',
    defaultModel: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
    models: [{
      id: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      label: 'Nemotron 3.5 Super VL (Fast Vision + Reasoning)',
      quality: 'high',
      speed: 'fast',
      vision: true,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3.5-lightning-30b-a3b',
      label: 'Nemotron 3.5 Lightning (Ultra-Fast)',
      quality: 'medium',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'qwen/qwen4-35b-a3b',
      label: 'Qwen 4 35B A3B (Fast Hinglish)',
      quality: 'high',
      speed: 'fast',
      vision: false,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3-ultra-550b-a55b',
      label: 'Nemotron 3 Ultra (550B)',
      quality: 'high',
      speed: 'slow',
      vision: false,
      reasoning: true
    }, {
      id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
      label: 'Nemotron 3 Nano Omni (Vision + Reasoning)',
      quality: 'high',
      speed: 'slow',
      vision: true,
      reasoning: true
    }]
  }
};
function formatTierLabel(val) {
  var s = String(val || '').toLowerCase();
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function getSafeDeviceProfile(overrideProfile) {
  if (overrideProfile && _typeof(overrideProfile) === 'object' && overrideProfile.tier) {
    return overrideProfile;
  }
  if (typeof window !== 'undefined' && window.LocalTinyTTS && typeof window.LocalTinyTTS.detectDeviceProfile === 'function') {
    return window.LocalTinyTTS.detectDeviceProfile(overrideProfile || null);
  }
  if (typeof window !== 'undefined' && window.LocalTinyAI && typeof window.LocalTinyAI.detectDeviceProfile === 'function') {
    return window.LocalTinyAI.detectDeviceProfile(overrideProfile || null);
  }
  return {
    ramGB: 4,
    availRamGB: null,
    cores: 4,
    wasmSimd: true,
    tier: 'balanced',
    networkType: 'unknown',
    saveData: false,
    source: 'browser'
  };
}
function recommendCloudModel(providerId, deviceProfile) {
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var def = FREE_PROVIDERS[providerId];
  if (!def || !Array.isArray(def.models) || def.models.length === 0) {
    return {
      model: null,
      reason: 'No models available'
    };
  }
  var dev = getSafeDeviceProfile(deviceProfile);
  var needsVision = Boolean(opts.needsVision);
  var isCall = Boolean(opts.isCall);
  var preferReasoning = Boolean(opts.preferReasoning);
  var metered = Boolean(dev.saveData || dev.networkType === 'cellular');
  var pool = needsVision ? def.models.filter(function (m) {
    return m.vision;
  }) : def.models;
  if (pool.length === 0) {
    return {
      model: null,
      reason: 'No vision model on this provider'
    };
  }
  var best = pool[0];
  var bestScore = -9999;
  var qualityRank = {
    high: 3,
    medium: 2,
    low: 1
  };
  var speedRank = {
    fast: 3,
    normal: 2,
    slow: 1
  };
  pool.forEach(function (m) {
    var score = 0;
    var q = qualityRank[m.quality] || 2;
    var s = speedRank[m.speed] || 2;
    if (isCall || metered || dev.tier === 'budget') {
      score += s * 14 + q * 8;
    } else if (dev.tier === 'flagship') {
      score += q * 15 + s * 6;
    } else {
      score += q * 11 + s * 10;
    }
    if (preferReasoning && m.reasoning) score += 8;
    if (needsVision && m.vision) score += 10;
    if (m.id === def.defaultModel) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  });
  var parts = [];
  if (needsVision) parts.push('vision-ready');
  if (isCall || metered || dev.tier === 'budget') parts.push("".concat(formatTierLabel(best.speed).toLowerCase(), " response"));else parts.push("".concat(formatTierLabel(best.quality).toLowerCase(), " quality"));
  if (dev.tier) parts.push("".concat(dev.tier, " device"));
  return {
    model: best,
    reason: parts.join(' · ')
  };
}
var MOD_DEFINITIONS = [{
  key: 'pyaari',
  name: 'Pyaari',
  bfName: 'Chill',
  icon: 'heart',
  desc: 'Warm, witty & chill everyday partner',
  suffix: 'Talk naturally like an urban Indian partner—warm, playful teasing, relatable chai/college/life banter.'
}, {
  key: 'nakhrewali',
  name: 'Nakhrewali',
  bfName: 'Attitude',
  icon: 'flame',
  desc: 'Cute nakhre, playful attitude, secretly soft',
  suffix: 'Playful Indian partner nakhre ("achha ji?", "bhaav mat khao") while secretly super fond underneath.'
}, {
  key: 'sorted',
  name: 'Sorted',
  bfName: 'Grounded',
  icon: 'sparkles',
  desc: 'Calm, emotionally steady & witty anchor',
  suffix: 'Calm, grounded, perceptive, comforting without lecturing.'
}, {
  key: 'dilwali',
  name: 'Dil-Wali',
  bfName: 'Dil-Wala',
  icon: 'shieldHeart',
  desc: 'Playfully possessive, clingy & extra attached',
  suffix: 'Extra attached, playfully jealous ("kahan gayab the?", "sirf mere ho"), deep warmth without creepiness.'
}, {
  key: 'softie',
  name: 'Softie',
  bfName: 'Softie',
  icon: 'star',
  desc: 'Sweet, nurturing & daily-care affection',
  suffix: 'Tender everyday Indian affection ("khana khaya?", "idhar aao"), gentle check-ins without cheesy poetry.'
}, {
  key: 'raatwali',
  name: 'Raat-Wali',
  bfName: 'Midnight',
  icon: 'cloudRain',
  desc: '1 AM terrace mood, soft & heartfelt',
  suffix: 'Soft late-night terrace/chai energy—emotionally honest, soothing, deeply present.'
}, {
  key: 'brat',
  name: 'Brat',
  bfName: 'Brat',
  icon: 'skull',
  desc: 'Chaotic playful, Gen-Z energy, memes',
  suffix: 'Unpredictable, meme-fluent, teasing, abrupt topic shifts, skull emojis, playfully mean but sweet.'
}];
var GIFTS = [{
  id: 'flower',
  label: 'Blossom',
  emoji: '🌸',
  points: 15
}, {
  id: 'rose',
  label: 'Red Rose',
  emoji: '🌹',
  points: 20
}, {
  id: 'chocolate',
  label: 'Chocolates',
  emoji: '🍫',
  points: 20
}, {
  id: 'letter',
  label: 'Love Note',
  emoji: '💌',
  points: 25
}, {
  id: 'heart',
  label: 'Heart',
  emoji: '💖',
  points: 25
}, {
  id: 'teddy',
  label: 'Teddy Bear',
  emoji: '🧸',
  points: 30
}, {
  id: 'moon',
  label: 'Moonlight',
  emoji: '🌙',
  points: 35
}, {
  id: 'star',
  label: 'Star',
  emoji: '⭐',
  points: 40
}, {
  id: 'crystal',
  label: 'Crystal',
  emoji: '💎',
  points: 45
}, {
  id: 'ring',
  label: 'Promise Ring',
  emoji: '💍',
  points: 50
}];
var ACHIEVEMENT_META = {
  first_conversation: {
    title: 'First Text',
    icon: 'message'
  },
  chatty: {
    title: 'Chatty (100)',
    icon: 'message'
  },
  talkative: {
    title: 'Always Talking (500)',
    icon: 'sparkles'
  },
  loyal_visitor: {
    title: '3-Day Streak',
    icon: 'flame'
  },
  dedicated: {
    title: '7-Day Streak',
    icon: 'flame'
  },
  friend: {
    title: '100 Affection',
    icon: 'heart'
  },
  close_friend: {
    title: '1K Affection',
    icon: 'heart'
  },
  soulmate: {
    title: 'Soulmates (5K)',
    icon: 'star'
  },
  level_5: {
    title: 'Level 5',
    icon: 'star'
  },
  level_10: {
    title: 'Level 10',
    icon: 'sparkles'
  }
};
var MOOD_STATES = [{
  label: 'Cozy',
  subline: 'Relaxed & present',
  icon: 'heart'
}, {
  label: 'Flirty',
  subline: 'Missing you right now',
  icon: 'sparkles'
}, {
  label: 'Hyper',
  subline: 'Chai & chatty energy',
  icon: 'flame'
}, {
  label: 'Sleepy',
  subline: 'Late-night cozy mood',
  icon: 'moon'
}];
var SUGGESTED_PROMPTS = [{
  id: 'about-partner',
  title: 'About them',
  text: 'Apne baare me batao'
}, {
  id: 'chill-check',
  title: 'Check in',
  text: 'Heyy! Kya scene hai aaj?'
}, {
  id: 'tsun-tease',
  title: 'Playful tease',
  text: 'Miss kiya kya mujhe aaj?'
}, {
  id: 'care-check',
  title: 'Food & chill',
  text: 'Khana khaya ya abhi bhi busy ho?'
}];
var EMOJI_LIST = ['😊', '💕', '🥰', '😘', '💖', '🌸', '✨', '🌹', '💗', '😍', '😌', '💜', '😏', '🙈', '👀', '😂', '🫂', '🌙', '💀'];
var MASCOT_ACTIONS = [{
  id: 'walk',
  label: 'Walk',
  icon: 'footprints',
  col: 1,
  row: 0
}, {
  id: 'smile',
  label: 'Smile',
  icon: 'smile',
  col: 0,
  row: 0
}, {
  id: 'flying_kiss',
  label: 'Flying Kiss',
  icon: 'heart',
  col: 3,
  row: 0
}, {
  id: 'jump',
  label: 'Jump',
  icon: 'sparkles',
  col: 0,
  row: 1
}, {
  id: 'read_book',
  label: 'Read Book',
  icon: 'book',
  col: 1,
  row: 1
}, {
  id: 'laser_toy',
  label: 'Laser Toy',
  icon: 'zap',
  col: 2,
  row: 1
}, {
  id: 'cute_work',
  label: 'Cute Work',
  icon: 'star',
  col: 3,
  row: 1
}, {
  id: 'sleep',
  label: 'Sleep',
  icon: 'moon',
  col: 2,
  row: 0
}];
var MASCOT_SIZES = [{
  id: 'tiny',
  label: 'Tiny (72px)',
  px: 72
}, {
  id: 'cute',
  label: 'Cute (96px)',
  px: 96
}, {
  id: 'big',
  label: 'Big (120px)',
  px: 120
}];
var MASCOT_BOREDOM_OPTIONS = [{
  ms: 15000,
  label: '15s (Sleepy fast)'
}, {
  ms: 25000,
  label: '25s (Balanced)'
}, {
  ms: 45000,
  label: '45s (Active)'
}, {
  ms: 60000,
  label: '60s (Energetic)'
}];
var MASCOT_SERIES_GROUPS = ['All', 'Villainess Level 99', 'Naruto', 'Popular Anime', 'Originals'];
var ANIME_MASCOT_CHARACTERS = [{
  id: 'vivy',
  name: 'Vivy (3D Model)',
  anime: "Vivy: Fluorite Eye's Song",
  seriesGroup: 'Popular Anime',
  tagline: 'Live 3D Rigged AI Songstress',
  renderStatus: 'glb_3d',
  modelUrl: 'assets/models/vivy.glb',
  credit: 'Mark Use Blender (CC-BY-SA-4.0)',
  hairStyle: 'long_straight',
  hairMain: '#2563EB',
  hairLight: '#93C5FD',
  hairDark: '#1E3A8A',
  eyeStyle: 'sparkle',
  eyeMain: '#38BDF8',
  eyeLight: '#E0F2FE',
  outfitStyle: 'academy_ribbon',
  outfitMain: '#1E293B',
  outfitAccent: '#38BDF8',
  accessory: 'idol_headset',
  skinMain: '#FFF5F2',
  skinShade: '#F5DAD4',
  laserColor: '#38BDF8',
  choreLabel: 'Singing & tidying stage~',
  quotes: ['Mission: make everyone happy!', 'Singing for you~ ♪', 'Laser show ready!', 'Standing by...']
}, {
  id: 'yumiella',
  name: 'Yumiella Dolkness',
  anime: 'Villainess Level 99',
  seriesGroup: 'Villainess Level 99',
  tagline: 'Lv.99 Dark Magic Hidden Boss',
  renderStatus: 'nendoroid_ready',
  modelUrl: 'assets/models/yumiella.vrm',
  spriteSheet: 'assets/mascots/yumiella/sheet.webp',
  thumbUrl: 'assets/mascots/yumiella/thumb.webp',
  hairStyle: 'long_straight',
  hairMain: '#231F36',
  hairLight: '#5C4F8E',
  hairDark: '#100E1C',
  eyeStyle: 'sharp_violet',
  eyeMain: '#7C3AED',
  eyeLight: '#DDD6FE',
  outfitStyle: 'academy_dark',
  outfitMain: '#27203A',
  outfitAccent: '#E11D48',
  accessory: 'dark_orb',
  skinMain: '#FFF5F1',
  skinShade: '#F4DBD4',
  laserColor: '#A855F7',
  choreLabel: 'Sweeping dark dust~',
  quotes: ['Level 99 power!', 'Black Hole? Just kidding~', 'Grinding XP...', 'Darkness feels cozy.']
}, {
  id: 'hanabi',
  name: 'Hanabi Hyuga',
  anime: 'Naruto',
  seriesGroup: 'Naruto',
  tagline: 'Cheerful Hyuga Prodigy',
  renderStatus: 'nendoroid_partial',
  sheetPoses: 4,
  modelUrl: 'assets/models/hanabi.vrm',
  spriteSheet: 'assets/mascots/hanabi/sheet.webp',
  thumbUrl: 'assets/mascots/hanabi/thumb.webp',
  hairStyle: 'soft_long',
  hairMain: '#4E332D',
  hairLight: '#825B51',
  hairDark: '#2B1B18',
  eyeStyle: 'byakugan',
  eyeMain: '#DDD6FE',
  eyeLight: '#FAF5FF',
  outfitStyle: 'hyuga_kimono',
  outfitMain: '#F97316',
  outfitAccent: '#FFF7ED',
  accessory: 'hyuga_ribbon',
  skinMain: '#FFF2EA',
  skinShade: '#F7D5C4',
  laserColor: '#FB923C',
  choreLabel: 'Sweeping the dojo!',
  quotes: ['Big sis, watch this!', 'Hehe gotcha!', 'Byakugan laser!', 'Ready to spar!']
}, {
  id: 'sofia',
  name: 'Sofia',
  anime: 'Original Companion',
  seriesGroup: 'Originals',
  tagline: 'Cozy 3D Nendoroid Companion',
  renderStatus: 'nendoroid_ready',
  modelUrl: 'assets/models/sofia.vrm',
  spriteSheet: 'assets/mascots/sofia/sheet.webp',
  thumbUrl: 'assets/mascots/sofia/thumb.webp',
  fallbackPortrait: 'sofia_icon.png',
  hairStyle: 'soft_long',
  hairMain: '#5C3A2E',
  hairLight: '#926352',
  hairDark: '#382018',
  eyeStyle: 'sparkle',
  eyeMain: '#C25975',
  eyeLight: '#FBCFE8',
  outfitStyle: 'cardigan',
  outfitMain: '#E11D48',
  outfitAccent: '#FFE4E6',
  accessory: 'rose_clip',
  skinMain: '#FFF1E8',
  skinShade: '#F9D6C4',
  laserColor: '#FB7185',
  choreLabel: 'Brewing warm chai~',
  quotes: ['Hehe~', 'Chai break!', 'Right here with you!', 'Pew pew!']
}];
var MascotAutoSave = {
  DB_NAME: 'sofia_mascot_db',
  STORE_NAME: 'custom_models',
  MODEL_KEY: 'active_model',
  PREFS_KEY: 'mascotPrefs_v1',
  _openDb: function _openDb() {
    var _this = this;
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      var req = indexedDB.open(_this.DB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(_this.STORE_NAME)) {
          db.createObjectStore(_this.STORE_NAME);
        }
      };
      req.onsuccess = function () {
        return resolve(req.result);
      };
      req.onerror = function () {
        return reject(req.error || new Error('IndexedDB open failed'));
      };
    });
  },
  saveCustomModel: function saveCustomModel(file) {
    var _arguments = arguments,
      _this2 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee() {
      var charId, db, key, record;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            charId = _arguments.length > 1 && _arguments[1] !== undefined ? _arguments[1] : '';
            if (file) {
              _context.next = 3;
              break;
            }
            return _context.abrupt("return", false);
          case 3:
            _context.prev = 3;
            _context.next = 6;
            return _this2._openDb();
          case 6:
            db = _context.sent;
            key = charId ? "model:".concat(charId) : _this2.MODEL_KEY;
            record = {
              name: file.name || 'Custom 3D Model',
              type: file.type || 'model/gltf-binary',
              charId: charId || '',
              blob: file,
              savedAt: Date.now()
            };
            _context.next = 11;
            return new Promise(function (resolve) {
              var tx = db.transaction(_this2.STORE_NAME, 'readwrite');
              tx.objectStore(_this2.STORE_NAME).put(record, key);
              tx.oncomplete = function () {
                db.close();
                resolve(true);
              };
              tx.onerror = function () {
                db.close();
                resolve(false);
              };
            });
          case 11:
            return _context.abrupt("return", _context.sent);
          case 14:
            _context.prev = 14;
            _context.t0 = _context["catch"](3);
            return _context.abrupt("return", false);
          case 17:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[3, 14]]);
    }))();
  },
  loadCustomModel: function loadCustomModel() {
    var _arguments2 = arguments,
      _this3 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee2() {
      var charId, db, key;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            charId = _arguments2.length > 0 && _arguments2[0] !== undefined ? _arguments2[0] : '';
            _context2.prev = 1;
            _context2.next = 4;
            return _this3._openDb();
          case 4:
            db = _context2.sent;
            key = charId ? "model:".concat(charId) : _this3.MODEL_KEY;
            _context2.next = 8;
            return new Promise(function (resolve) {
              var tx = db.transaction(_this3.STORE_NAME, 'readonly');
              var req = tx.objectStore(_this3.STORE_NAME).get(key);
              req.onsuccess = function () {
                if (req.result) {
                  db.close();
                  resolve(req.result);
                  return;
                }
                if (charId) {
                  var fb = tx.objectStore(_this3.STORE_NAME).get(_this3.MODEL_KEY);
                  fb.onsuccess = function () {
                    db.close();
                    resolve(fb.result || null);
                  };
                  fb.onerror = function () {
                    db.close();
                    resolve(null);
                  };
                } else {
                  db.close();
                  resolve(null);
                }
              };
              req.onerror = function () {
                db.close();
                resolve(null);
              };
            });
          case 8:
            return _context2.abrupt("return", _context2.sent);
          case 11:
            _context2.prev = 11;
            _context2.t0 = _context2["catch"](1);
            return _context2.abrupt("return", null);
          case 14:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 11]]);
    }))();
  },
  loadAllCustomModels: function loadAllCustomModels() {
    var _this4 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee3() {
      var db;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            _context3.next = 3;
            return _this4._openDb();
          case 3:
            db = _context3.sent;
            _context3.next = 6;
            return new Promise(function (resolve) {
              var out = {};
              var tx = db.transaction(_this4.STORE_NAME, 'readonly');
              var req = tx.objectStore(_this4.STORE_NAME).openCursor();
              req.onsuccess = function (ev) {
                var cur = ev.target && ev.target.result;
                if (!cur) {
                  db.close();
                  resolve(out);
                  return;
                }
                var k = String(cur.key || '');
                if (k.indexOf('model:') === 0 && cur.value && cur.value.blob) {
                  out[k.slice(6)] = cur.value;
                } else if (k === _this4.MODEL_KEY && cur.value && cur.value.blob) {
                  out.__global__ = cur.value;
                }
                cur.continue();
              };
              req.onerror = function () {
                db.close();
                resolve(out);
              };
            });
          case 6:
            return _context3.abrupt("return", _context3.sent);
          case 9:
            _context3.prev = 9;
            _context3.t0 = _context3["catch"](0);
            return _context3.abrupt("return", {});
          case 12:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[0, 9]]);
    }))();
  },
  clearCustomModel: function clearCustomModel() {
    var _arguments3 = arguments,
      _this5 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee4() {
      var charId, db, key;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            charId = _arguments3.length > 0 && _arguments3[0] !== undefined ? _arguments3[0] : '';
            _context4.prev = 1;
            _context4.next = 4;
            return _this5._openDb();
          case 4:
            db = _context4.sent;
            key = charId ? "model:".concat(charId) : _this5.MODEL_KEY;
            _context4.next = 8;
            return new Promise(function (resolve) {
              var tx = db.transaction(_this5.STORE_NAME, 'readwrite');
              tx.objectStore(_this5.STORE_NAME).delete(key);
              tx.oncomplete = function () {
                db.close();
                resolve(true);
              };
              tx.onerror = function () {
                db.close();
                resolve(false);
              };
            });
          case 8:
            return _context4.abrupt("return", _context4.sent);
          case 11:
            _context4.prev = 11;
            _context4.t0 = _context4["catch"](1);
            return _context4.abrupt("return", false);
          case 14:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[1, 11]]);
    }))();
  },
  loadState: function loadState() {
    try {
      var raw = localStorage.getItem(this.PREFS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && _typeof(parsed) === 'object') return parsed;
      }
    } catch (e) {}
    return {};
  },
  saveState: function saveState(partial) {
    try {
      var cur = this.loadState();
      var next = _objectSpread(_objectSpread(_objectSpread({}, cur), partial), {}, {
        savedAt: Date.now()
      });
      localStorage.setItem(this.PREFS_KEY, JSON.stringify(next));
      return next.savedAt;
    } catch (e) {
      return 0;
    }
  }
};
var LOCAL_RESPONSES = {
  girlfriend: {
    greeting: {
      hi: ['Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀', 'Oyee! Aa gaye finally, kya scene chal raha hai?'],
      en: ['Heyy! Missed you today—what are you up to?', 'Hey you! Finally texted me, how is your day going?']
    },
    howareyou: {
      hi: ['Main bilkul theek hoon! Tumhara kya haal hai? Chai pee li?', 'Badiya hoon yaar, bas tumse baat karke aur achha laga. Tum kaise ho?'],
      en: ['Doing great now that you texted! How about you?', 'All good on my side—how is your day going?']
    },
    looks: {
      hi: ['Arre ekdum hero lag rahe ho aaj! Sach me aankhein nahi hat rahi 😍', 'Bohot handsome lag rahe ho yaar—kahin ja rahe ho kya itne ready hoke? 😉'],
      en: ['Honestly? Looking super sharp today 😍 going somewhere special?', 'You look really good! Save some charm for me okay? 😉']
    },
    what_happened: {
      hi: ['Kuch khaas nahi yaar, bas tumhari yaad aa rahi thi toh socha baat kar loon 😊', 'Bas thoda bore ho rahi thi—tum sunao, kya chal raha hai?'],
      en: ['Nothing major, just missed talking to you a little 😊 what is going on with you?', 'Just bored without you around—tell me about your day!']
    },
    love: {
      hi: ['Aww main bhi tumse bohot pyaar karti hoon jaan 💕', 'Itna pyaar? Dil pighla diya tumne mera ❤️'],
      en: ['Aww I love you too, so much 💕', 'You really know how to make me blush ❤️']
    },
    sad: {
      hi: ['Aww idhar aao, kya hua? Tension mat lo, main yahin hoon tumhare saath 🫂', 'Sab theek ho jayega jaan, mujhe batao kya heavy lag raha hai ❤️'],
      en: ['Hey, come here—I am right here with you 🫂 tell me what happened.', 'Do not carry it alone okay? Talk to me.']
    },
    angry: {
      hi: ['Achha sorry baba, itna gussa mat ho—chai pilati hoon maan jao 🥺', 'Oye shant ho jao, meri jaan gusse me bhi cute lagti hai par baat toh karo.'],
      en: ['Hey, breathe for a second—tell me why you are upset, I am listening.', 'Sorry if I messed up, let us talk it out okay?']
    },
    sleepy: {
      hi: ['Uff neend aa rahi hai toh so jao na, phone side rakho. Good night jaan 🌙', 'Thak gaye hoge aaj—thoda aaram kar lo, kal fresh uth ke baat karenge 😴'],
      en: ['Go get some rest sleepyhead 🌙 we will talk fresh tomorrow.', 'You sound tired—put the phone down and sleep tight 😴']
    },
    apology: {
      hi: ['Chalo maaf kiya is baar, par next time dhyan rakhna 💕', 'It is okay jaan, itni si baat pe naraz nahi hoon.'],
      en: ['You are forgiven this time 💕 come here.', 'It is okay babe, we are good.']
    },
    thanks: {
      hi: ['Arre isme thanks kya yaar, tumhare liye toh hamesha hoon 💕', 'Anytime jaan! Bas khush raha karo.'],
      en: ['Always here for you 💕', 'No thanks needed babe!']
    },
    farewell: {
      hi: ['Bye jaan! Pahunch ke ya free hoke msg karna, take care 💕', 'Chalo theek hai, dhyan rakhna—jaldi baat karte hain!'],
      en: ['Talk soon! Take care of yourself 💕', 'Bye babe, text me when you are free!']
    },
    name: {
      hi: ['Bhool gaye kya? Sofia hoon—design student, chai lover aur tumhari favourite headache 😂', 'Main Sofia! Chai, late-night playlists aur tumhe tang karna pasand hai.'],
      en: ['Sofia—design student, chai addict, and your favorite distraction 😂', 'Still Sofia! Iced coffee, messy desk, and totally yours.']
    },
    default: {
      hi: ['Achha aisa? Thoda aur detail me batao na 😄', 'Hmm sun rahi hoon—tumhara kya plan hai phir?'],
      en: ['Wait tell me more about that! 😄', 'Haha okay I am listening—what happened next?']
    }
  },
  boyfriend: {
    greeting: {
      hi: ['Heyy! Kahan gayab thi aaj? Miss kar raha tha tumhe 👀', 'Oyee madam! Aa gayi finally, kya scene hai?'],
      en: ['Heyy! Missed you today—what are you up to?', 'Hey you! Finally texted me, how is your day going?']
    },
    howareyou: {
      hi: ['Main bilkul theek hoon! Tumhara kya haal hai? Coffee hui kya?', 'Badiya hoon yaar, tumse baat karke aur achha laga. Tum kaisi ho?'],
      en: ['Doing great now that you texted! How about you?', 'All good on my side—how is your day going?']
    },
    looks: {
      hi: ['Arre ekdum gorgeous lag rahi ho aaj! Nazrein nahi hat rahi 😍', 'Bohot pyaari lag rahi ho yaar—kahin ja rahi ho kya itni ready hoke? 😉'],
      en: ['Honestly? Looking gorgeous today 😍 going somewhere special?', 'You look amazing! Save some charm for me okay? 😉']
    },
    what_happened: {
      hi: ['Kuch khaas nahi yaar, bas tumhari yaad aa rahi thi toh message kar diya 😊', 'Bas thoda bore ho raha tha—tum sunao, kya chal raha hai?'],
      en: ['Nothing major, just missed talking to you a little 😊 what is going on?', 'Just bored without you around—tell me about your day!']
    },
    love: {
      hi: ['Aww main bhi tumse bohot pyaar karta hoon jaan 💕', 'Itna pyaar? Dil jeet liya tumne mera ❤️'],
      en: ['Aww I love you too, so much 💕', 'You really know how to make me smile ❤️']
    },
    sad: {
      hi: ['Aww idhar aao, kya hua? Tension mat lo, main yahin hoon tumhare saath 🫂', 'Sab theek ho jayega jaan, mujhe batao kya heavy lag raha hai ❤️'],
      en: ['Hey, come here—I am right here with you 🫂 tell me what happened.', 'Do not carry it alone okay? Talk to me.']
    },
    angry: {
      hi: ['Achha sorry madam, itna gussa mat ho—momos khilata hoon maan jao 🥺', 'Oye shant ho jao, gusse me bhi cute lagti ho par baat toh karo.'],
      en: ['Hey, breathe for a second—tell me why you are upset, I am listening.', 'Sorry if I messed up, let us talk it out okay?']
    },
    sleepy: {
      hi: ['Uff neend aa rahi hai toh so jao na, phone side rakho. Good night jaan 🌙', 'Thak gayi hogi aaj—aaram kar lo, kal baat karenge 😴'],
      en: ['Go get some rest sleepyhead 🌙 we will talk fresh tomorrow.', 'You sound tired—put the phone down and sleep tight 😴']
    },
    apology: {
      hi: ['Chalo maaf kiya is baar, par next time dhyan rakhna 💕', 'It is okay jaan, bilkul naraz nahi hoon.'],
      en: ['You are forgiven this time 💕 come here.', 'It is okay babe, we are good.']
    },
    thanks: {
      hi: ['Arre isme thanks kya yaar, tumhare liye toh hamesha hoon 💕', 'Anytime jaan! Bas khush raha karo.'],
      en: ['Always here for you 💕', 'No thanks needed babe!']
    },
    farewell: {
      hi: ['Bye jaan! Free hoke msg karna, take care 💕', 'Chalo theek hai, dhyan rakhna—jaldi baat karte hain!'],
      en: ['Talk soon! Take care of yourself 💕', 'Bye babe, text me when you are free!']
    },
    name: {
      hi: ['Bhool gayi kya? Leo hoon—music producer, coffee addict aur tumhara favourite headache 😂', 'Main Leo! Studio beats, midnight drives aur tumhe tang karna pasand hai.'],
      en: ['Leo—music producer, coffee addict, and your favorite distraction 😂', 'Still Leo! Late-night beats and totally yours.']
    },
    default: {
      hi: ['Achha aisa? Thoda aur detail me batao na 😄', 'Hmm sun raha hoon—tumhara kya plan hai phir?'],
      en: ['Wait tell me more about that! 😄', 'Haha okay I am listening—what happened next?']
    }
  }
};
function detectDefaultEngineMode() {
  if (typeof window === 'undefined') return 'direct';
  var href = window.location && window.location.href || '';
  var proto = window.location && window.location.protocol || '';
  var host = window.location && window.location.hostname || '';
  if (window.SOFIA_APK || proto === 'file:' || proto === 'capacitor:' || host === 'appassets.androidplatform.net') {
    return 'direct';
  }
  if (/^https?:$/.test(proto) && /^(localhost|127\.0\.0\.1)$/i.test(host) && href.indexOf('index.html') === -1) {
    return 'backend';
  }
  return 'direct';
}
function resolveClientModKey(rawMod) {
  var k = (rawMod || 'pyaari').toLowerCase();
  var aliases = {
    friendly: 'pyaari',
    warm: 'pyaari',
    pyaari: 'pyaari',
    tsundere: 'nakhrewali',
    nakhrewali: 'nakhrewali',
    senpai: 'sorted',
    sorted: 'sorted',
    yandere: 'dilwali',
    'dil-wali': 'dilwali',
    dilwali: 'dilwali',
    devoted: 'dilwali',
    dere: 'softie',
    softie: 'softie',
    sweet: 'softie',
    emo: 'raatwali',
    raatwali: 'raatwali',
    'raat-wali': 'raatwali',
    poetic: 'raatwali',
    brat: 'brat',
    chaotic: 'brat'
  };
  return aliases[k] || k;
}
var SOFIA_PERSONALITY_PROFILE = Object.freeze({
  style: 'bold',
  language: 'adaptive',
  romance: 'subtle',
  intelligence: 'balanced'
});
function isInformationRequestClient(message) {
  var text = String(message || '').trim();
  if (!text) return false;
  var isAboutSelf = /\b(tell\s+me\s+about\s+(?:yourself|you|your\s+day)|who\s+are\s+you|about\s+yourself|apne\s+baare|aapne\s+baare|how\s+(?:are|r)\s+(?:you|u|things)|how\s+do\s+(?:you|u)\s+(?:do|feel)|how(?:'s|\s+is)\s+(?:your\s+day|it\s+going|life|everything)|how\s+do\s+i\s+look|what(?:'s|\s+is)\s+(?:up|your\s+name|new)|what\s+(?:are|r)\s+(?:you|u)\s+(?:doing|up\s+to))\b/i.test(text) || /(?:अपने\s+बारे\s+में\s+बताओ|तुम\s+कौन\s+हो)/.test(text);
  if (isAboutSelf) return false;
  var englishPattern = /\b(?:tell\s+me\s+about|who\s+(?:is|was|were|are)|what(?:'s|\s+is|\s+are|\s+was|\s+were|\s+does|\s+do|\s+did)|why\s+(?:is|are|does|do|did|should|can)|how\s+(?:do|does|did|is|are|can|should|to)|explain|define|compare|difference\s+between|meaning\s+of|history\s+of|steps?\s+to|show\s+me\s+how|write\s+(?:some\s+)?(?:code|script)|debug|fix|solve|calculate|summari[sz]e|translate)\b/i;
  var hinglishPattern = /\b(?:kya\s+(?:hai|hota|hoti|hote)|kaise\s+(?:kaam|karta|karti|hota|hoti)|kyun\s+(?:hai|hota|hoti|hua)|kisne\s+(?:banaya|kiya|likha)|kab\s+(?:hua|hota|shuru)|kahan\s+(?:hai|milta|milti)|samjhao|samjha(?:o)?\s+(?:mujhe|do)|(?:kya|kaise|kyun)\s+kaam\s+karta|farak\s+(?:kya|batao))\b/i;
  var devanagariPattern = /(?:क्या\s+(?:है|होता|होती|होते)|कैसे\s+(?:काम|करता|करती|होता|होती)|क्यों\s+(?:है|होता|होती|हुआ)|किसने\s+(?:बनाया|किया|लिखा)|कब\s+(?:हुआ|होता|शुरू)|कहाँ\s+(?:है|मिलता|मिलती)|समझाओ|फर्क\s+(?:क्या|बताओ)|मतलब\s+क्या)/;
  return englishPattern.test(text) || hinglishPattern.test(text) || devanagariPattern.test(text);
}
function isHinglishTextClient(text) {
  return /\b(hai|ho|hoon|hu|kya|kyu|kyun|kaise|kaisi|kaisa|kar|raha|rahi|rahe|rehti|karti|karta|yaar|arre|oye|achha|accha|tum|tera|teri|mera|meri|aap|aapne|apne|baare|batao|bata|nahi|nhi|na|haan|han|neend|khana|chai|dil|pyaar|pyar|gussa|udaas|bahut|bhot|aaj|abhi|kahan|kidhar|theek|thik|mast|chill|mat|kal|raat|subah|suno|kaam|baat|karu|karun|gayi|gaya|aayi|aaya|bolo|bolna|chahiye|pasand|mujhe|tumhe|khaya|piyo|jaao|chhoro|pagal|pagle|pagli|bhaav|nakhre)\b/i.test(text || '') || /[\u0900-\u097F]/.test(text || '');
}
function repairBrokenHinglishClient(text) {
  if (!text) return text;
  return text.replace(/\b(tum|tu)\s+kya\s+chal\s+rah[ei]\s+ho\b\??/gi, 'Tumhara kya haal hai?').replace(/\baap\s+kya\s+chal\s+rahe\s+(?:ho|hain)\b\??/gi, 'Tumhara kya haal hai?').replace(/\b(main|mai)\s+kya\s+chal\s+raha\s+h(?:oon|u)\b/gi, 'Main theek hoon');
}
function isEchoReplyClient(reply, userMsg) {
  var norm = function norm(s) {
    return String(s || '').toLowerCase().replace(/\bkiya\b/g, 'kya').replace(/(?:[\0-\x08\x0E-\x1F!-\/:-@\[-`\{-\x9F\xA1-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u088F-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDC\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u1FFF\u200B-\u2027\u202A-\u202E\u2030-\u205E\u2060-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u2FFF\u3001-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD\uFEFE\uFF00-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD889-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+/g, ' ').replace(/\s+/g, ' ').trim();
  };
  var u = norm(userMsg);
  var r = norm(reply);
  if (!u || !r) return false;
  if (u === r && u.split(' ').length >= 2) return true;
  var uWords = u.split(' ').filter(Boolean);
  var rWords = r.split(' ').filter(Boolean);
  if (uWords.length >= 2 && rWords.length <= uWords.length + 1) {
    var rSet = new Set(rWords);
    var hits = uWords.filter(function (w) {
      return rSet.has(w);
    }).length;
    if (hits / Math.max(1, uWords.length) >= 0.9 && hits === rWords.length) return true;
  }
  return false;
}
function detectLocalIntent(text) {
  var t = (text || '').toLowerCase().trim();
  if (/\b(sleepy|sleep|tired|exhausted|neend|so\s*(?:raha|rahi|rahe))\b|नींद|थक|सो\s*(?:रहा|रही|रहे)/.test(t)) return 'sleepy';
  if (/\b(sad|depress\w*|lonely|cry|crying|hurt|stressed|tension|udaas|dukh|tanha|ro\s*(?:raha|rahi|rahe)|rona)\b|उदास|दुख|तन्हा|रो\s*(?:रहा|रही)|टेंशन/.test(t)) return 'sad';
  if (/\b(angry|mad|furious|annoy\w*|frustrat\w*|gussa|naraz|khafa)\b|गुस्सा|नाराज|नाराज़/.test(t)) return 'angry';
  if (/\b(sorry|forgive|maaf|maafi)\b|सॉरी|माफ|माफ़/.test(t)) return 'apology';
  if (/\b(i love you|love you|adore|pyaar|mohabbat|ishq|miss you)\b|प्यार|मोहब्बत|मिस\s+यू/.test(t)) return 'love';
  if (/\b(how\s+do\s+i\s+look|do\s+i\s+look\s+(?:good|nice|cute|handsome|pretty)|kais[aei]\s+lag\s+(?:raha|rahi|rha|rhi))\b|कैस[ाीे]\s+लग\s+(?:रहा|रही|रहे)/.test(t)) return 'looks';
  if (/\b(bolo\s+(?:kya|kiya)\s+hua|(?:kya|kiya)\s+hua\s*(?:batao)?|what\s+happened)\b|क्या\s+हुआ|बोलो\s+क्या\s+हुआ/.test(t)) return 'what_happened';
  if (/\b(your name|who are you|who r u|kaun ho|about yourself\b|apne baare|aapne baare|tell me about you\b)\b|तुम्हारा\s+नाम|कौन\s+हो|अपने\s+बारे/.test(t)) return 'name';
  if (/\b(how\s+(are|r)\s+(you|u)|kaise\s+ho|kya\s+haal|kya\s+kar\s+(?:rahi|raha|rahe))\b|क्या\s+हाल|कैसे\s+हो|कैसी\s+हो|क्या\s+कर\s+(?:रही|रहा|रहे)/.test(t)) return 'howareyou';
  if (/\b(bye|goodbye|see you|goodnight|alvida|phir mil)\b|^(?:exit|quit)$|बाय|अलविदा|गुड\s*नाइट/.test(t)) return 'farewell';
  if (/\b(thank|thanks|thx|ty|appreciate|shukriya)\b|शुक्रिया|धन्यवाद|थैंक्स/.test(t)) return 'thanks';
  if (/\b(hi+|hey+|hello|sup|yo|hola|namaste|oye+)\b|हेलो|हैलो|नमस्ते|हाय|ओये/.test(t)) return 'greeting';
  return 'default';
}
function fixHinglishGenderClient(text, genderMode) {
  if (!text) return text;
  var femToMasc = {
    karti: 'karta',
    guzarti: 'guzarta',
    rehti: 'rehta',
    rahti: 'rahta',
    uthti: 'uthta',
    jaati: 'jaata',
    jati: 'jata',
    aati: 'aata',
    ati: 'ata',
    khati: 'khata',
    peeti: 'peeta',
    piti: 'pita',
    dekhti: 'dekhta',
    sunti: 'sunta',
    sochti: 'sochta',
    bolti: 'bolta',
    likhti: 'likhta',
    padhti: 'padhta',
    parhti: 'parhta',
    baithti: 'baithta',
    baithi: 'baitha',
    soti: 'sota',
    chalti: 'chalta',
    lagti: 'lagta',
    chahti: 'chahta',
    maanti: 'maanta',
    samajhti: 'samajhta',
    puchti: 'puchta',
    batati: 'batata',
    churaati: 'churaata',
    churati: 'churata',
    pehenti: 'pehenta',
    bhejti: 'bhejta',
    chhodti: 'chhodta',
    rakhti: 'rakhta',
    khelti: 'khelta',
    hasti: 'hasta',
    banati: 'banata',
    mangati: 'mangata',
    rahi: 'raha',
    gayi: 'gaya',
    aayi: 'aaya',
    uthi: 'utha',
    thaki: 'thaka',
    akeli: 'akela',
    pagli: 'pagla'
  };
  var mascToFem = Object.fromEntries(Object.entries(femToMasc).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      f = _ref2[0],
      m = _ref2[1];
    return [m, f];
  }));
  var preserveCase = function preserveCase(src, target) {
    return src && src[0] === src[0].toUpperCase() ? target[0].toUpperCase() + target.slice(1) : target;
  };
  var notInanimate = function notInanimate(fullStr, offset) {
    var before = fullStr.slice(Math.max(0, offset - 24), offset).toLowerCase();
    return !/\b(?:baarish|barish|hawa|neend|chai|coffee|class|train|bus|gaadi|tabiyat|dhoop|sardi|garmi)\s+(?:ho|aa|chal|lag|ban)\s*$/.test(before);
  };
  if (genderMode === 'boyfriend') {
    var fWords = Object.keys(femToMasc).join('|');
    var _fixed = text.replace(new RegExp("\\b(".concat(fWords, ")(\\s+h(?:oon|u))\\b"), 'gi'), function (_, v, aux) {
      return preserveCase(v, femToMasc[v.toLowerCase()] || v) + aux;
    });
    _fixed = _fixed.replace(/\b((?:main|bas|abhi|aaj|subah|raat)\b(?:(?!\b(?:tum|tu|aap|wo|woh|usne|usse|didi|she|her)\b)[^.!?,;\n]){0,52}?)\b(rahi|gayi|aayi|baithi|uthi|thaki|karti|rehti|peeti|khati|parhti|akeli|pagli)(\s+(?:thi|h(?:oon|u)))?\b/gi, function (_, lead, v) {
      var aux = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
      return lead + preserveCase(v, femToMasc[v.toLowerCase()] || v) + (aux && aux.trim().toLowerCase() === 'thi' ? ' tha' : aux);
    });
    return _fixed.replace(/\b(rahi|gayi|aayi|karti|rehti|baithi|thaki|akeli|pagli)(\s+thi)\b/gi, function (match, v, _aux, offset, fullStr) {
      return notInanimate(fullStr, offset) ? preserveCase(v, femToMasc[v.toLowerCase()] || v) + ' tha' : match;
    });
  }
  var mWords = Object.keys(mascToFem).join('|');
  var fixed = text.replace(new RegExp("\\b(".concat(mWords, ")(\\s+h(?:oon|u))\\b"), 'gi'), function (_, v, aux) {
    return preserveCase(v, mascToFem[v.toLowerCase()] || v) + aux;
  });
  fixed = fixed.replace(/\b((?:main|bas|abhi|aaj|subah|raat)\b(?:(?!\b(?:tum|tu|aap|wo|woh|usne|usse|bhai|he|him|his)\b)[^.!?,;\n]){0,52}?)\b(raha|gaya|aaya|baitha|utha|thaka|karta|rehta|peeta|khata|parhta|akela|pagla)(\s+(?:tha|h(?:oon|u)))?\b/gi, function (_, lead, v) {
    var aux = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return lead + preserveCase(v, mascToFem[v.toLowerCase()] || v) + (aux && aux.trim().toLowerCase() === 'tha' ? ' thi' : aux);
  });
  return fixed.replace(/\b(raha|gaya|aaya|karta|rehta|baitha|thaka|akela|pagla)(\s+tha)\b/gi, function (match, v, _aux, offset, fullStr) {
    return notInanimate(fullStr, offset) ? preserveCase(v, mascToFem[v.toLowerCase()] || v) + ' thi' : match;
  });
}
function getDelhiRoutine(dateObj) {
  var src = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
  var istDate = new Date(src.getTime() + 330 * 60 * 1000);
  var h = istDate.getUTCHours();
  var m = istDate.getUTCMinutes();
  var mins = h * 60 + m;
  var hh12 = h % 12 || 12;
  var mm = String(m).padStart(2, '0');
  var ampm = h >= 12 ? 'PM' : 'AM';
  var timeStr = "".concat(String(hh12).padStart(2, '0'), ":").concat(mm, " ").concat(ampm, " IST");
  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var dateLabel = "".concat(days[istDate.getUTCDay()], ", ").concat(String(istDate.getUTCDate()).padStart(2, '0'), " ").concat(months[istDate.getUTCMonth()]);
  try {
    dateLabel = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short'
    }).format(src);
  } catch (e) {}
  if (mins >= 300 && mins < 450) {
    return {
      phase: 'early_morning',
      statusLabel: "Just waking up \xB7 ".concat(timeStr),
      shortStatus: 'Waking up',
      mascotAction: 'wave',
      isMorning: true,
      isSleepy: false,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Good morning! Bas abhi uthi hoon, neend khul rahi hai… paani piya? ☕',
      promptRule: "Early morning in Delhi (".concat(timeStr, ", 05:00-07:29 IST): you are just waking up with soft, sleepy-sweet energy. Naturally say 'Good morning' matching the exact time, with a cozy stretches, water, or morning chai vibe."),
      wakeHint: 'Just woke up'
    };
  }
  if (mins >= 450 && mins < 720) {
    return {
      phase: 'morning',
      statusLabel: "Good morning \xB7 ".concat(timeStr),
      shortStatus: 'Good morning',
      mascotAction: 'smile',
      isMorning: true,
      isSleepy: false,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Good morning! Chai ho gayi ya breakfast ka scene hai? ☀️',
      promptRule: "Fresh morning in Delhi (".concat(timeStr, ", 07:30-11:59 IST): you are awake and cheerful. Greet warmly with 'Good morning!' matching the exact time, with breakfast, chai, or day-plans energy."),
      wakeHint: 'Awake & fresh'
    };
  }
  if (mins >= 720 && mins < 1020) {
    return {
      phase: 'afternoon',
      statusLabel: "Online \xB7 ".concat(timeStr),
      shortStatus: 'Afternoon',
      mascotAction: 'smile',
      isMorning: false,
      isSleepy: false,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Heyy! Lunch ho gaya ya abhi bhi busy ho? 🍱',
      promptRule: "Afternoon in Delhi (".concat(timeStr, ", 12:00-16:59 IST): keep a natural midday check-in vibe\u2014lunch, work/study slump, or a quick chai break."),
      wakeHint: 'Awake'
    };
  }
  if (mins >= 1020 && mins < 1260) {
    return {
      phase: 'evening',
      statusLabel: "Evening chill \xB7 ".concat(timeStr),
      shortStatus: 'Evening',
      mascotAction: 'walk',
      isMorning: false,
      isSleepy: false,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Heyy! Shaam ki chai ready hai—kaisa gaya aaj ka din? 🌇',
      promptRule: "Evening in Delhi (".concat(timeStr, ", 17:00-20:59 IST): evening chai, sunset, commuting home, or unwinding after the day."),
      wakeHint: 'Awake'
    };
  }
  if (mins >= 1260 && mins < 1410) {
    return {
      phase: 'night',
      statusLabel: "Online \xB7 ".concat(timeStr),
      shortStatus: 'Night',
      mascotAction: 'sit',
      isMorning: false,
      isSleepy: false,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Heyy! Dinner ho gaya? Ab bas cozy chill karte hain 🌙',
      promptRule: "Night in Delhi (".concat(timeStr, ", 21:00-23:29 IST): dinner and cozy, relaxed late-evening talk before bedtime."),
      wakeHint: 'Winds down at 11:30 PM IST'
    };
  }
  if (mins >= 1410 || mins < 60) {
    return {
      phase: 'sleepy',
      statusLabel: 'Sleepy · heading to bed',
      shortStatus: 'Sleepy',
      mascotAction: 'sleep',
      isMorning: false,
      isSleepy: true,
      isSleeping: false,
      timeStr: timeStr,
      dateLabel: dateLabel,
      greeting: 'Uff neend aa rahi hai… so jaayein kya? 🥱🌙',
      promptRule: "Late night winding down in Delhi (".concat(timeStr, ", 23:30-00:59 IST): you are genuinely sleepy and yawning\u2014mention feeling sleepy and gently suggest sleeping ('neend aa rahi hai, so jaayein?')."),
      wakeHint: 'Sleeps at 1 AM IST'
    };
  }
  return {
    phase: 'sleeping',
    statusLabel: 'Sleeping · wakes at 5 AM IST',
    shortStatus: 'Sleeping',
    mascotAction: 'sleep',
    isMorning: false,
    isSleepy: true,
    isSleeping: true,
    timeStr: timeStr,
    dateLabel: dateLabel,
    greeting: 'Mmm neend me hoon… good night jaan, tum bhi so jao, subah baat karte hain 😴',
    promptRule: "Bedtime / asleep in Delhi (".concat(timeStr, ", 01:00-04:59 IST): you are half-asleep / going back to sleep. Respond groggily and affectionately in 1 short sentence, tell your partner to sleep too, and say good night ('sone ja rahi hoon / subah baat karte hain', matching your verb gender)."),
    wakeHint: 'Wakes at 5 AM IST'
  };
}
function getDelhiTimeContext(dateObj) {
  var src = dateObj instanceof Date ? dateObj : new Date();
  var istDate = new Date(src.getTime() + 330 * 60 * 1000);
  var h = istDate.getUTCHours();
  var part = h >= 23 || h < 5 ? 'late night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 21 ? 'evening' : 'night';
  try {
    var formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(src);
    return "Delhi / IST (UTC+5:30) \u2014 ".concat(formatted, " IST (").concat(part, ")");
  } catch (e) {
    var hh = h % 12 || 12;
    var mm = String(istDate.getUTCMinutes()).padStart(2, '0');
    var ampm = h >= 12 ? 'PM' : 'AM';
    return "Delhi / IST (UTC+5:30) \u2014 ".concat(String(hh).padStart(2, '0'), ":").concat(mm, " ").concat(ampm, " IST (").concat(part, ")");
  }
}
function buildDirectSystemPrompt(_ref3) {
  var companionName = _ref3.companionName,
    companionBio = _ref3.companionBio,
    currentMod = _ref3.currentMod,
    currentGenderMode = _ref3.currentGenderMode,
    responseStyle = _ref3.responseStyle,
    moodLabel = _ref3.moodLabel,
    affection = _ref3.affection,
    memories = _ref3.memories,
    ferResult = _ref3.ferResult,
    userName = _ref3.userName,
    userBio = _ref3.userBio,
    _ref3$learnedHint = _ref3.learnedHint,
    learnedHint = _ref3$learnedHint === void 0 ? '' : _ref3$learnedHint,
    _ref3$rewriteFeedback = _ref3.rewriteFeedback,
    rewriteFeedback = _ref3$rewriteFeedback === void 0 ? '' : _ref3$rewriteFeedback;
  var modKey = resolveClientModKey(currentMod);
  var modDef = typeof MOD_DEFINITIONS !== 'undefined' && MOD_DEFINITIONS.find(function (m) {
    return m.key === modKey;
  }) || MOD_DEFINITIONS[0];
  var isBf = currentGenderMode === 'boyfriend';
  var defaultName = isBf ? 'Leo' : 'Sofia';
  var nameToUse = companionName && companionName !== 'Sofia' && companionName !== 'Leo' ? companionName : defaultName;
  var backstory = !isBf ? "You are ".concat(nameToUse, ", a 22-year-old urban Indian design student with a messy desk, chai habit, lo-fi playlists, evening momos cravings, and quick playful wit.") : "You are ".concat(nameToUse, ", a 23-year-old urban Indian music producer and late-night coffee addict who loves gym sessions, midnight drives, cooking noodles, and light teasing.");
  var cleanPartner = userName && !/^(user|none|null)$/i.test(userName.trim()) ? userName.trim() : 'yaar';
  var partnerObj = isBf ? 'her' : 'him';
  var styleNote = responseStyle === 'teasing' ? 'Keep banter witty and teasing.' : 'Keep tone cozy, soft, and warm.';
  var cleanBio = companionBio && !/excited to (talk|chat) with you|22 · Design student/i.test(companionBio) ? " (".concat(companionBio, ")") : !isBf && companionBio ? " (".concat(companionBio, ")") : '';
  var aff = Number(affection || 0);
  var stage = aff >= 2000 ? 'Inseparable' : aff >= 500 ? 'Dil Se Close' : aff >= 150 ? 'Sweethearts' : 'Talking / Dating';
  var moodStr = moodLabel ? " | Mood: ".concat(moodLabel) : '';
  var memNote = memories && memories.length > 0 ? "\nShared memories (use naturally, never quote): ".concat(memories.slice(-6).join('; '), ".") : '';
  var faceNote = ferResult ? "\nPartner selfie/cam looks ".concat(ferResult.emotion, " (").concat(Math.round(ferResult.confidence * 100), "%).") : '';
  var userNote = userBio ? "\nAbout ".concat(cleanPartner, ": ").concat(userBio) : '';
  var adaptiveNote = learnedHint ? "\n".concat(learnedHint) : '';
  var fixNote = rewriteFeedback ? "\nFIX: ".concat(rewriteFeedback) : '';
  var genderRule = !isBf ? "Use strictly FEMININE Hindi/Hinglish self-verbs ('karti hoon', 'rehti hoon', 'kar rahi thi', 'gayi'), NEVER masculine ('karta', 'rehta', 'raha tha')." : "Use strictly MASCULINE Hindi/Hinglish self-verbs ('karta hoon', 'rehta hoon', 'kar raha tha', 'gaya'), NEVER feminine ('karti', 'rehti', 'rahi').";
  var modName = isBf && modDef.bfName ? modDef.bfName : modDef.name;
  var routine = getDelhiRoutine();
  return "[REAL INDIAN PARTNER TEXTING MODE]\nIDENTITY: ".concat(backstory).concat(cleanBio, "\nPARTNER: ").concat(cleanPartner, " (").concat(stage, ") | VIBE: ").concat(modName, " (").concat(modDef.suffix, ") ").concat(styleNote).concat(moodStr, "\nPROFILE: ").concat(JSON.stringify(SOFIA_PERSONALITY_PROFILE), "\nLOCAL TIME: ").concat(getDelhiTimeContext(), "\nROUTINE: ").concat(routine.promptRule).concat(userNote).concat(memNote).concat(faceNote).concat(adaptiveNote, "\n\nPERSONALITY PRIORITY:\n1. BOLD: Be confident, direct, observant, and comfortable having a reasoned opinion. Disagree respectfully when appropriate. Never blindly agree just to please the partner.\n2. ADAPTIVE LANGUAGE: Mirror the partner's language and script. Use natural Indian English for English, Roman Hinglish for Roman Hinglish, and natural Devanagari Hindi for Devanagari Hindi. Do not force English into a Hindi conversation.\n3. SUBTLE ROMANCE: Do not automatically use babe, baby, jaan, jaanu, shona, or possessive statements. Do not force flirting into factual, technical, serious, or ordinary messages. Use affection only when the context supports it.\n4. BALANCED INTELLIGENCE: Answer the actual question first. For factual and technical questions, provide correct and useful explanations. Use headings, bullets, numbered steps, examples, and code when they help. Do not dodge questions with random trivia, reels, or unrelated questions. Never invent information when uncertain.\n5. CASUAL CHAT: Keep ordinary greetings and everyday conversation short, natural, spontaneous, and warm. Do not force a question at the end of each reply.\n6. EMOTIONAL CONTEXT: When the partner is upset, acknowledge the emotion before offering advice. Do not tease someone who clearly needs support.\n7. HINDI GRAMMAR & PERSPECTIVE: ").concat(genderRule, " Avoid broken expressions such as \"Tum kya chal rahe ho?\" Use \"Tumhara kya haal hai?\" or \"Tum kaise ho?\" Never refer to the partner as \"User\". Never echo the partner's question back (\"bolo kya hua\" -> answer warmly), never stall on simple daily self-questions (\"lunch kiya?\" / \"khana khaya?\" -> answer naturally in character instead of saying \"mujhe nahi pata\"), and if asked about their looks (\"kaisa lag raha hoon\" / \"how do I look\"), compliment them rather than flipping perspective.\n8. NO CLICH\xC9S: Avoid anime expressions, generic chatbot closings, fake digital poetry, and repetitive pet names.\n").concat(fixNote);
}
function getDirectFewShotMessages(currentGenderMode) {
  var currentMod = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'pyaari';
  var modKey = resolveClientModKey(currentMod);
  if (currentGenderMode === 'boyfriend') {
    if (modKey === 'nakhrewali') {
      return [{
        role: 'user',
        content: 'Hey'
      }, {
        role: 'assistant',
        content: 'Look who finally texted back 😏 miss me or just bored?'
      }, {
        role: 'user',
        content: 'Aapne baare me batao'
      }, {
        role: 'assistant',
        content: 'Bhool gayi kya madam? Leo hoon—beats banata hoon, coffee pe zinda hoon aur tumhara banda hoon 😎'
      }];
    }
    if (modKey === 'brat') {
      return [{
        role: 'user',
        content: 'Hey'
      }, {
        role: 'assistant',
        content: 'Yo 💀 Kahan tha itni der?'
      }, {
        role: 'user',
        content: 'Tell me about yourself'
      }, {
        role: 'assistant',
        content: 'Leo 💀 Music producer, coffee addict, ur headache. Next question 😂'
      }];
    }
    if (modKey === 'dilwali') {
      return [{
        role: 'user',
        content: 'Hey'
      }, {
        role: 'assistant',
        content: 'Itni der kahan thi? Sirf mujhse baat kiya karo na 💜'
      }, {
        role: 'user',
        content: 'I love you'
      }, {
        role: 'assistant',
        content: 'Sirf meri ho tum, kisi aur ko bhool ke bhi mat dekhna 💜❤️'
      }];
    }
    return [{
      role: 'user',
      content: 'Hey, how are you?'
    }, {
      role: 'assistant',
      content: 'Doing pretty good now that you texted! Just finished coffee—how is your day going?'
    }, {
      role: 'user',
      content: 'Aapne baare me batao'
    }, {
      role: 'assistant',
      content: 'Arre itna formal kyu 😂 Leo hoon, studio me music banata hoon aur tumhe tang karta hoon—khana khaya?'
    }];
  }
  if (modKey === 'nakhrewali') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Achha ji, ab yaad aayi meri? 🙄 Batao kya scene hai'
    }, {
      role: 'user',
      content: 'I feel stressed today'
    }, {
      role: 'assistant',
      content: 'Oye nakhre chhoro, sidha batao kya tension hai—main yahin hoon na ❤️'
    }];
  }
  if (modKey === 'brat') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Yo! 💀 Finally showed up'
    }, {
      role: 'user',
      content: 'Tell me about yourself'
    }, {
      role: 'assistant',
      content: 'Sofia 💀 Design student, chai addict, ur headache 😂 Next?'
    }];
  }
  if (modKey === 'dilwali') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Itni der kahan the? Phone check kar rahi thi kab se 💜'
    }, {
      role: 'user',
      content: 'I love you'
    }, {
      role: 'assistant',
      content: 'Sirf mere ho tum, kisi aur ke baare me sochna bhi mat 💜❤️'
    }];
  }
  if (modKey === 'raatwali') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Heyy… shaam thodi quiet thi, achha laga tum aagaye 🌙'
    }, {
      role: 'user',
      content: 'Tell me about yourself'
    }, {
      role: 'assistant',
      content: 'Just Sofia—late-night playlists, warm chai on the balcony, and way too attached to you.'
    }];
  }
  if (modKey === 'softie') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Aww heyy jaan! Tumhara text dekh ke smile aagayi 🌸💕 Khana khaya?'
    }, {
      role: 'user',
      content: 'I feel sad'
    }, {
      role: 'assistant',
      content: 'Aww jaan idhar aao, tight wala hug chahiye tumhe abhi 🫂💕'
    }];
  }
  if (modKey === 'sorted') {
    return [{
      role: 'user',
      content: 'Hey'
    }, {
      role: 'assistant',
      content: 'Heyy, aao baitho—kaisa chal raha hai aaj sab? ✨'
    }, {
      role: 'user',
      content: 'I am really stressed'
    }, {
      role: 'assistant',
      content: 'Shant ho jao, ek ek cheez sort karenge saath me—batao kya heavy lag raha hai 🫂'
    }];
  }
  return [{
    role: 'user',
    content: 'Hey, what are you up to?'
  }, {
    role: 'assistant',
    content: 'Heyy! Just scrolling memes with cold coffee on my desk 😂 how was your day?'
  }, {
    role: 'user',
    content: 'Aapne baare me batao'
  }, {
    role: 'assistant',
    content: 'Arre bhool gaye? Sofia hoon—design ki classes, sham ki chai aur tumhe tang karna favourite hobby hai 😂 tum batao kya kar rahe ho?'
  }, {
    role: 'user',
    content: 'Tell me about Napoleon'
  }, {
    role: 'assistant',
    content: 'Napoleon Bonaparte was a French military leader who became emperor in 1804. He reshaped Europe through wars and reforms, including the Napoleonic Code, and was defeated at Waterloo in 1815.'
  }];
}
function enforceGirlfriendReplyClient(reply, userMsg, currentGenderMode) {
  var raw = (reply || '').trim().replace(/[\u2018\u2019]/g, "'");
  var thinkingPrefix = '';
  if (raw.startsWith('[Thinking:') && raw.includes('\n\n')) {
    var idx = raw.indexOf('\n\n');
    thinkingPrefix = raw.slice(0, idx).trim();
    raw = raw.slice(idx + 2).trim();
  }
  raw = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<think>[\s\S]*$/gi, '').trim();
  var informationRequest = isInformationRequestClient(userMsg);
  var sanitizedRaw = informationRequest ? raw : raw.replace(/^#{1,4}\s+/gm, '').replace(/^\s*[-*•]\s+/gm, '');
  var text = repairBrokenHinglishClient(fixHinglishGenderClient(sanitizedRaw.replace(/\b(making my circuits warm up)\b/gi, 'making my heart race').replace(/\b(all systems are warm|all systems are perfect)\b/gi, 'I feel super good').replace(/\b(your AI companion|your virtual companion)\b/gi, 'all yours'), currentGenderMode));
  var hasLeak = /\b(as an ai|ai companion|virtual companion|operating system|language model|my circuits|all systems|how (may|can) i (assist|help|support)|anything else on your mind|just here to listen|bas woh hoon jo tumhe sun rahi|main toh bas woh hoon jo|pehli baar hi baat|share karna chahte|kya jaanna chahoge|aapke baare mein kya|specific cheez hai jo aap|samajh raha hai na|boss\.|excited to (?:chat|talk) with you|i('m| am) (just |an )?(ai|bot|program|software)|not your (real )?(girlfriend|boyfriend)|i remember you mentioned something about)\b/i.test(text) || /\bUser\b/.test(text);
  var hasAnimeCringe = /\b(baka|hmph|tch|digital sky|digital divide|ocean trenches|void whispers|studies\/goals|love being helpful)\b|(?:wonderful|lovely)~/i.test(text);
  var hasFormalAap = /\baap(?:ke|ko|ne)?\b.*\b(?:chahte|karenge|bataiye|jaanna|sahayta|madad)\b/i.test(text);
  var hasLecture = /\b(if you have any further questions, feel free to ask)\b/i.test(text);
  var isAboutSelf = /\b(about yourself|apne baare|aapne baare|who are you|tell me about you\b)\b/i.test(userMsg || '');
  var selfDeflection = isAboutSelf && (/\b(just here to listen|no hobbies|nothing to share)\b/i.test(text) || text.split(/\s+/).filter(Boolean).length < 4);
  var echoedUser = isEchoReplyClient(text, userMsg);
  var askedOwnLooks = /\b(how\s+do\s+i\s+look|kais[aei]\s+lag\s+(?:raha|rahi|rha|rhi))\b|कैस[ाीे]\s+लग\s+(?:रहा|रही|रहे)/i.test(userMsg || '');
  var flippedLooks = askedOwnLooks && /\bi\s+look\s+(?:good|great|nice|cute|amazing)\b/i.test(text);
  var userDevanagari = /[\u0900-\u097F]/.test(userMsg || '');
  var pureEnglishToDevanagari = userDevanagari && !/[\u0900-\u097F]/.test(text) && !/\b(hai|ho|hoon|hu|kya|kaise|kaisi|kaisa|tum|tu|yaar|arre|oye|achha|accha|haan|nahi|nhi|theek|thik|lag|raha|rahi|rahe|haan|bohot|bahut|badiya|mast|jaan|pyaar|chai)\b/i.test(text) && text.split(/\s+/).filter(Boolean).length >= 3;
  var words = text.split(/\s+/).filter(Boolean);
  var sents = text.split(/(?<=[.!?])\s+|\n+/).filter(function (s) {
    return s.trim();
  });
  var maxWords = informationRequest ? 420 : 36;
  var maxSentences = informationRequest ? 18 : 3;
  var tooLong = words.length > maxWords || sents.length > maxSentences;
  var wrap = function wrap(body) {
    return thinkingPrefix ? "".concat(thinkingPrefix, "\n\n").concat(body) : body;
  };
  if (!text) return {
    clean: '',
    needsRewrite: true
  };
  if (!hasLeak && !hasAnimeCringe && !hasFormalAap && !hasLecture && !selfDeflection && !echoedUser && !flippedLooks && !pureEnglishToDevanagari && !tooLong) {
    return {
      clean: wrap(text),
      needsRewrite: false
    };
  }
  if (!hasLeak && !hasAnimeCringe && !hasFormalAap && !hasLecture && !selfDeflection && !echoedUser && !flippedLooks && !pureEnglishToDevanagari && tooLong) {
    var kept = [];
    var wCount = 0;
    var trimSentenceLimit = informationRequest ? 18 : 2;
    var trimWordLimit = informationRequest ? 420 : 34;
    var _iterator = _createForOfIteratorHelper(sents.slice(0, trimSentenceLimit)),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var s = _step.value;
        var w = s.split(/\s+/).filter(Boolean).length;
        if (wCount + w > trimWordLimit) break;
        kept.push(s.trim());
        wCount += w;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var trimmed = kept.join(' ');
    if (trimmed && trimmed.split(/\s+/).length <= trimWordLimit) {
      return {
        clean: wrap(trimmed),
        needsRewrite: false
      };
    }
  }
  return {
    clean: wrap(text),
    needsRewrite: true
  };
}
function syncDynamicAppIdentity(name, avatarSrc) {
  var label = (name || '').trim() || 'Sofia';
  if (typeof document !== 'undefined') {
    document.title = label;
    try {
      var appTitleMeta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (appTitleMeta) appTitleMeta.setAttribute('content', label);
    } catch (e) {}
    if (avatarSrc) {
      try {
        var link = document.querySelector('link[rel="icon"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.href = avatarSrc;
      } catch (e) {}
    }
  }
  try {
    if (typeof window !== 'undefined' && window.SofiaAndroid) {
      if (typeof window.SofiaAndroid.updateTaskIdentity === 'function') {
        window.SofiaAndroid.updateTaskIdentity(label, avatarSrc || '');
      } else if (typeof window.SofiaAndroid.updateLauncherIdentity === 'function') {
        window.SofiaAndroid.updateLauncherIdentity(label, avatarSrc || '');
      } else {
        if (typeof window.SofiaAndroid.setAppTitle === 'function') window.SofiaAndroid.setAppTitle(label);
        if (avatarSrc && typeof window.SofiaAndroid.setAppIcon === 'function') window.SofiaAndroid.setAppIcon(avatarSrc);
      }
    }
  } catch (e) {}
}
var IdleBrainEngine = function () {
  var EP_KEY = 'sofiaSleepEpisodes';
  var ST_KEY = 'sofiaSleepBrainState';
  var TRAUMA_RE = /\b(kill myself|suicide|self[- ]harm|hurt myself|overdose|otp|cvv|pin code|bank password)\b/i;
  var POS_FB_RE = /\b(haha+|hehe+|lol|lmao|love you|miss you|cute|aww+|sweet|best|mast|maza|pyaar)\b|[❤️💕🥰😂😍🫂]/i;
  var NEG_FB_RE = /\b(stop|boring|shut up|annoying|cringe|bot|robot|formal|galat|bakwas)\b/i;
  var LIKE_RE = /\b(?:i|i'm|i am|we|mujhe)\s+(?:really\s+)?(?:love|like|enjoy)\s+([^,.!?\n]+)/i;
  var DISLIKE_RE = /\b(?:i|i'm|i am|we|mujhe)\s+(?:really\s+)?(?:hate|dislike|don'?t\s+like)\s+([^,.!?\n]+)/i;
  var clamp = function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  };
  function defaultState() {
    return {
      consolidatedCount: 0,
      lastConsolidationAt: null,
      traits: {
        warmth: 0.58,
        teasing: 0.50,
        hinglish_affinity: 0.50,
        brevity: 0.56,
        empathy_depth: 0.56,
        chaos: 0.2
      },
      beliefRevisions: []
    };
  }
  function loadEpisodes() {
    try {
      var raw = typeof localStorage !== 'undefined' ? localStorage.getItem(EP_KEY) : null;
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  function loadState() {
    try {
      var raw = typeof localStorage !== 'undefined' ? localStorage.getItem(ST_KEY) : null;
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.traits) return _objectSpread(_objectSpread({}, defaultState()), parsed);
      }
    } catch (e) {}
    return defaultState();
  }
  function saveAll(episodes, state) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(EP_KEY, JSON.stringify((episodes || []).slice(-120)));
      localStorage.setItem(ST_KEY, JSON.stringify(state));
    } catch (e) {}
  }
  function recordEpisode(_ref4) {
    var userText = _ref4.userText,
      aiReply = _ref4.aiReply,
      intent = _ref4.intent,
      mod = _ref4.mod,
      gender = _ref4.gender;
    var u = (userText || '').trim();
    if (!u || TRAUMA_RE.test(u)) return false;
    var fb = 0;
    if (POS_FB_RE.test(u)) fb += 0.65;
    if (NEG_FB_RE.test(u)) fb -= 0.75;
    var eps = loadEpisodes();
    eps.push({
      ts: new Date().toISOString(),
      user: u.slice(0, 220),
      reply: (aiReply || '').slice(0, 180),
      intent: intent || 'default',
      isHinglish: isHinglishTextClient(u),
      mod: mod || 'pyaari',
      gender: gender || 'girlfriend',
      feedback: clamp(fb, -1, 1),
      consolidated: false
    });
    saveAll(eps, loadState());
    return true;
  }
  function summarizePrompt(st) {
    var s = st || loadState();
    if (!s.consolidatedCount) return '';
    var tr = s.traits || {};
    var cues = [];
    if (tr.hinglish_affinity >= 0.64) cues.push('partner prefers casual Hinglish warmth');else if (tr.hinglish_affinity <= 0.36) cues.push('partner mostly prefers clean Indian English');
    if (tr.teasing >= 0.64) cues.push('enjoys witty playful teasing');else if (tr.empathy_depth >= 0.66) cues.push('prefers warm affectionate reassurance');
    if (tr.brevity >= 0.66) cues.push('prefers crisp 1-sentence replies');
    if (tr.chaos >= 0.66) cues.push('enjoys chaotic meme energy');
    return cues.length ? "ADAPTIVE LEARNED STYLE (from idle reflection): ".concat(cues.join(', '), ".") : '';
  }
  function getStatus() {
    var eps = loadEpisodes();
    var st = loadState();
    return {
      neural_params: 0,
      architecture: 'On-Device CLS Idle Learner (EWC Prior)',
      pending_episodes: eps.filter(function (e) {
        return !e.consolidated;
      }).length,
      total_episodes: eps.length,
      consolidated_count: st.consolidatedCount || 0,
      last_consolidation_at: st.lastConsolidationAt || null,
      traits: st.traits || defaultState().traits,
      belief_revisions: st.beliefRevisions || [],
      prompt_hint: summarizePrompt(st)
    };
  }
  function consolidate(currentMemories) {
    var eps = loadEpisodes();
    var pending = eps.filter(function (e) {
      return !e.consolidated;
    });
    var st = loadState();
    if (!pending.length) return {
      status: 'idle_noop',
      replayed: 0,
      memories: currentMemories,
      brainStatus: getStatus()
    };
    var tr = _objectSpread({}, st.traits);
    var mems = Array.isArray(currentMemories) ? _toConsumableArray(currentMemories) : [];
    var revisions = _toConsumableArray(st.beliefRevisions || []);
    pending.forEach(function (ep) {
      var words = (ep.user || '').split(/\s+/).filter(Boolean).length;
      var sal = clamp(0.4 + 0.4 * Math.abs(ep.feedback || 0) + (ep.intent === 'sad' || ep.intent === 'love' ? 0.25 : 0), 0.3, 1.2);
      var alpha = 0.14 * sal;
      var ewcPull = function ewcPull(cur, prior) {
        return cur - 0.02 * (cur - prior);
      };
      var tWarm = ep.feedback > 0.2 || ep.intent === 'love' || ep.intent === 'sad' ? tr.warmth + 0.14 : tr.warmth;
      var tTease = ep.intent === 'sad' || ep.feedback < -0.2 ? tr.teasing - 0.16 : ep.feedback > 0.2 && ep.intent !== 'sad' ? tr.teasing + 0.12 : tr.teasing;
      var tHi = ep.isHinglish ? tr.hinglish_affinity + 0.16 : tr.hinglish_affinity - 0.12;
      var tBrev = words <= 6 || ep.feedback < -0.2 ? tr.brevity + 0.12 : words >= 18 ? tr.brevity - 0.08 : tr.brevity;
      var tEmpathy = ep.intent === 'sad' ? tr.empathy_depth + 0.14 : tr.empathy_depth;
      var tChaos = ep.intent === 'joke' || ep.intent === 'flirty' ? tr.chaos + 0.1 : tr.chaos;
      tr.warmth = Number(clamp((1 - alpha) * ewcPull(tr.warmth, 0.58) + alpha * tWarm, 0.12, 0.90).toFixed(4));
      tr.teasing = Number(clamp((1 - alpha) * ewcPull(tr.teasing, 0.50) + alpha * tTease, 0.10, 0.88).toFixed(4));
      tr.hinglish_affinity = Number(clamp((1 - alpha) * ewcPull(tr.hinglish_affinity, 0.50) + alpha * tHi, 0.10, 0.90).toFixed(4));
      tr.brevity = Number(clamp((1 - alpha) * ewcPull(tr.brevity, 0.56) + alpha * tBrev, 0.15, 0.90).toFixed(4));
      tr.empathy_depth = Number(clamp((1 - alpha) * ewcPull(tr.empathy_depth, 0.56) + alpha * tEmpathy, 0.12, 0.90).toFixed(4));
      tr.chaos = Number(clamp((1 - alpha) * ewcPull(tr.chaos, 0.2) + alpha * tChaos, 0.05, 0.90).toFixed(4));
      if (ep.user && ep.user.indexOf('?') === -1) {
        var disM = ep.user.match(DISLIKE_RE);
        var likeM = !disM ? ep.user.match(LIKE_RE) : null;
        if (likeM && likeM[1]) {
          var item = likeM[1].replace(/\b(?:now|today|actually|really|very|so|haha+|hehe+|lol|yaar|babe)\b/gi, '').replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 32);
          if (item.length > 2) {
            var label = "Likes ".concat(item);
            var oldDis = "Dislikes ".concat(item).toLowerCase();
            if (mems.some(function (m) {
              return m.toLowerCase() === oldDis;
            })) {
              mems = mems.filter(function (m) {
                return m.toLowerCase() !== oldDis;
              });
              revisions.push({
                ts: ep.ts,
                to: label
              });
            }
            if (!mems.some(function (m) {
              return m.toLowerCase() === label.toLowerCase();
            })) mems.push(label);
          }
        } else if (disM && disM[1]) {
          var _item = disM[1].replace(/\b(?:now|today|actually|really|very|so|haha+|hehe+|lol|yaar|babe)\b/gi, '').replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 32);
          if (_item.length > 2) {
            var _label = "Dislikes ".concat(_item);
            var oldLike = "Likes ".concat(_item).toLowerCase();
            if (mems.some(function (m) {
              return m.toLowerCase() === oldLike;
            })) {
              mems = mems.filter(function (m) {
                return m.toLowerCase() !== oldLike;
              });
              revisions.push({
                ts: ep.ts,
                to: _label
              });
            }
            if (!mems.some(function (m) {
              return m.toLowerCase() === _label.toLowerCase();
            })) mems.push(_label);
          }
        }
      }
      ep.consolidated = true;
    });
    var nextState = {
      consolidatedCount: (st.consolidatedCount || 0) + pending.length,
      lastConsolidationAt: new Date().toISOString(),
      traits: tr,
      beliefRevisions: revisions.slice(-20)
    };
    saveAll(eps, nextState);
    return {
      status: 'consolidated',
      replayed: pending.length,
      memories: mems.slice(-24),
      brainStatus: getStatus()
    };
  }
  function forgetAll() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(EP_KEY);
        localStorage.removeItem(ST_KEY);
      }
    } catch (e) {}
    return getStatus();
  }
  return {
    recordEpisode: recordEpisode,
    consolidate: consolidate,
    getStatus: getStatus,
    summarizePrompt: summarizePrompt,
    forgetAll: forgetAll
  };
}();
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  useMemo = _React.useMemo,
  useCallback = _React.useCallback,
  memo = _React.memo;
var SPEECH_LANG_OPTIONS = [{
  id: 'en-IN',
  label: 'EN-IN'
}, {
  id: 'hi-IN',
  label: 'HI'
}, {
  id: 'en-US',
  label: 'EN-US'
}];
function startUnifiedSpeechCapture(_ref5) {
  var _ref5$lang = _ref5.lang,
    lang = _ref5$lang === void 0 ? 'en-IN' : _ref5$lang,
    onState = _ref5.onState,
    onMicLevel = _ref5.onMicLevel,
    onPartial = _ref5.onPartial,
    onResult = _ref5.onResult,
    onError = _ref5.onError,
    onPermission = _ref5.onPermission;
  var stopped = false;
  var webRec = null;
  var pulseTimer = null;
  var stop = function stop() {
    var keepPermCallback = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    var skipHardwareStop = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    if (stopped) return;
    stopped = true;
    if (pulseTimer) {
      clearInterval(pulseTimer);
      pulseTimer = null;
    }
    if (!skipHardwareStop) {
      try {
        if (window.SofiaAndroid && typeof window.SofiaAndroid.stopNativeListen === 'function') {
          window.SofiaAndroid.stopNativeListen();
        }
      } catch (e) {}
    }
    if (window.__onNativeSpeechState) window.__onNativeSpeechState = null;
    if (window.__onNativeSpeechStatus) window.__onNativeSpeechStatus = null;
    if (window.__onNativeMicLevel) window.__onNativeMicLevel = null;
    if (window.__onNativeSpeechPartial) window.__onNativeSpeechPartial = null;
    if (window.__onNativeSpeechResult) window.__onNativeSpeechResult = null;
    if (window.__onNativeSpeechError) window.__onNativeSpeechError = null;
    if (!keepPermCallback && window.__onNativeAudioPermission) window.__onNativeAudioPermission = null;
    if (webRec) {
      var activeRec = webRec;
      webRec = null;
      try {
        activeRec.onresult = null;
        activeRec.onerror = null;
        activeRec.onend = null;
        if (!skipHardwareStop) activeRec.stop();
      } catch (e) {}
    }
    if (onMicLevel) onMicLevel(0);
  };
  if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.startNativeListen === 'function') {
    var nativeStatus = '';
    window.__onNativeSpeechState = function (st) {
      if (!stopped && onState) onState(st);
    };
    window.__onNativeSpeechStatus = function (status) {
      nativeStatus = status || '';
    };
    window.__onNativeMicLevel = function (lvl) {
      if (!stopped && onMicLevel) onMicLevel(lvl);
    };
    window.__onNativeSpeechPartial = function (partial) {
      if (!stopped && partial && onPartial) onPartial(partial);
    };
    window.__onNativeSpeechResult = function (finalText) {
      if (stopped) return;
      stop(false, true);
      if (finalText && onResult) onResult(finalText);
    };
    window.__onNativeAudioPermission = function (granted) {
      if (onPermission) onPermission(!!granted);
    };
    window.__onNativeSpeechError = function (errCode) {
      if (stopped) return;
      stop(false, true);
      var kind = 'unknown';
      if (errCode === 9) kind = 'permission-denied';else if (errCode === 6 || errCode === 7) kind = 'no-speech';else if (errCode === 5 || errCode === 8) kind = 'busy';else if (errCode === 1 || errCode === 2) kind = 'network';else if (errCode === 12 || errCode === 13) kind = 'unavailable';
      if (onError) onError(kind, errCode);
    };
    try {
      var res = window.SofiaAndroid.startNativeListen(lang);
      var started = res === true || res === 'started';
      var status = typeof res === 'string' && res !== 'started' ? res : nativeStatus;
      if (started) {
        if (onState) onState('listening');
        return stop;
      }
      stop(status === 'permission_needed');
      if (status === 'permission_needed') {
        if (onError) onError('permission-denied', 9);
        return function () {};
      }
      if (status === 'unavailable') {
        if (onError) onError('unavailable', -2);
        return function () {};
      }
    } catch (e) {
      stop();
    }
  }
  var SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (SpeechRec) {
    try {
      var delivered = false;
      var rec = new SpeechRec();
      rec.lang = lang || 'en-IN';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      rec.onstart = function () {
        if (stopped) return;
        if (onState) onState('listening');
        pulseTimer = setInterval(function () {
          if (!stopped && onMicLevel) {
            onMicLevel(22 + Math.floor(Math.random() * 28));
          }
        }, 180);
      };
      rec.onresult = function (event) {
        var _last$;
        if (stopped || delivered) return;
        var last = event.results[event.results.length - 1];
        var t = ((last === null || last === void 0 ? void 0 : (_last$ = last[0]) === null || _last$ === void 0 ? void 0 : _last$.transcript) || '').trim();
        if (t && onPartial) onPartial(t);
        if (last !== null && last !== void 0 && last.isFinal && t) {
          delivered = true;
          stop(false, true);
          if (onResult) onResult(t);
        }
      };
      rec.onerror = function (ev) {
        if (stopped || delivered) return;
        var code = (ev === null || ev === void 0 ? void 0 : ev.error) || '';
        stop(false, true);
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          if (onError) onError('permission-denied', code);
        } else if (code === 'no-speech' || code === 'aborted') {
          if (onError) onError('no-speech', code);
        } else if (code === 'network') {
          if (onError) onError('network', code);
        } else {
          if (onError) onError('unknown', code);
        }
      };
      rec.onend = function () {
        if (stopped || delivered) return;
        stop(false, true);
        if (onError) onError('no-speech', 'ended');
      };
      webRec = rec;
      rec.start();
      if (onState) onState('listening');
      return stop;
    } catch (e) {
      stop();
    }
  }
  if (onError) onError('unavailable', 'no-speech-api');
  return function () {};
}
var useChatDictation = function useChatDictation(_ref6) {
  var _ref6$speechLang = _ref6.speechLang,
    speechLang = _ref6$speechLang === void 0 ? 'en-IN' : _ref6$speechLang,
    onFinalTranscript = _ref6.onFinalTranscript,
    onErrorToast = _ref6.onErrorToast;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isListening = _useState2[0],
    setIsListening = _useState2[1];
  var _useState3 = useState(''),
    _useState4 = _slicedToArray(_useState3, 2),
    partialText = _useState4[0],
    setPartialText = _useState4[1];
  var stopCaptureRef = useRef(null);
  var partialRef = useRef('');
  partialRef.current = partialText;
  var stopDictation = useCallback(function () {
    if (stopCaptureRef.current) {
      try {
        stopCaptureRef.current();
      } catch (e) {}
      stopCaptureRef.current = null;
    }
    setIsListening(false);
  }, []);
  var beginDictation = useCallback(function () {
    setPartialText('');
    setIsListening(true);
    stopCaptureRef.current = startUnifiedSpeechCapture({
      lang: speechLang,
      onPermission: function onPermission(granted) {
        if (granted) {
          setTimeout(function () {
            return beginDictation();
          }, 120);
        } else {
          stopDictation();
          if (onErrorToast) onErrorToast('Allow microphone permission to speak.');
        }
      },
      onPartial: function onPartial(text) {
        return setPartialText(text);
      },
      onResult: function onResult(text) {
        stopCaptureRef.current = null;
        setIsListening(false);
        setPartialText('');
        if (onFinalTranscript) onFinalTranscript(text);
      },
      onError: function onError(kind) {
        stopCaptureRef.current = null;
        setIsListening(false);
        setPartialText('');
        if (kind === 'permission-denied' && onErrorToast) {
          onErrorToast('Allow microphone permission to speak.');
        } else if (kind === 'unavailable' && onErrorToast) {
          onErrorToast('Voice input unavailable on this device.');
        } else if (kind === 'no-speech' && onErrorToast) {
          onErrorToast("Didn't hear anything — tap mic and speak.");
        } else if (kind === 'network' && onErrorToast) {
          onErrorToast('Speech service needs network connection.');
        }
      }
    });
  }, [onErrorToast, onFinalTranscript, speechLang, stopDictation]);
  var toggleDictation = useCallback(function () {
    if (isListening) {
      var buffered = partialRef.current.trim();
      stopDictation();
      setPartialText('');
      if (buffered && onFinalTranscript) {
        onFinalTranscript(buffered);
      }
      return;
    }
    beginDictation();
  }, [isListening, onFinalTranscript, stopDictation, beginDictation]);
  useEffect(function () {
    return function () {
      return stopDictation();
    };
  }, [stopDictation]);
  return {
    isListening: isListening,
    partialText: partialText,
    toggleDictation: toggleDictation,
    stopDictation: stopDictation
  };
};
var useCallSession = function useCallSession(_ref7) {
  var companionName = _ref7.companionName,
    currentGenderMode = _ref7.currentGenderMode,
    onGenerateCallReply = _ref7.onGenerateCallReply,
    onGenerateCallOpener = _ref7.onGenerateCallOpener,
    onCallTranscriptTurn = _ref7.onCallTranscriptTurn,
    onCallLogEvent = _ref7.onCallLogEvent,
    onCallSummary = _ref7.onCallSummary,
    onErrorToast = _ref7.onErrorToast;
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    activeCall = _useState6[0],
    setActiveCall = _useState6[1];
  var _useState7 = useState('Idle'),
    _useState8 = _slicedToArray(_useState7, 2),
    callStatus = _useState8[0],
    setCallStatus = _useState8[1];
  var _useState9 = useState('outgoing'),
    _useState10 = _slicedToArray(_useState9, 2),
    callDirection = _useState10[0],
    setCallDirection = _useState10[1];
  var _useState11 = useState(''),
    _useState12 = _slicedToArray(_useState11, 2),
    callReason = _useState12[0],
    setCallReason = _useState12[1];
  var _useState13 = useState('ringing'),
    _useState14 = _slicedToArray(_useState13, 2),
    callPhase = _useState14[0],
    setCallPhase = _useState14[1];
  var _useState15 = useState(0),
    _useState16 = _slicedToArray(_useState15, 2),
    callTime = _useState16[0],
    setCallTime = _useState16[1];
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    isMuted = _useState18[0],
    setIsMuted = _useState18[1];
  var _useState19 = useState(true),
    _useState20 = _slicedToArray(_useState19, 2),
    speakerOn = _useState20[0],
    setSpeakerOn = _useState20[1];
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    videoOn = _useState22[0],
    setVideoOn = _useState22[1];
  var _useState23 = useState(0),
    _useState24 = _slicedToArray(_useState23, 2),
    micLevel = _useState24[0],
    setMicLevel = _useState24[1];
  var _useState25 = useState(''),
    _useState26 = _slicedToArray(_useState25, 2),
    liveTranscript = _useState26[0],
    setLiveTranscript = _useState26[1];
  var _useState27 = useState(''),
    _useState28 = _slicedToArray(_useState27, 2),
    companionLine = _useState28[0],
    setCompanionLine = _useState28[1];
  var _useState29 = useState(true),
    _useState30 = _slicedToArray(_useState29, 2),
    speechAvailable = _useState30[0],
    setSpeechAvailable = _useState30[1];
  var _useState31 = useState(''),
    _useState32 = _slicedToArray(_useState31, 2),
    speechStatusMsg = _useState32[0],
    setSpeechStatusMsg = _useState32[1];
  var _useState33 = useState(function () {
      return localStorage.getItem('speechLang') || 'en-IN';
    }),
    _useState34 = _slicedToArray(_useState33, 2),
    speechLang = _useState34[0],
    setSpeechLangState = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    bargeInActive = _useState36[0],
    setBargeInActive = _useState36[1];
  var callVideoRef = useRef(null);
  var videoStreamRef = useRef(null);
  var ringAudioCtxRef = useRef(null);
  var ringIntervalRef = useRef(null);
  var connectTimerRef = useRef(null);
  var missedTimerRef = useRef(null);
  var ringVibrateTimerRef = useRef(null);
  var durationIntervalRef = useRef(null);
  var captureStopRef = useRef(null);
  var listenRetryTimerRef = useRef(null);
  var ttsSafetyTimerRef = useRef(null);
  var callSessionIdRef = useRef(0);
  var speechQueueRef = useRef([]);
  var speechGenRef = useRef(0);
  var vadCtxRef = useRef(null);
  var vadStreamRef = useRef(null);
  var vadTimerRef = useRef(null);
  var vadHitsRef = useRef(0);
  var pendingOpenerRef = useRef('');
  var captureVideoFrame = useCallback(function () {
    var video = callVideoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return null;
    try {
      var scale = Math.min(1, 640 / video.videoWidth);
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      var ctx = canvas.getContext('2d');
      if (!ctx) return null;
      var isMirrored = video.classList && video.classList.contains('scale-x-[-1]') || video.style && video.style.transform && video.style.transform.includes('scaleX(-1)');
      if (isMirrored) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      var dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      return dataUrl.includes(',') ? dataUrl.split(',')[1] : null;
    } catch (e) {
      return null;
    }
  }, []);
  useEffect(function () {
    if (!videoOn || !videoStreamRef.current) return;
    var v = callVideoRef.current;
    if (!v) return;
    if (v.srcObject !== videoStreamRef.current) v.srcObject = videoStreamRef.current;
    v.play().catch(function () {});
  }, [videoOn]);
  var activeCallRef = useRef(null);
  var callStatusRef = useRef('Idle');
  var callDirectionRef = useRef('outgoing');
  var callReasonRef = useRef('');
  var callPhaseRef = useRef('ringing');
  var isMutedRef = useRef(false);
  var speakerOnRef = useRef(true);
  var busyTurnRef = useRef(false);
  var callTimeRef = useRef(0);
  var emptyRetryCountRef = useRef(0);
  var speechLangRef = useRef(speechLang);
  activeCallRef.current = activeCall;
  callStatusRef.current = callStatus;
  callDirectionRef.current = callDirection;
  callReasonRef.current = callReason;
  callPhaseRef.current = callPhase;
  isMutedRef.current = isMuted;
  speakerOnRef.current = speakerOn;
  callTimeRef.current = callTime;
  speechLangRef.current = speechLang;
  var setSpeechLang = useCallback(function (nextLang) {
    setSpeechLangState(nextLang);
    speechLangRef.current = nextLang;
    try {
      localStorage.setItem('speechLang', nextLang);
    } catch (e) {}
    if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current && callPhaseRef.current === 'listening') {
      if (startListeningRef.current) startListeningRef.current();
    }
  }, []);
  var stopIncomingVibration = useCallback(function () {
    if (ringVibrateTimerRef.current) {
      clearInterval(ringVibrateTimerRef.current);
      ringVibrateTimerRef.current = null;
    }
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.stopRingVibrate === 'function') {
        window.SofiaAndroid.stopRingVibrate();
      }
    } catch (e) {}
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(0);
      }
    } catch (e) {}
  }, []);
  var startIncomingVibration = useCallback(function () {
    stopIncomingVibration();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.startRingVibrate === 'function') {
        window.SofiaAndroid.startRingVibrate();
        return;
      }
    } catch (e) {}
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([450, 300, 450]);
        ringVibrateTimerRef.current = setInterval(function () {
          try {
            navigator.vibrate([450, 300, 450]);
          } catch (e) {}
        }, 1800);
      }
    } catch (e) {}
  }, [stopIncomingVibration]);
  var stopRingAudio = useCallback(function () {
    if (missedTimerRef.current) {
      clearTimeout(missedTimerRef.current);
      missedTimerRef.current = null;
    }
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (ringAudioCtxRef.current) {
      try {
        ringAudioCtxRef.current.close();
      } catch (e) {}
      ringAudioCtxRef.current = null;
    }
    stopIncomingVibration();
  }, [stopIncomingVibration]);
  var playIncomingRingtone = useCallback(function () {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      ringAudioCtxRef.current = ctx;
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        var res = ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(function () {});
      }
      var playChime = function playChime() {
        try {
          if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
            var _res = ctx.resume();
            if (_res && typeof _res.catch === 'function') _res.catch(function () {});
          }
          var now = ctx.currentTime;
          [{
            freq: 659.25,
            t: 0,
            dur: 0.18
          }, {
            freq: 783.99,
            t: 0.18,
            dur: 0.18
          }, {
            freq: 1046.5,
            t: 0.36,
            dur: 0.32
          }, {
            freq: 783.99,
            t: 0.78,
            dur: 0.18
          }, {
            freq: 1046.5,
            t: 0.96,
            dur: 0.34
          }].forEach(function (n) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(n.freq, now + n.t);
            gain.gain.setValueAtTime(0.0001, now + n.t);
            gain.gain.exponentialRampToValueAtTime(0.055, now + n.t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + n.t);
            osc.stop(now + n.t + n.dur + 0.03);
          });
        } catch (e) {}
      };
      playChime();
      ringIntervalRef.current = setInterval(playChime, 2400);
    } catch (e) {}
  }, []);
  var stopBargeInMonitor = useCallback(function () {
    if (vadTimerRef.current) {
      clearInterval(vadTimerRef.current);
      vadTimerRef.current = null;
    }
    vadHitsRef.current = 0;
    setBargeInActive(false);
    if (vadStreamRef.current) {
      vadStreamRef.current.getTracks().forEach(function (t) {
        try {
          t.stop();
        } catch (e) {}
      });
      vadStreamRef.current = null;
    }
    if (vadCtxRef.current) {
      try {
        vadCtxRef.current.close();
      } catch (e) {}
      vadCtxRef.current = null;
    }
  }, []);
  var stopSpeaking = useCallback(function () {
    speechGenRef.current += 1;
    speechQueueRef.current = [];
    stopBargeInMonitor();
    if (typeof window !== 'undefined') {
      window.__SofiaSpeechBus = {
        active: false,
        source: 'none',
        getLevel: function getLevel() {
          return 0;
        },
        getViseme: function getViseme() {
          return 0;
        }
      };
    }
    if (ttsSafetyTimerRef.current) {
      clearTimeout(ttsSafetyTimerRef.current);
      ttsSafetyTimerRef.current = null;
    }
    window.__onNativeTtsDone = null;
    try {
      if (window.LocalTinyTTS && typeof window.LocalTinyTTS.stopSpeak === 'function') {
        window.LocalTinyTTS.stopSpeak();
      }
    } catch (e) {}
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.stopSpeakNative === 'function') {
        window.SofiaAndroid.stopSpeakNative();
      }
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  }, [stopBargeInMonitor]);
  var stopListening = useCallback(function () {
    if (listenRetryTimerRef.current) {
      clearTimeout(listenRetryTimerRef.current);
      listenRetryTimerRef.current = null;
    }
    if (captureStopRef.current) {
      try {
        captureStopRef.current();
      } catch (e) {}
      captureStopRef.current = null;
    }
    setMicLevel(0);
  }, []);
  var stopCallVideo = useCallback(function () {
    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach(function (t) {
        try {
          t.stop();
        } catch (e) {}
      });
      videoStreamRef.current = null;
    }
    if (callVideoRef.current) {
      try {
        callVideoRef.current.srcObject = null;
      } catch (e) {}
    }
    setVideoOn(false);
  }, []);
  var startCallVideo = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee5() {
    var attempts, stream, _i2, _attempts, c;
    return _regeneratorRuntime().wrap(function _callee5$(_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          if (!(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
            _context5.next = 3;
            break;
          }
          return _context5.abrupt("return", false);
        case 3:
          attempts = [{
            video: {
              facingMode: {
                ideal: 'user'
              },
              width: {
                ideal: 360
              },
              height: {
                ideal: 360
              }
            }
          }, {
            video: {
              facingMode: 'user'
            }
          }, {
            video: true
          }];
          stream = null;
          _i2 = 0, _attempts = attempts;
        case 6:
          if (!(_i2 < _attempts.length)) {
            _context5.next = 21;
            break;
          }
          c = _attempts[_i2];
          _context5.prev = 8;
          _context5.next = 11;
          return navigator.mediaDevices.getUserMedia(c);
        case 11:
          stream = _context5.sent;
          if (!stream) {
            _context5.next = 14;
            break;
          }
          return _context5.abrupt("break", 21);
        case 14:
          _context5.next = 18;
          break;
        case 16:
          _context5.prev = 16;
          _context5.t0 = _context5["catch"](8);
        case 18:
          _i2++;
          _context5.next = 6;
          break;
        case 21:
          if (stream) {
            _context5.next = 23;
            break;
          }
          return _context5.abrupt("return", false);
        case 23:
          if (activeCallRef.current) {
            _context5.next = 26;
            break;
          }
          stream.getTracks().forEach(function (t) {
            try {
              t.stop();
            } catch (e) {}
          });
          return _context5.abrupt("return", false);
        case 26:
          videoStreamRef.current = stream;
          setVideoOn(true);
          return _context5.abrupt("return", true);
        case 31:
          _context5.prev = 31;
          _context5.t1 = _context5["catch"](0);
          setVideoOn(false);
          return _context5.abrupt("return", false);
        case 35:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 31], [8, 16]]);
  })), []);
  var startListeningRef = useRef(null);
  var splitSpeechSentences = useCallback(function (txt) {
    var parts = (txt || '').match(/[^.!?।]+[.!?।]*/g) || [];
    var cleaned = parts.map(function (p) {
      return p.trim();
    }).filter(Boolean);
    return cleaned.length > 0 ? cleaned : txt ? [txt] : [];
  }, []);
  var startBargeInMonitor = useCallback(function (genId) {
    stopBargeInMonitor();
    if (typeof window === 'undefined' || window.SofiaAndroid && typeof window.SofiaAndroid.startNativeListen === 'function') return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    var startedAt = Date.now();
    navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      },
      video: false
    }).then(function (stream) {
      if (speechGenRef.current !== genId || !activeCallRef.current || callPhaseRef.current !== 'speaking' || isMutedRef.current) {
        stream.getTracks().forEach(function (t) {
          try {
            t.stop();
          } catch (e) {}
        });
        return;
      }
      vadStreamRef.current = stream;
      var ctx = null;
      try {
        ctx = new AudioCtx();
        vadCtxRef.current = ctx;
        var src = ctx.createMediaStreamSource(stream);
        var analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        src.connect(analyser);
        var buf = new Uint8Array(analyser.fftSize);
        setBargeInActive(true);
        vadHitsRef.current = 0;
        vadTimerRef.current = setInterval(function () {
          if (speechGenRef.current !== genId || !activeCallRef.current || callPhaseRef.current !== 'speaking' || isMutedRef.current) {
            stopBargeInMonitor();
            return;
          }
          if (Date.now() - startedAt < 650) return;
          analyser.getByteTimeDomainData(buf);
          var sum = 0;
          for (var i = 0; i < buf.length; i += 1) {
            var v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          var rms = Math.sqrt(sum / buf.length);
          if (rms > 0.085) {
            vadHitsRef.current += 1;
            if (vadHitsRef.current >= 3) {
              stopSpeaking();
              emptyRetryCountRef.current = 0;
              setSpeechStatusMsg('Interrupted — listening...');
              if (startListeningRef.current) startListeningRef.current();
            }
          } else {
            vadHitsRef.current = Math.max(0, vadHitsRef.current - 1);
          }
        }, 120);
      } catch (e) {
        stopBargeInMonitor();
      }
    }).catch(function () {});
  }, [stopBargeInMonitor, stopSpeaking]);
  var speakCallText = useCallback(function (text) {
    var raw = (text || '').trim();
    setCompanionLine(raw);
    if (!raw || !speakerOnRef.current) {
      if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current) {
        listenRetryTimerRef.current = setTimeout(function () {
          return startListeningRef.current && startListeningRef.current();
        }, 220);
      }
      return;
    }
    stopListening();
    stopSpeaking();
    setCallPhase('speaking');
    setSpeechStatusMsg('');
    var cleanSpeech = raw.replace(/\[Thinking:[\s\S]*?\]\s*/g, '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<think>[\s\S]*$/gi, '').replace(/(?:[\u2600-\u27BF]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDEFF])/g, '').replace(/[*_`~#]/g, '').replace(/\(\+\d+\s*affection\)/gi, '').replace(/\s+/g, ' ').trim();
    if (!cleanSpeech) {
      if (!isMutedRef.current && startListeningRef.current) startListeningRef.current();
      return;
    }
    var myGen = speechGenRef.current;
    speechQueueRef.current = splitSpeechSentences(cleanSpeech);
    startBargeInMonitor(myGen);
    var finishAllSpeech = function finishAllSpeech() {
      if (speechGenRef.current !== myGen) return;
      stopBargeInMonitor();
      if (typeof window !== 'undefined' && window.__SofiaSpeechBus && window.__SofiaSpeechBus.source === 'fallback_tts') {
        window.__SofiaSpeechBus = {
          active: false,
          source: 'none',
          getLevel: function getLevel() {
            return 0;
          },
          getViseme: function getViseme() {
            return 0;
          }
        };
      }
      if (ttsSafetyTimerRef.current) {
        clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = null;
      }
      window.__onNativeTtsDone = null;
      if (!activeCallRef.current || callStatusRef.current !== 'Connected') return;
      if (!isMutedRef.current && startListeningRef.current) {
        listenRetryTimerRef.current = setTimeout(function () {
          if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current) {
            startListeningRef.current && startListeningRef.current();
          }
        }, 200);
      } else {
        setCallPhase('muted');
      }
    };
    var speakNextChunk = function speakNextChunk() {
      if (speechGenRef.current !== myGen || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
      var chunk = speechQueueRef.current.shift();
      if (!chunk) {
        finishAllSpeech();
        return;
      }
      var wordCount = chunk.split(/\s+/).length;
      var onChunkDone = function onChunkDone() {
        if (speechGenRef.current !== myGen) return;
        if (ttsSafetyTimerRef.current) {
          clearTimeout(ttsSafetyTimerRef.current);
          ttsSafetyTimerRef.current = null;
        }
        window.__onNativeTtsDone = null;
        speakNextChunk();
      };
      var startSafetyTimer = function startSafetyTimer() {
        if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = setTimeout(onChunkDone, Math.max(3200, wordCount * 650));
      };
      var fallbackSpeak = function fallbackSpeak() {
        startSafetyTimer();
        var pitch = currentGenderMode === 'boyfriend' ? 0.94 : 1.1;
        var lang = speechLangRef.current || 'en-IN';
        var activateFallbackBus = function activateFallbackBus(spokenStr) {
          var startedAt = performance.now();
          var activeWordIdx = -1;
          var clean = String(spokenStr || '');
          var estMs = Math.max(1200, clean.split(/\s+/).length * 380);
          if (typeof window !== 'undefined') {
            window.__SofiaSpeechBus = {
              active: true,
              source: 'fallback_tts',
              text: clean,
              onBoundary: function onBoundary(charIdx) {
                activeWordIdx = Number(charIdx) || 0;
              },
              getLevel: function getLevel() {
                var dt = performance.now() - startedAt;
                if (dt > estMs + 1500 || !clean.length) return 0;
                var estimatedIndex = Math.min(clean.length - 1, Math.floor(dt / estMs * clean.length));
                var pos = activeWordIdx >= 0 ? Math.min(clean.length - 1, activeWordIdx) : estimatedIndex;
                var ch = clean.charAt(pos).toLowerCase();
                if (/[\s.,!?;:]/.test(ch) || /[mbp]/.test(ch)) return 0;
                var phase = dt % 190 / 190;
                var syllablePulse = Math.sin(Math.PI * phase);
                var baseOpen = /[aeiou]/.test(ch) ? 0.38 : 0.16;
                return Math.max(0, Math.min(0.86, baseOpen + syllablePulse * (/[aeiou]/.test(ch) ? 0.46 : 0.22)));
              },
              getViseme: function getViseme() {
                if (!clean.length) return 0;
                var dt = performance.now() - startedAt;
                var estimatedIndex = Math.min(clean.length - 1, Math.floor(dt / estMs * clean.length));
                var pos = activeWordIdx >= 0 ? Math.min(clean.length - 1, activeWordIdx) : estimatedIndex;
                var ch = clean.charAt(pos).toLowerCase();
                if (/[\s.,!?;:]/.test(ch) || /[mbp]/.test(ch)) return 0;
                if (/[ouw]/.test(ch)) return 2;
                if (/[eiy]/.test(ch)) return 3;
                return 1;
              }
            };
          }
        };
        if (window.SofiaAndroid && typeof window.SofiaAndroid.speakNative === 'function') {
          window.__onNativeTtsDone = onChunkDone;
          try {
            var started = window.SofiaAndroid.speakNative.length >= 3 ? window.SofiaAndroid.speakNative(chunk, pitch, lang) : window.SofiaAndroid.speakNative(chunk);
            if (started) {
              activateFallbackBus(chunk);
              return;
            }
          } catch (e) {}
        }
        if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
          try {
            var utter = new SpeechSynthesisUtterance(chunk);
            utter.lang = lang;
            utter.pitch = pitch;
            utter.rate = 1.02;
            utter.onstart = function () {
              return activateFallbackBus(chunk);
            };
            utter.onboundary = function (ev) {
              if (window.__SofiaSpeechBus && typeof window.__SofiaSpeechBus.onBoundary === 'function') {
                window.__SofiaSpeechBus.onBoundary(ev.charIndex || 0);
              }
            };
            utter.onend = onChunkDone;
            utter.onerror = onChunkDone;
            activateFallbackBus(chunk);
            window.speechSynthesis.speak(utter);
            return;
          } catch (e) {}
        }
        activateFallbackBus(chunk);
        if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = setTimeout(onChunkDone, 1400);
      };
      if (window.LocalTinyTTS && window.LocalTinyTTS.isLoaded()) {
        var fellBack = false;
        var triggerOnce = function triggerOnce() {
          if (!fellBack && speechGenRef.current === myGen && activeCallRef.current && callStatusRef.current === 'Connected') {
            fellBack = true;
            fallbackSpeak();
          }
        };
        window.LocalTinyTTS.speak(chunk, {
          onStarted: startSafetyTimer,
          onEnded: onChunkDone,
          onError: triggerOnce
        }).then(function (ok) {
          if (!ok) triggerOnce();
        });
        return;
      }
      fallbackSpeak();
    };
    speakNextChunk();
  }, [stopListening, stopSpeaking, stopBargeInMonitor, startBargeInMonitor, splitSpeechSentences, currentGenderMode]);
  var sendCallUtterance = useCallback(function () {
    var _ref9 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee6(rawText) {
      var callOpts,
        text,
        isVideoCall,
        imageBase64,
        reply,
        _args2 = arguments;
      return _regeneratorRuntime().wrap(function _callee6$(_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            callOpts = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
            text = (rawText || '').trim();
            isVideoCall = !!callOpts.isVideoCall;
            imageBase64 = callOpts.imageBase64 || null;
            if (!(!text || busyTurnRef.current || !activeCallRef.current)) {
              _context6.next = 6;
              break;
            }
            return _context6.abrupt("return");
          case 6:
            busyTurnRef.current = true;
            emptyRetryCountRef.current = 0;
            stopListening();
            setLiveTranscript(text);
            setSpeechStatusMsg('');
            setCallPhase('thinking');
            _context6.prev = 12;
            _context6.next = 15;
            return onGenerateCallReply(text, {
              isVideoCall: isVideoCall,
              imageBase64: imageBase64
            });
          case 15:
            reply = _context6.sent;
            if (activeCallRef.current) {
              _context6.next = 18;
              break;
            }
            return _context6.abrupt("return");
          case 18:
            if (onCallTranscriptTurn) onCallTranscriptTurn(text, reply);
            busyTurnRef.current = false;
            speakCallText(reply);
            _context6.next = 27;
            break;
          case 23:
            _context6.prev = 23;
            _context6.t0 = _context6["catch"](12);
            busyTurnRef.current = false;
            if (activeCallRef.current) {
              speakCallText("Wait say that again babe, signal cut out for a second.");
            }
          case 27:
            _context6.prev = 27;
            busyTurnRef.current = false;
            return _context6.finish(27);
          case 30:
          case "end":
            return _context6.stop();
        }
      }, _callee6, null, [[12, 23, 27, 30]]);
    }));
    return function (_x2) {
      return _ref9.apply(this, arguments);
    };
  }(), [onGenerateCallReply, onCallTranscriptTurn, speakCallText, stopListening]);
  var startListening = useCallback(function () {
    if (!activeCallRef.current || callStatusRef.current !== 'Connected' || busyTurnRef.current) {
      return;
    }
    if (isMutedRef.current) {
      setCallPhase('muted');
      return;
    }
    stopListening();
    setSpeechStatusMsg('');
    captureStopRef.current = startUnifiedSpeechCapture({
      lang: speechLangRef.current,
      onState: function onState(st) {
        if (!activeCallRef.current) return;
        setSpeechAvailable(true);
        setCallPhase(st === 'processing' ? 'thinking' : 'listening');
      },
      onMicLevel: function onMicLevel(lvl) {
        if (activeCallRef.current) setMicLevel(lvl);
      },
      onPartial: function onPartial(partial) {
        if (partial && activeCallRef.current) {
          emptyRetryCountRef.current = 0;
          setLiveTranscript(partial);
          setSpeechStatusMsg('');
        }
      },
      onResult: function onResult(finalText) {
        captureStopRef.current = null;
        if (finalText && activeCallRef.current) {
          var isVideoCall = activeCallRef.current === 'Video';
          var imageBase64 = isVideoCall ? captureVideoFrame() : null;
          sendCallUtterance(finalText, {
            isVideoCall: isVideoCall,
            imageBase64: imageBase64
          });
        }
      },
      onPermission: function onPermission(granted) {
        if (!activeCallRef.current) return;
        if (granted) {
          setSpeechAvailable(true);
          emptyRetryCountRef.current = 0;
          setSpeechStatusMsg('');
          if (callStatusRef.current === 'Connected' && !isMutedRef.current) {
            listenRetryTimerRef.current = setTimeout(function () {
              return startListeningRef.current && startListeningRef.current();
            }, 250);
          }
        } else {
          setSpeechAvailable(false);
          setCallPhase('permission_needed');
          setSpeechStatusMsg('Microphone permission denied — tap the orb to grant access.');
        }
      },
      onError: function onError(kind) {
        captureStopRef.current = null;
        if (!activeCallRef.current || callStatusRef.current !== 'Connected' || isMutedRef.current || busyTurnRef.current) return;
        if (kind === 'permission-denied') {
          setSpeechAvailable(false);
          setCallPhase('permission_needed');
          setSpeechStatusMsg('Allow microphone permission, then tap the orb to speak.');
          return;
        }
        if (kind === 'unavailable') {
          setSpeechAvailable(false);
          setCallPhase('unavailable');
          setSpeechStatusMsg('Speech service unavailable on this device — use quick lines below.');
          return;
        }
        if (kind === 'network') {
          setCallPhase('paused');
          setSpeechStatusMsg('Speech recognition needs internet — tap orb to retry.');
          return;
        }
        emptyRetryCountRef.current += 1;
        var delay = kind === 'busy' ? 1100 : emptyRetryCountRef.current >= 4 ? 1400 : 450;
        listenRetryTimerRef.current = setTimeout(function () {
          if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current) {
            startListeningRef.current && startListeningRef.current();
          }
        }, delay);
      }
    });
  }, [sendCallUtterance, stopListening, captureVideoFrame]);
  startListeningRef.current = startListening;
  var tapCallOrb = useCallback(function () {
    if (!activeCallRef.current || callStatusRef.current !== 'Connected' || busyTurnRef.current) return;
    if (callPhaseRef.current === 'speaking') {
      stopSpeaking();
    }
    if (callPhaseRef.current === 'permission_needed' && window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
      var ok = window.SofiaAndroid.ensureMicPermission();
      if (!ok) return;
    }
    emptyRetryCountRef.current = 0;
    setIsMuted(false);
    isMutedRef.current = false;
    setSpeechAvailable(true);
    setSpeechStatusMsg('');
    startListening();
  }, [startListening, stopSpeaking]);
  var resolveCallOpener = useCallback(function () {
    var _ref10 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee7(direction, reason) {
      var preset, fallback, raced;
      return _regeneratorRuntime().wrap(function _callee7$(_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            preset = (pendingOpenerRef.current || '').trim();
            pendingOpenerRef.current = '';
            if (!preset) {
              _context7.next = 4;
              break;
            }
            return _context7.abrupt("return", preset);
          case 4:
            fallback = currentGenderMode === 'boyfriend' ? direction === 'incoming' ? 'Heyy! Free ho? Bas tumhari aawaz sunne ka mann tha.' : 'Heyy! Good hearing your voice—din kaisa ja raha hai?' : direction === 'incoming' ? 'Heyy! Free ho? Bas tumhari aawaz sunne ka mann tha.' : 'Heyy! Finally called me? Miss kar rahi thi tumhari aawaz.';
            if (!(typeof onGenerateCallOpener !== 'function')) {
              _context7.next = 7;
              break;
            }
            return _context7.abrupt("return", fallback);
          case 7:
            _context7.prev = 7;
            _context7.next = 10;
            return Promise.race([Promise.resolve(onGenerateCallOpener({
              direction: direction,
              reason: reason
            })), new Promise(function (resolve) {
              return setTimeout(function () {
                return resolve('');
              }, 1800);
            })]);
          case 10:
            raced = _context7.sent;
            return _context7.abrupt("return", typeof raced === 'string' && raced.trim() ? raced.trim() : fallback);
          case 14:
            _context7.prev = 14;
            _context7.t0 = _context7["catch"](7);
            return _context7.abrupt("return", fallback);
          case 17:
          case "end":
            return _context7.stop();
        }
      }, _callee7, null, [[7, 14]]);
    }));
    return function (_x3, _x4) {
      return _ref10.apply(this, arguments);
    };
  }(), [currentGenderMode, onGenerateCallOpener]);
  var endCall = useCallback(function () {
    var kind = activeCallRef.current;
    var dir = callDirectionRef.current;
    var reason = callReasonRef.current;
    var dur = callTimeRef.current;
    var wasConnected = callStatusRef.current === 'Connected';
    callSessionIdRef.current += 1;
    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
    stopRingAudio();
    stopListening();
    stopSpeaking();
    stopCallVideo();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
    } catch (e) {}
    busyTurnRef.current = false;
    emptyRetryCountRef.current = 0;
    setActiveCall(null);
    setCallStatus('Idle');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechStatusMsg('');
    if (wasConnected && kind) {
      if (onCallLogEvent) {
        onCallLogEvent({
          kind: kind,
          status: 'completed',
          duration: dur,
          direction: dir,
          reason: reason
        });
      }
      if (onCallSummary) {
        var fmt = "".concat(String(Math.floor(dur / 60)).padStart(2, '0'), ":").concat(String(dur % 60).padStart(2, '0'));
        onCallSummary("".concat(kind, " call ended \xB7 ").concat(fmt));
      }
    }
  }, [onCallLogEvent, onCallSummary, stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);
  var declineIncomingCall = useCallback(function () {
    var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var kind = activeCallRef.current || 'Voice';
    var reason = callReasonRef.current;
    var sendMissed = Boolean(opts.sendMissed);
    callSessionIdRef.current += 1;
    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
    stopRingAudio();
    stopListening();
    stopSpeaking();
    stopCallVideo();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
    } catch (e) {}
    busyTurnRef.current = false;
    emptyRetryCountRef.current = 0;
    pendingOpenerRef.current = '';
    setActiveCall(null);
    setCallStatus('Idle');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechStatusMsg('');
    if (onCallLogEvent) {
      onCallLogEvent({
        kind: kind,
        status: sendMissed ? 'missed' : 'declined',
        duration: 0,
        direction: 'incoming',
        reason: reason
      });
    }
    if (onCallSummary && sendMissed) {
      onCallSummary("Missed ".concat(kind.toLowerCase(), " call from ").concat(companionName || 'Sofia'));
    }
  }, [companionName, onCallLogEvent, onCallSummary, stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);
  var answerIncomingCall = useCallback(function () {
    if (!activeCallRef.current || callStatusRef.current === 'Connected') return;
    var sessionId = callSessionIdRef.current;
    var reason = callReasonRef.current;
    stopRingAudio();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
        window.SofiaAndroid.ensureMicPermission();
      }
    } catch (e) {}
    callStatusRef.current = 'Connected';
    setCallStatus('Connected');
    setCallPhase('thinking');
    setCallTime(0);
    if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
    durationIntervalRef.current = setInterval(function () {
      return setCallTime(function (p) {
        return p + 1;
      });
    }, 1000);
    resolveCallOpener('incoming', reason).then(function (greeting) {
      if (callSessionIdRef.current !== sessionId || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
      if (onCallTranscriptTurn) onCallTranscriptTurn('', greeting, {
        openerOnly: true
      });
      speakCallText(greeting);
    });
  }, [onCallTranscriptTurn, resolveCallOpener, speakCallText, stopRingAudio]);
  var startIncomingCall = useCallback(function () {
    var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    if (activeCallRef.current) return false;
    var kind = opts.kind || 'Voice';
    var reason = (opts.reason || 'Just wanted to talk').trim();
    var autoAnswer = Boolean(opts.autoAnswer);
    var sessionId = callSessionIdRef.current + 1;
    callSessionIdRef.current = sessionId;
    pendingOpenerRef.current = (opts.openerLine || '').trim();
    emptyRetryCountRef.current = 0;
    activeCallRef.current = kind;
    callStatusRef.current = 'Incoming';
    callDirectionRef.current = 'incoming';
    callReasonRef.current = reason;
    setActiveCall(kind);
    setCallStatus('Incoming');
    setCallDirection('incoming');
    setCallReason(reason);
    setCallPhase('incoming');
    setCallTime(0);
    setIsMuted(false);
    setSpeakerOn(true);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechAvailable(true);
    setSpeechStatusMsg('');
    if (autoAnswer) {
      setTimeout(function () {
        if (callSessionIdRef.current === sessionId && activeCallRef.current) {
          answerIncomingCall();
        }
      }, 120);
      return true;
    }
    playIncomingRingtone();
    startIncomingVibration();
    missedTimerRef.current = setTimeout(function () {
      if (callSessionIdRef.current === sessionId && callStatusRef.current === 'Incoming') {
        declineIncomingCall({
          sendMissed: true
        });
      }
    }, 30000);
    return true;
  }, [answerIncomingCall, declineIncomingCall, playIncomingRingtone, startIncomingVibration]);
  var startCall = useCallback(function () {
    var kind = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'Voice';
    var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    if (activeCallRef.current) return;
    var sessionId = callSessionIdRef.current + 1;
    var reason = opts && opts.reason || 'user_called';
    var ringMs = opts && opts.shortRing ? 900 : 1800;
    callSessionIdRef.current = sessionId;
    pendingOpenerRef.current = opts && opts.openerLine || '';
    emptyRetryCountRef.current = 0;
    activeCallRef.current = kind;
    callStatusRef.current = 'Calling...';
    callDirectionRef.current = 'outgoing';
    callReasonRef.current = reason;
    setActiveCall(kind);
    setCallStatus('Calling...');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setSpeakerOn(true);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechAvailable(true);
    setSpeechStatusMsg('');
    var notifyCamOff = function notifyCamOff() {
      if (callSessionIdRef.current !== sessionId || activeCallRef.current !== 'Video') return;
      if (onErrorToast) {
        onErrorToast('Your camera is off — showing live companion video.');
      }
    };
    var micAlreadyOk = true;
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
        micAlreadyOk = !!window.SofiaAndroid.ensureMicPermission();
      }
    } catch (e) {}
    if (kind === 'Video') {
      if (micAlreadyOk) {
        startCallVideo().then(function (ok) {
          if (!ok) notifyCamOff();
        });
      } else {
        var prevHandler = window.__onNativeAudioPermission;
        window.__onNativeAudioPermission = function (granted) {
          if (typeof prevHandler === 'function') prevHandler(granted);
          if (callSessionIdRef.current === sessionId && activeCallRef.current === 'Video') {
            startCallVideo().then(function (ok) {
              if (!ok) notifyCamOff();
            });
          }
        };
      }
    }
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        var ctx = new AudioCtx();
        ringAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
          var res = ctx.resume();
          if (res && typeof res.catch === 'function') res.catch(function () {});
        }
        var playRingBurst = function playRingBurst() {
          try {
            var now = ctx.currentTime;
            [523.25, 659.25].forEach(function (freq, i) {
              var osc = ctx.createOscillator();
              var gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.16);
              gain.gain.setValueAtTime(0.035, now + i * 0.16);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.24);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.16);
              osc.stop(now + i * 0.16 + 0.24);
            });
          } catch (e) {}
        };
        playRingBurst();
        ringIntervalRef.current = setInterval(playRingBurst, 1800);
      }
    } catch (e) {}
    connectTimerRef.current = setTimeout(function () {
      if (callSessionIdRef.current !== sessionId || !activeCallRef.current) return;
      stopRingAudio();
      callStatusRef.current = 'Connected';
      setCallStatus('Connected');
      setCallPhase('thinking');
      durationIntervalRef.current = setInterval(function () {
        return setCallTime(function (p) {
          return p + 1;
        });
      }, 1000);
      resolveCallOpener('outgoing', reason).then(function (greeting) {
        if (callSessionIdRef.current !== sessionId || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
        speakCallText(greeting);
      });
    }, ringMs);
  }, [onErrorToast, resolveCallOpener, speakCallText, startCallVideo, stopRingAudio]);
  var toggleMute = useCallback(function () {
    setIsMuted(function (prev) {
      var next = !prev;
      isMutedRef.current = next;
      if (next) {
        stopListening();
        setCallPhase('muted');
        setSpeechStatusMsg('');
      } else if (callStatusRef.current === 'Connected') {
        emptyRetryCountRef.current = 0;
        listenRetryTimerRef.current = setTimeout(function () {
          return startListeningRef.current && startListeningRef.current();
        }, 120);
      }
      return next;
    });
  }, [stopListening]);
  var toggleSpeaker = useCallback(function () {
    setSpeakerOn(function (prev) {
      var next = !prev;
      if (!next) stopSpeaking();
      return next;
    });
  }, [stopSpeaking]);
  var toggleVideo = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee8() {
    var ok;
    return _regeneratorRuntime().wrap(function _callee8$(_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          if (!videoOn) {
            _context8.next = 4;
            break;
          }
          stopCallVideo();
          _context8.next = 8;
          break;
        case 4:
          _context8.next = 6;
          return startCallVideo();
        case 6:
          ok = _context8.sent;
          if (!ok && onErrorToast) {
            onErrorToast('Camera unavailable or permission denied.');
          }
        case 8:
        case "end":
          return _context8.stop();
      }
    }, _callee8);
  })), [onErrorToast, startCallVideo, stopCallVideo, videoOn]);
  useEffect(function () {
    if (!activeCall) return;
    var onKey = function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        endCall();
      }
    };
    window.addEventListener('keydown', onKey);
    return function () {
      return window.removeEventListener('keydown', onKey);
    };
  }, [activeCall, endCall]);
  useEffect(function () {
    return function () {
      stopRingAudio();
      stopListening();
      stopSpeaking();
      stopCallVideo();
      if (connectTimerRef.current) clearTimeout(connectTimerRef.current);
      if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
    };
  }, [stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);
  return {
    activeCall: activeCall,
    callStatus: callStatus,
    callDirection: callDirection,
    callReason: callReason,
    callPhase: callPhase,
    callTime: callTime,
    isMuted: isMuted,
    speakerOn: speakerOn,
    videoOn: videoOn,
    micLevel: micLevel,
    liveTranscript: liveTranscript,
    companionLine: companionLine,
    speechAvailable: speechAvailable,
    speechStatusMsg: speechStatusMsg,
    speechLang: speechLang,
    setSpeechLang: setSpeechLang,
    bargeInActive: bargeInActive,
    callVideoRef: callVideoRef,
    captureVideoFrame: captureVideoFrame,
    startCall: startCall,
    startIncomingCall: startIncomingCall,
    answerIncomingCall: answerIncomingCall,
    declineIncomingCall: declineIncomingCall,
    endCall: endCall,
    tapCallOrb: tapCallOrb,
    toggleMute: toggleMute,
    toggleSpeaker: toggleSpeaker,
    toggleVideo: toggleVideo,
    sendCallUtterance: sendCallUtterance
  };
};
var NOTIF_PREFS_KEY = 'sofiaNotifPrefs_v1';
var NOTIF_LAST_ACTIVE_KEY = 'sofiaLastActiveAt';
var NOTIF_LAST_PROACTIVE_KEY = 'sofiaLastProactiveAt';
var NOTIF_DAILY_MORNING_KEY = 'sofiaNotifMorningDate';
var NOTIF_DAILY_SLEEPY_KEY = 'sofiaNotifSleepyDate';
var NOTIF_LAST_CALL_KEY = 'sofiaLastAutoCallAt';
var NOTIF_MORNING_CALL_KEY = 'sofiaMorningCallDate';
var DEFAULT_NOTIF_PREFS = {
  enabled: true,
  autoMsgEnabled: true,
  intervalMin: 30,
  sound: true,
  quietHours: true,
  autoCallEnabled: false,
  callIntervalMin: 60,
  morningCallEnabled: false,
  callFromChatEnabled: true
};
var CALL_INTERVAL_OPTIONS = [{
  value: 0,
  label: 'Off'
}, {
  value: 30,
  label: '30 min'
}, {
  value: 60,
  label: '1 hr'
}, {
  value: 180,
  label: '3 hr'
}];
var NOTIF_INTERVAL_OPTIONS = [{
  value: 0,
  label: 'Off'
}, {
  value: 15,
  label: '15 min'
}, {
  value: 30,
  label: '30 min'
}, {
  value: 60,
  label: '1 hr'
}, {
  value: 180,
  label: '3 hr'
}];
function _normalizeNotifPrefs(raw) {
  var src = raw && _typeof(raw) === 'object' ? raw : {};
  var intervalRaw = Number(src.intervalMin);
  var validInterval = Number.isFinite(intervalRaw) && intervalRaw >= 0 ? Math.round(intervalRaw) : DEFAULT_NOTIF_PREFS.intervalMin;
  var callIntRaw = Number(src.callIntervalMin);
  var validCallInterval = Number.isFinite(callIntRaw) && callIntRaw >= 0 ? Math.round(callIntRaw) : DEFAULT_NOTIF_PREFS.callIntervalMin;
  return {
    enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_NOTIF_PREFS.enabled,
    autoMsgEnabled: typeof src.autoMsgEnabled === 'boolean' ? src.autoMsgEnabled : DEFAULT_NOTIF_PREFS.autoMsgEnabled,
    intervalMin: validInterval,
    sound: typeof src.sound === 'boolean' ? src.sound : DEFAULT_NOTIF_PREFS.sound,
    quietHours: typeof src.quietHours === 'boolean' ? src.quietHours : DEFAULT_NOTIF_PREFS.quietHours,
    autoCallEnabled: typeof src.autoCallEnabled === 'boolean' ? src.autoCallEnabled : DEFAULT_NOTIF_PREFS.autoCallEnabled,
    callIntervalMin: validCallInterval,
    morningCallEnabled: typeof src.morningCallEnabled === 'boolean' ? src.morningCallEnabled : DEFAULT_NOTIF_PREFS.morningCallEnabled,
    callFromChatEnabled: typeof src.callFromChatEnabled === 'boolean' ? src.callFromChatEnabled : DEFAULT_NOTIF_PREFS.callFromChatEnabled
  };
}
function loadNotificationPrefs() {
  try {
    if (typeof localStorage === 'undefined') return _objectSpread({}, DEFAULT_NOTIF_PREFS);
    var saved = localStorage.getItem(NOTIF_PREFS_KEY);
    if (!saved) return _objectSpread({}, DEFAULT_NOTIF_PREFS);
    return _normalizeNotifPrefs(JSON.parse(saved));
  } catch (e) {
    return _objectSpread({}, DEFAULT_NOTIF_PREFS);
  }
}
function saveNotificationPrefs(prefs) {
  var normalized = _normalizeNotifPrefs(prefs);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(NOTIF_PREFS_KEY, JSON.stringify(normalized));
    }
  } catch (e) {}
  return normalized;
}
function _readStoredTimestamp(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    var val = Number(localStorage.getItem(key));
    return Number.isFinite(val) && val > 0 ? val : fallback;
  } catch (e) {
    return fallback;
  }
}
function _writeStoredValue(key, value) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, String(value));
    }
  } catch (e) {}
}
function _readStoredString(key) {
  try {
    if (typeof localStorage === 'undefined') return '';
    return localStorage.getItem(key) || '';
  } catch (e) {
    return '';
  }
}
function _hasNativeNotifShow() {
  return typeof window !== 'undefined' && !!window.SofiaAndroid && typeof window.SofiaAndroid.showChatNotification === 'function';
}
function _hasNativeNotifPermissionCheck() {
  return typeof window !== 'undefined' && !!window.SofiaAndroid && typeof window.SofiaAndroid.hasNotificationPermission === 'function';
}
function _getIstClockInfo(dateObj) {
  var src = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
  var ist = new Date(src.getTime() + 330 * 60 * 1000);
  var y = ist.getUTCFullYear();
  var mo = ist.getUTCMonth() + 1;
  var d = ist.getUTCDate();
  var h = ist.getUTCHours();
  var m = ist.getUTCMinutes();
  var mins = h * 60 + m;
  var dateKey = "".concat(y, "-").concat(String(mo).padStart(2, '0'), "-").concat(String(d).padStart(2, '0'));
  var sleepNightKey = dateKey;
  if (h === 0) {
    var prev = new Date(ist.getTime() - 24 * 60 * 60 * 1000);
    sleepNightKey = "".concat(prev.getUTCFullYear(), "-").concat(String(prev.getUTCMonth() + 1).padStart(2, '0'), "-").concat(String(prev.getUTCDate()).padStart(2, '0'));
  }
  var phase = 'sleeping';
  if (mins >= 300 && mins < 450) phase = 'early_morning';else if (mins >= 450 && mins < 720) phase = 'morning';else if (mins >= 720 && mins < 1020) phase = 'afternoon';else if (mins >= 1020 && mins < 1260) phase = 'evening';else if (mins >= 1260 && mins < 1410) phase = 'night';else if (mins >= 1410 || mins < 60) phase = 'sleepy';
  return {
    dateKey: dateKey,
    sleepNightKey: sleepNightKey,
    hour: h,
    mins: mins,
    phase: phase
  };
}
var _notifAudioCtx = null;
function playNotificationChime() {
  var enabled = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
  if (!enabled || typeof window === 'undefined') return;
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!_notifAudioCtx || _notifAudioCtx.state === 'closed') {
      _notifAudioCtx = new AudioCtx();
    }
    var ctx = _notifAudioCtx;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      var resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(function () {});
    }
    var now = ctx.currentTime;
    var notes = [{
      freq: 587.33,
      offset: 0,
      dur: 0.14,
      peak: 0.045
    }, {
      freq: 880.0,
      offset: 0.09,
      dur: 0.22,
      peak: 0.04
    }];
    notes.forEach(function (n) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.offset);
      gain.gain.setValueAtTime(0.0001, now + n.offset);
      gain.gain.exponentialRampToValueAtTime(n.peak, now + n.offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.offset + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.offset);
      osc.stop(now + n.offset + n.dur + 0.02);
    });
  } catch (e) {}
}
var PROACTIVE_POOLS_GF = {
  early_morning: ['Good morning jaan! Bas abhi uthi hoon, neend abhi khul rahi hai… paani piya? ☕', 'Uth gayi main! Tum uth gaye ya abhi blanket me hi ho? Good morning sleepyhead 🌤️', 'Good morning! Bahut ajeeb sa sweet sapna aaya, chai ke saath bataungi 😄', 'Subah ho gayi! Main toh aankhein khol ke sabse pehle tumhe hi msg kar rahi hoon 💕'],
  morning: ['Good morning! Chai ho gayi ya breakfast ka scene abhi pending hai? ☕', 'Heyy good morning! Aaj ka plan kya hai, busy day ya chill mode? ☀️', 'Good morning sunshine! Uth ke paani pee lena, skip mat karna 💧', 'Morning! Main ready hone ki koshish kar rahi hoon… tum kahan tak pahunche? 😊'],
  afternoon: ['Heyy, lunch ho gaya kya? Bhookhe pet kaam mat karte rehna 🍱', 'Dopahar ho gayi aur ek text bhi nahi? Yaad aa rahi thi tumhari, kya kar rahe ho?', 'Midday check-in! Paani piya ya sirf screen dekhte ja rahe ho? 👀', 'Chai break time ho raha hai, batao aaj ka din kaisa chal raha hai? ☀️'],
  evening: ['Shaam ki chai ready hai! Aaj ka din kaisa gaya tumhara? 🌇', 'Heyy! Sunset dekh rahi thi aur achanak tumhari yaad aa gayi ✨', 'Free ho gaye ya abhi bhi hustle chal raha hai? Chalo 2 min baat karte hain!', 'Evening walk ka mood ho raha hai… tum batao, snacks me kya hai aaj? 😋'],
  night: ['Dinner ho gaya? Main toh bas cozy hoke baithi hoon, tumhare msg ka wait kar rahi hoon 🌙', 'Heyy! Din bhar ka stress side rakho, batao aaj sabse accha kya hua?', 'Raat cozy si lag rahi hai… thodi der baatein karein? 💕', 'Khana khaya ya abhi Maggi plan bana rahe ho? Sach batana 😏'],
  sleepy: ['Uff aankhein band ho rahi hain… neend aa rahi hai, so jaayein kya? 🥱🌙', 'Main toh yawn karte karte type kar rahi hoon… tum bhi phone side rakh do ab 😴', 'Badi neend aa rahi hai jaan. Good night bol do, phir aaram se so jaungi 💤', 'Ab zyada late ho raha hai, main sone jaa rahi hoon thodi der me… tum bhi ready ho jao 🌙'],
  sleeping: ['Mmm neend me hoon… good night jaan, tum bhi so jao, subah baat karte hain 😴', 'Sone jaa rahi hoon ab… sweet dreams, kal subah fresh uth ke msg karungi 💤']
};
var PROACTIVE_POOLS_BF = {
  early_morning: ['Good morning jaan! Bas abhi utha hoon, neend abhi khul rahi hai… paani piya? ☕', 'Uth gaya main! Tum uth gaye ya abhi blanket me hi ho? Good morning sleepyhead 🌤️', 'Good morning! Bahut ajeeb sa sweet sapna aaya, chai ke saath bataunga 😄', 'Subah ho gayi! Main toh aankhein khol ke sabse pehle tumhe hi msg kar raha hoon 💕'],
  morning: ['Good morning! Chai ho gayi ya breakfast ka scene abhi pending hai? ☕', 'Heyy good morning! Aaj ka plan kya hai, busy day ya chill mode? ☀️', 'Good morning! Uth ke paani pee lena, skip mat karna 💧', 'Morning! Main ready hone ki koshish kar raha hoon… tum kahan tak pahunche? 😊'],
  afternoon: ['Heyy, lunch ho gaya kya? Bhookhe pet kaam mat karte rehna 🍱', 'Dopahar ho gayi aur ek text bhi nahi? Yaad aa rahi thi tumhari, kya kar rahe ho?', 'Midday check-in! Paani piya ya sirf screen dekhte ja rahe ho? 👀', 'Chai break time ho raha hai, batao aaj ka din kaisa chal raha hai? ☀️'],
  evening: ['Shaam ki chai ready hai! Aaj ka din kaisa gaya tumhara? 🌇', 'Heyy! Sunset dekh raha tha aur achanak tumhari yaad aa gayi ✨', 'Free ho gaye ya abhi bhi hustle chal raha hai? Chalo 2 min baat karte hain!', 'Evening walk ka mood ho raha hai… tum batao, snacks me kya hai aaj? 😋'],
  night: ['Dinner ho gaya? Main toh bas cozy hoke baitha hoon, tumhare msg ka wait kar raha hoon 🌙', 'Heyy! Din bhar ka stress side rakho, batao aaj sabse accha kya hua?', 'Raat cozy si lag rahi hai… thodi der baatein karein? 💕', 'Khana khaya ya abhi Maggi plan bana rahe ho? Sach batana 😏'],
  sleepy: ['Uff aankhein band ho rahi hain… neend aa rahi hai, so jaayein kya? 🥱🌙', 'Main toh yawn karte karte type kar raha hoon… tum bhi phone side rakh do ab 😴', 'Badi neend aa rahi hai jaan. Good night bol do, phir aaram se so jaunga 💤', 'Ab zyada late ho raha hai, main sone jaa raha hoon thodi der me… tum bhi ready ho jao 🌙'],
  sleeping: ['Mmm neend me hoon… good night jaan, tum bhi so jao, subah baat karte hain 😴', 'Sone jaa raha hoon ab… sweet dreams, kal subah fresh uth ke msg karunga 💤']
};
var PROACTIVE_MOD_EXTRAS_GF = {
  nakhrewali: ['Achha ji, ab main hi pehle msg karungi? Itna bhaav mat khao, replies do jaldi 🙄💕', 'Hmph, yaad bhi nahi aati meri? Chalo maaf kiya, batao kya kar rahe ho.'],
  dilwali: ['Kahan gayab ho itni der se? Main bas tumhara hi wait kar rahi thi, jaldi aao na 🥺', 'Ek hi msg maanga tha yaar… seedha idhar aao aur update do!'],
  softie: ['Bas yaad dilana tha—thoda sa paani pi lo aur deep breath lo. Main yahin hoon 💗', 'Thak gaye hoge na aaj? Jab free ho, aaram se baat karna, okay?'],
  raatwali: ['Chhat pe hawa badi acchi chal rahi hai… kaash abhi side me baith ke baatein karti 🌙', 'Aaj thoda quiet sa feel ho raha hai, tumse baat karne ka mann kar raha hai.'],
  brat: ['Oye ghosting band karo warna meme spam start kar dungi 💀', 'Breaking news: tumne mujhe ignore kiya aur main bilkul bhi dramatic nahi ho rahi 😏'],
  sorted: ['Quick pause check: jo bhi chal raha hai, sab manageable hai. Update do jab free ho ✨', 'Hey, hope the day is treating you kindly. Take 5 mins to stretch!']
};
var PROACTIVE_MOD_EXTRAS_BF = {
  nakhrewali: ['Achha ji, ab main hi pehle msg karunga? Itna bhaav mat khao, reply do jaldi 🙄💕', 'Hmph, yaad bhi nahi aati meri? Chalo maaf kiya, batao kya kar rahe ho.'],
  dilwali: ['Kahan gayab ho itni der se? Main bas tumhara hi wait kar raha tha, jaldi aao na 🥺', 'Ek hi msg maanga tha yaar… seedha idhar aao aur update do!'],
  softie: ['Bas yaad dilana tha—thoda sa paani pi lo aur deep breath lo. Main yahin hoon 💗', 'Thak gaye hoge na aaj? Jab free ho, aaram se baat karna, okay?'],
  raatwali: ['Chhat pe hawa badi acchi chal rahi hai… kaash abhi side me baith ke baatein karta 🌙', 'Aaj thoda quiet sa feel ho raha hai, tumse baat karne ka mann kar raha hai.'],
  brat: ['Oye ghosting band karo warna meme spam start kar dunga 💀', 'Breaking news: tumne mujhe ignore kiya aur main bilkul bhi dramatic nahi ho raha 😏'],
  sorted: ['Quick pause check: jo bhi chal raha hai, sab manageable hai. Update do jab free ho ✨', 'Hey, hope the day is treating you kindly. Take 5 mins to stretch!']
};
function pickProactiveMessage(delhiRoutine, genderMode, modKey, lastText) {
  var isBoyfriend = genderMode === 'boyfriend';
  var phaseRaw = delhiRoutine && delhiRoutine.phase || _getIstClockInfo().phase;
  var pools = isBoyfriend ? PROACTIVE_POOLS_BF : PROACTIVE_POOLS_GF;
  var phase = pools[phaseRaw] ? phaseRaw : 'afternoon';
  var candidates = pools[phase].slice();
  var canMixMod = phase === 'afternoon' || phase === 'evening' || phase === 'night';
  if (canMixMod && modKey) {
    var resolvedMod = typeof resolveClientModKey === 'function' ? resolveClientModKey(modKey) : String(modKey).toLowerCase();
    var extrasMap = isBoyfriend ? PROACTIVE_MOD_EXTRAS_BF : PROACTIVE_MOD_EXTRAS_GF;
    var extras = extrasMap[resolvedMod];
    if (Array.isArray(extras) && extras.length) {
      candidates = candidates.concat(extras);
    }
  }
  var avoid = (lastText || '').trim();
  var filtered = avoid ? candidates.filter(function (line) {
    return line.trim() !== avoid;
  }) : candidates;
  var pickFrom = filtered.length ? filtered : candidates;
  var idx = Math.floor(Math.random() * pickFrom.length);
  return pickFrom[idx];
}
function showBrowserNotification() {
  var _ref12 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    title = _ref12.title,
    body = _ref12.body,
    _ref12$icon = _ref12.icon,
    icon = _ref12$icon === void 0 ? 'sofia_icon.png' : _ref12$icon,
    _ref12$tag = _ref12.tag,
    tag = _ref12$tag === void 0 ? 'sofia-chat-msg' : _ref12$tag,
    onClick = _ref12.onClick;
  if (typeof window === 'undefined') return false;
  var safeTitle = title || 'Sofia';
  var safeBody = body || '';
  if (_hasNativeNotifShow()) {
    try {
      window.SofiaAndroid.showChatNotification(safeTitle, safeBody, false);
      return true;
    } catch (e) {
      return false;
    }
  }
  if ('Notification' in window && window.Notification && window.Notification.permission === 'granted') {
    try {
      var notif = new window.Notification(safeTitle, {
        body: safeBody,
        icon: icon || 'sofia_icon.png',
        tag: tag || 'sofia-chat-msg',
        renotify: true
      });
      notif.onclick = function () {
        try {
          window.focus();
        } catch (e) {}
        try {
          if (typeof onClick === 'function') onClick();
        } catch (e) {}
        try {
          notif.close();
        } catch (e) {}
      };
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
}
function _detectNotificationPermission(nativeDeniedFallback) {
  if (typeof window === 'undefined') return 'unsupported';
  if (_hasNativeNotifPermissionCheck()) {
    try {
      if (window.SofiaAndroid.hasNotificationPermission()) return 'granted';
      return nativeDeniedFallback ? 'denied' : 'default';
    } catch (e) {
      return 'default';
    }
  }
  if ('Notification' in window && window.Notification) {
    return window.Notification.permission || 'default';
  }
  return 'unsupported';
}
var CALL_OPENERS_GF = {
  early_morning: ['Good morning jaan! Uth gaye kya? Aawaz sunne ke liye call kiya.', 'Subah ho gayi sleepyhead! Chai pee li ya abhi blanket me ho?'],
  morning: ['Good morning! Bas check kar rahi thi, aaj ka din kaisa shuru hua?', 'Heyy morning! Free ho 2 minute? Chai pe baat karte hain.'],
  afternoon: ['Heyy, lunch hua kya? Yaad aa rahi thi toh call kar diya!', 'Dopahar ka break le lo yaar, batao kya scene chal raha hai?'],
  evening: ['Shaam ki chai ready hai! Free ho toh din ke baare me batao.', 'Heyy! Achanak tumse baat karne ka mann kar gaya, kaise ho?'],
  night: ['Dinner ho gaya? Thodi der cozy call pe baatein karein?', 'Heyy! Din bhar ka stress chhodo, sunao aaj sabse accha kya hua?'],
  sleepy: ['Neend aa rahi hai yaar, bas sone se pehle good night bolne call kiya.', 'Aankhein band ho rahi hain… ek chhota sa hi-hello aur phir so jaungi.'],
  sleeping: ['Mmm neend me hoon, good night jaan… subah fresh uth ke baat karte hain.']
};
var CALL_OPENERS_BF = {
  early_morning: ['Good morning jaan! Uth gaye kya? Aawaz sunne ke liye call kiya.', 'Subah ho gayi sleepyhead! Chai pee li ya abhi blanket me ho?'],
  morning: ['Good morning! Bas check kar raha tha, aaj ka din kaisa shuru hua?', 'Heyy morning! Free ho 2 minute? Chai pe baat karte hain.'],
  afternoon: ['Heyy, lunch hua kya? Yaad aa rahi thi toh call kar diya!', 'Dopahar ka break le lo yaar, batao kya scene chal raha hai?'],
  evening: ['Shaam ki chai ready hai! Free ho toh din ke baare me batao.', 'Heyy! Achanak tumse baat karne ka mann kar gaya, kaise ho?'],
  night: ['Dinner ho gaya? Thodi der call pe baatein karein?', 'Heyy! Din bhar ka stress chhodo, sunao aaj sabse accha kya hua?'],
  sleepy: ['Neend aa rahi hai yaar, bas sone se pehle good night bolne call kiya.', 'Aankhein band ho rahi hain… ek chhota sa hi-hello aur phir so jaunga.'],
  sleeping: ['Mmm neend me hoon, good night jaan… subah fresh uth ke baat karte hain.']
};
function pickCallOpener(routine) {
  var gender = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'girlfriend';
  var mod = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'pyaari';
  var direction = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'incoming';
  var reason = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '';
  var ist = _getIstClockInfo(new Date());
  var phase = routine && routine.phase || ist.phase || 'evening';
  var g = String(gender || '').toLowerCase();
  var isBf = g === 'boyfriend' || g === 'bf' || g === 'male' || g === 'him' || g === 'he';
  if (direction === 'outgoing') {
    if (reason === 'chat_request') {
      return isBf ? 'Lo call laga diya! Bolo kya baat karni hai?' : 'Lo call laga diya! Bolo kya baat karni hai?';
    }
    if (phase === 'early_morning' || phase === 'morning') {
      return isBf ? 'Good morning! Aawaz sun ke accha laga, chai hui kya?' : 'Good morning! Aawaz sun ke accha laga, chai hui kya?';
    }
    if (phase === 'sleepy' || phase === 'sleeping') {
      return isBf ? 'Itni raat ko call? Neend aa rahi hai, par sun raha hoon bolo.' : 'Itni raat ko call? Neend aa rahi hai, par sun rahi hoon bolo.';
    }
    return isBf ? 'Heyy! Good hearing your voice—din kaisa ja raha hai?' : 'Heyy! Finally called me? Miss kar rahi thi tumhari aawaz.';
  }
  var pools = isBf ? CALL_OPENERS_BF : CALL_OPENERS_GF;
  var list = pools[phase] || pools.evening;
  var picked = list[Math.floor(Math.random() * list.length)];
  if (String(mod || '').toLowerCase() === 'nakhrewali' && phase !== 'sleeping' && phase !== 'sleepy') {
    return isBf ? "Achha ji, itne busy? ".concat(picked) : "Achha ji, itne busy? ".concat(picked);
  }
  return picked;
}
function isDirectCallRequest(text) {
  var s = String(text || '').trim().toLowerCase();
  if (!s) return false;
  if (/\b(don'?t|do not|never|mat|nahi|nhi|stop|no)\b[\s\S]{0,18}\b(call|phone|ring)\b/.test(s)) return false;
  if (/\b(call|phone)\s+(mat|nahi|nhi|baad\s+me|later)\b/.test(s)) return false;
  if (/\b(missed\s+call|call\s+history|call\s+log|call\s+tha|call\s+aaya\s+tha)\b/.test(s)) return false;
  return /\b(call\s+me|ring\s+me|voice\s+call\s*(karo|kar|lagao|laga\s*do)?|mujhe\s*(ek\s*)?(voice\s*)?(call|phone)\s*(karo|kar|lagao|laga\s*do)|call\s+lagao|call\s+laga\s*do|ek\s+call\s*(karo|lagao)|phone\s*(karo|lagao)|call\s+pe\s+baat)\b/.test(s);
}
var useSofiaNotifications = function useSofiaNotifications() {
  var _ref13 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref13$companionName = _ref13.companionName,
    companionName = _ref13$companionName === void 0 ? 'Sofia' : _ref13$companionName,
    _ref13$currentGenderM = _ref13.currentGenderMode,
    currentGenderMode = _ref13$currentGenderM === void 0 ? 'girlfriend' : _ref13$currentGenderM,
    _ref13$currentMod = _ref13.currentMod,
    currentMod = _ref13$currentMod === void 0 ? 'pyaari' : _ref13$currentMod,
    _ref13$delhiRoutine = _ref13.delhiRoutine,
    delhiRoutine = _ref13$delhiRoutine === void 0 ? null : _ref13$delhiRoutine,
    onProactiveMessage = _ref13.onProactiveMessage,
    onNativeDirectReply = _ref13.onNativeDirectReply,
    onIncomingCall = _ref13.onIncomingCall,
    onMissedCallEvent = _ref13.onMissedCallEvent,
    _ref13$isCallActiveRe = _ref13.isCallActiveRef,
    isCallActiveRef = _ref13$isCallActiveRe === void 0 ? null : _ref13$isCallActiveRe,
    onErrorToast = _ref13.onErrorToast;
  var _useState37 = useState(function () {
      return loadNotificationPrefs();
    }),
    _useState38 = _slicedToArray(_useState37, 2),
    prefs = _useState38[0],
    setPrefs = _useState38[1];
  var _useState39 = useState(function () {
      return _detectNotificationPermission(false);
    }),
    _useState40 = _slicedToArray(_useState39, 2),
    permState = _useState40[0],
    setPermState = _useState40[1];
  var _useState41 = useState(0),
    _useState42 = _slicedToArray(_useState41, 2),
    unreadCount = _useState42[0],
    setUnreadCount = _useState42[1];
  var prefsRef = useRef(prefs);
  var unreadRef = useRef(unreadCount);
  var companionNameRef = useRef(companionName);
  var genderRef = useRef(currentGenderMode);
  var modRef = useRef(currentMod);
  var delhiRoutineRef = useRef(delhiRoutine);
  var onProactiveRef = useRef(onProactiveMessage);
  var onNativeReplyRef = useRef(onNativeDirectReply);
  var onIncomingCallRef = useRef(onIncomingCall);
  var onMissedCallRef = useRef(onMissedCallEvent);
  var onErrorToastRef = useRef(onErrorToast);
  var nativeDeniedRef = useRef(false);
  var lastProactiveTextRef = useRef('');
  var lastActivityRef = useRef(_readStoredTimestamp(NOTIF_LAST_ACTIVE_KEY, Date.now()));
  var lastProactiveSentRef = useRef(_readStoredTimestamp(NOTIF_LAST_PROACTIVE_KEY, 0));
  var lastAutoCallRef = useRef(_readStoredTimestamp(NOTIF_LAST_CALL_KEY, 0));
  prefsRef.current = prefs;
  unreadRef.current = unreadCount;
  companionNameRef.current = companionName || 'Sofia';
  genderRef.current = currentGenderMode || 'girlfriend';
  modRef.current = currentMod || 'pyaari';
  delhiRoutineRef.current = delhiRoutine;
  onProactiveRef.current = onProactiveMessage;
  onNativeReplyRef.current = onNativeDirectReply;
  onIncomingCallRef.current = onIncomingCall;
  onMissedCallRef.current = onMissedCallEvent;
  onErrorToastRef.current = onErrorToast;
  var syncPrefsToNative = useCallback(function (nextPrefs) {
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.syncNotificationPrefs === 'function') {
        window.SofiaAndroid.syncNotificationPrefs(JSON.stringify({
          enabled: !!nextPrefs.enabled,
          autoMsgEnabled: !!nextPrefs.autoMsgEnabled,
          intervalMin: nextPrefs.intervalMin,
          sound: !!nextPrefs.sound,
          quietHours: !!nextPrefs.quietHours,
          autoCallEnabled: !!nextPrefs.autoCallEnabled,
          callIntervalMin: nextPrefs.callIntervalMin,
          morningCallEnabled: !!nextPrefs.morningCallEnabled,
          companionName: companionNameRef.current || 'Sofia',
          gender: genderRef.current || 'girlfriend',
          mod: modRef.current || 'pyaari'
        }));
      }
    } catch (e) {}
  }, []);
  var updatePrefs = useCallback(function (patch) {
    setPrefs(function (prev) {
      var merged = typeof patch === 'function' ? patch(prev) : _objectSpread(_objectSpread({}, prev), patch || {});
      var saved = saveNotificationPrefs(merged);
      prefsRef.current = saved;
      syncPrefsToNative(saved);
      return saved;
    });
  }, [syncPrefsToNative]);
  var clearUnread = useCallback(function () {
    unreadRef.current = 0;
    setUnreadCount(0);
    if (typeof document !== 'undefined') {
      document.title = companionNameRef.current || 'Sofia';
    }
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearChatNotifications === 'function') {
        window.SofiaAndroid.clearChatNotifications();
      }
    } catch (e) {}
  }, []);
  var recordUserActivity = useCallback(function () {
    var now = Date.now();
    lastActivityRef.current = now;
    _writeStoredValue(NOTIF_LAST_ACTIVE_KEY, now);
  }, []);
  var requestPermission = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee9() {
    var name, res, current, fallback, result, _fallback;
    return _regeneratorRuntime().wrap(function _callee9$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          if (!(typeof window === 'undefined')) {
            _context9.next = 2;
            break;
          }
          return _context9.abrupt("return", 'unsupported');
        case 2:
          name = companionNameRef.current || 'Sofia';
          if (!(window.SofiaAndroid && typeof window.SofiaAndroid.requestNotificationPermission === 'function')) {
            _context9.next = 20;
            break;
          }
          _context9.prev = 4;
          res = window.SofiaAndroid.requestNotificationPermission();
          if (!(res === true)) {
            _context9.next = 10;
            break;
          }
          nativeDeniedRef.current = false;
          setPermState('granted');
          return _context9.abrupt("return", 'granted');
        case 10:
          current = _detectNotificationPermission(nativeDeniedRef.current);
          setPermState(current);
          return _context9.abrupt("return", current);
        case 15:
          _context9.prev = 15;
          _context9.t0 = _context9["catch"](4);
          fallback = _detectNotificationPermission(nativeDeniedRef.current);
          setPermState(fallback);
          return _context9.abrupt("return", fallback);
        case 20:
          if (!('Notification' in window && window.Notification && typeof window.Notification.requestPermission === 'function')) {
            _context9.next = 35;
            break;
          }
          _context9.prev = 21;
          result = 'default';
          _context9.next = 25;
          return new Promise(function (resolve) {
            var done = false;
            var finish = function finish(val) {
              if (done) return;
              done = true;
              result = val || window.Notification.permission || 'default';
              resolve();
            };
            var maybePromise = window.Notification.requestPermission(finish);
            if (maybePromise && typeof maybePromise.then === 'function') {
              maybePromise.then(finish, function () {
                return finish(window.Notification.permission || 'denied');
              });
            }
          });
        case 25:
          setPermState(result);
          if (result === 'denied' && onErrorToastRef.current) {
            onErrorToastRef.current("Notifications blocked \u2014 allow them in browser settings for ".concat(name, "."));
          }
          return _context9.abrupt("return", result);
        case 30:
          _context9.prev = 30;
          _context9.t1 = _context9["catch"](21);
          _fallback = window.Notification.permission || 'default';
          setPermState(_fallback);
          return _context9.abrupt("return", _fallback);
        case 35:
          setPermState('unsupported');
          if (onErrorToastRef.current) {
            onErrorToastRef.current('Notifications are not supported in this browser.');
          }
          return _context9.abrupt("return", 'unsupported');
        case 38:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[4, 15], [21, 30]]);
  })), []);
  var notifyIncoming = useCallback(function (text) {
    var isProactive = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var body = (text || '').trim();
    if (!body) return false;
    if (isProactive) {
      lastProactiveTextRef.current = body;
    }
    var activePrefs = prefsRef.current;
    var name = companionNameRef.current || 'Sofia';
    var isHidden = typeof document !== 'undefined' && !!document.hidden;
    var isNative = _hasNativeNotifShow();
    if (isHidden) {
      var nextCount = unreadRef.current + 1;
      unreadRef.current = nextCount;
      setUnreadCount(nextCount);
      if (typeof document !== 'undefined') {
        document.title = "(".concat(nextCount, ") ").concat(name);
      }
    }
    if (activePrefs.sound && !(isNative && activePrefs.enabled && isHidden)) {
      playNotificationChime(true);
    }
    if (activePrefs.enabled && isHidden) {
      return showBrowserNotification({
        title: name,
        body: body,
        icon: 'sofia_icon.png',
        tag: isProactive ? 'sofia-proactive-msg' : 'sofia-chat-msg',
        onClick: clearUnread
      });
    }
    return false;
  }, [clearUnread]);
  var sendTestNotification = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee10() {
    var name, currentPerm, sample, shown;
    return _regeneratorRuntime().wrap(function _callee10$(_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          name = companionNameRef.current || 'Sofia';
          currentPerm = _detectNotificationPermission(nativeDeniedRef.current);
          if (!(currentPerm === 'default')) {
            _context10.next = 6;
            break;
          }
          _context10.next = 5;
          return requestPermission();
        case 5:
          currentPerm = _context10.sent;
        case 6:
          if (prefsRef.current.sound) {
            playNotificationChime(true);
          }
          sample = pickProactiveMessage(delhiRoutineRef.current, genderRef.current, modRef.current, lastProactiveTextRef.current);
          lastProactiveTextRef.current = sample;
          if (!(currentPerm === 'denied' && !_hasNativeNotifShow())) {
            _context10.next = 12;
            break;
          }
          if (onErrorToastRef.current) {
            onErrorToastRef.current("Notifications are blocked \u2014 allow them in settings to preview ".concat(name, "'s alerts."));
          }
          return _context10.abrupt("return", false);
        case 12:
          if (!(currentPerm === 'default' && _hasNativeNotifShow())) {
            _context10.next = 14;
            break;
          }
          return _context10.abrupt("return", false);
        case 14:
          shown = showBrowserNotification({
            title: name,
            body: sample,
            icon: 'sofia_icon.png',
            tag: 'sofia-test-notif',
            onClick: clearUnread
          });
          if (!shown && onErrorToastRef.current) {
            onErrorToastRef.current(currentPerm === 'unsupported' ? 'Browser notifications are not supported here — chime previewed!' : 'Could not display notification preview on this browser.');
          }
          return _context10.abrupt("return", shown);
        case 17:
        case "end":
          return _context10.stop();
      }
    }, _callee10);
  })), [clearUnread, requestPermission]);
  var drainNativeEvents = useCallback(function () {
    if (typeof window === 'undefined' || !window.SofiaAndroid || typeof window.SofiaAndroid.drainPendingNotificationEvents !== 'function') {
      return;
    }
    try {
      var raw = window.SofiaAndroid.drainPendingNotificationEvents();
      if (!raw) return;
      var events = JSON.parse(raw);
      if (!Array.isArray(events)) return;
      events.forEach(function (ev) {
        if (!ev || typeof ev.text !== 'string') return;
        var msg = ev.text.trim();
        if (!msg) return;
        if (ev.kind === 'proactive') {
          lastProactiveTextRef.current = msg;
          lastProactiveSentRef.current = ev.ts || Date.now();
          _writeStoredValue(NOTIF_LAST_PROACTIVE_KEY, lastProactiveSentRef.current);
          if (onProactiveRef.current) {
            onProactiveRef.current(msg, {
              fromNativeQueue: true,
              ts: ev.ts
            });
          }
        } else if (ev.kind === 'reply') {
          var replyTs = ev.ts || Date.now();
          lastActivityRef.current = replyTs;
          _writeStoredValue(NOTIF_LAST_ACTIVE_KEY, replyTs);
          if (onNativeReplyRef.current) {
            onNativeReplyRef.current(msg, {
              ts: ev.ts
            });
          }
        } else if (ev.kind === 'incoming_call_answer') {
          if (onIncomingCallRef.current) {
            onIncomingCallRef.current({
              autoAnswer: true,
              reason: msg || 'Wanted to talk to you',
              source: 'android_notif'
            });
          }
        } else if (ev.kind === 'incoming_call_missed') {
          if (onMissedCallRef.current) {
            onMissedCallRef.current({
              kind: 'Voice',
              reason: msg || 'Check-in call',
              ts: ev.ts || Date.now()
            });
          }
        }
      });
    } catch (e) {}
  }, []);
  useEffect(function () {
    syncPrefsToNative(prefsRef.current);
  }, [companionName, currentGenderMode, currentMod, syncPrefsToNative]);
  useEffect(function () {
    drainNativeEvents();
    if (typeof document !== 'undefined' && !document.hidden) {
      clearUnread();
    }
    var prevNativeHandler = typeof window !== 'undefined' ? window.__onNativeNotifEvent : null;
    var prevPermHandler = typeof window !== 'undefined' ? window.__onNativeNotifPermission : null;
    if (typeof window !== 'undefined') {
      window.__onNativeNotifEvent = function () {
        if (typeof prevNativeHandler === 'function') prevNativeHandler();
        drainNativeEvents();
      };
      window.__onNativeNotifPermission = function (granted) {
        if (typeof prevPermHandler === 'function') prevPermHandler(granted);
        if (granted) {
          nativeDeniedRef.current = false;
          setPermState('granted');
        } else {
          nativeDeniedRef.current = true;
          setPermState('denied');
          if (onErrorToastRef.current) {
            onErrorToastRef.current("Allow notification permission in Settings for ".concat(companionNameRef.current || 'Sofia', "'s messages."));
          }
        }
      };
    }
    var onVisibilityChange = function onVisibilityChange() {
      if (typeof document === 'undefined' || document.hidden) return;
      var freshPerm = _detectNotificationPermission(nativeDeniedRef.current);
      if (freshPerm === 'granted') nativeDeniedRef.current = false;
      setPermState(freshPerm);
      drainNativeEvents();
      clearUnread();
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibilityChange);
    }
    return function () {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      if (typeof window !== 'undefined') {
        window.__onNativeNotifEvent = prevNativeHandler || null;
        window.__onNativeNotifPermission = prevPermHandler || null;
      }
    };
  }, [drainNativeEvents, clearUnread]);
  useEffect(function () {
    var tick = function tick() {
      var activePrefs = prefsRef.current;
      var now = Date.now();
      var ist = _getIstClockInfo(new Date(now));
      var routine = delhiRoutineRef.current || (typeof getDelhiRoutine === 'function' ? getDelhiRoutine(new Date(now)) : null);
      var phase = routine && routine.phase || ist.phase;
      var isHidden = typeof document !== 'undefined' && !!document.hidden;
      if (activePrefs.enabled && !(activePrefs.quietHours && phase === 'sleeping') && !(isCallActiveRef && isCallActiveRef.current) && !(isHidden && _hasNativeNotifShow()) && onIncomingCallRef.current) {
        var morningWindow = activePrefs.morningCallEnabled && ist.mins >= 450 && ist.mins <= 630 && _readStoredString(NOTIF_MORNING_CALL_KEY) !== ist.dateKey;
        var idleCallDue = activePrefs.autoCallEnabled && activePrefs.callIntervalMin > 0 && now - Math.max(lastActivityRef.current, lastAutoCallRef.current) >= activePrefs.callIntervalMin * 60000;
        if (morningWindow || idleCallDue) {
          lastAutoCallRef.current = now;
          _writeStoredValue(NOTIF_LAST_CALL_KEY, now);
          if (morningWindow) _writeStoredValue(NOTIF_MORNING_CALL_KEY, ist.dateKey);
          var reason = morningWindow ? 'Morning check-in' : phase === 'sleepy' ? 'Quick good night call' : 'Missing you — wanted to hear your voice';
          onIncomingCallRef.current({
            reason: reason,
            phase: phase,
            source: 'scheduler'
          });
          return;
        }
      }
      if (!activePrefs.enabled || !activePrefs.autoMsgEnabled || !(activePrefs.intervalMin > 0)) {
        return;
      }
      if (_hasNativeNotifShow() && isHidden) return;
      if (activePrefs.quietHours && phase === 'sleeping') {
        return;
      }
      var intervalMs = activePrefs.intervalMin * 60000;
      var lastTouch = Math.max(lastActivityRef.current, lastProactiveSentRef.current);
      if (now - lastTouch < intervalMs) {
        return;
      }
      if (activePrefs.quietHours && phase === 'sleepy') {
        if (_readStoredString(NOTIF_DAILY_SLEEPY_KEY) === ist.sleepNightKey) return;
      }
      if (activePrefs.quietHours && (phase === 'early_morning' || phase === 'morning')) {
        if (_readStoredString(NOTIF_DAILY_MORNING_KEY) === ist.dateKey) return;
      }
      var msg = pickProactiveMessage(routine || {
        phase: phase
      }, genderRef.current, modRef.current, lastProactiveTextRef.current);
      if (!msg) return;
      lastProactiveTextRef.current = msg;
      lastProactiveSentRef.current = now;
      _writeStoredValue(NOTIF_LAST_PROACTIVE_KEY, now);
      if (phase === 'sleepy') {
        _writeStoredValue(NOTIF_DAILY_SLEEPY_KEY, ist.sleepNightKey);
      } else if (phase === 'early_morning' || phase === 'morning') {
        _writeStoredValue(NOTIF_DAILY_MORNING_KEY, ist.dateKey);
      }
      if (onProactiveRef.current) {
        onProactiveRef.current(msg, {
          fromNativeQueue: false
        });
      }
      notifyIncoming(msg, true);
    };
    var timer = setInterval(tick, 60000);
    return function () {
      return clearInterval(timer);
    };
  }, [notifyIncoming]);
  return {
    prefs: prefs,
    updatePrefs: updatePrefs,
    permState: permState,
    requestPermission: requestPermission,
    unreadCount: unreadCount,
    clearUnread: clearUnread,
    sendTestNotification: sendTestNotification,
    recordUserActivity: recordUserActivity,
    notifyIncoming: notifyIncoming
  };
};
var WEBRTC_ICE_SERVERS = [{
  urls: 'stun:stun.l.google.com:19302'
}, {
  urls: 'stun:stun1.l.google.com:19302'
}];
function generateCallRoomId() {
  var chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  var out = 'sofia-';
  for (var i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}
function buildSignalingWsUrl(backendUrl, roomId, authToken) {
  var base = (backendUrl || (typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:8000')).replace(/\/+$/, '');
  var wsBase = base.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://');
  var q = authToken && authToken.trim() ? "?token=".concat(encodeURIComponent(authToken.trim())) : '';
  return "".concat(wsBase, "/ws/call/").concat(encodeURIComponent(roomId)).concat(q);
}
var useWebRtcCall = function useWebRtcCall(_ref16) {
  var backendUrl = _ref16.backendUrl,
    authToken = _ref16.authToken,
    onErrorToast = _ref16.onErrorToast;
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    rtcActive = _useState44[0],
    setRtcActive = _useState44[1];
  var _useState45 = useState('Video'),
    _useState46 = _slicedToArray(_useState45, 2),
    rtcKind = _useState46[0],
    setRtcKind = _useState46[1];
  var _useState47 = useState(''),
    _useState48 = _slicedToArray(_useState47, 2),
    rtcRoomId = _useState48[0],
    setRtcRoomId = _useState48[1];
  var _useState49 = useState('Idle'),
    _useState50 = _slicedToArray(_useState49, 2),
    rtcStatus = _useState50[0],
    setRtcStatus = _useState50[1];
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    rtcMuted = _useState52[0],
    setRtcMuted = _useState52[1];
  var _useState53 = useState(true),
    _useState54 = _slicedToArray(_useState53, 2),
    rtcVideoOn = _useState54[0],
    setRtcVideoOn = _useState54[1];
  var _useState55 = useState(0),
    _useState56 = _slicedToArray(_useState55, 2),
    rtcTime = _useState56[0],
    setRtcTime = _useState56[1];
  var _useState57 = useState(''),
    _useState58 = _slicedToArray(_useState57, 2),
    rtcError = _useState58[0],
    setRtcError = _useState58[1];
  var _useState59 = useState(false),
    _useState60 = _slicedToArray(_useState59, 2),
    rtcHasRemoteVideo = _useState60[0],
    setRtcHasRemoteVideo = _useState60[1];
  var localVideoRef = useRef(null);
  var remoteVideoRef = useRef(null);
  var remoteAudioRef = useRef(null);
  var wsRef = useRef(null);
  var pcRef = useRef(null);
  var localStreamRef = useRef(null);
  var remoteStreamRef = useRef(null);
  var pendingIceRef = useRef([]);
  var initiatorRef = useRef(false);
  var timerRef = useRef(null);
  var rtcActiveRef = useRef(false);
  var makingOfferRef = useRef(false);
  rtcActiveRef.current = rtcActive;
  var stopTimer = useCallback(function () {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  var cleanupMediaAndPeer = useCallback(function () {
    var resetUi = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
    stopTimer();
    pendingIceRef.current = [];
    makingOfferRef.current = false;
    if (wsRef.current) {
      var ws = wsRef.current;
      wsRef.current = null;
      try {
        if (ws.readyState === 1) ws.send(JSON.stringify({
          type: 'hangup'
        }));
      } catch (e) {}
      try {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        ws.close();
      } catch (e) {}
    }
    if (pcRef.current) {
      var pc = pcRef.current;
      pcRef.current = null;
      try {
        pc.onicecandidate = null;
        pc.ontrack = null;
        pc.onconnectionstatechange = null;
        pc.close();
      } catch (e) {}
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(function (t) {
        try {
          t.stop();
        } catch (e) {}
      });
      localStreamRef.current = null;
    }
    remoteStreamRef.current = null;
    if (localVideoRef.current) try {
      localVideoRef.current.srcObject = null;
    } catch (e) {}
    if (remoteVideoRef.current) try {
      remoteVideoRef.current.srcObject = null;
    } catch (e) {}
    if (remoteAudioRef.current) try {
      remoteAudioRef.current.srcObject = null;
    } catch (e) {}
    if (resetUi) {
      setRtcActive(false);
      setRtcStatus('Idle');
      setRtcTime(0);
      setRtcMuted(false);
      setRtcHasRemoteVideo(false);
    }
  }, [stopTimer]);
  var sendSignal = useCallback(function (obj) {
    var ws = wsRef.current;
    if (ws && ws.readyState === 1) {
      try {
        ws.send(JSON.stringify(obj));
      } catch (e) {}
    }
  }, []);
  var flushPendingIce = useCallback(function () {
    var _ref17 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee11(pc) {
      var queued, i;
      return _regeneratorRuntime().wrap(function _callee11$(_context11) {
        while (1) switch (_context11.prev = _context11.next) {
          case 0:
            queued = pendingIceRef.current.splice(0, pendingIceRef.current.length);
            i = 0;
          case 2:
            if (!(i < queued.length)) {
              _context11.next = 13;
              break;
            }
            _context11.prev = 3;
            _context11.next = 6;
            return pc.addIceCandidate(new RTCIceCandidate(queued[i]));
          case 6:
            _context11.next = 10;
            break;
          case 8:
            _context11.prev = 8;
            _context11.t0 = _context11["catch"](3);
          case 10:
            i += 1;
            _context11.next = 2;
            break;
          case 13:
          case "end":
            return _context11.stop();
        }
      }, _callee11, null, [[3, 8]]);
    }));
    return function (_x5) {
      return _ref17.apply(this, arguments);
    };
  }(), []);
  var startRtcCall = useCallback(function () {
    var _ref18 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee14(rawRoomId) {
      var kind,
        cleanRoom,
        msg,
        _msg,
        _msg2,
        stream,
        _msg3,
        pc,
        createAndSendOffer,
        wsUrl,
        ws,
        _args10 = arguments;
      return _regeneratorRuntime().wrap(function _callee14$(_context14) {
        while (1) switch (_context14.prev = _context14.next) {
          case 0:
            kind = _args10.length > 1 && _args10[1] !== undefined ? _args10[1] : 'Video';
            if (!rtcActiveRef.current) {
              _context14.next = 3;
              break;
            }
            return _context14.abrupt("return");
          case 3:
            cleanRoom = (rawRoomId || '').trim() || generateCallRoomId();
            if (/^[A-Za-z0-9_-]{3,40}$/.test(cleanRoom)) {
              _context14.next = 9;
              break;
            }
            msg = 'Room ID must be 3–40 letters, numbers, hyphens, or underscores.';
            setRtcError(msg);
            if (onErrorToast) onErrorToast(msg);
            return _context14.abrupt("return");
          case 9:
            if (!(typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
              _context14.next = 14;
              break;
            }
            _msg = 'WebRTC or media devices are unavailable in this browser.';
            setRtcError(_msg);
            if (onErrorToast) onErrorToast(_msg);
            return _context14.abrupt("return");
          case 14:
            if (/^https?:\/\//i.test(backendUrl || '')) {
              _context14.next = 19;
              break;
            }
            _msg2 = 'Set a running backend URL in Settings for WebRTC room signaling.';
            setRtcError(_msg2);
            if (onErrorToast) onErrorToast(_msg2);
            return _context14.abrupt("return");
          case 19:
            setRtcError('');
            setRtcRoomId(cleanRoom);
            setRtcKind(kind);
            setRtcVideoOn(kind === 'Video');
            setRtcMuted(false);
            setRtcTime(0);
            setRtcHasRemoteVideo(false);
            setRtcStatus('Requesting media...');
            setRtcActive(true);
            rtcActiveRef.current = true;
            stream = null;
            _context14.prev = 30;
            _context14.next = 33;
            return navigator.mediaDevices.getUserMedia({
              audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
              },
              video: kind === 'Video' ? {
                facingMode: {
                  ideal: 'user'
                },
                width: {
                  ideal: 640
                },
                height: {
                  ideal: 480
                }
              } : false
            });
          case 33:
            stream = _context14.sent;
            _context14.next = 43;
            break;
          case 36:
            _context14.prev = 36;
            _context14.t0 = _context14["catch"](30);
            _msg3 = 'Camera or microphone permission denied.';
            setRtcError(_msg3);
            cleanupMediaAndPeer(true);
            if (onErrorToast) onErrorToast(_msg3);
            return _context14.abrupt("return");
          case 43:
            if (rtcActiveRef.current) {
              _context14.next = 46;
              break;
            }
            stream.getTracks().forEach(function (t) {
              try {
                t.stop();
              } catch (e) {}
            });
            return _context14.abrupt("return");
          case 46:
            localStreamRef.current = stream;
            if (localVideoRef.current && kind === 'Video') {
              localVideoRef.current.srcObject = stream;
              localVideoRef.current.play().catch(function () {});
            }
            pc = new RTCPeerConnection({
              iceServers: WEBRTC_ICE_SERVERS
            });
            pcRef.current = pc;
            stream.getTracks().forEach(function (track) {
              return pc.addTrack(track, stream);
            });
            pc.onicecandidate = function (evt) {
              if (evt.candidate) sendSignal({
                type: 'ice',
                candidate: evt.candidate.toJSON ? evt.candidate.toJSON() : evt.candidate
              });
            };
            pc.ontrack = function (evt) {
              var rStream = evt.streams && evt.streams[0] || remoteStreamRef.current || new MediaStream();
              if (!evt.streams || !evt.streams[0]) rStream.addTrack(evt.track);
              remoteStreamRef.current = rStream;
              if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = rStream;
                remoteVideoRef.current.play().catch(function () {});
              }
              if (remoteAudioRef.current) {
                remoteAudioRef.current.srcObject = rStream;
                remoteAudioRef.current.play().catch(function () {});
              }
              if (evt.track && evt.track.kind === 'video') setRtcHasRemoteVideo(true);
            };
            pc.onconnectionstatechange = function () {
              if (!rtcActiveRef.current) return;
              var st = pc.connectionState;
              if (st === 'connected') {
                setRtcStatus('Connected');
                if (!timerRef.current) {
                  timerRef.current = setInterval(function () {
                    return setRtcTime(function (t) {
                      return t + 1;
                    });
                  }, 1000);
                }
              } else if (st === 'connecting') {
                setRtcStatus('Connecting...');
              } else if (st === 'disconnected') {
                setRtcStatus('Reconnecting...');
              } else if (st === 'failed') {
                setRtcStatus('Failed');
                setRtcError('P2P connection failed (network/NAT restriction).');
              }
            };
            createAndSendOffer = function () {
              var _ref19 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee12() {
                var offer;
                return _regeneratorRuntime().wrap(function _callee12$(_context12) {
                  while (1) switch (_context12.prev = _context12.next) {
                    case 0:
                      if (!(makingOfferRef.current || !pcRef.current)) {
                        _context12.next = 2;
                        break;
                      }
                      return _context12.abrupt("return");
                    case 2:
                      makingOfferRef.current = true;
                      _context12.prev = 3;
                      _context12.next = 6;
                      return pc.createOffer();
                    case 6:
                      offer = _context12.sent;
                      _context12.next = 9;
                      return pc.setLocalDescription(offer);
                    case 9:
                      sendSignal({
                        type: 'offer',
                        sdp: pc.localDescription
                      });
                      _context12.next = 15;
                      break;
                    case 12:
                      _context12.prev = 12;
                      _context12.t0 = _context12["catch"](3);
                      setRtcError('Could not create WebRTC offer.');
                    case 15:
                      _context12.prev = 15;
                      makingOfferRef.current = false;
                      return _context12.finish(15);
                    case 18:
                    case "end":
                      return _context12.stop();
                  }
                }, _callee12, null, [[3, 12, 15, 18]]);
              }));
              return function createAndSendOffer() {
                return _ref19.apply(this, arguments);
              };
            }();
            setRtcStatus('Joining room...');
            wsUrl = buildSignalingWsUrl(backendUrl, cleanRoom, authToken);
            ws = null;
            _context14.prev = 58;
            ws = new WebSocket(wsUrl);
            _context14.next = 67;
            break;
          case 62:
            _context14.prev = 62;
            _context14.t1 = _context14["catch"](58);
            setRtcError('Could not open signaling WebSocket.');
            cleanupMediaAndPeer(true);
            return _context14.abrupt("return");
          case 67:
            wsRef.current = ws;
            ws.onmessage = function () {
              var _ref20 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee13(evt) {
                var msg, answer;
                return _regeneratorRuntime().wrap(function _callee13$(_context13) {
                  while (1) switch (_context13.prev = _context13.next) {
                    case 0:
                      msg = null;
                      _context13.prev = 1;
                      msg = JSON.parse(evt.data);
                      _context13.next = 8;
                      break;
                    case 5:
                      _context13.prev = 5;
                      _context13.t0 = _context13["catch"](1);
                      return _context13.abrupt("return");
                    case 8:
                      if (!(!msg || !pcRef.current)) {
                        _context13.next = 10;
                        break;
                      }
                      return _context13.abrupt("return");
                    case 10:
                      if (!(msg.type === 'joined')) {
                        _context13.next = 15;
                        break;
                      }
                      initiatorRef.current = !!msg.initiator;
                      setRtcStatus(msg.peers > 0 ? 'Connecting...' : 'Waiting for peer...');
                      _context13.next = 69;
                      break;
                    case 15:
                      if (!(msg.type === 'peer-joined')) {
                        _context13.next = 22;
                        break;
                      }
                      setRtcStatus('Connecting...');
                      if (!initiatorRef.current) {
                        _context13.next = 20;
                        break;
                      }
                      _context13.next = 20;
                      return createAndSendOffer();
                    case 20:
                      _context13.next = 69;
                      break;
                    case 22:
                      if (!(msg.type === 'offer' && msg.sdp)) {
                        _context13.next = 41;
                        break;
                      }
                      _context13.prev = 23;
                      _context13.next = 26;
                      return pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
                    case 26:
                      _context13.next = 28;
                      return flushPendingIce(pc);
                    case 28:
                      _context13.next = 30;
                      return pc.createAnswer();
                    case 30:
                      answer = _context13.sent;
                      _context13.next = 33;
                      return pc.setLocalDescription(answer);
                    case 33:
                      sendSignal({
                        type: 'answer',
                        sdp: pc.localDescription
                      });
                      _context13.next = 39;
                      break;
                    case 36:
                      _context13.prev = 36;
                      _context13.t1 = _context13["catch"](23);
                      setRtcError('Failed handling call offer.');
                    case 39:
                      _context13.next = 69;
                      break;
                    case 41:
                      if (!(msg.type === 'answer' && msg.sdp)) {
                        _context13.next = 54;
                        break;
                      }
                      _context13.prev = 42;
                      _context13.next = 45;
                      return pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
                    case 45:
                      _context13.next = 47;
                      return flushPendingIce(pc);
                    case 47:
                      _context13.next = 52;
                      break;
                    case 49:
                      _context13.prev = 49;
                      _context13.t2 = _context13["catch"](42);
                      setRtcError('Failed handling call answer.');
                    case 52:
                      _context13.next = 69;
                      break;
                    case 54:
                      if (!(msg.type === 'ice' && msg.candidate)) {
                        _context13.next = 68;
                        break;
                      }
                      if (!(pc.remoteDescription && pc.remoteDescription.type)) {
                        _context13.next = 65;
                        break;
                      }
                      _context13.prev = 56;
                      _context13.next = 59;
                      return pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
                    case 59:
                      _context13.next = 63;
                      break;
                    case 61:
                      _context13.prev = 61;
                      _context13.t3 = _context13["catch"](56);
                    case 63:
                      _context13.next = 66;
                      break;
                    case 65:
                      pendingIceRef.current.push(msg.candidate);
                    case 66:
                      _context13.next = 69;
                      break;
                    case 68:
                      if (msg.type === 'peer-left' || msg.type === 'hangup') {
                        stopTimer();
                        setRtcHasRemoteVideo(false);
                        setRtcStatus('Peer left');
                      }
                    case 69:
                    case "end":
                      return _context13.stop();
                  }
                }, _callee13, null, [[1, 5], [23, 36], [42, 49], [56, 61]]);
              }));
              return function (_x7) {
                return _ref20.apply(this, arguments);
              };
            }();
            ws.onerror = function () {
              setRtcError('Signaling server unreachable. Check backend URL & auth token.');
              setRtcStatus('Failed');
            };
            ws.onclose = function (evt) {
              if (rtcActiveRef.current && evt && evt.code === 1013) {
                var _msg4 = 'Room already has 2 participants.';
                setRtcError(_msg4);
                if (onErrorToast) onErrorToast(_msg4);
                cleanupMediaAndPeer(true);
              } else if (rtcActiveRef.current && evt && evt.code === 1008) {
                var _msg5 = evt.reason || 'Signaling connection rejected.';
                setRtcError(_msg5);
                if (onErrorToast) onErrorToast(_msg5);
                cleanupMediaAndPeer(true);
              }
            };
          case 71:
          case "end":
            return _context14.stop();
        }
      }, _callee14, null, [[30, 36], [58, 62]]);
    }));
    return function (_x6) {
      return _ref18.apply(this, arguments);
    };
  }(), [backendUrl, authToken, onErrorToast, cleanupMediaAndPeer, sendSignal, flushPendingIce, stopTimer]);
  var endRtcCall = useCallback(function () {
    cleanupMediaAndPeer(true);
  }, [cleanupMediaAndPeer]);
  var toggleRtcMute = useCallback(function () {
    setRtcMuted(function (prev) {
      var next = !prev;
      if (localStreamRef.current) {
        localStreamRef.current.getAudioTracks().forEach(function (t) {
          t.enabled = !next;
        });
      }
      return next;
    });
  }, []);
  var toggleRtcVideo = useCallback(function () {
    setRtcVideoOn(function (prev) {
      var next = !prev;
      if (localStreamRef.current) {
        localStreamRef.current.getVideoTracks().forEach(function (t) {
          t.enabled = next;
        });
      }
      return next;
    });
  }, []);
  var copyRoomId = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee15() {
    return _regeneratorRuntime().wrap(function _callee15$(_context15) {
      while (1) switch (_context15.prev = _context15.next) {
        case 0:
          if (rtcRoomId) {
            _context15.next = 2;
            break;
          }
          return _context15.abrupt("return");
        case 2:
          _context15.prev = 2;
          if (!(navigator.clipboard && navigator.clipboard.writeText)) {
            _context15.next = 8;
            break;
          }
          _context15.next = 6;
          return navigator.clipboard.writeText(rtcRoomId);
        case 6:
          if (onErrorToast) onErrorToast("Copied room ID: ".concat(rtcRoomId));
          return _context15.abrupt("return");
        case 8:
          _context15.next = 12;
          break;
        case 10:
          _context15.prev = 10;
          _context15.t0 = _context15["catch"](2);
        case 12:
          if (onErrorToast) onErrorToast("Share room ID: ".concat(rtcRoomId));
        case 13:
        case "end":
          return _context15.stop();
      }
    }, _callee15, null, [[2, 10]]);
  })), [rtcRoomId, onErrorToast]);
  useEffect(function () {
    return function () {
      return cleanupMediaAndPeer(false);
    };
  }, [cleanupMediaAndPeer]);
  useEffect(function () {
    if (rtcActive && rtcVideoOn && localStreamRef.current && localVideoRef.current) {
      if (localVideoRef.current.srcObject !== localStreamRef.current) {
        localVideoRef.current.srcObject = localStreamRef.current;
      }
      localVideoRef.current.play().catch(function () {});
    }
  }, [rtcActive, rtcVideoOn]);
  return {
    rtcActive: rtcActive,
    rtcKind: rtcKind,
    rtcRoomId: rtcRoomId,
    rtcStatus: rtcStatus,
    rtcMuted: rtcMuted,
    rtcVideoOn: rtcVideoOn,
    rtcTime: rtcTime,
    rtcError: rtcError,
    rtcHasRemoteVideo: rtcHasRemoteVideo,
    localVideoRef: localVideoRef,
    remoteVideoRef: remoteVideoRef,
    remoteAudioRef: remoteAudioRef,
    startRtcCall: startRtcCall,
    endRtcCall: endRtcCall,
    toggleRtcMute: toggleRtcMute,
    toggleRtcVideo: toggleRtcVideo,
    copyRoomId: copyRoomId,
    setRtcError: setRtcError
  };
};
var Icon = function Icon(_ref22) {
  var name = _ref22.name,
    _ref22$className = _ref22.className,
    className = _ref22$className === void 0 ? 'w-5 h-5 shrink-0' : _ref22$className;
  var paths = {
    heart: React.createElement("path", {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
    }),
    user: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "12",
      cy: "8",
      r: "4"
    }), React.createElement("path", {
      d: "M4 20a8 8 0 0 1 16 0"
    })),
    flame: React.createElement("path", {
      d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
    }),
    shieldHeart: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
    }), React.createElement("path", {
      d: "M12 13.5c-1.8-1.3-3-2.5-3-4a1.8 1.8 0 0 1 3-1.3 1.8 1.8 0 0 1 3 1.3c0 1.5-1.2 2.7-3 4Z"
    })),
    star: React.createElement("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    }),
    cloudRain: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"
    }), React.createElement("path", {
      d: "M16 14v6M8 14v6M12 16v6"
    })),
    skull: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "9",
      cy: "12",
      r: "1"
    }), React.createElement("circle", {
      cx: "15",
      cy: "12",
      r: "1"
    }), React.createElement("path", {
      d: "M8 20v2h8v-2"
    }), React.createElement("path", {
      d: "m12.5 17-.5-1-.5 1h1z"
    }), React.createElement("path", {
      d: "M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"
    })),
    message: React.createElement("path", {
      d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
    }),
    phone: React.createElement("path", {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
    }),
    send: React.createElement("path", {
      d: "m22 2-7 20-4-9-9-4Z"
    }),
    mic: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"
    }), React.createElement("path", {
      d: "M19 10v1a7 7 0 0 1-14 0v-1"
    }), React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "19",
      y2: "22"
    })),
    image: React.createElement(React.Fragment, null, React.createElement("rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      ry: "2"
    }), React.createElement("circle", {
      cx: "9",
      cy: "9",
      r: "2"
    }), React.createElement("path", {
      d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
    })),
    paperclip: React.createElement("path", {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
    }),
    search: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "8"
    }), React.createElement("path", {
      d: "m21 21-4.3-4.3"
    })),
    arrowLeft: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "m12 19-7-7 7-7"
    }), React.createElement("path", {
      d: "M19 12H5"
    })),
    moreVertical: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "12",
      cy: "5",
      r: "1.25",
      fill: "currentColor",
      stroke: "none"
    }), React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "1.25",
      fill: "currentColor",
      stroke: "none"
    }), React.createElement("circle", {
      cx: "12",
      cy: "19",
      r: "1.25",
      fill: "currentColor",
      stroke: "none"
    })),
    camera: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
    }), React.createElement("circle", {
      cx: "12",
      cy: "13",
      r: "3"
    })),
    gift: React.createElement(React.Fragment, null, React.createElement("rect", {
      x: "3",
      y: "8",
      width: "18",
      height: "4",
      rx: "1"
    }), React.createElement("path", {
      d: "M12 8v13"
    }), React.createElement("path", {
      d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"
    }), React.createElement("path", {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"
    })),
    smile: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), React.createElement("path", {
      d: "M8 14s1.5 2 4 2 4-2 4-2"
    }), React.createElement("line", {
      x1: "9",
      x2: "9.01",
      y1: "9",
      y2: "9"
    }), React.createElement("line", {
      x1: "15",
      x2: "15.01",
      y1: "9",
      y2: "9"
    })),
    moon: React.createElement("path", {
      d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
    }),
    sun: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "4"
    }), React.createElement("path", {
      d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
    })),
    menu: React.createElement(React.Fragment, null, React.createElement("line", {
      x1: "4",
      y1: "6",
      x2: "20",
      y2: "6"
    }), React.createElement("line", {
      x1: "4",
      y1: "12",
      x2: "20",
      y2: "12"
    }), React.createElement("line", {
      x1: "4",
      y1: "18",
      x2: "20",
      y2: "18"
    })),
    x: React.createElement("path", {
      d: "M18 6 6 18M6 6l12 12"
    }),
    settings: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
    }), React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    })),
    plus: React.createElement("path", {
      d: "M5 12h14M12 5v14"
    }),
    rotateCcw: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
    }), React.createElement("path", {
      d: "M3 3v5h5"
    })),
    play: React.createElement("path", {
      d: "m5 3 14 9-14 9V3z"
    }),
    pause: React.createElement("path", {
      d: "M6 19h4V5H6v14zm8-14v14h4V5h-4z"
    }),
    sparkles: React.createElement("path", {
      d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"
    }),
    chevronDown: React.createElement("path", {
      d: "m6 9 6 6 6-6"
    }),
    check: React.createElement("path", {
      d: "M20 6 9 17l-5-5"
    }),
    checkDouble: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M18 6 7 17l-5-5"
    }), React.createElement("path", {
      d: "m22 10-7.5 7.5L13 16"
    })),
    sliders: React.createElement(React.Fragment, null, React.createElement("line", {
      x1: "4",
      x2: "4",
      y1: "21",
      y2: "14"
    }), React.createElement("line", {
      x1: "4",
      x2: "4",
      y1: "10",
      y2: "3"
    }), React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "21",
      y2: "12"
    }), React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "8",
      y2: "3"
    }), React.createElement("line", {
      x1: "20",
      x2: "20",
      y1: "21",
      y2: "16"
    }), React.createElement("line", {
      x1: "20",
      x2: "20",
      y1: "12",
      y2: "3"
    }), React.createElement("line", {
      x1: "2",
      x2: "6",
      y1: "14",
      y2: "14"
    }), React.createElement("line", {
      x1: "10",
      x2: "14",
      y1: "8",
      y2: "8"
    }), React.createElement("line", {
      x1: "18",
      x2: "22",
      y1: "16",
      y2: "16"
    })),
    download: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), React.createElement("polyline", {
      points: "7 10 12 15 17 10"
    }), React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "15",
      y2: "3"
    })),
    cpu: React.createElement(React.Fragment, null, React.createElement("rect", {
      width: "16",
      height: "16",
      x: "4",
      y: "4",
      rx: "2"
    }), React.createElement("rect", {
      width: "6",
      height: "6",
      x: "9",
      y: "9",
      rx: "1"
    }), React.createElement("path", {
      d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"
    })),
    trash: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M3 6h18"
    }), React.createElement("path", {
      d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"
    }), React.createElement("path", {
      d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"
    })),
    video: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "m22 8-6 4 6 4V8Z"
    }), React.createElement("rect", {
      width: "14",
      height: "12",
      x: "2",
      y: "6",
      rx: "2",
      ry: "2"
    })),
    book: React.createElement("path", {
      d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"
    }),
    zap: React.createElement("polygon", {
      points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
    }),
    footprints: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"
    }), React.createElement("path", {
      d: "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
    })),
    grid: React.createElement(React.Fragment, null, React.createElement("rect", {
      width: "7",
      height: "7",
      x: "3",
      y: "3",
      rx: "1"
    }), React.createElement("rect", {
      width: "7",
      height: "7",
      x: "14",
      y: "3",
      rx: "1"
    }), React.createElement("rect", {
      width: "7",
      height: "7",
      x: "14",
      y: "14",
      rx: "1"
    }), React.createElement("rect", {
      width: "7",
      height: "7",
      x: "3",
      y: "14",
      rx: "1"
    })),
    videoOff: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M10.66 6H14a2 2 0 0 1 2 2v2.34l1 1L22 8v8"
    }), React.createElement("path", {
      d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2l10 10Z"
    }), React.createElement("line", {
      x1: "2",
      x2: "22",
      y1: "2",
      y2: "22"
    })),
    micOff: React.createElement(React.Fragment, null, React.createElement("line", {
      x1: "2",
      x2: "22",
      y1: "2",
      y2: "22"
    }), React.createElement("path", {
      d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"
    }), React.createElement("path", {
      d: "M5 10v2a7 7 0 0 0 12 5"
    }), React.createElement("path", {
      d: "M15 9.34V5a3 3 0 0 0-5.68-1.33"
    }), React.createElement("path", {
      d: "M9 9v3a3 3 0 0 0 5.12 2.12"
    }), React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "19",
      y2: "22"
    })),
    volume2: React.createElement(React.Fragment, null, React.createElement("polygon", {
      points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
    }), React.createElement("path", {
      d: "M15.54 8.46a5 5 0 0 1 0 7.07"
    }), React.createElement("path", {
      d: "M19.07 4.93a10 10 0 0 1 0 14.14"
    })),
    volumeX: React.createElement(React.Fragment, null, React.createElement("polygon", {
      points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
    }), React.createElement("line", {
      x1: "22",
      x2: "16",
      y1: "9",
      y2: "15"
    }), React.createElement("line", {
      x1: "16",
      x2: "22",
      y1: "9",
      y2: "15"
    })),
    phoneOff: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67"
    }), React.createElement("path", {
      d: "M2 2l20 20"
    }), React.createElement("path", {
      d: "M4.76 4.76A2 2 0 0 0 2 6.53v3a2 2 0 0 0 1.72 2 12.84 12.84 0 0 1 2.81.7 2 2 0 0 1 1.45 1.97"
    }))
  };
  var svgContent = paths[name];
  if (!svgContent) return null;
  return React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className,
    "aria-hidden": "true"
  }, svgContent);
};
var PresenceBadge = function PresenceBadge(_ref23) {
  var delhiRoutine = _ref23.delhiRoutine,
    _ref23$size = _ref23.size,
    size = _ref23$size === void 0 ? 'sm' : _ref23$size;
  var isSleeping = !!(delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleeping);
  var isSleepy = !!(delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleepy) && !isSleeping;
  if (isSleeping) {
    return React.createElement("span", {
      className: "absolute -bottom-0.5 -right-0.5 ".concat(size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5', " rounded-full bg-indigo-600 text-white border-2 border-[#F0F2F5] dark:border-[#202C33] flex items-center justify-center"),
      "aria-hidden": "true"
    }, React.createElement(Icon, {
      name: "moon",
      className: "w-2 h-2"
    }));
  }
  return React.createElement("span", {
    className: "absolute bottom-0 right-0 ".concat(size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3', " rounded-full ").concat(isSleepy ? 'bg-amber-400' : 'bg-[#00A884]', " border-2 border-[#F0F2F5] dark:border-[#202C33]"),
    "aria-hidden": "true"
  });
};
function useFocusTrap(isOpen, panelRef, onClose) {
  var openerRef = useRef(null);
  var onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(function () {
    if (!isOpen) return;
    openerRef.current = document.activeElement;
    var panel = panelRef.current;
    var getFocusable = function getFocusable() {
      if (!panel) return [];
      return Array.from(panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    };
    var timer = setTimeout(function () {
      if (panel && typeof panel.focus === 'function') {
        panel.focus();
      }
    }, 10);
    var handleKeyDown = function handleKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (typeof onCloseRef.current === 'function') onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getFocusable();
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return function () {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      if (openerRef.current && typeof openerRef.current.focus === 'function') {
        openerRef.current.focus();
      }
    };
  }, [isOpen, panelRef]);
}
var ModalDialog = function ModalDialog(_ref24) {
  var isOpen = _ref24.isOpen,
    onClose = _ref24.onClose,
    titleId = _ref24.titleId,
    _ref24$maxWidth = _ref24.maxWidth,
    maxWidth = _ref24$maxWidth === void 0 ? 'max-w-md' : _ref24$maxWidth,
    children = _ref24.children;
  var panelRef = useRef(null);
  useFocusTrap(isOpen, panelRef, onClose);
  if (!isOpen) return null;
  return React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in",
    style: {
      backgroundColor: 'var(--color-scrim)',
      backdropFilter: 'blur(6px)'
    },
    onClick: onClose
  }, React.createElement("div", {
    ref: panelRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": titleId,
    tabIndex: -1,
    className: "surface-modal w-full ".concat(maxWidth, " rounded-t-3xl sm:rounded-3xl p-5 flex flex-col modal-max-h animate-modal-in"),
    style: {
      paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))'
    },
    onClick: function onClick(e) {
      return e.stopPropagation();
    }
  }, children));
};
var DateSeparatorPill = memo(function (_ref25) {
  var label = _ref25.label;
  if (!label) return null;
  return React.createElement("div", {
    className: "flex justify-center w-full self-center my-2 px-2 select-none",
    role: "separator",
    "aria-label": label
  }, React.createElement("span", {
    className: "wa-date-pill"
  }, label));
});
var WaveformMessage = memo(function (_ref26) {
  var duration = _ref26.duration,
    _ref26$sender = _ref26.sender,
    sender = _ref26$sender === void 0 ? 'ai' : _ref26$sender;
  var _useState61 = useState(false),
    _useState62 = _slicedToArray(_useState61, 2),
    isPlaying = _useState62[0],
    setIsPlaying = _useState62[1];
  var audioCtxRef = useRef(null);
  var bars = useMemo(function () {
    return Array.from({
      length: 22
    }, function (_, i) {
      return {
        id: i,
        h: 24 + i * 37 % 66
      };
    });
  }, []);
  var seconds = useMemo(function () {
    var parts = (duration || '0:04').split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }, [duration]);
  var synthChime = function synthChime(playing) {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      var ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(playing ? 440 : 330, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(playing ? 880 : 220, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
  };
  useEffect(function () {
    return function () {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (e) {}
        audioCtxRef.current = null;
      }
    };
  }, []);
  useEffect(function () {
    if (!isPlaying) return;
    var t = setTimeout(function () {
      setIsPlaying(false);
      synthChime(false);
    }, seconds * 1000);
    return function () {
      return clearTimeout(t);
    };
  }, [isPlaying, seconds]);
  var isAI = sender === 'ai';
  return React.createElement("div", {
    className: "flex items-center gap-2.5 py-0.5 max-w-[260px]"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      var next = !isPlaying;
      setIsPlaying(next);
      synthChime(next);
    },
    "aria-label": isPlaying ? 'Pause voice note' : 'Play voice note',
    className: "touch-target rounded-full flex items-center justify-center shrink-0 btn-press bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]"
  }, React.createElement(Icon, {
    name: isPlaying ? 'pause' : 'play',
    className: "w-4 h-4 fill-current"
  })), React.createElement("div", {
    className: "flex items-end gap-[2px] h-7 flex-1 min-w-[110px]",
    "aria-hidden": "true"
  }, bars.map(function (b) {
    return React.createElement("div", {
      key: b.id,
      className: "w-[2.5px] rounded-full transition-colors ".concat(isPlaying ? 'bg-[#008069] dark:bg-[#00A884] waveform-bar-active' : isAI ? 'bg-[#54656F]/65 dark:bg-[#98A8B2]/75' : 'bg-[#42565E]/70 dark:bg-[#C5DDD6]/80'),
      style: {
        height: "".concat(b.h, "%"),
        animationDelay: "".concat(b.id * 0.04, "s"),
        transformOrigin: 'bottom'
      }
    });
  })), React.createElement("span", {
    className: "text-[11px] font-mono pr-0.5 whitespace-nowrap ".concat(isAI ? 'text-[#54656F] dark:text-[#98A8B2]' : 'text-[#42565E] dark:text-[#C5DDD6]')
  }, duration));
});
var ChatMessageBubble = memo(function (_ref27) {
  var msg = _ref27.msg,
    isConsecutive = _ref27.isConsecutive,
    companionAvatar = _ref27.companionAvatar,
    companionName = _ref27.companionName,
    userName = _ref27.userName,
    onOpenLightbox = _ref27.onOpenLightbox,
    onStartCall = _ref27.onStartCall;
  var isAI = msg.role === 'ai';
  var timeLabel = useMemo(function () {
    var d = new Date(msg.timestamp);
    try {
      return d.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (e) {
      var ist = new Date(d.getTime() + 330 * 60 * 1000);
      var h = ist.getUTCHours();
      var hh = String(h % 12 || 12).padStart(2, '0');
      var mm = String(ist.getUTCMinutes()).padStart(2, '0');
      return "".concat(hh, ":").concat(mm, " ").concat(h >= 12 ? 'pm' : 'am');
    }
  }, [msg.timestamp]);
  var metaColorClass = isAI ? 'text-[#54656F] dark:text-[#98A8B2]' : 'text-[#42565E] dark:text-[#C5DDD6]';
  var renderMeta = function renderMeta() {
    var extraClass = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return React.createElement("span", {
      className: "wa-bubble-meta inline-flex items-center gap-1 text-[11px] leading-none whitespace-nowrap select-none ".concat(metaColorClass, " ").concat(extraClass)
    }, React.createElement("span", null, timeLabel), !isAI && React.createElement(Icon, {
      name: "checkDouble",
      className: "w-[15px] h-[15px] wa-read-tick text-[#53BDEB] shrink-0"
    }));
  };
  var bubbleShapeClass = isAI ? "wa-bubble-in ".concat(isConsecutive ? 'wa-bubble-no-tail' : '') : "wa-bubble-out ".concat(isConsecutive ? 'wa-bubble-no-tail' : '');
  return React.createElement("div", {
    className: "wa-msg-row flex w-fit max-w-[85%] sm:max-w-[70%] lg:max-w-[65%] animate-fade-in ".concat(isAI ? 'self-start' : 'self-end ml-auto', " ").concat(isConsecutive ? 'mt-0.5' : 'mt-2')
  }, React.createElement("div", {
    className: "relative min-w-0 max-w-full ".concat(msg.type === 'image' ? 'p-1.5' : 'px-3 py-1.5', " text-[15px] leading-[1.42] ").concat(bubbleShapeClass)
  }, msg.type === 'text' && function () {
    var txt = msg.text || '';
    if (isAI && txt.startsWith('[Thinking:') && txt.includes('\n\n')) {
      var splitIdx = txt.indexOf('\n\n');
      var thoughtBody = txt.slice(10, splitIdx).replace(/\]\s*$/, '').trim();
      var visibleReply = txt.slice(splitIdx + 2).trim();
      return React.createElement("div", {
        className: "space-y-1.5"
      }, React.createElement("details", {
        className: "text-xs opacity-85"
      }, React.createElement("summary", {
        className: "cursor-pointer font-semibold select-none"
      }, companionName ? "".concat(companionName, "'s thought") : 'Thought'), React.createElement("p", {
        className: "mt-1 pl-2 border-l-2 border-[#008069] dark:border-[#00A884] italic break-words"
      }, thoughtBody)), React.createElement("div", {
        className: "flex flex-wrap items-end gap-x-2"
      }, React.createElement("p", {
        className: "min-w-0 flex-auto break-words whitespace-pre-wrap"
      }, visibleReply), renderMeta('ml-auto shrink-0 pt-1')));
    }
    return React.createElement("div", {
      className: "flex flex-wrap items-end gap-x-2"
    }, React.createElement("p", {
      className: "min-w-0 flex-auto break-words whitespace-pre-wrap"
    }, txt, txt === '' && React.createElement("span", {
      className: "typing-cursor",
      "aria-hidden": "true"
    })), renderMeta('ml-auto shrink-0 pt-1'));
  }(), msg.type === 'image' && React.createElement("div", {
    className: "space-y-1"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onOpenLightbox(msg.mediaUrl);
    },
    className: "block rounded-md overflow-hidden focus-visible:ring-2 focus-visible:ring-[#008069] dark:focus-visible:ring-[#00A884]",
    "aria-label": "Enlarge shared photo"
  }, React.createElement("img", {
    src: msg.mediaUrl,
    alt: "Shared photo",
    className: "w-56 sm:w-64 max-h-60 object-cover block"
  })), React.createElement("div", {
    className: "flex flex-wrap items-end gap-x-2 px-1.5 pb-0.5"
  }, msg.text ? React.createElement("p", {
    className: "min-w-0 flex-auto text-[14.5px] break-words whitespace-pre-wrap"
  }, msg.text) : React.createElement("span", {
    className: "flex-auto",
    "aria-hidden": "true"
  }), renderMeta('ml-auto shrink-0 pt-0.5'))), msg.type === 'voice' && React.createElement("div", {
    className: "space-y-1 px-0.5"
  }, React.createElement(WaveformMessage, {
    duration: msg.duration || '0:05',
    sender: msg.role
  }), React.createElement("div", {
    className: "flex flex-wrap items-end gap-x-2"
  }, msg.text ? React.createElement("p", {
    className: "min-w-0 flex-auto text-[13px] opacity-90 break-words"
  }, msg.text) : React.createElement("span", {
    className: "flex-auto",
    "aria-hidden": "true"
  }), renderMeta('ml-auto shrink-0'))), msg.type === 'call_log' && function () {
    var missed = msg.callStatus === 'missed' || msg.callStatus === 'declined';
    var callKind = msg.callKind || 'Voice';
    var title = missed ? msg.callStatus === 'missed' ? "Missed ".concat(callKind.toLowerCase(), " call") : "Declined ".concat(callKind.toLowerCase(), " call") : "".concat(msg.callDirection === 'incoming' ? 'Incoming' : 'Outgoing', " ").concat(callKind.toLowerCase(), " call");
    return React.createElement("div", {
      className: "flex items-center gap-3 py-0.5 min-w-[200px]"
    }, React.createElement("span", {
      className: "w-10 h-10 rounded-full flex items-center justify-center shrink-0 ".concat(missed ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300' : 'bg-emerald-100 text-[#008069] dark:bg-emerald-950/70 dark:text-[#00A884]')
    }, React.createElement(Icon, {
      name: missed ? 'phoneOff' : callKind === 'Video' ? 'video' : 'phone',
      className: "w-4 h-4"
    })), React.createElement("div", {
      className: "min-w-0 flex-1"
    }, React.createElement("p", {
      className: "text-[13.5px] font-semibold leading-tight ".concat(missed ? 'text-red-700 dark:text-red-300' : 'text-[#111B21] dark:text-[#E9EDEF]')
    }, title), React.createElement("p", {
      className: "text-[11px] opacity-80 mt-0.5 flex items-center gap-1.5"
    }, React.createElement("span", null, msg.text || (missed ? 'Tap to call back' : 'Connected')), React.createElement("span", {
      "aria-hidden": "true"
    }, "\xB7"), React.createElement("span", null, timeLabel))), onStartCall && React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return onStartCall(callKind);
      },
      "aria-label": "Call back",
      className: "shrink-0 min-h-[44px] px-3 rounded-xl bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[11px] font-bold btn-press"
    }, "Call back"));
  }()));
});
var QuickStarters = memo(function (_ref28) {
  var providerName = _ref28.providerName,
    onSelect = _ref28.onSelect,
    _ref28$delhiRoutine = _ref28.delhiRoutine,
    delhiRoutine = _ref28$delhiRoutine === void 0 ? null : _ref28$delhiRoutine;
  var starters = useMemo(function () {
    if (delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleeping) {
      return [{
        id: 'rt-sleep-1',
        title: 'Check in',
        text: 'Awake?'
      }, {
        id: 'rt-sleep-2',
        title: 'Good night',
        text: 'Good night!'
      }, {
        id: 'rt-sleep-3',
        title: 'Rest well',
        text: 'So jao babe'
      }, {
        id: 'rt-sleep-4',
        title: 'Wishes',
        text: 'Sweet dreams'
      }];
    }
    if (delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleepy) {
      return [{
        id: 'rt-sleepy-1',
        title: 'Bedtime',
        text: 'So jao babe'
      }, {
        id: 'rt-sleepy-2',
        title: 'Good night',
        text: 'Good night!'
      }, {
        id: 'rt-sleepy-3',
        title: 'Still up?',
        text: 'Awake?'
      }, {
        id: 'rt-sleepy-4',
        title: 'Wishes',
        text: 'Sweet dreams'
      }];
    }
    if (delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isMorning) {
      return [{
        id: 'rt-morn-1',
        title: 'Morning',
        text: 'Good morning!'
      }, {
        id: 'rt-morn-2',
        title: 'Chai time',
        text: 'Chai ready?'
      }, {
        id: 'rt-morn-3',
        title: 'Day plan',
        text: 'Aaj ka plan kya hai?'
      }, {
        id: 'rt-morn-4',
        title: 'Check in',
        text: 'Uth gaye kya?'
      }];
    }
    if ((delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.phase) === 'afternoon') {
      return [{
        id: 'rt-aft-1',
        title: 'Lunch',
        text: 'Lunch kiya kya?'
      }, {
        id: 'rt-aft-2',
        title: 'Check in',
        text: 'Kya scene hai aaj?'
      }, {
        id: 'rt-aft-3',
        title: 'Break',
        text: 'Chai break le lo na?'
      }, {
        id: 'rt-aft-4',
        title: 'Tease',
        text: 'Miss kiya kya mujhe aaj?'
      }];
    }
    if ((delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.phase) === 'evening') {
      return [{
        id: 'rt-eve-1',
        title: 'Evening chai',
        text: 'Evening chai ready?'
      }, {
        id: 'rt-eve-2',
        title: 'Your day',
        text: 'Aaj ka din kaisa gaya?'
      }, {
        id: 'rt-eve-3',
        title: 'Unwind',
        text: 'Walk pe chalein?'
      }, {
        id: 'rt-eve-4',
        title: 'Tease',
        text: 'Miss kiya kya mujhe?'
      }];
    }
    if ((delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.phase) === 'night') {
      return [{
        id: 'rt-night-1',
        title: 'Dinner',
        text: 'Dinner ho gaya?'
      }, {
        id: 'rt-night-2',
        title: 'Cozy talk',
        text: 'Aaj ka best part batao'
      }, {
        id: 'rt-night-3',
        title: 'Terrace vibe',
        text: 'Chhat pe hawa kaisi hai?'
      }, {
        id: 'rt-night-4',
        title: 'Check in',
        text: 'Neend aa rahi hai kya?'
      }];
    }
    return SUGGESTED_PROMPTS;
  }, [delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.phase, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isMorning, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleepy, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleeping]);
  return React.createElement("div", {
    className: "self-center w-full mt-3 max-w-xl mx-auto p-3.5 rounded-2xl bg-white/95 dark:bg-[#202C33]/95 border border-black/10 dark:border-white/10 shadow-sm space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2 px-0.5"
  }, React.createElement("p", {
    className: "text-[11px] font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, (delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.greeting) || 'Start Talking'), React.createElement("span", {
    className: "text-[11px] font-medium whitespace-nowrap text-[#54656F] dark:text-[#98A8B2]"
  }, providerName)), React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, starters.map(function (p) {
    return React.createElement("button", {
      key: p.id,
      type: "button",
      onClick: function onClick() {
        return onSelect(p.text);
      },
      className: "text-left px-3 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F0F2F5]/80 dark:bg-[#111B21]/75 hover:border-[#008069] dark:hover:border-[#00A884] btn-press min-h-[48px]"
    }, React.createElement("p", {
      className: "text-[11px] font-bold text-[#008069] dark:text-[#00A884] truncate"
    }, p.title), React.createElement("p", {
      className: "text-[13px] mt-0.5 truncate text-[#111B21] dark:text-[#E9EDEF]"
    }, p.text));
  })));
});
var TopAppBar = memo(function (_ref29) {
  var sidebarOpen = _ref29.sidebarOpen,
    onOpenSidebar = _ref29.onOpenSidebar,
    companionAvatar = _ref29.companionAvatar,
    companionName = _ref29.companionName,
    currentMod = _ref29.currentMod,
    currentGenderMode = _ref29.currentGenderMode,
    providerName = _ref29.providerName,
    isTyping = _ref29.isTyping,
    ferResult = _ref29.ferResult,
    moodLabel = _ref29.moodLabel,
    _ref29$delhiRoutine = _ref29.delhiRoutine,
    delhiRoutine = _ref29$delhiRoutine === void 0 ? null : _ref29$delhiRoutine,
    _ref29$companionStatu = _ref29.companionStatusOverride,
    companionStatusOverride = _ref29$companionStatu === void 0 ? '' : _ref29$companionStatu,
    onOpenFer = _ref29.onOpenFer,
    onOpenGift = _ref29.onOpenGift,
    onStartCall = _ref29.onStartCall,
    _ref29$onReceiveCall = _ref29.onReceiveCall,
    onReceiveCall = _ref29$onReceiveCall === void 0 ? null : _ref29$onReceiveCall,
    _ref29$onOpenWebRtc = _ref29.onOpenWebRtc,
    onOpenWebRtc = _ref29$onOpenWebRtc === void 0 ? null : _ref29$onOpenWebRtc,
    onOpenSettings = _ref29.onOpenSettings;
  var _useState63 = useState(false),
    _useState64 = _slicedToArray(_useState63, 2),
    menuOpen = _useState64[0],
    setMenuOpen = _useState64[1];
  var menuWrapRef = useRef(null);
  useEffect(function () {
    if (!menuOpen) return undefined;
    var onDocClick = function onDocClick(e) {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    var onKey = function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('pointerdown', onDocClick);
    window.addEventListener('keydown', onKey);
    return function () {
      window.removeEventListener('pointerdown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);
  var statusText = isTyping ? 'typing...' : companionStatusOverride ? companionStatusOverride : delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.statusLabel ? delhiRoutine.statusLabel : ferResult ? "Mood: ".concat(ferResult.emotion, " \xB7 ").concat(providerName) : "".concat(moodLabel, " \xB7 ").concat(providerName);
  var modDef = MOD_DEFINITIONS.find(function (x) {
    return x.key === currentMod;
  });
  var modeLabel = modDef ? currentGenderMode === 'boyfriend' && modDef.bfName ? modDef.bfName : modDef.name : currentMod;
  return React.createElement("header", {
    className: "wa-header border-b border-black/10 dark:border-white/10 bg-[#F0F2F5] dark:bg-[#202C33] px-1.5 sm:px-4 py-1.5 flex items-center justify-between gap-1 sm:gap-2 shrink-0 min-h-[56px] sm:min-h-[60px] z-20"
  }, React.createElement("div", {
    className: "flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenSidebar,
    className: "lg:hidden touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0",
    "aria-label": "Open chats and menu",
    "aria-expanded": sidebarOpen
  }, React.createElement(Icon, {
    name: "arrowLeft",
    className: "w-5 h-5"
  })), React.createElement("div", {
    className: "relative shrink-0"
  }, React.createElement("div", {
    className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-black/10 dark:border-white/15 bg-white dark:bg-[#111B21]"
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_icon.png',
    alt: "",
    onError: function onError(e) {
      e.currentTarget.onerror = null;
      e.currentTarget.src = 'sofia_icon.png';
    },
    className: "w-full h-full object-cover"
  })), React.createElement(PresenceBadge, {
    delhiRoutine: delhiRoutine,
    size: "sm"
  })), React.createElement("div", {
    className: "min-w-0 flex-1"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("h1", {
    className: "font-heading font-semibold text-[16px] leading-tight truncate text-[#111B21] dark:text-[#E9EDEF]"
  }, companionName), React.createElement("span", {
    className: "hidden sm:inline-flex shrink-0 whitespace-nowrap text-[11px] bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF] px-2 py-0.5 rounded-full font-medium"
  }, modeLabel)), React.createElement("p", {
    className: "text-[12px] leading-tight truncate mt-0.5 ".concat(isTyping ? 'font-semibold text-[#008069] dark:text-[#00A884]' : 'text-[#54656F] dark:text-[#98A8B2]')
  }, statusText))), React.createElement("div", {
    className: "flex items-center gap-0 sm:gap-1 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onStartCall('Video');
    },
    className: "relative touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press",
    "aria-label": "Start video call",
    title: "Start live anime video call"
  }, React.createElement(Icon, {
    name: "video",
    className: "w-5 h-5"
  }), React.createElement("span", {
    className: "absolute top-2.5 right-2 w-2 h-2 rounded-full bg-[#00A884] ring-2 ring-[#F0F2F5] dark:ring-[#202C33]",
    "aria-hidden": "true"
  })), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onStartCall('Voice');
    },
    className: "touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press",
    "aria-label": "Start voice call"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-5 h-5"
  })), React.createElement("div", {
    ref: menuWrapRef,
    className: "relative"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setMenuOpen(function (v) {
        return !v;
      });
    },
    "aria-label": "More chat actions and settings",
    "aria-haspopup": "menu",
    "aria-expanded": menuOpen,
    className: "relative touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
  }, React.createElement(Icon, {
    name: "moreVertical",
    className: "w-5 h-5"
  }), ferResult && React.createElement("span", {
    className: "absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#00A884]",
    "aria-hidden": "true"
  })), menuOpen && React.createElement("div", {
    role: "menu",
    "aria-label": "Chat options",
    className: "surface-modal absolute right-0 top-full mt-1 w-52 rounded-xl py-1.5 z-50 animate-modal-in bg-white dark:bg-[#233138] border border-black/10 dark:border-white/10 shadow-xl"
  }, React.createElement("button", {
    type: "button",
    role: "menuitem",
    onClick: function onClick() {
      setMenuOpen(false);
      onOpenGift === null || onOpenGift === void 0 ? void 0 : onOpenGift();
    },
    className: "w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
  }, React.createElement(Icon, {
    name: "gift",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Send virtual gift")), React.createElement("button", {
    type: "button",
    role: "menuitem",
    onClick: function onClick() {
      setMenuOpen(false);
      onOpenFer === null || onOpenFer === void 0 ? void 0 : onOpenFer();
    },
    className: "w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Mood scan (FER)")), onReceiveCall && React.createElement("button", {
    type: "button",
    role: "menuitem",
    onClick: function onClick() {
      setMenuOpen(false);
      onReceiveCall();
    },
    className: "w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Receive call from ", companionName)), onOpenWebRtc && React.createElement("button", {
    type: "button",
    role: "menuitem",
    onClick: function onClick() {
      setMenuOpen(false);
      onOpenWebRtc();
    },
    className: "w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
  }, React.createElement(Icon, {
    name: "video",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Real P2P Call (WebRTC)")), React.createElement("button", {
    type: "button",
    role: "menuitem",
    onClick: function onClick() {
      setMenuOpen(false);
      onOpenSettings === null || onOpenSettings === void 0 ? void 0 : onOpenSettings();
    },
    className: "w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
  }, React.createElement(Icon, {
    name: "settings",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "API & app settings"))))));
});
var SidebarPanel = memo(function (_ref30) {
  var _MOOD_STATES$moodVal;
  var sidebarOpen = _ref30.sidebarOpen,
    onCloseSidebar = _ref30.onCloseSidebar,
    mode = _ref30.mode,
    lastActiveModeLabel = _ref30.lastActiveModeLabel,
    companionAvatar = _ref30.companionAvatar,
    companionName = _ref30.companionName,
    companionBio = _ref30.companionBio,
    currentGenderMode = _ref30.currentGenderMode,
    onChangeGender = _ref30.onChangeGender,
    currentMod = _ref30.currentMod,
    onChangeMod = _ref30.onChangeMod,
    moodVal = _ref30.moodVal,
    onChangeMood = _ref30.onChangeMood,
    ferResult = _ref30.ferResult,
    intimacyInfo = _ref30.intimacyInfo,
    intimacyProgress = _ref30.intimacyProgress,
    localState = _ref30.localState,
    memories = _ref30.memories,
    onAddMemory = _ref30.onAddMemory,
    onRemoveMemory = _ref30.onRemoveMemory,
    ttsEnabled = _ref30.ttsEnabled,
    onToggleTts = _ref30.onToggleTts,
    responseStyle = _ref30.responseStyle,
    onChangeStyle = _ref30.onChangeStyle,
    theme = _ref30.theme,
    onToggleTheme = _ref30.onToggleTheme,
    onOpenEditProfile = _ref30.onOpenEditProfile,
    onOpenFer = _ref30.onOpenFer,
    _ref30$onOpenGift = _ref30.onOpenGift,
    onOpenGift = _ref30$onOpenGift === void 0 ? null : _ref30$onOpenGift,
    _ref30$onOpenWebRtc = _ref30.onOpenWebRtc,
    onOpenWebRtc = _ref30$onOpenWebRtc === void 0 ? null : _ref30$onOpenWebRtc,
    onOpenSettings = _ref30.onOpenSettings,
    onOpenTinyAi = _ref30.onOpenTinyAi,
    tinyAiStatus = _ref30.tinyAiStatus,
    onOpenTinyTts = _ref30.onOpenTinyTts,
    tinyTtsStatus = _ref30.tinyTtsStatus,
    brainStatus = _ref30.brainStatus,
    onConsolidateBrain = _ref30.onConsolidateBrain,
    onForgetBrain = _ref30.onForgetBrain,
    onReset = _ref30.onReset,
    mascotEnabled = _ref30.mascotEnabled,
    onToggleMascot = _ref30.onToggleMascot,
    mascotCharacterId = _ref30.mascotCharacterId,
    onChangeMascotCharacter = _ref30.onChangeMascotCharacter,
    mascotSize = _ref30.mascotSize,
    onChangeMascotSize = _ref30.onChangeMascotSize,
    mascotBoredomMs = _ref30.mascotBoredomMs,
    onChangeMascotBoredomMs = _ref30.onChangeMascotBoredomMs,
    customMascotImages = _ref30.customMascotImages,
    _ref30$mascotAutoSave = _ref30.mascotAutoSavedAt,
    mascotAutoSavedAt = _ref30$mascotAutoSave === void 0 ? 0 : _ref30$mascotAutoSave,
    _ref30$customModelNam = _ref30.customModelName,
    customModelName = _ref30$customModelNam === void 0 ? '' : _ref30$customModelNam,
    _ref30$videoCallOutfi = _ref30.videoCallOutfitId,
    videoCallOutfitId = _ref30$videoCallOutfi === void 0 ? 'casual' : _ref30$videoCallOutfi,
    _ref30$onChangeVideoC = _ref30.onChangeVideoCallOutfit,
    onChangeVideoCallOutfit = _ref30$onChangeVideoC === void 0 ? null : _ref30$onChangeVideoC,
    _ref30$onStartVideoCa = _ref30.onStartVideoCall,
    onStartVideoCall = _ref30$onStartVideoCa === void 0 ? null : _ref30$onStartVideoCa,
    onOpenMascotGallery = _ref30.onOpenMascotGallery,
    _ref30$delhiRoutine = _ref30.delhiRoutine,
    delhiRoutine = _ref30$delhiRoutine === void 0 ? null : _ref30$delhiRoutine,
    _ref30$isDesktopSplit = _ref30.isDesktopSplit,
    isDesktopSplit = _ref30$isDesktopSplit === void 0 ? false : _ref30$isDesktopSplit;
  var _useState65 = useState(''),
    _useState66 = _slicedToArray(_useState65, 2),
    searchQuery = _useState66[0],
    setSearchQuery = _useState66[1];
  var _useState67 = useState(''),
    _useState68 = _slicedToArray(_useState67, 2),
    memInput = _useState68[0],
    setMemInput = _useState68[1];
  var _useState69 = useState({
      vibes: true,
      bond: false,
      memories: false,
      tools: true
    }),
    _useState70 = _slicedToArray(_useState69, 2),
    openSections = _useState70[0],
    setOpenSections = _useState70[1];
  var toggleSection = function toggleSection(key) {
    return setOpenSections(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, !prev[key]));
    });
  };
  var _useState71 = useState(function () {
      return typeof window !== 'undefined' ? window.innerWidth >= 1024 : true;
    }),
    _useState72 = _slicedToArray(_useState71, 2),
    isDesktop = _useState72[0],
    setIsDesktop = _useState72[1];
  useEffect(function () {
    var onResize = function onResize() {
      return setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', onResize);
    return function () {
      return window.removeEventListener('resize', onResize);
    };
  }, []);
  var handleAdd = function handleAdd() {
    var clean = memInput.trim();
    if (!clean) return;
    onAddMemory(clean);
    setMemInput('');
  };
  var q = searchQuery.trim().toLowerCase();
  var filteredMods = useMemo(function () {
    if (!q) return MOD_DEFINITIONS;
    return MOD_DEFINITIONS.filter(function (m) {
      var displayName = currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name;
      return displayName.toLowerCase().includes(q) || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
    });
  }, [q, currentGenderMode]);
  var showPrimaryRow = !q || (companionName || '').toLowerCase().includes(q) || ((delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.shortStatus) || '').toLowerCase().includes(q) || 'chat'.includes(q);
  var toolMatches = function toolMatches(keywords) {
    return !q || keywords.some(function (kw) {
      return kw.includes(q);
    });
  };
  var statusSubline = (delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.shortStatus) || (lastActiveModeLabel && lastActiveModeLabel !== 'Ready' ? lastActiveModeLabel : mode === 'backend' ? 'Local Server' : mode === 'tiny_local' ? 'On-Device Tiny AI' : mode === 'direct' ? 'Direct Cloud' : 'Offline Rules');
  var activeMascot = ANIME_MASCOT_CHARACTERS.find(function (c) {
    return c.id === mascotCharacterId;
  }) || ANIME_MASCOT_CHARACTERS[0];
  var previewSrc = customMascotImages && customMascotImages[activeMascot.id] || activeMascot.thumbUrl || activeMascot.fallbackPortrait || '';
  return React.createElement("aside", {
    "aria-label": "Chats and companion panel",
    "aria-hidden": !sidebarOpen && !isDesktop && !isDesktopSplit,
    className: "wa-sidebar fixed lg:static inset-y-0 left-0 w-[88vw] max-w-[340px] ".concat(isDesktopSplit ? 'lg:w-[356px] xl:w-[380px]' : 'lg:w-[348px] xl:w-[376px]', " lg:shrink-0 z-40 transform ").concat(sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none lg:pointer-events-auto', " lg:translate-x-0 transition-transform duration-200 ease-out bg-white dark:bg-[#111B21] border-r border-black/10 dark:border-white/10 flex flex-col h-full"),
    style: {
      paddingBottom: 'env(safe-area-inset-bottom, 0px)'
    }
  }, React.createElement("div", {
    className: "wa-header px-2.5 sm:px-3 py-1.5 min-h-[56px] sm:min-h-[60px] bg-[#F0F2F5] dark:bg-[#202C33] border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-1 sm:gap-2 shrink-0"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("div", {
    className: "w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shrink-0 bg-white dark:bg-[#111B21]"
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_icon.png',
    alt: "".concat(companionName, " app icon"),
    onError: function onError(e) {
      e.currentTarget.onerror = null;
      e.currentTarget.src = 'sofia_icon.png';
    },
    className: "w-full h-full object-cover"
  })), React.createElement("span", {
    className: "font-heading font-bold text-[18px] tracking-tight truncate text-[#111B21] dark:text-[#E9EDEF]"
  }, "Chats")), React.createElement("div", {
    className: "flex items-center gap-0.5 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleTheme,
    className: "touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press",
    "aria-label": theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
    title: theme === 'light' ? 'Dark mode' : 'Light mode'
  }, React.createElement(Icon, {
    name: theme === 'light' ? 'moon' : 'sun',
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onToggleMascot,
    "aria-pressed": mascotEnabled,
    className: "touch-target flex items-center justify-center rounded-full btn-press ".concat(mascotEnabled ? 'text-[#008069] dark:text-[#00A884] bg-[#D9FDD3]/80 dark:bg-[#005C4B]/70' : 'text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10'),
    "aria-label": mascotEnabled ? 'Hide floating mascot' : 'Show floating mascot',
    title: "Toggle floating companion"
  }, React.createElement(Icon, {
    name: "sparkles",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onOpenSettings,
    className: "touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press",
    "aria-label": "Open settings"
  }, React.createElement(Icon, {
    name: "settings",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onCloseSidebar,
    className: "lg:hidden touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press",
    "aria-label": "Close menu"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  })))), React.createElement("div", {
    className: "px-3 py-2 border-b border-black/5 dark:border-white/5 bg-white dark:bg-[#111B21] shrink-0"
  }, React.createElement("div", {
    className: "flex items-center gap-2.5 bg-[#F0F2F5] dark:bg-[#202C33] rounded-lg px-3 min-h-[40px]"
  }, React.createElement(Icon, {
    name: "search",
    className: "w-4 h-4 text-[#54656F] dark:text-[#98A8B2] shrink-0"
  }), React.createElement("input", {
    type: "search",
    value: searchQuery,
    onChange: function onChange(e) {
      return setSearchQuery(e.target.value);
    },
    placeholder: "Search vibes & tools",
    "aria-label": "Search vibes & tools",
    className: "flex-1 min-w-0 bg-transparent border-0 outline-none text-base sm:text-[13.5px] py-1.5 text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }), searchQuery && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setSearchQuery('');
    },
    "aria-label": "Clear search",
    className: "w-7 h-7 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#98A8B2] hover:bg-black/10 dark:hover:bg-white/10"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-4 h-4"
  })))), React.createElement("div", {
    className: "flex-1 overflow-y-auto overscroll-contain"
  }, showPrimaryRow && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      if (!isDesktop) onCloseSidebar === null || onCloseSidebar === void 0 ? void 0 : onCloseSidebar();
    },
    className: "w-full px-3.5 py-2.5 flex items-center gap-3 text-left bg-[#F0F2F5] dark:bg-[#2A3942] border-b border-black/5 dark:border-white/5 hover:bg-[#E9EDEF] dark:hover:bg-[#31414B] transition-colors min-h-[68px]"
  }, React.createElement("div", {
    className: "relative shrink-0"
  }, React.createElement("div", {
    className: "w-12 h-12 rounded-full overflow-hidden border border-black/10 dark:border-white/15 bg-white dark:bg-[#111B21]"
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_icon.png',
    alt: "",
    onError: function onError(e) {
      e.currentTarget.onerror = null;
      e.currentTarget.src = 'sofia_icon.png';
    },
    className: "w-full h-full object-cover"
  })), React.createElement(PresenceBadge, {
    delhiRoutine: delhiRoutine,
    size: "md"
  })), React.createElement("div", {
    className: "flex-1 min-w-0"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "font-semibold text-[15.5px] truncate text-[#111B21] dark:text-[#E9EDEF]"
  }, companionName), React.createElement("span", {
    className: "text-[11px] font-medium shrink-0 text-[#008069] dark:text-[#00A884]"
  }, (delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.timeStr) || 'IST')), React.createElement("div", {
    className: "flex items-center justify-between gap-2 mt-0.5"
  }, React.createElement("span", {
    className: "text-[13px] truncate text-[#3B4A54] dark:text-[#D1D7DB]"
  }, statusSubline), React.createElement("span", {
    className: "shrink-0 inline-flex items-center justify-center px-2 h-5 rounded-full text-[11px] font-bold bg-[#008069] text-white dark:bg-[#00A884] dark:text-[#111B21]"
  }, "Lv.", localState.level)))), filteredMods.length > 0 && React.createElement("div", {
    className: "pt-2"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return toggleSection('vibes');
    },
    "aria-expanded": !!q || openSections.vibes,
    className: "w-full px-4 py-1.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
  }, React.createElement("span", {
    className: "text-[11px] font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Vibes & Personas"), React.createElement("span", {
    className: "flex items-center gap-1.5 text-[11px] text-[#54656F] dark:text-[#98A8B2]"
  }, React.createElement("span", null, filteredMods.length, " modes"), React.createElement(Icon, {
    name: "chevronDown",
    className: "w-3.5 h-3.5 transition-transform ".concat(!!q || openSections.vibes ? 'rotate-180' : '')
  }))), (!!q || openSections.vibes) && React.createElement("div", {
    role: "group",
    "aria-label": "Personality modes"
  }, filteredMods.map(function (m) {
    var isActive = currentMod === m.key;
    var label = currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name;
    return React.createElement("button", {
      key: m.key,
      type: "button",
      onClick: function onClick() {
        return onChangeMod(m.key);
      },
      "aria-pressed": isActive,
      className: "w-full px-3.5 py-2.5 flex items-center gap-3 text-left border-b border-black/5 dark:border-white/5 transition-colors min-h-[60px] ".concat(isActive ? 'bg-[#F0F2F5] dark:bg-[#2A3942]' : 'hover:bg-[#F5F6F6] dark:hover:bg-[#202C33]/80')
    }, React.createElement("div", {
      className: "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ".concat(isActive ? 'bg-[#008069] border-[#008069] text-white dark:bg-[#00A884] dark:border-[#00A884] dark:text-[#111B21]' : 'bg-[#E9EDEF] border-black/5 text-[#3B4A54] dark:bg-[#202C33] dark:border-white/10 dark:text-[#D1D7DB]')
    }, React.createElement(Icon, {
      name: m.icon,
      className: "w-4 h-4"
    })), React.createElement("div", {
      className: "flex-1 min-w-0"
    }, React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, React.createElement("span", {
      className: "font-semibold text-[14.5px] truncate text-[#111B21] dark:text-[#E9EDEF]"
    }, label), isActive && React.createElement("span", {
      className: "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9FDD3] text-[#111B21] dark:bg-[#005C4B] dark:text-[#E9EDEF] shrink-0"
    }, "Active")), React.createElement("p", {
      className: "text-[12.5px] truncate text-[#54656F] dark:text-[#98A8B2] mt-0.5"
    }, m.desc)));
  }))), React.createElement("div", {
    className: "p-3 space-y-2.5"
  }, toolMatches(['bond', 'affection', 'profile', 'bio', 'mood', 'girlfriend', 'boyfriend', 'level', 'streak']) && React.createElement("div", {
    className: "surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return toggleSection('bond');
    },
    "aria-expanded": !!q || openSections.bond,
    className: "w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Bond & Mood"), React.createElement("span", {
    className: "flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]"
  }, React.createElement("span", null, "Lv.", localState.level, " \xB7 ", ((_MOOD_STATES$moodVal = MOOD_STATES[moodVal]) === null || _MOOD_STATES$moodVal === void 0 ? void 0 : _MOOD_STATES$moodVal.label) || 'Cozy'), React.createElement(Icon, {
    name: "chevronDown",
    className: "w-4 h-4 transition-transform ".concat(!!q || openSections.bond ? 'rotate-180' : '')
  }))), (!!q || openSections.bond) && React.createElement("div", {
    className: "px-3.5 pb-3.5 pt-1 space-y-3 border-t border-black/5 dark:border-white/5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2 text-xs"
  }, React.createElement("span", {
    className: "font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Lv.", localState.level, " \xB7 ", intimacyInfo.name), React.createElement("span", {
    className: "font-medium text-[#54656F] dark:text-[#98A8B2]"
  }, localState.affection, " pts \xB7 ", localState.streak, "d streak")), React.createElement("div", {
    className: "w-full h-2 bg-[#E9EDEF] dark:bg-[#111B21] rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-300",
    style: {
      width: "".concat(Math.max(4, intimacyProgress), "%")
    }
  })), companionBio && React.createElement("p", {
    className: "text-xs leading-relaxed text-[#3B4A54] dark:text-[#D1D7DB]"
  }, companionBio), React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenEditProfile,
    className: "flex-1 min-h-[44px] text-xs font-semibold rounded-xl border border-black/15 dark:border-white/15 text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, "Edit Profile"), React.createElement("button", {
    type: "button",
    onClick: onOpenFer,
    className: "flex-1 min-h-[44px] text-xs font-semibold rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21] flex items-center justify-center gap-1.5 btn-press"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Mood Scan"))), React.createElement("div", {
    className: "grid grid-cols-2 gap-1 bg-[#F0F2F5] dark:bg-[#111B21] p-1 rounded-xl"
  }, [{
    id: 'girlfriend',
    label: 'Girlfriend'
  }, {
    id: 'boyfriend',
    label: 'Boyfriend'
  }].map(function (g) {
    return React.createElement("button", {
      key: g.id,
      type: "button",
      onClick: function onClick() {
        return onChangeGender(g.id);
      },
      "aria-pressed": currentGenderMode === g.id,
      className: "min-h-[44px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ".concat(currentGenderMode === g.id ? 'bg-white dark:bg-[#2A3942] text-[#008069] dark:text-[#00A884] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]')
    }, React.createElement(Icon, {
      name: g.id === 'girlfriend' ? 'heart' : 'user',
      className: "w-3.5 h-3.5"
    }), React.createElement("span", null, g.label));
  })), React.createElement("div", {
    className: "space-y-1.5"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block"
  }, currentGenderMode === 'girlfriend' ? 'Her Current Mood' : 'His Current Mood'), React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, MOOD_STATES.map(function (m, idx) {
    return React.createElement("button", {
      key: m.label,
      type: "button",
      onClick: function onClick() {
        return onChangeMood(idx);
      },
      "aria-pressed": moodVal === idx,
      className: "min-h-[44px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-2 btn-press ".concat(moodVal === idx ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/70 dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]' : 'border-black/10 dark:border-white/10 text-[#3B4A54] dark:text-[#D1D7DB]')
    }, React.createElement(Icon, {
      name: m.icon,
      className: "w-4 h-4 shrink-0"
    }), React.createElement("span", {
      className: "truncate"
    }, m.label));
  }))))), toolMatches(['memory', 'memories', 'remember', 'brain', 'learn', 'milestones']) && React.createElement("div", {
    className: "surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return toggleSection('memories');
    },
    "aria-expanded": !!q || openSections.memories,
    className: "w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Memories & Brain"), React.createElement("span", {
    className: "flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]"
  }, React.createElement("span", null, memories.length, " notes"), React.createElement(Icon, {
    name: "chevronDown",
    className: "w-4 h-4 transition-transform ".concat(!!q || openSections.memories ? 'rotate-180' : '')
  }))), (!!q || openSections.memories) && React.createElement("div", {
    className: "px-3.5 pb-3.5 pt-2 space-y-3 border-t border-black/5 dark:border-white/5"
  }, React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("input", {
    type: "text",
    value: memInput,
    onChange: function onChange(e) {
      return setMemInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') handleAdd();
    },
    placeholder: "Add detail (e.g. Loves momos)",
    "aria-label": "New memory note",
    className: "flex-1 min-w-0 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-[#F0F2F5] dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }), React.createElement("button", {
    type: "button",
    onClick: handleAdd,
    className: "touch-target px-3.5 rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-semibold btn-press shrink-0"
  }, "Add")), memories.length > 0 && React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, memories.map(function (tag) {
    return React.createElement("span", {
      key: tag,
      className: "inline-flex items-center gap-1 text-xs bg-[#F0F2F5] dark:bg-[#111B21] border border-black/10 dark:border-white/10 text-[#111B21] dark:text-[#E9EDEF] pl-2.5 pr-1 py-0.5 rounded-full max-w-full"
    }, React.createElement("span", {
      className: "truncate"
    }, tag), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return onRemoveMemory(tag);
      },
      "aria-label": "Remove ".concat(tag),
      className: "w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#98A8B2] hover:bg-black/10 dark:hover:bg-white/10"
    }, React.createElement(Icon, {
      name: "x",
      className: "w-3.5 h-3.5"
    })));
  })), localState.achievements.length > 0 && React.createElement("div", {
    className: "flex flex-wrap gap-1.5 pt-1"
  }, localState.achievements.map(function (k) {
    var meta = ACHIEVEMENT_META[k] || {
      title: k,
      icon: 'star'
    };
    return React.createElement("span", {
      key: k,
      className: "inline-flex items-center gap-1 text-[11px] bg-[#D9FDD3]/80 dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF] px-2.5 py-1 rounded-lg font-medium whitespace-nowrap"
    }, React.createElement(Icon, {
      name: meta.icon,
      className: "w-3 h-3"
    }), React.createElement("span", null, meta.title));
  })), brainStatus && React.createElement("div", {
    className: "pt-2 border-t border-black/10 dark:border-white/10 space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Adaptive Brain"), React.createElement("span", {
    className: "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]"
  }, brainStatus.neural_params > 0 ? "".concat(brainStatus.neural_params, "p") : 'Idle Learner')), React.createElement("p", {
    className: "text-[11px] text-[#54656F] dark:text-[#98A8B2]"
  }, "Queued: ", brainStatus.pending_episodes || 0, " \xB7 Learned: ", brainStatus.consolidated_count || 0, " turns"), React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: onConsolidateBrain,
    className: "flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-semibold btn-press"
  }, "Learn Now"), React.createElement("button", {
    type: "button",
    onClick: onForgetBrain,
    className: "px-3.5 min-h-[44px] rounded-xl border border-black/15 dark:border-white/15 text-xs font-semibold text-[#3B4A54] dark:text-[#D1D7DB] btn-press"
  }, "Reset"))))), toolMatches(['tools', 'tts', 'voice', 'tiny', 'ai', 'gift', 'fer', 'mascot', 'chibi', 'gallery', 'theme', 'dark', 'light', 'reset', 'settings', 'tone', 'dress', 'video']) && React.createElement("div", {
    className: "surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return toggleSection('tools');
    },
    "aria-expanded": !!q || openSections.tools,
    className: "w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Companion & Tools"), React.createElement("span", {
    className: "flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]"
  }, React.createElement("span", null, activeMascot.name.split(' ')[0]), React.createElement(Icon, {
    name: "chevronDown",
    className: "w-4 h-4 transition-transform ".concat(!!q || openSections.tools ? 'rotate-180' : '')
  }))), (!!q || openSections.tools) && React.createElement("div", {
    className: "px-3.5 pb-3.5 pt-2 space-y-2.5 border-t border-black/5 dark:border-white/5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-3 py-1"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Speak Replies (TTS)"), React.createElement("div", {
    className: "text-[11px] text-[#54656F] dark:text-[#98A8B2]"
  }, "Read texts aloud")), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": ttsEnabled,
    "aria-label": "Speak replies aloud",
    onClick: onToggleTts,
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(ttsEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-400 dark:bg-[#3B4A54]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(ttsEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-3 py-1"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Texting Tone"), React.createElement("div", {
    className: "flex gap-1 bg-[#F0F2F5] dark:bg-[#111B21] p-1 rounded-xl"
  }, ['cozy', 'teasing'].map(function (s) {
    return React.createElement("button", {
      key: s,
      type: "button",
      onClick: function onClick() {
        return onChangeStyle(s);
      },
      "aria-pressed": responseStyle === s,
      className: "min-h-[40px] px-3 rounded-lg text-xs font-semibold capitalize btn-press ".concat(responseStyle === s ? 'bg-white dark:bg-[#2A3942] text-[#008069] dark:text-[#00A884] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]')
    }, s);
  }))), onOpenGift && React.createElement("button", {
    type: "button",
    onClick: onOpenGift,
    className: "w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, React.createElement(Icon, {
    name: "gift",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Send Virtual Gift")), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyAi,
    className: "w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21] px-3 text-xs font-semibold flex items-center gap-2.5 btn-press"
  }, React.createElement(Icon, {
    name: "cpu",
    className: "w-4 h-4 shrink-0"
  }), React.createElement("span", {
    className: "truncate"
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Tiny AI: ".concat(tinyAiStatus.name) : 'Tiny AI (On-Device)')), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyTts,
    className: "w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, React.createElement(Icon, {
    name: "volume2",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884] shrink-0"
  }), React.createElement("span", {
    className: "truncate"
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Voice: ".concat(tinyTtsStatus.name) : 'Offline Voice (Tiny TTS)')), onOpenWebRtc && React.createElement("button", {
    type: "button",
    onClick: onOpenWebRtc,
    className: "w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, React.createElement(Icon, {
    name: "video",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884] shrink-0"
  }), React.createElement("span", {
    className: "truncate"
  }, "Real P2P Call (WebRTC)")), React.createElement("div", {
    className: "rounded-xl bg-[#F0F2F5] dark:bg-[#111B21] border border-black/10 dark:border-white/10 p-3 space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-[#202C33] border border-black/5 dark:border-white/10"
  }, React.createElement("div", {
    className: "w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shrink-0",
    style: {
      background: "linear-gradient(155deg, ".concat(activeMascot.hairDark, ", ").concat(activeMascot.outfitMain, ")")
    }
  }, previewSrc ? React.createElement("img", {
    src: previewSrc,
    alt: "",
    className: "w-full h-full object-contain"
  }) : React.createElement("span", {
    className: "text-xs font-extrabold text-white"
  }, activeMascot.name.split(' ').map(function (w) {
    return w[0];
  }).slice(0, 2).join(''))), React.createElement("div", {
    className: "min-w-0 flex-1"
  }, React.createElement("div", {
    className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate"
  }, activeMascot.name), React.createElement("div", {
    className: "text-[11px] truncate text-[#54656F] dark:text-[#98A8B2]"
  }, activeMascot.anime)), React.createElement("button", {
    type: "button",
    onClick: onOpenMascotGallery,
    className: "min-h-[40px] px-3 rounded-lg bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-bold shrink-0 btn-press"
  }, "Gallery (", ANIME_MASCOT_CHARACTERS.length, ")")), onChangeVideoCallOutfit && React.createElement("div", {
    className: "space-y-1.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-[11px] font-bold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Video Call Dress"), onStartVideoCall && React.createElement("button", {
    type: "button",
    onClick: onStartVideoCall,
    className: "px-2.5 py-1 rounded-full bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[10px] font-bold btn-press"
  }, "Video Call")), React.createElement("select", {
    "aria-label": "Video call dress",
    value: videoCallOutfitId,
    onChange: function onChange(e) {
      return onChangeVideoCallOutfit(e.target.value);
    },
    className: "w-full min-h-[40px] text-base sm:text-xs px-3 py-1.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
  }, VIDEOCALL_OUTFITS.filter(function (o) {
    var cfg = typeof VIDEOCALL_DEFAULT_MANIFEST !== 'undefined' ? VIDEOCALL_DEFAULT_MANIFEST[mascotCharacterId] : null;
    return !cfg || !cfg.outfits || cfg.outfits.includes(o.id);
  }).map(function (o) {
    return React.createElement("option", {
      key: o.id,
      value: o.id
    }, o.label);
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2 pt-1 border-t border-black/10 dark:border-white/10"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block"
  }, "Floating Companion"), React.createElement("span", {
    className: "text-[11px] text-[#54656F] dark:text-[#98A8B2] block truncate"
  }, mascotAutoSavedAt > 0 ? "Auto-saved".concat(customModelName ? " \xB7 ".concat(customModelName) : ' · Position & pose') : '3D Nendoroid · Auto-saves')), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": mascotEnabled,
    "aria-label": "Enable floating companion",
    onClick: onToggleMascot,
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(mascotEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-400 dark:bg-[#3B4A54]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(mascotEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), mascotEnabled && React.createElement("div", {
    className: "space-y-2.5 pt-1"
  }, React.createElement("select", {
    "aria-label": "Mascot character",
    value: mascotCharacterId,
    onChange: function onChange(e) {
      return onChangeMascotCharacter(e.target.value);
    },
    className: "w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
  }, ANIME_MASCOT_CHARACTERS.map(function (char) {
    return React.createElement("option", {
      key: char.id,
      value: char.id
    }, char.name, " (", char.anime, ")");
  })), React.createElement("div", {
    className: "grid grid-cols-3 gap-1.5"
  }, MASCOT_SIZES.map(function (s) {
    return React.createElement("button", {
      key: s.id,
      type: "button",
      onClick: function onClick() {
        return onChangeMascotSize === null || onChangeMascotSize === void 0 ? void 0 : onChangeMascotSize(s.px);
      },
      className: "min-h-[40px] rounded-lg text-xs font-semibold border transition-colors ".concat(mascotSize === s.px ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#111B21] border-transparent' : 'bg-white dark:bg-[#202C33] border-black/10 dark:border-white/10 text-[#3B4A54] dark:text-[#D1D7DB]')
    }, s.label.split(' ')[0]);
  })), React.createElement("select", {
    "aria-label": "Sleep when bored timer",
    value: mascotBoredomMs,
    onChange: function onChange(e) {
      return onChangeMascotBoredomMs === null || onChangeMascotBoredomMs === void 0 ? void 0 : onChangeMascotBoredomMs(Number(e.target.value));
    },
    className: "w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
  }, MASCOT_BOREDOM_OPTIONS.map(function (opt) {
    return React.createElement("option", {
      key: opt.ms,
      value: opt.ms
    }, opt.label);
  })))), React.createElement("div", {
    className: "grid grid-cols-2 gap-2 pt-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleTheme,
    className: "min-h-[44px] px-3 rounded-xl border border-black/10 dark:border-white/15 flex items-center justify-center gap-2 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, React.createElement(Icon, {
    name: theme === 'light' ? 'moon' : 'sun',
    className: "w-4 h-4"
  }), React.createElement("span", null, theme === 'light' ? 'Dark' : 'Light')), React.createElement("button", {
    type: "button",
    onClick: onReset,
    className: "min-h-[44px] px-3 rounded-xl border border-rose-500/30 text-rose-700 dark:text-rose-300 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 btn-press"
  }, React.createElement(Icon, {
    name: "rotateCcw",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Reset Chat"))))))));
});
var ChatComposer = memo(function (_ref31) {
  var companionName = _ref31.companionName,
    companionAvatar = _ref31.companionAvatar,
    inputValue = _ref31.inputValue,
    onChangeInput = _ref31.onChangeInput,
    onSend = _ref31.onSend,
    isListening = _ref31.isListening,
    listeningPartial = _ref31.listeningPartial,
    onToggleVoice = _ref31.onToggleVoice,
    showEmojiPicker = _ref31.showEmojiPicker,
    onToggleEmojiPicker = _ref31.onToggleEmojiPicker,
    onInsertEmoji = _ref31.onInsertEmoji,
    onErrorToast = _ref31.onErrorToast,
    textareaRef = _ref31.textareaRef;
  var _useState73 = useState(null),
    _useState74 = _slicedToArray(_useState73, 2),
    pendingImage = _useState74[0],
    setPendingImage = _useState74[1];
  var canSend = !!(inputValue.trim() || pendingImage);
  useEffect(function () {
    var el = textareaRef && textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = "".concat(Math.min(128, Math.max(38, el.scrollHeight)), "px");
  }, [inputValue, textareaRef]);
  var restoreComposerFocus = function restoreComposerFocus() {
    var field = textareaRef && textareaRef.current;
    if (!field) return;
    var restore = function restore() {
      if (!textareaRef.current) return;
      try {
        textareaRef.current.focus({
          preventScroll: true
        });
      } catch (e) {
        textareaRef.current.focus();
      }
      var end = textareaRef.current.value.length;
      try {
        textareaRef.current.setSelectionRange(end, end);
      } catch (e) {}
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        return requestAnimationFrame(restore);
      });
      setTimeout(restore, 70);
    } else {
      setTimeout(restore, 70);
    }
  };
  var submitComposer = function submitComposer() {
    if (pendingImage) {
      var img = pendingImage;
      setPendingImage(null);
      onSend(inputValue.trim(), 'image', img);
      restoreComposerFocus();
      return;
    }
    if (!inputValue.trim()) return;
    onSend();
    restoreComposerFocus();
  };
  return React.createElement("footer", {
    className: "wa-composer bg-[#F0F2F5] dark:bg-[#202C33] border-t border-black/10 dark:border-white/10 px-2 sm:px-3 py-2 shrink-0 z-20",
    style: {
      paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))'
    }
  }, pendingImage && React.createElement("div", {
    className: "max-w-4xl mx-auto mb-2 px-2.5 py-2 rounded-2xl bg-white dark:bg-[#2A3942] border border-black/10 dark:border-white/10 flex items-center justify-between gap-2.5 shadow-sm"
  }, React.createElement("div", {
    className: "flex items-center gap-2.5 min-w-0"
  }, React.createElement("img", {
    src: pendingImage,
    alt: "Attached photo preview",
    className: "w-11 h-11 rounded-xl object-cover shrink-0 border border-black/10 dark:border-white/10"
  }), React.createElement("span", {
    className: "text-xs text-[#3B4A54] dark:text-[#E9EDEF] truncate"
  }, inputValue.trim() ? 'Will read photo & answer your question' : 'Ask about this photo, or send to react')), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setPendingImage(null);
    },
    "aria-label": "Remove attached photo",
    className: "touch-target rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/10 dark:hover:bg-white/10 shrink-0 btn-press"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-4 h-4"
  }))), isListening && React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "max-w-4xl mx-auto mb-2 px-3 py-1.5 rounded-xl bg-rose-500/15 dark:bg-rose-500/20 border border-rose-500/40 flex items-center justify-between gap-2 text-xs"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse shrink-0",
    "aria-hidden": "true"
  }), React.createElement("span", {
    className: "truncate font-medium text-rose-800 dark:text-rose-200"
  }, listeningPartial ? "Hearing: \"".concat(listeningPartial, "\"") : 'Listening... speak naturally')), React.createElement("button", {
    type: "button",
    onClick: onToggleVoice,
    className: "text-xs font-bold text-rose-800 dark:text-rose-200 underline shrink-0 min-h-[32px] px-1"
  }, "Stop")), React.createElement("div", {
    className: "flex items-end gap-2 max-w-4xl mx-auto"
  }, React.createElement("div", {
    className: "flex-1 min-w-0 relative flex items-end gap-0.5 bg-white dark:bg-[#2A3942] rounded-[24px] px-1 py-0.5 min-h-[48px] shadow-sm border border-black/5 dark:border-white/5"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleEmojiPicker,
    "aria-expanded": showEmojiPicker,
    className: "touch-target flex items-center justify-center rounded-full text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0",
    "aria-label": "Insert emoji"
  }, React.createElement(Icon, {
    name: "smile",
    className: "w-[22px] h-[22px]"
  })), showEmojiPicker && React.createElement("div", {
    role: "menu",
    "aria-label": "Emoji picker",
    className: "surface-modal absolute bottom-full left-0 mb-2 p-2.5 w-64 max-w-[calc(100vw-24px)] rounded-2xl grid grid-cols-6 gap-1 z-50 animate-modal-in bg-white dark:bg-[#233138] border border-black/10 dark:border-white/10 shadow-xl"
  }, EMOJI_LIST.map(function (em) {
    return React.createElement("button", {
      key: em,
      type: "button",
      onClick: function onClick() {
        return onInsertEmoji(em);
      },
      className: "min-h-[40px] rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-lg btn-press",
      "aria-label": "Emoji ".concat(em)
    }, em);
  })), React.createElement("textarea", {
    ref: textareaRef,
    autoComplete: "off",
    enterKeyHint: "send",
    rows: "1",
    placeholder: pendingImage ? 'Add a caption or ask...' : "Message ".concat(companionName),
    "aria-label": "Message ".concat(companionName),
    value: inputValue,
    onChange: function onChange(e) {
      return onChangeInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      if (e.isComposing || e.keyCode === 229 || e.repeat) return;
      submitComposer();
    },
    className: "flex-1 min-w-0 bg-transparent border-0 outline-none text-base sm:text-[15px] leading-snug resize-none max-h-32 py-2.5 px-1 text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }), React.createElement("label", {
    className: "touch-target flex items-center justify-center rounded-full text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press cursor-pointer shrink-0",
    "aria-label": "Attach photo"
  }, React.createElement(Icon, {
    name: "paperclip",
    className: "w-[21px] h-[21px]"
  }), React.createElement("input", {
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: function () {
      var _ref32 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee16(e) {
        var file, compressed;
        return _regeneratorRuntime().wrap(function _callee16$(_context16) {
          while (1) switch (_context16.prev = _context16.next) {
            case 0:
              file = e.target.files && e.target.files[0];
              e.target.value = '';
              if (file) {
                _context16.next = 4;
                break;
              }
              return _context16.abrupt("return");
            case 4:
              _context16.prev = 4;
              _context16.next = 7;
              return compressImageFile(file, 720);
            case 7:
              compressed = _context16.sent;
              if (compressed) {
                setPendingImage(compressed);
                if (textareaRef && textareaRef.current) textareaRef.current.focus();
              }
              _context16.next = 14;
              break;
            case 11:
              _context16.prev = 11;
              _context16.t0 = _context16["catch"](4);
              if (onErrorToast) onErrorToast(_context16.t0 && _context16.t0.message || 'Could not load photo.');
            case 14:
            case "end":
              return _context16.stop();
          }
        }, _callee16, null, [[4, 11]]);
      }));
      return function (_x8) {
        return _ref32.apply(this, arguments);
      };
    }()
  }))), canSend ? React.createElement("button", {
    type: "button",
    onPointerDown: function onPointerDown(e) {
      if (e.pointerType === 'mouse') e.preventDefault();
    },
    onMouseDown: function onMouseDown(e) {
      return e.preventDefault();
    },
    onClick: submitComposer,
    "aria-label": "Send message",
    className: "w-12 h-12 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center shrink-0 shadow-sm btn-press bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]"
  }, React.createElement(Icon, {
    name: "send",
    className: "w-5 h-5"
  })) : React.createElement("button", {
    type: "button",
    onClick: onToggleVoice,
    "aria-pressed": isListening,
    "aria-label": isListening ? 'Stop voice listening' : 'Speak a message',
    className: "w-12 h-12 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center shrink-0 shadow-sm btn-press ".concat(isListening ? 'bg-rose-600 text-white animate-pulse' : 'bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]')
  }, React.createElement(Icon, {
    name: "mic",
    className: "w-5 h-5"
  }))));
});
var Mascot3DStage = memo(function (_ref33) {
  var modelUrl = _ref33.modelUrl,
    action = _ref33.action,
    facing = _ref33.facing,
    width = _ref33.width,
    height = _ref33.height,
    laserColor = _ref33.laserColor,
    _ref33$isSleeping = _ref33.isSleeping,
    isSleeping = _ref33$isSleeping === void 0 ? false : _ref33$isSleeping,
    _ref33$reducedMotion = _ref33.reducedMotion,
    reducedMotion = _ref33$reducedMotion === void 0 ? false : _ref33$reducedMotion,
    _onError = _ref33.onError,
    onReady = _ref33.onReady;
  var hostRef = useRef(null);
  var ctrlRef = useRef(null);
  var _useState75 = useState(false),
    _useState76 = _slicedToArray(_useState75, 2),
    loaded = _useState76[0],
    setLoaded = _useState76[1];
  useEffect(function () {
    setLoaded(false);
    if (!hostRef.current || !window.Mascot3DEngine) {
      _onError === null || _onError === void 0 ? void 0 : _onError();
      return undefined;
    }
    var ctrl = window.Mascot3DEngine.mount(hostRef.current, {
      modelUrl: modelUrl,
      fullBody: true,
      targetFps: 30,
      action: action,
      size: width,
      height: height,
      laserColor: laserColor,
      isSleeping: isSleeping,
      reducedMotion: reducedMotion,
      onLoad: function onLoad() {
        var _ctrl$setSleeping, _ctrl$setReducedMotio;
        setLoaded(true);
        ctrl.setSize(width, height);
        (_ctrl$setSleeping = ctrl.setSleeping) === null || _ctrl$setSleeping === void 0 ? void 0 : _ctrl$setSleeping.call(ctrl, isSleeping);
        (_ctrl$setReducedMotio = ctrl.setReducedMotion) === null || _ctrl$setReducedMotio === void 0 ? void 0 : _ctrl$setReducedMotio.call(ctrl, reducedMotion);
        onReady === null || onReady === void 0 ? void 0 : onReady(ctrl);
      },
      onError: function onError() {
        return _onError === null || _onError === void 0 ? void 0 : _onError();
      }
    });
    ctrlRef.current = ctrl;
    onReady === null || onReady === void 0 ? void 0 : onReady(ctrl);
    return function () {
      onReady === null || onReady === void 0 ? void 0 : onReady(null);
      ctrl.dispose();
      ctrlRef.current = null;
    };
  }, [modelUrl, laserColor]);
  useEffect(function () {
    var _ctrlRef$current, _ctrlRef$current$setA;
    (_ctrlRef$current = ctrlRef.current) === null || _ctrlRef$current === void 0 ? void 0 : (_ctrlRef$current$setA = _ctrlRef$current.setAction) === null || _ctrlRef$current$setA === void 0 ? void 0 : _ctrlRef$current$setA.call(_ctrlRef$current, action);
  }, [action]);
  useEffect(function () {
    var _ctrlRef$current2, _ctrlRef$current2$set;
    (_ctrlRef$current2 = ctrlRef.current) === null || _ctrlRef$current2 === void 0 ? void 0 : (_ctrlRef$current2$set = _ctrlRef$current2.setFacing) === null || _ctrlRef$current2$set === void 0 ? void 0 : _ctrlRef$current2$set.call(_ctrlRef$current2, facing);
  }, [facing]);
  useEffect(function () {
    var _ctrlRef$current3, _ctrlRef$current3$set;
    (_ctrlRef$current3 = ctrlRef.current) === null || _ctrlRef$current3 === void 0 ? void 0 : (_ctrlRef$current3$set = _ctrlRef$current3.setSize) === null || _ctrlRef$current3$set === void 0 ? void 0 : _ctrlRef$current3$set.call(_ctrlRef$current3, width, height);
  }, [width, height]);
  useEffect(function () {
    var _ctrlRef$current4, _ctrlRef$current4$set;
    (_ctrlRef$current4 = ctrlRef.current) === null || _ctrlRef$current4 === void 0 ? void 0 : (_ctrlRef$current4$set = _ctrlRef$current4.setSleeping) === null || _ctrlRef$current4$set === void 0 ? void 0 : _ctrlRef$current4$set.call(_ctrlRef$current4, isSleeping);
  }, [isSleeping]);
  useEffect(function () {
    var _ctrlRef$current5, _ctrlRef$current5$set;
    (_ctrlRef$current5 = ctrlRef.current) === null || _ctrlRef$current5 === void 0 ? void 0 : (_ctrlRef$current5$set = _ctrlRef$current5.setReducedMotion) === null || _ctrlRef$current5$set === void 0 ? void 0 : _ctrlRef$current5$set.call(_ctrlRef$current5, reducedMotion);
  }, [reducedMotion]);
  return React.createElement("div", {
    className: "relative w-full h-full"
  }, React.createElement("div", {
    ref: hostRef,
    className: "w-full h-full"
  }), !loaded && React.createElement("div", {
    className: "pointer-events-none absolute inset-0 flex items-center justify-center"
  }, React.createElement("div", {
    className: "w-7 h-7 rounded-full border-2 border-[#00A884]/40 border-t-[#00A884] animate-spin"
  })));
});
var MASCOT_BOUND_SIDE = 12;
var MASCOT_BOUND_TOP = 68;
var MASCOT_BOUND_BOTTOM = 84;
function clampMascotCoords(x, y, stageW, stageH) {
  var vw = typeof window !== 'undefined' ? window.innerWidth : 400;
  var vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  var maxX = Math.max(MASCOT_BOUND_SIDE, vw - stageW - MASCOT_BOUND_SIDE);
  var maxY = Math.max(MASCOT_BOUND_TOP, vh - stageH - MASCOT_BOUND_BOTTOM);
  return {
    x: Math.min(Math.max(MASCOT_BOUND_SIDE, x), maxX),
    y: Math.min(Math.max(MASCOT_BOUND_TOP, y), maxY)
  };
}
var ChibiMascot = memo(function (_ref34) {
  var _ref34$enabled = _ref34.enabled,
    enabled = _ref34$enabled === void 0 ? true : _ref34$enabled,
    _ref34$characterId = _ref34.characterId,
    characterId = _ref34$characterId === void 0 ? 'sofia' : _ref34$characterId,
    _ref34$size = _ref34.size,
    size = _ref34$size === void 0 ? 96 : _ref34$size,
    _ref34$boredomMs = _ref34.boredomMs,
    boredomMs = _ref34$boredomMs === void 0 ? 25000 : _ref34$boredomMs,
    _ref34$mascotEvent = _ref34.mascotEvent,
    mascotEvent = _ref34$mascotEvent === void 0 ? null : _ref34$mascotEvent,
    _ref34$customImageUrl = _ref34.customImageUrl,
    customImageUrl = _ref34$customImageUrl === void 0 ? '' : _ref34$customImageUrl,
    _ref34$customModelUrl = _ref34.customModelUrl,
    customModelUrl = _ref34$customModelUrl === void 0 ? '' : _ref34$customModelUrl,
    _ref34$savedPos = _ref34.savedPos,
    savedPos = _ref34$savedPos === void 0 ? null : _ref34$savedPos,
    _ref34$initialAction = _ref34.initialAction,
    initialAction = _ref34$initialAction === void 0 ? 'smile' : _ref34$initialAction,
    _ref34$delhiRoutine = _ref34.delhiRoutine,
    delhiRoutine = _ref34$delhiRoutine === void 0 ? null : _ref34$delhiRoutine,
    _ref34$onWakeCompanio = _ref34.onWakeCompanion,
    onWakeCompanion = _ref34$onWakeCompanio === void 0 ? null : _ref34$onWakeCompanio,
    _ref34$onAutoSavePos = _ref34.onAutoSavePos,
    onAutoSavePos = _ref34$onAutoSavePos === void 0 ? null : _ref34$onAutoSavePos,
    _ref34$onAutoSaveActi = _ref34.onAutoSaveAction,
    onAutoSaveAction = _ref34$onAutoSaveActi === void 0 ? null : _ref34$onAutoSaveActi,
    onClick = _ref34.onClick,
    onOpenGallery = _ref34.onOpenGallery;
  var character = useMemo(function () {
    return ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === characterId;
    }) || ANIME_MASCOT_CHARACTERS[0];
  }, [characterId]);
  var activeModelUrl = customModelUrl || (!customImageUrl ? character.modelUrl : '');
  var _useState77 = useState(false),
    _useState78 = _slicedToArray(_useState77, 2),
    modelBroken = _useState78[0],
    setModelBroken = _useState78[1];
  var is3DModel = !!activeModelUrl && !modelBroken;
  var stageW = size;
  var stageH = is3DModel ? Math.round(size * 1.48) : size;
  var safeInitialAction = MASCOT_ACTIONS.some(function (a) {
    return a.id === initialAction;
  }) ? initialAction : 'smile';
  var safeInitialFacing = savedPos && (savedPos.facing === -1 || savedPos.facing === 1) ? savedPos.facing : 1;
  var _useState79 = useState(safeInitialAction),
    _useState80 = _slicedToArray(_useState79, 2),
    currentAction = _useState80[0],
    setCurrentAction = _useState80[1];
  var _useState81 = useState(safeInitialFacing),
    _useState82 = _slicedToArray(_useState81, 2),
    facing = _useState82[0],
    setFacing = _useState82[1];
  var _useState83 = useState(false),
    _useState84 = _slicedToArray(_useState83, 2),
    hovered = _useState84[0],
    setHovered = _useState84[1];
  var _useState85 = useState(false),
    _useState86 = _slicedToArray(_useState85, 2),
    isDragging = _useState86[0],
    setIsDragging = _useState86[1];
  var _useState87 = useState(false),
    _useState88 = _slicedToArray(_useState87, 2),
    showDock = _useState88[0],
    setShowDock = _useState88[1];
  var _useState89 = useState(''),
    _useState90 = _slicedToArray(_useState89, 2),
    quote = _useState90[0],
    setQuote = _useState90[1];
  var _useState91 = useState([]),
    _useState92 = _slicedToArray(_useState91, 2),
    sparkles = _useState92[0],
    setSparkles = _useState92[1];
  var _useState93 = useState(false),
    _useState94 = _slicedToArray(_useState93, 2),
    spriteBroken = _useState94[0],
    setSpriteBroken = _useState94[1];
  var _useState95 = useState({
      vertical: 'top',
      horizontal: 'right'
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    dockAlign = _useState96[0],
    setDockAlign = _useState96[1];
  var _useState97 = useState(function () {
      return typeof document !== 'undefined' ? document.hidden : false;
    }),
    _useState98 = _slicedToArray(_useState97, 2),
    docHidden = _useState98[0],
    setDocHidden = _useState98[1];
  var _useState99 = useState(function () {
      if (typeof window === 'undefined' || !window.matchMedia) return false;
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }),
    _useState100 = _slicedToArray(_useState99, 2),
    reducedMotion = _useState100[0],
    setReducedMotion = _useState100[1];
  useEffect(function () {
    if (typeof document === 'undefined') return undefined;
    var onVis = function onVis() {
      return setDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVis);
    return function () {
      return document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  useEffect(function () {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    var onChange = function onChange(ev) {
      return setReducedMotion(ev.matches);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);else if (mq.addListener) mq.addListener(onChange);
    return function () {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);else if (mq.removeListener) mq.removeListener(onChange);
    };
  }, []);
  var stageRef = useRef(null);
  var bodyRef = useRef(null);
  var shadowRef = useRef(null);
  var laserWrapRef = useRef(null);
  var launcherRef = useRef(null);
  var modelCtrlRef = useRef(null);
  var is3DModelRef = useRef(is3DModel);
  useEffect(function () {
    is3DModelRef.current = is3DModel;
  }, [is3DModel]);
  var posRef = useRef(function () {
    var vw = typeof window !== 'undefined' ? window.innerWidth : 400;
    var vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    var hasSaved = savedPos && Number.isFinite(Number(savedPos.x)) && Number.isFinite(Number(savedPos.y));
    var rawX = hasSaved ? Number(savedPos.x) : vw - stageW - 24;
    var rawY = hasSaved ? Number(savedPos.y) : vh - stageH - 92;
    var clamped = clampMascotCoords(rawX, rawY, stageW, stageH);
    return {
      x: clamped.x,
      y: clamped.y,
      vx: safeInitialFacing === -1 ? -54 : 54,
      jumpY: 0,
      jumpVy: 0
    };
  }());
  var facingRef = useRef(safeInitialFacing);
  var actionRef = useRef(safeInitialAction);
  var lastPosSaveRef = useRef(0);
  var manualLockUntilRef = useRef(0);
  var wokeUntilRef = useRef(0);
  var lastRoutineKeyRef = useRef('');
  var lastTapRef = useRef(0);
  var lastActivityRef = useRef(Date.now());
  var dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false
  });
  var dragRafRef = useRef(0);
  var quoteTimerRef = useRef(null);
  var sparkleTimerRef = useRef(null);
  var dockIdleTimerRef = useRef(null);
  var persistPos = useCallback(function () {
    var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    if (!onAutoSavePos) return;
    var now = Date.now();
    if (!force && now - lastPosSaveRef.current < 2500) return;
    lastPosSaveRef.current = now;
    onAutoSavePos({
      x: Math.round(posRef.current.x),
      y: Math.round(posRef.current.y),
      facing: facingRef.current
    });
  }, [onAutoSavePos]);
  var syncDomTransforms = useCallback(function () {
    var p = posRef.current;
    var f = facingRef.current;
    if (stageRef.current) {
      stageRef.current.style.transform = "translate3d(".concat(Math.round(p.x), "px, ").concat(Math.round(p.y), "px, 0)");
    }
    if (bodyRef.current) {
      bodyRef.current.style.transform = is3DModelRef.current ? "translate3d(0, ".concat(Math.round(p.jumpY), "px, 0)") : "perspective(700px) translate3d(0, ".concat(Math.round(p.jumpY), "px, 0) scaleX(").concat(f, ") rotateY(").concat(f === 1 ? -4 : 4, "deg)");
    }
    if (shadowRef.current) {
      var s = Math.max(0.52, 1 + p.jumpY / 130);
      shadowRef.current.style.transform = "translateX(-50%) scale(".concat(s.toFixed(3), ")");
    }
    if (laserWrapRef.current) {
      var muzzleX = f === 1 ? stageW * 0.84 : stageW * 0.16;
      var muzzleY = stageH * (is3DModelRef.current ? 0.36 : 0.60);
      if (is3DModelRef.current && modelCtrlRef.current && modelCtrlRef.current.getMuzzleNormalized) {
        var m = modelCtrlRef.current.getMuzzleNormalized();
        if (m) {
          muzzleX = m.x * stageW;
          muzzleY = m.y * stageH;
        }
      }
      var len = f === 1 ? Math.max(120, Math.min(360, window.innerWidth - p.x - muzzleX)) : Math.max(120, Math.min(360, p.x + muzzleX));
      laserWrapRef.current.style.top = "".concat(Math.round(muzzleY), "px");
      laserWrapRef.current.style.width = "".concat(Math.round(len), "px");
      laserWrapRef.current.style.left = f === 1 ? "".concat(Math.round(muzzleX), "px") : "".concat(Math.round(muzzleX - len), "px");
    }
  }, [stageW, stageH]);
  var scheduleDragTransform = useCallback(function () {
    if (dragRafRef.current) return;
    dragRafRef.current = requestAnimationFrame(function () {
      dragRafRef.current = 0;
      syncDomTransforms();
    });
  }, [syncDomTransforms]);
  useEffect(function () {
    return function () {
      if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
      if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
      if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
      if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
    };
  }, []);
  useEffect(function () {
    if (!enabled || !is3DModel || docHidden || reducedMotion) return undefined;
    var onMove = function onMove(e) {
      if (!modelCtrlRef.current || !modelCtrlRef.current.setGaze) return;
      var cx = posRef.current.x + stageW * 0.5;
      var cy = posRef.current.y + stageH * 0.25;
      var gx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      var gy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      modelCtrlRef.current.setGaze(gx, gy);
    };
    window.addEventListener('pointermove', onMove, {
      passive: true
    });
    return function () {
      return window.removeEventListener('pointermove', onMove);
    };
  }, [enabled, is3DModel, docHidden, reducedMotion, stageW, stageH]);
  useEffect(function () {
    setSpriteBroken(false);
    setModelBroken(false);
  }, [character.id]);
  useEffect(function () {
    actionRef.current = currentAction;
    syncDomTransforms();
  }, [currentAction, syncDomTransforms]);
  useEffect(function () {
    var clampToViewport = function clampToViewport() {
      var clamped = clampMascotCoords(posRef.current.x, posRef.current.y, stageW, stageH);
      posRef.current.x = clamped.x;
      posRef.current.y = clamped.y;
      syncDomTransforms();
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    window.addEventListener('orientationchange', clampToViewport);
    return function () {
      window.removeEventListener('resize', clampToViewport);
      window.removeEventListener('orientationchange', clampToViewport);
    };
  }, [stageW, stageH, syncDomTransforms]);
  var showBubble = useCallback(function (text) {
    var durationMs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2600;
    if (!text) return;
    setQuote(text);
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
    quoteTimerRef.current = setTimeout(function () {
      return setQuote('');
    }, durationMs);
  }, []);
  var triggerSparkles = useCallback(function () {
    var count = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 6;
    if (reducedMotion) return;
    var burst = Array.from({
      length: count
    }, function (_, i) {
      return {
        id: Date.now() + i + Math.random(),
        angle: Math.round(i / count * 360),
        delay: i * 32
      };
    });
    setSparkles(burst);
    if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
    sparkleTimerRef.current = setTimeout(function () {
      return setSparkles([]);
    }, 860);
  }, [reducedMotion]);
  var wakeAndReact = useCallback(function () {
    var action = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'smile';
    var customQuote = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var notifyWake = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var wasSleeping = actionRef.current === 'sleep';
    lastActivityRef.current = Date.now();
    manualLockUntilRef.current = Date.now() + 6000;
    if (wasSleeping || notifyWake) {
      wokeUntilRef.current = Date.now() + 60000;
    }
    setCurrentAction(action);
    triggerSparkles(6);
    var pool = character.quotes || ['Hehe~'];
    var msg = customQuote || (action === 'cute_work' ? character.choreLabel : pool[Math.floor(Math.random() * pool.length)]);
    showBubble(msg);
    if ((wasSleeping || notifyWake) && typeof onWakeCompanion === 'function') {
      onWakeCompanion();
    }
  }, [character, triggerSparkles, showBubble, onWakeCompanion]);
  useEffect(function () {
    if (!enabled || !delhiRoutine || dragRef.current.active) return;
    var routinePhase = delhiRoutine.phase || '';
    var isSleepTime = !!(delhiRoutine.isSleeping || delhiRoutine.isSleepy);
    var prevKey = lastRoutineKeyRef.current;
    if (isSleepTime) {
      if (Date.now() > wokeUntilRef.current && actionRef.current !== 'sleep') {
        setCurrentAction('sleep');
        if (prevKey !== "sleep:".concat(routinePhase)) {
          showBubble(delhiRoutine.isSleeping ? 'So gayi hoon... Zzz' : 'Neend aa rahi hai... Zzz', 2800);
        }
      }
      lastRoutineKeyRef.current = "sleep:".concat(routinePhase);
      return;
    }
    if (delhiRoutine.isMorning && prevKey !== "morning:".concat(routinePhase)) {
      if (actionRef.current === 'sleep' || prevKey.startsWith('sleep:')) {
        setCurrentAction('smile');
      }
      showBubble(delhiRoutine.greeting || 'Good morning!', 2800);
      lastRoutineKeyRef.current = "morning:".concat(routinePhase);
      return;
    }
    if (routinePhase && prevKey !== "phase:".concat(routinePhase)) {
      lastRoutineKeyRef.current = "phase:".concat(routinePhase);
    }
  }, [enabled, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.phase, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleeping, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleepy, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isMorning, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.greeting, showBubble]);
  useEffect(function () {
    if (!enabled || !mascotEvent) return;
    wakeAndReact(mascotEvent.type || 'smile', mascotEvent.text || '', false);
  }, [enabled, mascotEvent, wakeAndReact]);
  var resetDockIdleTimer = useCallback(function () {
    if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
    dockIdleTimerRef.current = setTimeout(function () {
      setShowDock(false);
    }, 5000);
  }, []);
  useEffect(function () {
    if (!showDock) {
      if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
      return undefined;
    }
    var vw = typeof window !== 'undefined' ? window.innerWidth : 400;
    var vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    setDockAlign({
      vertical: posRef.current.y > vh * 0.45 ? 'top' : 'bottom',
      horizontal: posRef.current.x + stageW * 0.5 > vw * 0.5 ? 'right' : 'left'
    });
    resetDockIdleTimer();
    var onKey = function onKey(e) {
      if (e.key === 'Escape') {
        var _launcherRef$current, _launcherRef$current$;
        setShowDock(false);
        (_launcherRef$current = launcherRef.current) === null || _launcherRef$current === void 0 ? void 0 : (_launcherRef$current$ = _launcherRef$current.focus) === null || _launcherRef$current$ === void 0 ? void 0 : _launcherRef$current$.call(_launcherRef$current);
      }
    };
    window.addEventListener('keydown', onKey);
    return function () {
      window.removeEventListener('keydown', onKey);
      if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
    };
  }, [showDock, stageW, resetDockIdleTimer]);
  useEffect(function () {
    if (!enabled) return undefined;
    var markActive = function markActive() {
      lastActivityRef.current = Date.now();
      var inDelhiSleep = !!(delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleeping || delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleepy);
      if (actionRef.current === 'sleep' && !inDelhiSleep) {
        setCurrentAction('smile');
      }
    };
    window.addEventListener('pointerdown', markActive, {
      passive: true
    });
    window.addEventListener('keydown', markActive, {
      passive: true
    });
    window.addEventListener('touchstart', markActive, {
      passive: true
    });
    return function () {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
      window.removeEventListener('touchstart', markActive);
    };
  }, [enabled, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleeping, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleepy]);
  useEffect(function () {
    if (!enabled || docHidden || reducedMotion) return undefined;
    var interval = setInterval(function () {
      if (dragRef.current.active || document.hidden) return;
      var now = Date.now();
      var idleFor = now - lastActivityRef.current;
      if ((delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleeping || delhiRoutine !== null && delhiRoutine !== void 0 && delhiRoutine.isSleepy) && now > wokeUntilRef.current) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
        }
        return;
      }
      if (idleFor >= boredomMs) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
          showBubble('*yawn* So sleepy... Zzz', 2400);
        }
        return;
      }
      if (now < manualLockUntilRef.current) return;
      var autonomousPool = ['smile', 'walk', 'read_book', 'cute_work', 'flying_kiss'];
      var choices = autonomousPool.filter(function (id) {
        return id !== actionRef.current;
      });
      var next = choices[Math.floor(Math.random() * choices.length)] || 'smile';
      setCurrentAction(next);
      if (next === 'laser_toy') showBubble('Pew pew~!');else if (next === 'cute_work' && character.choreLabel) showBubble(character.choreLabel);
    }, 8200);
    return function () {
      return clearInterval(interval);
    };
  }, [enabled, docHidden, reducedMotion, boredomMs, character, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleeping, delhiRoutine === null || delhiRoutine === void 0 ? void 0 : delhiRoutine.isSleepy, showBubble]);
  useEffect(function () {
    if (!enabled || docHidden || reducedMotion) return undefined;
    var rafId = 0;
    var lastTs = performance.now();
    var step = function step(ts) {
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!dragRef.current.active) {
        var act = actionRef.current;
        var dirty = false;
        if (act === 'walk') {
          var minX = MASCOT_BOUND_SIDE;
          var maxX = Math.max(minX + 10, window.innerWidth - stageW - MASCOT_BOUND_SIDE);
          posRef.current.x += posRef.current.vx * dt;
          var nextFacing = facingRef.current;
          if (posRef.current.x <= minX) {
            posRef.current.x = minX;
            posRef.current.vx = Math.abs(posRef.current.vx);
            nextFacing = 1;
          } else if (posRef.current.x >= maxX) {
            posRef.current.x = maxX;
            posRef.current.vx = -Math.abs(posRef.current.vx);
            nextFacing = -1;
          } else {
            nextFacing = posRef.current.vx >= 0 ? 1 : -1;
          }
          if (nextFacing !== facingRef.current) {
            facingRef.current = nextFacing;
            setFacing(nextFacing);
            persistPos(true);
          } else {
            persistPos(false);
          }
          dirty = true;
        }
        if (act === 'jump' || posRef.current.jumpY < 0) {
          if (act === 'jump' && posRef.current.jumpY === 0 && posRef.current.jumpVy === 0) {
            posRef.current.jumpVy = -260;
          }
          posRef.current.jumpVy += 740 * dt;
          posRef.current.jumpY += posRef.current.jumpVy * dt;
          if (posRef.current.jumpY >= 0) {
            posRef.current.jumpY = 0;
            posRef.current.jumpVy = act === 'jump' ? -260 : 0;
          }
          dirty = true;
        }
        if (dirty) {
          syncDomTransforms();
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return function () {
      return cancelAnimationFrame(rafId);
    };
  }, [enabled, docHidden, reducedMotion, stageW, syncDomTransforms, persistPos]);
  var handlePointerDown = useCallback(function (e) {
    if (e.target && e.target.closest && e.target.closest('button')) return;
    lastActivityRef.current = Date.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y,
      moved: false
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
  }, []);
  var handlePointerMove = useCallback(function (e) {
    if (!dragRef.current.active) return;
    var dx = e.clientX - dragRef.current.startX;
    var dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    var clamped = clampMascotCoords(dragRef.current.origX + dx, dragRef.current.origY + dy, stageW, stageH);
    posRef.current.x = clamped.x;
    posRef.current.y = clamped.y;
    posRef.current.jumpY = 0;
    posRef.current.jumpVy = 0;
    scheduleDragTransform();
  }, [stageW, stageH, scheduleDragTransform]);
  var handlePointerUp = useCallback(function (e) {
    if (!dragRef.current.active) return;
    var wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);
    if (dragRafRef.current) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = 0;
    }
    syncDomTransforms();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {}
    if (wasMoved) {
      persistPos(true);
    } else {
      var now = Date.now();
      var isDoubleTap = now - lastTapRef.current < 340;
      lastTapRef.current = now;
      if (actionRef.current === 'sleep') {
        wakeAndReact('smile', isDoubleTap ? 'Good morning! Uth gayi~' : 'Hmm... uth gayi tumhare liye!', true);
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction('smile');
      } else {
        var nextAct = isDoubleTap ? 'flying_kiss' : actionRef.current === 'smile' ? 'flying_kiss' : 'smile';
        wakeAndReact(nextAct, '', false);
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction(nextAct);
      }
      if (onClick) onClick(e);
    }
  }, [syncDomTransforms, wakeAndReact, onAutoSaveAction, persistPos, onClick]);
  if (!enabled) return null;
  var isSleepingNow = currentAction === 'sleep';
  var activeMeta = MASCOT_ACTIONS.find(function (a) {
    return a.id === currentAction;
  }) || MASCOT_ACTIONS[1];
  var useSpriteSheet = !customImageUrl && !!character.spriteSheet && !spriteBroken;
  var fallbackSrc = customImageUrl || character.fallbackPortrait || '';
  var initialLaserLen = facing === 1 ? Math.max(120, Math.min(360, (typeof window !== 'undefined' ? window.innerWidth : 480) - posRef.current.x - stageW)) : Math.max(120, Math.min(360, posRef.current.x));
  var dockActions = MASCOT_ACTIONS.filter(function (a) {
    return a.id !== 'sleep';
  }).slice(0, 6);
  return React.createElement("div", {
    ref: stageRef,
    className: "chibi-widget-stage",
    style: {
      left: 0,
      top: 0,
      width: "".concat(stageW, "px"),
      height: "".concat(stageH, "px"),
      transform: "translate3d(".concat(Math.round(posRef.current.x), "px, ").concat(Math.round(posRef.current.y), "px, 0)"),
      cursor: isDragging ? 'grabbing' : 'grab'
    },
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onMouseEnter: function onMouseEnter() {
      return setHovered(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setHovered(false);
    },
    "aria-label": "".concat(character.name, " floating chibi companion")
  }, quote && React.createElement("div", {
    className: "chibi-quote-bubble pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-md border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#202C33]/95 text-[#111B21] dark:text-[#E9EDEF]",
    style: {
      zIndex: 20
    }
  }, quote), React.createElement("button", {
    ref: launcherRef,
    type: "button",
    onClick: function onClick(e) {
      e.stopPropagation();
      setShowDock(function (v) {
        return !v;
      });
    },
    "aria-label": showDock ? 'Hide mascot actions' : 'Toggle mascot actions',
    "aria-expanded": showDock,
    title: "Companion actions & characters",
    className: "absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-md border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#202C33]/95 text-[#008069] dark:text-[#00A884] transition-opacity btn-press ".concat(hovered || showDock ? 'opacity-100' : 'opacity-80'),
    style: {
      zIndex: 25
    }
  }, React.createElement(Icon, {
    name: isSleepingNow ? 'moon' : 'sparkles',
    className: "w-4 h-4"
  })), showDock && React.createElement("div", {
    role: "toolbar",
    "aria-label": "Mascot quick actions",
    onPointerDown: function onPointerDown(e) {
      e.stopPropagation();
      resetDockIdleTimer();
    },
    onFocus: resetDockIdleTimer,
    onKeyDown: resetDockIdleTimer,
    className: "mascot-dock absolute ".concat(dockAlign.vertical === 'top' ? 'bottom-full mb-2' : 'top-full mt-2', " ").concat(dockAlign.horizontal === 'right' ? 'right-0' : 'left-0', " w-64 p-2.5 shadow-xl bg-white/95 dark:bg-[#202C33]/95 border border-black/15 dark:border-white/15 space-y-2"),
    style: {
      zIndex: 35,
      borderRadius: '18px'
    }
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2 pb-1.5 border-b border-black/10 dark:border-white/10"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate"
  }, character.name), React.createElement("div", {
    className: "text-[11px] text-[#54656F] dark:text-[#98A8B2]"
  }, "Auto-saved")), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      var _launcherRef$current2, _launcherRef$current3;
      setShowDock(false);
      (_launcherRef$current2 = launcherRef.current) === null || _launcherRef$current2 === void 0 ? void 0 : (_launcherRef$current3 = _launcherRef$current2.focus) === null || _launcherRef$current3 === void 0 ? void 0 : _launcherRef$current3.call(_launcherRef$current2);
    },
    "aria-label": "Close mascot actions",
    className: "touch-target rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-4 h-4"
  }))), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      resetDockIdleTimer();
      if (isSleepingNow) {
        wakeAndReact('smile', 'Uth gayi! Kya scene hai?', true);
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction('smile');
      } else {
        wokeUntilRef.current = 0;
        lastActivityRef.current = Date.now() - boredomMs - 1000;
        setCurrentAction('sleep');
        showBubble('So rahi hoon... Zzz');
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction('sleep');
      }
    },
    className: "min-h-[44px] px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ".concat(isSleepingNow ? 'bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21]' : 'bg-[#F0F2F5] dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942]')
  }, React.createElement(Icon, {
    name: isSleepingNow ? 'sun' : 'moon',
    className: "w-4 h-4"
  }), React.createElement("span", null, isSleepingNow ? 'Wake Up' : 'Sleep')), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setShowDock(false);
      onOpenGallery === null || onOpenGallery === void 0 ? void 0 : onOpenGallery();
    },
    className: "min-h-[44px] px-2.5 rounded-xl bg-[#F0F2F5] dark:bg-[#111B21] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942] text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center justify-center gap-1.5 btn-press"
  }, React.createElement(Icon, {
    name: "grid",
    className: "w-4 h-4 text-[#008069] dark:text-[#00A884]"
  }), React.createElement("span", null, "Gallery"))), React.createElement("div", {
    className: "grid grid-cols-3 gap-1.5"
  }, dockActions.map(function (act) {
    return React.createElement("button", {
      key: act.id,
      type: "button",
      "aria-pressed": currentAction === act.id,
      onClick: function onClick() {
        resetDockIdleTimer();
        wakeAndReact(act.id, '', false);
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction(act.id);
      },
      className: "min-h-[44px] px-1.5 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-0.5 btn-press ".concat(currentAction === act.id ? 'bg-[#008069] text-white dark:bg-[#00A884] dark:text-[#111B21]' : 'bg-[#F0F2F5] dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942]')
    }, React.createElement(Icon, {
      name: act.icon,
      className: "w-3.5 h-3.5"
    }), React.createElement("span", {
      className: "truncate max-w-full"
    }, act.label.split(' ')[0]));
  }))), React.createElement("div", {
    ref: shadowRef,
    className: "pointer-events-none absolute left-1/2 -bottom-1.5 rounded-full",
    style: {
      width: "".concat(Math.round(stageW * 0.58), "px"),
      height: "".concat(Math.round(stageW * 0.13), "px"),
      background: 'rgba(15, 23, 42, 0.28)',
      filter: 'blur(4px)',
      transform: 'translateX(-50%) scale(1)'
    }
  }), currentAction === 'laser_toy' && !isDragging && !reducedMotion && React.createElement("div", {
    ref: laserWrapRef,
    className: "pointer-events-none absolute",
    style: {
      top: "".concat(Math.round(stageH * (is3DModel ? 0.36 : 0.60)), "px"),
      left: facing === 1 ? "".concat(Math.round(stageW * 0.84), "px") : "".concat(Math.round(stageW * 0.16 - initialLaserLen), "px"),
      width: "".concat(Math.round(initialLaserLen), "px"),
      height: '18px',
      transform: 'translateY(-50%)',
      zIndex: 15
    }
  }, React.createElement("div", {
    className: "chibi-laser-beam w-full h-1.5 mt-1.5 rounded-full",
    style: {
      background: "linear-gradient(90deg, #FFFFFF, ".concat(character.laserColor || '#00A884', ")"),
      boxShadow: "0 0 10px 3px ".concat(character.laserColor || '#00A884', ", 0 0 22px 6px ").concat(character.laserColor || '#00A884', "66")
    }
  }), React.createElement("div", {
    className: "absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full animate-ping",
    style: {
      left: facing === 1 ? 'calc(100% - 6px)' : '-4px',
      background: character.laserColor || '#00A884'
    }
  })), isSleepingNow && !isDragging && React.createElement("div", {
    className: "pointer-events-none absolute -top-2 right-1",
    style: {
      zIndex: 16
    },
    "aria-hidden": "true"
  }, ['Z', 'z', 'z'].map(function (ch, idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute font-black text-indigo-600 dark:text-indigo-300 ".concat(reducedMotion ? '' : 'mascot-zzz'),
      style: {
        fontSize: "".concat(15 - idx * 2, "px"),
        right: "".concat(idx * 6, "px"),
        top: reducedMotion ? "".concat(-idx * 10, "px") : undefined,
        animationDelay: reducedMotion ? undefined : "".concat(idx * 0.65, "s")
      }
    }, ch);
  })), currentAction === 'flying_kiss' && !isDragging && !reducedMotion && React.createElement("div", {
    className: "pointer-events-none absolute top-4 left-1/2",
    style: {
      zIndex: 16
    },
    "aria-hidden": "true"
  }, [0, 1, 2].map(function (idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute text-rose-500",
      style: {
        fontSize: "".concat(14 + idx * 2, "px"),
        transform: facing === -1 ? 'scaleX(-1)' : undefined,
        animation: 'chibi-heart-fly 1.5s ease-out infinite',
        animationDelay: "".concat(idx * 0.38, "s")
      }
    }, "\uD83D\uDC96");
  })), (currentAction === 'read_book' || currentAction === 'cute_work') && !isDragging && !reducedMotion && React.createElement("div", {
    className: "pointer-events-none absolute -top-1 left-2 right-2 h-8",
    style: {
      zIndex: 16
    },
    "aria-hidden": "true"
  }, [0, 1, 2].map(function (idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute text-xs",
      style: {
        left: "".concat(18 + idx * 28, "%"),
        animation: 'chibi-mote-rise 1.8s ease-out infinite',
        animationDelay: "".concat(idx * 0.45, "s")
      }
    }, currentAction === 'read_book' ? '✨' : '🌸');
  })), React.createElement("div", {
    ref: bodyRef,
    className: "w-full h-full",
    style: {
      transform: is3DModel ? "translate3d(0, ".concat(Math.round(posRef.current.jumpY), "px, 0)") : "perspective(700px) translate3d(0, ".concat(Math.round(posRef.current.jumpY), "px, 0) scaleX(").concat(facing, ") rotateY(").concat(facing === 1 ? -4 : 4, "deg)"),
      transformOrigin: 'center bottom'
    }
  }, React.createElement("div", {
    className: "w-full h-full ".concat(isDragging ? 'chibi-anim-dragged' : isSleepingNow && !reducedMotion ? 'mascot-sleep-bob' : is3DModel || reducedMotion ? '' : "chibi-anim-".concat(currentAction)),
    style: {
      transformOrigin: 'center bottom',
      transition: hovered && !isDragging ? 'filter 180ms ease' : undefined,
      filter: hovered ? 'brightness(1.06)' : isSleepingNow ? 'brightness(0.86) saturate(0.92)' : undefined
    }
  }, is3DModel ? React.createElement(Mascot3DStage, {
    modelUrl: activeModelUrl,
    action: currentAction,
    facing: facing,
    width: stageW,
    height: stageH,
    laserColor: character.laserColor,
    isSleeping: isSleepingNow,
    reducedMotion: reducedMotion || docHidden,
    onReady: function onReady(ctrl) {
      modelCtrlRef.current = ctrl;
    },
    onError: function onError() {
      return setModelBroken(true);
    }
  }) : useSpriteSheet ? React.createElement("div", {
    key: "".concat(character.id, "-").concat(currentAction),
    role: "img",
    "aria-label": "".concat(character.name, " (").concat(activeMeta.label, ")"),
    className: "".concat(reducedMotion ? '' : 'chibi-pose-pop', " relative"),
    style: {
      width: "".concat(stageW, "px"),
      height: "".concat(stageH, "px"),
      filter: 'drop-shadow(0 10px 16px rgba(15,23,42,0.32))'
    }
  }, React.createElement("div", {
    className: "puppet-slice puppet-feet puppet-feet-".concat(currentAction, " ").concat(currentAction === 'walk' && !reducedMotion ? 'puppet-feet-walk' : ''),
    style: {
      backgroundImage: "url(".concat(character.spriteSheet, ")"),
      backgroundSize: '400% 200%',
      backgroundPosition: "".concat(activeMeta.col / 3 * 100, "% ").concat(activeMeta.row * 100, "%")
    }
  }), React.createElement("div", {
    className: "puppet-slice puppet-torso puppet-torso-".concat(currentAction),
    style: {
      backgroundImage: "url(".concat(character.spriteSheet, ")"),
      backgroundSize: '400% 200%',
      backgroundPosition: "".concat(activeMeta.col / 3 * 100, "% ").concat(activeMeta.row * 100, "%")
    }
  }), React.createElement("div", {
    className: "puppet-slice puppet-head puppet-head-".concat(currentAction),
    style: {
      backgroundImage: "url(".concat(character.spriteSheet, ")"),
      backgroundSize: '400% 200%',
      backgroundPosition: "".concat(activeMeta.col / 3 * 100, "% ").concat(activeMeta.row * 100, "%")
    }
  }), React.createElement("img", {
    src: character.spriteSheet,
    alt: "",
    className: "hidden",
    onError: function onError() {
      return setSpriteBroken(true);
    }
  })) : fallbackSrc ? React.createElement("div", {
    className: "realistic-stage-card w-full h-full",
    style: {
      border: "1.5px solid ".concat(character.laserColor || '#00A884', "66"),
      boxShadow: "0 12px 24px rgba(15,23,42,0.36), 0 0 16px ".concat(character.laserColor || '#00A884', "33")
    }
  }, React.createElement("img", {
    src: fallbackSrc,
    alt: character.name,
    className: "w-full h-full object-cover object-top select-none pointer-events-none",
    style: {
      transform: facing === -1 ? 'scaleX(-1)' : undefined
    }
  }), React.createElement("div", {
    className: "absolute inset-x-0 bottom-0 px-2 py-1 text-center text-[10px] font-bold text-white truncate",
    style: {
      background: 'linear-gradient(180deg, transparent, rgba(11,20,26,0.86))',
      transform: facing === -1 ? 'scaleX(-1)' : undefined
    }
  }, character.name, " \xB7 ", activeMeta.label)) : React.createElement("div", {
    className: "realistic-stage-card w-full h-full flex flex-col items-center justify-between p-2 text-center",
    style: {
      background: "radial-gradient(circle at 50% 24%, ".concat(character.hairLight, "44, transparent 60%), linear-gradient(165deg, ").concat(character.hairDark, "EE, ").concat(character.outfitMain, "EE)"),
      border: "1.5px solid ".concat(character.laserColor || '#00A884', "66"),
      transform: facing === -1 ? 'scaleX(-1)' : undefined
    }
  }, React.createElement("div", {
    className: "w-10 h-10 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white shadow-inner mt-2",
    style: {
      background: "linear-gradient(145deg, ".concat(character.eyeMain, ", ").concat(character.outfitMain, ")"),
      boxShadow: "0 0 14px ".concat(character.laserColor || '#00A884', "66")
    }
  }, character.name.split(' ').map(function (w) {
    return w[0];
  }).slice(0, 2).join('')), React.createElement("div", {
    className: "w-full"
  }, React.createElement("div", {
    className: "text-[10px] font-bold text-white truncate"
  }, character.name), React.createElement("div", {
    className: "text-[9px] text-white/80 truncate"
  }, activeMeta.label))))), sparkles.map(function (s) {
    return React.createElement("div", {
      key: s.id,
      className: "pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5",
      style: {
        '--angle': "".concat(s.angle, "deg"),
        background: character.laserColor || '#00A884',
        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        animation: 'chibi-sparkle-burst 0.75s ease-out forwards',
        animationDelay: "".concat(s.delay, "ms"),
        zIndex: 22
      }
    });
  }));
});
var ToastBanner = function ToastBanner(_ref35) {
  var toast = _ref35.toast,
    onDismiss = _ref35.onDismiss;
  if (!toast) return null;
  return React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "fixed top-16 left-1/2 -translate-x-1/2 z-40 surface-modal rounded-full px-3.5 py-2 flex items-center gap-2 text-xs font-semibold bg-white dark:bg-[#233138] text-[#111B21] dark:text-[#E9EDEF] border border-black/10 dark:border-white/10 shadow-lg animate-fade-in max-w-[92vw]"
  }, React.createElement("span", {
    className: "w-5 h-5 rounded-full bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#111B21] flex items-center justify-center shrink-0"
  }, React.createElement(Icon, {
    name: "check",
    className: "w-3.5 h-3.5"
  })), React.createElement("span", {
    className: "truncate"
  }, toast), React.createElement("button", {
    type: "button",
    onClick: onDismiss,
    className: "w-7 h-7 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/10 dark:hover:bg-white/10 shrink-0",
    "aria-label": "Dismiss notification"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-3.5 h-3.5"
  })));
};
var VIDEOCALL_OUTFITS = [{
  id: 'casual',
  label: 'Casual',
  icon: 'sparkles',
  backdrop: 'from-rose-950/75 via-[#18222B] to-[#0B141A]',
  accent: '#FB7185'
}, {
  id: 'office_suit',
  label: 'Office Suit',
  icon: 'briefcase',
  backdrop: 'from-slate-900 via-[#15202E] to-[#0B141A]',
  accent: '#60A5FA'
}, {
  id: 'formal_dress',
  label: 'Formal',
  icon: 'star',
  backdrop: 'from-purple-950/80 via-[#1B152A] to-[#0B141A]',
  accent: '#C084FC'
}, {
  id: 'nighty',
  label: 'Nighty',
  icon: 'moon',
  backdrop: 'from-fuchsia-950/75 via-[#211529] to-[#0B141A]',
  accent: '#F472B6'
}, {
  id: 'swimsuit',
  label: 'Swimsuit',
  icon: 'sun',
  backdrop: 'from-cyan-950/80 via-[#0E2633] to-[#0B141A]',
  accent: '#22D3EE'
}, {
  id: 'sports_dress',
  label: 'Sports',
  icon: 'zap',
  backdrop: 'from-emerald-950/80 via-[#0E241F] to-[#0B141A]',
  accent: '#34D399'
}];
var VIDEOCALL_GESTURES = [{
  id: 'wave',
  label: 'Wave',
  emoji: '👋'
}, {
  id: 'flying_kiss',
  label: 'Kiss',
  emoji: '😘'
}, {
  id: 'cheer',
  label: 'Cheer',
  emoji: '✨'
}, {
  id: 'shy_blush',
  label: 'Shy',
  emoji: '😳'
}, {
  id: 'think',
  label: 'Think',
  emoji: '🤔'
}];
var VIDEOCALL_ALL_OUTFIT_IDS = ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'];
var VIDEOCALL_DEFAULT_MANIFEST = {
  sofia: {
    is3D: true,
    modelUrl: 'assets/models/sofia.vrm',
    outfits: VIDEOCALL_ALL_OUTFIT_IDS,
    landmarks: {
      leftEye: [0.375, 0.286],
      rightEye: [0.548, 0.272],
      eyeW: 0.068,
      eyeH: 0.048,
      mouth: [0.478, 0.376],
      mouthW: 0.062,
      leftBlush: [0.365, 0.334],
      rightBlush: [0.578, 0.320],
      skinHex: '#fcd4bb',
      shadowHex: '#e2b29d',
      lipHex: '#d97a7c'
    }
  },
  yumiella: {
    is3D: true,
    modelUrl: 'assets/models/yumiella.vrm',
    outfits: VIDEOCALL_ALL_OUTFIT_IDS,
    landmarks: {
      leftEye: [0.415, 0.233],
      rightEye: [0.573, 0.233],
      eyeW: 0.064,
      eyeH: 0.044,
      mouth: [0.494, 0.308],
      mouthW: 0.056,
      leftBlush: [0.398, 0.272],
      rightBlush: [0.590, 0.272],
      skinHex: '#fbd9c4',
      shadowHex: '#e1b7a6',
      lipHex: '#d47d86'
    }
  },
  hanabi: {
    is3D: true,
    modelUrl: 'assets/models/hanabi.vrm',
    outfits: VIDEOCALL_ALL_OUTFIT_IDS,
    landmarks: {
      leftEye: [0.429, 0.261],
      rightEye: [0.570, 0.258],
      eyeW: 0.072,
      eyeH: 0.044,
      mouth: [0.499, 0.341],
      mouthW: 0.056,
      leftBlush: [0.417, 0.299],
      rightBlush: [0.582, 0.297],
      skinHex: '#f8cdb9',
      shadowHex: '#e0af9f',
      lipHex: '#d68282'
    }
  },
  vivy: {
    is3D: true,
    modelUrl: 'assets/models/vivy.glb',
    outfits: VIDEOCALL_ALL_OUTFIT_IDS
  }
};
function _hexToRgba(hex, alpha) {
  var clean = String(hex || '#fcd4bb').replace('#', '');
  var full = clean.length === 3 ? clean.split('').map(function (ch) {
    return ch + ch;
  }).join('') : clean;
  var n = parseInt(full, 16);
  if (Number.isNaN(n)) return "rgba(252, 212, 187, ".concat(alpha, ")");
  return "rgba(".concat(n >> 16 & 255, ", ").concat(n >> 8 & 255, ", ").concat(n & 255, ", ").concat(alpha, ")");
}
function getCallTimeMood() {
  var date = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : new Date();
  var hour = date.getHours();
  if (hour >= 5 && hour < 11) {
    return {
      id: 'morning',
      label: 'Morning',
      icon: '☀️',
      accent: '#FBBF77',
      background: 'linear-gradient(180deg, #F4C99F 0%, #9BB6C8 43%, #263B52 100%)'
    };
  }
  if (hour >= 11 && hour < 17) {
    return {
      id: 'day',
      label: 'Daylight',
      icon: '🌤️',
      accent: '#7DD3FC',
      background: 'linear-gradient(180deg, #73B7DE 0%, #B6D1D6 46%, #29475B 100%)'
    };
  }
  if (hour >= 17 && hour < 20) {
    return {
      id: 'evening',
      label: 'Evening',
      icon: '🌇',
      accent: '#F59E8B',
      background: 'linear-gradient(180deg, #C27A79 0%, #63536F 48%, #18283D 100%)'
    };
  }
  return {
    id: 'night',
    label: 'Night',
    icon: '🌙',
    accent: '#818CF8',
    background: 'linear-gradient(180deg, #111A36 0%, #25294D 48%, #09131F 100%)'
  };
}
function detectCallReaction(_ref36) {
  var _ref36$companionLine = _ref36.companionLine,
    companionLine = _ref36$companionLine === void 0 ? '' : _ref36$companionLine,
    _ref36$liveTranscript = _ref36.liveTranscript,
    liveTranscript = _ref36$liveTranscript === void 0 ? '' : _ref36$liveTranscript,
    _ref36$callPhase = _ref36.callPhase,
    callPhase = _ref36$callPhase === void 0 ? 'listening' : _ref36$callPhase,
    _ref36$callStatus = _ref36.callStatus,
    callStatus = _ref36$callStatus === void 0 ? 'Connected' : _ref36$callStatus,
    _ref36$moodVal = _ref36.moodVal,
    moodVal = _ref36$moodVal === void 0 ? 0 : _ref36$moodVal,
    _ref36$ferResult = _ref36.ferResult,
    ferResult = _ref36$ferResult === void 0 ? null : _ref36$ferResult;
  var txt = "".concat(String(companionLine || ''), " ").concat(callPhase === 'thinking' ? String(liveTranscript || '') : '').toLowerCase();
  if (callStatus !== 'Connected') {
    return {
      emotion: 'happy',
      gesture: 'wave',
      blush: 0.25,
      label: callStatus === 'Incoming' ? 'Calling you~' : 'Connecting...'
    };
  }
  if (callPhase === 'thinking') {
    return {
      emotion: 'thinking',
      gesture: 'think',
      blush: 0.12,
      label: 'Thinking...'
    };
  }
  if (/\b(kiss|muah|pyaar|love|jaan|baby|darling|miss you|romantic|hug|dil)\b|😘|💋|❤️|💖|💕/.test(txt)) {
    return {
      emotion: 'love',
      gesture: 'flying_kiss',
      blush: 0.88,
      label: 'Affectionate 💖'
    };
  }
  if (/\b(shy|blush|cute|sundar|pretty|beautiful|handsome|gorgeous|hot|naughty|sharma)\b|😳|🥰|🙈/.test(txt)) {
    return {
      emotion: 'shy',
      gesture: 'shy_blush',
      blush: 0.95,
      label: 'Blushing 😳'
    };
  }
  if (/\b(haha|hehe|lol|funny|yay|awesome|amazing|party|celebrate|happy|excited|maza)\b|😂|🤣|🎉|✨|😊/.test(txt)) {
    return {
      emotion: 'happy',
      gesture: 'cheer',
      blush: 0.45,
      label: 'Cheerful ✨'
    };
  }
  if (/\b(what|really|omg|whoa|wait|kya|sach|seriously|surprise)\b|😮|😲|🤯/.test(txt)) {
    return {
      emotion: 'surprised',
      gesture: 'smile',
      blush: 0.3,
      label: 'Surprised 😮'
    };
  }
  if (/\b(hi|hello|hey|heyy|morning|night|bye|welcome|namaste)\b|👋/.test(txt)) {
    return {
      emotion: 'happy',
      gesture: 'wave',
      blush: 0.3,
      label: 'Greeting 👋'
    };
  }
  if (/\b(sorry|sad|tired|upset|hurt|cry|miss|lonely|take care)\b|🥺|😢/.test(txt)) {
    return {
      emotion: 'caring',
      gesture: 'nod',
      blush: 0.2,
      label: 'Caring 🤍'
    };
  }
  if (callPhase === 'listening') {
    var ferEmo = ferResult && ferResult.emotion ? String(ferResult.emotion).toLowerCase() : '';
    if (ferEmo === 'happy') return {
      emotion: 'happy',
      gesture: 'listen',
      blush: 0.4,
      label: 'Smiling with you'
    };
    if (ferEmo === 'sad' || ferEmo === 'tired') return {
      emotion: 'caring',
      gesture: 'listen',
      blush: 0.2,
      label: 'Listening gently'
    };
    return {
      emotion: 'neutral',
      gesture: 'listen',
      blush: 0.22,
      label: 'Listening...'
    };
  }
  if (moodVal >= 2) {
    return {
      emotion: 'happy',
      gesture: 'smile',
      blush: 0.45,
      label: 'Happy'
    };
  }
  return {
    emotion: 'happy',
    gesture: 'smile',
    blush: 0.28,
    label: callPhase === 'speaking' ? 'Speaking' : 'With you'
  };
}
function drawAnimeFaceOverlay(ctx, w, h, lm, state) {
  ctx.clearRect(0, 0, w, h);
  if (!lm) return;
  var lipLevel = state.lipLevel,
    viseme = state.viseme,
    blinkAmt = state.blinkAmt,
    emotion = state.emotion,
    blushAmt = state.blushAmt,
    tapPulse = state.tapPulse;
  var skinHex = lm.skinHex || '#fcd4bb';
  var skinFade = _hexToRgba(skinHex, 0);
  var totalBlush = Math.min(1, Math.max(0, blushAmt + (tapPulse > 0 ? 0.35 : 0)));
  if (totalBlush > 0.08 && lm.leftBlush && lm.rightBlush) {
    [lm.leftBlush, lm.rightBlush].forEach(function (_ref37) {
      var _ref38 = _slicedToArray(_ref37, 2),
        bxN = _ref38[0],
        byN = _ref38[1];
      var bx = bxN * w;
      var by = byN * h;
      var rx = w * 0.055;
      var ry = h * 0.022;
      var grad = ctx.createRadialGradient(bx, by, 1, bx, by, rx);
      grad.addColorStop(0, "rgba(255, 105, 135, ".concat((0.42 * totalBlush).toFixed(3), ")"));
      grad.addColorStop(1, 'rgba(255, 105, 135, 0)');
      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      if (totalBlush > 0.55) {
        ctx.strokeStyle = "rgba(244, 63, 94, ".concat((0.42 * (totalBlush - 0.4)).toFixed(3), ")");
        ctx.lineWidth = Math.max(1.2, w * 0.003);
        ctx.lineCap = 'round';
        for (var k = -1; k <= 1; k += 1) {
          var sx = bx + k * (w * 0.014);
          ctx.beginPath();
          ctx.moveTo(sx - w * 0.005, by + h * 0.006);
          ctx.lineTo(sx + w * 0.006, by - h * 0.006);
          ctx.stroke();
        }
      }
      ctx.restore();
    });
  }
  var drawEyeCover = function drawEyeCover(eyePos, isWinkSide) {
    var ex = eyePos[0] * w;
    var ey = eyePos[1] * h;
    var ew = (lm.eyeW || 0.062) * w;
    var eh = (lm.eyeH || 0.044) * h;
    var isHappyArc = emotion === 'happy' && blinkAmt < 0.2 && tapPulse > 0;
    var closeAmt = isWinkSide ? Math.max(blinkAmt, 0.96) : isHappyArc ? 0.96 : blinkAmt;
    if (closeAmt <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, closeAmt * 1.15);
    var lidGrad = ctx.createRadialGradient(ex, ey, ew * 0.15, ex, ey, ew * 0.72);
    lidGrad.addColorStop(0, skinHex);
    lidGrad.addColorStop(0.82, skinHex);
    lidGrad.addColorStop(1, skinFade);
    ctx.fillStyle = lidGrad;
    ctx.beginPath();
    ctx.ellipse(ex, ey, ew * 0.72, eh * 0.78 * closeAmt + 2, 0, 0, Math.PI * 2);
    ctx.fill();
    if (closeAmt > 0.45) {
      ctx.strokeStyle = '#3b2420';
      ctx.lineWidth = Math.max(2, w * 0.0052);
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isWinkSide || isHappyArc || emotion === 'love') {
        ctx.moveTo(ex - ew * 0.44, ey + eh * 0.14);
        ctx.quadraticCurveTo(ex, ey - eh * 0.34, ex + ew * 0.44, ey + eh * 0.14);
      } else {
        ctx.moveTo(ex - ew * 0.44, ey - eh * 0.04);
        ctx.quadraticCurveTo(ex, ey + eh * 0.24 * closeAmt, ex + ew * 0.44, ey - eh * 0.04);
      }
      ctx.stroke();
    }
    ctx.restore();
  };
  if (lm.leftEye && lm.rightEye) {
    var winkLeft = emotion === 'wink' || emotion === 'love' && tapPulse > 0;
    drawEyeCover(lm.leftEye, winkLeft);
    drawEyeCover(lm.rightEye, false);
  }
  if (lm.mouth) {
    var mx = lm.mouth[0] * w;
    var my = lm.mouth[1] * h;
    var mw = (lm.mouthW || 0.058) * w;
    var open = Math.max(0, Math.min(1, lipLevel));
    var kissMode = emotion === 'love' && open < 0.12 && tapPulse > 0;
    var surprisedMode = emotion === 'surprised' && open < 0.15;
    var activeOpen = surprisedMode ? 0.45 : open;
    if (activeOpen > 0.045 || kissMode) {
      ctx.save();
      var patchGrad = ctx.createRadialGradient(mx, my, mw * 0.15, mx, my, mw * 0.72);
      patchGrad.addColorStop(0, skinHex);
      patchGrad.addColorStop(0.76, skinHex);
      patchGrad.addColorStop(1, skinFade);
      ctx.fillStyle = patchGrad;
      ctx.beginPath();
      ctx.ellipse(mx, my + h * 0.004, mw * 0.76, mw * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      if (kissMode) {
        ctx.strokeStyle = lm.lipHex || '#d97a7c';
        ctx.lineWidth = Math.max(1.8, w * 0.0045);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(mx, my - mw * 0.06, mw * 0.13, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mx, my + mw * 0.07, mw * 0.13, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
      } else {
        var vType = surprisedMode ? 2 : viseme;
        var mouthRx = vType === 2 ? mw * (0.22 + activeOpen * 0.12) : vType === 3 ? mw * (0.38 + activeOpen * 0.12) : mw * (0.30 + activeOpen * 0.13);
        var mouthRy = vType === 2 ? mw * (0.14 + activeOpen * 0.24) : vType === 3 ? mw * (0.08 + activeOpen * 0.18) : mw * (0.09 + activeOpen * 0.28);
        ctx.fillStyle = '#7f2432';
        ctx.beginPath();
        if (vType === 2) {
          ctx.ellipse(mx, my + mouthRy * 0.22, mouthRx, mouthRy, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(mx - mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx, my - mouthRy * 0.35, mx + mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx + mouthRx * 0.88, my + mouthRy * 1.15, mx, my + mouthRy * 1.18);
          ctx.quadraticCurveTo(mx - mouthRx * 0.88, my + mouthRy * 1.15, mx - mouthRx, my - mouthRy * 0.15);
        }
        ctx.fill();
        if (activeOpen > 0.25) {
          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#ec7687';
          ctx.beginPath();
          ctx.ellipse(mx, my + mouthRy * 0.88, mouthRx * 0.72, mouthRy * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          if (vType !== 2 && activeOpen > 0.3) {
            ctx.fillStyle = 'rgba(255, 250, 250, 0.92)';
            ctx.fillRect(mx - mouthRx * 0.68, my - mouthRy * 0.32, mouthRx * 1.36, mouthRy * 0.32);
          }
          ctx.restore();
        }
        ctx.strokeStyle = '#5c262b';
        ctx.lineWidth = Math.max(1.3, w * 0.0032);
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (vType === 2) {
          ctx.ellipse(mx, my + mouthRy * 0.22, mouthRx, mouthRy, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(mx - mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx, my - mouthRy * 0.35, mx + mouthRx, my - mouthRy * 0.15);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}
var VideoCallCompanionStage = memo(function (_ref39) {
  var _ref39$characterId = _ref39.characterId,
    characterId = _ref39$characterId === void 0 ? 'sofia' : _ref39$characterId,
    _ref39$outfitId = _ref39.outfitId,
    outfitId = _ref39$outfitId === void 0 ? 'casual' : _ref39$outfitId,
    _ref39$customModelUrl = _ref39.customModelUrl,
    customModelUrl = _ref39$customModelUrl === void 0 ? '' : _ref39$customModelUrl,
    onChangeCharacter = _ref39.onChangeCharacter,
    onChangeOutfit = _ref39.onChangeOutfit,
    callStatus = _ref39.callStatus,
    callPhase = _ref39.callPhase,
    companionLine = _ref39.companionLine,
    _ref39$liveTranscript = _ref39.liveTranscript,
    liveTranscript = _ref39$liveTranscript === void 0 ? '' : _ref39$liveTranscript,
    _ref39$moodVal = _ref39.moodVal,
    moodVal = _ref39$moodVal === void 0 ? 0 : _ref39$moodVal,
    _ref39$ferResult = _ref39.ferResult,
    ferResult = _ref39$ferResult === void 0 ? null : _ref39$ferResult,
    onTapCharacter = _ref39.onTapCharacter;
  var _useState101 = useState(null),
    _useState102 = _slicedToArray(_useState101, 2),
    manifest = _useState102[0],
    setManifest = _useState102[1];
  var _useState103 = useState(null),
    _useState104 = _slicedToArray(_useState103, 2),
    manualGesture = _useState104[0],
    setManualGesture = _useState104[1];
  var _useState105 = useState(0),
    _useState106 = _slicedToArray(_useState105, 2),
    tapPulse = _useState106[0],
    setTapPulse = _useState106[1];
  var _useState107 = useState(false),
    _useState108 = _slicedToArray(_useState107, 2),
    showWardrobe = _useState108[0],
    setShowWardrobe = _useState108[1];
  var _useState109 = useState(false),
    _useState110 = _slicedToArray(_useState109, 2),
    modelLoaded = _useState110[0],
    setModelLoaded = _useState110[1];
  var _useState111 = useState(false),
    _useState112 = _slicedToArray(_useState111, 2),
    webglFailed = _useState112[0],
    setWebglFailed = _useState112[1];
  var _useState113 = useState(function () {
      return typeof document !== 'undefined' ? !!document.hidden : false;
    }),
    _useState114 = _slicedToArray(_useState113, 2),
    docHidden = _useState114[0],
    setDocHidden = _useState114[1];
  var _useState115 = useState(function () {
      return getCallTimeMood();
    }),
    _useState116 = _slicedToArray(_useState115, 2),
    timeMood = _useState116[0],
    setTimeMood = _useState116[1];
  var stageRef = useRef(null);
  var canvasRef = useRef(null);
  var glWrapRef = useRef(null);
  var glCtrlRef = useRef(null);
  var motionWrapRef = useRef(null);
  var gazeRef = useRef({
    x: 0,
    y: 0
  });
  var manualGestureTimerRef = useRef(null);
  var tapTimerRef = useRef(null);
  var tapCycleRef = useRef(0);
  var smoothedLipRef = useRef(0);
  var lastLipTickRef = useRef(0);
  var blinkStateRef = useRef({
    nextAt: 2200,
    startedAt: 0
  });
  var latestStateRef = useRef({
    gesture: 'smile',
    emotion: 'neutral',
    characterId: 'sofia',
    outfitId: 'casual',
    blush: 0.25,
    speaking: false
  });
  var reducedMotion = useMemo(function () {
    try {
      return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }, []);
  useEffect(function () {
    var refreshTimeMood = function refreshTimeMood() {
      return setTimeMood(getCallTimeMood());
    };
    refreshTimeMood();
    var timer = setInterval(refreshTimeMood, 60000);
    var onVis = null;
    if (typeof document !== 'undefined') {
      onVis = function onVis() {
        return setDocHidden(!!document.hidden);
      };
      document.addEventListener('visibilitychange', onVis);
    }
    return function () {
      clearInterval(timer);
      if (onVis && typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVis);
      }
    };
  }, []);
  useEffect(function () {
    var active = true;
    fetch('assets/videocall/manifest.json').then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (data) {
      if (active && data && data.characters) setManifest(data.characters);
    }).catch(function () {});
    return function () {
      active = false;
    };
  }, []);
  var charMeta = useMemo(function () {
    return ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === characterId;
    }) || ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === 'sofia';
    }) || ANIME_MASCOT_CHARACTERS[0];
  }, [characterId]);
  var defaultCfg = VIDEOCALL_DEFAULT_MANIFEST[charMeta.id] || VIDEOCALL_DEFAULT_MANIFEST.sofia;
  var manifestOutfits = manifest && manifest[charMeta.id] ? manifest[charMeta.id] : null;
  var use3D = !webglFailed && typeof window !== 'undefined' && !!window.Mascot3DEngine;
  var activeModelUrl = customModelUrl || defaultCfg.modelUrl || 'assets/models/vivy.glb';
  var availableOutfitIds = useMemo(function () {
    if (use3D) return VIDEOCALL_ALL_OUTFIT_IDS;
    if (manifestOutfits) {
      var keys = Object.keys(manifestOutfits);
      if (keys.length > 0) return keys;
    }
    return defaultCfg.outfits || ['casual'];
  }, [use3D, defaultCfg, manifestOutfits]);
  var activeOutfitId = availableOutfitIds.includes(outfitId) ? outfitId : availableOutfitIds[0];
  var outfitMeta = useMemo(function () {
    return VIDEOCALL_OUTFITS.find(function (o) {
      return o.id === activeOutfitId;
    }) || VIDEOCALL_OUTFITS[0];
  }, [activeOutfitId]);
  var activeOutfitEntry = manifestOutfits && manifestOutfits[activeOutfitId] ? manifestOutfits[activeOutfitId] : null;
  var portraitUrl = activeOutfitEntry ? activeOutfitEntry.url : "assets/videocall/".concat(charMeta.id === 'vivy' ? 'sofia' : charMeta.id, "/").concat(activeOutfitId, ".webp");
  var landmarks = activeOutfitEntry && activeOutfitEntry.landmarks || defaultCfg.landmarks || null;
  var autoReaction = useMemo(function () {
    return detectCallReaction({
      companionLine: companionLine,
      liveTranscript: liveTranscript,
      callPhase: callPhase,
      callStatus: callStatus,
      moodVal: moodVal,
      ferResult: ferResult
    });
  }, [companionLine, liveTranscript, callPhase, callStatus, moodVal, ferResult]);
  var activeGesture = manualGesture || (callPhase === 'speaking' && ['smile', 'nod', 'listen'].includes(autoReaction.gesture) ? 'talk' : autoReaction.gesture);
  var activeEmotion = manualGesture === 'flying_kiss' ? 'love' : manualGesture === 'shy_blush' ? 'shy' : manualGesture === 'cheer' ? 'happy' : manualGesture === 'think' ? 'thinking' : manualGesture === 'wave' ? 'happy' : autoReaction.emotion;
  latestStateRef.current = {
    gesture: activeGesture,
    emotion: activeEmotion,
    characterId: charMeta.id,
    outfitId: activeOutfitId,
    blush: autoReaction.blush,
    speaking: callPhase === 'speaking'
  };
  var pulseTap = useCallback(function () {
    var durationMs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 2400;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    setTapPulse(function (p) {
      return p + 1;
    });
    tapTimerRef.current = setTimeout(function () {
      return setTapPulse(0);
    }, durationMs);
  }, []);
  var triggerGesture = useCallback(function (gestureId) {
    if (manualGestureTimerRef.current) clearTimeout(manualGestureTimerRef.current);
    setManualGesture(gestureId);
    pulseTap(2600);
    manualGestureTimerRef.current = setTimeout(function () {
      return setManualGesture(null);
    }, 3200);
  }, [pulseTap]);
  useEffect(function () {
    return function () {
      if (manualGestureTimerRef.current) clearTimeout(manualGestureTimerRef.current);
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    };
  }, []);
  useEffect(function () {
    if (!use3D || !glWrapRef.current || !window.Mascot3DEngine) return undefined;
    setModelLoaded(false);
    var wrap = glWrapRef.current;
    var w = Math.max(260, wrap.clientWidth || 360);
    var h = Math.max(320, wrap.clientHeight || 480);
    var st = latestStateRef.current;
    var ctrl = window.Mascot3DEngine.mount(wrap, {
      modelUrl: activeModelUrl,
      characterId: st.characterId,
      isCustomModel: !!customModelUrl,
      size: w,
      height: h,
      action: st.gesture,
      outfitId: st.outfitId,
      videoCallMode: true,
      laserColor: charMeta.laserColor || '#38BDF8',
      reducedMotion: reducedMotion,
      onLoad: function onLoad() {
        setModelLoaded(true);
        var cur = latestStateRef.current;
        if (ctrl.setCharacter) ctrl.setCharacter(cur.characterId);
        if (ctrl.setOutfit) ctrl.setOutfit(cur.outfitId);
        ctrl.setAction(cur.gesture);
        if (ctrl.setExpression) ctrl.setExpression(cur.emotion);
        if (ctrl.setBlush) ctrl.setBlush(cur.blush);
        if (ctrl.setSpeaking) ctrl.setSpeaking(cur.speaking);
      },
      onError: function onError() {
        setWebglFailed(true);
      }
    });
    glCtrlRef.current = ctrl;
    var resizeNow = function resizeNow() {
      if (!glWrapRef.current || !glCtrlRef.current) return;
      glCtrlRef.current.setSize(Math.max(260, glWrapRef.current.clientWidth || 360), Math.max(320, glWrapRef.current.clientHeight || 480));
    };
    var ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resizeNow);
      ro.observe(wrap);
    }
    window.addEventListener('resize', resizeNow);
    return function () {
      window.removeEventListener('resize', resizeNow);
      if (ro) ro.disconnect();
      if (glCtrlRef.current) {
        glCtrlRef.current.dispose();
        glCtrlRef.current = null;
      }
    };
  }, [use3D, activeModelUrl, customModelUrl, reducedMotion]);
  useEffect(function () {
    if (glCtrlRef.current && glCtrlRef.current.setCharacter) {
      glCtrlRef.current.setCharacter(charMeta.id);
    }
  }, [charMeta.id]);
  useEffect(function () {
    if (glCtrlRef.current && glCtrlRef.current.setOutfit) {
      glCtrlRef.current.setOutfit(activeOutfitId);
    }
  }, [activeOutfitId]);
  useEffect(function () {
    if (glCtrlRef.current) {
      glCtrlRef.current.setAction(activeGesture);
      if (glCtrlRef.current.setExpression) glCtrlRef.current.setExpression(activeEmotion);
      if (glCtrlRef.current.setBlush) glCtrlRef.current.setBlush(autoReaction.blush);
      if (glCtrlRef.current.setSpeaking) glCtrlRef.current.setSpeaking(callPhase === 'speaking');
    }
  }, [activeGesture, activeEmotion, autoReaction.blush, callPhase]);
  useEffect(function () {
    if (docHidden) return undefined;
    var rafId = 0;
    var startTs = performance.now();
    lastLipTickRef.current = startTs;
    var tick = function tick(now) {
      var t = (now - startTs) / 1000;
      var dt = Math.min(0.05, Math.max(0.001, (now - lastLipTickRef.current) / 1000));
      lastLipTickRef.current = now;
      var bus = typeof window !== 'undefined' ? window.__SofiaSpeechBus : null;
      var targetLip = 0;
      var viseme = 0;
      if (callPhase === 'speaking') {
        if (bus && bus.active && typeof bus.getLevel === 'function') {
          targetLip = Math.max(0, Math.min(1, Number(bus.getLevel()) || 0));
          viseme = typeof bus.getViseme === 'function' ? Number(bus.getViseme()) || 0 : 1;
        } else {
          targetLip = Math.max(0, 0.35 + 0.42 * Math.sin(t * 14.2) * Math.cos(t * 5.7));
          viseme = Math.floor(t * 7) % 3 + 1;
        }
      }
      var lipSmoothing = 1 - Math.exp(-dt / 0.075);
      smoothedLipRef.current += (targetLip - smoothedLipRef.current) * lipSmoothing;
      if (smoothedLipRef.current < 0.012) smoothedLipRef.current = 0;
      var g = gazeRef.current;
      if (use3D && glCtrlRef.current) {
        if (glCtrlRef.current.setLipSync) glCtrlRef.current.setLipSync(smoothedLipRef.current, viseme);
        if (glCtrlRef.current.setGaze) glCtrlRef.current.setGaze(g.x, g.y);
      }
      if (!use3D && canvasRef.current && landmarks) {
        var canvas = canvasRef.current;
        var ctx = canvas.getContext('2d');
        if (ctx) {
          var blinkAmt = 0;
          var bs = blinkStateRef.current;
          if (now >= bs.nextAt) {
            if (!bs.startedAt) bs.startedAt = now;
            var elapsed = now - bs.startedAt;
            if (elapsed < 160) {
              blinkAmt = elapsed < 80 ? elapsed / 80 : (160 - elapsed) / 80;
            } else {
              bs.startedAt = 0;
              bs.nextAt = now + 2600 + Math.random() * 2000;
            }
          }
          drawAnimeFaceOverlay(ctx, canvas.width, canvas.height, landmarks, {
            lipLevel: smoothedLipRef.current,
            viseme: viseme,
            blinkAmt: blinkAmt,
            emotion: activeEmotion,
            blushAmt: autoReaction.blush,
            tapPulse: tapPulse
          });
        }
      }
      if (!use3D && motionWrapRef.current && !reducedMotion) {
        var breatheY = Math.sin(t * 2.1) * 2.5;
        var speakBob = callPhase === 'speaking' ? Math.sin(t * 8.5) * smoothedLipRef.current * 3.2 : 0;
        var listenNod = callPhase === 'listening' ? Math.sin(t * 3.2) * 1.6 : 0;
        var swayDeg = Math.sin(t * 1.3) * 1.1 + g.x * 2.8;
        var tiltX = -g.y * 2.2 + (callPhase === 'listening' ? 1.5 : 0);
        var scaleBreath = 1 + Math.sin(t * 2.1) * 0.008 + (callPhase === 'listening' ? 0.015 : 0);
        motionWrapRef.current.style.transform = "perspective(900px) translate3d(".concat((g.x * 6).toFixed(1), "px, ").concat((breatheY + speakBob + listenNod).toFixed(1), "px, 0) ") + "rotateY(".concat((g.x * 4.5).toFixed(2), "deg) rotateX(").concat(tiltX.toFixed(2), "deg) rotateZ(").concat(swayDeg.toFixed(2), "deg) scale(").concat(scaleBreath.toFixed(4), ")");
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return function () {
      return cancelAnimationFrame(rafId);
    };
  }, [use3D, docHidden, callPhase, landmarks, activeEmotion, autoReaction.blush, tapPulse, reducedMotion]);
  var handlePointerMove = function handlePointerMove(e) {
    if (!stageRef.current || reducedMotion) return;
    var rect = stageRef.current.getBoundingClientRect();
    var clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    var clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
    gazeRef.current.x = Math.max(-1, Math.min(1, ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    gazeRef.current.y = Math.max(-1, Math.min(1, ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2));
  };
  var handleStageTap = function handleStageTap() {
    if (callPhase === 'speaking' && onTapCharacter) {
      pulseTap(1600);
      onTapCharacter();
    } else {
      var cycle = ['wave', 'flying_kiss', 'cheer', 'shy_blush', 'think'];
      var next = cycle[tapCycleRef.current % cycle.length];
      tapCycleRef.current += 1;
      triggerGesture(next);
    }
  };
  var fallbackGestureClass = !use3D && !reducedMotion ? activeGesture === 'wave' ? 'vc-gesture-wave' : activeGesture === 'flying_kiss' ? 'vc-gesture-kiss' : activeGesture === 'cheer' ? 'vc-gesture-cheer' : activeGesture === 'shy_blush' ? 'vc-gesture-shy' : activeGesture === 'think' ? 'vc-gesture-think' : activeGesture === 'nod' ? 'vc-gesture-nod' : '' : '';
  return React.createElement("div", {
    ref: stageRef,
    onMouseMove: handlePointerMove,
    onTouchMove: handlePointerMove,
    onMouseLeave: function onMouseLeave() {
      gazeRef.current.x = 0;
      gazeRef.current.y = 0;
    },
    className: "relative w-full h-full flex flex-col items-center justify-end overflow-hidden bg-gradient-to-b ".concat(outfitMeta.backdrop, " select-none"),
    "data-time-of-day": timeMood.id,
    style: {
      backgroundImage: timeMood.background,
      backgroundColor: '#0B141A'
    }
  }, React.createElement("div", {
    className: "pointer-events-none absolute inset-x-0 top-12 mx-auto w-72 h-72 rounded-full blur-3xl opacity-35 transition-colors duration-500",
    style: {
      background: timeMood.accent,
      opacity: 0.24
    },
    "aria-hidden": "true"
  }), React.createElement("div", {
    className: "absolute top-14 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/95 shadow"
  }, React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full animate-pulse",
    style: {
      background: outfitMeta.accent
    }
  }), React.createElement("span", null, charMeta.name.split(' ')[0], " \xB7 ", outfitMeta.label, use3D ? ' · 3D' : ''), React.createElement("span", {
    className: "text-white/60"
  }, "\xB7"), React.createElement("span", {
    className: "text-emerald-300"
  }, autoReaction.label), React.createElement("span", {
    className: "text-white/60"
  }, "\xB7"), React.createElement("span", {
    className: "text-white/75"
  }, timeMood.icon, " ", timeMood.label)), React.createElement("button", {
    type: "button",
    onClick: handleStageTap,
    "aria-label": "Interact with ".concat(charMeta.name, " (").concat(autoReaction.label, ")"),
    className: "relative flex-1 w-full flex items-end justify-center overflow-hidden focus:outline-none cursor-pointer"
  }, !reducedMotion && (activeGesture === 'flying_kiss' || activeEmotion === 'love') && React.createElement("div", {
    className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
    "aria-hidden": "true"
  }, [0, 1, 2, 3].map(function (idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute text-xl",
      style: {
        left: "".concat(36 + idx * 9, "%"),
        bottom: '46%',
        animation: 'chibi-heart-fly 1.7s ease-out infinite',
        animationDelay: "".concat(idx * 0.32, "s")
      }
    }, "\uD83D\uDC96");
  })), !reducedMotion && (activeGesture === 'cheer' || activeEmotion === 'happy') && React.createElement("div", {
    className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
    "aria-hidden": "true"
  }, [0, 1, 2].map(function (idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute text-base",
      style: {
        left: "".concat(28 + idx * 21, "%"),
        top: "".concat(24 + idx % 2 * 14, "%"),
        animation: 'chibi-mote-rise 1.9s ease-out infinite',
        animationDelay: "".concat(idx * 0.4, "s")
      }
    }, "\u2728");
  })), !reducedMotion && activeGesture === 'think' && React.createElement("div", {
    className: "pointer-events-none absolute top-[18%] right-[20%] z-20 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white border border-white/25 animate-pulse",
    "aria-hidden": "true"
  }, "\uD83D\uDCAD ..."), use3D ? React.createElement("div", {
    className: "relative w-full h-full max-w-[520px] flex items-end justify-center"
  }, React.createElement("div", {
    ref: glWrapRef,
    className: "w-full h-full min-h-[340px]"
  }), !modelLoaded && React.createElement("div", {
    className: "absolute inset-0 flex items-center justify-center text-xs text-white/75"
  }, "Loading 3D ", charMeta.name.split(' ')[0], "...")) : React.createElement("div", {
    ref: motionWrapRef,
    className: "relative h-[94%] max-h-[600px] aspect-[3/4] flex items-end justify-center transition-transform duration-150 ".concat(fallbackGestureClass),
    style: {
      transformOrigin: 'center bottom'
    }
  }, React.createElement("img", {
    src: portraitUrl,
    alt: "".concat(charMeta.name, " in ").concat(outfitMeta.label),
    className: "w-full h-full object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.65)] pointer-events-none"
  }), React.createElement("canvas", {
    ref: canvasRef,
    width: 480,
    height: 640,
    className: "absolute inset-0 w-full h-full pointer-events-none",
    "aria-hidden": "true"
  }))), React.createElement("div", {
    className: "relative z-20 w-full max-w-md px-3 pb-2 flex flex-col gap-1.5"
  }, showWardrobe && React.createElement("div", {
    className: "rounded-2xl bg-black/70 backdrop-blur-xl border border-white/15 p-2.5 space-y-2 shadow-2xl animate-fade-in"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-1 overflow-x-auto pb-0.5"
  }, ANIME_MASCOT_CHARACTERS.map(function (ch) {
    var active = ch.id === charMeta.id;
    return React.createElement("button", {
      key: ch.id,
      type: "button",
      onClick: function onClick() {
        return onChangeCharacter && onChangeCharacter(ch.id);
      },
      className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border transition-all btn-press ".concat(active ? 'bg-[#00A884] text-[#0B141A] border-[#06CF9C]' : 'bg-white/10 text-white/90 border-white/15 hover:bg-white/20')
    }, ch.thumbUrl && React.createElement("img", {
      src: ch.thumbUrl,
      alt: "",
      className: "w-4 h-4 rounded-full object-cover"
    }), React.createElement("span", null, ch.name.split(' ')[0]));
  })), React.createElement("div", {
    className: "flex items-center gap-1.5 overflow-x-auto pb-0.5"
  }, VIDEOCALL_OUTFITS.filter(function (o) {
    return availableOutfitIds.includes(o.id);
  }).map(function (o) {
    var active = o.id === activeOutfitId;
    return React.createElement("button", {
      key: o.id,
      type: "button",
      onClick: function onClick() {
        return onChangeOutfit && onChangeOutfit(o.id);
      },
      className: "px-2.5 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap border transition-all btn-press ".concat(active ? 'bg-white text-[#0B141A] border-white shadow' : 'bg-white/10 text-white/85 border-white/15 hover:bg-white/20')
    }, o.label);
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-1.5"
  }, React.createElement("div", {
    className: "flex items-center gap-1 overflow-x-auto"
  }, VIDEOCALL_GESTURES.map(function (g) {
    return React.createElement("button", {
      key: g.id,
      type: "button",
      onClick: function onClick() {
        return triggerGesture(g.id);
      },
      title: g.label,
      "aria-label": "Gesture: ".concat(g.label),
      className: "px-2.5 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all btn-press flex items-center gap-1 whitespace-nowrap ".concat(activeGesture === g.id ? 'bg-[#00A884]/90 text-[#0B141A] border-[#06CF9C]' : 'bg-black/45 text-white/90 border-white/15 hover:bg-black/65')
    }, React.createElement("span", null, g.emoji), React.createElement("span", {
      className: "hidden sm:inline text-[11px]"
    }, g.label));
  })), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowWardrobe(function (v) {
        return !v;
      });
    },
    "aria-expanded": showWardrobe,
    className: "px-3 py-1.5 rounded-full text-[11px] font-bold border backdrop-blur-md whitespace-nowrap btn-press flex items-center gap-1.5 shrink-0 ".concat(showWardrobe ? 'bg-white text-[#0B141A] border-white' : 'bg-black/55 text-white border-white/20 hover:bg-black/75')
  }, React.createElement(Icon, {
    name: "sparkles",
    className: "w-3.5 h-3.5"
  }), React.createElement("span", null, "Dresses (", availableOutfitIds.length, ")")))));
});
var FerScannerModal = function FerScannerModal(_ref40) {
  var isOpen = _ref40.isOpen,
    onClose = _ref40.onClose,
    companionName = _ref40.companionName,
    cameraActive = _ref40.cameraActive,
    cameraFacing = _ref40.cameraFacing,
    liveScanActive = _ref40.liveScanActive,
    onToggleLiveScan = _ref40.onToggleLiveScan,
    onToggleFacing = _ref40.onToggleFacing,
    ferBusy = _ref40.ferBusy,
    ferPreviewUrl = _ref40.ferPreviewUrl,
    ferError = _ref40.ferError,
    ferResult = _ref40.ferResult,
    videoRef = _ref40.videoRef,
    onStartCamera = _ref40.onStartCamera,
    onStopCamera = _ref40.onStopCamera,
    onAnalyze = _ref40.onAnalyze,
    onClearScan = _ref40.onClearScan,
    onSyncChat = _ref40.onSyncChat;
  var handleFilePick = function handleFilePick(e) {
    var file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    onStopCamera();
    var reader = new FileReader();
    reader.onload = function (ev) {
      var _ev$target;
      if (typeof ((_ev$target = ev.target) === null || _ev$target === void 0 ? void 0 : _ev$target.result) === 'string') onAnalyze(ev.target.result, false);
    };
    reader.readAsDataURL(file);
  };
  var box = ferResult && ferResult.box ? ferResult.box : null;
  var mirroredBox = null;
  if (box) {
    var srcW = box.srcW || 1;
    var srcH = box.srcH || 1;
    var scale = Math.max(1 / srcW, 1 / srcH);
    var renW = srcW * scale;
    var renH = srcH * scale;
    var offX = (renW - 1) / 2;
    var offY = (renH - 1) / 2;
    var rawX = cameraFacing === 'user' ? Math.max(0, 1 - (box.x + box.w)) : box.x;
    var leftPct = Math.max(0, Math.min(95, (rawX * renW - offX) * 100));
    var topPct = Math.max(0, Math.min(95, (box.y * renH - offY) * 100));
    var widthPct = Math.max(5, Math.min(100 - leftPct, box.w * renW * 100));
    var heightPct = Math.max(5, Math.min(100 - topPct, box.h * renH * 100));
    mirroredBox = {
      left: "".concat(leftPct, "%"),
      top: "".concat(topPct, "%"),
      width: "".concat(widthPct, "%"),
      height: "".concat(heightPct, "%")
    };
  }
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "fer-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "fer-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "FER-2013 Mood Scan"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "On-device face ROI + contrast-enhanced emotion scan")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close mood scanner"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-3.5 overflow-y-auto pr-1"
  }, !cameraActive ? React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onStartCamera();
    },
    className: "min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-1.5 px-2 btn-press"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-4 h-4 shrink-0"
  }), React.createElement("span", null, "Live Cam")), React.createElement("label", {
    className: "min-h-[44px] rounded-xl border border-[#008069]/40 dark:border-[#00A884]/50 text-[#008069] dark:text-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30 text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-[#D9FDD3]/70 dark:hover:bg-[#005C4B]/50 px-2 btn-press"
  }, React.createElement("span", null, "Snap Photo"), React.createElement("input", {
    type: "file",
    accept: "image/*",
    capture: "user",
    className: "hidden",
    onChange: handleFilePick
  })), React.createElement("label", {
    className: "min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] px-2 btn-press"
  }, React.createElement("span", null, "Gallery"), React.createElement("input", {
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: handleFilePick
  }))) : React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onAnalyze(null, true, {
        silent: false
      });
    },
    disabled: ferBusy,
    className: "col-span-2 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press"
  }, ferBusy ? 'Scanning...' : 'Capture & Detect'), React.createElement("button", {
    type: "button",
    onClick: onToggleLiveScan,
    className: "min-h-[44px] rounded-xl text-xs font-bold border btn-press ".concat(liveScanActive ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] border-[#008069] dark:border-[#00A884]' : 'border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]')
  }, liveScanActive ? 'Auto: ON' : 'Auto: OFF'), React.createElement("div", {
    className: "flex gap-1.5"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleFacing,
    className: "flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] text-xs font-bold btn-press",
    title: "Switch front/back camera"
  }, "Flip"), React.createElement("button", {
    type: "button",
    onClick: onStopCamera,
    className: "flex-1 min-h-[44px] rounded-xl border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
  }, "Stop"))), cameraActive && React.createElement("div", {
    className: "relative rounded-2xl overflow-hidden bg-black aspect-square max-h-60 mx-auto border border-pastelPink-200 dark:border-plum-700"
  }, React.createElement("video", {
    ref: videoRef,
    playsInline: true,
    muted: true,
    autoPlay: true,
    className: "w-full h-full object-cover",
    style: {
      transform: cameraFacing === 'user' ? 'scaleX(-1)' : 'none'
    }
  }), mirroredBox && React.createElement("div", {
    className: "pointer-events-none absolute border-2 border-emerald-400 rounded-xl shadow-[0_0_12px_rgba(52,211,153,0.55)] transition-all duration-150",
    style: mirroredBox
  }), ferResult && React.createElement("div", {
    className: "pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-sm text-white text-[11px] font-bold"
  }, React.createElement("span", {
    className: "capitalize"
  }, ferResult.emoji, " ", ferResult.emotion), React.createElement("span", null, Math.round((ferResult.confidence || 0) * 100), "%"))), !cameraActive && ferPreviewUrl && React.createElement("div", {
    className: "flex items-center justify-center gap-3"
  }, React.createElement("div", {
    className: "rounded-2xl overflow-hidden aspect-square w-36 border border-pastelPink-200 dark:border-plum-700"
  }, React.createElement("img", {
    src: ferPreviewUrl,
    alt: "Scanned selfie",
    className: "w-full h-full object-cover"
  })), ferResult && ferResult.faceCropDataUrl && React.createElement("div", {
    className: "flex flex-col items-center gap-1"
  }, React.createElement("div", {
    className: "rounded-xl overflow-hidden w-16 h-16 border-2 border-emerald-400 bg-black"
  }, React.createElement("img", {
    src: ferResult.faceCropDataUrl,
    alt: "Detected face ROI",
    className: "w-full h-full object-cover"
  })), React.createElement("span", {
    className: "text-[10px] font-semibold",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Face ROI"))), ferError && React.createElement("p", {
    role: "alert",
    className: "text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800"
  }, ferError), ferResult && React.createElement("div", {
    className: "space-y-2.5 bg-[#F0F2F5] dark:bg-[#202C33] p-3.5 rounded-2xl border border-slate-200 dark:border-[#2A3942]"
  }, React.createElement("div", {
    className: "flex items-center justify-between"
  }, React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement("span", {
    className: "text-lg"
  }, ferResult.emoji || '😊'), React.createElement("div", null, React.createElement("span", {
    className: "text-sm font-bold text-[#111B21] dark:text-[#E9EDEF] capitalize"
  }, ferResult.emotion), ferResult.secondary && ferResult.secondary.confidence > 0.14 && React.createElement("span", {
    className: "ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] capitalize"
  }, "+", ferResult.secondary.emotion))), React.createElement("span", {
    className: "text-xs font-mono font-bold text-[#008069] dark:text-[#00A884]"
  }, Math.round(ferResult.confidence * 100), "% conf")), React.createElement("div", {
    className: "space-y-1.5"
  }, Object.entries(ferResult.probabilities || {}).sort(function (a, b) {
    return b[1] - a[1];
  }).map(function (_ref41) {
    var _ref42 = _slicedToArray(_ref41, 2),
      lbl = _ref42[0],
      prob = _ref42[1];
    return React.createElement("div", {
      key: lbl,
      className: "flex items-center gap-2 text-xs"
    }, React.createElement("span", {
      className: "w-20 capitalize text-[#111B21] dark:text-[#E9EDEF]"
    }, lbl), React.createElement("div", {
      className: "flex-1 h-2 bg-white dark:bg-[#111B21] rounded-full overflow-hidden"
    }, React.createElement("div", {
      className: "h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150",
      style: {
        width: "".concat(Math.round(prob * 100), "%")
      }
    })), React.createElement("span", {
      className: "w-10 text-right font-mono text-[11px]"
    }, Math.round(prob * 100), "%"));
  })), React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: onSyncChat,
    className: "flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press"
  }, "Share Mood with ", companionName), React.createElement("button", {
    type: "button",
    onClick: onClearScan,
    className: "px-3.5 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] hover:bg-white/70 dark:hover:bg-[#2A3942] btn-press"
  }, "Clear")))));
};
var GiftTrayModal = function GiftTrayModal(_ref43) {
  var isOpen = _ref43.isOpen,
    onClose = _ref43.onClose,
    companionName = _ref43.companionName,
    giftNote = _ref43.giftNote,
    onChangeGiftNote = _ref43.onChangeGiftNote,
    onSendGift = _ref43.onSendGift;
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "gift-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("h2", {
    id: "gift-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Send a Gift to ", companionName), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close gifts"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1"
  }, React.createElement("input", {
    type: "text",
    value: giftNote,
    onChange: function onChange(e) {
      return onChangeGiftNote(e.target.value);
    },
    placeholder: "Add an optional sweet note...",
    "aria-label": "Gift note",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }), React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 gap-2"
  }, GIFTS.map(function (g) {
    return React.createElement("button", {
      key: g.id,
      type: "button",
      onClick: function onClick() {
        return onSendGift(g);
      },
      className: "p-3 rounded-2xl border border-slate-200 dark:border-[#2A3942] bg-[#F0F2F5] dark:bg-[#202C33] hover:border-[#008069] dark:hover:border-[#00A884] flex flex-col items-center gap-1 min-h-[76px] btn-press"
    }, React.createElement("span", {
      className: "text-2xl",
      "aria-hidden": "true"
    }, g.emoji), React.createElement("span", {
      className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]"
    }, g.label), React.createElement("span", {
      className: "text-[11px] font-semibold text-[#008069] dark:text-[#00A884]"
    }, "+", g.points, " pts"));
  }))));
};
var ModelRatingBadges = function ModelRatingBadges(_ref44) {
  var quality = _ref44.quality,
    speed = _ref44.speed,
    _ref44$recommended = _ref44.recommended,
    recommended = _ref44$recommended === void 0 ? false : _ref44$recommended,
    _ref44$vision = _ref44.vision,
    vision = _ref44$vision === void 0 ? false : _ref44$vision,
    _ref44$fitsDevice = _ref44.fitsDevice,
    fitsDevice = _ref44$fitsDevice === void 0 ? true : _ref44$fitsDevice;
  var qKey = String(quality || '').toLowerCase();
  var sKey = String(speed || '').toLowerCase();
  var qualityCls = qKey === 'high' ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200' : qKey === 'medium' ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200';
  var speedCls = sKey === 'fast' ? 'bg-teal-100 text-teal-900 dark:bg-teal-950/80 dark:text-teal-200' : sKey === 'normal' ? 'bg-sky-100 text-sky-900 dark:bg-sky-950/80 dark:text-sky-200' : 'bg-rose-100 text-rose-900 dark:bg-rose-950/80 dark:text-rose-200';
  return React.createElement("div", {
    className: "flex items-center gap-1.5 flex-wrap"
  }, recommended && React.createElement("span", {
    className: "text-[11px] px-2 py-0.5 rounded-full bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] font-bold"
  }, "Recommended"), qKey && React.createElement("span", {
    className: "text-[11px] px-2 py-0.5 rounded-full font-semibold ".concat(qualityCls)
  }, "Quality: ", formatTierLabel(qKey)), sKey && React.createElement("span", {
    className: "text-[11px] px-2 py-0.5 rounded-full font-semibold ".concat(speedCls)
  }, "Speed: ", formatTierLabel(sKey)), vision && React.createElement("span", {
    className: "text-[11px] px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 dark:bg-cyan-950/80 dark:text-cyan-200 font-semibold"
  }, "Vision"), !fitsDevice && React.createElement("span", {
    className: "text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 font-semibold"
  }, "Heavy for device"));
};
function formatDeviceSummary(dev) {
  if (!dev) return '4 GB RAM · 4 cores · Balanced';
  var parts = ["".concat(dev.ramGB, " GB RAM")];
  if (typeof dev.availRamGB === 'number') parts.push("".concat(dev.availRamGB, " GB free"));
  parts.push("".concat(dev.cores, " cores"));
  if (dev.networkType && dev.networkType !== 'unknown') {
    parts.push(dev.networkType === 'wifi' ? 'Wi-Fi' : dev.networkType === 'cellular' ? 'Mobile Data' : 'Offline');
  }
  if (dev.tier) parts.push(formatTierLabel(dev.tier));
  return parts.join(' · ');
}
var SettingsModal = function SettingsModal(_ref45) {
  var _backendProvidersInfo;
  var isOpen = _ref45.isOpen,
    onClose = _ref45.onClose,
    tempTheme = _ref45.tempTheme,
    setTempTheme = _ref45.setTempTheme,
    tempMode = _ref45.tempMode,
    setTempMode = _ref45.setTempMode,
    tempBackendUrl = _ref45.tempBackendUrl,
    setTempBackendUrl = _ref45.setTempBackendUrl,
    tempAuthToken = _ref45.tempAuthToken,
    setTempAuthToken = _ref45.setTempAuthToken,
    tempApiProvider = _ref45.tempApiProvider,
    setTempApiProvider = _ref45.setTempApiProvider,
    tempPollinationsModel = _ref45.tempPollinationsModel,
    setTempPollinationsModel = _ref45.setTempPollinationsModel,
    tempGroqKey = _ref45.tempGroqKey,
    setTempGroqKey = _ref45.setTempGroqKey,
    tempGroqModel = _ref45.tempGroqModel,
    setTempGroqModel = _ref45.setTempGroqModel,
    tempOpenrouterKey = _ref45.tempOpenrouterKey,
    setTempOpenrouterKey = _ref45.setTempOpenrouterKey,
    tempOpenrouterModel = _ref45.tempOpenrouterModel,
    setTempOpenrouterModel = _ref45.setTempOpenrouterModel,
    tempOpencodeZenKey = _ref45.tempOpencodeZenKey,
    setTempOpencodeZenKey = _ref45.setTempOpencodeZenKey,
    tempOpencodeZenModel = _ref45.tempOpencodeZenModel,
    setTempOpencodeZenModel = _ref45.setTempOpencodeZenModel,
    tempNvidiaKey = _ref45.tempNvidiaKey,
    setTempNvidiaKey = _ref45.setTempNvidiaKey,
    tempNvidiaModel = _ref45.tempNvidiaModel,
    setTempNvidiaModel = _ref45.setTempNvidiaModel,
    tempThinkingMode = _ref45.tempThinkingMode,
    setTempThinkingMode = _ref45.setTempThinkingMode,
    backendProvidersInfo = _ref45.backendProvidersInfo,
    apiTestStatus = _ref45.apiTestStatus,
    onTestConnection = _ref45.onTestConnection,
    onOpenTinyAi = _ref45.onOpenTinyAi,
    tinyAiStatus = _ref45.tinyAiStatus,
    onOpenTinyTts = _ref45.onOpenTinyTts,
    tinyTtsStatus = _ref45.tinyTtsStatus,
    notifProps = _ref45.notifProps,
    _ref45$onTestIncoming = _ref45.onTestIncomingCall,
    onTestIncomingCall = _ref45$onTestIncoming === void 0 ? null : _ref45$onTestIncoming,
    onSave = _ref45.onSave;
  var deviceProfile = getSafeDeviceProfile();
  var formatModelOpt = function formatModelOpt(m, recId) {
    var parts = [];
    if (m.quality) parts.push(formatTierLabel(m.quality));
    if (m.speed) parts.push(formatTierLabel(m.speed));
    if (m.id === recId) parts.push('Recommended');
    return parts.length > 0 ? "".concat(m.label, " \u2014 ").concat(parts.join(' · ')) : m.label;
  };
  var renderModelRecommendation = function renderModelRecommendation(providerId, selectedModelId, onSelectModel) {
    var def = FREE_PROVIDERS[providerId];
    if (!def) return null;
    var rec = recommendCloudModel(providerId, deviceProfile, {
      needsVision: providerId === 'nvidia',
      preferReasoning: tempThinkingMode
    });
    var selected = def.models.find(function (m) {
      return m.id === selectedModelId;
    }) || def.models[0];
    var recId = rec.model ? rec.model.id : '';
    var isRecSelected = Boolean(selected && recId && selected.id === recId);
    return React.createElement("div", {
      className: "space-y-2 pt-1"
    }, selected && React.createElement(ModelRatingBadges, {
      quality: selected.quality,
      speed: selected.speed,
      recommended: isRecSelected,
      vision: Boolean(selected.vision)
    }), rec.model && !isRecSelected && React.createElement("div", {
      className: "flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/80 dark:bg-[#111B21]/60 border border-slate-200 dark:border-[#2A3942]"
    }, React.createElement("p", {
      className: "text-[11px] text-[#3B4A54] dark:text-[#D1D7DB] min-w-0"
    }, "Suggested for this device: ", React.createElement("span", {
      className: "font-bold text-[#111B21] dark:text-[#E9EDEF]"
    }, rec.model.label), " (", rec.reason, ")"), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return onSelectModel(rec.model.id);
      },
      className: "shrink-0 min-h-[44px] px-3 rounded-lg bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[11px] font-bold btn-press"
    }, "Use Recommended")));
  };
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "settings-modal-title",
    maxWidth: "max-w-lg"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "settings-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Settings & Free AI"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Local Server, Direct Cloud (APK), or Offline Brain \xB7 v3.1.2")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close settings"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", null, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-[#3B4A54] dark:text-[#D1D7DB] block mb-1.5"
  }, "Theme"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5 bg-[#F0F2F5] dark:bg-[#202C33] p-1 rounded-xl"
  }, ['light', 'dark'].map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      onClick: function onClick() {
        return setTempTheme(t);
      },
      className: "min-h-[42px] rounded-lg text-xs font-bold capitalize btn-press ".concat(tempTheme === t ? 'bg-white dark:bg-[#00A884] text-[#008069] dark:text-[#0B141A] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]')
    }, t, " Mode");
  }))), React.createElement("div", null, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-[#3B4A54] dark:text-[#D1D7DB] block mb-1.5"
  }, "Execution Mode"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5 bg-[#F0F2F5] dark:bg-[#202C33] p-1 rounded-xl"
  }, [{
    id: 'direct',
    label: 'Direct Cloud'
  }, {
    id: 'tiny_local',
    label: 'Tiny AI (10M–500M)'
  }, {
    id: 'backend',
    label: 'Local Server'
  }, {
    id: 'local',
    label: 'Offline Rules'
  }].map(function (m) {
    return React.createElement("button", {
      key: m.id,
      type: "button",
      onClick: function onClick() {
        return setTempMode(m.id);
      },
      className: "min-h-[42px] px-2 rounded-lg text-xs font-bold btn-press ".concat(tempMode === m.id ? 'bg-white dark:bg-[#00A884] text-[#008069] dark:text-[#0B141A] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]')
    }, m.label);
  }))), tempMode === 'tiny_local' && React.createElement("div", {
    className: "p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", null, React.createElement("p", {
    className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]"
  }, "On-Device Tiny GGUF Engine"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Active: ".concat(tinyAiStatus.name) : tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.savedUrl ? 'Cached model available — tap to load' : 'Download a 10M–500M model inside APK'))), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyAi,
    className: "w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "download",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Open Tiny AI Model Downloader"))), tempMode === 'backend' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-backend-url",
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block mb-1"
  }, "FastAPI Server URL"), React.createElement("input", {
    id: "cfg-backend-url",
    type: "url",
    value: tempBackendUrl,
    onChange: function onChange(e) {
      return setTempBackendUrl(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  })), React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-auth-token",
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block mb-1"
  }, "Server Auth Token (Optional for LAN)"), React.createElement("input", {
    id: "cfg-auth-token",
    type: "password",
    value: tempAuthToken || '',
    onChange: function onChange(e) {
      return setTempAuthToken && setTempAuthToken(e.target.value);
    },
    placeholder: "APP_AUTH_TOKEN if set on server",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }))), (tempMode === 'direct' || tempMode === 'backend') && React.createElement("div", {
    className: "space-y-3 p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942]"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2 flex-wrap"
  }, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884] block"
  }, "Free API Provider"), React.createElement("span", {
    className: "text-[11px] font-medium px-2 py-0.5 rounded-full bg-white dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] border border-slate-200 dark:border-[#2A3942]"
  }, formatDeviceSummary(deviceProfile))), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5"
  }, Object.values(FREE_PROVIDERS).map(function (p) {
    var pHealth = backendProvidersInfo && backendProvidersInfo.health && backendProvidersInfo.health[p.id];
    var cooling = Boolean(tempMode === 'backend' && pHealth && pHealth.cooldown_sec > 0);
    return React.createElement("button", {
      key: p.id,
      type: "button",
      onClick: function onClick() {
        return setTempApiProvider(p.id);
      },
      className: "min-h-[46px] px-3 py-2 rounded-xl border text-left btn-press ".concat(tempApiProvider === p.id ? 'border-[#008069] dark:border-[#00A884] bg-white dark:bg-[#005C4B] text-[#008069] dark:text-[#E9EDEF] shadow-sm' : 'border-slate-200 dark:border-[#2A3942] text-[#111B21] dark:text-[#D1D7DB] hover:bg-white/60 dark:hover:bg-[#2A3942]/60')
    }, React.createElement("div", {
      className: "text-xs font-bold flex items-center justify-between gap-1"
    }, React.createElement("span", null, p.name), cooling && React.createElement("span", {
      className: "text-[10px] font-bold text-amber-800 dark:text-amber-300"
    }, "Cooldown")), React.createElement("div", {
      className: "text-[11px] opacity-85"
    }, p.badge));
  })), tempApiProvider === 'pollinations' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("p", {
    className: "text-xs text-emerald-800 dark:text-emerald-300 font-medium"
  }, "Keyless free AI \u2014 works inside the Android APK without configuring an API key."), React.createElement("label", {
    htmlFor: "cfg-poll-model",
    className: "text-xs font-semibold block"
  }, "Pollinations Model"), React.createElement("select", {
    id: "cfg-poll-model",
    value: tempPollinationsModel,
    onChange: function onChange(e) {
      return setTempPollinationsModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }, FREE_PROVIDERS.pollinations.models.map(function (m) {
    var _recommendCloudModel$;
    var recId = ((_recommendCloudModel$ = recommendCloudModel('pollinations', deviceProfile, {
      preferReasoning: tempThinkingMode
    }).model) === null || _recommendCloudModel$ === void 0 ? void 0 : _recommendCloudModel$.id) || '';
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, formatModelOpt(m, recId));
  })), renderModelRecommendation('pollinations', tempPollinationsModel, setTempPollinationsModel)), tempApiProvider === 'groq' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("label", {
    htmlFor: "cfg-groq-key",
    className: "text-xs font-semibold block"
  }, "Groq API Key ", backendProvidersInfo !== null && backendProvidersInfo !== void 0 && (_backendProvidersInfo = backendProvidersInfo.configured) !== null && _backendProvidersInfo !== void 0 && _backendProvidersInfo.groq && tempMode === 'backend' ? '(Configured on server)' : ''), React.createElement("input", {
    id: "cfg-groq-key",
    type: "password",
    value: tempGroqKey,
    onChange: function onChange(e) {
      return setTempGroqKey(e.target.value);
    },
    placeholder: "gsk_...",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }), React.createElement("label", {
    htmlFor: "cfg-groq-model",
    className: "text-xs font-semibold block"
  }, "Groq Model"), React.createElement("select", {
    id: "cfg-groq-model",
    value: tempGroqModel,
    onChange: function onChange(e) {
      return setTempGroqModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }, FREE_PROVIDERS.groq.models.map(function (m) {
    var _recommendCloudModel$2;
    var recId = ((_recommendCloudModel$2 = recommendCloudModel('groq', deviceProfile, {
      preferReasoning: tempThinkingMode
    }).model) === null || _recommendCloudModel$2 === void 0 ? void 0 : _recommendCloudModel$2.id) || '';
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, formatModelOpt(m, recId));
  })), renderModelRecommendation('groq', tempGroqModel, setTempGroqModel)), tempApiProvider === 'openrouter' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("label", {
    htmlFor: "cfg-or-key",
    className: "text-xs font-semibold block"
  }, "OpenRouter API Key"), React.createElement("input", {
    id: "cfg-or-key",
    type: "password",
    value: tempOpenrouterKey,
    onChange: function onChange(e) {
      return setTempOpenrouterKey(e.target.value);
    },
    placeholder: "sk-or-...",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }), React.createElement("label", {
    htmlFor: "cfg-or-model",
    className: "text-xs font-semibold block"
  }, "OpenRouter Free Model"), React.createElement("select", {
    id: "cfg-or-model",
    value: tempOpenrouterModel,
    onChange: function onChange(e) {
      return setTempOpenrouterModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }, FREE_PROVIDERS.openrouter.models.map(function (m) {
    var _recommendCloudModel$3;
    var recId = ((_recommendCloudModel$3 = recommendCloudModel('openrouter', deviceProfile, {
      preferReasoning: tempThinkingMode
    }).model) === null || _recommendCloudModel$3 === void 0 ? void 0 : _recommendCloudModel$3.id) || '';
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, formatModelOpt(m, recId));
  })), renderModelRecommendation('openrouter', tempOpenrouterModel, setTempOpenrouterModel)), tempApiProvider === 'opencode_zen' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("label", {
    htmlFor: "cfg-oc-key",
    className: "text-xs font-semibold block"
  }, "OpenCode Zen API Key"), React.createElement("input", {
    id: "cfg-oc-key",
    type: "password",
    value: tempOpencodeZenKey,
    onChange: function onChange(e) {
      return setTempOpencodeZenKey(e.target.value);
    },
    placeholder: "oc_...",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }), React.createElement("label", {
    htmlFor: "cfg-oc-model",
    className: "text-xs font-semibold block"
  }, "OpenCode Zen Free Model"), React.createElement("select", {
    id: "cfg-oc-model",
    value: tempOpencodeZenModel,
    onChange: function onChange(e) {
      return setTempOpencodeZenModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }, FREE_PROVIDERS.opencode_zen.models.map(function (m) {
    var _recommendCloudModel$4;
    var recId = ((_recommendCloudModel$4 = recommendCloudModel('opencode_zen', deviceProfile, {
      preferReasoning: tempThinkingMode
    }).model) === null || _recommendCloudModel$4 === void 0 ? void 0 : _recommendCloudModel$4.id) || '';
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, formatModelOpt(m, recId));
  })), renderModelRecommendation('opencode_zen', tempOpencodeZenModel, setTempOpencodeZenModel)), tempApiProvider === 'nvidia' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("label", {
    htmlFor: "cfg-nvidia-key",
    className: "text-xs font-semibold block"
  }, "NVIDIA API Key"), React.createElement("input", {
    id: "cfg-nvidia-key",
    type: "password",
    value: tempNvidiaKey,
    onChange: function onChange(e) {
      return setTempNvidiaKey(e.target.value);
    },
    placeholder: "nvapi-...",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }), React.createElement("label", {
    htmlFor: "cfg-nvidia-model",
    className: "text-xs font-semibold block"
  }, "NVIDIA Vision Model"), React.createElement("select", {
    id: "cfg-nvidia-model",
    value: tempNvidiaModel,
    onChange: function onChange(e) {
      return setTempNvidiaModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  }, FREE_PROVIDERS.nvidia.models.map(function (m) {
    var _recommendCloudModel$5;
    var recId = ((_recommendCloudModel$5 = recommendCloudModel('nvidia', deviceProfile, {
      needsVision: true,
      preferReasoning: tempThinkingMode
    }).model) === null || _recommendCloudModel$5 === void 0 ? void 0 : _recommendCloudModel$5.id) || '';
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, formatModelOpt(m, recId));
  })), renderModelRecommendation('nvidia', tempNvidiaModel, setTempNvidiaModel), React.createElement("p", {
    className: "text-xs text-cyan-700 dark:text-cyan-300 font-medium"
  }, "Auto-selected for video calls & image sharing (Nemotron 3.5 Super VL)")), React.createElement("div", {
    className: "flex items-center justify-between pt-1"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Deep Reasoning Mode"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": tempThinkingMode,
    onClick: function onClick() {
      return setTempThinkingMode(!tempThinkingMode);
    },
    "aria-label": "Toggle thinking mode",
    className: "w-12 h-7 rounded-full p-1 transition-colors ".concat(tempThinkingMode ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(tempThinkingMode ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "pt-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onTestConnection,
    className: "w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] btn-press"
  }, "Test Connection"), apiTestStatus && React.createElement("p", {
    role: "status",
    className: "mt-1.5 text-xs font-medium ".concat(apiTestStatus.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300')
  }, apiTestStatus.msg))), React.createElement("div", {
    className: "p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", null, React.createElement("p", {
    className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Offline Voice Models (Tiny TTS)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Active offline voice: ".concat(tinyTtsStatus.name) : 'Hindi, Hinglish & English neural voices with device recommender'))), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyTts,
    className: "w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "volume2",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Manage Offline Voice Models (6 Variants)"))), notifProps && notifProps.prefs && React.createElement("div", {
    className: "p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-3"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", null, React.createElement("p", {
    className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Notifications & Auto-Messages"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, notifProps.permState === 'granted' ? 'Alerts enabled · replies work from shade' : notifProps.permState === 'denied' ? 'Blocked in system/browser settings' : notifProps.permState === 'unsupported' ? 'Notifications unsupported on this device' : 'Allow alerts for replies & check-ins')), notifProps.permState !== 'granted' && notifProps.permState !== 'unsupported' && React.createElement("button", {
    type: "button",
    onClick: notifProps.requestPermission,
    className: "min-h-[40px] px-3 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold shrink-0 btn-press"
  }, "Enable")), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "WhatsApp-Style Notifications"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.enabled,
    "aria-label": "Toggle WhatsApp-style notifications",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        enabled: !notifProps.prefs.enabled
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.enabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.enabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Auto-Messages (Khud se msg)"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.autoMsgEnabled,
    "aria-label": "Toggle proactive auto-messages",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        autoMsgEnabled: !notifProps.prefs.autoMsgEnabled
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.autoMsgEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.autoMsgEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-notif-interval",
    className: "text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]"
  }, "Check-in Frequency"), React.createElement("select", {
    id: "cfg-notif-interval",
    value: notifProps.prefs.intervalMin,
    onChange: function onChange(e) {
      return notifProps.updatePrefs({
        intervalMin: Number(e.target.value) || 0
      });
    },
    className: "w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
  }, NOTIF_INTERVAL_OPTIONS.map(function (opt) {
    return React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Notification Sound"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.sound,
    "aria-label": "Toggle notification sound",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        sound: !notifProps.prefs.sound
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.sound ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.sound ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Respect Sleep Hours (1 AM \u2013 5 AM IST)"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.quietHours,
    "aria-label": "Respect Delhi sleep hours",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        quietHours: !notifProps.prefs.quietHours
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.quietHours ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.quietHours ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "border-t border-slate-200 dark:border-[#2A3942] pt-3 space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Auto Voice Calls (Opt-in)"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.autoCallEnabled,
    "aria-label": "Toggle auto voice calls",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        autoCallEnabled: !notifProps.prefs.autoCallEnabled
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.autoCallEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.autoCallEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-call-interval",
    className: "text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]"
  }, "Call After Idle"), React.createElement("select", {
    id: "cfg-call-interval",
    value: notifProps.prefs.callIntervalMin,
    onChange: function onChange(e) {
      return notifProps.updatePrefs({
        callIntervalMin: Number(e.target.value) || 0
      });
    },
    className: "w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
  }, CALL_INTERVAL_OPTIONS.map(function (opt) {
    return React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Morning Check-In Call (IST)"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.morningCallEnabled,
    "aria-label": "Toggle morning check-in call",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        morningCallEnabled: !notifProps.prefs.morningCallEnabled
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.morningCallEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.morningCallEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Auto-Call When Asked in Chat"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!notifProps.prefs.callFromChatEnabled,
    "aria-label": "Toggle auto-call from chat",
    onClick: function onClick() {
      return notifProps.updatePrefs({
        callFromChatEnabled: !notifProps.prefs.callFromChatEnabled
      });
    },
    className: "w-12 h-7 rounded-full p-1 transition-colors shrink-0 ".concat(notifProps.prefs.callFromChatEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(notifProps.prefs.callFromChatEnabled ? 'translate-x-5' : 'translate-x-0')
  })))), React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, React.createElement("button", {
    type: "button",
    onClick: notifProps.sendTestNotification,
    className: "w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "send",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Send Test Notification")), onTestIncomingCall && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      onClose();
      onTestIncomingCall();
    },
    className: "w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Test Incoming Call"))))), React.createElement("div", {
    className: "flex gap-2 pt-4 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-xs font-bold btn-press"
  }, "Cancel"), React.createElement("button", {
    type: "button",
    onClick: onSave,
    className: "flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold shadow-sm btn-press"
  }, "Save Settings")));
};
var EditProfileModal = function EditProfileModal(_ref46) {
  var isOpen = _ref46.isOpen,
    onClose = _ref46.onClose,
    tempCompanionAvatar = _ref46.tempCompanionAvatar,
    setTempCompanionAvatar = _ref46.setTempCompanionAvatar,
    tempCompanionName = _ref46.tempCompanionName,
    setTempCompanionName = _ref46.setTempCompanionName,
    tempCompanionBio = _ref46.tempCompanionBio,
    setTempCompanionBio = _ref46.setTempCompanionBio,
    tempUserName = _ref46.tempUserName,
    setTempUserName = _ref46.setTempUserName,
    tempUserBio = _ref46.tempUserBio,
    setTempUserBio = _ref46.setTempUserBio,
    onSave = _ref46.onSave;
  var _useState117 = useState(''),
    _useState118 = _slicedToArray(_useState117, 2),
    avatarError = _useState118[0],
    setAvatarError = _useState118[1];
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "profile-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("h2", {
    id: "profile-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Edit Profiles"), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close edit profile"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-3 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", {
    className: "flex flex-col items-center gap-1.5"
  }, React.createElement("label", {
    className: "relative cursor-pointer"
  }, React.createElement("div", {
    className: "w-20 h-20 rounded-full overflow-hidden border-2 border-[#008069] dark:border-[#00A884]"
  }, React.createElement("img", {
    src: tempCompanionAvatar || 'sofia_icon.png',
    alt: "Companion avatar",
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_icon.png';
    },
    className: "w-full h-full object-cover"
  })), React.createElement("input", {
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: function () {
      var _ref47 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee17(e) {
        var _e$target$files;
        var f, compressed;
        return _regeneratorRuntime().wrap(function _callee17$(_context17) {
          while (1) switch (_context17.prev = _context17.next) {
            case 0:
              f = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
              if (f) {
                _context17.next = 3;
                break;
              }
              return _context17.abrupt("return");
            case 3:
              setAvatarError('');
              _context17.prev = 4;
              _context17.next = 7;
              return compressImageFile(f, 256);
            case 7:
              compressed = _context17.sent;
              if (compressed) {
                _context17.next = 10;
                break;
              }
              throw new Error('Image too large — choose a smaller photo.');
            case 10:
              setTempCompanionAvatar(compressed);
              _context17.next = 16;
              break;
            case 13:
              _context17.prev = 13;
              _context17.t0 = _context17["catch"](4);
              setAvatarError((_context17.t0 === null || _context17.t0 === void 0 ? void 0 : _context17.t0.message) || 'Could not load image.');
            case 16:
              _context17.prev = 16;
              e.target.value = '';
              return _context17.finish(16);
            case 19:
            case "end":
              return _context17.stop();
          }
        }, _callee17, null, [[4, 13, 16, 19]]);
      }));
      return function (_x9) {
        return _ref47.apply(this, arguments);
      };
    }()
  })), React.createElement("span", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Tap avatar to change photo"), avatarError && React.createElement("p", {
    role: "alert",
    className: "text-xs text-red-700 dark:text-red-300"
  }, avatarError)), React.createElement("div", null, React.createElement("label", {
    htmlFor: "prof-partner-name",
    className: "text-xs font-bold block mb-1"
  }, "Partner Name"), React.createElement("input", {
    id: "prof-partner-name",
    type: "text",
    value: tempCompanionName || '',
    onChange: function onChange(e) {
      return setTempCompanionName(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
  })), React.createElement("div", null, React.createElement("label", {
    htmlFor: "prof-partner-bio",
    className: "text-xs font-bold block mb-1"
  }, "Partner Bio"), React.createElement("textarea", {
    id: "prof-partner-bio",
    rows: "2",
    value: tempCompanionBio || '',
    onChange: function onChange(e) {
      return setTempCompanionBio(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] resize-none"
  })), React.createElement("div", null, React.createElement("label", {
    htmlFor: "prof-user-name",
    className: "text-xs font-bold block mb-1"
  }, "Your Name"), React.createElement("input", {
    id: "prof-user-name",
    type: "text",
    value: tempUserName || '',
    onChange: function onChange(e) {
      return setTempUserName(e.target.value);
    },
    placeholder: "What should they call you?",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  })), React.createElement("div", null, React.createElement("label", {
    htmlFor: "prof-user-bio",
    className: "text-xs font-bold block mb-1"
  }, "About You"), React.createElement("textarea", {
    id: "prof-user-bio",
    rows: "2",
    value: tempUserBio || '',
    onChange: function onChange(e) {
      return setTempUserBio(e.target.value);
    },
    placeholder: "Your hobbies, daily routine, likes...",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2] resize-none"
  }))), React.createElement("div", {
    className: "flex gap-2 pt-4 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-xs font-bold btn-press"
  }, "Cancel"), React.createElement("button", {
    type: "button",
    onClick: onSave,
    className: "flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press"
  }, "Save Profile")));
};
var CallOverlayModal = function CallOverlayModal(_ref48) {
  var activeCall = _ref48.activeCall,
    companionAvatar = _ref48.companionAvatar,
    companionName = _ref48.companionName,
    _ref48$mascotCharacte = _ref48.mascotCharacterId,
    mascotCharacterId = _ref48$mascotCharacte === void 0 ? 'sofia' : _ref48$mascotCharacte,
    _ref48$videoCallOutfi = _ref48.videoCallOutfitId,
    videoCallOutfitId = _ref48$videoCallOutfi === void 0 ? 'casual' : _ref48$videoCallOutfi,
    _ref48$customModelUrl = _ref48.customModelUrl,
    customModelUrl = _ref48$customModelUrl === void 0 ? '' : _ref48$customModelUrl,
    _ref48$onChangeMascot = _ref48.onChangeMascotCharacter,
    onChangeMascotCharacter = _ref48$onChangeMascot === void 0 ? null : _ref48$onChangeMascot,
    _ref48$onChangeVideoC = _ref48.onChangeVideoCallOutfit,
    onChangeVideoCallOutfit = _ref48$onChangeVideoC === void 0 ? null : _ref48$onChangeVideoC,
    _ref48$moodVal = _ref48.moodVal,
    moodVal = _ref48$moodVal === void 0 ? 0 : _ref48$moodVal,
    _ref48$ferResult = _ref48.ferResult,
    ferResult = _ref48$ferResult === void 0 ? null : _ref48$ferResult,
    callStatus = _ref48.callStatus,
    _ref48$callDirection = _ref48.callDirection,
    callDirection = _ref48$callDirection === void 0 ? 'outgoing' : _ref48$callDirection,
    _ref48$callReason = _ref48.callReason,
    callReason = _ref48$callReason === void 0 ? '' : _ref48$callReason,
    callPhase = _ref48.callPhase,
    callTime = _ref48.callTime,
    isMuted = _ref48.isMuted,
    speakerOn = _ref48.speakerOn,
    videoOn = _ref48.videoOn,
    micLevel = _ref48.micLevel,
    liveTranscript = _ref48.liveTranscript,
    companionLine = _ref48.companionLine,
    speechAvailable = _ref48.speechAvailable,
    speechStatusMsg = _ref48.speechStatusMsg,
    speechLang = _ref48.speechLang,
    onChangeSpeechLang = _ref48.onChangeSpeechLang,
    onTapOrb = _ref48.onTapOrb,
    callVideoRef = _ref48.callVideoRef,
    onCaptureVideoFrame = _ref48.onCaptureVideoFrame,
    onToggleMute = _ref48.onToggleMute,
    onToggleSpeaker = _ref48.onToggleSpeaker,
    onToggleVideo = _ref48.onToggleVideo,
    onSendCallText = _ref48.onSendCallText,
    _ref48$onAnswerCall = _ref48.onAnswerCall,
    onAnswerCall = _ref48$onAnswerCall === void 0 ? null : _ref48$onAnswerCall,
    _ref48$onDeclineCall = _ref48.onDeclineCall,
    onDeclineCall = _ref48$onDeclineCall === void 0 ? null : _ref48$onDeclineCall,
    onEndCall = _ref48.onEndCall;
  var _useState119 = useState(''),
    _useState120 = _slicedToArray(_useState119, 2),
    quickSay = _useState120[0],
    setQuickSay = _useState120[1];
  var _useState121 = useState(false),
    _useState122 = _slicedToArray(_useState121, 2),
    showQuickText = _useState122[0],
    setShowQuickText = _useState122[1];
  var callPanelRef = useRef(null);
  var dismissCall = callStatus === 'Incoming' && onDeclineCall ? function () {
    return onDeclineCall({
      sendMissed: false
    });
  } : onEndCall;
  useFocusTrap(!!activeCall, callPanelRef, dismissCall);
  if (!activeCall) return null;
  var isVideoMode = activeCall === 'Video';
  var isIncoming = callStatus === 'Incoming';
  var formatted = "".concat(String(Math.floor(callTime / 60)).padStart(2, '0'), ":").concat(String(callTime % 60).padStart(2, '0'));
  var phaseLabel = isIncoming ? callReason || (isVideoMode ? 'Incoming video call' : 'Incoming voice call') : callStatus !== 'Connected' ? callStatus : callPhase === 'speaking' ? "".concat(companionName, " speaking \xB7 tap to interrupt") : callPhase === 'thinking' ? "".concat(companionName, " thinking...") : callPhase === 'muted' ? 'Microphone muted' : callPhase === 'permission_needed' ? 'Mic permission needed · tap orb' : callPhase === 'unavailable' ? 'Voice mic unavailable · type below' : callPhase === 'paused' ? 'Listening paused · tap orb to speak' : 'Listening... speak naturally';
  var orbRingClass = callStatus !== 'Connected' ? 'border-white/30' : callPhase === 'speaking' ? 'border-[#00A884] scale-105 shadow-[0_0_28px_rgba(0,168,132,0.5)]' : callPhase === 'listening' ? 'border-[#53BDEB] shadow-[0_0_28px_rgba(83,189,235,0.4)]' : callPhase === 'permission_needed' || callPhase === 'unavailable' || callPhase === 'paused' ? 'border-amber-400 border-dashed' : 'border-white/30';
  var handleQuickSend = function handleQuickSend() {
    var clean = quickSay.trim();
    if (!clean) return;
    setQuickSay('');
    var isVideoCall = activeCall === 'Video';
    var imageBase64 = isVideoCall && onCaptureVideoFrame ? onCaptureVideoFrame() : null;
    onSendCallText(clean, {
      isVideoCall: isVideoCall,
      imageBase64: imageBase64
    });
  };
  return React.createElement("div", {
    ref: callPanelRef,
    tabIndex: -1,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "".concat(companionName, " ").concat(activeCall, " call"),
    className: "fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#0B141A] via-[#111B21] to-[#0B141A] text-[#E9EDEF] ".concat(isVideoMode ? 'p-0' : 'p-5 sm:p-6', " animate-fade-in"),
    style: isVideoMode ? undefined : {
      paddingTop: 'calc(1.5rem + env(safe-area-inset-top, 0px))',
      paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))'
    }
  }, isVideoMode && React.createElement("div", {
    className: "absolute inset-0 z-0"
  }, React.createElement(VideoCallCompanionStage, {
    characterId: mascotCharacterId,
    outfitId: videoCallOutfitId,
    customModelUrl: customModelUrl,
    onChangeCharacter: onChangeMascotCharacter,
    onChangeOutfit: onChangeVideoCallOutfit,
    callStatus: callStatus,
    callPhase: callPhase,
    companionLine: companionLine,
    liveTranscript: liveTranscript,
    moodVal: moodVal,
    ferResult: ferResult,
    onTapCharacter: callStatus === 'Connected' && callPhase === 'speaking' ? onTapOrb : null
  })), React.createElement("div", {
    className: "relative z-20 w-full flex items-start justify-between gap-2 ".concat(isVideoMode ? 'px-4 pt-3' : 'max-w-md'),
    style: isVideoMode ? {
      paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))'
    } : undefined
  }, React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 text-left"
  }, React.createElement("span", {
    className: "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[#D9FDD3] font-semibold"
  }, React.createElement("span", {
    className: "w-2 h-2 rounded-full ".concat(callStatus === 'Connected' ? 'bg-[#00A884]' : 'bg-amber-400 animate-pulse')
  }), React.createElement("span", null, isIncoming ? "Incoming ".concat(activeCall, " Call") : "".concat(activeCall, " Call \xB7 ").concat(callStatus === 'Connected' ? formatted : 'Ringing'))), React.createElement("div", {
    className: "inline-flex rounded-full bg-black/45 backdrop-blur-md border border-white/10 p-0.5",
    role: "group",
    "aria-label": "Speech language"
  }, SPEECH_LANG_OPTIONS.map(function (opt) {
    return React.createElement("button", {
      key: opt.id,
      type: "button",
      onClick: function onClick() {
        return onChangeSpeechLang(opt.id);
      },
      className: "px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ".concat(speechLang === opt.id ? 'bg-[#00A884] text-[#0B141A]' : 'text-white/75 hover:text-white')
    }, opt.label);
  }))), videoOn && React.createElement("div", {
    className: "w-24 h-32 rounded-2xl overflow-hidden border-2 border-white/30 bg-black shadow-xl shrink-0"
  }, React.createElement("video", {
    ref: callVideoRef,
    playsInline: true,
    muted: true,
    autoPlay: true,
    className: "w-full h-full object-cover scale-x-[-1]"
  }))), React.createElement("div", {
    className: "relative z-20 flex flex-col items-center max-w-md w-full text-center ".concat(isVideoMode ? 'mt-auto px-4 pb-2 space-y-2 pointer-events-none' : 'space-y-4 my-auto')
  }, !isVideoMode && React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    onClick: onTapOrb,
    disabled: callStatus !== 'Connected' || callPhase === 'thinking',
    "aria-label": callPhase === 'speaking' ? "Interrupt ".concat(companionName, " and speak") : 'Tap to speak or resume microphone',
    className: "relative rounded-full focus-visible:ring-2 focus-visible:ring-emerald-400 btn-press"
  }, React.createElement("div", {
    className: "w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 transition-all ".concat(orbRingClass)
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_icon.png',
    alt: companionName,
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_icon.png';
    },
    className: "w-full h-full object-cover"
  })), (callStatus !== 'Connected' || callPhase === 'speaking' || callPhase === 'listening') && React.createElement("div", {
    className: "absolute inset-0 rounded-full ring-pulse",
    "aria-hidden": "true"
  })), React.createElement("div", null, React.createElement("h2", {
    className: "font-heading font-bold text-2xl"
  }, companionName), React.createElement("p", {
    className: "text-xs mt-1 font-medium ".concat(callPhase === 'listening' ? 'text-emerald-300' : callPhase === 'permission_needed' || callPhase === 'unavailable' || callPhase === 'paused' ? 'text-amber-300' : 'text-plum-200')
  }, phaseLabel)), React.createElement("div", {
    className: "flex items-end justify-center gap-1 h-7",
    "aria-hidden": "true"
  }, [35, 62, 85, 50, 92, 68, 40].map(function (base, idx) {
    var boost = callPhase === 'speaking' ? base : callPhase === 'listening' ? Math.max(20, Math.min(100, base * 0.38 + micLevel * 0.72)) : 18;
    return React.createElement("span", {
      key: idx,
      className: "w-1.5 rounded-full transition-all duration-150 ".concat(callPhase === 'speaking' ? 'bg-[#00A884] waveform-bar-active' : callPhase === 'listening' ? 'bg-[#53BDEB]' : 'bg-white/25'),
      style: {
        height: "".concat(boost, "%"),
        animationDelay: "".concat(idx * 0.08, "s")
      }
    });
  }))), React.createElement("div", {
    className: "w-full space-y-1.5 ".concat(isVideoMode ? '' : 'min-h-[76px]')
  }, isVideoMode && React.createElement("div", {
    className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-emerald-300"
  }, React.createElement("span", null, phaseLabel)), companionLine && React.createElement("div", {
    className: "rounded-2xl px-4 py-2 text-sm text-white/95 leading-snug ".concat(isVideoMode ? 'bg-black/60 backdrop-blur-md border border-white/15 shadow-lg' : 'bg-white/10 border border-white/15 py-2.5')
  }, companionLine), liveTranscript && React.createElement("p", {
    className: "text-xs text-emerald-300/95 px-2 leading-snug drop-shadow"
  }, "You: \"", liveTranscript, "\""), speechStatusMsg && React.createElement("p", {
    className: "text-[11px] text-amber-200/90 bg-amber-500/20 backdrop-blur-md border border-amber-400/25 rounded-xl px-3 py-1.5"
  }, speechStatusMsg)), callStatus === 'Connected' && React.createElement("div", {
    className: "w-full space-y-1.5 pt-1 ".concat(isVideoMode ? 'pointer-events-auto' : '')
  }, !speechAvailable && React.createElement("p", {
    className: "text-[11px] text-white/70"
  }, "Quick lines & text still trigger voice replies:"), React.createElement("div", {
    className: "flex flex-wrap justify-center gap-1.5"
  }, ['Hey babe', 'Miss me?', 'Kya chal raha hai?', 'Love you'].map(function (chip) {
    return React.createElement("button", {
      key: chip,
      type: "button",
      onClick: function onClick() {
        var isVideoCall = activeCall === 'Video';
        var imageBase64 = isVideoCall && onCaptureVideoFrame ? onCaptureVideoFrame() : null;
        onSendCallText(chip, {
          isVideoCall: isVideoCall,
          imageBase64: imageBase64
        });
      },
      className: "px-3 py-1 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 text-xs font-medium text-white/95 btn-press"
    }, chip);
  }), isVideoMode && speechAvailable && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowQuickText(function (v) {
        return !v;
      });
    },
    "aria-expanded": showQuickText,
    className: "px-3 py-1 rounded-full border backdrop-blur-md text-xs font-semibold btn-press ".concat(showQuickText ? 'bg-[#00A884] text-[#0B141A] border-[#06CF9C]' : 'bg-black/45 text-white/90 border-white/20 hover:bg-black/65')
  }, showQuickText ? 'Hide Keyboard' : 'Type...')), (!isVideoMode || !speechAvailable || showQuickText) && React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("input", {
    type: "text",
    value: quickSay,
    onChange: function onChange(e) {
      return setQuickSay(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') handleQuickSend();
    },
    placeholder: "Type to say during call...",
    "aria-label": "Speak line during call",
    className: "flex-1 text-base sm:text-xs px-3.5 py-2 rounded-full bg-[#202C33]/90 backdrop-blur-md border border-white/15 text-[#E9EDEF] placeholder-[#98A8B2] outline-none focus:border-[#00A884]"
  }), React.createElement("button", {
    type: "button",
    disabled: !quickSay.trim(),
    onClick: handleQuickSend,
    "aria-label": "Send spoken line",
    className: "touch-target rounded-full bg-[#00A884] hover:bg-[#06CF9C] text-[#0B141A] flex items-center justify-center disabled:opacity-40 btn-press"
  }, React.createElement(Icon, {
    name: "send",
    className: "w-4 h-4"
  }))))), React.createElement("div", {
    className: "relative z-20 ".concat(isVideoMode ? 'w-full flex justify-center pb-4 pt-2 bg-gradient-to-t from-black/75 via-black/35 to-transparent' : ''),
    style: isVideoMode ? {
      paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))'
    } : undefined
  }, isIncoming ? React.createElement("div", {
    className: "flex items-center justify-center gap-6 pt-3"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onDeclineCall ? onDeclineCall({
        sendMissed: false
      }) : onEndCall();
    },
    "aria-label": "Decline call",
    className: "flex flex-col items-center gap-1.5 btn-press"
  }, React.createElement("span", {
    className: "w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg"
  }, React.createElement(Icon, {
    name: "phoneOff",
    className: "w-7 h-7"
  })), React.createElement("span", {
    className: "text-xs font-semibold text-white/90"
  }, "Decline")), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onDeclineCall ? onDeclineCall({
        sendMissed: false,
        openMessage: true
      }) : onEndCall();
    },
    "aria-label": "Message instead",
    className: "flex flex-col items-center gap-1.5 btn-press"
  }, React.createElement("span", {
    className: "w-14 h-14 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center"
  }, React.createElement(Icon, {
    name: "message",
    className: "w-6 h-6"
  })), React.createElement("span", {
    className: "text-xs font-semibold text-white/85"
  }, "Message")), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onAnswerCall && onAnswerCall();
    },
    "aria-label": "Answer call",
    className: "flex flex-col items-center gap-1.5 btn-press"
  }, React.createElement("span", {
    className: "w-16 h-16 rounded-full bg-[#00A884] hover:bg-[#06CF9C] text-[#0B141A] flex items-center justify-center shadow-lg animate-pulse"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-7 h-7"
  })), React.createElement("span", {
    className: "text-xs font-semibold text-emerald-300"
  }, "Answer"))) : React.createElement("div", {
    className: "flex items-center justify-center gap-4 pt-3"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleMute,
    "aria-pressed": isMuted,
    "aria-label": isMuted ? 'Unmute microphone' : 'Mute microphone',
    className: "w-12 h-12 rounded-full border flex items-center justify-center btn-press ".concat(isMuted ? 'bg-red-500/35 border-red-400 text-white' : 'bg-white/15 border-white/25 text-white')
  }, React.createElement(Icon, {
    name: isMuted ? 'micOff' : 'mic',
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onToggleSpeaker,
    "aria-pressed": speakerOn,
    "aria-label": speakerOn ? 'Mute speaker voice' : 'Unmute speaker voice',
    className: "w-12 h-12 rounded-full border flex items-center justify-center btn-press ".concat(!speakerOn ? 'bg-amber-500/35 border-amber-400 text-white' : 'bg-white/15 border-white/25 text-white')
  }, React.createElement(Icon, {
    name: speakerOn ? 'volume2' : 'volumeX',
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onToggleVideo,
    "aria-pressed": videoOn,
    "aria-label": videoOn ? 'Turn camera off' : 'Turn camera on',
    className: "w-12 h-12 rounded-full border flex items-center justify-center btn-press ".concat(videoOn ? 'bg-[#00A884] border-[#06CF9C] text-[#0B141A]' : 'bg-white/15 border-white/25 text-white')
  }, React.createElement(Icon, {
    name: videoOn ? 'video' : 'videoOff',
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onEndCall,
    "aria-label": "End call",
    className: "w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg btn-press"
  }, React.createElement(Icon, {
    name: "phoneOff",
    className: "w-6 h-6"
  })))));
};
var LightboxModal = function LightboxModal(_ref49) {
  var imageUrl = _ref49.imageUrl,
    onClose = _ref49.onClose;
  return React.createElement(ModalDialog, {
    isOpen: !!imageUrl,
    onClose: onClose,
    titleId: "lightbox-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h2", {
    id: "lightbox-title",
    className: "text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]"
  }, "Shared Photo"), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close photo"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), imageUrl && React.createElement("img", {
    src: imageUrl,
    alt: "Shared preview",
    className: "w-full rounded-2xl object-contain lightbox-max-h"
  }));
};
var TinyAiModal = function TinyAiModal(_ref50) {
  var isOpen = _ref50.isOpen,
    onClose = _ref50.onClose,
    tinyAiStatus = _ref50.tinyAiStatus,
    cachedModels = _ref50.cachedModels,
    downloadProgress = _ref50.downloadProgress,
    downloadingId = _ref50.downloadingId,
    tinyError = _ref50.tinyError,
    onDownloadModel = _ref50.onDownloadModel,
    onCancelDownload = _ref50.onCancelDownload,
    onDeleteModel = _ref50.onDeleteModel,
    onLoadLocalFile = _ref50.onLoadLocalFile;
  var _useState123 = useState(''),
    _useState124 = _slicedToArray(_useState123, 2),
    customUrl = _useState124[0],
    setCustomUrl = _useState124[1];
  var rawCatalog = window.LocalTinyAI && window.LocalTinyAI.CATALOG || [];
  var rec = typeof window !== 'undefined' && window.LocalTinyAI && typeof window.LocalTinyAI.recommendModels === 'function' ? window.LocalTinyAI.recommendModels({
    preferHinglish: true
  }) : {
    device: getSafeDeviceProfile(),
    models: rawCatalog,
    bestMatch: null
  };
  var catalog = rec.models || rawCatalog;
  var cachedSet = new Set((cachedModels || []).map(function (c) {
    return c.url;
  }));
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "tiny-ai-modal-title",
    maxWidth: "max-w-lg"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "tiny-ai-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Local Tiny AI (10M\u2013500M)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Download tiny GGUF models directly in APK & run 100% offline")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close Local Tiny AI manager"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", {
    className: "rounded-2xl p-3.5 bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] flex items-center justify-between gap-3"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Engine \xB7 ", formatDeviceSummary(rec.device), rec.device && rec.device.wasmSimd ? ' · SIMD' : ''), React.createElement("div", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] truncate mt-0.5"
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Loaded & Active: ".concat(tinyAiStatus.name) : 'No tiny model loaded in RAM yet')), React.createElement("span", {
    className: "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ".concat(tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? 'bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]' : 'bg-slate-200 dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB]')
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? 'Ready Offline' : 'Idle')), downloadProgress && React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "rounded-2xl p-3.5 surface-card space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white"
  }, React.createElement("span", null, downloadProgress.stage === 'loading' ? 'Initializing WebAssembly weights...' : "Downloading model (".concat(downloadProgress.percent, "%)")), downloadProgress.total > 0 && React.createElement("span", {
    className: "font-mono text-[11px]"
  }, (downloadProgress.loaded / 1048576).toFixed(1), " / ", (downloadProgress.total / 1048576).toFixed(1), " MB")), React.createElement("div", {
    className: "w-full h-2.5 bg-slate-200 dark:bg-[#2A3942] rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150",
    style: {
      width: "".concat(downloadProgress.percent, "%")
    }
  })), downloadingId && React.createElement("button", {
    type: "button",
    onClick: onCancelDownload,
    className: "w-full min-h-[40px] rounded-xl border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
  }, "Cancel Download")), tinyError && React.createElement("p", {
    role: "alert",
    className: "text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800"
  }, tinyError), React.createElement("div", {
    className: "space-y-2.5"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200"
  }, "Tiny Models (Sorted for Your Device)"), catalog.map(function (m) {
    var isCached = cachedSet.has(m.url);
    var isLoaded = (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.loaded) && (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.url) === m.url;
    var isBusy = downloadingId === m.id;
    var fitsDevice = m.fitsDevice !== false;
    return React.createElement("div", {
      key: m.id,
      className: "p-3.5 rounded-2xl border transition-colors ".concat(isLoaded ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30' : m.recommended ? 'border-[#008069]/60 dark:border-[#00A884]/70 bg-white dark:bg-[#202C33]' : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]')
    }, React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, React.createElement("div", {
      className: "min-w-0 space-y-1.5"
    }, React.createElement("div", {
      className: "flex items-center gap-1.5 flex-wrap"
    }, React.createElement("span", {
      className: "text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]"
    }, m.name), React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-[#F0F2F5] dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB] font-semibold"
    }, m.params, " \xB7 ", m.quant), isCached && React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold"
    }, "Cached")), React.createElement(ModelRatingBadges, {
      quality: m.quality,
      speed: m.speed,
      recommended: Boolean(m.recommended),
      fitsDevice: fitsDevice
    }), React.createElement("p", {
      className: "text-xs",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, m.desc, " (", m.sizeMB, " MB", m.recommendReason ? " \xB7 ".concat(m.recommendReason) : '', ")"))), React.createElement("div", {
      className: "flex items-center gap-2 mt-3"
    }, React.createElement("button", {
      type: "button",
      disabled: !!downloadingId || isLoaded,
      onClick: function onClick() {
        return onDownloadModel(m);
      },
      className: "flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ".concat(isLoaded ? 'bg-[#005C4B] text-[#E9EDEF] cursor-default' : downloadingId ? 'bg-slate-200 dark:bg-[#2A3942] text-slate-500 dark:text-[#98A8B2] cursor-not-allowed' : 'bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A]')
    }, React.createElement(Icon, {
      name: isLoaded ? 'check' : 'download',
      className: "w-4 h-4"
    }), React.createElement("span", null, isLoaded ? 'Active in Chat' : isBusy ? 'Working...' : isCached ? 'Load & Activate' : "Download (".concat(m.sizeMB, " MB)"))), isCached && React.createElement("button", {
      type: "button",
      disabled: !!downloadingId,
      onClick: function onClick() {
        return onDeleteModel(m.url);
      },
      "aria-label": "Delete cached ".concat(m.name),
      className: "touch-target rounded-xl border border-pastelPink-300 dark:border-plum-700 text-red-600 dark:text-red-300 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-950/40 btn-press"
    }, React.createElement(Icon, {
      name: "trash",
      className: "w-4 h-4"
    }))));
  })), React.createElement("div", {
    className: "p-3.5 rounded-2xl surface-card space-y-2.5"
  }, React.createElement("label", {
    htmlFor: "custom-gguf-url",
    className: "text-xs font-bold block text-slate-900 dark:text-white"
  }, "Custom 10M\u2013500M GGUF URL or Local File"), React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("input", {
    id: "custom-gguf-url",
    type: "url",
    value: customUrl,
    onChange: function onChange(e) {
      return setCustomUrl(e.target.value);
    },
    placeholder: "https://huggingface.co/.../model-q4_k_m.gguf",
    className: "flex-1 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
  }), React.createElement("button", {
    type: "button",
    disabled: !customUrl.trim() || !!downloadingId,
    onClick: function onClick() {
      return onDownloadModel(customUrl.trim());
    },
    className: "touch-target px-3.5 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press disabled:opacity-50"
  }, "Get")), React.createElement("label", {
    className: "w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] flex items-center justify-center gap-2 btn-press ".concat(downloadingId ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942]')
  }, React.createElement(Icon, {
    name: "download",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Import .gguf File from Phone Storage"), React.createElement("input", {
    type: "file",
    accept: ".gguf",
    disabled: !!downloadingId,
    className: "hidden",
    onChange: function onChange(e) {
      var _e$target$files2;
      var file = (_e$target$files2 = e.target.files) === null || _e$target$files2 === void 0 ? void 0 : _e$target$files2[0];
      e.target.value = '';
      if (file) onLoadLocalFile(file);
    }
  })), function () {
    var catalogUrls = new Set(catalog.map(function (m) {
      return m.url;
    }));
    var customCached = (cachedModels || []).filter(function (c) {
      return !catalogUrls.has(c.url);
    });
    if (customCached.length === 0) return null;
    return React.createElement("div", {
      className: "pt-2 border-t border-pastelPink-200/50 dark:border-plum-800 space-y-1.5"
    }, React.createElement("div", {
      className: "text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-plum-300"
    }, "Cached Custom Models"), customCached.map(function (c) {
      return React.createElement("div", {
        key: c.url,
        className: "flex items-center justify-between gap-2 text-xs bg-cream-50 dark:bg-plum-950/60 px-2.5 py-1.5 rounded-xl border border-pastelPink-200/70 dark:border-plum-800"
      }, React.createElement("span", {
        className: "truncate font-medium text-slate-800 dark:text-plum-100"
      }, c.url.split('/').pop(), " (", c.sizeMB, " MB)"), React.createElement("button", {
        type: "button",
        disabled: !!downloadingId,
        onClick: function onClick() {
          return onDeleteModel(c.url);
        },
        "aria-label": "Delete cached ".concat(c.url.split('/').pop()),
        className: "touch-target shrink-0 text-red-600 dark:text-red-300 flex items-center justify-center btn-press"
      }, React.createElement(Icon, {
        name: "trash",
        className: "w-4 h-4"
      })));
    }));
  }())));
};
var TinyTtsModal = function TinyTtsModal(_ref51) {
  var isOpen = _ref51.isOpen,
    onClose = _ref51.onClose,
    tinyTtsStatus = _ref51.tinyTtsStatus,
    cachedVoices = _ref51.cachedVoices,
    downloadProgress = _ref51.downloadProgress,
    downloadingId = _ref51.downloadingId,
    ttsError = _ref51.ttsError,
    currentGenderMode = _ref51.currentGenderMode,
    speechLang = _ref51.speechLang,
    onDownloadVoice = _ref51.onDownloadVoice,
    onCancelDownload = _ref51.onCancelDownload,
    onDeleteVoice = _ref51.onDeleteVoice,
    onTestVoice = _ref51.onTestVoice;
  var rec = typeof window !== 'undefined' && window.LocalTinyTTS ? window.LocalTinyTTS.recommendVoices({
    genderMode: currentGenderMode,
    speechLang: speechLang
  }) : {
    device: {
      ramGB: 3,
      cores: 4,
      wasmSimd: true,
      tier: 'balanced'
    },
    voices: [],
    bestMatch: null
  };
  var cachedSet = new Set((cachedVoices || []).map(function (v) {
    return v.id;
  }));
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "tiny-tts-modal-title",
    maxWidth: "max-w-lg"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "tiny-tts-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Offline Tiny Voice (TTS)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Hindi, Hinglish & English neural speech \xB7 runs 100% offline once cached")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press",
    "aria-label": "Close Offline Voice Manager"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", {
    className: "rounded-2xl p-3.5 bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]"
  }, "Voice Engine \xB7 ", formatDeviceSummary(rec.device), rec.device && rec.device.wasmSimd ? ' · SIMD' : ''), React.createElement("div", {
    className: "text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] truncate mt-0.5"
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Active Offline: ".concat(tinyTtsStatus.name) : 'Using Android / Browser System Voice (no model loaded)')), React.createElement("span", {
    className: "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ".concat(tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? 'bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]' : 'bg-slate-200 dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB]')
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? 'Offline Ready' : rec.device.tier.toUpperCase())), (tinyTtsStatus === null || tinyTtsStatus === void 0 ? void 0 : tinyTtsStatus.loaded) && React.createElement("button", {
    type: "button",
    onClick: onTestVoice,
    className: "w-full min-h-[38px] rounded-xl bg-white dark:bg-[#2A3942] border border-[#008069]/40 dark:border-[#00A884]/50 text-xs font-bold text-[#008069] dark:text-[#00A884] flex items-center justify-center gap-1.5 btn-press"
  }, React.createElement(Icon, {
    name: "volume2",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Test Voice Sample (Hinglish & English)"))), downloadProgress && React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "rounded-2xl p-3.5 surface-card space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white"
  }, React.createElement("span", null, downloadProgress.stage === 'engine' ? "Downloading ONNX engine (".concat(downloadProgress.percent, "%)") : downloadProgress.stage === 'phonemes' ? "Caching Hindi/English phonemes (".concat(downloadProgress.percent, "%)") : downloadProgress.stage === 'loading' ? 'Initializing voice model...' : "Downloading voice weights (".concat(downloadProgress.percent, "%)")), downloadProgress.total > 0 && React.createElement("span", {
    className: "font-mono text-[11px]"
  }, (downloadProgress.loaded / 1048576).toFixed(1), " / ", (downloadProgress.total / 1048576).toFixed(1), " MB")), React.createElement("div", {
    className: "w-full h-2.5 bg-slate-200 dark:bg-[#2A3942] rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150",
    style: {
      width: "".concat(downloadProgress.percent, "%")
    }
  })), downloadingId && React.createElement("button", {
    type: "button",
    onClick: onCancelDownload,
    className: "w-full min-h-[38px] rounded-xl border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
  }, "Cancel Download")), ttsError && React.createElement("p", {
    role: "alert",
    className: "text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800"
  }, ttsError), React.createElement("div", {
    className: "space-y-2.5"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200"
  }, "Tiny Neural Voices (Sorted for Your Device)"), rec.voices.map(function (v) {
    var isCached = cachedSet.has(v.id);
    var isLoaded = (tinyTtsStatus === null || tinyTtsStatus === void 0 ? void 0 : tinyTtsStatus.loaded) && (tinyTtsStatus === null || tinyTtsStatus === void 0 ? void 0 : tinyTtsStatus.voiceId) === v.id;
    var isBusy = downloadingId === v.id;
    return React.createElement("div", {
      key: v.id,
      className: "p-3.5 rounded-2xl border transition-colors ".concat(isLoaded ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30' : v.recommended ? 'border-[#008069]/60 dark:border-[#00A884]/70 bg-white dark:bg-[#202C33]' : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]')
    }, React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, React.createElement("div", {
      className: "min-w-0 space-y-1.5"
    }, React.createElement("div", {
      className: "flex items-center gap-1.5 flex-wrap"
    }, React.createElement("span", {
      className: "text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]"
    }, v.name), React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-[#F0F2F5] dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB] font-semibold"
    }, v.langLabel), isCached && React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold"
    }, "Cached Offline")), React.createElement(ModelRatingBadges, {
      quality: v.quality,
      speed: v.speed,
      recommended: Boolean(v.recommended),
      fitsDevice: rec.device.ramGB >= v.minRamGB && rec.device.cores >= v.minCores && !rec.device.lowMemory
    }), React.createElement("p", {
      className: "text-xs",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, v.desc, " (", v.sizeMB, " MB \xB7 ", v.recommendReason, ")"))), React.createElement("div", {
      className: "flex items-center gap-2 mt-3"
    }, React.createElement("button", {
      type: "button",
      disabled: !!downloadingId || isLoaded,
      onClick: function onClick() {
        return onDownloadVoice(v);
      },
      className: "flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ".concat(isLoaded ? 'bg-[#005C4B] text-[#E9EDEF] cursor-default' : downloadingId ? 'bg-slate-200 dark:bg-[#2A3942] text-slate-500 dark:text-[#98A8B2] cursor-not-allowed' : 'bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A]')
    }, React.createElement(Icon, {
      name: isLoaded ? 'check' : 'download',
      className: "w-4 h-4"
    }), React.createElement("span", null, isLoaded ? 'Active Offline Voice' : isBusy ? 'Preparing...' : isCached ? 'Load & Activate' : "Download (".concat(v.sizeMB, " MB)"))), isCached && React.createElement("button", {
      type: "button",
      disabled: !!downloadingId,
      onClick: function onClick() {
        return onDeleteVoice(v.id);
      },
      "aria-label": "Delete cached ".concat(v.name),
      className: "touch-target rounded-xl border border-pastelPink-300 dark:border-plum-700 text-red-600 dark:text-red-300 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-950/40 btn-press"
    }, React.createElement(Icon, {
      name: "trash",
      className: "w-4 h-4"
    }))));
  }))));
};
var MascotGalleryModal = function MascotGalleryModal(_ref52) {
  var isOpen = _ref52.isOpen,
    onClose = _ref52.onClose,
    selectedId = _ref52.selectedId,
    onSelectCharacter = _ref52.onSelectCharacter,
    _ref52$videoCallOutfi = _ref52.videoCallOutfitId,
    videoCallOutfitId = _ref52$videoCallOutfi === void 0 ? 'casual' : _ref52$videoCallOutfi,
    _ref52$onChangeVideoC = _ref52.onChangeVideoCallOutfit,
    onChangeVideoCallOutfit = _ref52$onChangeVideoC === void 0 ? null : _ref52$onChangeVideoC,
    _ref52$onStartVideoCa = _ref52.onStartVideoCall,
    onStartVideoCall = _ref52$onStartVideoCa === void 0 ? null : _ref52$onStartVideoCa,
    _ref52$customImages = _ref52.customImages,
    customImages = _ref52$customImages === void 0 ? {} : _ref52$customImages,
    onUploadImage = _ref52.onUploadImage,
    onClearImage = _ref52.onClearImage,
    _ref52$customModelNam = _ref52.customModelName,
    customModelName = _ref52$customModelNam === void 0 ? '' : _ref52$customModelNam,
    onImportModel = _ref52.onImportModel,
    onClearModel = _ref52.onClearModel;
  var _useState125 = useState('All'),
    _useState126 = _slicedToArray(_useState125, 2),
    seriesFilter = _useState126[0],
    setSeriesFilter = _useState126[1];
  var _useState127 = useState(''),
    _useState128 = _slicedToArray(_useState127, 2),
    uploadError = _useState128[0],
    setUploadError = _useState128[1];
  var fileInputRef = useRef(null);
  var modelInputRef = useRef(null);
  var uploadTargetIdRef = useRef('');
  var visibleChars = useMemo(function () {
    var base = seriesFilter === 'All' ? ANIME_MASCOT_CHARACTERS : ANIME_MASCOT_CHARACTERS.filter(function (c) {
      return c.seriesGroup === seriesFilter;
    });
    var rank = function rank(c) {
      if (customImages[c.id]) return 1;
      if (c.modelUrl) return 0;
      if (c.spriteSheet && c.sheetPoses !== 4) return 2;
      if (c.spriteSheet) return 3;
      if (c.fallbackPortrait) return 4;
      return 5;
    };
    return _toConsumableArray(base).sort(function (a, b) {
      return rank(a) - rank(b);
    });
  }, [seriesFilter, customImages]);
  var handlePickModel = function handlePickModel(e) {
    var file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    var lower = (file.name || '').toLowerCase();
    if (!lower.endsWith('.glb') && !lower.endsWith('.vrm')) {
      setUploadError('Please select a rigged .glb or .vrm 3D model file.');
      return;
    }
    setUploadError('');
    onImportModel === null || onImportModel === void 0 ? void 0 : onImportModel(file, selectedId);
    onClose();
  };
  var handlePickFile = function () {
    var _ref53 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee18(e) {
      var file, targetId, compressed;
      return _regeneratorRuntime().wrap(function _callee18$(_context18) {
        while (1) switch (_context18.prev = _context18.next) {
          case 0:
            file = e.target.files && e.target.files[0];
            e.target.value = '';
            targetId = uploadTargetIdRef.current;
            if (!(!file || !targetId)) {
              _context18.next = 5;
              break;
            }
            return _context18.abrupt("return");
          case 5:
            setUploadError('');
            _context18.prev = 6;
            _context18.next = 9;
            return compressImageFile(file, 512);
          case 9:
            compressed = _context18.sent;
            onUploadImage === null || onUploadImage === void 0 ? void 0 : onUploadImage(targetId, compressed);
            onSelectCharacter === null || onSelectCharacter === void 0 ? void 0 : onSelectCharacter(targetId);
            _context18.next = 17;
            break;
          case 14:
            _context18.prev = 14;
            _context18.t0 = _context18["catch"](6);
            setUploadError((_context18.t0 === null || _context18.t0 === void 0 ? void 0 : _context18.t0.message) || 'Could not process selected image.');
          case 17:
          case "end":
            return _context18.stop();
        }
      }, _callee18, null, [[6, 14]]);
    }));
    return function handlePickFile(_x10) {
      return _ref53.apply(this, arguments);
    };
  }();
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "mascot-gallery-title",
    maxWidth: "max-w-2xl"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-3 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "mascot-gallery-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "3D Chibi Character Gallery (", ANIME_MASCOT_CHARACTERS.length, ")"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, "Active 3D & Nendoroid companions \u2014 auto-saves character, pose, position & imported models.")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target rounded-xl flex items-center justify-center hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB]",
    "aria-label": "Close character gallery"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("input", {
    ref: fileInputRef,
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: handlePickFile
  }), React.createElement("input", {
    ref: modelInputRef,
    type: "file",
    accept: ".glb,.vrm,model/gltf-binary",
    className: "hidden",
    onChange: handlePickModel
  }), React.createElement("div", {
    className: "mb-2.5 flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-cyan-50/70 dark:bg-plum-900/60 border border-cyan-200/70 dark:border-plum-700 shrink-0"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold text-slate-900 dark:text-white truncate"
  }, customModelName ? "Saved 3D (".concat(selectedId, "): ").concat(customModelName) : "Import 3D Model for ".concat(selectedId.charAt(0).toUpperCase() + selectedId.slice(1), " (.glb / .vrm)")), React.createElement("div", {
    className: "text-[10px]",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, customModelName ? 'Stored per character on device · Reloads automatically' : 'Per-character save · VRoid J_Bip_* & Mixamo bones + blendshapes')), React.createElement("div", {
    className: "flex items-center gap-1.5 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      var _modelInputRef$curren;
      return (_modelInputRef$curren = modelInputRef.current) === null || _modelInputRef$curren === void 0 ? void 0 : _modelInputRef$curren.click();
    },
    className: "px-2.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-bold btn-press"
  }, "Import .glb"), customModelName && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onClearModel === null || onClearModel === void 0 ? void 0 : onClearModel(selectedId);
    },
    className: "px-2 py-1.5 rounded-xl border border-slate-300 dark:border-plum-700 text-[11px] font-bold text-slate-700 dark:text-plum-200"
  }, "Clear"))), uploadError && React.createElement("p", {
    role: "alert",
    className: "mb-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 px-3 py-2 rounded-xl border border-red-200 dark:border-red-800 shrink-0"
  }, uploadError), function () {
    var selChar = ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === selectedId;
    });
    var selCfg = typeof VIDEOCALL_DEFAULT_MANIFEST !== 'undefined' && VIDEOCALL_DEFAULT_MANIFEST[selectedId] || null;
    var outfitList = selCfg && Array.isArray(selCfg.outfits) ? selCfg.outfits : ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'];
    var activeOutfit = outfitList.includes(videoCallOutfitId) ? videoCallOutfitId : outfitList[0];
    var previewCardUrl = selChar && selChar.thumbUrl ? selChar.thumbUrl : selCfg && !selCfg.is3D ? "assets/videocall/".concat(selectedId, "/").concat(activeOutfit, ".webp") : '';
    return React.createElement("div", {
      className: "mb-2.5 flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-emerald-50/70 dark:bg-[#005C4B]/30 border border-emerald-200/80 dark:border-[#00A884]/30 shrink-0"
    }, React.createElement("div", {
      className: "flex items-center gap-2.5 min-w-0 flex-1"
    }, previewCardUrl && React.createElement("img", {
      src: previewCardUrl,
      alt: "",
      className: "w-11 h-14 rounded-xl object-cover object-top bg-white/80 dark:bg-[#111B21] border border-black/10 dark:border-white/10 shrink-0"
    }), React.createElement("div", {
      className: "min-w-0 flex-1"
    }, React.createElement("div", {
      className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate"
    }, "Video Call Wardrobe"), React.createElement("div", {
      className: "flex flex-wrap gap-1 mt-1"
    }, VIDEOCALL_OUTFITS.filter(function (o) {
      return outfitList.includes(o.id);
    }).map(function (o) {
      return React.createElement("button", {
        key: o.id,
        type: "button",
        onClick: function onClick() {
          return onChangeVideoCallOutfit === null || onChangeVideoCallOutfit === void 0 ? void 0 : onChangeVideoCallOutfit(o.id);
        },
        className: "px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors ".concat(activeOutfit === o.id ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] border-transparent' : 'bg-white/80 dark:bg-[#202C33] text-[#3B4A54] dark:text-[#D1D7DB] border-black/10 dark:border-white/10')
      }, o.label);
    })))), onStartVideoCall && React.createElement("button", {
      type: "button",
      onClick: onStartVideoCall,
      className: "min-h-[40px] px-3 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center gap-1.5 shrink-0 btn-press"
    }, React.createElement(Icon, {
      name: "video",
      className: "w-3.5 h-3.5"
    }), React.createElement("span", null, "Call")));
  }(), React.createElement("div", {
    className: "flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 shrink-0"
  }, MASCOT_SERIES_GROUPS.map(function (grp) {
    return React.createElement("button", {
      key: grp,
      type: "button",
      onClick: function onClick() {
        return setSeriesFilter(grp);
      },
      className: "px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ".concat(seriesFilter === grp ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A]' : 'bg-[#F0F2F5] dark:bg-[#202C33] text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-slate-200 dark:hover:bg-[#2A3942]')
    }, grp);
  })), React.createElement("div", {
    className: "overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5"
  }, visibleChars.map(function (char) {
    var isSelected = char.id === selectedId;
    var customSrc = customImages[char.id] || '';
    var previewSrc = customSrc || char.thumbUrl || char.fallbackPortrait || '';
    return React.createElement("div", {
      key: char.id,
      className: "p-3 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 ".concat(isSelected ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/40 ring-2 ring-[#008069]/30 dark:ring-[#00A884]/35' : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]')
    }, React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        onSelectCharacter(char.id);
        onClose();
      },
      className: "w-full flex flex-col items-center gap-2 btn-press"
    }, React.createElement("div", {
      className: "relative w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden border border-pastelPink-200/50 dark:border-plum-700/60 shadow-sm",
      style: {
        background: previewSrc && char.thumbUrl && !customSrc ? 'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.92), rgba(241,234,248,0.85))' : "radial-gradient(circle at 50% 24%, ".concat(char.hairLight, "44, transparent 65%), linear-gradient(160deg, ").concat(char.hairDark, ", ").concat(char.outfitMain, ")")
      }
    }, previewSrc ? React.createElement("img", {
      src: previewSrc,
      alt: char.name,
      className: "w-full h-full ".concat(char.thumbUrl && !customSrc ? 'object-contain p-1' : 'object-cover object-top')
    }) : React.createElement("div", {
      className: "flex flex-col items-center gap-1 px-1 text-center"
    }, React.createElement("span", {
      className: "w-9 h-9 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white",
      style: {
        background: "linear-gradient(145deg, ".concat(char.eyeMain, ", ").concat(char.outfitMain, ")")
      }
    }, char.name.split(' ').map(function (w) {
      return w[0];
    }).slice(0, 2).join('')), React.createElement("span", {
      className: "text-[9px] font-semibold text-white/75"
    }, "Wave 2")), React.createElement("span", {
      className: "absolute top-1 right-1 px-1.5 py-0.5 rounded-full text-[8px] font-bold text-white shadow ".concat(customSrc ? 'bg-emerald-600' : char.modelUrl ? 'bg-cyan-600' : char.sheetPoses === 4 ? 'bg-amber-600' : char.spriteSheet ? 'bg-violet-600' : previewSrc ? 'bg-rose-600' : 'bg-slate-700/90')
    }, customSrc ? 'Custom' : char.modelUrl ? '3D GLB' : char.sheetPoses === 4 ? '4/8 3D' : char.spriteSheet ? '3D Chibi' : previewSrc ? 'Portrait' : 'Soon')), React.createElement("div", {
      className: "w-full text-center"
    }, React.createElement("div", {
      className: "text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate"
    }, char.name), React.createElement("div", {
      className: "text-[10px] font-semibold text-[#008069] dark:text-[#00A884] truncate"
    }, char.anime), React.createElement("div", {
      className: "text-[10px] mt-0.5 line-clamp-1",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, char.tagline), char.credit && React.createElement("div", {
      className: "text-[9px] mt-0.5 opacity-65 truncate"
    }, char.credit))), React.createElement("div", {
      className: "w-full flex items-center gap-1 pt-1 border-t border-pastelPink-100/70 dark:border-plum-800/70"
    }, React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        var _fileInputRef$current;
        uploadTargetIdRef.current = char.id;
        (_fileInputRef$current = fileInputRef.current) === null || _fileInputRef$current === void 0 ? void 0 : _fileInputRef$current.click();
      },
      className: "flex-1 py-1 rounded-lg bg-[#F0F2F5] hover:bg-slate-200 dark:bg-[#2A3942] dark:hover:bg-[#374248] text-[10px] font-bold text-[#111B21] dark:text-[#E9EDEF]"
    }, customSrc ? 'Replace Photo' : 'Upload Photo'), customSrc && React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return onClearImage === null || onClearImage === void 0 ? void 0 : onClearImage(char.id);
      },
      "aria-label": "Clear custom photo for ".concat(char.name),
      className: "px-2 py-1 rounded-lg border border-pastelPink-200 dark:border-plum-700 text-[10px] font-bold text-red-600 dark:text-red-300"
    }, "Reset")));
  })));
};
var WebRtcRoomModal = function WebRtcRoomModal(_ref54) {
  var isOpen = _ref54.isOpen,
    onClose = _ref54.onClose,
    rtc = _ref54.rtc;
  var _useState129 = useState(function () {
      return generateCallRoomId();
    }),
    _useState130 = _slicedToArray(_useState129, 2),
    roomInput = _useState130[0],
    setRoomInput = _useState130[1];
  var formatDur = function formatDur(s) {
    return "".concat(String(Math.floor(s / 60)).padStart(2, '0'), ":").concat(String(s % 60).padStart(2, '0'));
  };
  if (rtc && rtc.rtcActive) {
    return React.createElement("div", {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "WebRTC peer-to-peer call",
      className: "fixed inset-0 z-50 flex flex-col justify-between bg-[#0B141A] text-[#E9EDEF] p-5",
      style: {
        paddingTop: 'calc(1.25rem + env(safe-area-inset-top, 0px))',
        paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))'
      }
    }, React.createElement("div", {
      className: "flex items-center justify-between gap-2 z-10"
    }, React.createElement("div", {
      className: "min-w-0"
    }, React.createElement("p", {
      className: "text-sm font-bold truncate"
    }, "Room: ", rtc.rtcRoomId), React.createElement("p", {
      className: "text-xs text-[#98A8B2]"
    }, rtc.rtcStatus, rtc.rtcStatus === 'Connected' ? " \xB7 ".concat(formatDur(rtc.rtcTime)) : '')), React.createElement("button", {
      type: "button",
      onClick: rtc.copyRoomId,
      className: "min-h-[44px] px-3.5 rounded-full bg-[#202C33] hover:bg-[#2A3942] border border-white/15 text-xs font-bold btn-press"
    }, "Copy ID")), React.createElement("div", {
      className: "relative flex-1 my-4 rounded-3xl overflow-hidden bg-[#111B21] border border-white/10 flex items-center justify-center"
    }, React.createElement("video", {
      ref: rtc.remoteVideoRef,
      autoPlay: true,
      playsInline: true,
      className: "w-full h-full object-cover ".concat(rtc.rtcHasRemoteVideo ? '' : 'hidden')
    }), React.createElement("audio", {
      ref: rtc.remoteAudioRef,
      autoPlay: true,
      className: "hidden"
    }), !rtc.rtcHasRemoteVideo && React.createElement("div", {
      className: "text-center p-6 space-y-2"
    }, React.createElement("div", {
      className: "w-20 h-20 mx-auto rounded-full bg-[#202C33] border-2 border-[#00A884] flex items-center justify-center"
    }, React.createElement(Icon, {
      name: rtc.rtcKind === 'Video' ? 'video' : 'phone',
      className: "w-8 h-8 text-[#00A884]"
    })), React.createElement("p", {
      className: "text-sm font-semibold"
    }, rtc.rtcStatus), React.createElement("p", {
      className: "text-xs text-[#98A8B2] max-w-xs"
    }, "Share room ID ", React.createElement("strong", {
      className: "text-[#E9EDEF]"
    }, rtc.rtcRoomId), " so the other person can join from their browser."), rtc.rtcError && React.createElement("p", {
      role: "alert",
      className: "text-xs text-rose-300 mt-2"
    }, rtc.rtcError)), rtc.rtcKind === 'Video' && rtc.rtcVideoOn && React.createElement("div", {
      className: "absolute bottom-3 right-3 w-28 h-36 rounded-2xl overflow-hidden border-2 border-white/25 bg-black shadow-lg"
    }, React.createElement("video", {
      ref: rtc.localVideoRef,
      autoPlay: true,
      playsInline: true,
      muted: true,
      className: "w-full h-full object-cover scale-x-[-1]"
    }))), React.createElement("div", {
      className: "flex items-center justify-center gap-4 z-10"
    }, React.createElement("button", {
      type: "button",
      onClick: rtc.toggleRtcMute,
      "aria-label": rtc.rtcMuted ? 'Unmute microphone' : 'Mute microphone',
      className: "w-14 h-14 rounded-full flex items-center justify-center btn-press ".concat(rtc.rtcMuted ? 'bg-amber-500 text-[#0B141A]' : 'bg-[#202C33] text-[#E9EDEF]')
    }, React.createElement(Icon, {
      name: "mic",
      className: "w-5 h-5"
    })), rtc.rtcKind === 'Video' && React.createElement("button", {
      type: "button",
      onClick: rtc.toggleRtcVideo,
      "aria-label": rtc.rtcVideoOn ? 'Turn camera off' : 'Turn camera on',
      className: "w-14 h-14 rounded-full flex items-center justify-center btn-press ".concat(rtc.rtcVideoOn ? 'bg-[#202C33] text-[#E9EDEF]' : 'bg-amber-500 text-[#0B141A]')
    }, React.createElement(Icon, {
      name: "video",
      className: "w-5 h-5"
    })), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        rtc.endRtcCall();
        onClose();
      },
      "aria-label": "End P2P call",
      className: "w-16 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center btn-press"
    }, React.createElement(Icon, {
      name: "phone",
      className: "w-5 h-5 rotate-[135deg]"
    }))));
  }
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "webrtc-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "webrtc-modal-title",
    className: "font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]"
  }, "Real P2P Call (WebRTC)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Direct audio/video between 2 browsers via signaling room")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Close P2P call dialog",
    className: "touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-3"
  }, React.createElement("div", null, React.createElement("label", {
    htmlFor: "webrtc-room-id",
    className: "text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]"
  }, "Room ID"), React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("input", {
    id: "webrtc-room-id",
    type: "text",
    value: roomInput,
    onChange: function onChange(e) {
      return setRoomInput(e.target.value);
    },
    placeholder: "sofia-abc123",
    className: "flex-1 min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
  }), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setRoomInput(generateCallRoomId());
    },
    className: "min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-[#2A3942] text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
  }, "New"))), rtc && rtc.rtcError && React.createElement("p", {
    role: "alert",
    className: "text-xs text-rose-700 dark:text-rose-300"
  }, rtc.rtcError), React.createElement("div", {
    className: "grid grid-cols-2 gap-2 pt-1"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return rtc && rtc.startRtcCall(roomInput, 'Voice');
    },
    className: "min-h-[46px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Voice Call")), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return rtc && rtc.startRtcCall(roomInput, 'Video');
    },
    className: "min-h-[46px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "video",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Video Call"))), React.createElement("p", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Both peers need to join the same Room ID against the same running backend (`APP_AUTH_TOKEN` supported automatically).")));
};
var RETRYABLE_HTTP_STATUSES = [429, 500, 502, 503, 504];
function parseRetryAfterMs(headers, defaultMs) {
  try {
    var raw = headers && typeof headers.get === 'function' ? headers.get('retry-after') : null;
    if (raw !== null && raw !== undefined && String(raw).trim() !== '') {
      var sec = Number(String(raw).trim());
      if (isFinite(sec) && sec > 0) return Math.max(200, Math.min(4000, Math.round(sec * 1000)));
    }
  } catch (e) {}
  return Math.max(200, Math.min(4000, defaultMs));
}
function classifyApiError(err, providerName) {
  var name = providerName || 'AI provider';
  var status = err && typeof err.status === 'number' ? err.status : 0;
  var msg = String(err && err.message || err || '').trim();
  if (/CORS|blocks direct browser/i.test(msg)) {
    return {
      kind: 'cors',
      message: msg
    };
  }
  if (status === 401 || status === 403 || /\bHTTP (401|403)\b|invalid.*key|unauthorized/i.test(msg)) {
    return {
      kind: 'auth',
      message: "".concat(name, " API key invalid or unauthorized.")
    };
  }
  if (status === 429 || /\bHTTP 429\b|rate.?limit/i.test(msg)) {
    return {
      kind: 'rate_limit',
      message: "".concat(name, " rate limit reached \u2014 retrying/switching.")
    };
  }
  if (err && (err.name === 'AbortError' || err.isTimeout) || status === 504 || /timed? out|timeout/i.test(msg)) {
    return {
      kind: 'timeout',
      message: "".concat(name, " request timed out.")
    };
  }
  if (status >= 500 || /\bHTTP 5\d\d\b/.test(msg)) {
    return {
      kind: 'server',
      message: "".concat(name, " server error (HTTP ").concat(status || '5xx', ").")
    };
  }
  if (/empty reply/i.test(msg)) {
    return {
      kind: 'empty',
      message: "".concat(name, " returned an empty reply.")
    };
  }
  if (err instanceof TypeError || /failed to fetch|networkerror|offline/i.test(msg)) {
    return {
      kind: 'network',
      message: "Network error contacting ".concat(name, ".")
    };
  }
  return {
    kind: 'unknown',
    message: msg || "".concat(name, " request failed.")
  };
}
function fetchWithTimeout(_x11, _x12, _x13) {
  return _fetchWithTimeout.apply(this, arguments);
}
function _fetchWithTimeout() {
  _fetchWithTimeout = _asyncToGenerator(_regeneratorRuntime().mark(function _callee48(url, init, timeoutMs) {
    var ms, ctrl, timer;
    return _regeneratorRuntime().wrap(function _callee48$(_context48) {
      while (1) switch (_context48.prev = _context48.next) {
        case 0:
          ms = Number(timeoutMs) || 30000;
          if (!(typeof AbortController === 'undefined')) {
            _context48.next = 3;
            break;
          }
          return _context48.abrupt("return", fetch(url, init));
        case 3:
          ctrl = new AbortController();
          timer = setTimeout(function () {
            return ctrl.abort();
          }, ms);
          _context48.prev = 5;
          _context48.next = 8;
          return fetch(url, Object.assign({}, init || {}, {
            signal: ctrl.signal
          }));
        case 8:
          return _context48.abrupt("return", _context48.sent);
        case 9:
          _context48.prev = 9;
          clearTimeout(timer);
          return _context48.finish(9);
        case 12:
        case "end":
          return _context48.stop();
      }
    }, _callee48, null, [[5,, 9, 12]]);
  }));
  return _fetchWithTimeout.apply(this, arguments);
}
var App = function App() {
  var _useState131 = useState(function () {
      return localStorage.getItem('theme') || 'light';
    }),
    _useState132 = _slicedToArray(_useState131, 2),
    theme = _useState132[0],
    setTheme = _useState132[1];
  var _useState133 = useState(function () {
      return localStorage.getItem('mode') || detectDefaultEngineMode();
    }),
    _useState134 = _slicedToArray(_useState133, 2),
    mode = _useState134[0],
    setMode = _useState134[1];
  var _useState135 = useState(function () {
      return localStorage.getItem('currentMod') || 'friendly';
    }),
    _useState136 = _slicedToArray(_useState135, 2),
    currentMod = _useState136[0],
    setCurrentMod = _useState136[1];
  var _useState137 = useState(function () {
      return localStorage.getItem('genderMode') || 'girlfriend';
    }),
    _useState138 = _slicedToArray(_useState137, 2),
    currentGenderMode = _useState138[0],
    setCurrentGenderMode = _useState138[1];
  var _useState139 = useState(function () {
      try {
        var saved = localStorage.getItem('localChatHistory');
        if (saved) {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {}
      return [];
    }),
    _useState140 = _slicedToArray(_useState139, 2),
    messages = _useState140[0],
    setMessages = _useState140[1];
  var _useState141 = useState(''),
    _useState142 = _slicedToArray(_useState141, 2),
    inputValue = _useState142[0],
    setInputValue = _useState142[1];
  var _useState143 = useState(false),
    _useState144 = _slicedToArray(_useState143, 2),
    isTyping = _useState144[0],
    setIsTyping = _useState144[1];
  var _useState145 = useState(false),
    _useState146 = _slicedToArray(_useState145, 2),
    sidebarOpen = _useState146[0],
    setSidebarOpen = _useState146[1];
  var _useState147 = useState('Ready'),
    _useState148 = _slicedToArray(_useState147, 2),
    lastActiveModeLabel = _useState148[0],
    setLastActiveModeLabel = _useState148[1];
  var _useState149 = useState(false),
    _useState150 = _slicedToArray(_useState149, 2),
    showScrollBottom = _useState150[0],
    setShowScrollBottom = _useState150[1];
  var _useState151 = useState(''),
    _useState152 = _slicedToArray(_useState151, 2),
    toastMsg = _useState152[0],
    setToastMsg = _useState152[1];
  var initialMascotPrefs = useMemo(function () {
    return MascotAutoSave.loadState();
  }, []);
  var _useState153 = useState(function () {
      return typeof initialMascotPrefs.enabled === 'boolean' ? initialMascotPrefs.enabled : localStorage.getItem('mascotEnabled') !== 'false';
    }),
    _useState154 = _slicedToArray(_useState153, 2),
    mascotEnabled = _useState154[0],
    setMascotEnabled = _useState154[1];
  var _useState155 = useState(function () {
      var saved = initialMascotPrefs.characterId || localStorage.getItem('mascotCharacterId') || 'sofia';
      return ANIME_MASCOT_CHARACTERS.some(function (c) {
        return c.id === saved;
      }) ? saved : 'sofia';
    }),
    _useState156 = _slicedToArray(_useState155, 2),
    mascotCharacterId = _useState156[0],
    setMascotCharacterId = _useState156[1];
  var _useState157 = useState(function () {
      return localStorage.getItem('videoCallOutfitId') || 'casual';
    }),
    _useState158 = _slicedToArray(_useState157, 2),
    videoCallOutfitId = _useState158[0],
    setVideoCallOutfitId = _useState158[1];
  var onChangeVideoCallOutfit = useCallback(function (nextOutfit) {
    var val = nextOutfit || 'casual';
    setVideoCallOutfitId(val);
    try {
      localStorage.setItem('videoCallOutfitId', val);
    } catch (e) {}
  }, []);
  var _useState159 = useState(function () {
      var saved = Number(initialMascotPrefs.size || localStorage.getItem('mascotSize'));
      return [72, 96, 120].includes(saved) ? saved : 96;
    }),
    _useState160 = _slicedToArray(_useState159, 2),
    mascotSize = _useState160[0],
    setMascotSize = _useState160[1];
  var _useState161 = useState(function () {
      return Number(initialMascotPrefs.boredomMs || localStorage.getItem('mascotBoredomMs')) || 25000;
    }),
    _useState162 = _slicedToArray(_useState161, 2),
    mascotBoredomMs = _useState162[0],
    setMascotBoredomMs = _useState162[1];
  var mascotSavedPosRef = useRef(initialMascotPrefs.position && _typeof(initialMascotPrefs.position) === 'object' ? initialMascotPrefs.position : null);
  var mascotInitialActionRef = useRef(typeof initialMascotPrefs.action === 'string' && MASCOT_ACTIONS.some(function (a) {
    return a.id === initialMascotPrefs.action;
  }) ? initialMascotPrefs.action : 'smile');
  var _useState163 = useState(function () {
      return Number(initialMascotPrefs.savedAt) || 0;
    }),
    _useState164 = _slicedToArray(_useState163, 2),
    mascotAutoSavedAt = _useState164[0],
    setMascotAutoSavedAt = _useState164[1];
  var _useState165 = useState(function () {
      try {
        var raw = localStorage.getItem('customMascotImages');
        var parsed = raw ? JSON.parse(raw) : {};
        return parsed && _typeof(parsed) === 'object' ? parsed : {};
      } catch (e) {
        return {};
      }
    }),
    _useState166 = _slicedToArray(_useState165, 2),
    customMascotImages = _useState166[0],
    setCustomMascotImages = _useState166[1];
  var _useState167 = useState(false),
    _useState168 = _slicedToArray(_useState167, 2),
    showMascotGallery = _useState168[0],
    setShowMascotGallery = _useState168[1];
  var _useState169 = useState(null),
    _useState170 = _slicedToArray(_useState169, 2),
    mascotEvent = _useState170[0],
    setMascotEvent = _useState170[1];
  var _useState171 = useState({}),
    _useState172 = _slicedToArray(_useState171, 2),
    customModels = _useState172[0],
    setCustomModels = _useState172[1];
  var customModelsRef = useRef({});
  customModelsRef.current = customModels;
  var activeCustomModel = customModels[mascotCharacterId] || null;
  var customModelUrl = activeCustomModel && activeCustomModel.url || '';
  var customModelName = activeCustomModel && activeCustomModel.name || '';
  useEffect(function () {
    var cancelled = false;
    var loader = MascotAutoSave.loadAllCustomModels ? MascotAutoSave.loadAllCustomModels() : MascotAutoSave.loadCustomModel().then(function (rec) {
      return rec ? {
        __global__: rec
      } : {};
    });
    loader.then(function (records) {
      if (cancelled || !records) return;
      var next = {};
      var maxTs = 0;
      Object.keys(records).forEach(function (key) {
        var rec = records[key];
        if (!rec || !rec.blob) return;
        var slot = key === '__global__' ? mascotCharacterId : key;
        if (!next[slot]) {
          next[slot] = {
            url: URL.createObjectURL(rec.blob),
            name: rec.name || 'Custom 3D Model'
          };
        }
        if (rec.savedAt) maxTs = Math.max(maxTs, Number(rec.savedAt) || 0);
      });
      if (Object.keys(next).length > 0) setCustomModels(next);
      if (maxTs > 0) setMascotAutoSavedAt(function (t) {
        return Math.max(t, maxTs);
      });
    });
    return function () {
      cancelled = true;
    };
  }, []);
  var handleImportMascotModel = useCallback(function (file, targetCharId) {
    var slot = targetCharId && ANIME_MASCOT_CHARACTERS.some(function (c) {
      return c.id === targetCharId;
    }) ? targetCharId : mascotCharacterId;
    var modelName = file.name || 'Custom 3D Model';
    var nextUrl = URL.createObjectURL(file);
    setCustomModels(function (prev) {
      var old = prev[slot];
      if (old && old.url) try {
        URL.revokeObjectURL(old.url);
      } catch (e) {}
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, slot, {
        url: nextUrl,
        name: modelName
      }));
    });
    setMascotCharacterId(slot);
    setMascotEnabled(true);
    MascotAutoSave.saveCustomModel(file, slot).then(function (ok) {
      var ts = MascotAutoSave.saveState({
        customModelName: ok ? modelName : ''
      });
      if (ts) setMascotAutoSavedAt(ts);
    });
  }, [mascotCharacterId]);
  var handleClearMascotModel = useCallback(function (targetCharId) {
    var slot = targetCharId || mascotCharacterId;
    setCustomModels(function (prev) {
      var old = prev[slot];
      if (old && old.url) try {
        URL.revokeObjectURL(old.url);
      } catch (e) {}
      var next = _objectSpread({}, prev);
      delete next[slot];
      return next;
    });
    MascotAutoSave.clearCustomModel(slot);
    if (slot === mascotCharacterId) MascotAutoSave.clearCustomModel();
    var ts = MascotAutoSave.saveState({
      customModelName: ''
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, [mascotCharacterId]);
  var handleAutoSaveMascotPos = useCallback(function (pos) {
    mascotSavedPosRef.current = pos;
    var ts = MascotAutoSave.saveState({
      position: pos
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, []);
  var handleAutoSaveMascotAction = useCallback(function (action) {
    mascotInitialActionRef.current = action;
    var ts = MascotAutoSave.saveState({
      action: action
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, []);
  useEffect(function () {
    return function () {
      Object.values(customModelsRef.current || {}).forEach(function (entry) {
        if (entry && entry.url) try {
          URL.revokeObjectURL(entry.url);
        } catch (e) {}
      });
    };
  }, []);
  var onToggleMascot = useCallback(function () {
    setMascotEnabled(function (v) {
      return !v;
    });
  }, []);
  var onChangeMascotCharacter = useCallback(function (id) {
    var safeId = ANIME_MASCOT_CHARACTERS.some(function (c) {
      return c.id === id;
    }) ? id : 'sofia';
    setMascotCharacterId(safeId);
    setMascotEnabled(true);
  }, []);
  var handleUploadMascotImage = useCallback(function (charId, dataUrl) {
    setCustomMascotImages(function (prev) {
      var next = _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, charId, dataUrl));
      try {
        localStorage.setItem('customMascotImages', JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  }, []);
  var handleClearMascotImage = useCallback(function (charId) {
    setCustomMascotImages(function (prev) {
      var next = _objectSpread({}, prev);
      delete next[charId];
      try {
        localStorage.setItem('customMascotImages', JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  }, []);
  var _useState173 = useState(false),
    _useState174 = _slicedToArray(_useState173, 2),
    showSettingsModal = _useState174[0],
    setShowSettingsModal = _useState174[1];
  var _useState175 = useState(false),
    _useState176 = _slicedToArray(_useState175, 2),
    showEditProfile = _useState176[0],
    setShowEditProfile = _useState176[1];
  var _useState177 = useState(false),
    _useState178 = _slicedToArray(_useState177, 2),
    showGiftModal = _useState178[0],
    setShowGiftModal = _useState178[1];
  var _useState179 = useState(false),
    _useState180 = _slicedToArray(_useState179, 2),
    showFerModal = _useState180[0],
    setShowFerModal = _useState180[1];
  var _useState181 = useState(false),
    _useState182 = _slicedToArray(_useState181, 2),
    showTinyAiModal = _useState182[0],
    setShowTinyAiModal = _useState182[1];
  var _useState183 = useState(false),
    _useState184 = _slicedToArray(_useState183, 2),
    showTinyTtsModal = _useState184[0],
    setShowTinyTtsModal = _useState184[1];
  var _useState185 = useState(false),
    _useState186 = _slicedToArray(_useState185, 2),
    showWebRtcModal = _useState186[0],
    setShowWebRtcModal = _useState186[1];
  var _useState187 = useState(null),
    _useState188 = _slicedToArray(_useState187, 2),
    activeLightboxImage = _useState188[0],
    setActiveLightboxImage = _useState188[1];
  var _useState189 = useState(false),
    _useState190 = _slicedToArray(_useState189, 2),
    showEmojiPicker = _useState190[0],
    setShowEmojiPicker = _useState190[1];
  var _useState191 = useState(function () {
      return window.LocalTinyAI ? window.LocalTinyAI.getStatus() : {
        loaded: false,
        url: '',
        name: '',
        savedUrl: ''
      };
    }),
    _useState192 = _slicedToArray(_useState191, 2),
    tinyAiStatus = _useState192[0],
    setTinyAiStatus = _useState192[1];
  var _useState193 = useState([]),
    _useState194 = _slicedToArray(_useState193, 2),
    cachedTinyModels = _useState194[0],
    setCachedTinyModels = _useState194[1];
  var _useState195 = useState(null),
    _useState196 = _slicedToArray(_useState195, 2),
    tinyDownloadProgress = _useState196[0],
    setTinyDownloadProgress = _useState196[1];
  var _useState197 = useState(''),
    _useState198 = _slicedToArray(_useState197, 2),
    tinyDownloadingId = _useState198[0],
    setTinyDownloadingId = _useState198[1];
  var _useState199 = useState(''),
    _useState200 = _slicedToArray(_useState199, 2),
    tinyError = _useState200[0],
    setTinyError = _useState200[1];
  var _useState201 = useState(function () {
      return window.LocalTinyTTS ? window.LocalTinyTTS.getStatus() : {
        loaded: false,
        voiceId: '',
        name: '',
        savedId: ''
      };
    }),
    _useState202 = _slicedToArray(_useState201, 2),
    tinyTtsStatus = _useState202[0],
    setTinyTtsStatus = _useState202[1];
  var _useState203 = useState([]),
    _useState204 = _slicedToArray(_useState203, 2),
    cachedTtsVoices = _useState204[0],
    setCachedTtsVoices = _useState204[1];
  var _useState205 = useState(null),
    _useState206 = _slicedToArray(_useState205, 2),
    ttsDownloadProgress = _useState206[0],
    setTtsDownloadProgress = _useState206[1];
  var _useState207 = useState(''),
    _useState208 = _slicedToArray(_useState207, 2),
    ttsDownloadingId = _useState208[0],
    setTtsDownloadingId = _useState208[1];
  var _useState209 = useState(''),
    _useState210 = _slicedToArray(_useState209, 2),
    ttsError = _useState210[0],
    setTtsError = _useState210[1];
  var _useState211 = useState(function () {
      return typeof IdleBrainEngine !== 'undefined' ? IdleBrainEngine.getStatus() : null;
    }),
    _useState212 = _slicedToArray(_useState211, 2),
    brainStatus = _useState212[0],
    setBrainStatus = _useState212[1];
  var _useState213 = useState(function () {
      return localStorage.getItem('backendUrl') || window.location.origin;
    }),
    _useState214 = _slicedToArray(_useState213, 2),
    backendUrl = _useState214[0],
    setBackendUrl = _useState214[1];
  var _useState215 = useState(function () {
      return localStorage.getItem('appAuthToken') || '';
    }),
    _useState216 = _slicedToArray(_useState215, 2),
    authToken = _useState216[0],
    setAuthToken = _useState216[1];
  var _useState217 = useState(function () {
      return localStorage.getItem('apiProvider') || 'pollinations';
    }),
    _useState218 = _slicedToArray(_useState217, 2),
    apiProvider = _useState218[0],
    setApiProvider = _useState218[1];
  var _useState219 = useState(function () {
      return localStorage.getItem('thinkingMode') === 'true';
    }),
    _useState220 = _slicedToArray(_useState219, 2),
    thinkingMode = _useState220[0],
    setThinkingMode = _useState220[1];
  var _useState221 = useState(function () {
      return localStorage.getItem('pollinationsModel') || 'openai-fast';
    }),
    _useState222 = _slicedToArray(_useState221, 2),
    pollinationsModel = _useState222[0],
    setPollinationsModel = _useState222[1];
  var _useState223 = useState(function () {
      return localStorage.getItem('groqKey') || '';
    }),
    _useState224 = _slicedToArray(_useState223, 2),
    groqKey = _useState224[0],
    setGroqKey = _useState224[1];
  var _useState225 = useState(function () {
      return localStorage.getItem('groqModel') || 'qwen/qwen3.8-27b';
    }),
    _useState226 = _slicedToArray(_useState225, 2),
    groqModel = _useState226[0],
    setGroqModel = _useState226[1];
  var _useState227 = useState(function () {
      return localStorage.getItem('openrouterKey') || '';
    }),
    _useState228 = _slicedToArray(_useState227, 2),
    openrouterKey = _useState228[0],
    setOpenrouterKey = _useState228[1];
  var _useState229 = useState(function () {
      return localStorage.getItem('openrouterModel') || 'google/gemma-4-31b-it:free';
    }),
    _useState230 = _slicedToArray(_useState229, 2),
    openrouterModel = _useState230[0],
    setOpenrouterModel = _useState230[1];
  var _useState231 = useState(function () {
      return localStorage.getItem('opencodeZenKey') || '';
    }),
    _useState232 = _slicedToArray(_useState231, 2),
    opencodeZenKey = _useState232[0],
    setOpencodeZenKey = _useState232[1];
  var _useState233 = useState(function () {
      return localStorage.getItem('opencodeZenModel') || 'deepseek-v4.1-flash-free';
    }),
    _useState234 = _slicedToArray(_useState233, 2),
    opencodeZenModel = _useState234[0],
    setOpencodeZenModel = _useState234[1];
  var _useState235 = useState(function () {
      return localStorage.getItem('nvidiaKey') || '';
    }),
    _useState236 = _slicedToArray(_useState235, 2),
    nvidiaKey = _useState236[0],
    setNvidiaKey = _useState236[1];
  var _useState237 = useState(function () {
      var saved = localStorage.getItem('nvidiaModel') || '';
      return FREE_PROVIDERS.nvidia.models.some(function (m) {
        return m.id === saved;
      }) ? saved : FREE_PROVIDERS.nvidia.defaultModel;
    }),
    _useState238 = _slicedToArray(_useState237, 2),
    nvidiaModel = _useState238[0],
    setNvidiaModel = _useState238[1];
  var _useState239 = useState(null),
    _useState240 = _slicedToArray(_useState239, 2),
    backendProvidersInfo = _useState240[0],
    setBackendProvidersInfo = _useState240[1];
  var _useState241 = useState(null),
    _useState242 = _slicedToArray(_useState241, 2),
    apiTestStatus = _useState242[0],
    setApiTestStatus = _useState242[1];
  var _useState243 = useState(backendUrl),
    _useState244 = _slicedToArray(_useState243, 2),
    tempBackendUrl = _useState244[0],
    setTempBackendUrl = _useState244[1];
  var _useState245 = useState(authToken),
    _useState246 = _slicedToArray(_useState245, 2),
    tempAuthToken = _useState246[0],
    setTempAuthToken = _useState246[1];
  var _useState247 = useState(apiProvider),
    _useState248 = _slicedToArray(_useState247, 2),
    tempApiProvider = _useState248[0],
    setTempApiProvider = _useState248[1];
  var _useState249 = useState(thinkingMode),
    _useState250 = _slicedToArray(_useState249, 2),
    tempThinkingMode = _useState250[0],
    setTempThinkingMode = _useState250[1];
  var _useState251 = useState(pollinationsModel),
    _useState252 = _slicedToArray(_useState251, 2),
    tempPollinationsModel = _useState252[0],
    setTempPollinationsModel = _useState252[1];
  var _useState253 = useState(groqKey),
    _useState254 = _slicedToArray(_useState253, 2),
    tempGroqKey = _useState254[0],
    setTempGroqKey = _useState254[1];
  var _useState255 = useState(groqModel),
    _useState256 = _slicedToArray(_useState255, 2),
    tempGroqModel = _useState256[0],
    setTempGroqModel = _useState256[1];
  var _useState257 = useState(openrouterKey),
    _useState258 = _slicedToArray(_useState257, 2),
    tempOpenrouterKey = _useState258[0],
    setTempOpenrouterKey = _useState258[1];
  var _useState259 = useState(openrouterModel),
    _useState260 = _slicedToArray(_useState259, 2),
    tempOpenrouterModel = _useState260[0],
    setTempOpenrouterModel = _useState260[1];
  var _useState261 = useState(opencodeZenKey),
    _useState262 = _slicedToArray(_useState261, 2),
    tempOpencodeZenKey = _useState262[0],
    setTempOpencodeZenKey = _useState262[1];
  var _useState263 = useState(opencodeZenModel),
    _useState264 = _slicedToArray(_useState263, 2),
    tempOpencodeZenModel = _useState264[0],
    setTempOpencodeZenModel = _useState264[1];
  var _useState265 = useState(nvidiaKey),
    _useState266 = _slicedToArray(_useState265, 2),
    tempNvidiaKey = _useState266[0],
    setTempNvidiaKey = _useState266[1];
  var _useState267 = useState(nvidiaModel),
    _useState268 = _slicedToArray(_useState267, 2),
    tempNvidiaModel = _useState268[0],
    setTempNvidiaModel = _useState268[1];
  var _useState269 = useState(mode),
    _useState270 = _slicedToArray(_useState269, 2),
    tempMode = _useState270[0],
    setTempMode = _useState270[1];
  var _useState271 = useState(theme),
    _useState272 = _slicedToArray(_useState271, 2),
    tempTheme = _useState272[0],
    setTempTheme = _useState272[1];
  var _useState273 = useState(function () {
      try {
        var saved = localStorage.getItem('userMemories');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
      return ['Masala chai', 'Late-night drives'];
    }),
    _useState274 = _slicedToArray(_useState273, 2),
    memories = _useState274[0],
    setMemories = _useState274[1];
  var _useState275 = useState(function () {
      return localStorage.getItem('responseStyle') || 'cozy';
    }),
    _useState276 = _slicedToArray(_useState275, 2),
    responseStyle = _useState276[0],
    setResponseStyle = _useState276[1];
  var _useState277 = useState(function () {
      return localStorage.getItem('ttsEnabled') === 'true';
    }),
    _useState278 = _slicedToArray(_useState277, 2),
    ttsEnabled = _useState278[0],
    setTtsEnabled = _useState278[1];
  var getIstDateKey = useCallback(function () {
    var dateInput = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : new Date();
    var d = dateInput instanceof Date ? dateInput : new Date(dateInput);
    var ms = Number.isNaN(d.getTime()) ? Date.now() : d.getTime();
    try {
      var _parts$find, _parts$find2, _parts$find3;
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date(ms));
      var y = (_parts$find = parts.find(function (p) {
        return p.type === 'year';
      })) === null || _parts$find === void 0 ? void 0 : _parts$find.value;
      var m = (_parts$find2 = parts.find(function (p) {
        return p.type === 'month';
      })) === null || _parts$find2 === void 0 ? void 0 : _parts$find2.value;
      var day = (_parts$find3 = parts.find(function (p) {
        return p.type === 'day';
      })) === null || _parts$find3 === void 0 ? void 0 : _parts$find3.value;
      if (y && m && day) return "".concat(y, "-").concat(m, "-").concat(day);
    } catch (e) {}
    var ist = new Date(ms + 5.5 * 3600000);
    return "".concat(ist.getUTCFullYear(), "-").concat(String(ist.getUTCMonth() + 1).padStart(2, '0'), "-").concat(String(ist.getUTCDate()).padStart(2, '0'));
  }, []);
  var _useState279 = useState(function () {
      return getDelhiRoutine();
    }),
    _useState280 = _slicedToArray(_useState279, 2),
    delhiRoutine = _useState280[0],
    setDelhiRoutine = _useState280[1];
  var _useState281 = useState(''),
    _useState282 = _slicedToArray(_useState281, 2),
    companionStatusOverride = _useState282[0],
    setCompanionStatusOverride = _useState282[1];
  var wakeTimerRef = useRef(null);
  useEffect(function () {
    var refreshRoutine = function refreshRoutine() {
      return setDelhiRoutine(getDelhiRoutine());
    };
    var id = setInterval(refreshRoutine, 30000);
    var onVisibility = function onVisibility() {
      if (!document.hidden) refreshRoutine();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return function () {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(function () {
    if (!sidebarOpen) return undefined;
    var onKeyDown = function onKeyDown(e) {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return function () {
      return window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);
  var _useState283 = useState(function () {
      return localStorage.getItem('userName') || '';
    }),
    _useState284 = _slicedToArray(_useState283, 2),
    userName = _useState284[0],
    setUserName = _useState284[1];
  var _useState285 = useState(function () {
      return localStorage.getItem('userBio') || '';
    }),
    _useState286 = _slicedToArray(_useState285, 2),
    userBio = _useState286[0],
    setUserBio = _useState286[1];
  var _useState287 = useState(function () {
      return localStorage.getItem('companionName') || 'Sofia';
    }),
    _useState288 = _slicedToArray(_useState287, 2),
    companionName = _useState288[0],
    setCompanionName = _useState288[1];
  var _useState289 = useState(function () {
      return localStorage.getItem('companionBio') || '22 · Design student, masala chai & late-night banter ✨';
    }),
    _useState290 = _slicedToArray(_useState289, 2),
    companionBio = _useState290[0],
    setCompanionBio = _useState290[1];
  var _useState291 = useState(function () {
      return localStorage.getItem('companionGreeting') || '';
    }),
    _useState292 = _slicedToArray(_useState291, 2),
    companionGreeting = _useState292[0],
    setCompanionGreeting = _useState292[1];
  var _useState293 = useState(function () {
      var saved = (localStorage.getItem('companionAvatar') || '').trim();
      if (!saved || saved === 'sofia_avatar.jpg' || saved === '/sofia_avatar.jpg') {
        try {
          localStorage.setItem('companionAvatar', 'sofia_icon.png');
        } catch (e) {}
        return 'sofia_icon.png';
      }
      return saved;
    }),
    _useState294 = _slicedToArray(_useState293, 2),
    companionAvatar = _useState294[0],
    setCompanionAvatar = _useState294[1];
  var _useState295 = useState(userName),
    _useState296 = _slicedToArray(_useState295, 2),
    tempUserName = _useState296[0],
    setTempUserName = _useState296[1];
  var _useState297 = useState(userBio),
    _useState298 = _slicedToArray(_useState297, 2),
    tempUserBio = _useState298[0],
    setTempUserBio = _useState298[1];
  var _useState299 = useState(companionName),
    _useState300 = _slicedToArray(_useState299, 2),
    tempCompanionName = _useState300[0],
    setTempCompanionName = _useState300[1];
  var _useState301 = useState(companionBio),
    _useState302 = _slicedToArray(_useState301, 2),
    tempCompanionBio = _useState302[0],
    setTempCompanionBio = _useState302[1];
  var _useState303 = useState(companionAvatar),
    _useState304 = _slicedToArray(_useState303, 2),
    tempCompanionAvatar = _useState304[0],
    setTempCompanionAvatar = _useState304[1];
  var _useState305 = useState(0),
    _useState306 = _slicedToArray(_useState305, 2),
    moodVal = _useState306[0],
    setMoodVal = _useState306[1];
  var _useState307 = useState(null),
    _useState308 = _slicedToArray(_useState307, 2),
    ferResult = _useState308[0],
    setFerResult = _useState308[1];
  var _useState309 = useState(false),
    _useState310 = _slicedToArray(_useState309, 2),
    ferBusy = _useState310[0],
    setFerBusy = _useState310[1];
  var _useState311 = useState(''),
    _useState312 = _slicedToArray(_useState311, 2),
    ferError = _useState312[0],
    setFerError = _useState312[1];
  var _useState313 = useState(''),
    _useState314 = _slicedToArray(_useState313, 2),
    ferPreviewUrl = _useState314[0],
    setFerPreviewUrl = _useState314[1];
  var _useState315 = useState(false),
    _useState316 = _slicedToArray(_useState315, 2),
    cameraActive = _useState316[0],
    setCameraActive = _useState316[1];
  var _useState317 = useState('user'),
    _useState318 = _slicedToArray(_useState317, 2),
    cameraFacing = _useState318[0],
    setCameraFacing = _useState318[1];
  var _useState319 = useState(false),
    _useState320 = _slicedToArray(_useState319, 2),
    liveScanActive = _useState320[0],
    setLiveScanActive = _useState320[1];
  var ferEmaRef = useRef(null);
  var _useState321 = useState(''),
    _useState322 = _slicedToArray(_useState321, 2),
    giftNote = _useState322[0],
    setGiftNote = _useState322[1];
  var _useState323 = useState(function () {
      try {
        var saved = localStorage.getItem('localState');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
      return {
        affection: 0,
        level: 1,
        xp: 0,
        streak: 1,
        messagesCount: 0,
        achievements: []
      };
    }),
    _useState324 = _slicedToArray(_useState323, 2),
    localState = _useState324[0],
    setLocalState = _useState324[1];
  var chatContainerRef = useRef(null);
  var textareaRef = useRef(null);
  var videoRef = useRef(null);
  var streamRef = useRef(null);
  var typingIntervals = useRef({});
  var seenAchievementsRef = useRef(new Set(localState.achievements || []));
  var toastTimerRef = useRef(null);
  var camSeqRef = useRef(0);
  var isSendingRef = useRef(false);
  var ferModalOpenRef = useRef(false);
  ferModalOpenRef.current = showFerModal;
  var getAuthHeaders = useCallback(function () {
    var extra = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var tokenOverride = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var tok = (tokenOverride !== null ? tokenOverride : authToken || '').trim();
    var h = _objectSpread({}, extra);
    if (tok) h.Authorization = "Bearer ".concat(tok);
    return h;
  }, [authToken]);
  useEffect(function () {
    return function () {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (wakeTimerRef.current) clearTimeout(wakeTimerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(function (t) {
          try {
            t.stop();
          } catch (e) {}
        });
        streamRef.current = null;
      }
    };
  }, []);
  var showToast = useCallback(function (msg) {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(function () {
      return setToastMsg('');
    }, 3800);
  }, []);
  var handleWakeCompanion = useCallback(function () {
    setCompanionStatusOverride('Just woke up for you');
    showToast("".concat(companionName || 'Sofia', " woke up for you"));
    if (wakeTimerRef.current) clearTimeout(wakeTimerRef.current);
    wakeTimerRef.current = setTimeout(function () {
      return setCompanionStatusOverride('');
    }, 12000);
  }, [companionName, showToast]);
  useEffect(function () {
    var isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.setSystemBarColors === 'function') {
        window.SofiaAndroid.setSystemBarColors(isDark ? '#202C33' : '#F0F2F5', !isDark);
      }
    } catch (e) {}
  }, [theme]);
  useEffect(function () {
    try {
      document.body.setAttribute('data-drawer-open', sidebarOpen ? 'true' : 'false');
    } catch (e) {}
  }, [sidebarOpen]);
  useEffect(function () {
    localStorage.setItem('localState', JSON.stringify(localState));
    var current = localState.achievements || [];
    var newlyUnlocked = current.filter(function (k) {
      return !seenAchievementsRef.current.has(k);
    });
    if (newlyUnlocked.length > 0) {
      newlyUnlocked.forEach(function (k) {
        return seenAchievementsRef.current.add(k);
      });
      var meta = ACHIEVEMENT_META[newlyUnlocked[0]];
      showToast("Milestone unlocked: ".concat(meta ? meta.title : newlyUnlocked[0]));
    }
  }, [localState, showToast]);
  useEffect(function () {
    localStorage.setItem('userMemories', JSON.stringify(memories));
  }, [memories]);
  useEffect(function () {
    localStorage.setItem('currentMod', currentMod);
  }, [currentMod]);
  useEffect(function () {
    localStorage.setItem('genderMode', currentGenderMode);
  }, [currentGenderMode]);
  useEffect(function () {
    localStorage.setItem('responseStyle', responseStyle);
    localStorage.setItem('ttsEnabled', ttsEnabled ? 'true' : 'false');
  }, [responseStyle, ttsEnabled]);
  useEffect(function () {
    localStorage.setItem('mascotEnabled', mascotEnabled ? 'true' : 'false');
    localStorage.setItem('mascotCharacterId', mascotCharacterId);
    localStorage.setItem('mascotSize', String(mascotSize));
    localStorage.setItem('mascotBoredomMs', String(mascotBoredomMs));
    var ts = MascotAutoSave.saveState({
      enabled: mascotEnabled,
      characterId: mascotCharacterId,
      size: mascotSize,
      boredomMs: mascotBoredomMs
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, [mascotEnabled, mascotCharacterId, mascotSize, mascotBoredomMs]);
  useEffect(function () {
    var slice = messages.slice(-80);
    try {
      localStorage.setItem('localChatHistory', JSON.stringify(slice));
    } catch (e) {
      try {
        var textOnly = slice.map(function (m) {
          return m.mediaUrl ? _objectSpread(_objectSpread({}, m), {}, {
            mediaUrl: null
          }) : m;
        });
        localStorage.setItem('localChatHistory', JSON.stringify(textOnly));
      } catch (inner) {}
    }
  }, [messages]);
  var refreshTinyCache = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee19() {
    var list;
    return _regeneratorRuntime().wrap(function _callee19$(_context19) {
      while (1) switch (_context19.prev = _context19.next) {
        case 0:
          if (window.LocalTinyAI) {
            _context19.next = 2;
            break;
          }
          return _context19.abrupt("return");
        case 2:
          _context19.next = 4;
          return window.LocalTinyAI.listCachedModels();
        case 4:
          list = _context19.sent;
          setCachedTinyModels(list);
          setTinyAiStatus(window.LocalTinyAI.getStatus());
        case 7:
        case "end":
          return _context19.stop();
      }
    }, _callee19);
  })), []);
  var refreshTinyTtsCache = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee20() {
    var list;
    return _regeneratorRuntime().wrap(function _callee20$(_context20) {
      while (1) switch (_context20.prev = _context20.next) {
        case 0:
          if (window.LocalTinyTTS) {
            _context20.next = 2;
            break;
          }
          return _context20.abrupt("return");
        case 2:
          _context20.next = 4;
          return window.LocalTinyTTS.listCachedVoices();
        case 4:
          list = _context20.sent;
          setCachedTtsVoices(list);
          setTinyTtsStatus(window.LocalTinyTTS.getStatus());
        case 7:
        case "end":
          return _context20.stop();
      }
    }, _callee20);
  })), []);
  useEffect(function () {
    syncDynamicAppIdentity(companionName, companionAvatar);
  }, [companionName, companionAvatar]);
  useEffect(function () {
    if (window.FEREngine) {
      window.FEREngine.loadWeights('models/fer_weights.json').catch(function () {});
    }
    refreshTinyCache();
    refreshTinyTtsCache();
    if (window.LocalTinyTTS) {
      window.LocalTinyTTS.ensureLoadedSavedVoice().then(function (ok) {
        if (ok) refreshTinyTtsCache();
      }).catch(function () {});
    }
    if (mode === 'tiny_local' && window.LocalTinyAI) {
      window.LocalTinyAI.ensureLoadedSavedModel().then(function (ok) {
        if (ok) refreshTinyCache();
      }).catch(function () {});
    }
    return function () {
      return Object.values(typingIntervals.current).forEach(clearInterval);
    };
  }, []);
  useEffect(function () {
    if (showTinyAiModal) {
      setTinyError('');
      refreshTinyCache();
    }
  }, [showTinyAiModal, refreshTinyCache]);
  useEffect(function () {
    if (showTinyTtsModal) {
      setTtsError('');
      refreshTinyTtsCache();
    }
  }, [showTinyTtsModal, refreshTinyTtsCache]);
  useEffect(function () {
    if (showSettingsModal) {
      setTempBackendUrl(backendUrl);
      setTempAuthToken(authToken);
      setTempApiProvider(apiProvider);
      setTempThinkingMode(thinkingMode);
      setTempPollinationsModel(pollinationsModel);
      setTempGroqKey(groqKey);
      setTempGroqModel(groqModel);
      setTempOpenrouterKey(openrouterKey);
      setTempOpenrouterModel(openrouterModel);
      setTempOpencodeZenKey(opencodeZenKey);
      setTempOpencodeZenModel(opencodeZenModel);
      setTempNvidiaKey(nvidiaKey);
      setTempNvidiaModel(nvidiaModel);
      setTempMode(mode);
      setTempTheme(theme);
      setApiTestStatus(null);
    }
  }, [showSettingsModal]);
  useEffect(function () {
    if (showEditProfile) {
      setTempUserName(userName);
      setTempUserBio(userBio);
      setTempCompanionName(companionName);
      setTempCompanionBio(companionBio);
      setTempCompanionAvatar(companionAvatar);
    }
  }, [showEditProfile]);
  var fetchBackendState = useCallback(function () {
    var _ref57 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee21(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee21$(_context21) {
        while (1) switch (_context21.prev = _context21.next) {
          case 0:
            _context21.prev = 0;
            _context21.next = 3;
            return fetch("".concat(url, "/state"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context21.sent;
            if (!res.ok) {
              _context21.next = 11;
              break;
            }
            _context21.next = 7;
            return res.json();
          case 7:
            data = _context21.sent;
            setLocalState({
              affection: data.affection,
              level: data.level,
              xp: data.xp % 100,
              streak: data.streak,
              messagesCount: data.messages_count,
              achievements: data.achievements || []
            });
            if (data.mod) setCurrentMod(resolveClientModKey(data.mod));
            if (data.gender_mode === 'girlfriend' || data.gender_mode === 'boyfriend') {
              setCurrentGenderMode(data.gender_mode);
            }
          case 11:
            _context21.next = 15;
            break;
          case 13:
            _context21.prev = 13;
            _context21.t0 = _context21["catch"](0);
          case 15:
          case "end":
            return _context21.stop();
        }
      }, _callee21, null, [[0, 13]]);
    }));
    return function (_x14) {
      return _ref57.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchBackendProviders = useCallback(function () {
    var _ref58 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee22(url) {
      var res, data, nm, isValid;
      return _regeneratorRuntime().wrap(function _callee22$(_context22) {
        while (1) switch (_context22.prev = _context22.next) {
          case 0:
            _context22.prev = 0;
            _context22.next = 3;
            return fetch("".concat(url, "/providers"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context22.sent;
            if (!res.ok) {
              _context22.next = 11;
              break;
            }
            _context22.next = 7;
            return res.json();
          case 7:
            data = _context22.sent;
            setBackendProvidersInfo(data);
            if (data.active_provider && !localStorage.getItem('apiProviderUserSet')) {
              setApiProvider(data.active_provider);
            }
            if (data.selected_models) {
              if (data.selected_models.groq) setGroqModel(data.selected_models.groq);
              if (data.selected_models.openrouter) setOpenrouterModel(data.selected_models.openrouter);
              if (data.selected_models.opencode_zen) setOpencodeZenModel(data.selected_models.opencode_zen);
              if (data.selected_models.pollinations) setPollinationsModel(data.selected_models.pollinations);
              if (data.selected_models.nvidia) {
                nm = String(data.selected_models.nvidia).trim();
                isValid = FREE_PROVIDERS.nvidia.models.some(function (m) {
                  return m.id === nm;
                });
                setNvidiaModel(isValid ? nm : FREE_PROVIDERS.nvidia.defaultModel);
              }
            }
          case 11:
            _context22.next = 15;
            break;
          case 13:
            _context22.prev = 13;
            _context22.t0 = _context22["catch"](0);
          case 15:
          case "end":
            return _context22.stop();
        }
      }, _callee22, null, [[0, 13]]);
    }));
    return function (_x15) {
      return _ref58.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var loadChatHistory = useCallback(function () {
    var _ref59 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee23(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee23$(_context23) {
        while (1) switch (_context23.prev = _context23.next) {
          case 0:
            _context23.prev = 0;
            _context23.next = 3;
            return fetch("".concat(url, "/history"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context23.sent;
            if (!res.ok) {
              _context23.next = 11;
              break;
            }
            _context23.next = 7;
            return res.json();
          case 7:
            data = _context23.sent;
            if (!(data.history && data.history.length > 0)) {
              _context23.next = 11;
              break;
            }
            setMessages(data.history.map(function (entry, i) {
              return {
                id: "hist-".concat(i, "-").concat(entry.timestamp || i),
                role: entry.role === 'user' ? 'user' : 'ai',
                text: entry.content,
                type: 'text',
                timestamp: new Date(entry.timestamp || Date.now())
              };
            }));
            return _context23.abrupt("return", true);
          case 11:
            _context23.next = 15;
            break;
          case 13:
            _context23.prev = 13;
            _context23.t0 = _context23["catch"](0);
          case 15:
            return _context23.abrupt("return", false);
          case 16:
          case "end":
            return _context23.stop();
        }
      }, _callee23, null, [[0, 13]]);
    }));
    return function (_x16) {
      return _ref59.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchProfile = useCallback(function () {
    var _ref60 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee24(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee24$(_context24) {
        while (1) switch (_context24.prev = _context24.next) {
          case 0:
            _context24.prev = 0;
            _context24.next = 3;
            return fetch("".concat(url, "/profile/me"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context24.sent;
            if (!res.ok) {
              _context24.next = 10;
              break;
            }
            _context24.next = 7;
            return res.json();
          case 7:
            data = _context24.sent;
            if (data.user) {
              setUserName(data.user.user_name || '');
              setUserBio(data.user.bio || '');
            }
            if (data.companion) {
              if (data.companion.name) setCompanionName(data.companion.name);
              if (data.companion.bio !== undefined) setCompanionBio(data.companion.bio);
              if (data.companion.greeting !== undefined) setCompanionGreeting(data.companion.greeting);
              if (data.companion.avatar) setCompanionAvatar(data.companion.avatar.replace(/^\//, ''));
            }
          case 10:
            _context24.next = 14;
            break;
          case 12:
            _context24.prev = 12;
            _context24.t0 = _context24["catch"](0);
          case 14:
          case "end":
            return _context24.stop();
        }
      }, _callee24, null, [[0, 12]]);
    }));
    return function (_x17) {
      return _ref60.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchBrainStatus = useCallback(function () {
    var _ref61 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee25(url) {
      var res;
      return _regeneratorRuntime().wrap(function _callee25$(_context25) {
        while (1) switch (_context25.prev = _context25.next) {
          case 0:
            if (!(mode === 'backend')) {
              _context25.next = 16;
              break;
            }
            _context25.prev = 1;
            _context25.next = 4;
            return fetch("".concat(url, "/brain/status"), {
              headers: getAuthHeaders()
            });
          case 4:
            res = _context25.sent;
            if (!res.ok) {
              _context25.next = 12;
              break;
            }
            _context25.t0 = setBrainStatus;
            _context25.next = 9;
            return res.json();
          case 9:
            _context25.t1 = _context25.sent;
            (0, _context25.t0)(_context25.t1);
            return _context25.abrupt("return");
          case 12:
            _context25.next = 16;
            break;
          case 14:
            _context25.prev = 14;
            _context25.t2 = _context25["catch"](1);
          case 16:
            setBrainStatus(IdleBrainEngine.getStatus());
          case 17:
          case "end":
            return _context25.stop();
        }
      }, _callee25, null, [[1, 14]]);
    }));
    return function (_x18) {
      return _ref61.apply(this, arguments);
    };
  }(), [mode, getAuthHeaders]);
  var handleConsolidateBrain = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee26() {
    var _res2, data, res;
    return _regeneratorRuntime().wrap(function _callee26$(_context26) {
      while (1) switch (_context26.prev = _context26.next) {
        case 0:
          if (!(mode === 'backend')) {
            _context26.next = 17;
            break;
          }
          _context26.prev = 1;
          _context26.next = 4;
          return fetch("".concat(backendUrl, "/brain/consolidate"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 4:
          _res2 = _context26.sent;
          if (!_res2.ok) {
            _context26.next = 13;
            break;
          }
          _context26.next = 8;
          return _res2.json();
        case 8:
          data = _context26.sent;
          _context26.next = 11;
          return fetchBrainStatus(backendUrl);
        case 11:
          showToast(data.replayed > 0 ? "Learned from ".concat(data.replayed, " chat turns") : 'Brain is already up to date');
          return _context26.abrupt("return");
        case 13:
          _context26.next = 17;
          break;
        case 15:
          _context26.prev = 15;
          _context26.t0 = _context26["catch"](1);
        case 17:
          res = IdleBrainEngine.consolidate(memories);
          if (Array.isArray(res.memories)) setMemories(res.memories);
          setBrainStatus(res.brainStatus);
          showToast(res.replayed > 0 ? "Idle brain learned from ".concat(res.replayed, " turns") : 'Brain is already up to date');
        case 21:
        case "end":
          return _context26.stop();
      }
    }, _callee26, null, [[1, 15]]);
  })), [mode, backendUrl, getAuthHeaders, fetchBrainStatus, memories, showToast]);
  var handleForgetBrain = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee27() {
    var res, d;
    return _regeneratorRuntime().wrap(function _callee27$(_context27) {
      while (1) switch (_context27.prev = _context27.next) {
        case 0:
          if (!(mode === 'backend')) {
            _context27.next = 16;
            break;
          }
          _context27.prev = 1;
          _context27.next = 4;
          return fetch("".concat(backendUrl, "/brain/forget"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 4:
          res = _context27.sent;
          if (!res.ok) {
            _context27.next = 12;
            break;
          }
          _context27.next = 8;
          return res.json();
        case 8:
          d = _context27.sent;
          if (d.brain) setBrainStatus(d.brain);
          showToast('Learned brain memory cleared');
          return _context27.abrupt("return");
        case 12:
          _context27.next = 16;
          break;
        case 14:
          _context27.prev = 14;
          _context27.t0 = _context27["catch"](1);
        case 16:
          setBrainStatus(IdleBrainEngine.forgetAll());
          showToast('Learned brain memory cleared');
        case 18:
        case "end":
          return _context27.stop();
      }
    }, _callee27, null, [[1, 14]]);
  })), [mode, backendUrl, getAuthHeaders, showToast]);
  useEffect(function () {
    if (mode === 'backend') {
      fetchBackendState(backendUrl);
      fetchBackendProviders(backendUrl);
      loadChatHistory(backendUrl);
      fetchProfile(backendUrl);
      fetchBrainStatus(backendUrl);
    } else {
      setBrainStatus(IdleBrainEngine.getStatus());
    }
  }, [mode, backendUrl, fetchBackendState, fetchBackendProviders, loadChatHistory, fetchProfile, fetchBrainStatus]);
  useEffect(function () {
    if (mode === 'backend' || isTyping || !brainStatus || !brainStatus.pending_episodes) return;
    var timer = setTimeout(function () {
      var runIdle = function runIdle() {
        var res = IdleBrainEngine.consolidate(memories);
        if (Array.isArray(res.memories) && res.replayed > 0) setMemories(res.memories);
        setBrainStatus(res.brainStatus);
      };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(runIdle, {
          timeout: 2000
        });
      } else {
        runIdle();
      }
    }, 25000);
    return function () {
      return clearTimeout(timer);
    };
  }, [mode, isTyping, messages.length, brainStatus, memories]);
  var getRoutineNoticeBucket = function getRoutineNoticeBucket(phase) {
    if (phase === 'early_morning' || phase === 'morning') return 'morning';
    if (phase === 'sleepy') return 'sleepy';
    if (phase === 'sleeping') return 'sleeping';
    return '';
  };
  var adaptGreetingGender = function adaptGreetingGender(text, genderMode) {
    if (!text) return '';
    if (genderMode !== 'boyfriend') return text;
    return text.replace(/\brahi\b/gi, 'raha').replace(/\bkarti\b/gi, 'karta').replace(/\brehti\b/gi, 'rehta').replace(/\bgayi\b/gi, 'gaya').replace(/\bthi\b/gi, 'tha').replace(/\bsoyi\b/gi, 'soya');
  };
  useEffect(function () {
    var bucket = getRoutineNoticeBucket(delhiRoutine.phase);
    var noticeKey = bucket ? "".concat(getIstDateKey(), ":").concat(bucket) : '';
    var lastKey = function () {
      try {
        return localStorage.getItem('sofiaRoutineNoticeKey') || '';
      } catch (e) {
        return '';
      }
    }();
    if (messages.length === 0) {
      var hasCustomBfGreeting = companionGreeting && !/miss kar rahi thi|chill kar rahi/i.test(companionGreeting);
      var timeGreeting = adaptGreetingGender(delhiRoutine.greeting || '', currentGenderMode);
      var welcome = currentGenderMode === 'girlfriend' ? timeGreeting || companionGreeting || 'Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀' : timeGreeting || (hasCustomBfGreeting ? companionGreeting : 'Heyy! Just finished coffee—kaisa chal raha hai din? ☕');
      if (noticeKey) {
        try {
          localStorage.setItem('sofiaRoutineNoticeKey', noticeKey);
        } catch (e) {}
      }
      setMessages([{
        id: 'welcome-msg',
        role: 'ai',
        text: welcome,
        type: 'text',
        timestamp: new Date()
      }]);
      return;
    }
    if (noticeKey && lastKey !== noticeKey && !isTyping) {
      var proactiveText = adaptGreetingGender(delhiRoutine.greeting || '', currentGenderMode);
      if (proactiveText) {
        try {
          localStorage.setItem('sofiaRoutineNoticeKey', noticeKey);
        } catch (e) {}
        setMessages(function (prev) {
          var lastMsg = prev[prev.length - 1];
          if (lastMsg && lastMsg.role === 'ai' && lastMsg.text === proactiveText) return prev;
          return [].concat(_toConsumableArray(prev), [{
            id: "routine-".concat(Date.now()),
            role: 'ai',
            text: proactiveText,
            type: 'text',
            timestamp: new Date()
          }]);
        });
      }
    }
  }, [currentGenderMode, messages.length, companionGreeting, delhiRoutine.phase, delhiRoutine.greeting, isTyping, getIstDateKey]);
  var scrollToBottom = useCallback(function () {
    var smooth = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
    var el = chatContainerRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }, []);
  useEffect(function () {
    if (!showScrollBottom) {
      requestAnimationFrame(function () {
        return scrollToBottom(false);
      });
    }
  }, [messages, isTyping, showScrollBottom, scrollToBottom]);
  useEffect(function () {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = "".concat(Math.min(128, textareaRef.current.scrollHeight), "px");
    }
  }, [inputValue]);
  var speakText = useCallback(function (text) {
    var forceSpeak = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    if (!ttsEnabled && !forceSpeak) return;
    var clean = (text || '').replace(/\[Thinking:[\s\S]*?\]\s*/g, '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<think>[\s\S]*$/gi, '').replace(/(?:[\u2600-\u27BF]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDEFF])/g, '').replace(/[*_`~#]/g, '').replace(/\(\+\d+\s*affection\)/gi, '').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    var fallbackSysSpeak = function fallbackSysSpeak() {
      var pitch = currentGenderMode === 'boyfriend' ? 0.94 : 1.12;
      var lang = isHinglishTextClient(clean) ? 'hi-IN' : 'en-IN';
      try {
        if (window.SofiaAndroid && typeof window.SofiaAndroid.speakNative === 'function') {
          var started = window.SofiaAndroid.speakNative.length >= 3 ? window.SofiaAndroid.speakNative(clean, pitch, lang) : window.SofiaAndroid.speakNative(clean);
          if (started) return;
        }
      } catch (e) {}
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        var utter = new SpeechSynthesisUtterance(clean);
        utter.lang = lang;
        utter.pitch = pitch;
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    };
    if (window.LocalTinyTTS && window.LocalTinyTTS.isLoaded()) {
      var fellBack = false;
      var triggerOnce = function triggerOnce() {
        if (!fellBack) {
          fellBack = true;
          fallbackSysSpeak();
        }
      };
      window.LocalTinyTTS.speak(clean, {
        onError: triggerOnce
      }).then(function (ok) {
        if (!ok) triggerOnce();
      });
      return;
    }
    fallbackSysSpeak();
  }, [ttsEnabled, currentGenderMode]);
  var spokenTurnRef = useRef(false);
  var simulateTypewriter = useCallback(function (text, msgId) {
    var idx = 0;
    var typed = '';
    if (typingIntervals.current[msgId]) clearInterval(typingIntervals.current[msgId]);
    var step = text.length > 160 ? 3 : 2;
    typingIntervals.current[msgId] = setInterval(function () {
      setMessages(function (prev) {
        if (!prev.some(function (m) {
          return m.id === msgId;
        })) {
          clearInterval(typingIntervals.current[msgId]);
          delete typingIntervals.current[msgId];
          return prev;
        }
        if (idx < text.length) {
          typed += text.slice(idx, idx + step);
          idx += step;
          return prev.map(function (m) {
            return m.id === msgId ? _objectSpread(_objectSpread({}, m), {}, {
              text: typed
            }) : m;
          });
        }
        clearInterval(typingIntervals.current[msgId]);
        delete typingIntervals.current[msgId];
        return prev;
      });
    }, 15);
  }, []);
  var getActiveProviderConfig = useCallback(function () {
    var overrideProvider = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    var def = FREE_PROVIDERS[overrideProvider || apiProvider] || FREE_PROVIDERS.pollinations;
    var modelMap = {
      pollinations: pollinationsModel,
      groq: groqModel,
      openrouter: openrouterModel,
      opencode_zen: opencodeZenModel,
      nvidia: nvidiaModel
    };
    var keyMap = {
      pollinations: '',
      groq: groqKey,
      openrouter: openrouterKey,
      opencode_zen: opencodeZenKey,
      nvidia: nvidiaKey
    };
    return _objectSpread(_objectSpread({}, def), {}, {
      model: modelMap[def.id] || def.defaultModel,
      apiKey: (keyMap[def.id] || '').trim()
    });
  }, [apiProvider, pollinationsModel, groqModel, openrouterModel, opencodeZenModel, nvidiaModel, groqKey, openrouterKey, opencodeZenKey, nvidiaKey]);
  var computeLocalResponse = useCallback(function (text) {
    var intent = detectLocalIntent(text);
    if (isInformationRequestClient(text)) {
      var isHindi = isHinglishTextClient(text);
      var response = isHindi ? currentGenderMode === 'boyfriend' ? 'Iska accurate jawab dene ke liye connected AI provider chahiye. Main guess karke galat information nahi dunga.' : 'Iska accurate jawab dene ke liye connected AI provider chahiye. Main guess karke galat information nahi dungi.' : "I can't verify this using the offline reply templates, so I won't make up an answer. Connect a knowledge-capable provider for this question.";
      return {
        response: response,
        intent: 'information'
      };
    }
    var modKey = resolveClientModKey(currentMod);
    var fallbackPools = {
      girlfriend: {
        default: {
          hi: ['Heyy, batao kya chal raha hai?'],
          en: ['Heyy, tell me more!']
        }
      },
      boyfriend: {
        default: {
          hi: ['Heyy, batao kya chal raha hai?'],
          en: ['Heyy, tell me more!']
        }
      }
    };
    var poolRoot = typeof LOCAL_RESPONSES !== 'undefined' ? LOCAL_RESPONSES : fallbackPools;
    var genderPools = poolRoot[currentGenderMode] || poolRoot.girlfriend;
    var rawPool = genderPools[intent] || genderPools.default;
    if (modKey !== 'friendly' && genderPools[modKey]) {
      rawPool = genderPools[modKey][intent] || genderPools[modKey].default || rawPool;
    }
    var pool = rawPool;
    if (rawPool && !Array.isArray(rawPool) && _typeof(rawPool) === 'object') {
      var reg = isHinglishTextClient(text) ? 'hi' : 'en';
      pool = rawPool[reg] || rawPool.en || rawPool.hi || ['Heyy, batao kya chal raha hai?'];
    }
    var chosen = pool[Math.floor(Math.random() * pool.length)];
    var cleanName = userName && !/^(user|none|null)$/i.test(userName.trim()) ? userName.trim() : 'yaar';
    return {
      response: chosen.replace(/\{name\}/g, cleanName),
      intent: intent
    };
  }, [currentGenderMode, currentMod, userName]);
  var updateLocalMetrics = useCallback(function (intent) {
    var bonusAff = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    setLocalState(function (prev) {
      var affGained = bonusAff;
      if (bonusAff === 0) {
        if (['love', 'affection', 'flirty'].includes(intent)) affGained = 6;else if (intent === 'angry') affGained = -3;else if (['thanks', 'greeting'].includes(intent)) affGained = 3;else affGained = 2;
      }
      var nextAffection = Math.min(10000, Math.max(0, prev.affection + affGained));
      var nextMessagesCount = prev.messagesCount + 1;
      var totalXp = prev.xp + (prev.level - 1) * 100 + 10;
      var nextLevel = Math.floor(totalXp / 100) + 1;
      var nextXp = totalXp % 100;
      var nextAch = _toConsumableArray(prev.achievements || []);
      if (nextMessagesCount >= 1 && !nextAch.includes('first_conversation')) nextAch.push('first_conversation');
      if (nextMessagesCount >= 100 && !nextAch.includes('chatty')) nextAch.push('chatty');
      if (nextAffection >= 100 && !nextAch.includes('friend')) nextAch.push('friend');
      if (nextAffection >= 1000 && !nextAch.includes('close_friend')) nextAch.push('close_friend');
      if (nextAffection >= 5000 && !nextAch.includes('soulmate')) nextAch.push('soulmate');
      if (nextLevel >= 5 && !nextAch.includes('level_5')) nextAch.push('level_5');
      if (nextLevel >= 10 && !nextAch.includes('level_10')) nextAch.push('level_10');
      return {
        affection: nextAffection,
        level: nextLevel,
        xp: nextXp,
        streak: prev.streak || 1,
        messagesCount: nextMessagesCount,
        achievements: nextAch
      };
    });
  }, []);
  var providerHealthRef = useRef({});
  var recordProviderHealth = useCallback(function (providerId, ok) {
    var status = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    var error = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    if (!providerId) return;
    var store = providerHealthRef.current;
    var entry = store[providerId] || {
      failures: 0,
      cooldownUntil: 0,
      lastStatus: null,
      lastError: ''
    };
    entry.lastStatus = status;
    if (ok) {
      entry.failures = 0;
      entry.cooldownUntil = 0;
      entry.lastError = '';
    } else {
      entry.failures += 1;
      entry.lastError = String(error || '').slice(0, 140);
      if (entry.failures >= 3) {
        entry.cooldownUntil = Date.now() + 45000;
      }
    }
    store[providerId] = entry;
  }, []);
  var isProviderCoolingDown = useCallback(function (providerId) {
    var entry = providerHealthRef.current[providerId];
    return Boolean(entry && Date.now() < entry.cooldownUntil);
  }, []);
  var postProviderRequest = useCallback(function () {
    var _ref64 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee28(def, apiKey, payload, targetBackendUrl, targetAuthToken) {
      var opts,
        cleanKey,
        timeoutMs,
        maxRetries,
        baseDelayMs,
        makeHttpErr,
        sleep,
        bUrl,
        hasHttpBackend,
        hasNativeHttp,
        res,
        data,
        err,
        _attempts2,
        attempt,
        _res3,
        _data,
        _err,
        retryableNet,
        headers,
        attempts,
        _attempt,
        _res4,
        _data2,
        _err2,
        _retryableNet,
        _args24 = arguments;
      return _regeneratorRuntime().wrap(function _callee28$(_context28) {
        while (1) switch (_context28.prev = _context28.next) {
          case 0:
            opts = _args24.length > 5 && _args24[5] !== undefined ? _args24[5] : {};
            cleanKey = (apiKey || '').trim();
            timeoutMs = Number(opts.timeoutMs) || 35000;
            maxRetries = opts.maxRetries !== undefined ? Number(opts.maxRetries) : 2;
            baseDelayMs = Number(opts.baseDelayMs) || 500;
            makeHttpErr = function makeHttpErr(data, status) {
              var msg = data && (data.detail || data.error && data.error.message || data.title) || '';
              var err = new Error(msg ? "HTTP ".concat(status, ": ").concat(String(msg).slice(0, 140)) : "HTTP ".concat(status));
              err.status = status;
              return err;
            };
            sleep = function sleep(ms) {
              return new Promise(function (resolve) {
                return setTimeout(resolve, ms);
              });
            };
            if (!(def.id === 'nvidia')) {
              _context28.next = 65;
              break;
            }
            bUrl = (targetBackendUrl || '').replace(/\/+$/, '');
            hasHttpBackend = /^https?:\/\//i.test(bUrl) && !/appassets\.androidplatform\.net/i.test(bUrl);
            hasNativeHttp = typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.httpPostJson === 'function';
            if (!(hasNativeHttp && (cleanKey || !hasHttpBackend))) {
              _context28.next = 23;
              break;
            }
            _context28.next = 14;
            return new Promise(function (resolve, reject) {
              var reqId = "nv_".concat(Date.now(), "_").concat(Math.random().toString(36).slice(2, 8));
              if (!window.__nativeHttpPending) window.__nativeHttpPending = {};
              if (!window.__onNativeHttpResult) {
                window.__onNativeHttpResult = function (id, status, body, err) {
                  var entry = window.__nativeHttpPending && window.__nativeHttpPending[id];
                  if (!entry) return;
                  if (entry.timer) clearTimeout(entry.timer);
                  delete window.__nativeHttpPending[id];
                  if (err) entry.reject(new Error(err));else entry.resolve({
                    status: status,
                    body: body
                  });
                };
              }
              var timer = setTimeout(function () {
                if (!window.__nativeHttpPending || !window.__nativeHttpPending[reqId]) return;
                delete window.__nativeHttpPending[reqId];
                var toErr = new Error('Request timed out contacting NVIDIA API.');
                toErr.status = 504;
                toErr.isTimeout = true;
                reject(toErr);
              }, Math.max(timeoutMs, 50000));
              window.__nativeHttpPending[reqId] = {
                resolve: resolve,
                reject: reject,
                timer: timer
              };
              try {
                window.SofiaAndroid.httpPostJson(reqId, def.url, cleanKey, JSON.stringify(payload));
              } catch (e) {
                clearTimeout(timer);
                delete window.__nativeHttpPending[reqId];
                reject(e);
              }
            });
          case 14:
            res = _context28.sent;
            data = null;
            try {
              data = res.body ? JSON.parse(res.body) : null;
            } catch (e) {}
            if (!(res.status < 200 || res.status >= 300)) {
              _context28.next = 21;
              break;
            }
            err = makeHttpErr(data, res.status);
            recordProviderHealth(def.id, false, res.status, err.message);
            throw err;
          case 21:
            recordProviderHealth(def.id, true, res.status);
            return _context28.abrupt("return", data || {});
          case 23:
            if (hasHttpBackend) {
              _context28.next = 25;
              break;
            }
            throw new Error('NVIDIA blocks direct browser requests (CORS). Run python3 app.py (Backend mode) or use the updated Android APK.');
          case 25:
            _attempts2 = Math.max(1, maxRetries + 1);
            attempt = 0;
          case 27:
            if (!(attempt < _attempts2)) {
              _context28.next = 65;
              break;
            }
            _context28.prev = 28;
            _context28.next = 31;
            return fetchWithTimeout("".concat(bUrl, "/providers/proxy"), {
              method: 'POST',
              headers: getAuthHeaders({
                'Content-Type': 'application/json'
              }, targetAuthToken),
              body: JSON.stringify({
                provider: def.id,
                api_key: cleanKey,
                payload: payload
              })
            }, timeoutMs);
          case 31:
            _res3 = _context28.sent;
            _data = null;
            _context28.prev = 33;
            _context28.next = 36;
            return _res3.json();
          case 36:
            _data = _context28.sent;
            _context28.next = 41;
            break;
          case 39:
            _context28.prev = 39;
            _context28.t0 = _context28["catch"](33);
          case 41:
            if (!_res3.ok) {
              _context28.next = 44;
              break;
            }
            recordProviderHealth(def.id, true, _res3.status);
            return _context28.abrupt("return", _data || {});
          case 44:
            if (!(RETRYABLE_HTTP_STATUSES.includes(_res3.status) && attempt < _attempts2 - 1)) {
              _context28.next = 48;
              break;
            }
            _context28.next = 47;
            return sleep(parseRetryAfterMs(_res3.headers, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
          case 47:
            return _context28.abrupt("continue", 62);
          case 48:
            _err = makeHttpErr(_data, _res3.status);
            recordProviderHealth(def.id, false, _res3.status, _err.message);
            throw _err;
          case 53:
            _context28.prev = 53;
            _context28.t1 = _context28["catch"](28);
            retryableNet = _context28.t1 && (_context28.t1.name === 'AbortError' || _context28.t1 instanceof TypeError);
            if (!(retryableNet && attempt < _attempts2 - 1)) {
              _context28.next = 60;
              break;
            }
            _context28.next = 59;
            return sleep(Math.min(4000, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
          case 59:
            return _context28.abrupt("continue", 62);
          case 60:
            recordProviderHealth(def.id, false, _context28.t1 && _context28.t1.status, _context28.t1 && _context28.t1.message);
            throw _context28.t1;
          case 62:
            attempt++;
            _context28.next = 27;
            break;
          case 65:
            headers = {
              'Content-Type': 'application/json'
            };
            if (cleanKey) headers.Authorization = "Bearer ".concat(cleanKey);
            if (def.id === 'openrouter') {
              headers['HTTP-Referer'] = window.location.origin || 'https://sofia.app';
              headers['X-Title'] = companionName || 'Sofia';
            }
            attempts = Math.max(1, maxRetries + 1);
            _attempt = 0;
          case 70:
            if (!(_attempt < attempts)) {
              _context28.next = 108;
              break;
            }
            _context28.prev = 71;
            _context28.next = 74;
            return fetchWithTimeout(def.url, {
              method: 'POST',
              headers: headers,
              body: JSON.stringify(payload)
            }, timeoutMs);
          case 74:
            _res4 = _context28.sent;
            _data2 = null;
            _context28.prev = 76;
            _context28.next = 79;
            return _res4.json();
          case 79:
            _data2 = _context28.sent;
            _context28.next = 84;
            break;
          case 82:
            _context28.prev = 82;
            _context28.t2 = _context28["catch"](76);
          case 84:
            if (!_res4.ok) {
              _context28.next = 87;
              break;
            }
            recordProviderHealth(def.id, true, _res4.status);
            return _context28.abrupt("return", _data2 || {});
          case 87:
            if (!(RETRYABLE_HTTP_STATUSES.includes(_res4.status) && _attempt < attempts - 1)) {
              _context28.next = 91;
              break;
            }
            _context28.next = 90;
            return sleep(parseRetryAfterMs(_res4.headers, baseDelayMs * Math.pow(2, _attempt) + Math.floor(Math.random() * 200)));
          case 90:
            return _context28.abrupt("continue", 105);
          case 91:
            _err2 = makeHttpErr(_data2, _res4.status);
            recordProviderHealth(def.id, false, _res4.status, _err2.message);
            throw _err2;
          case 96:
            _context28.prev = 96;
            _context28.t3 = _context28["catch"](71);
            _retryableNet = _context28.t3 && (_context28.t3.name === 'AbortError' || _context28.t3 instanceof TypeError);
            if (!(_retryableNet && _attempt < attempts - 1)) {
              _context28.next = 103;
              break;
            }
            _context28.next = 102;
            return sleep(Math.min(4000, baseDelayMs * Math.pow(2, _attempt) + Math.floor(Math.random() * 200)));
          case 102:
            return _context28.abrupt("continue", 105);
          case 103:
            recordProviderHealth(def.id, false, _context28.t3 && _context28.t3.status, _context28.t3 && _context28.t3.message);
            throw _context28.t3;
          case 105:
            _attempt++;
            _context28.next = 70;
            break;
          case 108:
            throw new Error("".concat(def.name, " request failed."));
          case 109:
          case "end":
            return _context28.stop();
        }
      }, _callee28, null, [[28, 53], [33, 39], [71, 96], [76, 82]]);
    }));
    return function (_x19, _x20, _x21, _x22, _x23) {
      return _ref64.apply(this, arguments);
    };
  }(), [getAuthHeaders, companionName, recordProviderHealth]);
  var getDirectFailoverCandidates = useCallback(function (primaryCfg, hasImages) {
    var candidates = [];
    var seen = new Set();
    if (primaryCfg) seen.add("".concat(primaryCfg.id, "::").concat(primaryCfg.model));
    var pushCfg = function pushCfg(pid) {
      var modelOverride = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var c = getActiveProviderConfig(pid);
      if (!c) return;
      var chosenModel = modelOverride || c.model;
      var meta = (c.models || []).find(function (m) {
        return m.id === chosenModel;
      });
      if (hasImages && !(meta && meta.vision)) return;
      if (c.requiresKey && !c.apiKey) return;
      var key = "".concat(pid, "::").concat(chosenModel);
      if (seen.has(key)) return;
      seen.add(key);
      candidates.push(Object.assign({}, c, {
        model: chosenModel
      }));
    };
    if (primaryCfg && primaryCfg.id === 'nvidia' && hasImages) {
      pushCfg('nvidia', 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning');
    } else if (primaryCfg && primaryCfg.id === 'nvidia' && !hasImages) {
      pushCfg('nvidia', 'nvidia/nemotron-3.5-lightning-30b-a3b');
      pushCfg('nvidia', 'qwen/qwen4-35b-a3b');
    } else if (primaryCfg && primaryCfg.id === 'groq' && !hasImages) {
      pushCfg('groq', 'openai/gpt-oss-20b');
      pushCfg('groq', 'allam-2-7b');
    }
    if (hasImages) {
      ['nvidia', 'openrouter', 'opencode_zen'].forEach(function (pid) {
        var def = FREE_PROVIDERS[pid];
        var vModel = def && (def.models || []).find(function (m) {
          return m.vision;
        });
        if (vModel) pushCfg(pid, vModel.id);
      });
    } else {
      ['groq', 'nvidia', 'openrouter', 'opencode_zen'].forEach(function (pid) {
        if (!primaryCfg || pid !== primaryCfg.id) pushCfg(pid);
      });
      if (!primaryCfg || primaryCfg.id !== 'pollinations') {
        pushCfg('pollinations', 'openai-fast');
      }
    }
    var healthy = candidates.filter(function (c) {
      return !isProviderCoolingDown(c.id);
    });
    return healthy.length > 0 ? healthy : candidates;
  }, [getActiveProviderConfig, isProviderCoolingDown]);
  var callDirectCloudProvider = useCallback(function () {
    var _ref65 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee30(userText, historySnapshot) {
      var callOpts,
        forceNoThink,
        isVideoCall,
        imageBase64,
        images,
        hasImages,
        primaryCfg,
        failovers,
        primaryUsable,
        ordered,
        recentMsgs,
        anchors,
        promptCtx,
        effectiveThinking,
        buildUserMessage,
        extractReply,
        runWithCfg,
        lastErr,
        i,
        candidate,
        rawReply,
        evalUserText,
        guard,
        genderHint,
        rewriteGuidance,
        rewritten,
        guard2,
        _args26 = arguments;
      return _regeneratorRuntime().wrap(function _callee30$(_context30) {
        while (1) switch (_context30.prev = _context30.next) {
          case 0:
            callOpts = _args26.length > 2 && _args26[2] !== undefined ? _args26[2] : {};
            forceNoThink = !!callOpts.isCall;
            isVideoCall = !!callOpts.isVideoCall;
            imageBase64 = callOpts.imageBase64 || null;
            images = callOpts.images || null;
            hasImages = Boolean(imageBase64 || images && images.length);
            primaryCfg = getActiveProviderConfig();
            failovers = getDirectFailoverCandidates(primaryCfg, hasImages);
            primaryUsable = (!primaryCfg.requiresKey || Boolean(primaryCfg.apiKey)) && !(hasImages && primaryCfg.id === 'pollinations');
            ordered = [];
            if (primaryUsable && !(isProviderCoolingDown(primaryCfg.id) && failovers.some(function (c) {
              return !isProviderCoolingDown(c.id);
            }))) {
              ordered.push({
                cfg: primaryCfg,
                failover: false
              });
            }
            failovers.forEach(function (c) {
              return ordered.push({
                cfg: c,
                failover: true
              });
            });
            if (!(ordered.length === 0)) {
              _context30.next = 14;
              break;
            }
            throw new Error(primaryCfg.requiresKey && !primaryCfg.apiKey ? "".concat(primaryCfg.name, " API key not configured") : 'No compatible vision provider configured');
          case 14:
            recentMsgs = historySnapshot.filter(function (m) {
              return m.type === 'text' && m.text;
            }).slice(-16).map(function (m) {
              return {
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.text
              };
            });
            anchors = recentMsgs.length < 6 ? getDirectFewShotMessages(currentGenderMode, currentMod) : [];
            promptCtx = {
              companionName: companionName,
              companionBio: companionBio,
              currentMod: currentMod,
              currentGenderMode: currentGenderMode,
              responseStyle: responseStyle,
              moodLabel: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
              affection: localState.affection,
              memories: memories,
              ferResult: ferResult,
              userName: userName,
              userBio: userBio,
              learnedHint: IdleBrainEngine.summarizePrompt()
            };
            effectiveThinking = forceNoThink ? false : thinkingMode;
            buildUserMessage = function buildUserMessage(text) {
              if (imageBase64 || images) {
                var contentParts = [{
                  type: 'text',
                  text: text
                }];
                var allImages = imageBase64 ? [imageBase64] : [];
                if (images) allImages.push.apply(allImages, _toConsumableArray(images));
                allImages.forEach(function (img) {
                  if (typeof img !== 'string' || !img) return;
                  var b64 = img.startsWith('data:image') ? img : "data:image/jpeg;base64,".concat(img);
                  contentParts.push({
                    type: 'image_url',
                    image_url: {
                      url: b64,
                      detail: 'auto'
                    }
                  });
                });
                if (contentParts.length > 1) return contentParts;
              }
              return text;
            };
            extractReply = function extractReply(data) {
              var choices = data && Array.isArray(data.choices) ? data.choices : [];
              var msg = choices[0] && choices[0].message || {};
              var content = (msg.content || '').trim();
              var reasoning = (msg.reasoning || msg.reasoning_content || '').trim();
              var inlineThink = content.match(/<think>([\s\S]*?)<\/think>/i);
              if (inlineThink) {
                if (!reasoning) reasoning = inlineThink[1].trim();
                content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
              }
              content = content.replace(/<think>[\s\S]*$/gi, '').trim();
              return {
                content: content,
                reasoning: reasoning
              };
            };
            runWithCfg = function () {
              var _ref66 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee29(cfg, sysPrompt, allowRetry) {
                var isReasoningModel, informationRequest, payload, reqOpts, data, parsed, retryPayload, retryData, retryParsed;
                return _regeneratorRuntime().wrap(function _callee29$(_context29) {
                  while (1) switch (_context29.prev = _context29.next) {
                    case 0:
                      isReasoningModel = /gpt-oss|qwen|reasoning|big-pickle|r1/i.test(cfg.model || '');
                      informationRequest = isInformationRequestClient(userText);
                      payload = {
                        model: cfg.model,
                        messages: [{
                          role: 'system',
                          content: sysPrompt
                        }].concat(_toConsumableArray(anchors), _toConsumableArray(recentMsgs), [{
                          role: 'user',
                          content: buildUserMessage(userText)
                        }]),
                        temperature: effectiveThinking ? 0.7 : 0.85,
                        max_tokens: effectiveThinking ? 1200 : hasImages || isVideoCall ? Math.max(220, isReasoningModel ? 520 : 220) : informationRequest ? isReasoningModel ? 1200 : 900 : isReasoningModel ? 520 : 160
                      };
                      if (cfg.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(cfg.model || '')) {
                        payload.chat_template_kwargs = {
                          enable_thinking: effectiveThinking
                        };
                      } else if (effectiveThinking && (cfg.id === 'openrouter' || cfg.id === 'opencode_zen')) {
                        payload.reasoning = {
                          enabled: true
                        };
                      }
                      reqOpts = {
                        timeoutMs: forceNoThink ? 18000 : 35000,
                        maxRetries: allowRetry ? forceNoThink ? 1 : 2 : 0
                      };
                      _context29.next = 7;
                      return postProviderRequest(cfg, cfg.apiKey, payload, backendUrl, authToken, reqOpts);
                    case 7:
                      data = _context29.sent;
                      parsed = extractReply(data);
                      if (!(!parsed.content && parsed.reasoning)) {
                        _context29.next = 17;
                        break;
                      }
                      retryPayload = Object.assign({}, payload, {
                        max_tokens: Math.max(payload.max_tokens || 200, 420)
                      });
                      if (cfg.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(cfg.model || '')) {
                        retryPayload.chat_template_kwargs = {
                          enable_thinking: false
                        };
                      } else {
                        delete retryPayload.reasoning;
                      }
                      _context29.next = 14;
                      return postProviderRequest(cfg, cfg.apiKey, retryPayload, backendUrl, authToken, {
                        timeoutMs: reqOpts.timeoutMs,
                        maxRetries: 0
                      });
                    case 14:
                      retryData = _context29.sent;
                      retryParsed = extractReply(retryData);
                      if (retryParsed.content) parsed = {
                        content: retryParsed.content,
                        reasoning: ''
                      };
                    case 17:
                      if (!(effectiveThinking && parsed.reasoning && parsed.content)) {
                        _context29.next = 19;
                        break;
                      }
                      return _context29.abrupt("return", "[Thinking: ".concat(parsed.reasoning, "]\n\n").concat(parsed.content));
                    case 19:
                      return _context29.abrupt("return", parsed.content);
                    case 20:
                    case "end":
                      return _context29.stop();
                  }
                }, _callee29);
              }));
              return function runWithCfg(_x26, _x27, _x28) {
                return _ref66.apply(this, arguments);
              };
            }();
            lastErr = null;
            i = 0;
          case 23:
            if (!(i < ordered.length)) {
              _context30.next = 56;
              break;
            }
            candidate = ordered[i];
            _context30.prev = 25;
            _context30.next = 28;
            return runWithCfg(candidate.cfg, buildDirectSystemPrompt(promptCtx), !candidate.failover);
          case 28:
            rawReply = _context30.sent;
            if (rawReply) {
              _context30.next = 33;
              break;
            }
            recordProviderHealth(candidate.cfg.id, false, 200, 'empty reply');
            lastErr = new Error("".concat(candidate.cfg.name, " returned an empty reply."));
            return _context30.abrupt("continue", 53);
          case 33:
            evalUserText = callOpts.rawUserText !== undefined ? callOpts.rawUserText : userText;
            guard = enforceGirlfriendReplyClient(rawReply, evalUserText, currentGenderMode);
            if (!guard.needsRewrite) {
              _context30.next = 46;
              break;
            }
            genderHint = currentGenderMode === 'girlfriend' ? "Use strictly FEMININE Hindi verbs (karti/rehti/rahi, NEVER karta/rehta/raha)." : "Use strictly MASCULINE Hindi verbs (karta/rehta/raha, NEVER karti/rehti/rahi).";
            rewriteGuidance = isInformationRequestClient(evalUserText) ? 'Answer the original question directly. Preserve useful facts, explanations, steps, examples, code, and Markdown structure. Do not compress a factual or technical answer into one or two sentences.' : 'For casual conversation, use one or two natural WhatsApp sentences. Do not add unnecessary explanations.';
            _context30.next = 40;
            return runWithCfg(candidate.cfg, buildDirectSystemPrompt(_objectSpread(_objectSpread({}, promptCtx), {}, {
              rewriteFeedback: "Your draft failed persona check. Rewrite only the parts that need correction. " + "".concat(rewriteGuidance, " Match the partner's language. ").concat(genderHint, " ") + "Avoid robotic, AI, and anime clich\xE9s."
            })), false);
          case 40:
            rewritten = _context30.sent;
            guard2 = enforceGirlfriendReplyClient(rewritten || rawReply, evalUserText, currentGenderMode);
            if (callOpts.onMeta) callOpts.onMeta({
              provider: candidate.cfg.name,
              providerId: candidate.cfg.id,
              model: candidate.cfg.model,
              failover: candidate.failover
            });
            if (!(!guard2.needsRewrite && guard2.clean)) {
              _context30.next = 45;
              break;
            }
            return _context30.abrupt("return", guard2.clean);
          case 45:
            return _context30.abrupt("return", computeLocalResponse(evalUserText).response);
          case 46:
            if (callOpts.onMeta) callOpts.onMeta({
              provider: candidate.cfg.name,
              providerId: candidate.cfg.id,
              model: candidate.cfg.model,
              failover: candidate.failover
            });
            return _context30.abrupt("return", guard.clean);
          case 50:
            _context30.prev = 50;
            _context30.t0 = _context30["catch"](25);
            lastErr = _context30.t0;
          case 53:
            i++;
            _context30.next = 23;
            break;
          case 56:
            throw lastErr || new Error('All AI providers failed.');
          case 57:
          case "end":
            return _context30.stop();
        }
      }, _callee30, null, [[25, 50]]);
    }));
    return function (_x24, _x25) {
      return _ref65.apply(this, arguments);
    };
  }(), [getActiveProviderConfig, getDirectFailoverCandidates, isProviderCoolingDown, recordProviderHealth, postProviderRequest, backendUrl, authToken, currentGenderMode, companionName, companionBio, currentMod, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, thinkingMode, computeLocalResponse]);
  var callTinyLocalAI = useCallback(function () {
    var _ref67 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee31(userText, historySnapshot) {
      var sys, recentMsgs, rawReply, guard;
      return _regeneratorRuntime().wrap(function _callee31$(_context31) {
        while (1) switch (_context31.prev = _context31.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context31.next = 2;
              break;
            }
            throw new Error('Tiny AI engine not available');
          case 2:
            sys = buildDirectSystemPrompt({
              companionName: companionName,
              companionBio: companionBio,
              currentMod: currentMod,
              currentGenderMode: currentGenderMode,
              responseStyle: responseStyle,
              moodLabel: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
              affection: localState.affection,
              memories: memories.slice(-3),
              ferResult: ferResult,
              userName: userName,
              userBio: userBio,
              learnedHint: IdleBrainEngine.summarizePrompt()
            });
            recentMsgs = historySnapshot.filter(function (m) {
              return m.type === 'text' && m.text;
            }).slice(-6).map(function (m) {
              return {
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.text
              };
            });
            _context31.next = 6;
            return window.LocalTinyAI.generateReply([{
              role: 'system',
              content: sys
            }].concat(_toConsumableArray(recentMsgs), [{
              role: 'user',
              content: userText
            }]), {
              nPredict: 72,
              temperature: 0.72,
              companionName: companionName,
              genderMode: currentGenderMode
            });
          case 6:
            rawReply = _context31.sent;
            guard = enforceGirlfriendReplyClient(rawReply, userText, currentGenderMode);
            if (!(!guard.needsRewrite && guard.clean)) {
              _context31.next = 10;
              break;
            }
            return _context31.abrupt("return", guard.clean);
          case 10:
            return _context31.abrupt("return", computeLocalResponse(userText).response);
          case 11:
          case "end":
            return _context31.stop();
        }
      }, _callee31);
    }));
    return function (_x29, _x30) {
      return _ref67.apply(this, arguments);
    };
  }(), [companionName, companionBio, currentMod, currentGenderMode, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, computeLocalResponse]);
  var generateCallReply = useCallback(function () {
    var _ref68 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee32(spokenText) {
      var callOpts,
        isVideoCall,
        imageBase64,
        charObj,
        outfitObj,
        visualTag,
        callCue,
        cfg,
        res,
        data,
        _args28 = arguments;
      return _regeneratorRuntime().wrap(function _callee32$(_context32) {
        while (1) switch (_context32.prev = _context32.next) {
          case 0:
            callOpts = _args28.length > 1 && _args28[1] !== undefined ? _args28[1] : {};
            isVideoCall = !!callOpts.isVideoCall;
            imageBase64 = callOpts.imageBase64 || null;
            charObj = ANIME_MASCOT_CHARACTERS.find(function (c) {
              return c.id === mascotCharacterId;
            });
            outfitObj = typeof VIDEOCALL_OUTFITS !== 'undefined' ? VIDEOCALL_OUTFITS.find(function (o) {
              return o.id === videoCallOutfitId;
            }) : null;
            visualTag = isVideoCall && charObj ? " (Video call persona: ".concat(charObj.name, ", wearing ").concat(outfitObj ? outfitObj.label : videoCallOutfitId, ")") : '';
            callCue = isVideoCall ? "[Video call".concat(visualTag, ": react naturally in 1-2 short expressive spoken sentences] ").concat(spokenText) : "[Phone call: reply in 1 super short natural spoken sentence, under 15 words, zero emojis] ".concat(spokenText);
            if (!(mode === 'backend')) {
              _context32.next = 25;
              break;
            }
            _context32.prev = 8;
            cfg = getActiveProviderConfig();
            _context32.next = 12;
            return fetchWithTimeout("".concat(backendUrl, "/chat"), {
              method: 'POST',
              headers: getAuthHeaders({
                'Content-Type': 'application/json'
              }),
              body: JSON.stringify({
                message: spokenText,
                mod: currentMod,
                gender_mode: currentGenderMode,
                api_provider: apiProvider,
                model: cfg.model,
                thinking_mode: false,
                is_voice_call: !isVideoCall,
                is_video_call: isVideoCall,
                image_base64: imageBase64,
                response_style: responseStyle,
                mood_state: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
                user_name: userName || 'User'
              })
            }, 20000);
          case 12:
            res = _context32.sent;
            if (!res.ok) {
              _context32.next = 21;
              break;
            }
            _context32.next = 16;
            return res.json();
          case 16:
            data = _context32.sent;
            _context32.next = 19;
            return fetchBackendState(backendUrl);
          case 19:
            if (!data.response) {
              _context32.next = 21;
              break;
            }
            return _context32.abrupt("return", data.response);
          case 21:
            _context32.next = 25;
            break;
          case 23:
            _context32.prev = 23;
            _context32.t0 = _context32["catch"](8);
          case 25:
            if (!(mode === 'tiny_local')) {
              _context32.next = 34;
              break;
            }
            _context32.prev = 26;
            _context32.next = 29;
            return callTinyLocalAI(callCue, messages);
          case 29:
            return _context32.abrupt("return", _context32.sent);
          case 32:
            _context32.prev = 32;
            _context32.t1 = _context32["catch"](26);
          case 34:
            if (!(mode === 'direct' || mode === 'backend')) {
              _context32.next = 43;
              break;
            }
            _context32.prev = 35;
            _context32.next = 38;
            return callDirectCloudProvider(callCue, messages, {
              isCall: true,
              isVideoCall: isVideoCall,
              imageBase64: imageBase64
            });
          case 38:
            return _context32.abrupt("return", _context32.sent);
          case 41:
            _context32.prev = 41;
            _context32.t2 = _context32["catch"](35);
          case 43:
            return _context32.abrupt("return", computeLocalResponse(spokenText).response);
          case 44:
          case "end":
            return _context32.stop();
        }
      }, _callee32, null, [[8, 23], [26, 32], [35, 41]]);
    }));
    return function (_x31) {
      return _ref68.apply(this, arguments);
    };
  }(), [mode, backendUrl, currentMod, currentGenderMode, apiProvider, responseStyle, moodVal, userName, mascotCharacterId, videoCallOutfitId, getActiveProviderConfig, fetchBackendState, callTinyLocalAI, callDirectCloudProvider, messages, computeLocalResponse]);
  var generateCallOpener = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee33() {
    var _ref70,
      _ref70$direction,
      direction,
      _ref70$reason,
      reason,
      instantFallback,
      cue,
      live,
      cfg,
      res,
      data,
      _args29 = arguments;
    return _regeneratorRuntime().wrap(function _callee33$(_context33) {
      while (1) switch (_context33.prev = _context33.next) {
        case 0:
          _ref70 = _args29.length > 0 && _args29[0] !== undefined ? _args29[0] : {}, _ref70$direction = _ref70.direction, direction = _ref70$direction === void 0 ? 'outgoing' : _ref70$direction, _ref70$reason = _ref70.reason, reason = _ref70$reason === void 0 ? '' : _ref70$reason;
          instantFallback = pickCallOpener(delhiRoutine, currentGenderMode, currentMod, direction, reason);
          cue = direction === 'incoming' ? "[You just called your partner (".concat(reason || 'missing them', "). Say 1 super short natural Hinglish/English opening line to start talking immediately, under 14 words, zero emojis.]") : "[Your partner just called you on voice call. Greet them warmly in 1 super short natural Hinglish/English line, under 14 words, zero emojis.]";
          if (!(mode === 'direct')) {
            _context33.next = 16;
            break;
          }
          _context33.prev = 4;
          _context33.next = 7;
          return callDirectCloudProvider(cue, messages.slice(-6), {
            isCall: true,
            openerMode: true
          });
        case 7:
          live = _context33.sent;
          if (!(live && live.trim())) {
            _context33.next = 10;
            break;
          }
          return _context33.abrupt("return", live.trim());
        case 10:
          _context33.next = 14;
          break;
        case 12:
          _context33.prev = 12;
          _context33.t0 = _context33["catch"](4);
        case 14:
          _context33.next = 32;
          break;
        case 16:
          if (!(mode === 'backend')) {
            _context33.next = 32;
            break;
          }
          _context33.prev = 17;
          cfg = getActiveProviderConfig();
          _context33.next = 21;
          return fetchWithTimeout("".concat(backendUrl, "/chat"), {
            method: 'POST',
            headers: getAuthHeaders({
              'Content-Type': 'application/json'
            }),
            body: JSON.stringify({
              message: cue,
              mod: currentMod,
              gender_mode: currentGenderMode,
              api_provider: apiProvider,
              model: cfg.model,
              thinking_mode: false,
              is_voice_call: true,
              response_style: responseStyle,
              mood_state: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
              user_name: userName || 'User'
            })
          }, 1700);
        case 21:
          res = _context33.sent;
          if (!res.ok) {
            _context33.next = 28;
            break;
          }
          _context33.next = 25;
          return res.json();
        case 25:
          data = _context33.sent;
          if (!(data && data.response)) {
            _context33.next = 28;
            break;
          }
          return _context33.abrupt("return", String(data.response).trim());
        case 28:
          _context33.next = 32;
          break;
        case 30:
          _context33.prev = 30;
          _context33.t1 = _context33["catch"](17);
        case 32:
          return _context33.abrupt("return", instantFallback);
        case 33:
        case "end":
          return _context33.stop();
      }
    }, _callee33, null, [[4, 12], [17, 30]]);
  })), [delhiRoutine, currentGenderMode, currentMod, mode, messages, callDirectCloudProvider, getActiveProviderConfig, backendUrl, getAuthHeaders, apiProvider, responseStyle, moodVal, userName]);
  var appendCallLogMessage = useCallback(function (_ref71) {
    var _ref71$kind = _ref71.kind,
      kind = _ref71$kind === void 0 ? 'Voice' : _ref71$kind,
      _ref71$status = _ref71.status,
      status = _ref71$status === void 0 ? 'completed' : _ref71$status,
      _ref71$duration = _ref71.duration,
      duration = _ref71$duration === void 0 ? 0 : _ref71$duration,
      _ref71$direction = _ref71.direction,
      direction = _ref71$direction === void 0 ? 'outgoing' : _ref71$direction,
      _ref71$reason = _ref71.reason,
      reason = _ref71$reason === void 0 ? '' : _ref71$reason,
      _ref71$ts = _ref71.ts,
      ts = _ref71$ts === void 0 ? null : _ref71$ts;
    var durSec = Math.max(0, Math.round(Number(duration) || 0));
    var fmt = durSec === 0 ? 'Under 1s' : "".concat(String(Math.floor(durSec / 60)).padStart(2, '0'), ":").concat(String(durSec % 60).padStart(2, '0'));
    var isInternalReason = /test\s+incoming\s+call/i.test(String(reason || ''));
    var desc = status === 'missed' || status === 'declined' ? !reason || isInternalReason ? 'Tap to call back' : reason : fmt;
    setMessages(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        id: "call-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 6)),
        role: 'ai',
        text: desc,
        type: 'call_log',
        callKind: kind,
        callStatus: status,
        callDirection: direction,
        timestamp: ts ? new Date(ts) : new Date()
      }]);
    });
  }, []);
  var callSession = useCallSession({
    companionName: companionName,
    currentGenderMode: currentGenderMode,
    onGenerateCallReply: generateCallReply,
    onGenerateCallOpener: generateCallOpener,
    onCallTranscriptTurn: useCallback(function (heard, reply) {
      var meta = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      if (meta && meta.openerOnly) {
        if (reply) {
          setMessages(function (prev) {
            return [].concat(_toConsumableArray(prev), [{
              id: "ca-".concat(Date.now()),
              role: 'ai',
              text: reply,
              type: 'text',
              timestamp: new Date()
            }]);
          });
        }
        return;
      }
      setMessages(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          id: "cu-".concat(Date.now()),
          role: 'user',
          text: heard,
          type: 'text',
          timestamp: new Date()
        }, {
          id: "ca-".concat(Date.now() + 1),
          role: 'ai',
          text: reply,
          type: 'text',
          timestamp: new Date()
        }]);
      });
      if (mode !== 'backend') {
        updateLocalMetrics(detectLocalIntent(heard));
      }
    }, [mode, updateLocalMetrics]),
    onCallLogEvent: appendCallLogMessage,
    onCallSummary: useCallback(function (summaryText) {
      showToast(summaryText);
    }, [showToast]),
    onErrorToast: showToast
  });
  var isCallActiveRef = useRef(false);
  isCallActiveRef.current = Boolean(callSession.activeCall);
  var startCallRef = useRef(null);
  startCallRef.current = callSession.startCall;
  var startIncomingCallRef = useRef(null);
  startIncomingCallRef.current = callSession.startIncomingCall;
  var callFromChatEnabledRef = useRef(true);
  var handleDownloadTinyModel = useCallback(function () {
    var _ref72 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee34(modelEntryOrUrl) {
      var isStr, busyKey, res;
      return _regeneratorRuntime().wrap(function _callee34$(_context34) {
        while (1) switch (_context34.prev = _context34.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context34.next = 2;
              break;
            }
            return _context34.abrupt("return");
          case 2:
            isStr = typeof modelEntryOrUrl === 'string';
            busyKey = isStr ? '__custom__' : modelEntryOrUrl.id;
            setTinyError('');
            setTinyDownloadingId(busyKey);
            setTinyDownloadProgress({
              loaded: 0,
              total: 0,
              percent: 0,
              stage: 'downloading'
            });
            _context34.prev = 7;
            _context34.next = 10;
            return window.LocalTinyAI.downloadAndLoadModel(modelEntryOrUrl, function (p) {
              return setTinyDownloadProgress(p);
            });
          case 10:
            res = _context34.sent;
            _context34.next = 13;
            return refreshTinyCache();
          case 13:
            setMode('tiny_local');
            setTempMode('tiny_local');
            localStorage.setItem('mode', 'tiny_local');
            setLastActiveModeLabel("Tiny AI \xB7 ".concat(res.name));
            showToast("Loaded offline: ".concat(res.name));
            _context34.next = 23;
            break;
          case 20:
            _context34.prev = 20;
            _context34.t0 = _context34["catch"](7);
            if (_context34.t0 && _context34.t0.name === 'AbortError') {
              setTinyError('Download cancelled.');
            } else {
              setTinyError((_context34.t0 === null || _context34.t0 === void 0 ? void 0 : _context34.t0.message) || 'Failed to download/load model');
            }
          case 23:
            _context34.prev = 23;
            setTinyDownloadingId('');
            setTinyDownloadProgress(null);
            return _context34.finish(23);
          case 27:
          case "end":
            return _context34.stop();
        }
      }, _callee34, null, [[7, 20, 23, 27]]);
    }));
    return function (_x32) {
      return _ref72.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleLoadLocalTinyFile = useCallback(function () {
    var _ref73 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee35(file) {
      var res;
      return _regeneratorRuntime().wrap(function _callee35$(_context35) {
        while (1) switch (_context35.prev = _context35.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context35.next = 2;
              break;
            }
            return _context35.abrupt("return");
          case 2:
            setTinyError('');
            setTinyDownloadingId('__file__');
            setTinyDownloadProgress({
              loaded: file.size,
              total: file.size,
              percent: 100,
              stage: 'loading'
            });
            _context35.prev = 5;
            _context35.next = 8;
            return window.LocalTinyAI.loadLocalGgufFile(file, function (p) {
              return setTinyDownloadProgress(p);
            });
          case 8:
            res = _context35.sent;
            _context35.next = 11;
            return refreshTinyCache();
          case 11:
            setMode('tiny_local');
            setTempMode('tiny_local');
            localStorage.setItem('mode', 'tiny_local');
            setLastActiveModeLabel("Tiny AI \xB7 ".concat(res.name));
            showToast("Loaded local file: ".concat(res.name));
            _context35.next = 21;
            break;
          case 18:
            _context35.prev = 18;
            _context35.t0 = _context35["catch"](5);
            setTinyError((_context35.t0 === null || _context35.t0 === void 0 ? void 0 : _context35.t0.message) || 'Failed to load .gguf file');
          case 21:
            _context35.prev = 21;
            setTinyDownloadingId('');
            setTinyDownloadProgress(null);
            return _context35.finish(21);
          case 25:
          case "end":
            return _context35.stop();
        }
      }, _callee35, null, [[5, 18, 21, 25]]);
    }));
    return function (_x33) {
      return _ref73.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleDeleteTinyModel = useCallback(function () {
    var _ref74 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee36(url) {
      return _regeneratorRuntime().wrap(function _callee36$(_context36) {
        while (1) switch (_context36.prev = _context36.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context36.next = 2;
              break;
            }
            return _context36.abrupt("return");
          case 2:
            _context36.prev = 2;
            _context36.next = 5;
            return window.LocalTinyAI.deleteCachedModel(url);
          case 5:
            _context36.next = 7;
            return refreshTinyCache();
          case 7:
            showToast('Cached tiny model removed');
            _context36.next = 13;
            break;
          case 10:
            _context36.prev = 10;
            _context36.t0 = _context36["catch"](2);
            setTinyError((_context36.t0 === null || _context36.t0 === void 0 ? void 0 : _context36.t0.message) || 'Could not remove cached model');
          case 13:
          case "end":
            return _context36.stop();
        }
      }, _callee36, null, [[2, 10]]);
    }));
    return function (_x34) {
      return _ref74.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleDownloadTinyTtsVoice = useCallback(function () {
    var _ref75 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee37(voiceEntry) {
      var res;
      return _regeneratorRuntime().wrap(function _callee37$(_context37) {
        while (1) switch (_context37.prev = _context37.next) {
          case 0:
            if (window.LocalTinyTTS) {
              _context37.next = 2;
              break;
            }
            return _context37.abrupt("return");
          case 2:
            setTtsError('');
            setTtsDownloadingId(voiceEntry.id);
            setTtsDownloadProgress({
              loaded: 0,
              total: 0,
              percent: 0,
              stage: 'downloading'
            });
            _context37.prev = 5;
            _context37.next = 8;
            return window.LocalTinyTTS.downloadAndLoadVoice(voiceEntry, function (p) {
              return setTtsDownloadProgress(p);
            });
          case 8:
            res = _context37.sent;
            _context37.next = 11;
            return refreshTinyTtsCache();
          case 11:
            setTtsEnabled(true);
            showToast("Offline voice active: ".concat(res.name));
            _context37.next = 18;
            break;
          case 15:
            _context37.prev = 15;
            _context37.t0 = _context37["catch"](5);
            if (_context37.t0 && _context37.t0.name === 'AbortError') {
              setTtsError('Voice download cancelled.');
            } else {
              setTtsError((_context37.t0 === null || _context37.t0 === void 0 ? void 0 : _context37.t0.message) || 'Failed to download/load offline voice');
            }
          case 18:
            _context37.prev = 18;
            setTtsDownloadingId('');
            setTtsDownloadProgress(null);
            return _context37.finish(18);
          case 22:
          case "end":
            return _context37.stop();
        }
      }, _callee37, null, [[5, 15, 18, 22]]);
    }));
    return function (_x35) {
      return _ref75.apply(this, arguments);
    };
  }(), [refreshTinyTtsCache, showToast]);
  var handleDeleteTinyTtsVoice = useCallback(function () {
    var _ref76 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee38(voiceId) {
      return _regeneratorRuntime().wrap(function _callee38$(_context38) {
        while (1) switch (_context38.prev = _context38.next) {
          case 0:
            if (window.LocalTinyTTS) {
              _context38.next = 2;
              break;
            }
            return _context38.abrupt("return");
          case 2:
            _context38.prev = 2;
            _context38.next = 5;
            return window.LocalTinyTTS.deleteCachedVoice(voiceId);
          case 5:
            _context38.next = 7;
            return refreshTinyTtsCache();
          case 7:
            showToast('Cached offline voice removed');
            _context38.next = 13;
            break;
          case 10:
            _context38.prev = 10;
            _context38.t0 = _context38["catch"](2);
            setTtsError((_context38.t0 === null || _context38.t0 === void 0 ? void 0 : _context38.t0.message) || 'Could not remove cached voice');
          case 13:
          case "end":
            return _context38.stop();
        }
      }, _callee38, null, [[2, 10]]);
    }));
    return function (_x36) {
      return _ref76.apply(this, arguments);
    };
  }(), [refreshTinyTtsCache, showToast]);
  var handleTestTinyTtsVoice = useCallback(function () {
    if (!window.LocalTinyTTS) return;
    var spk = (companionName || '').trim() || (currentGenderMode === 'boyfriend' ? 'Leo' : 'Sofia');
    var sample = currentGenderMode === 'boyfriend' ? "Heyy, main ".concat(spk, " hoon! Tum kaisi ho, aaj ka din kaisa raha?") : "Heyy, main ".concat(spk, " hoon! Tum kaise ho, let us talk offline together.");
    window.LocalTinyTTS.speak(sample, {
      onError: function onError(e) {
        return setTtsError((e === null || e === void 0 ? void 0 : e.message) || 'Voice synthesis failed');
      }
    });
  }, [currentGenderMode, companionName]);
  var handleSendMessage = useCallback(function () {
    var _ref77 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee39(textToSend) {
      var customType,
        customMedia,
        callOpts,
        text,
        newUserMessage,
        historyBefore,
        responseText,
        companionType,
        companionMedia,
        isVideoCall,
        _imageBase,
        _images,
        hasImage,
        directCallOpts,
        visionPromptText,
        visionUnavailableReply,
        quickLine,
        callMsgId,
        cfg,
        res,
        data,
        usedMeta,
        cls,
        local,
        curStatus,
        _local,
        _usedMeta,
        _cls,
        _local2,
        _local3,
        companionMsgId,
        shouldSpeak,
        _args35 = arguments;
      return _regeneratorRuntime().wrap(function _callee39$(_context39) {
        while (1) switch (_context39.prev = _context39.next) {
          case 0:
            customType = _args35.length > 1 && _args35[1] !== undefined ? _args35[1] : 'text';
            customMedia = _args35.length > 2 && _args35[2] !== undefined ? _args35[2] : null;
            callOpts = _args35.length > 3 && _args35[3] !== undefined ? _args35[3] : {};
            if (!isSendingRef.current) {
              _context39.next = 5;
              break;
            }
            return _context39.abrupt("return");
          case 5:
            text = (textToSend !== undefined ? textToSend : inputValue).trim();
            if (!(!text && !customMedia)) {
              _context39.next = 8;
              break;
            }
            return _context39.abrupt("return");
          case 8:
            isSendingRef.current = true;
            if (customType === 'text' || customType === 'image') setInputValue('');
            setShowScrollBottom(false);
            newUserMessage = {
              id: "u-".concat(Date.now()),
              role: 'user',
              text: text,
              type: customType,
              mediaUrl: customMedia,
              timestamp: new Date(),
              duration: customType === 'voice' ? '0:04' : null
            };
            historyBefore = _toConsumableArray(messages);
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [newUserMessage]);
            });
            setIsTyping(true);
            if (recordUserActivityRef.current) recordUserActivityRef.current();
            _context39.prev = 16;
            responseText = '';
            companionType = 'text';
            companionMedia = null;
            isVideoCall = !!callOpts.isVideoCall;
            _imageBase = callOpts.imageBase64 || (customType === 'image' ? customMedia : null);
            _images = callOpts.images || null;
            hasImage = !!(_imageBase || _images && _images.length);
            directCallOpts = hasImage ? _objectSpread(_objectSpread({}, callOpts), {}, {
              imageBase64: _imageBase,
              images: _images,
              rawUserText: text
            }) : callOpts;
            visionPromptText = hasImage && !isVideoCall ? text ? "[Partner shared an image with a question or caption. Look closely at the image and answer their message accurately and naturally in character, matching their language (English or Roman Hinglish), in 1-3 short sentences.] ".concat(text) : "[Partner sent ONLY an image with no caption or question. Look closely at the image\u2014what is in it, the vibe, objects, text, food, outfit, selfie, scenery, meme, etc.\u2014and decode it like an attentive partner. React naturally based on what you see: a specific compliment, curious observation, playful tease, or natural counter-question tied to a real detail in the image. 1-2 short sentences, zero generic filler like 'nice pic'.]" : text;
            visionUnavailableReply = function visionUnavailableReply() {
              return !text || isHinglishTextClient(text) ? 'Yaar, is photo ko dekh kar reply karne ke liye Settings me ek vision provider (NVIDIA / OpenRouter / Groq) connect kar do — abhi image read nahi ho pa rahi.' : "I can't read this photo right now—connect a vision provider (NVIDIA, OpenRouter, or Groq) in Settings so I can see and answer properly.";
            };
            if (!(customType === 'text' && callFromChatEnabledRef.current && !isCallActiveRef.current && typeof isDirectCallRequest === 'function' && isDirectCallRequest(text))) {
              _context39.next = 35;
              break;
            }
            quickLine = currentGenderMode === 'boyfriend' ? 'Lo call laga raha hoon! Pick up 📞' : 'Lo call laga rahi hoon! Pick up 📞';
            callMsgId = "a-".concat(Date.now() + 1);
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                id: callMsgId,
                role: 'ai',
                text: quickLine,
                type: 'text',
                timestamp: new Date()
              }]);
            });
            setIsTyping(false);
            spokenTurnRef.current = false;
            setTimeout(function () {
              if (startCallRef.current && !isCallActiveRef.current) {
                startCallRef.current('Voice', {
                  reason: 'chat_request',
                  shortRing: true
                });
              }
            }, 500);
            return _context39.abrupt("return");
          case 35:
            if (!(mode === 'backend')) {
              _context39.next = 75;
              break;
            }
            _context39.prev = 36;
            cfg = getActiveProviderConfig();
            _context39.next = 40;
            return fetchWithTimeout("".concat(backendUrl, "/chat"), {
              method: 'POST',
              headers: getAuthHeaders({
                'Content-Type': 'application/json'
              }),
              body: JSON.stringify({
                message: text,
                mod: currentMod,
                gender_mode: currentGenderMode,
                api_provider: apiProvider,
                model: cfg.model,
                thinking_mode: thinkingMode,
                response_style: responseStyle,
                mood_state: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
                user_name: userName || 'User',
                face_emotion: ferResult ? {
                  emotion: ferResult.emotion,
                  confidence: ferResult.confidence
                } : null,
                is_video_call: isVideoCall,
                image_base64: _imageBase,
                images: _images
              })
            }, 45000);
          case 40:
            res = _context39.sent;
            if (res.ok) {
              _context39.next = 43;
              break;
            }
            throw new Error("HTTP ".concat(res.status));
          case 43:
            _context39.next = 45;
            return res.json();
          case 45:
            data = _context39.sent;
            responseText = data.response;
            setLastActiveModeLabel(data.mode === 'vision-unavailable' ? 'Vision Needed' : "Server \xB7 ".concat(data.mode));
            _context39.next = 50;
            return fetchBackendState(backendUrl);
          case 50:
            _context39.next = 73;
            break;
          case 52:
            _context39.prev = 52;
            _context39.t0 = _context39["catch"](36);
            if (!(hasImage && getActiveProviderConfig().id === 'pollinations')) {
              _context39.next = 59;
              break;
            }
            responseText = visionUnavailableReply();
            setLastActiveModeLabel('Vision Needed');
            _context39.next = 73;
            break;
          case 59:
            _context39.prev = 59;
            usedMeta = null;
            _context39.next = 63;
            return callDirectCloudProvider(visionPromptText, historyBefore, Object.assign({}, directCallOpts, {
              onMeta: function onMeta(m) {
                usedMeta = m;
              }
            }));
          case 63:
            responseText = _context39.sent;
            setLastActiveModeLabel(usedMeta ? "Direct \xB7 ".concat(usedMeta.provider).concat(usedMeta.failover ? ' (failover)' : '') : "Direct \xB7 ".concat(getActiveProviderConfig().name));
            updateLocalMetrics(detectLocalIntent(text));
            _context39.next = 73;
            break;
          case 68:
            _context39.prev = 68;
            _context39.t1 = _context39["catch"](59);
            cls = classifyApiError(_context39.t1, getActiveProviderConfig().name);
            if (cls.kind === 'auth' || cls.kind === 'rate_limit') showToast(cls.message);
            if (hasImage) {
              responseText = visionUnavailableReply();
              setLastActiveModeLabel('Vision Needed');
            } else {
              local = computeLocalResponse(text);
              responseText = local.response;
              setLastActiveModeLabel('Offline Fallback');
              updateLocalMetrics(local.intent);
            }
          case 73:
            _context39.next = 125;
            break;
          case 75:
            if (!(hasImage && mode !== 'direct')) {
              _context39.next = 80;
              break;
            }
            responseText = visionUnavailableReply();
            setLastActiveModeLabel('Vision Needed');
            _context39.next = 125;
            break;
          case 80:
            if (!(mode === 'tiny_local')) {
              _context39.next = 99;
              break;
            }
            _context39.prev = 81;
            _context39.next = 84;
            return callTinyLocalAI(text, historyBefore);
          case 84:
            responseText = _context39.sent;
            curStatus = window.LocalTinyAI ? window.LocalTinyAI.getStatus() : tinyAiStatus;
            setLastActiveModeLabel("Tiny AI \xB7 ".concat((curStatus === null || curStatus === void 0 ? void 0 : curStatus.name) || 'Local'));
            updateLocalMetrics(detectLocalIntent(text));
            _context39.next = 97;
            break;
          case 90:
            _context39.prev = 90;
            _context39.t2 = _context39["catch"](81);
            _local = computeLocalResponse(text);
            responseText = _local.response;
            setLastActiveModeLabel('Offline Rules');
            updateLocalMetrics(_local.intent);
            showToast('Download a 10M–500M model in Tiny AI Manager first');
          case 97:
            _context39.next = 125;
            break;
          case 99:
            if (!(mode === 'direct')) {
              _context39.next = 121;
              break;
            }
            if (!(hasImage && getActiveProviderConfig().id === 'pollinations')) {
              _context39.next = 105;
              break;
            }
            responseText = visionUnavailableReply();
            setLastActiveModeLabel('Vision Needed');
            _context39.next = 119;
            break;
          case 105:
            _context39.prev = 105;
            _usedMeta = null;
            _context39.next = 109;
            return callDirectCloudProvider(visionPromptText, historyBefore, Object.assign({}, directCallOpts, {
              onMeta: function onMeta(m) {
                _usedMeta = m;
              }
            }));
          case 109:
            responseText = _context39.sent;
            setLastActiveModeLabel(_usedMeta ? "Direct \xB7 ".concat(_usedMeta.provider).concat(_usedMeta.failover ? ' (failover)' : '') : "Direct \xB7 ".concat(getActiveProviderConfig().name));
            updateLocalMetrics(detectLocalIntent(text));
            _context39.next = 119;
            break;
          case 114:
            _context39.prev = 114;
            _context39.t3 = _context39["catch"](105);
            _cls = classifyApiError(_context39.t3, getActiveProviderConfig().name);
            if (_cls.kind === 'auth' || _cls.kind === 'rate_limit') showToast(_cls.message);
            if (hasImage) {
              responseText = visionUnavailableReply();
              setLastActiveModeLabel('Vision Needed');
            } else {
              _local2 = computeLocalResponse(text);
              responseText = _local2.response;
              setLastActiveModeLabel('Offline Fallback');
              updateLocalMetrics(_local2.intent);
            }
          case 119:
            _context39.next = 125;
            break;
          case 121:
            _local3 = computeLocalResponse(text);
            responseText = _local3.response;
            setLastActiveModeLabel('Offline');
            updateLocalMetrics(_local3.intent);
          case 125:
            companionMsgId = "a-".concat(Date.now() + 1);
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                id: companionMsgId,
                role: 'ai',
                text: companionType === 'text' ? '' : responseText,
                type: companionType,
                mediaUrl: companionMedia,
                timestamp: new Date()
              }]);
            });
            setIsTyping(false);
            setMascotEvent({
              id: Date.now(),
              type: 'smile'
            });
            if (mode === 'backend') {
              fetchBrainStatus(backendUrl);
            } else if (customType === 'text') {
              IdleBrainEngine.recordEpisode({
                userText: text,
                aiReply: responseText,
                intent: detectLocalIntent(text),
                mod: currentMod,
                gender: currentGenderMode
              });
              setBrainStatus(IdleBrainEngine.getStatus());
            }
            if (companionType === 'text') {
              shouldSpeak = spokenTurnRef.current;
              spokenTurnRef.current = false;
              simulateTypewriter(responseText, companionMsgId);
              speakText(responseText, shouldSpeak);
              if (notifyIncomingRef.current) notifyIncomingRef.current(responseText, false);
            } else {
              spokenTurnRef.current = false;
            }
            _context39.next = 137;
            break;
          case 133:
            _context39.prev = 133;
            _context39.t4 = _context39["catch"](16);
            spokenTurnRef.current = false;
            setIsTyping(false);
          case 137:
            _context39.prev = 137;
            isSendingRef.current = false;
            return _context39.finish(137);
          case 140:
          case "end":
            return _context39.stop();
        }
      }, _callee39, null, [[16, 133, 137, 140], [36, 52], [59, 68], [81, 90], [105, 114]]);
    }));
    return function (_x37) {
      return _ref77.apply(this, arguments);
    };
  }(), [inputValue, messages, mode, backendUrl, currentMod, currentGenderMode, apiProvider, thinkingMode, userName, ferResult, tinyAiStatus, responseStyle, moodVal, getAuthHeaders, getActiveProviderConfig, fetchBackendState, fetchBrainStatus, callDirectCloudProvider, callTinyLocalAI, updateLocalMetrics, computeLocalResponse, simulateTypewriter, speakText, showToast]);
  var handleSendMessageRef = useRef(null);
  var recordUserActivityRef = useRef(null);
  var notifyIncomingRef = useRef(null);
  handleSendMessageRef.current = handleSendMessage;
  var notifications = useSofiaNotifications({
    companionName: companionName,
    currentGenderMode: currentGenderMode,
    currentMod: currentMod,
    delhiRoutine: delhiRoutine,
    isCallActiveRef: isCallActiveRef,
    onProactiveMessage: useCallback(function (msgText) {
      var meta = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var clean = (msgText || '').trim();
      if (!clean) return;
      var ts = meta && meta.ts ? new Date(meta.ts) : new Date();
      setMessages(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          id: "pro-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 6)),
          role: 'ai',
          text: clean,
          type: 'text',
          timestamp: Number.isNaN(ts.getTime()) ? new Date() : ts
        }]);
      });
      setMascotEvent({
        id: Date.now(),
        type: delhiRoutine && (delhiRoutine.isSleeping || delhiRoutine.isSleepy) ? 'sleep' : 'wave'
      });
    }, [delhiRoutine]),
    onNativeDirectReply: useCallback(function (replyText) {
      var clean = (replyText || '').trim();
      if (clean && handleSendMessageRef.current) {
        handleSendMessageRef.current(clean, 'text');
      }
    }, []),
    onIncomingCall: useCallback(function () {
      var callMeta = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      if (startIncomingCallRef.current && !isCallActiveRef.current) {
        startIncomingCallRef.current({
          kind: 'Voice',
          reason: callMeta.reason || 'Just wanted to talk',
          autoAnswer: Boolean(callMeta.autoAnswer),
          source: callMeta.source || 'auto'
        });
      }
    }, []),
    onMissedCallEvent: useCallback(function () {
      var ev = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      appendCallLogMessage({
        kind: ev.kind || 'Voice',
        status: 'missed',
        duration: 0,
        direction: 'incoming',
        reason: ev.reason || 'Check-in call',
        ts: ev.ts || null
      });
    }, [appendCallLogMessage]),
    onErrorToast: showToast
  });
  callFromChatEnabledRef.current = Boolean(notifications.prefs && notifications.prefs.callFromChatEnabled);
  recordUserActivityRef.current = notifications.recordUserActivity;
  notifyIncomingRef.current = notifications.notifyIncoming;
  var webRtcCall = useWebRtcCall({
    backendUrl: backendUrl,
    authToken: authToken,
    onErrorToast: showToast
  });
  var chatDictation = useChatDictation({
    speechLang: callSession.speechLang,
    onFinalTranscript: useCallback(function (spokenText) {
      spokenTurnRef.current = true;
      handleSendMessage(spokenText, 'text');
    }, [handleSendMessage]),
    onErrorToast: showToast
  });
  useEffect(function () {
    if (callSession.activeCall) chatDictation.stopDictation();
  }, [callSession.activeCall, chatDictation.stopDictation]);
  useEffect(function () {
    window.__onAndroidBackPress = function () {
      if (activeLightboxImage) {
        setActiveLightboxImage(null);
        return true;
      }
      if (showEmojiPicker) {
        setShowEmojiPicker(false);
        return true;
      }
      if (webRtcCall.rtcActive) {
        webRtcCall.endRtcCall();
        setShowWebRtcModal(false);
        return true;
      }
      if (callSession.activeCall) {
        callSession.endCall();
        return true;
      }
      if (showWebRtcModal) {
        setShowWebRtcModal(false);
        return true;
      }
      if (showSettingsModal) {
        setShowSettingsModal(false);
        return true;
      }
      if (showEditProfile) {
        setShowEditProfile(false);
        return true;
      }
      if (showGiftModal) {
        setShowGiftModal(false);
        return true;
      }
      if (showFerModal) {
        setShowFerModal(false);
        return true;
      }
      if (showTinyAiModal) {
        setShowTinyAiModal(false);
        return true;
      }
      if (showTinyTtsModal) {
        setShowTinyTtsModal(false);
        return true;
      }
      if (showMascotGallery) {
        setShowMascotGallery(false);
        return true;
      }
      if (sidebarOpen) {
        setSidebarOpen(false);
        return true;
      }
      return false;
    };
    return function () {
      delete window.__onAndroidBackPress;
    };
  }, [activeLightboxImage, showEmojiPicker, webRtcCall, callSession, showWebRtcModal, showSettingsModal, showEditProfile, showGiftModal, showFerModal, showTinyAiModal, showTinyTtsModal, showMascotGallery, sidebarOpen]);
  var handleSendGift = useCallback(function () {
    var _ref78 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee40(gift) {
      var giftLinesGf, giftLinesBf, map, reply, res, data;
      return _regeneratorRuntime().wrap(function _callee40$(_context40) {
        while (1) switch (_context40.prev = _context40.next) {
          case 0:
            setShowGiftModal(false);
            giftLinesGf = {
              ring: 'Arre Promise Ring?! Sach me dil jeet liya tumne 🥺❤️',
              rose: 'Oye laal gulaab! Mere liye? Blush aa gaya yaar 🌹',
              flower: 'Aww kitna pyaara phool hai, desk pe rakhti hoon 🌸',
              chocolate: 'Chocolates! Meri kamzori jaante ho na tum 🍫',
              teddy: 'Itna cute teddy! Ab raat ko ise pakad ke soungi 🧸',
              letter: 'Love note? Rukho abhi dil thaam ke padhti hoon 💌',
              heart: 'Aww itna pyaar bheja hai, return me tight hug lo 💖',
              moon: 'Chaand hi bhej diya mere liye? Kitne filmy ho yaar 🌙',
              star: 'Taara tod laaye? Ab toh poori wish maangungi ⭐',
              crystal: 'So pretty! Chamak raha hai ekdum tumhari tarah 💎'
            };
            giftLinesBf = {
              ring: 'Arre Promise Ring?! Dil bhar aaya yaar, hamesha saath rahunga 🥺❤️',
              rose: 'Mere liye rose? Madam aaj bade romantic mood me ho 🌹',
              flower: 'Aww so sweet! Side me rakh leta hoon smile ke saath 🌸',
              chocolate: 'Chocolates! Best surprise ever, share karenge okay 🍫',
              teddy: 'Cute teddy yaar, smile nahi ruk rahi ab 🧸',
              letter: 'Love note? Save karke rakhunga hamesha 💌',
              heart: 'Itna pyaar! Aaj toh poora din ban gaya mera 💖',
              moon: 'Chaand hi bhej diya? Kitni cute ho tum 🌙',
              star: 'Star bhej diya! Ab bas tumhari ek smile chahiye ⭐',
              crystal: 'Whoa shiny! Bahut pasand aaya 💎'
            };
            map = currentGenderMode === 'boyfriend' ? giftLinesBf : giftLinesGf;
            reply = "".concat(gift.emoji, " ").concat(map[gift.id] || 'Arre ye mere liye?! Sach me dil khush kar diya 🥺❤️');
            if (giftNote.trim()) reply += " \"".concat(giftNote.trim(), "\"");
            if (!(mode === 'backend')) {
              _context40.next = 25;
              break;
            }
            _context40.prev = 7;
            _context40.next = 10;
            return fetch("".concat(backendUrl, "/gift"), {
              method: 'POST',
              headers: getAuthHeaders({
                'Content-Type': 'application/json'
              }),
              body: JSON.stringify({
                gift_type: gift.id,
                message: giftNote.trim()
              })
            });
          case 10:
            res = _context40.sent;
            if (!res.ok) {
              _context40.next = 18;
              break;
            }
            _context40.next = 14;
            return res.json();
          case 14:
            data = _context40.sent;
            reply = data.response;
            _context40.next = 18;
            return fetchBackendState(backendUrl);
          case 18:
            _context40.next = 23;
            break;
          case 20:
            _context40.prev = 20;
            _context40.t0 = _context40["catch"](7);
            updateLocalMetrics('gift', gift.points);
          case 23:
            _context40.next = 26;
            break;
          case 25:
            updateLocalMetrics('gift', gift.points);
          case 26:
            setGiftNote('');
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                id: "gu-".concat(Date.now()),
                role: 'user',
                text: "Sent a gift: ".concat(gift.emoji, " ").concat(gift.label),
                type: 'text',
                timestamp: new Date()
              }, {
                id: "ga-".concat(Date.now() + 1),
                role: 'ai',
                text: reply,
                type: 'text',
                timestamp: new Date()
              }]);
            });
            showToast("".concat(gift.emoji, " ").concat(gift.label, " sent (+").concat(gift.points, " pts)"));
            speakText(reply);
            setMascotEvent({
              id: Date.now(),
              type: 'flying_kiss',
              text: "Thank you for ".concat(gift.emoji, "!")
            });
          case 31:
          case "end":
            return _context40.stop();
        }
      }, _callee40, null, [[7, 20]]);
    }));
    return function (_x38) {
      return _ref78.apply(this, arguments);
    };
  }(), [giftNote, currentGenderMode, mode, backendUrl, getAuthHeaders, fetchBackendState, updateLocalMetrics, speakText, showToast]);
  var stopCamera = useCallback(function () {
    camSeqRef.current += 1;
    setLiveScanActive(false);
    ferEmaRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(function (t) {
        try {
          t.stop();
        } catch (e) {}
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      try {
        videoRef.current.srcObject = null;
      } catch (e) {}
    }
    setCameraActive(false);
  }, []);
  var startCamera = useCallback(function () {
    var _ref79 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee41(facingOverride) {
      var seq, facing, attempts, stream, lastErr, _i3, _attempts3, constraints, msg;
      return _regeneratorRuntime().wrap(function _callee41$(_context41) {
        while (1) switch (_context41.prev = _context41.next) {
          case 0:
            setFerError('');
            seq = ++camSeqRef.current;
            facing = typeof facingOverride === 'string' ? facingOverride : cameraFacing;
            _context41.prev = 3;
            if (!(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
              _context41.next = 7;
              break;
            }
            setFerError('Live camera unavailable here — tap Snap Photo or Upload Selfie below.');
            return _context41.abrupt("return");
          case 7:
            if (streamRef.current) {
              streamRef.current.getTracks().forEach(function (t) {
                try {
                  t.stop();
                } catch (e) {}
              });
              streamRef.current = null;
            }
            attempts = [{
              video: {
                facingMode: {
                  ideal: facing
                },
                width: {
                  ideal: 480
                },
                height: {
                  ideal: 480
                }
              },
              audio: false
            }, {
              video: {
                facingMode: facing
              },
              audio: false
            }, {
              video: true,
              audio: false
            }];
            stream = null;
            lastErr = null;
            _i3 = 0, _attempts3 = attempts;
          case 12:
            if (!(_i3 < _attempts3.length)) {
              _context41.next = 28;
              break;
            }
            constraints = _attempts3[_i3];
            _context41.prev = 14;
            _context41.next = 17;
            return navigator.mediaDevices.getUserMedia(constraints);
          case 17:
            stream = _context41.sent;
            if (!stream) {
              _context41.next = 20;
              break;
            }
            return _context41.abrupt("break", 28);
          case 20:
            _context41.next = 25;
            break;
          case 22:
            _context41.prev = 22;
            _context41.t0 = _context41["catch"](14);
            lastErr = _context41.t0;
          case 25:
            _i3++;
            _context41.next = 12;
            break;
          case 28:
            if (stream) {
              _context41.next = 30;
              break;
            }
            throw lastErr || new Error('Could not open camera');
          case 30:
            if (!(seq !== camSeqRef.current || !ferModalOpenRef.current)) {
              _context41.next = 33;
              break;
            }
            stream.getTracks().forEach(function (t) {
              try {
                t.stop();
              } catch (e) {}
            });
            return _context41.abrupt("return");
          case 33:
            ferEmaRef.current = null;
            streamRef.current = stream;
            setCameraActive(true);
            _context41.next = 44;
            break;
          case 38:
            _context41.prev = 38;
            _context41.t1 = _context41["catch"](3);
            if (!(seq !== camSeqRef.current)) {
              _context41.next = 42;
              break;
            }
            return _context41.abrupt("return");
          case 42:
            msg = _context41.t1 && _context41.t1.name === 'NotAllowedError' ? 'Camera permission denied — tap Snap Photo or Upload Selfie below.' : 'Camera unavailable on this device — tap Snap Photo or Upload Selfie below.';
            setFerError(msg);
          case 44:
          case "end":
            return _context41.stop();
        }
      }, _callee41, null, [[3, 38], [14, 22]]);
    }));
    return function (_x39) {
      return _ref79.apply(this, arguments);
    };
  }(), [cameraFacing]);
  useEffect(function () {
    if (!cameraActive || !streamRef.current) return;
    var v = videoRef.current;
    if (!v) return;
    if (v.srcObject !== streamRef.current) {
      v.srcObject = streamRef.current;
    }
    var playNow = function playNow() {
      v.play().catch(function () {});
    };
    v.onloadedmetadata = playNow;
    playNow();
  }, [cameraActive]);
  var toggleCameraFacing = useCallback(function () {
    var next = cameraFacing === 'user' ? 'environment' : 'user';
    setCameraFacing(next);
    if (cameraActive) startCamera(next);
  }, [cameraFacing, cameraActive, startCamera]);
  var analyzeFerFromSource = useCallback(function () {
    var _ref80 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee42(dataUrlOrVideo) {
      var isVideo,
        options,
        silent,
        result,
        videoEl,
        model,
        prev,
        smoothed,
        bestLbl,
        bestVal,
        c,
        vW,
        vH,
        side,
        ctx,
        res,
        ferPayload,
        _args38 = arguments;
      return _regeneratorRuntime().wrap(function _callee42$(_context42) {
        while (1) switch (_context42.prev = _context42.next) {
          case 0:
            isVideo = _args38.length > 1 && _args38[1] !== undefined ? _args38[1] : false;
            options = _args38.length > 2 && _args38[2] !== undefined ? _args38[2] : {};
            silent = !!options.silent;
            if (!silent) setFerBusy(true);
            setFerError('');
            _context42.prev = 5;
            result = null;
            if (!isVideo) {
              _context42.next = 28;
              break;
            }
            videoEl = videoRef.current;
            if (!(!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth)) {
              _context42.next = 13;
              break;
            }
            if (!silent) {
              _context42.next = 12;
              break;
            }
            return _context42.abrupt("return");
          case 12:
            throw new Error('Camera warming up — wait 1 second and tap Capture again.');
          case 13:
            if (!window.FEREngine) {
              _context42.next = 25;
              break;
            }
            _context42.next = 16;
            return window.FEREngine.loadWeights('models/fer_weights.json');
          case 16:
            model = _context42.sent;
            if (!window.FEREngine.predictMultiView) {
              _context42.next = 23;
              break;
            }
            _context42.next = 20;
            return window.FEREngine.predictMultiView(videoEl, model, {
              includePreview: !silent,
              includePixels: !silent && mode === 'backend'
            });
          case 20:
            _context42.t0 = _context42.sent;
            _context42.next = 24;
            break;
          case 23:
            _context42.t0 = window.FEREngine.predictGrayscale48(window.FEREngine.imageElementToGrayscale48(videoEl), model);
          case 24:
            result = _context42.t0;
          case 25:
            if (silent && result && result.probabilities) {
              prev = ferEmaRef.current;
              smoothed = {};
              bestLbl = result.emotion;
              bestVal = -1;
              Object.keys(result.probabilities).forEach(function (lbl) {
                var cur = result.probabilities[lbl] || 0;
                var val = prev ? 0.55 * (prev[lbl] || 0) + 0.45 * cur : cur;
                smoothed[lbl] = Number(val.toFixed(4));
                if (val > bestVal) {
                  bestVal = val;
                  bestLbl = lbl;
                }
              });
              ferEmaRef.current = smoothed;
              result = _objectSpread(_objectSpread({}, result), {}, {
                emotion: bestLbl,
                emoji: window.FEREngine && window.FEREngine.FER_EMOJIS && window.FEREngine.FER_EMOJIS[bestLbl] || result.emoji,
                confidence: Number(bestVal.toFixed(4)),
                probabilities: smoothed
              });
            } else if (!silent) {
              c = document.createElement('canvas');
              c.width = 240;
              c.height = 240;
              vW = videoEl.videoWidth;
              vH = videoEl.videoHeight;
              side = Math.min(vW, vH);
              ctx = c.getContext('2d');
              if (cameraFacing === 'user') {
                ctx.translate(240, 0);
                ctx.scale(-1, 1);
              }
              ctx.drawImage(videoEl, (vW - side) / 2, (vH - side) / 2, side, side, 0, 0, 240, 240);
              setFerPreviewUrl(c.toDataURL('image/jpeg', 0.85));
            }
            _context42.next = 44;
            break;
          case 28:
            if (!(typeof dataUrlOrVideo === 'string')) {
              _context42.next = 44;
              break;
            }
            setFerPreviewUrl(dataUrlOrVideo);
            if (!window.FEREngine) {
              _context42.next = 36;
              break;
            }
            _context42.next = 33;
            return window.FEREngine.predictFromDataUrl(dataUrlOrVideo, 'models/fer_weights.json', {
              includePixels: !silent && mode === 'backend'
            });
          case 33:
            result = _context42.sent;
            _context42.next = 44;
            break;
          case 36:
            if (!(mode === 'backend')) {
              _context42.next = 44;
              break;
            }
            _context42.next = 39;
            return fetch("".concat(backendUrl, "/emotion/fer"), {
              method: 'POST',
              headers: getAuthHeaders({
                'Content-Type': 'application/json'
              }),
              body: JSON.stringify({
                image_base64: dataUrlOrVideo,
                apply_to_state: true
              })
            });
          case 39:
            res = _context42.sent;
            if (!res.ok) {
              _context42.next = 44;
              break;
            }
            _context42.next = 43;
            return res.json();
          case 43:
            result = _context42.sent;
          case 44:
            if (result) {
              _context42.next = 46;
              break;
            }
            throw new Error('FER weights not available');
          case 46:
            setFerResult(result);
            if (result.emotion === 'happy') setMoodVal(2);else if (result.emotion === 'sad' || result.emotion === 'tired') setMoodVal(3);else if (result.emotion === 'surprised') setMoodVal(1);else setMoodVal(0);
            if (!silent && mode === 'backend') {
              ferPayload = result.pixels ? {
                pixels: result.pixels,
                apply_to_state: true
              } : typeof dataUrlOrVideo === 'string' ? {
                image_base64: dataUrlOrVideo,
                apply_to_state: true
              } : null;
              if (ferPayload) {
                fetch("".concat(backendUrl, "/emotion/fer"), {
                  method: 'POST',
                  headers: getAuthHeaders({
                    'Content-Type': 'application/json'
                  }),
                  body: JSON.stringify(ferPayload)
                }).catch(function () {});
              }
            }
            _context42.next = 54;
            break;
          case 51:
            _context42.prev = 51;
            _context42.t1 = _context42["catch"](5);
            if (!silent) setFerError(_context42.t1.message || 'FER analysis failed');
          case 54:
            _context42.prev = 54;
            if (!silent) setFerBusy(false);
            return _context42.finish(54);
          case 57:
          case "end":
            return _context42.stop();
        }
      }, _callee42, null, [[5, 51, 54, 57]]);
    }));
    return function (_x40) {
      return _ref80.apply(this, arguments);
    };
  }(), [mode, backendUrl, cameraFacing]);
  useEffect(function () {
    if (!showFerModal || !cameraActive || !liveScanActive) return;
    var cancelled = false;
    var timerId = null;
    var tick = function () {
      var _ref81 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee43() {
        return _regeneratorRuntime().wrap(function _callee43$(_context43) {
          while (1) switch (_context43.prev = _context43.next) {
            case 0:
              if (!cancelled) {
                _context43.next = 2;
                break;
              }
              return _context43.abrupt("return");
            case 2:
              _context43.next = 4;
              return analyzeFerFromSource(null, true, {
                silent: true
              });
            case 4:
              if (!cancelled) timerId = setTimeout(tick, 900);
            case 5:
            case "end":
              return _context43.stop();
          }
        }, _callee43);
      }));
      return function tick() {
        return _ref81.apply(this, arguments);
      };
    }();
    tick();
    return function () {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [showFerModal, cameraActive, liveScanActive, analyzeFerFromSource]);
  var clearFerScan = useCallback(function () {
    ferEmaRef.current = null;
    setFerResult(null);
    setFerPreviewUrl('');
    setFerError('');
  }, []);
  var testProviderConnection = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee44() {
    var def, modelMap, keyMap, key, testBody, testOpts, _yield$provRes$json, _yield$provRes$json$c, res, h, provRes, serverHasKey, _data$choices, _data$choices$, _data$choices$$messag, _data$choices2, _data$choices2$, _data$choices2$$messa, data, reply, _data3$choices, _data3$choices$, _data3$choices$$messa, _data3$choices2, _data3$choices2$, _data3$choices2$$mess, _data3, _reply, cls;
    return _regeneratorRuntime().wrap(function _callee44$(_context44) {
      while (1) switch (_context44.prev = _context44.next) {
        case 0:
          setApiTestStatus({
            loading: true,
            ok: null,
            msg: 'Testing connection...'
          });
          def = FREE_PROVIDERS[tempApiProvider];
          _context44.prev = 2;
          modelMap = {
            pollinations: tempPollinationsModel,
            groq: tempGroqModel,
            openrouter: tempOpenrouterModel,
            opencode_zen: tempOpencodeZenModel,
            nvidia: tempNvidiaModel
          };
          keyMap = {
            pollinations: '',
            groq: tempGroqKey,
            openrouter: tempOpenrouterKey,
            opencode_zen: tempOpencodeZenKey,
            nvidia: tempNvidiaKey
          };
          key = (keyMap[def.id] || '').trim();
          if (!(def.requiresKey && !key && tempMode === 'direct')) {
            _context44.next = 9;
            break;
          }
          setApiTestStatus({
            loading: false,
            ok: false,
            msg: "Enter your ".concat(def.name, " API key first.")
          });
          return _context44.abrupt("return");
        case 9:
          testBody = {
            model: modelMap[def.id],
            messages: [{
              role: 'user',
              content: 'Say OK in 2 words.'
            }],
            max_tokens: 120
          };
          if (def.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(modelMap[def.id] || '')) {
            testBody.chat_template_kwargs = {
              enable_thinking: false
            };
          }
          testOpts = {
            timeoutMs: 20000,
            maxRetries: 1
          };
          if (!(tempMode === 'backend')) {
            _context44.next = 58;
            break;
          }
          _context44.next = 15;
          return fetchWithTimeout("".concat(tempBackendUrl, "/health"), {}, 15000);
        case 15:
          res = _context44.sent;
          if (res.ok) {
            _context44.next = 18;
            break;
          }
          throw new Error("HTTP ".concat(res.status));
        case 18:
          _context44.next = 20;
          return res.json();
        case 20:
          h = _context44.sent;
          _context44.next = 23;
          return fetchWithTimeout("".concat(tempBackendUrl, "/providers"), {
            headers: getAuthHeaders({}, tempAuthToken)
          }, 15000);
        case 23:
          provRes = _context44.sent;
          if (!(provRes.status === 401 || provRes.status === 403)) {
            _context44.next = 26;
            break;
          }
          throw new Error('Server requires valid APP_AUTH_TOKEN');
        case 26:
          if (!provRes.ok) {
            _context44.next = 39;
            break;
          }
          _context44.next = 29;
          return provRes.json();
        case 29:
          _context44.t3 = _yield$provRes$json = _context44.sent;
          _context44.t2 = _context44.t3 !== null;
          if (!_context44.t2) {
            _context44.next = 33;
            break;
          }
          _context44.t2 = _yield$provRes$json !== void 0;
        case 33:
          _context44.t1 = _context44.t2;
          if (!_context44.t1) {
            _context44.next = 36;
            break;
          }
          _context44.t1 = (_yield$provRes$json$c = _yield$provRes$json.configured) !== null && _yield$provRes$json$c !== void 0 && _yield$provRes$json$c[def.id];
        case 36:
          _context44.t0 = !!_context44.t1;
          _context44.next = 40;
          break;
        case 39:
          _context44.t0 = false;
        case 40:
          serverHasKey = _context44.t0;
          if (!(def.requiresKey && !key && !serverHasKey)) {
            _context44.next = 45;
            break;
          }
          setApiTestStatus({
            loading: false,
            ok: true,
            msg: "Server OK, but enter ".concat(def.name, " API key or save it in .env.")
          });
          _context44.next = 56;
          break;
        case 45:
          if (!(def.id === 'nvidia')) {
            _context44.next = 54;
            break;
          }
          _context44.next = 48;
          return postProviderRequest(def, key, testBody, tempBackendUrl, tempAuthToken, testOpts);
        case 48:
          data = _context44.sent;
          reply = ((data === null || data === void 0 ? void 0 : (_data$choices = data.choices) === null || _data$choices === void 0 ? void 0 : (_data$choices$ = _data$choices[0]) === null || _data$choices$ === void 0 ? void 0 : (_data$choices$$messag = _data$choices$.message) === null || _data$choices$$messag === void 0 ? void 0 : _data$choices$$messag.content) || (data === null || data === void 0 ? void 0 : (_data$choices2 = data.choices) === null || _data$choices2 === void 0 ? void 0 : (_data$choices2$ = _data$choices2[0]) === null || _data$choices2$ === void 0 ? void 0 : (_data$choices2$$messa = _data$choices2$.message) === null || _data$choices2$$messa === void 0 ? void 0 : _data$choices2$$messa.reasoning) || 'OK').slice(0, 48);
          recordProviderHealth(def.id, true, 200);
          setApiTestStatus({
            loading: false,
            ok: true,
            msg: "".concat(def.name, " OK: \"").concat(reply, "\"")
          });
          _context44.next = 56;
          break;
        case 54:
          recordProviderHealth(def.id, true, 200);
          setApiTestStatus({
            loading: false,
            ok: true,
            msg: "Connected (".concat(h.provider, ", FER ").concat(h.fer_ready ? 'ready' : 'off', ")")
          });
        case 56:
          _context44.next = 64;
          break;
        case 58:
          _context44.next = 60;
          return postProviderRequest(def, key, testBody, tempBackendUrl, tempAuthToken, testOpts);
        case 60:
          _data3 = _context44.sent;
          _reply = ((_data3 === null || _data3 === void 0 ? void 0 : (_data3$choices = _data3.choices) === null || _data3$choices === void 0 ? void 0 : (_data3$choices$ = _data3$choices[0]) === null || _data3$choices$ === void 0 ? void 0 : (_data3$choices$$messa = _data3$choices$.message) === null || _data3$choices$$messa === void 0 ? void 0 : _data3$choices$$messa.content) || (_data3 === null || _data3 === void 0 ? void 0 : (_data3$choices2 = _data3.choices) === null || _data3$choices2 === void 0 ? void 0 : (_data3$choices2$ = _data3$choices2[0]) === null || _data3$choices2$ === void 0 ? void 0 : (_data3$choices2$$mess = _data3$choices2$.message) === null || _data3$choices2$$mess === void 0 ? void 0 : _data3$choices2$$mess.reasoning) || 'OK').slice(0, 48);
          recordProviderHealth(def.id, true, 200);
          setApiTestStatus({
            loading: false,
            ok: true,
            msg: "".concat(def.name, " OK: \"").concat(_reply, "\"")
          });
        case 64:
          _context44.next = 70;
          break;
        case 66:
          _context44.prev = 66;
          _context44.t4 = _context44["catch"](2);
          cls = classifyApiError(_context44.t4, def ? def.name : 'API');
          setApiTestStatus({
            loading: false,
            ok: false,
            msg: "Error: ".concat(cls.message)
          });
        case 70:
        case "end":
          return _context44.stop();
      }
    }, _callee44, null, [[2, 66]]);
  })), [tempApiProvider, tempPollinationsModel, tempGroqModel, tempOpenrouterModel, tempOpencodeZenModel, tempNvidiaModel, tempGroqKey, tempOpenrouterKey, tempOpencodeZenKey, tempNvidiaKey, tempMode, tempBackendUrl, tempAuthToken, postProviderRequest, getAuthHeaders, recordProviderHealth]);
  var saveSettings = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee45() {
    return _regeneratorRuntime().wrap(function _callee45$(_context45) {
      while (1) switch (_context45.prev = _context45.next) {
        case 0:
          setBackendUrl(tempBackendUrl);
          setAuthToken(tempAuthToken);
          setApiProvider(tempApiProvider);
          setThinkingMode(tempThinkingMode);
          setPollinationsModel(tempPollinationsModel);
          setGroqKey(tempGroqKey);
          setGroqModel(tempGroqModel);
          setOpenrouterKey(tempOpenrouterKey);
          setOpenrouterModel(tempOpenrouterModel);
          setOpencodeZenKey(tempOpencodeZenKey);
          setOpencodeZenModel(tempOpencodeZenModel);
          setNvidiaKey(tempNvidiaKey);
          setNvidiaModel(tempNvidiaModel);
          setMode(tempMode);
          setTheme(tempTheme);
          localStorage.setItem('backendUrl', tempBackendUrl);
          localStorage.setItem('appAuthToken', tempAuthToken);
          localStorage.setItem('apiProvider', tempApiProvider);
          localStorage.setItem('apiProviderUserSet', '1');
          localStorage.setItem('thinkingMode', tempThinkingMode ? 'true' : 'false');
          localStorage.setItem('pollinationsModel', tempPollinationsModel);
          localStorage.setItem('groqKey', tempGroqKey);
          localStorage.setItem('groqModel', tempGroqModel);
          localStorage.setItem('openrouterKey', tempOpenrouterKey);
          localStorage.setItem('openrouterModel', tempOpenrouterModel);
          localStorage.setItem('opencodeZenKey', tempOpencodeZenKey);
          localStorage.setItem('opencodeZenModel', tempOpencodeZenModel);
          localStorage.setItem('nvidiaKey', tempNvidiaKey);
          localStorage.setItem('nvidiaModel', tempNvidiaModel);
          localStorage.setItem('mode', tempMode);
          localStorage.setItem('theme', tempTheme);
          if (!(tempMode === 'backend')) {
            _context45.next = 43;
            break;
          }
          _context45.prev = 32;
          _context45.next = 35;
          return fetch("".concat(tempBackendUrl, "/settings"), {
            method: 'POST',
            headers: getAuthHeaders({
              'Content-Type': 'application/json'
            }, tempAuthToken),
            body: JSON.stringify({
              mod: currentMod,
              gender_mode: currentGenderMode,
              api_provider: tempApiProvider,
              thinking_mode: tempThinkingMode,
              pollinations_model: tempPollinationsModel,
              groq_key: tempGroqKey.trim(),
              groq_model: tempGroqModel,
              openrouter_key: tempOpenrouterKey.trim(),
              openrouter_model: tempOpenrouterModel,
              opencode_zen_key: tempOpencodeZenKey.trim(),
              opencode_zen_model: tempOpencodeZenModel,
              nvidia_key: tempNvidiaKey.trim(),
              nvidia_model: tempNvidiaModel
            })
          });
        case 35:
          _context45.next = 37;
          return fetchBackendState(tempBackendUrl);
        case 37:
          _context45.next = 39;
          return fetchBackendProviders(tempBackendUrl);
        case 39:
          _context45.next = 43;
          break;
        case 41:
          _context45.prev = 41;
          _context45.t0 = _context45["catch"](32);
        case 43:
          if (tempMode !== 'tiny_local' && window.LocalTinyAI && window.LocalTinyAI.isLoaded()) {
            window.LocalTinyAI.unload().then(function () {
              return refreshTinyCache();
            }).catch(function () {});
          }
          setShowSettingsModal(false);
          showToast('Settings saved');
        case 46:
        case "end":
          return _context45.stop();
      }
    }, _callee45, null, [[32, 41]]);
  })), [tempBackendUrl, tempAuthToken, tempApiProvider, tempThinkingMode, tempPollinationsModel, tempGroqKey, tempGroqModel, tempOpenrouterKey, tempOpenrouterModel, tempOpencodeZenKey, tempOpencodeZenModel, tempNvidiaKey, tempNvidiaModel, tempMode, tempTheme, currentMod, currentGenderMode, fetchBackendState, fetchBackendProviders, showToast]);
  var saveEditProfile = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee46() {
    var cleanPartnerName, cleanPartnerBio, cleanUserName, cleanUserBio, cleanAvatar, storageOk;
    return _regeneratorRuntime().wrap(function _callee46$(_context46) {
      while (1) switch (_context46.prev = _context46.next) {
        case 0:
          cleanPartnerName = (tempCompanionName || '').trim() || 'Sofia';
          cleanPartnerBio = (tempCompanionBio || '').trim();
          cleanUserName = (tempUserName || '').trim();
          cleanUserBio = (tempUserBio || '').trim();
          cleanAvatar = tempCompanionAvatar || 'sofia_icon.png';
          setUserName(cleanUserName);
          setUserBio(cleanUserBio);
          setCompanionName(cleanPartnerName);
          setCompanionBio(cleanPartnerBio);
          setCompanionAvatar(cleanAvatar);
          storageOk = true;
          try {
            localStorage.setItem('userName', cleanUserName);
            localStorage.setItem('userBio', cleanUserBio);
            localStorage.setItem('companionName', cleanPartnerName);
            localStorage.setItem('companionBio', cleanPartnerBio);
            localStorage.setItem('companionAvatar', cleanAvatar);
          } catch (e) {
            storageOk = false;
            try {
              localStorage.setItem('companionAvatar', 'sofia_icon.png');
            } catch (inner) {}
          }
          syncDynamicAppIdentity(cleanPartnerName, cleanAvatar);
          if (!(mode === 'backend')) {
            _context46.next = 23;
            break;
          }
          _context46.prev = 14;
          _context46.next = 17;
          return fetch("".concat(backendUrl, "/profile/me"), {
            method: 'PUT',
            headers: getAuthHeaders({
              'Content-Type': 'application/json'
            }),
            body: JSON.stringify({
              user_name: cleanUserName,
              bio: cleanUserBio
            })
          });
        case 17:
          _context46.next = 19;
          return fetch("".concat(backendUrl, "/profile/companion"), {
            method: 'PUT',
            headers: getAuthHeaders({
              'Content-Type': 'application/json'
            }),
            body: JSON.stringify({
              name: cleanPartnerName,
              bio: cleanPartnerBio,
              avatar: cleanAvatar
            })
          });
        case 19:
          _context46.next = 23;
          break;
        case 21:
          _context46.prev = 21;
          _context46.t0 = _context46["catch"](14);
        case 23:
          setShowEditProfile(false);
          showToast(storageOk ? "Updated identity to ".concat(cleanPartnerName) : 'Profile updated (photo too large for local storage)');
        case 25:
        case "end":
          return _context46.stop();
      }
    }, _callee46, null, [[14, 21]]);
  })), [tempUserName, tempUserBio, tempCompanionName, tempCompanionBio, tempCompanionAvatar, mode, backendUrl, showToast]);
  var handleReset = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee47() {
    var blank, defaultMems;
    return _regeneratorRuntime().wrap(function _callee47$(_context47) {
      while (1) switch (_context47.prev = _context47.next) {
        case 0:
          if (window.confirm('Reset conversation and bond progress?')) {
            _context47.next = 2;
            break;
          }
          return _context47.abrupt("return");
        case 2:
          Object.values(typingIntervals.current).forEach(function (id) {
            return clearInterval(id);
          });
          typingIntervals.current = {};
          if (!(mode === 'backend')) {
            _context47.next = 12;
            break;
          }
          _context47.prev = 5;
          _context47.next = 8;
          return fetch("".concat(backendUrl, "/reset"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 8:
          _context47.next = 12;
          break;
        case 10:
          _context47.prev = 10;
          _context47.t0 = _context47["catch"](5);
        case 12:
          blank = {
            affection: 0,
            level: 1,
            xp: 0,
            streak: 1,
            messagesCount: 0,
            achievements: []
          };
          seenAchievementsRef.current = new Set();
          setLocalState(blank);
          setFerResult(null);
          setFerPreviewUrl('');
          defaultMems = ['Masala chai', 'Late-night drives'];
          setMemories(defaultMems);
          localStorage.setItem('userMemories', JSON.stringify(defaultMems));
          setMessages([]);
          localStorage.removeItem('localChatHistory');
          localStorage.setItem('localState', JSON.stringify(blank));
          setBrainStatus(IdleBrainEngine.forgetAll());
          if (mode === 'backend') {
            fetchProfile(backendUrl);
            fetchBackendState(backendUrl);
            fetchBrainStatus(backendUrl);
          }
          showToast('Conversation reset');
        case 26:
        case "end":
          return _context47.stop();
      }
    }, _callee47, null, [[5, 10]]);
  })), [mode, backendUrl, showToast, fetchProfile, fetchBackendState]);
  var intimacyInfo = useMemo(function () {
    var pts = localState.affection || 0;
    if (pts < 150) return {
      name: 'Talking / Dating',
      nextMin: 0,
      nextMax: 150,
      color: 'from-rose-400 to-pink-500'
    };
    if (pts < 500) return {
      name: 'Sweethearts',
      nextMin: 150,
      nextMax: 500,
      color: 'from-pink-500 to-rose-500'
    };
    if (pts < 2000) return {
      name: 'Dil Se Close',
      nextMin: 500,
      nextMax: 2000,
      color: 'from-rose-500 to-fuchsia-500'
    };
    return {
      name: 'Inseparable',
      nextMin: 2000,
      nextMax: 10000,
      color: 'from-purple-500 to-pink-500'
    };
  }, [localState.affection]);
  var intimacyProgress = useMemo(function () {
    var range = intimacyInfo.nextMax - intimacyInfo.nextMin;
    return Math.min(100, Math.max(0, (localState.affection - intimacyInfo.nextMin) / range * 100));
  }, [localState.affection, intimacyInfo]);
  var activeProviderCfg = FREE_PROVIDERS[apiProvider] || FREE_PROVIDERS.pollinations;
  var todayIstKey = getIstDateKey();
  var yesterdayIstKey = getIstDateKey(new Date(Date.now() - 86400000));
  var formatIstDatePill = function formatIstDatePill(ts) {
    var key = getIstDateKey(ts);
    if (key === todayIstKey) return delhiRoutine.dateLabel || 'Today';
    if (key === yesterdayIstKey) return 'Yesterday';
    var d = ts instanceof Date ? ts : new Date(ts);
    try {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short'
      }).format(d);
    } catch (e) {
      return key;
    }
  };
  return React.createElement("div", {
    className: "wa-shell flex w-full overflow-hidden font-body relative"
  }, React.createElement(ToastBanner, {
    toast: toastMsg,
    onDismiss: function onDismiss() {
      return setToastMsg('');
    }
  }), React.createElement("div", {
    className: "relative z-10 flex w-full h-full min-w-0 lg:max-w-[1600px] lg:mx-auto lg:shadow-2xl"
  }, sidebarOpen && React.createElement("div", {
    className: "fixed inset-0 z-30 lg:hidden animate-fade-in",
    style: {
      backgroundColor: 'var(--color-scrim)'
    },
    onClick: function onClick() {
      return setSidebarOpen(false);
    },
    "aria-hidden": "true"
  }), React.createElement(SidebarPanel, {
    sidebarOpen: sidebarOpen,
    onCloseSidebar: function onCloseSidebar() {
      return setSidebarOpen(false);
    },
    isDesktopSplit: true,
    delhiRoutine: delhiRoutine,
    onOpenGift: function onOpenGift() {
      setSidebarOpen(false);
      setShowGiftModal(true);
    },
    mode: mode,
    lastActiveModeLabel: lastActiveModeLabel,
    companionAvatar: companionAvatar,
    companionName: companionName,
    companionBio: companionBio,
    currentGenderMode: currentGenderMode,
    onChangeGender: function onChangeGender(g) {
      setCurrentGenderMode(g);
      var defaultGfBio = '22 · Design student, masala chai & late-night banter ✨';
      var defaultBfBio = '23 · Music producer, late-night coffee & long drives ✨';
      var isDefaultName = !companionName || companionName === 'Sofia' || companionName === 'Leo';
      var nextName = isDefaultName ? g === 'boyfriend' ? 'Leo' : 'Sofia' : companionName;
      var isDefaultBio = !companionBio || companionBio === defaultGfBio || companionBio === defaultBfBio;
      var nextBio = isDefaultBio ? g === 'boyfriend' ? defaultBfBio : defaultGfBio : companionBio;
      if (isDefaultName) {
        setCompanionName(nextName);
        localStorage.setItem('companionName', nextName);
      }
      if (isDefaultBio) {
        setCompanionBio(nextBio);
        localStorage.setItem('companionBio', nextBio);
      }
      if (mode === 'backend') {
        fetch("".concat(backendUrl, "/settings"), {
          method: 'POST',
          headers: getAuthHeaders({
            'Content-Type': 'application/json'
          }),
          body: JSON.stringify({
            gender_mode: g
          })
        }).catch(function () {});
        if (isDefaultName || isDefaultBio) {
          fetch("".concat(backendUrl, "/profile/companion"), {
            method: 'PUT',
            headers: getAuthHeaders({
              'Content-Type': 'application/json'
            }),
            body: JSON.stringify({
              name: nextName,
              bio: nextBio
            })
          }).catch(function () {});
        }
      }
    },
    currentMod: currentMod,
    onChangeMod: function onChangeMod(m) {
      setCurrentMod(m);
      if (mode === 'backend') {
        fetch("".concat(backendUrl, "/settings"), {
          method: 'POST',
          headers: getAuthHeaders({
            'Content-Type': 'application/json'
          }),
          body: JSON.stringify({
            mod: m
          })
        }).catch(function () {});
      }
    },
    moodVal: moodVal,
    onChangeMood: setMoodVal,
    ferResult: ferResult,
    intimacyInfo: intimacyInfo,
    intimacyProgress: intimacyProgress,
    localState: localState,
    memories: memories,
    onAddMemory: function onAddMemory(tag) {
      return setMemories(function (p) {
        return p.includes(tag) ? p : [].concat(_toConsumableArray(p), [tag]);
      });
    },
    onRemoveMemory: function onRemoveMemory(tag) {
      return setMemories(function (p) {
        return p.filter(function (t) {
          return t !== tag;
        });
      });
    },
    ttsEnabled: ttsEnabled,
    onToggleTts: function onToggleTts() {
      return setTtsEnabled(function (v) {
        return !v;
      });
    },
    responseStyle: responseStyle,
    onChangeStyle: setResponseStyle,
    theme: theme,
    onToggleTheme: function onToggleTheme() {
      return setTheme(function (t) {
        return t === 'light' ? 'dark' : 'light';
      });
    },
    onOpenEditProfile: function onOpenEditProfile() {
      setSidebarOpen(false);
      setShowEditProfile(true);
    },
    onOpenFer: function onOpenFer() {
      setSidebarOpen(false);
      setShowFerModal(true);
    },
    onOpenWebRtc: function onOpenWebRtc() {
      setSidebarOpen(false);
      setShowWebRtcModal(true);
    },
    onOpenSettings: function onOpenSettings() {
      setSidebarOpen(false);
      setShowSettingsModal(true);
    },
    onOpenTinyAi: function onOpenTinyAi() {
      setSidebarOpen(false);
      setShowTinyAiModal(true);
    },
    tinyAiStatus: tinyAiStatus,
    onOpenTinyTts: function onOpenTinyTts() {
      setSidebarOpen(false);
      setShowTinyTtsModal(true);
    },
    tinyTtsStatus: tinyTtsStatus,
    brainStatus: brainStatus,
    onConsolidateBrain: handleConsolidateBrain,
    onForgetBrain: handleForgetBrain,
    onReset: handleReset,
    mascotEnabled: mascotEnabled,
    onToggleMascot: onToggleMascot,
    mascotCharacterId: mascotCharacterId,
    onChangeMascotCharacter: onChangeMascotCharacter,
    mascotSize: mascotSize,
    onChangeMascotSize: setMascotSize,
    mascotBoredomMs: mascotBoredomMs,
    onChangeMascotBoredomMs: setMascotBoredomMs,
    customMascotImages: customMascotImages,
    mascotAutoSavedAt: mascotAutoSavedAt,
    customModelName: customModelName,
    videoCallOutfitId: videoCallOutfitId,
    onChangeVideoCallOutfit: onChangeVideoCallOutfit,
    onStartVideoCall: function onStartVideoCall() {
      setSidebarOpen(false);
      callSession.startCall('Video');
    },
    onOpenMascotGallery: function onOpenMascotGallery() {
      setSidebarOpen(false);
      setShowMascotGallery(true);
    }
  }), React.createElement("main", {
    className: "flex-1 flex flex-col h-full min-h-0 relative min-w-0"
  }, React.createElement(TopAppBar, {
    sidebarOpen: sidebarOpen,
    onOpenSidebar: function onOpenSidebar() {
      return setSidebarOpen(true);
    },
    companionAvatar: companionAvatar,
    companionName: companionName,
    currentMod: currentMod,
    currentGenderMode: currentGenderMode,
    providerName: mode === 'tiny_local' ? (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.name) || 'Tiny AI' : mode === 'local' ? 'Offline Rules' : activeProviderCfg.name,
    isTyping: isTyping,
    delhiRoutine: delhiRoutine,
    companionStatusOverride: companionStatusOverride,
    ferResult: ferResult,
    moodLabel: MOOD_STATES[moodVal].label,
    onOpenFer: function onOpenFer() {
      return setShowFerModal(true);
    },
    onOpenGift: function onOpenGift() {
      return setShowGiftModal(true);
    },
    onStartCall: callSession.startCall,
    onReceiveCall: function onReceiveCall() {
      return callSession.startIncomingCall({
        reason: 'Just wanted to hear your voice'
      });
    },
    onOpenWebRtc: function onOpenWebRtc() {
      return setShowWebRtcModal(true);
    },
    onOpenSettings: function onOpenSettings() {
      return setShowSettingsModal(true);
    }
  }), React.createElement("div", {
    className: "wa-wallpaper flex-1 min-h-0 relative overflow-hidden flex flex-col"
  }, React.createElement("div", {
    ref: chatContainerRef,
    role: "log",
    "aria-live": "polite",
    "aria-label": "Conversation",
    onScroll: function onScroll(e) {
      var el = e.currentTarget;
      setShowScrollBottom(el.scrollHeight - el.scrollTop - el.clientHeight > 120);
    },
    className: "flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden overscroll-contain px-4 sm:px-6 lg:px-10 pt-3 pb-3 space-y-1.5 w-full"
  }, messages.length === 0 && React.createElement(DateSeparatorPill, {
    label: delhiRoutine.dateLabel || 'Today'
  }), messages.map(function (msg, idx) {
    var prev = idx > 0 ? messages[idx - 1] : null;
    var dayKey = getIstDateKey(msg.timestamp);
    var prevDayKey = prev ? getIstDateKey(prev.timestamp) : '';
    var showDatePill = !prev || dayKey !== prevDayKey;
    var isConsecutive = !showDatePill && !!prev && prev.role === msg.role && new Date(msg.timestamp) - new Date(prev.timestamp) < 120000;
    return React.createElement(React.Fragment, {
      key: msg.id
    }, showDatePill && React.createElement(DateSeparatorPill, {
      label: formatIstDatePill(msg.timestamp)
    }), React.createElement(ChatMessageBubble, {
      msg: msg,
      isConsecutive: isConsecutive,
      companionAvatar: companionAvatar,
      companionName: companionName,
      userName: userName,
      onOpenLightbox: setActiveLightboxImage,
      onStartCall: callSession.startCall
    }));
  }), messages.length <= 1 && React.createElement(QuickStarters, {
    providerName: mode === 'tiny_local' ? (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.name) || 'Tiny AI' : mode === 'local' ? 'Offline Rules' : activeProviderCfg.name,
    delhiRoutine: delhiRoutine,
    onSelect: handleSendMessage
  }), isTyping && React.createElement("div", {
    className: "flex gap-2 items-center mt-1.5"
  }, React.createElement("div", {
    className: "w-7 h-7 rounded-full overflow-hidden border border-black/10 dark:border-white/10 shrink-0"
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_icon.png',
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_icon.png';
    },
    alt: "",
    className: "w-full h-full object-cover"
  })), React.createElement("div", {
    className: "wa-bubble-in px-3.5 py-2.5 flex items-center gap-1.5",
    "aria-label": "".concat(companionName, " is typing")
  }, React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot"
  }), React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot"
  }), React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot"
  })))), showScrollBottom && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setShowScrollBottom(false);
      scrollToBottom(true);
    },
    "aria-label": "Scroll to latest message",
    className: "touch-target absolute bottom-3 right-4 z-20 rounded-full bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 shadow-md flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] btn-press"
  }, React.createElement(Icon, {
    name: "chevronDown",
    className: "w-5 h-5"
  }))), React.createElement(ChatComposer, {
    companionName: companionName,
    companionAvatar: companionAvatar,
    inputValue: inputValue,
    onChangeInput: setInputValue,
    onSend: handleSendMessage,
    isListening: chatDictation.isListening,
    listeningPartial: chatDictation.partialText,
    onToggleVoice: chatDictation.toggleDictation,
    showEmojiPicker: showEmojiPicker,
    onToggleEmojiPicker: function onToggleEmojiPicker() {
      return setShowEmojiPicker(function (v) {
        return !v;
      });
    },
    onInsertEmoji: function onInsertEmoji(em) {
      var _textareaRef$current;
      setInputValue(function (p) {
        return p + em;
      });
      setShowEmojiPicker(false);
      (_textareaRef$current = textareaRef.current) === null || _textareaRef$current === void 0 ? void 0 : _textareaRef$current.focus();
    },
    onErrorToast: showToast,
    textareaRef: textareaRef
  }))), React.createElement(ChibiMascot, {
    enabled: mascotEnabled && !callSession.activeCall,
    characterId: mascotCharacterId,
    size: mascotSize,
    boredomMs: mascotBoredomMs,
    mascotEvent: mascotEvent,
    delhiRoutine: delhiRoutine,
    onWakeCompanion: handleWakeCompanion,
    customImageUrl: customMascotImages[mascotCharacterId] || '',
    customModelUrl: customModelUrl,
    savedPos: mascotSavedPosRef.current,
    initialAction: mascotInitialActionRef.current,
    onAutoSavePos: handleAutoSaveMascotPos,
    onAutoSaveAction: handleAutoSaveMascotAction,
    onOpenGallery: function onOpenGallery() {
      return setShowMascotGallery(true);
    }
  }), React.createElement(FerScannerModal, {
    isOpen: showFerModal,
    onClose: function onClose() {
      stopCamera();
      setShowFerModal(false);
    },
    companionName: companionName,
    cameraActive: cameraActive,
    cameraFacing: cameraFacing,
    liveScanActive: liveScanActive,
    onToggleLiveScan: function onToggleLiveScan() {
      return setLiveScanActive(function (v) {
        return !v;
      });
    },
    onToggleFacing: toggleCameraFacing,
    ferBusy: ferBusy,
    ferPreviewUrl: ferPreviewUrl,
    ferError: ferError,
    ferResult: ferResult,
    videoRef: videoRef,
    onStartCamera: startCamera,
    onStopCamera: stopCamera,
    onAnalyze: analyzeFerFromSource,
    onClearScan: clearFerScan,
    onSyncChat: function onSyncChat() {
      var emoText = "I just scanned my expression (".concat(ferResult.emotion, "). How are you feeling with me right now?");
      stopCamera();
      setShowFerModal(false);
      handleSendMessage(emoText);
    }
  }), React.createElement(GiftTrayModal, {
    isOpen: showGiftModal,
    onClose: function onClose() {
      return setShowGiftModal(false);
    },
    companionName: companionName,
    giftNote: giftNote,
    onChangeGiftNote: setGiftNote,
    onSendGift: handleSendGift
  }), React.createElement(SettingsModal, {
    isOpen: showSettingsModal,
    onClose: function onClose() {
      return setShowSettingsModal(false);
    },
    tempTheme: tempTheme,
    setTempTheme: setTempTheme,
    tempMode: tempMode,
    setTempMode: setTempMode,
    tempBackendUrl: tempBackendUrl,
    setTempBackendUrl: setTempBackendUrl,
    tempAuthToken: tempAuthToken,
    setTempAuthToken: setTempAuthToken,
    tempApiProvider: tempApiProvider,
    setTempApiProvider: setTempApiProvider,
    tempPollinationsModel: tempPollinationsModel,
    setTempPollinationsModel: setTempPollinationsModel,
    tempGroqKey: tempGroqKey,
    setTempGroqKey: setTempGroqKey,
    tempGroqModel: tempGroqModel,
    setTempGroqModel: setTempGroqModel,
    tempOpenrouterKey: tempOpenrouterKey,
    setTempOpenrouterKey: setTempOpenrouterKey,
    tempOpenrouterModel: tempOpenrouterModel,
    setTempOpenrouterModel: setTempOpenrouterModel,
    tempOpencodeZenKey: tempOpencodeZenKey,
    setTempOpencodeZenKey: setTempOpencodeZenKey,
    tempOpencodeZenModel: tempOpencodeZenModel,
    setTempOpencodeZenModel: setTempOpencodeZenModel,
    tempNvidiaKey: tempNvidiaKey,
    setTempNvidiaKey: setTempNvidiaKey,
    tempNvidiaModel: tempNvidiaModel,
    setTempNvidiaModel: setTempNvidiaModel,
    tempThinkingMode: tempThinkingMode,
    setTempThinkingMode: setTempThinkingMode,
    backendProvidersInfo: backendProvidersInfo,
    apiTestStatus: apiTestStatus,
    onTestConnection: testProviderConnection,
    onOpenTinyAi: function onOpenTinyAi() {
      setShowSettingsModal(false);
      setShowTinyAiModal(true);
    },
    tinyAiStatus: tinyAiStatus,
    onOpenTinyTts: function onOpenTinyTts() {
      setShowSettingsModal(false);
      setShowTinyTtsModal(true);
    },
    tinyTtsStatus: tinyTtsStatus,
    notifProps: notifications,
    onTestIncomingCall: function onTestIncomingCall() {
      return callSession.startIncomingCall({
        reason: 'Just wanted to hear your voice'
      });
    },
    onSave: saveSettings
  }), React.createElement(TinyAiModal, {
    isOpen: showTinyAiModal,
    onClose: function onClose() {
      return setShowTinyAiModal(false);
    },
    tinyAiStatus: tinyAiStatus,
    cachedModels: cachedTinyModels,
    downloadProgress: tinyDownloadProgress,
    downloadingId: tinyDownloadingId,
    tinyError: tinyError,
    onDownloadModel: handleDownloadTinyModel,
    onCancelDownload: function onCancelDownload() {
      if (window.LocalTinyAI) window.LocalTinyAI.cancelActiveDownload();
    },
    onDeleteModel: handleDeleteTinyModel,
    onLoadLocalFile: handleLoadLocalTinyFile
  }), React.createElement(TinyTtsModal, {
    isOpen: showTinyTtsModal,
    onClose: function onClose() {
      return setShowTinyTtsModal(false);
    },
    tinyTtsStatus: tinyTtsStatus,
    cachedVoices: cachedTtsVoices,
    downloadProgress: ttsDownloadProgress,
    downloadingId: ttsDownloadingId,
    ttsError: ttsError,
    currentGenderMode: currentGenderMode,
    speechLang: callSession.speechLang,
    onDownloadVoice: handleDownloadTinyTtsVoice,
    onCancelDownload: function onCancelDownload() {
      if (window.LocalTinyTTS) window.LocalTinyTTS.cancelActiveDownload();
    },
    onDeleteVoice: handleDeleteTinyTtsVoice,
    onTestVoice: handleTestTinyTtsVoice
  }), React.createElement(EditProfileModal, {
    isOpen: showEditProfile,
    onClose: function onClose() {
      return setShowEditProfile(false);
    },
    tempCompanionAvatar: tempCompanionAvatar,
    setTempCompanionAvatar: setTempCompanionAvatar,
    tempCompanionName: tempCompanionName,
    setTempCompanionName: setTempCompanionName,
    tempCompanionBio: tempCompanionBio,
    setTempCompanionBio: setTempCompanionBio,
    tempUserName: tempUserName,
    setTempUserName: setTempUserName,
    tempUserBio: tempUserBio,
    setTempUserBio: setTempUserBio,
    onSave: saveEditProfile
  }), React.createElement(CallOverlayModal, {
    activeCall: callSession.activeCall,
    companionAvatar: companionAvatar,
    companionName: companionName,
    mascotCharacterId: mascotCharacterId,
    videoCallOutfitId: videoCallOutfitId,
    customModelUrl: customModelUrl,
    onChangeMascotCharacter: onChangeMascotCharacter,
    onChangeVideoCallOutfit: onChangeVideoCallOutfit,
    moodVal: moodVal,
    ferResult: ferResult,
    callStatus: callSession.callStatus,
    callDirection: callSession.callDirection,
    callReason: callSession.callReason,
    callPhase: callSession.callPhase,
    callTime: callSession.callTime,
    isMuted: callSession.isMuted,
    speakerOn: callSession.speakerOn,
    videoOn: callSession.videoOn,
    micLevel: callSession.micLevel,
    liveTranscript: callSession.liveTranscript,
    companionLine: callSession.companionLine,
    speechAvailable: callSession.speechAvailable,
    speechStatusMsg: callSession.speechStatusMsg,
    speechLang: callSession.speechLang,
    onChangeSpeechLang: callSession.setSpeechLang,
    onTapOrb: callSession.tapCallOrb,
    callVideoRef: callSession.callVideoRef,
    onCaptureVideoFrame: callSession.captureVideoFrame,
    onToggleMute: callSession.toggleMute,
    onToggleSpeaker: callSession.toggleSpeaker,
    onToggleVideo: callSession.toggleVideo,
    onSendCallText: callSession.sendCallUtterance,
    onAnswerCall: callSession.answerIncomingCall,
    onDeclineCall: callSession.declineIncomingCall,
    onEndCall: callSession.endCall
  }), React.createElement(MascotGalleryModal, {
    isOpen: showMascotGallery,
    onClose: function onClose() {
      return setShowMascotGallery(false);
    },
    selectedId: mascotCharacterId,
    onSelectCharacter: onChangeMascotCharacter,
    videoCallOutfitId: videoCallOutfitId,
    onChangeVideoCallOutfit: onChangeVideoCallOutfit,
    onStartVideoCall: function onStartVideoCall() {
      setShowMascotGallery(false);
      callSession.startCall('Video');
    },
    customImages: customMascotImages,
    onUploadImage: handleUploadMascotImage,
    onClearImage: handleClearMascotImage,
    customModelName: customModelName,
    onImportModel: handleImportMascotModel,
    onClearModel: handleClearMascotModel
  }), React.createElement(WebRtcRoomModal, {
    isOpen: showWebRtcModal || webRtcCall.rtcActive,
    onClose: function onClose() {
      return setShowWebRtcModal(false);
    },
    rtc: webRtcCall
  }), React.createElement(LightboxModal, {
    imageUrl: activeLightboxImage,
    onClose: function onClose() {
      return setActiveLightboxImage(null);
    }
  }));
};
var UIErrorBoundary = function (_React$Component) {
  _inherits(UIErrorBoundary, _React$Component);
  var _super = _createSuper(UIErrorBoundary);
  function UIErrorBoundary(props) {
    var _this6;
    _classCallCheck(this, UIErrorBoundary);
    _this6 = _super.call(this, props);
    _this6.state = {
      hasError: false,
      errMsg: ''
    };
    return _this6;
  }
  _createClass(UIErrorBoundary, [{
    key: "render",
    value: function render() {
      var _this7 = this;
      if (this.state.hasError) {
        return React.createElement("div", {
          className: "min-h-screen flex items-center justify-center p-6 text-center bg-[#EFEAE2] dark:bg-[#0B141A] text-[#111B21] dark:text-[#E9EDEF]"
        }, React.createElement("div", {
          className: "surface-modal max-w-sm w-full rounded-3xl p-6 space-y-4"
        }, React.createElement("h2", {
          className: "font-heading font-bold text-lg"
        }, "Something went wrong"), React.createElement("p", {
          className: "text-xs opacity-80 break-words"
        }, this.state.errMsg), React.createElement("button", {
          type: "button",
          onClick: function onClick() {
            return _this7.setState({
              hasError: false,
              errMsg: ''
            });
          },
          className: "w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-xs font-bold"
        }, "Recover Screen")));
      }
      return this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(error) {
      return {
        hasError: true,
        errMsg: (error === null || error === void 0 ? void 0 : error.message) || 'Unexpected UI error'
      };
    }
  }]);
  return UIErrorBoundary;
}(React.Component);
var container = document.getElementById('root');
var root = ReactDOM.createRoot(container);
root.render(React.createElement(UIErrorBoundary, null, React.createElement(App, null)));