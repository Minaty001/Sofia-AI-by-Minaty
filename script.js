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
function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
function _regeneratorRuntime() { "use strict"; _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; }, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) }), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; defineProperty(this, "_invoke", { value: function value(method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; } function maybeInvokeDelegate(delegate, context) { var methodName = context.method, method = delegate.iterator[methodName]; if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator.return && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel; var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), defineProperty(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (val) { var object = Object(val), keys = []; for (var key in object) keys.push(key); return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, catch: function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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
      label: 'GPT Fast (Free, No Key)'
    }, {
      id: 'openai',
      label: 'OpenAI Balanced (Free, No Key)'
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
      label: 'Qwen 3.8 27B (131k, Fast)'
    }, {
      id: 'openai/gpt-oss-120b',
      label: 'GPT-OSS 120B (Reasoning)'
    }, {
      id: 'openai/gpt-oss-20b',
      label: 'GPT-OSS 20B (Fast Reasoning)'
    }, {
      id: 'allam-2-7b',
      label: 'ALLaM-2 7B (Compact)'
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
      label: 'Gemma 4 31B (Free)'
    }, {
      id: 'google/gemma-4-26b-a4b-it:free',
      label: 'Gemma 4 26B A4B (Free)'
    }, {
      id: 'openrouter/free',
      label: 'OpenRouter Auto Free Router'
    }, {
      id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
      label: 'Nemotron 3 Ultra (Free)'
    }, {
      id: 'nvidia/nemotron-3.5-super-vl:free',
      label: 'Nemotron 3.5 Super VL (Free)'
    }, {
      id: 'nvidia/nemotron-3.5-lightning:free',
      label: 'Nemotron 3.5 Lightning (Free)'
    }, {
      id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
      label: 'Nemotron 3 Nano Reasoning (Free)'
    }, {
      id: 'meta/muse-ember-1.1:free',
      label: 'Meta Muse Ember 1.1 (Free)'
    }, {
      id: 'liquid/lfm-3-1.7b:free',
      label: 'Liquid LFM-3 1.7B (Free)'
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
      label: 'DeepSeek V4.1 Flash (Free)'
    }, {
      id: 'mimo-v2.6-flash-free',
      label: 'MiMo V2.6 Flash (Free)'
    }, {
      id: 'nemotron-3.5-super-vl-free',
      label: 'Nemotron 3.5 Super VL (Free)'
    }, {
      id: 'nemotron-3.5-lightning-free',
      label: 'Nemotron 3.5 Lightning (Free)'
    }, {
      id: 'flint-40b-free',
      label: 'Flint 40B (Free)'
    }, {
      id: 'iceman-free',
      label: 'Iceman (Free)'
    }, {
      id: 'hy4-flash-free',
      label: 'Hy4 Flash (Free)'
    }, {
      id: 'muse-ember-1.1-free',
      label: 'Muse Ember 1.1 (Free)'
    }, {
      id: 'big-pickle',
      label: 'Big Pickle (Free Reasoning)'
    }]
  },
  nvidia: {
    id: 'nvidia',
    name: 'NVIDIA',
    badge: 'Vision + Reasoning',
    requiresKey: true,
    keyPlaceholder: 'nvapi-...',
    url: 'https://api.nvidia.com/v1/chat/completions',
    signupUrl: 'https://build.nvidia.com/explore/discover',
    defaultModel: 'nvidia/nemotron-3-nano',
    models: [{
      id: 'nvidia/nemotron-3-ultra',
      label: 'Nemotron 3 Ultra (Free)'
    }, {
      id: 'nvidia/nemotron-3.5-super',
      label: 'Nemotron 3.5 Super (Free)'
    }, {
      id: 'nvidia/nemotron-3.5-lightning',
      label: 'Nemotron 3.5 Lightning (Free)'
    }, {
      id: 'nvidia/nemotron-3-nano',
      label: 'Nemotron 3 Nano (Vision, Free)'
    }, {
      id: 'nvidia/llama-3.1-nemotron-70b-instruct',
      label: 'Llama 3.1 Nemotron 70B (Free)'
    }, {
      id: 'nvidia/llama-3.1-nemotron-ultra-253b',
      label: 'Llama 3.1 Nemotron Ultra 253B (Free)'
    }]
  }
};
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
  spriteSheet: 'assets/mascots/sofia/sheet.webp',
  thumbUrl: 'assets/mascots/sofia/thumb.webp',
  fallbackPortrait: 'sofia_avatar.jpg',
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
    var _this2 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee() {
      var db, record;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (file) {
              _context.next = 2;
              break;
            }
            return _context.abrupt("return", false);
          case 2:
            _context.prev = 2;
            _context.next = 5;
            return _this2._openDb();
          case 5:
            db = _context.sent;
            record = {
              name: file.name || 'Custom 3D Model',
              type: file.type || 'model/gltf-binary',
              blob: file,
              savedAt: Date.now()
            };
            _context.next = 9;
            return new Promise(function (resolve) {
              var tx = db.transaction(_this2.STORE_NAME, 'readwrite');
              tx.objectStore(_this2.STORE_NAME).put(record, _this2.MODEL_KEY);
              tx.oncomplete = function () {
                db.close();
                resolve(true);
              };
              tx.onerror = function () {
                db.close();
                resolve(false);
              };
            });
          case 9:
            return _context.abrupt("return", _context.sent);
          case 12:
            _context.prev = 12;
            _context.t0 = _context["catch"](2);
            return _context.abrupt("return", false);
          case 15:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[2, 12]]);
    }))();
  },
  loadCustomModel: function loadCustomModel() {
    var _this3 = this;
    return _asyncToGenerator(_regeneratorRuntime().mark(function _callee2() {
      var db;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            _context2.next = 3;
            return _this3._openDb();
          case 3:
            db = _context2.sent;
            _context2.next = 6;
            return new Promise(function (resolve) {
              var tx = db.transaction(_this3.STORE_NAME, 'readonly');
              var req = tx.objectStore(_this3.STORE_NAME).get(_this3.MODEL_KEY);
              req.onsuccess = function () {
                db.close();
                resolve(req.result || null);
              };
              req.onerror = function () {
                db.close();
                resolve(null);
              };
            });
          case 6:
            return _context2.abrupt("return", _context2.sent);
          case 9:
            _context2.prev = 9;
            _context2.t0 = _context2["catch"](0);
            return _context2.abrupt("return", null);
          case 12:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[0, 9]]);
    }))();
  },
  clearCustomModel: function clearCustomModel() {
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
              var tx = db.transaction(_this4.STORE_NAME, 'readwrite');
              tx.objectStore(_this4.STORE_NAME).delete(_this4.MODEL_KEY);
              tx.oncomplete = function () {
                db.close();
                resolve(true);
              };
              tx.onerror = function () {
                db.close();
                resolve(false);
              };
            });
          case 6:
            return _context3.abrupt("return", _context3.sent);
          case 9:
            _context3.prev = 9;
            _context3.t0 = _context3["catch"](0);
            return _context3.abrupt("return", false);
          case 12:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[0, 9]]);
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
function isHinglishTextClient(text) {
  return /\b(hai|ho|hoon|hu|kya|kyu|kyun|kaise|kaisi|kaisa|kar|raha|rahi|rahe|rehti|karti|karta|yaar|arre|oye|achha|accha|tum|tera|teri|mera|meri|aap|aapne|apne|baare|batao|bata|nahi|nhi|na|haan|han|neend|khana|chai|dil|pyaar|pyar|gussa|udaas|bahut|bhot|aaj|abhi|kahan|kidhar|theek|thik|mast|chill|mat|kal|raat|subah|suno|kaam|baat|karu|karun|gayi|gaya|aayi|aaya|bolo|bolna|chahiye|pasand|mujhe|tumhe|khaya|piyo|jaao|chhoro|pagal|pagle|pagli|bhaav|nakhre)\b/i.test(text || '') || /[\u0900-\u097F]/.test(text || '');
}
function detectLocalIntent(text) {
  var t = (text || '').toLowerCase().trim();
  if (/\b(sleepy|sleep|tired|exhausted|neend|so\s*(?:raha|rahi|rahe))\b/.test(t)) return 'sleepy';
  if (/\b(sad|depress\w*|lonely|cry|crying|hurt|stressed|tension|udaas|dukh|tanha|ro\s*(?:raha|rahi|rahe)|rona)\b/.test(t)) return 'sad';
  if (/\b(angry|mad|furious|annoy\w*|frustrat\w*|gussa|naraz|khafa)\b/.test(t)) return 'angry';
  if (/\b(sorry|forgive|maaf|maafi)\b/.test(t)) return 'apology';
  if (/\b(i love you|love you|adore|pyaar|mohabbat|ishq|miss you)\b/.test(t)) return 'love';
  if (/\b(your name|who are you|who r u|kaun ho|about yourself\b|apne baare|aapne baare|tell me about you\b)\b/.test(t)) return 'name';
  if (/\b(how\s+(are|r)\s+(you|u)|kaise\s+ho|kya\s+haal|kya\s+kar\s+(?:rahi|raha|rahe))\b/.test(t)) return 'howareyou';
  if (/\b(bye|goodbye|see you|goodnight|alvida|phir mil)\b|^(?:exit|quit)$/.test(t)) return 'farewell';
  if (/\b(thank|thanks|thx|ty|appreciate|shukriya)\b/.test(t)) return 'thanks';
  if (/\b(hi+|hey+|hello|sup|yo|hola|namaste|oye+)\b/.test(t)) return 'greeting';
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
  var cleanPartner = userName && !/^(user|none|null)$/i.test(userName.trim()) ? userName.trim() : modKey === 'softie' || modKey === 'dilwali' || modKey === 'raatwali' ? 'jaan' : 'babe';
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
  return "[REAL INDIAN PARTNER TEXTING MODE \u2014 NO AI / ASSISTANT PERSONA]\nIDENTITY: ".concat(backstory).concat(cleanBio, "\nPARTNER: ").concat(cleanPartner, " (").concat(stage, ") | VIBE: ").concat(modName, " (").concat(modDef.suffix, ") ").concat(styleNote).concat(moodStr).concat(userNote).concat(memNote).concat(faceNote).concat(adaptiveNote, "\nRULES:\n1. Mirror ").concat(partnerObj, "'s language naturally: reply in clean Indian English when texted in English; use casual Hinglish ('tum/tu/yaar', NEVER formal 'aap/chahte hain') when texted in Hinglish. ").concat(genderRule, " Never call ").concat(partnerObj, " 'User'.\n2. Show real Indian couple warmth ('khana khaya?', 'pahunch ke msg karna', chai/daily vibe, affectionate teasing)\u2014zero anime ('hmph', 'baka', 'tch', '~'), zero cheesy digital poetry, zero repetitive buzzword stuffing.\n3. Never act like ChatGPT/Wikipedia/helpline ('How can I help', 'boss. Samajh raha hai na', bullet lists).\n4. Keep WhatsApp brevity: 1 to 2 natural sentences (~8-26 words), optional fitting emoji.").concat(fixNote);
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
    content: 'Tell me about napoleon'
  }, {
    role: 'assistant',
    content: 'Haha random history question kahan se aaya? 😂 Reels dekh rahe ho ya quiz chal raha hai?'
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
  var text = fixHinglishGenderClient(raw.replace(/^#{1,4}\s+/gm, '').replace(/^\s*[-*•]\s+/gm, '').replace(/\b(making my circuits warm up)\b/gi, 'making my heart race').replace(/\b(all systems are warm|all systems are perfect)\b/gi, 'I feel super good').replace(/\b(your AI companion|your virtual companion)\b/gi, 'all yours'), currentGenderMode);
  var hasLeak = /\b(as an ai|ai companion|virtual companion|operating system|language model|my circuits|all systems|how (may|can) i (assist|help|support)|anything else on your mind|just here to listen|bas woh hoon jo tumhe sun rahi|main toh bas woh hoon jo|pehli baar hi baat|share karna chahte|kya jaanna chahoge|aapke baare mein kya|specific cheez hai jo aap|samajh raha hai na|boss\.|excited to (?:chat|talk) with you|i('m| am) (just |an )?(ai|bot|program|software)|not your (real )?(girlfriend|boyfriend)|i remember you mentioned something about)\b/i.test(text) || /\bUser\b/.test(text);
  var hasAnimeCringe = /\b(baka|hmph|tch|digital sky|digital divide|ocean trenches|void whispers|studies\/goals|love being helpful)\b|(?:wonderful|lovely)~/i.test(text);
  var hasFormalAap = /\baap(?:ke|ko|ne)?\b.*\b(?:chahte|karenge|bataiye|jaanna|sahayta|madad)\b/i.test(text);
  var hasLecture = /^\s*([-*•]|\d+\.)\s+/m.test(text) || /\b(is a (beginner-friendly|popular|high-level|programming|french|famous)\b|\bused to build apps\b|\bconquered much of europe\b)/i.test(text);
  var isAboutSelf = /\b(about yourself|apne baare|aapne baare|who are you|tell me about you\b)\b/i.test(userMsg || '');
  var selfDeflection = isAboutSelf && (/\b(just here to listen|no hobbies|nothing to share)\b/i.test(text) || text.split(/\s+/).filter(Boolean).length < 4);
  var words = text.split(/\s+/).filter(Boolean);
  var sents = text.split(/(?<=[.!?])\s+|\n+/).filter(function (s) {
    return s.trim();
  });
  var tooLong = words.length > 36 || sents.length > 3;
  var wrap = function wrap(body) {
    return thinkingPrefix ? "".concat(thinkingPrefix, "\n\n").concat(body) : body;
  };
  if (!text) return {
    clean: '',
    needsRewrite: true
  };
  if (!hasLeak && !hasAnimeCringe && !hasFormalAap && !hasLecture && !selfDeflection && !tooLong) {
    return {
      clean: wrap(text),
      needsRewrite: false
    };
  }
  if (!hasLeak && !hasAnimeCringe && !hasFormalAap && !hasLecture && !selfDeflection && tooLong) {
    var kept = [];
    var wCount = 0;
    var _iterator = _createForOfIteratorHelper(sents.slice(0, 2)),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var s = _step.value;
        var w = s.split(/\s+/).filter(Boolean).length;
        if (wCount + w > 34) break;
        kept.push(s.trim());
        wCount += w;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var trimmed = kept.join(' ');
    if (trimmed && trimmed.split(/\s+/).length <= 34) {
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
    onCallTranscriptTurn = _ref7.onCallTranscriptTurn,
    onCallSummary = _ref7.onCallSummary,
    onErrorToast = _ref7.onErrorToast,
    videoRef = _ref7.videoRef;
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    activeCall = _useState6[0],
    setActiveCall = _useState6[1];
  var _useState7 = useState('Idle'),
    _useState8 = _slicedToArray(_useState7, 2),
    callStatus = _useState8[0],
    setCallStatus = _useState8[1];
  var _useState9 = useState('ringing'),
    _useState10 = _slicedToArray(_useState9, 2),
    callPhase = _useState10[0],
    setCallPhase = _useState10[1];
  var _useState11 = useState(0),
    _useState12 = _slicedToArray(_useState11, 2),
    callTime = _useState12[0],
    setCallTime = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    isMuted = _useState14[0],
    setIsMuted = _useState14[1];
  var _useState15 = useState(true),
    _useState16 = _slicedToArray(_useState15, 2),
    speakerOn = _useState16[0],
    setSpeakerOn = _useState16[1];
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    videoOn = _useState18[0],
    setVideoOn = _useState18[1];
  var _useState19 = useState(0),
    _useState20 = _slicedToArray(_useState19, 2),
    micLevel = _useState20[0],
    setMicLevel = _useState20[1];
  var _useState21 = useState(''),
    _useState22 = _slicedToArray(_useState21, 2),
    liveTranscript = _useState22[0],
    setLiveTranscript = _useState22[1];
  var _useState23 = useState(''),
    _useState24 = _slicedToArray(_useState23, 2),
    companionLine = _useState24[0],
    setCompanionLine = _useState24[1];
  var _useState25 = useState(true),
    _useState26 = _slicedToArray(_useState25, 2),
    speechAvailable = _useState26[0],
    setSpeechAvailable = _useState26[1];
  var _useState27 = useState(''),
    _useState28 = _slicedToArray(_useState27, 2),
    speechStatusMsg = _useState28[0],
    setSpeechStatusMsg = _useState28[1];
  var _useState29 = useState(function () {
      return localStorage.getItem('speechLang') || 'en-IN';
    }),
    _useState30 = _slicedToArray(_useState29, 2),
    speechLang = _useState30[0],
    setSpeechLangState = _useState30[1];
  var callVideoRef = useRef(null);
  var videoStreamRef = useRef(null);
  var ringAudioCtxRef = useRef(null);
  var ringIntervalRef = useRef(null);
  var connectTimerRef = useRef(null);
  var durationIntervalRef = useRef(null);
  var captureStopRef = useRef(null);
  var listenRetryTimerRef = useRef(null);
  var ttsSafetyTimerRef = useRef(null);
  useEffect(function () {
    if (!videoOn || !videoStreamRef.current) return;
    var v = callVideoRef.current;
    if (!v) return;
    if (v.srcObject !== videoStreamRef.current) v.srcObject = videoStreamRef.current;
    v.play().catch(function () {});
  }, [videoOn]);
  var activeCallRef = useRef(null);
  var callStatusRef = useRef('Idle');
  var callPhaseRef = useRef('ringing');
  var isMutedRef = useRef(false);
  var speakerOnRef = useRef(true);
  var busyTurnRef = useRef(false);
  var callTimeRef = useRef(0);
  var emptyRetryCountRef = useRef(0);
  var speechLangRef = useRef(speechLang);
  activeCallRef.current = activeCall;
  callStatusRef.current = callStatus;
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
  var stopRingAudio = useCallback(function () {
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
  }, []);
  var stopSpeaking = useCallback(function () {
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
  }, []);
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
  var startCallVideo = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee4() {
    var attempts, stream, _i2, _attempts, c;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          if (!(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
            _context4.next = 3;
            break;
          }
          return _context4.abrupt("return", false);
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
            _context4.next = 21;
            break;
          }
          c = _attempts[_i2];
          _context4.prev = 8;
          _context4.next = 11;
          return navigator.mediaDevices.getUserMedia(c);
        case 11:
          stream = _context4.sent;
          if (!stream) {
            _context4.next = 14;
            break;
          }
          return _context4.abrupt("break", 21);
        case 14:
          _context4.next = 18;
          break;
        case 16:
          _context4.prev = 16;
          _context4.t0 = _context4["catch"](8);
        case 18:
          _i2++;
          _context4.next = 6;
          break;
        case 21:
          if (stream) {
            _context4.next = 23;
            break;
          }
          return _context4.abrupt("return", false);
        case 23:
          if (activeCallRef.current) {
            _context4.next = 26;
            break;
          }
          stream.getTracks().forEach(function (t) {
            try {
              t.stop();
            } catch (e) {}
          });
          return _context4.abrupt("return", false);
        case 26:
          videoStreamRef.current = stream;
          setVideoOn(true);
          return _context4.abrupt("return", true);
        case 31:
          _context4.prev = 31;
          _context4.t1 = _context4["catch"](0);
          setVideoOn(false);
          return _context4.abrupt("return", false);
        case 35:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[0, 31], [8, 16]]);
  })), []);
  var startListeningRef = useRef(null);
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
    var wordCount = cleanSpeech.split(/\s+/).length;
    var startSafetyTimer = function startSafetyTimer() {
      if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
      ttsSafetyTimerRef.current = setTimeout(onSpeechComplete, Math.max(4200, wordCount * 650));
    };
    var onSpeechComplete = function onSpeechComplete() {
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
        }, 250);
      } else {
        setCallPhase('muted');
      }
    };
    var fallbackSpeak = function fallbackSpeak() {
      startSafetyTimer();
      var pitch = currentGenderMode === 'boyfriend' ? 0.94 : 1.1;
      var lang = speechLangRef.current || 'en-IN';
      if (window.SofiaAndroid && typeof window.SofiaAndroid.speakNative === 'function') {
        window.__onNativeTtsDone = onSpeechComplete;
        try {
          var started = window.SofiaAndroid.speakNative.length >= 3 ? window.SofiaAndroid.speakNative(cleanSpeech, pitch, lang) : window.SofiaAndroid.speakNative(cleanSpeech);
          if (started) return;
        } catch (e) {}
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
        try {
          var utter = new SpeechSynthesisUtterance(cleanSpeech);
          utter.lang = lang;
          utter.pitch = pitch;
          utter.rate = 1.02;
          utter.onend = onSpeechComplete;
          utter.onerror = onSpeechComplete;
          window.speechSynthesis.speak(utter);
          return;
        } catch (e) {}
      }
      if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
      ttsSafetyTimerRef.current = setTimeout(onSpeechComplete, 1600);
    };
    if (window.LocalTinyTTS && window.LocalTinyTTS.isLoaded()) {
      var fellBack = false;
      var triggerOnce = function triggerOnce() {
        if (!fellBack && activeCallRef.current && callStatusRef.current === 'Connected') {
          fellBack = true;
          fallbackSpeak();
        }
      };
      window.LocalTinyTTS.speak(cleanSpeech, {
        onStarted: startSafetyTimer,
        onEnded: onSpeechComplete,
        onError: triggerOnce
      }).then(function (ok) {
        if (!ok) triggerOnce();
      });
      return;
    }
    fallbackSpeak();
  }, [stopListening, stopSpeaking, currentGenderMode]);
  var sendCallUtterance = useCallback(function () {
    var _ref9 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee5(rawText) {
      var callOpts,
        text,
        isVideoCall,
        imageBase64,
        reply,
        _args2 = arguments;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            callOpts = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
            text = (rawText || '').trim();
            isVideoCall = !!callOpts.isVideoCall;
            imageBase64 = callOpts.imageBase64 || null;
            if (!(!text || busyTurnRef.current || !activeCallRef.current)) {
              _context5.next = 6;
              break;
            }
            return _context5.abrupt("return");
          case 6:
            busyTurnRef.current = true;
            emptyRetryCountRef.current = 0;
            stopListening();
            setLiveTranscript(text);
            setSpeechStatusMsg('');
            setCallPhase('thinking');
            _context5.prev = 12;
            _context5.next = 15;
            return onGenerateCallReply(text, {
              isVideoCall: isVideoCall,
              imageBase64: imageBase64
            });
          case 15:
            reply = _context5.sent;
            if (activeCallRef.current) {
              _context5.next = 18;
              break;
            }
            return _context5.abrupt("return");
          case 18:
            if (onCallTranscriptTurn) onCallTranscriptTurn(text, reply);
            busyTurnRef.current = false;
            speakCallText(reply);
            _context5.next = 27;
            break;
          case 23:
            _context5.prev = 23;
            _context5.t0 = _context5["catch"](12);
            busyTurnRef.current = false;
            if (activeCallRef.current) {
              speakCallText("Wait say that again babe, signal cut out for a second.");
            }
          case 27:
            _context5.prev = 27;
            busyTurnRef.current = false;
            return _context5.finish(27);
          case 30:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[12, 23, 27, 30]]);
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
          sendCallUtterance(finalText);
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
  }, [sendCallUtterance, stopListening]);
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
  var endCall = useCallback(function () {
    var kind = activeCallRef.current;
    var dur = callTimeRef.current;
    var wasConnected = callStatusRef.current === 'Connected';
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
    busyTurnRef.current = false;
    emptyRetryCountRef.current = 0;
    setActiveCall(null);
    setCallStatus('Idle');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechStatusMsg('');
    if (wasConnected && kind && onCallSummary) {
      var fmt = "".concat(String(Math.floor(dur / 60)).padStart(2, '0'), ":").concat(String(dur % 60).padStart(2, '0'));
      onCallSummary("".concat(kind, " call ended \xB7 ").concat(fmt));
    }
  }, [onCallSummary, stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);
  var startCall = useCallback(function () {
    var kind = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'Voice';
    if (activeCallRef.current) return;
    emptyRetryCountRef.current = 0;
    setActiveCall(kind);
    setCallStatus('Calling...');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setSpeakerOn(true);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechAvailable(true);
    setSpeechStatusMsg('');
    var micAlreadyOk = true;
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
        micAlreadyOk = !!window.SofiaAndroid.ensureMicPermission();
      }
    } catch (e) {}
    if (kind === 'Video') {
      if (micAlreadyOk) {
        startCallVideo();
      } else {
        var prevHandler = window.__onNativeAudioPermission;
        window.__onNativeAudioPermission = function (granted) {
          if (typeof prevHandler === 'function') prevHandler(granted);
          if (activeCallRef.current === 'Video') startCallVideo();
        };
      }
    }
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        var ctx = new AudioCtx();
        ringAudioCtxRef.current = ctx;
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
      stopRingAudio();
      setCallStatus('Connected');
      durationIntervalRef.current = setInterval(function () {
        return setCallTime(function (p) {
          return p + 1;
        });
      }, 1000);
      var greeting = currentGenderMode === 'boyfriend' ? "Heyy! Good hearing your voice\u2014din kaisa ja raha hai?" : "Heyy! Finally called me? Miss kar rahi thi tumhari aawaz.";
      speakCallText(greeting);
    }, 1800);
  }, [currentGenderMode, speakCallText, startCallVideo, stopRingAudio]);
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
  var toggleVideo = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee6() {
    var ok;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          if (!videoOn) {
            _context6.next = 4;
            break;
          }
          stopCallVideo();
          _context6.next = 8;
          break;
        case 4:
          _context6.next = 6;
          return startCallVideo();
        case 6:
          ok = _context6.sent;
          if (!ok && onErrorToast) {
            onErrorToast('Camera unavailable or permission denied.');
          }
        case 8:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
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
    callVideoRef: callVideoRef,
    startCall: startCall,
    endCall: endCall,
    tapCallOrb: tapCallOrb,
    toggleMute: toggleMute,
    toggleSpeaker: toggleSpeaker,
    toggleVideo: toggleVideo,
    sendCallUtterance: sendCallUtterance
  };
};
var Icon = function Icon(_ref11) {
  var name = _ref11.name,
    _ref11$className = _ref11.className,
    className = _ref11$className === void 0 ? 'w-5 h-5 shrink-0' : _ref11$className;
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
    book: React.createElement(React.Fragment, null, React.createElement("path", {
      d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"
    })),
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
var ModalDialog = function ModalDialog(_ref12) {
  var isOpen = _ref12.isOpen,
    onClose = _ref12.onClose,
    titleId = _ref12.titleId,
    _ref12$maxWidth = _ref12.maxWidth,
    maxWidth = _ref12$maxWidth === void 0 ? 'max-w-md' : _ref12$maxWidth,
    children = _ref12.children;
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
var WaveformMessage = memo(function (_ref13) {
  var duration = _ref13.duration,
    _ref13$sender = _ref13.sender,
    sender = _ref13$sender === void 0 ? 'ai' : _ref13$sender;
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    isPlaying = _useState32[0],
    setIsPlaying = _useState32[1];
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
  return React.createElement("div", {
    className: "flex items-center gap-2.5 py-1 px-1.5 rounded-xl bg-black/5 dark:bg-white/10 max-w-[250px]"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      var next = !isPlaying;
      setIsPlaying(next);
      synthChime(next);
    },
    "aria-label": isPlaying ? 'Pause voice note' : 'Play voice note',
    className: "touch-target rounded-full flex items-center justify-center btn-press ".concat(sender === 'ai' ? 'bg-pastelPink-500 text-white dark:bg-plum-500' : 'bg-white text-pastelPink-600')
  }, React.createElement(Icon, {
    name: isPlaying ? 'pause' : 'play',
    className: "w-4 h-4 fill-current"
  })), React.createElement("div", {
    className: "flex items-end gap-[2px] h-7 flex-1",
    "aria-hidden": "true"
  }, bars.map(function (b) {
    return React.createElement("div", {
      key: b.id,
      className: "w-[2.5px] rounded-full transition-all ".concat(sender === 'ai' ? 'bg-pastelPink-500 dark:bg-plum-300' : 'bg-white/90', " ").concat(isPlaying ? 'waveform-bar-active' : ''),
      style: {
        height: "".concat(b.h, "%"),
        animationDelay: "".concat(b.id * 0.04, "s"),
        transformOrigin: 'bottom'
      }
    });
  })), React.createElement("span", {
    className: "text-xs font-mono opacity-90 pr-1"
  }, duration));
});
var ChatMessageBubble = memo(function (_ref14) {
  var msg = _ref14.msg,
    isConsecutive = _ref14.isConsecutive,
    companionAvatar = _ref14.companionAvatar,
    companionName = _ref14.companionName,
    userName = _ref14.userName,
    onOpenLightbox = _ref14.onOpenLightbox;
  var isAI = msg.role === 'ai';
  var timeLabel = useMemo(function () {
    return new Date(msg.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [msg.timestamp]);
  return React.createElement("div", {
    className: "flex gap-2.5 max-w-[88%] sm:max-w-[74%] animate-fade-in ".concat(isAI ? 'self-start' : 'self-end ml-auto flex-row-reverse', " ").concat(isConsecutive ? 'mt-1' : 'mt-3.5')
  }, isAI && React.createElement("div", {
    className: "w-8 h-8 rounded-full overflow-hidden shrink-0 border border-pastelPink-200 dark:border-plum-700"
  }, !isConsecutive ? React.createElement("img", {
    src: companionAvatar,
    alt: companionName,
    className: "w-full h-full object-cover"
  }) : React.createElement("div", {
    className: "w-full h-full"
  })), React.createElement("div", {
    className: "flex flex-col min-w-0 max-w-full"
  }, !isConsecutive && React.createElement("span", {
    className: "text-xs font-medium mb-1 px-1 ".concat(isAI ? 'self-start' : 'self-end'),
    style: {
      color: 'var(--color-text-muted)'
    }
  }, isAI ? companionName : userName || 'You'), React.createElement("div", {
    className: "px-3.5 py-2.5 text-[15px] leading-relaxed ".concat(isAI ? 'bubble-ai rounded-2xl rounded-tl-sm' : 'bubble-user rounded-2xl rounded-tr-sm')
  }, msg.type === 'text' && function () {
    var txt = msg.text || '';
    if (isAI && txt.startsWith('[Thinking:') && txt.includes('\n\n')) {
      var splitIdx = txt.indexOf('\n\n');
      var thoughtBody = txt.slice(10, splitIdx).replace(/\]\s*$/, '').trim();
      var visibleReply = txt.slice(splitIdx + 2).trim();
      return React.createElement("div", {
        className: "space-y-1.5"
      }, React.createElement("details", {
        className: "text-xs opacity-75"
      }, React.createElement("summary", {
        className: "cursor-pointer font-semibold select-none"
      }, companionName ? "".concat(companionName, "'s thought") : 'Thought'), React.createElement("p", {
        className: "mt-1 pl-2 border-l-2 border-pastelPink-300 dark:border-plum-600 italic break-words"
      }, thoughtBody)), React.createElement("p", {
        className: "break-words whitespace-pre-wrap"
      }, visibleReply));
    }
    return React.createElement("p", {
      className: "break-words whitespace-pre-wrap"
    }, txt, txt === '' && React.createElement("span", {
      className: "typing-cursor",
      "aria-hidden": "true"
    }));
  }(), msg.type === 'image' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onOpenLightbox(msg.mediaUrl);
    },
    className: "block rounded-xl overflow-hidden shadow-sm focus-visible:ring-2",
    "aria-label": "Enlarge shared photo"
  }, React.createElement("img", {
    src: msg.mediaUrl,
    alt: "Shared photo",
    className: "w-52 h-36 object-cover"
  })), msg.text && React.createElement("p", {
    className: "text-sm"
  }, msg.text)), msg.type === 'voice' && React.createElement("div", {
    className: "space-y-1.5"
  }, React.createElement(WaveformMessage, {
    duration: msg.duration || '0:05',
    sender: msg.role
  }), msg.text && React.createElement("p", {
    className: "text-xs opacity-90"
  }, msg.text))), React.createElement("span", {
    className: "text-[11px] mt-1 px-1 ".concat(isAI ? 'self-start' : 'self-end'),
    style: {
      color: 'var(--color-text-muted)'
    }
  }, timeLabel)));
});
var QuickStarters = memo(function (_ref15) {
  var providerName = _ref15.providerName,
    onSelect = _ref15.onSelect;
  return React.createElement("div", {
    className: "mt-4 max-w-xl mx-auto p-4 rounded-2xl surface-card space-y-3"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("p", {
    className: "text-xs font-bold uppercase tracking-wider text-pastelPink-600 dark:text-plum-300"
  }, "Start Talking"), React.createElement("span", {
    className: "text-xs font-medium whitespace-nowrap",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, providerName)), React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
  }, SUGGESTED_PROMPTS.map(function (p) {
    return React.createElement("button", {
      key: p.id,
      type: "button",
      onClick: function onClick() {
        return onSelect(p.text);
      },
      className: "text-left p-3 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-cream-50 dark:bg-plum-900/60 hover:border-pastelPink-500 dark:hover:border-plum-400 btn-press min-h-[56px]"
    }, React.createElement("p", {
      className: "text-xs font-bold text-pastelPink-600 dark:text-plum-200"
    }, p.title), React.createElement("p", {
      className: "text-xs mt-0.5 truncate",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, p.text));
  })));
});
var TopAppBar = memo(function (_ref16) {
  var sidebarOpen = _ref16.sidebarOpen,
    onOpenSidebar = _ref16.onOpenSidebar,
    companionAvatar = _ref16.companionAvatar,
    companionName = _ref16.companionName,
    currentMod = _ref16.currentMod,
    currentGenderMode = _ref16.currentGenderMode,
    providerName = _ref16.providerName,
    isTyping = _ref16.isTyping,
    ferResult = _ref16.ferResult,
    moodLabel = _ref16.moodLabel,
    onOpenFer = _ref16.onOpenFer,
    onOpenGift = _ref16.onOpenGift,
    onStartCall = _ref16.onStartCall,
    onOpenSettings = _ref16.onOpenSettings;
  return React.createElement("header", {
    className: "glass-panel border-b px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0"
  }, React.createElement("div", {
    className: "flex items-center gap-2.5 min-w-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenSidebar,
    className: "lg:hidden touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press",
    "aria-label": "Open menu",
    "aria-expanded": sidebarOpen
  }, React.createElement(Icon, {
    name: "menu",
    className: "w-5 h-5"
  })), React.createElement("div", {
    className: "relative shrink-0"
  }, React.createElement("div", {
    className: "w-10 h-10 rounded-full overflow-hidden border-2 border-pastelPink-300 dark:border-plum-500"
  }, React.createElement("img", {
    src: companionAvatar,
    alt: companionName,
    className: "w-full h-full object-cover"
  })), React.createElement("span", {
    className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-plum-950",
    "aria-hidden": "true"
  })), React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("h1", {
    className: "font-heading font-bold text-base truncate text-slate-900 dark:text-white"
  }, companionName), React.createElement("span", {
    className: "shrink-0 whitespace-nowrap text-[11px] bg-pastelPink-100 dark:bg-plum-800 text-pastelPink-700 dark:text-plum-100 px-2 py-0.5 rounded-full font-semibold capitalize"
  }, function () {
    var md = MOD_DEFINITIONS.find(function (x) {
      return x.key === currentMod;
    });
    if (!md) return currentMod;
    return currentGenderMode === 'boyfriend' && md.bfName ? md.bfName : md.name;
  }())), React.createElement("p", {
    className: "text-xs truncate",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, isTyping ? 'Typing...' : ferResult ? "Reading your mood: ".concat(ferResult.emotion, " \xB7 ").concat(providerName) : "".concat(moodLabel, " \xB7 ").concat(providerName)))), React.createElement("div", {
    className: "flex items-center gap-1 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenFer,
    className: "relative touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Facial emotion scanner"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-5 h-5"
  }), ferResult && React.createElement("span", {
    className: "absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-emerald-500",
    "aria-hidden": "true"
  })), React.createElement("button", {
    type: "button",
    onClick: onOpenGift,
    className: "touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Send virtual gift"
  }, React.createElement(Icon, {
    name: "gift",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onStartCall('Voice');
    },
    className: "touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Start voice call"
  }, React.createElement(Icon, {
    name: "phone",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onStartCall('Video');
    },
    className: "flex touch-target items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Start video call"
  }, React.createElement(Icon, {
    name: "video",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onOpenSettings,
    className: "touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Open API and app settings"
  }, React.createElement(Icon, {
    name: "settings",
    className: "w-5 h-5"
  }))));
});
var SidebarPanel = memo(function (_ref17) {
  var sidebarOpen = _ref17.sidebarOpen,
    onCloseSidebar = _ref17.onCloseSidebar,
    mode = _ref17.mode,
    lastActiveModeLabel = _ref17.lastActiveModeLabel,
    companionAvatar = _ref17.companionAvatar,
    companionName = _ref17.companionName,
    companionBio = _ref17.companionBio,
    currentGenderMode = _ref17.currentGenderMode,
    onChangeGender = _ref17.onChangeGender,
    currentMod = _ref17.currentMod,
    onChangeMod = _ref17.onChangeMod,
    moodVal = _ref17.moodVal,
    onChangeMood = _ref17.onChangeMood,
    ferResult = _ref17.ferResult,
    intimacyInfo = _ref17.intimacyInfo,
    intimacyProgress = _ref17.intimacyProgress,
    localState = _ref17.localState,
    memories = _ref17.memories,
    onAddMemory = _ref17.onAddMemory,
    onRemoveMemory = _ref17.onRemoveMemory,
    ttsEnabled = _ref17.ttsEnabled,
    onToggleTts = _ref17.onToggleTts,
    responseStyle = _ref17.responseStyle,
    onChangeStyle = _ref17.onChangeStyle,
    theme = _ref17.theme,
    onToggleTheme = _ref17.onToggleTheme,
    onOpenEditProfile = _ref17.onOpenEditProfile,
    onOpenFer = _ref17.onOpenFer,
    onOpenSettings = _ref17.onOpenSettings,
    onOpenTinyAi = _ref17.onOpenTinyAi,
    tinyAiStatus = _ref17.tinyAiStatus,
    onOpenTinyTts = _ref17.onOpenTinyTts,
    tinyTtsStatus = _ref17.tinyTtsStatus,
    brainStatus = _ref17.brainStatus,
    onConsolidateBrain = _ref17.onConsolidateBrain,
    onForgetBrain = _ref17.onForgetBrain,
    onReset = _ref17.onReset,
    mascotEnabled = _ref17.mascotEnabled,
    onToggleMascot = _ref17.onToggleMascot,
    mascotCharacterId = _ref17.mascotCharacterId,
    onChangeMascotCharacter = _ref17.onChangeMascotCharacter,
    mascotSize = _ref17.mascotSize,
    onChangeMascotSize = _ref17.onChangeMascotSize,
    mascotBoredomMs = _ref17.mascotBoredomMs,
    onChangeMascotBoredomMs = _ref17.onChangeMascotBoredomMs,
    customMascotImages = _ref17.customMascotImages,
    _ref17$mascotAutoSave = _ref17.mascotAutoSavedAt,
    mascotAutoSavedAt = _ref17$mascotAutoSave === void 0 ? 0 : _ref17$mascotAutoSave,
    _ref17$customModelNam = _ref17.customModelName,
    customModelName = _ref17$customModelNam === void 0 ? '' : _ref17$customModelNam,
    onOpenMascotGallery = _ref17.onOpenMascotGallery;
  var _useState33 = useState('vibe'),
    _useState34 = _slicedToArray(_useState33, 2),
    tab = _useState34[0],
    setTab = _useState34[1];
  var _useState35 = useState(''),
    _useState36 = _slicedToArray(_useState35, 2),
    memInput = _useState36[0],
    setMemInput = _useState36[1];
  var handleAdd = function handleAdd() {
    var clean = memInput.trim();
    if (!clean) return;
    onAddMemory(clean);
    setMemInput('');
  };
  var _useState37 = useState(function () {
      return typeof window !== 'undefined' ? window.innerWidth >= 1024 : true;
    }),
    _useState38 = _slicedToArray(_useState37, 2),
    isDesktop = _useState38[0],
    setIsDesktop = _useState38[1];
  useEffect(function () {
    var onResize = function onResize() {
      return setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', onResize);
    return function () {
      return window.removeEventListener('resize', onResize);
    };
  }, []);
  return React.createElement("aside", {
    "aria-label": "Partner panel",
    "aria-hidden": !sidebarOpen && !isDesktop,
    className: "fixed lg:static inset-y-0 left-0 w-[86vw] max-w-[336px] lg:w-[328px] z-40 transform ".concat(sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none lg:pointer-events-auto', " lg:translate-x-0 transition-transform duration-200 ease-out glass-panel border-r flex flex-col h-full"),
    style: {
      paddingTop: 'env(safe-area-inset-top, 0px)',
      paddingBottom: 'env(safe-area-inset-bottom, 0px)'
    }
  }, React.createElement("div", {
    className: "px-4 py-3 border-b border-pastelPink-200/40 dark:border-plum-800 flex items-center justify-between gap-2 shrink-0"
  }, React.createElement("div", {
    className: "flex items-center gap-2.5 min-w-0"
  }, React.createElement("div", {
    className: "w-9 h-9 rounded-full overflow-hidden border-2 border-pastelPink-500 dark:border-plum-400 shrink-0 shadow-sm"
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_avatar.jpg',
    alt: "".concat(companionName, " app icon"),
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_avatar.jpg';
    },
    className: "w-full h-full object-cover"
  })), React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("span", {
    className: "font-heading font-bold text-base truncate block leading-tight text-slate-900 dark:text-white"
  }, companionName), React.createElement("span", {
    className: "text-xs block truncate",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, lastActiveModeLabel && lastActiveModeLabel !== 'Ready' ? lastActiveModeLabel : mode === 'backend' ? 'Local Server' : mode === 'tiny_local' ? 'On-Device Tiny AI' : mode === 'direct' ? 'Direct Cloud' : 'Offline Rules'))), React.createElement("button", {
    type: "button",
    onClick: onCloseSidebar,
    className: "lg:hidden touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press",
    "aria-label": "Close menu"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "px-4 py-3 border-b border-pastelPink-200/30 dark:border-plum-800/80 shrink-0"
  }, React.createElement("div", {
    className: "flex items-center justify-between text-xs mb-1.5"
  }, React.createElement("span", {
    className: "font-semibold text-pastelPink-700 dark:text-plum-200"
  }, "Lv.", localState.level, " \xB7 ", intimacyInfo.name), React.createElement("span", {
    className: "font-medium",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, localState.affection, " pts")), React.createElement("div", {
    className: "w-full h-2 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-gradient-to-r ".concat(intimacyInfo.color, " transition-all duration-300"),
    style: {
      width: "".concat(Math.max(4, intimacyProgress), "%")
    }
  }))), React.createElement("div", {
    className: "px-4 pt-3 shrink-0"
  }, React.createElement("div", {
    role: "tablist",
    "aria-label": "Sidebar sections",
    className: "grid grid-cols-3 gap-1 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl"
  }, [{
    id: 'vibe',
    label: 'Vibe'
  }, {
    id: 'bond',
    label: 'Memories'
  }, {
    id: 'prefs',
    label: 'Prefs'
  }].map(function (t) {
    return React.createElement("button", {
      key: t.id,
      type: "button",
      role: "tab",
      "aria-selected": tab === t.id,
      onClick: function onClick() {
        return setTab(t.id);
      },
      className: "min-h-[40px] rounded-lg text-xs font-semibold btn-press ".concat(tab === t.id ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200')
    }, t.label);
  }))), React.createElement("div", {
    className: "flex-1 overflow-y-auto overscroll-contain p-4 space-y-4"
  }, tab === 'vibe' && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "surface-card rounded-2xl p-4 flex flex-col items-center text-center"
  }, React.createElement("div", {
    className: "w-20 h-20 rounded-full overflow-hidden border-2 border-pastelPink-400 dark:border-plum-400 shadow-sm"
  }, React.createElement("img", {
    src: companionAvatar,
    alt: companionName,
    className: "w-full h-full object-cover"
  })), React.createElement("h2", {
    className: "font-heading font-bold text-lg mt-2.5 text-slate-900 dark:text-white"
  }, companionName), companionBio && React.createElement("p", {
    className: "text-xs mt-1 leading-relaxed",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, companionBio), ferResult && React.createElement("div", {
    className: "mt-2.5 w-full rounded-xl bg-pastelPink-50 dark:bg-plum-900/70 border border-pastelPink-200 dark:border-plum-700 px-3 py-1.5 text-xs font-semibold text-pastelPink-700 dark:text-plum-200"
  }, "FER Scan: ", ferResult.emotion, " (", Math.round(ferResult.confidence * 100), "%)"), React.createElement("div", {
    className: "flex gap-2 mt-3.5 w-full"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenEditProfile,
    className: "flex-1 min-h-[44px] text-xs font-semibold text-pastelPink-700 dark:text-plum-100 border border-pastelPink-300 dark:border-plum-600 rounded-xl px-3 hover:bg-pastelPink-50 dark:hover:bg-plum-800/60 btn-press"
  }, "Edit Profile"), React.createElement("button", {
    type: "button",
    onClick: onOpenFer,
    className: "flex-1 min-h-[44px] text-xs font-semibold bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 dark:hover:bg-plum-500 text-white rounded-xl px-3 flex items-center justify-center gap-1.5 btn-press"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Mood Scan")))), React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-2.5"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-sm text-slate-900 dark:text-white block"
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
      className: "min-h-[44px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-2 btn-press ".concat(moodVal === idx ? 'border-pastelPink-500 bg-pastelPink-50 dark:bg-plum-700 text-pastelPink-700 dark:text-white' : 'border-pastelPink-200/70 dark:border-plum-800 text-slate-700 dark:text-plum-200')
    }, React.createElement(Icon, {
      name: m.icon,
      className: "w-4 h-4"
    }), React.createElement("span", {
      className: "truncate"
    }, m.label));
  }))), React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-3"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-sm text-slate-900 dark:text-white block"
  }, "Personality"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5 bg-cream-200/70 dark:bg-plum-900 p-1 rounded-xl"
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
      className: "min-h-[42px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ".concat(currentGenderMode === g.id ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200')
    }, React.createElement(Icon, {
      name: g.id === 'girlfriend' ? 'heart' : 'user',
      className: "w-3.5 h-3.5"
    }), React.createElement("span", null, g.label));
  })), React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, MOD_DEFINITIONS.map(function (m) {
    return React.createElement("button", {
      key: m.key,
      type: "button",
      onClick: function onClick() {
        return onChangeMod(m.key);
      },
      "aria-pressed": currentMod === m.key,
      className: "min-h-[54px] px-2 py-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 btn-press ".concat(currentMod === m.key ? 'border-pastelPink-500 bg-pastelPink-50 dark:bg-plum-700 text-pastelPink-700 dark:text-white' : 'border-pastelPink-200/70 dark:border-plum-800 text-slate-700 dark:text-plum-200')
    }, React.createElement(Icon, {
      name: m.icon,
      className: "w-4 h-4"
    }), React.createElement("span", {
      className: "truncate max-w-full"
    }, currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name));
  })))), tab === 'bond' && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-3"
  }, React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, React.createElement("div", {
    className: "rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5"
  }, React.createElement("div", {
    className: "text-base font-bold text-slate-900 dark:text-white"
  }, localState.level), React.createElement("div", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Level")), React.createElement("div", {
    className: "rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5"
  }, React.createElement("div", {
    className: "text-base font-bold text-slate-900 dark:text-white"
  }, localState.streak, "d"), React.createElement("div", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Streak")), React.createElement("div", {
    className: "rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5"
  }, React.createElement("div", {
    className: "text-base font-bold text-slate-900 dark:text-white"
  }, localState.messagesCount), React.createElement("div", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Texts"))), React.createElement("div", null, React.createElement("div", {
    className: "flex justify-between text-xs mb-1",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, React.createElement("span", null, "Next level XP"), React.createElement("span", null, localState.xp, "%")), React.createElement("div", {
    className: "w-full h-2 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-pastelPink-500 dark:bg-plum-400 transition-all",
    style: {
      width: "".concat(localState.xp, "%")
    }
  })))), React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-3"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-sm text-slate-900 dark:text-white block"
  }, "Remembered Details"), React.createElement("div", {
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
    className: "flex-1 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("button", {
    type: "button",
    onClick: handleAdd,
    className: "touch-target px-3.5 rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-semibold btn-press"
  }, "Add")), React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, memories.map(function (tag) {
    return React.createElement("span", {
      key: tag,
      className: "inline-flex items-center gap-1.5 text-xs bg-pastelPink-50 dark:bg-plum-900 border border-pastelPink-200 dark:border-plum-700 text-pastelPink-700 dark:text-plum-100 pl-3 pr-1.5 py-1 rounded-full max-w-full"
    }, React.createElement("span", {
      className: "truncate"
    }, tag), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return onRemoveMemory(tag);
      },
      "aria-label": "Remove ".concat(tag),
      className: "w-6 h-6 shrink-0 rounded-full flex items-center justify-center hover:bg-pastelPink-200/70 dark:hover:bg-plum-700"
    }, React.createElement(Icon, {
      name: "x",
      className: "w-3.5 h-3.5"
    })));
  }))), React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-2.5"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-sm text-slate-900 dark:text-white block"
  }, "Milestones"), localState.achievements.length === 0 ? React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Send a text to unlock your first milestone.") : React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, localState.achievements.map(function (k) {
    var meta = ACHIEVEMENT_META[k] || {
      title: k,
      icon: 'star'
    };
    return React.createElement("span", {
      key: k,
      className: "inline-flex items-center gap-1.5 text-xs bg-purple-100 dark:bg-plum-800 text-purple-900 dark:text-plum-100 px-2.5 py-1 rounded-lg font-medium whitespace-nowrap"
    }, React.createElement(Icon, {
      name: meta.icon,
      className: "w-3.5 h-3.5"
    }), React.createElement("span", null, meta.title));
  }))), brainStatus && React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("span", {
    className: "font-heading font-semibold text-sm text-slate-900 dark:text-white"
  }, "Adaptive Brain"), React.createElement("span", {
    className: "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
  }, brainStatus.neural_params > 0 ? "".concat(brainStatus.neural_params, "p Neural") : 'Idle Learner')), React.createElement("p", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Queued: ", brainStatus.pending_episodes || 0, " \xB7 Learned: ", brainStatus.consolidated_count || 0, " turns"), React.createElement("div", {
    className: "space-y-1.5"
  }, [{
    key: 'warmth',
    label: 'Warmth'
  }, {
    key: 'teasing',
    label: 'Playful Tease'
  }, {
    key: 'hinglish_affinity',
    label: 'Hinglish Mix'
  }, {
    key: 'brevity',
    label: 'Brevity'
  }].map(function (item) {
    var pct = Math.round((brainStatus.traits && brainStatus.traits[item.key] || 0.5) * 100);
    return React.createElement("div", {
      key: item.key
    }, React.createElement("div", {
      className: "flex justify-between text-[11px]",
      style: {
        color: 'var(--color-text-muted)'
      }
    }, React.createElement("span", null, item.label), React.createElement("span", null, pct, "%")), React.createElement("div", {
      className: "w-full h-1.5 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden"
    }, React.createElement("div", {
      className: "h-full bg-pastelPink-500 dark:bg-plum-400 transition-all",
      style: {
        width: "".concat(pct, "%")
      }
    })));
  })), React.createElement("div", {
    className: "flex gap-2 pt-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onConsolidateBrain,
    className: "flex-1 min-h-[38px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-semibold btn-press"
  }, "Learn Now"), React.createElement("button", {
    type: "button",
    onClick: onForgetBrain,
    className: "px-3 min-h-[38px] rounded-xl border border-pastelPink-300 dark:border-plum-700 text-xs font-semibold text-slate-700 dark:text-plum-200 btn-press"
  }, "Reset")))), tab === 'prefs' && React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-4"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-3"
  }, React.createElement("div", null, React.createElement("div", {
    className: "text-xs font-semibold text-slate-900 dark:text-white"
  }, "Speak Replies (TTS)"), React.createElement("div", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Read texts aloud automatically")), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": ttsEnabled,
    "aria-label": "Speak replies aloud",
    onClick: onToggleTts,
    className: "w-12 h-7 rounded-full p-1 transition-colors ".concat(ttsEnabled ? 'bg-pastelPink-500 dark:bg-plum-500' : 'bg-slate-300 dark:bg-plum-800')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(ttsEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "flex items-center justify-between gap-3"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-slate-900 dark:text-white"
  }, "Texting Tone"), React.createElement("div", {
    className: "flex gap-1 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl"
  }, ['cozy', 'teasing'].map(function (s) {
    return React.createElement("button", {
      key: s,
      type: "button",
      onClick: function onClick() {
        return onChangeStyle(s);
      },
      "aria-pressed": responseStyle === s,
      className: "min-h-[38px] px-3 rounded-lg text-xs font-semibold capitalize btn-press ".concat(responseStyle === s ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200')
    }, s);
  }))), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyAi,
    className: "w-full min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 dark:hover:bg-plum-500 text-white text-xs font-semibold flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "cpu",
    className: "w-4 h-4"
  }), React.createElement("span", null, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Tiny AI: ".concat(tinyAiStatus.name) : 'Local Tiny AI (10M–500M)')), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyTts,
    className: "w-full min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-semibold text-pastelPink-700 dark:text-plum-100 flex items-center justify-center gap-2 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
  }, React.createElement(Icon, {
    name: "volume2",
    className: "w-4 h-4"
  }), React.createElement("span", null, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Voice: ".concat(tinyTtsStatus.name) : 'Offline Voice Models (Tiny TTS)')), React.createElement("button", {
    type: "button",
    onClick: onOpenSettings,
    className: "w-full min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-semibold text-pastelPink-700 dark:text-plum-100 flex items-center justify-center gap-2 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
  }, React.createElement(Icon, {
    name: "sliders",
    className: "w-4 h-4"
  }), React.createElement("span", null, "AI Providers & Connection")), React.createElement("div", {
    className: "surface-card rounded-2xl p-4 space-y-3"
  }, React.createElement("div", {
    className: "flex items-center justify-between"
  }, React.createElement("div", null, React.createElement("span", {
    className: "text-xs font-semibold text-slate-900 dark:text-white block"
  }, "Floating 3D Chibi Mascot"), React.createElement("span", {
    className: "text-[11px]",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, mascotAutoSavedAt > 0 ? "Auto-saved".concat(customModelName ? " \xB7 ".concat(customModelName) : ' · Position & pose') : '3D Nendoroid style · Auto-saves state')), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": mascotEnabled,
    "aria-label": "Enable floating companion",
    onClick: onToggleMascot,
    className: "w-12 h-7 rounded-full p-1 transition-colors ".concat(mascotEnabled ? 'bg-pastelPink-500 dark:bg-plum-500' : 'bg-slate-300 dark:bg-plum-800')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(mascotEnabled ? 'translate-x-5' : 'translate-x-0')
  }))), mascotEnabled && function () {
    var activeMascot = ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === mascotCharacterId;
    }) || ANIME_MASCOT_CHARACTERS[0];
    var previewSrc = customMascotImages && customMascotImages[activeMascot.id] || activeMascot.thumbUrl || activeMascot.fallbackPortrait || '';
    return React.createElement("div", {
      className: "space-y-3 pt-1"
    }, React.createElement("div", {
      className: "flex items-center gap-2.5 p-2 rounded-xl bg-white/80 dark:bg-plum-950/70 border border-pastelPink-200/70 dark:border-plum-800"
    }, React.createElement("div", {
      className: "w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden shrink-0 border border-white/20",
      style: {
        background: "linear-gradient(155deg, ".concat(activeMascot.hairDark, ", ").concat(activeMascot.outfitMain, ")")
      }
    }, previewSrc ? React.createElement("img", {
      src: previewSrc,
      alt: activeMascot.name,
      className: "w-full h-full object-contain"
    }) : React.createElement("span", {
      className: "text-xs font-extrabold text-white tracking-wider"
    }, activeMascot.name.split(' ').map(function (w) {
      return w[0];
    }).slice(0, 2).join(''))), React.createElement("div", {
      className: "min-w-0 flex-1"
    }, React.createElement("div", {
      className: "text-xs font-bold text-slate-900 dark:text-white truncate"
    }, activeMascot.name), React.createElement("div", {
      className: "text-[11px] truncate",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, activeMascot.anime)), React.createElement("button", {
      type: "button",
      onClick: onOpenMascotGallery,
      className: "px-2.5 py-1.5 rounded-lg bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 text-white text-[11px] font-bold shrink-0 btn-press"
    }, "Gallery (", ANIME_MASCOT_CHARACTERS.length, ")")), React.createElement("div", null, React.createElement("label", {
      htmlFor: "mascot-character",
      className: "text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1"
    }, "Quick Switch"), React.createElement("select", {
      id: "mascot-character",
      value: mascotCharacterId,
      onChange: function onChange(e) {
        return onChangeMascotCharacter(e.target.value);
      },
      className: "w-full text-base sm:text-xs px-3 py-2 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
    }, ANIME_MASCOT_CHARACTERS.map(function (char) {
      return React.createElement("option", {
        key: char.id,
        value: char.id
      }, char.name, " (", char.anime, ")");
    }))), React.createElement("div", null, React.createElement("span", {
      className: "text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1"
    }, "Chibi Size"), React.createElement("div", {
      className: "grid grid-cols-3 gap-1.5"
    }, MASCOT_SIZES.map(function (s) {
      return React.createElement("button", {
        key: s.id,
        type: "button",
        onClick: function onClick() {
          return onChangeMascotSize === null || onChangeMascotSize === void 0 ? void 0 : onChangeMascotSize(s.px);
        },
        className: "py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ".concat(mascotSize === s.px ? 'bg-pastelPink-500 dark:bg-plum-500 text-white border-transparent' : 'border-pastelPink-200 dark:border-plum-700 text-slate-700 dark:text-plum-200')
      }, s.label.split(' ')[0]);
    }))), React.createElement("div", null, React.createElement("label", {
      htmlFor: "mascot-boredom",
      className: "text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1"
    }, "Sleep When Bored"), React.createElement("select", {
      id: "mascot-boredom",
      value: mascotBoredomMs,
      onChange: function onChange(e) {
        return onChangeMascotBoredomMs === null || onChangeMascotBoredomMs === void 0 ? void 0 : onChangeMascotBoredomMs(Number(e.target.value));
      },
      className: "w-full text-base sm:text-xs px-3 py-2 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
    }, MASCOT_BOREDOM_OPTIONS.map(function (opt) {
      return React.createElement("option", {
        key: opt.ms,
        value: opt.ms
      }, opt.label);
    }))));
  }()))), React.createElement("div", {
    className: "p-3 border-t border-pastelPink-200/40 dark:border-plum-800 flex items-center justify-between gap-1 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleTheme,
    className: "touch-target px-3 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-plum-100 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Switch color theme"
  }, React.createElement(Icon, {
    name: theme === 'light' ? 'moon' : 'sun',
    className: "w-4 h-4"
  }), React.createElement("span", null, theme === 'light' ? 'Dark Mode' : 'Light Mode')), React.createElement("div", {
    className: "flex items-center gap-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onOpenSettings,
    className: "touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-50 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press",
    "aria-label": "Settings"
  }, React.createElement(Icon, {
    name: "settings",
    className: "w-5 h-5"
  })), React.createElement("button", {
    type: "button",
    onClick: onReset,
    className: "touch-target flex items-center justify-center rounded-xl hover:bg-red-50 dark:hover:bg-plum-800 text-slate-700 dark:text-plum-200 btn-press",
    "aria-label": "Reset conversation"
  }, React.createElement(Icon, {
    name: "rotateCcw",
    className: "w-5 h-5"
  })))));
});
var ChatComposer = memo(function (_ref18) {
  var companionName = _ref18.companionName,
    companionAvatar = _ref18.companionAvatar,
    inputValue = _ref18.inputValue,
    onChangeInput = _ref18.onChangeInput,
    onSend = _ref18.onSend,
    isListening = _ref18.isListening,
    listeningPartial = _ref18.listeningPartial,
    onToggleVoice = _ref18.onToggleVoice,
    showEmojiPicker = _ref18.showEmojiPicker,
    onToggleEmojiPicker = _ref18.onToggleEmojiPicker,
    onInsertEmoji = _ref18.onInsertEmoji,
    onErrorToast = _ref18.onErrorToast,
    textareaRef = _ref18.textareaRef;
  return React.createElement("footer", {
    className: "glass-panel border-t px-2.5 sm:px-4 py-2.5 shrink-0",
    style: {
      paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))'
    }
  }, isListening && React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "max-w-3xl mx-auto mb-2 px-3 py-1.5 rounded-xl bg-rose-500/15 dark:bg-rose-500/20 border border-rose-400/40 flex items-center justify-between gap-2 text-xs"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0",
    "aria-hidden": "true"
  }), React.createElement("span", {
    className: "truncate font-medium text-rose-700 dark:text-rose-200"
  }, listeningPartial ? "Hearing: \"".concat(listeningPartial, "\"") : 'Listening... speak naturally')), React.createElement("button", {
    type: "button",
    onClick: onToggleVoice,
    className: "text-[11px] font-bold text-rose-700 dark:text-rose-200 underline shrink-0"
  }, "Stop")), React.createElement("div", {
    className: "flex items-end gap-1.5 sm:gap-2 max-w-3xl mx-auto"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleVoice,
    "aria-pressed": isListening,
    "aria-label": isListening ? 'Stop voice listening' : 'Speak a message',
    className: "touch-target flex items-center justify-center rounded-full btn-press ".concat(isListening ? 'bg-rose-500 text-white shadow-sm animate-pulse' : 'text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800')
  }, React.createElement(Icon, {
    name: "mic",
    className: "w-5 h-5"
  })), React.createElement("label", {
    className: "touch-target flex items-center justify-center rounded-full text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press cursor-pointer",
    "aria-label": "Send photo"
  }, React.createElement(Icon, {
    name: "image",
    className: "w-5 h-5"
  }), React.createElement("input", {
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: function () {
      var _ref19 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee7(e) {
        var file, compressed;
        return _regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              file = e.target.files && e.target.files[0];
              e.target.value = '';
              if (file) {
                _context7.next = 4;
                break;
              }
              return _context7.abrupt("return");
            case 4:
              _context7.prev = 4;
              _context7.next = 7;
              return compressImageFile(file, 720);
            case 7:
              compressed = _context7.sent;
              if (compressed) onSend('Shared a photo', 'image', compressed);
              _context7.next = 14;
              break;
            case 11:
              _context7.prev = 11;
              _context7.t0 = _context7["catch"](4);
              if (onErrorToast) onErrorToast(_context7.t0 && _context7.t0.message || 'Could not load photo.');
            case 14:
            case "end":
              return _context7.stop();
          }
        }, _callee7, null, [[4, 11]]);
      }));
      return function (_x3) {
        return _ref19.apply(this, arguments);
      };
    }()
  })), React.createElement("div", {
    className: "flex-1 relative flex items-center gap-1 bg-white dark:bg-plum-900 border border-pastelPink-200 dark:border-plum-700 rounded-2xl pl-3.5 pr-1.5 py-1 min-h-[46px]"
  }, React.createElement("textarea", {
    ref: textareaRef,
    rows: "1",
    placeholder: "Text ".concat(companionName, "..."),
    "aria-label": "Message ".concat(companionName),
    value: inputValue,
    onChange: function onChange(e) {
      return onChangeInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        onSend();
      }
    },
    className: "flex-1 bg-transparent border-0 outline-none text-base sm:text-[15px] leading-snug resize-none max-h-32 py-1.5 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-plum-300"
  }), React.createElement("button", {
    type: "button",
    onClick: onToggleEmojiPicker,
    "aria-expanded": showEmojiPicker,
    className: "touch-target flex items-center justify-center rounded-full text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Insert emoji"
  }, React.createElement(Icon, {
    name: "smile",
    className: "w-5 h-5"
  })), showEmojiPicker && React.createElement("div", {
    role: "menu",
    "aria-label": "Emoji picker",
    className: "surface-modal absolute bottom-full right-0 mb-2 p-2.5 w-64 rounded-2xl grid grid-cols-6 gap-1 z-50 animate-modal-in"
  }, EMOJI_LIST.map(function (em) {
    return React.createElement("button", {
      key: em,
      type: "button",
      onClick: function onClick() {
        return onInsertEmoji(em);
      },
      className: "min-h-[40px] rounded-lg hover:bg-pastelPink-50 dark:hover:bg-plum-800 text-lg btn-press",
      "aria-label": "Emoji ".concat(em)
    }, em);
  }))), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return onSend();
    },
    disabled: !inputValue.trim(),
    "aria-label": "Send message",
    className: "touch-target rounded-full flex items-center justify-center shadow-sm btn-press ".concat(inputValue.trim() ? 'bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 dark:hover:bg-plum-400 text-white' : 'bg-cream-200 dark:bg-plum-900 text-pastelPink-700/40 dark:text-plum-400/50 cursor-not-allowed')
  }, React.createElement(Icon, {
    name: "send",
    className: "w-5 h-5"
  }))));
});
var Mascot3DStage = memo(function (_ref20) {
  var modelUrl = _ref20.modelUrl,
    action = _ref20.action,
    facing = _ref20.facing,
    width = _ref20.width,
    height = _ref20.height,
    laserColor = _ref20.laserColor,
    _onError = _ref20.onError,
    onReady = _ref20.onReady;
  var hostRef = useRef(null);
  var ctrlRef = useRef(null);
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    loaded = _useState40[0],
    setLoaded = _useState40[1];
  useEffect(function () {
    setLoaded(false);
    if (!hostRef.current || !window.Mascot3DEngine) {
      _onError === null || _onError === void 0 ? void 0 : _onError();
      return undefined;
    }
    var ctrl = window.Mascot3DEngine.mount(hostRef.current, {
      modelUrl: modelUrl,
      action: action,
      facing: facing,
      size: width,
      height: height,
      laserColor: laserColor,
      onLoad: function onLoad() {
        setLoaded(true);
        ctrl.setSize(width, height);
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
    var _ctrlRef$current;
    (_ctrlRef$current = ctrlRef.current) === null || _ctrlRef$current === void 0 ? void 0 : _ctrlRef$current.setAction(action);
  }, [action]);
  useEffect(function () {
    var _ctrlRef$current2;
    (_ctrlRef$current2 = ctrlRef.current) === null || _ctrlRef$current2 === void 0 ? void 0 : _ctrlRef$current2.setFacing(facing);
  }, [facing]);
  useEffect(function () {
    var _ctrlRef$current3;
    (_ctrlRef$current3 = ctrlRef.current) === null || _ctrlRef$current3 === void 0 ? void 0 : _ctrlRef$current3.setSize(width, height);
  }, [width, height]);
  return React.createElement("div", {
    className: "relative w-full h-full"
  }, React.createElement("div", {
    ref: hostRef,
    className: "w-full h-full"
  }), !loaded && React.createElement("div", {
    className: "pointer-events-none absolute inset-0 flex items-center justify-center"
  }, React.createElement("div", {
    className: "w-7 h-7 rounded-full border-2 border-cyan-300 border-t-cyan-600 animate-spin"
  })));
});
var ChibiMascot = memo(function (_ref21) {
  var _ref21$enabled = _ref21.enabled,
    enabled = _ref21$enabled === void 0 ? true : _ref21$enabled,
    _ref21$characterId = _ref21.characterId,
    characterId = _ref21$characterId === void 0 ? 'sofia' : _ref21$characterId,
    _ref21$size = _ref21.size,
    size = _ref21$size === void 0 ? 96 : _ref21$size,
    _ref21$boredomMs = _ref21.boredomMs,
    boredomMs = _ref21$boredomMs === void 0 ? 25000 : _ref21$boredomMs,
    _ref21$mascotEvent = _ref21.mascotEvent,
    mascotEvent = _ref21$mascotEvent === void 0 ? null : _ref21$mascotEvent,
    _ref21$customImageUrl = _ref21.customImageUrl,
    customImageUrl = _ref21$customImageUrl === void 0 ? '' : _ref21$customImageUrl,
    _ref21$customModelUrl = _ref21.customModelUrl,
    customModelUrl = _ref21$customModelUrl === void 0 ? '' : _ref21$customModelUrl,
    _ref21$savedPos = _ref21.savedPos,
    savedPos = _ref21$savedPos === void 0 ? null : _ref21$savedPos,
    _ref21$initialAction = _ref21.initialAction,
    initialAction = _ref21$initialAction === void 0 ? 'smile' : _ref21$initialAction,
    _ref21$onAutoSavePos = _ref21.onAutoSavePos,
    onAutoSavePos = _ref21$onAutoSavePos === void 0 ? null : _ref21$onAutoSavePos,
    _ref21$onAutoSaveActi = _ref21.onAutoSaveAction,
    onAutoSaveAction = _ref21$onAutoSaveActi === void 0 ? null : _ref21$onAutoSaveActi,
    onClick = _ref21.onClick,
    onOpenGallery = _ref21.onOpenGallery;
  var character = useMemo(function () {
    return ANIME_MASCOT_CHARACTERS.find(function (c) {
      return c.id === characterId;
    }) || ANIME_MASCOT_CHARACTERS[0];
  }, [characterId]);
  var activeModelUrl = customModelUrl || (!customImageUrl ? character.modelUrl : '');
  var _useState41 = useState(false),
    _useState42 = _slicedToArray(_useState41, 2),
    modelBroken = _useState42[0],
    setModelBroken = _useState42[1];
  var is3DModel = !!activeModelUrl && !modelBroken;
  var stageW = size;
  var stageH = is3DModel ? Math.round(size * 1.48) : size;
  var safeInitialAction = MASCOT_ACTIONS.some(function (a) {
    return a.id === initialAction;
  }) ? initialAction : 'smile';
  var safeInitialFacing = savedPos && (savedPos.facing === -1 || savedPos.facing === 1) ? savedPos.facing : 1;
  var _useState43 = useState(safeInitialAction),
    _useState44 = _slicedToArray(_useState43, 2),
    currentAction = _useState44[0],
    setCurrentAction = _useState44[1];
  var _useState45 = useState(safeInitialFacing),
    _useState46 = _slicedToArray(_useState45, 2),
    facing = _useState46[0],
    setFacing = _useState46[1];
  var _useState47 = useState(false),
    _useState48 = _slicedToArray(_useState47, 2),
    hovered = _useState48[0],
    setHovered = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    isDragging = _useState50[0],
    setIsDragging = _useState50[1];
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    showDock = _useState52[0],
    setShowDock = _useState52[1];
  var _useState53 = useState(''),
    _useState54 = _slicedToArray(_useState53, 2),
    quote = _useState54[0],
    setQuote = _useState54[1];
  var _useState55 = useState([]),
    _useState56 = _slicedToArray(_useState55, 2),
    sparkles = _useState56[0],
    setSparkles = _useState56[1];
  var _useState57 = useState(false),
    _useState58 = _slicedToArray(_useState57, 2),
    spriteBroken = _useState58[0],
    setSpriteBroken = _useState58[1];
  var stageRef = useRef(null);
  var bodyRef = useRef(null);
  var shadowRef = useRef(null);
  var laserWrapRef = useRef(null);
  var modelCtrlRef = useRef(null);
  var is3DModelRef = useRef(is3DModel);
  useEffect(function () {
    is3DModelRef.current = is3DModel;
  }, [is3DModel]);
  var posRef = useRef(function () {
    var w = typeof window !== 'undefined' ? window.innerWidth : 400;
    var h = typeof window !== 'undefined' ? window.innerHeight : 720;
    var maxX = Math.max(12, w - stageW - 12);
    var maxY = Math.max(72, h - stageH - 76);
    var hasSaved = savedPos && Number.isFinite(Number(savedPos.x)) && Number.isFinite(Number(savedPos.y));
    var startX = hasSaved ? Math.min(Math.max(12, Number(savedPos.x)), maxX) : Math.max(16, w - stageW - 24);
    var startY = hasSaved ? Math.min(Math.max(72, Number(savedPos.y)), maxY) : Math.max(80, h - stageH - 88);
    return {
      x: startX,
      y: startY,
      vx: safeInitialFacing === -1 ? -58 : 58,
      jumpY: 0,
      jumpVy: 0
    };
  }());
  var facingRef = useRef(safeInitialFacing);
  var actionRef = useRef(safeInitialAction);
  var lastPosSaveRef = useRef(0);
  var manualLockUntilRef = useRef(0);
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
  var quoteTimerRef = useRef(null);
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
  useEffect(function () {
    if (!enabled || !is3DModel) return undefined;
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
  }, [enabled, is3DModel, stageW, stageH]);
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
      var maxX = Math.max(12, window.innerWidth - stageW - 12);
      var maxY = Math.max(72, window.innerHeight - stageH - 76);
      posRef.current.x = Math.min(Math.max(12, posRef.current.x), maxX);
      posRef.current.y = Math.min(Math.max(72, posRef.current.y), maxY);
      syncDomTransforms();
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    return function () {
      return window.removeEventListener('resize', clampToViewport);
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
    var count = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 8;
    var burst = Array.from({
      length: count
    }, function (_, i) {
      return {
        id: Date.now() + i + Math.random(),
        angle: Math.round(i / count * 360),
        delay: i * 28
      };
    });
    setSparkles(burst);
    setTimeout(function () {
      return setSparkles([]);
    }, 900);
  }, []);
  var wakeAndReact = useCallback(function () {
    var action = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'smile';
    var customQuote = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    lastActivityRef.current = Date.now();
    manualLockUntilRef.current = Date.now() + 4500;
    setCurrentAction(action);
    triggerSparkles(8);
    var pool = character.quotes || ['Hehe~'];
    var msg = customQuote || (action === 'cute_work' ? character.choreLabel : pool[Math.floor(Math.random() * pool.length)]);
    showBubble(msg);
  }, [character, triggerSparkles, showBubble]);
  useEffect(function () {
    if (!enabled || !mascotEvent) return;
    wakeAndReact(mascotEvent.type || 'smile', mascotEvent.text || '');
  }, [enabled, mascotEvent, wakeAndReact]);
  useEffect(function () {
    if (!enabled) return;
    var markActive = function markActive() {
      lastActivityRef.current = Date.now();
      if (actionRef.current === 'sleep') {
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
  }, [enabled]);
  useEffect(function () {
    if (!enabled) return;
    var interval = setInterval(function () {
      if (dragRef.current.active) return;
      var now = Date.now();
      var idleFor = now - lastActivityRef.current;
      if (idleFor >= boredomMs) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
          showBubble('*yawn* So sleepy... Zzz', 2400);
        }
        return;
      }
      if (now < manualLockUntilRef.current) return;
      var autonomousPool = ['walk', 'walk', 'smile', 'read_book', 'cute_work', 'laser_toy', 'flying_kiss', 'jump'];
      var next = autonomousPool[Math.floor(Math.random() * autonomousPool.length)];
      setCurrentAction(next);
      if (next === 'laser_toy') showBubble('Pew pew~!');else if (next === 'cute_work' && character.choreLabel) showBubble(character.choreLabel);
    }, 5200);
    return function () {
      return clearInterval(interval);
    };
  }, [enabled, boredomMs, character, showBubble]);
  useEffect(function () {
    if (!enabled) return;
    var rafId = 0;
    var lastTs = performance.now();
    var step = function step(ts) {
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!dragRef.current.active) {
        var act = actionRef.current;
        var dirty = false;
        if (act === 'walk') {
          var minX = 12;
          var maxX = Math.max(minX + 10, window.innerWidth - stageW - 12);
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
            posRef.current.jumpVy = -270;
          }
          posRef.current.jumpVy += 740 * dt;
          posRef.current.jumpY += posRef.current.jumpVy * dt;
          if (posRef.current.jumpY >= 0) {
            posRef.current.jumpY = 0;
            posRef.current.jumpVy = act === 'jump' ? -270 : 0;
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
  }, [enabled, stageW, syncDomTransforms, persistPos]);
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
    var maxX = Math.max(12, window.innerWidth - stageW - 12);
    var maxY = Math.max(64, window.innerHeight - stageH - 68);
    posRef.current.x = Math.min(Math.max(12, dragRef.current.origX + dx), maxX);
    posRef.current.y = Math.min(Math.max(64, dragRef.current.origY + dy), maxY);
    posRef.current.jumpY = 0;
    posRef.current.jumpVy = 0;
    syncDomTransforms();
  }, [stageW, stageH, syncDomTransforms]);
  var handlePointerUp = useCallback(function (e) {
    if (!dragRef.current.active) return;
    var wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {}
    if (wasMoved) {
      persistPos(true);
    } else {
      var nextAct = actionRef.current === 'sleep' ? 'smile' : actionRef.current === 'smile' ? 'flying_kiss' : 'smile';
      wakeAndReact(nextAct);
      onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction(nextAct);
      if (onClick) onClick(e);
    }
  }, [wakeAndReact, onAutoSaveAction, persistPos, onClick]);
  if (!enabled) return null;
  var activeMeta = MASCOT_ACTIONS.find(function (a) {
    return a.id === currentAction;
  }) || MASCOT_ACTIONS[1];
  var useSpriteSheet = !customImageUrl && !!character.spriteSheet && !spriteBroken;
  var fallbackSrc = customImageUrl || character.fallbackPortrait || '';
  var initialLaserLen = facing === 1 ? Math.max(120, Math.min(360, (typeof window !== 'undefined' ? window.innerWidth : 480) - posRef.current.x - stageW)) : Math.max(120, Math.min(360, posRef.current.x));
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
    className: "chibi-quote-bubble pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md border border-pastelPink-200 dark:border-plum-700 bg-white/95 dark:bg-plum-900/95 text-slate-900 dark:text-white",
    style: {
      zIndex: 20
    }
  }, quote), React.createElement("button", {
    type: "button",
    onClick: function onClick(e) {
      e.stopPropagation();
      setShowDock(function (v) {
        return !v;
      });
    },
    "aria-label": "Toggle mascot actions",
    title: "Chibi actions & characters",
    className: "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shadow border border-pastelPink-200 dark:border-plum-600 bg-white/95 dark:bg-plum-900/95 text-pastelPink-600 dark:text-plum-200 transition-opacity btn-press ".concat(hovered || showDock ? 'opacity-100' : 'opacity-65'),
    style: {
      zIndex: 25
    }
  }, "\u2726"), showDock && React.createElement("div", {
    className: "absolute bottom-full mb-2 right-0 w-56 p-2 rounded-2xl surface-modal shadow-xl border border-pastelPink-200/80 dark:border-plum-700",
    style: {
      zIndex: 30
    },
    onPointerDown: function onPointerDown(e) {
      return e.stopPropagation();
    }
  }, React.createElement("div", {
    className: "flex items-center justify-between px-1 pb-1.5 mb-1.5 border-b border-pastelPink-100 dark:border-plum-800"
  }, React.createElement("span", {
    className: "text-[11px] font-bold text-slate-800 dark:text-plum-100 truncate"
  }, character.name), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setShowDock(false);
      onOpenGallery === null || onOpenGallery === void 0 ? void 0 : onOpenGallery();
    },
    className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-pastelPink-500 text-white hover:bg-pastelPink-600"
  }, "Switch")), React.createElement("div", {
    className: "grid grid-cols-4 gap-1"
  }, MASCOT_ACTIONS.map(function (act) {
    return React.createElement("button", {
      key: act.id,
      type: "button",
      onClick: function onClick() {
        if (act.id === 'sleep') {
          lastActivityRef.current = Date.now() - boredomMs - 1000;
          setCurrentAction('sleep');
          showBubble('Zzz...');
        } else {
          wakeAndReact(act.id);
        }
        onAutoSaveAction === null || onAutoSaveAction === void 0 ? void 0 : onAutoSaveAction(act.id);
      },
      className: "px-1 py-1.5 rounded-lg text-[10px] font-semibold text-center transition-colors ".concat(currentAction === act.id ? 'bg-pastelPink-500 dark:bg-plum-500 text-white' : 'bg-pastelPink-50/70 dark:bg-plum-900/70 text-slate-700 dark:text-plum-200 hover:bg-pastelPink-100 dark:hover:bg-plum-800')
    }, act.label.split(' ')[0]);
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
  }), currentAction === 'laser_toy' && !isDragging && React.createElement("div", {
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
      background: "linear-gradient(90deg, #FFFFFF, ".concat(character.laserColor || '#A855F7', ")"),
      boxShadow: "0 0 10px 3px ".concat(character.laserColor || '#A855F7', ", 0 0 22px 6px ").concat(character.laserColor || '#A855F7', "66")
    }
  }), React.createElement("div", {
    className: "absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full animate-ping",
    style: {
      left: facing === 1 ? 'calc(100% - 6px)' : '-4px',
      background: character.laserColor || '#A855F7'
    }
  })), currentAction === 'sleep' && !isDragging && React.createElement("div", {
    className: "pointer-events-none absolute -top-2 right-1",
    style: {
      zIndex: 16
    }
  }, ['Z', 'z', 'z'].map(function (ch, idx) {
    return React.createElement("span", {
      key: idx,
      className: "absolute font-black text-indigo-500 dark:text-plum-200",
      style: {
        fontSize: "".concat(15 - idx * 2, "px"),
        right: "".concat(idx * 6, "px"),
        animation: 'chibi-zzz-float 2.4s ease-in-out infinite',
        animationDelay: "".concat(idx * 0.65, "s")
      }
    }, ch);
  })), currentAction === 'flying_kiss' && !isDragging && React.createElement("div", {
    className: "pointer-events-none absolute top-4 left-1/2",
    style: {
      zIndex: 16
    }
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
  })), (currentAction === 'read_book' || currentAction === 'cute_work') && !isDragging && React.createElement("div", {
    className: "pointer-events-none absolute -top-1 left-2 right-2 h-8",
    style: {
      zIndex: 16
    }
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
    className: "w-full h-full ".concat(isDragging ? 'chibi-anim-dragged' : is3DModel ? '' : "chibi-anim-".concat(currentAction)),
    style: {
      transform: is3DModel ? "translate3d(0, ".concat(Math.round(posRef.current.jumpY), "px, 0)") : "perspective(700px) translate3d(0, ".concat(Math.round(posRef.current.jumpY), "px, 0) scaleX(").concat(facing, ") rotateY(").concat(facing === 1 ? -4 : 4, "deg)"),
      transformOrigin: 'center bottom',
      transition: hovered && !isDragging ? 'filter 180ms ease' : undefined,
      filter: hovered ? 'brightness(1.06)' : currentAction === 'sleep' ? 'brightness(0.86) saturate(0.92)' : undefined
    }
  }, is3DModel ? React.createElement(Mascot3DStage, {
    modelUrl: activeModelUrl,
    action: currentAction,
    facing: facing,
    width: stageW,
    height: stageH,
    laserColor: character.laserColor,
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
    className: "chibi-pose-pop relative",
    style: {
      width: "".concat(stageW, "px"),
      height: "".concat(stageH, "px"),
      filter: 'drop-shadow(0 10px 16px rgba(15,23,42,0.32))'
    }
  }, React.createElement("div", {
    className: "puppet-slice puppet-feet ".concat(currentAction === 'walk' ? 'puppet-feet-walk' : ''),
    style: {
      backgroundImage: "url(".concat(character.spriteSheet, ")"),
      backgroundSize: '400% 200%',
      backgroundPosition: "".concat(activeMeta.col / 3 * 100, "% ").concat(activeMeta.row * 100, "%")
    }
  }), React.createElement("div", {
    className: "puppet-slice puppet-torso",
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
      border: "1.5px solid ".concat(character.laserColor || '#FB7185', "66"),
      boxShadow: "0 12px 24px rgba(15,23,42,0.36), 0 0 16px ".concat(character.laserColor || '#FB7185', "33")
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
      background: 'linear-gradient(180deg, transparent, rgba(9,5,18,0.82))',
      transform: facing === -1 ? 'scaleX(-1)' : undefined
    }
  }, character.name, " \xB7 ", activeMeta.label)) : React.createElement("div", {
    className: "realistic-stage-card w-full h-full flex flex-col items-center justify-between p-2 text-center",
    style: {
      background: "radial-gradient(circle at 50% 24%, ".concat(character.hairLight, "44, transparent 60%), linear-gradient(165deg, ").concat(character.hairDark, "EE, ").concat(character.outfitMain, "EE)"),
      border: "1.5px solid ".concat(character.laserColor || '#A855F7', "66"),
      transform: facing === -1 ? 'scaleX(-1)' : undefined
    }
  }, React.createElement("span", {
    className: "text-[8px] uppercase tracking-wider font-bold text-white/80 px-1.5 py-0.5 rounded-full bg-black/30"
  }, "Wave 2"), React.createElement("div", {
    className: "w-10 h-10 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white shadow-inner",
    style: {
      background: "linear-gradient(145deg, ".concat(character.eyeMain, ", ").concat(character.outfitMain, ")"),
      boxShadow: "0 0 14px ".concat(character.laserColor || '#A855F7', "66")
    }
  }, character.name.split(' ').map(function (w) {
    return w[0];
  }).slice(0, 2).join('')), React.createElement("div", {
    className: "w-full"
  }, React.createElement("div", {
    className: "text-[10px] font-bold text-white truncate"
  }, character.name), React.createElement("div", {
    className: "text-[8px] text-white/75 truncate"
  }, activeMeta.label)))), sparkles.map(function (s) {
    return React.createElement("div", {
      key: s.id,
      className: "pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5",
      style: {
        '--angle': "".concat(s.angle, "deg"),
        background: character.laserColor || '#FB7185',
        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        animation: 'chibi-sparkle-burst 0.75s ease-out forwards',
        animationDelay: "".concat(s.delay, "ms"),
        zIndex: 22
      }
    });
  }));
});
var ToastBanner = function ToastBanner(_ref22) {
  var toast = _ref22.toast,
    onDismiss = _ref22.onDismiss;
  if (!toast) return null;
  return React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "fixed top-16 left-1/2 -translate-x-1/2 z-40 surface-modal rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white animate-fade-in max-w-[90vw]"
  }, React.createElement("span", {
    className: "w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0"
  }, React.createElement(Icon, {
    name: "check",
    className: "w-3.5 h-3.5"
  })), React.createElement("span", {
    className: "truncate"
  }, toast), React.createElement("button", {
    type: "button",
    onClick: onDismiss,
    className: "w-6 h-6 rounded-full flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 shrink-0",
    "aria-label": "Dismiss notification"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-3.5 h-3.5"
  })));
};
var FerScannerModal = function FerScannerModal(_ref23) {
  var isOpen = _ref23.isOpen,
    onClose = _ref23.onClose,
    companionName = _ref23.companionName,
    cameraActive = _ref23.cameraActive,
    cameraFacing = _ref23.cameraFacing,
    liveScanActive = _ref23.liveScanActive,
    onToggleLiveScan = _ref23.onToggleLiveScan,
    onToggleFacing = _ref23.onToggleFacing,
    ferBusy = _ref23.ferBusy,
    ferPreviewUrl = _ref23.ferPreviewUrl,
    ferError = _ref23.ferError,
    ferResult = _ref23.ferResult,
    videoRef = _ref23.videoRef,
    onStartCamera = _ref23.onStartCamera,
    onStopCamera = _ref23.onStopCamera,
    onAnalyze = _ref23.onAnalyze,
    onClearScan = _ref23.onClearScan,
    onSyncChat = _ref23.onSyncChat;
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
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "fer-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "FER-2013 Mood Scan"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "On-device face ROI + contrast-enhanced emotion scan")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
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
    className: "min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 px-2 btn-press"
  }, React.createElement(Icon, {
    name: "camera",
    className: "w-4 h-4 shrink-0"
  }), React.createElement("span", null, "Live Cam")), React.createElement("label", {
    className: "min-h-[44px] rounded-xl border border-emerald-400/70 dark:border-emerald-700 text-emerald-700 dark:text-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-emerald-100/70 px-2 btn-press"
  }, React.createElement("span", null, "Snap Photo"), React.createElement("input", {
    type: "file",
    accept: "image/*",
    capture: "user",
    className: "hidden",
    onChange: handleFilePick
  })), React.createElement("label", {
    className: "min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-pastelPink-700 dark:text-plum-100 text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-pastelPink-50 dark:hover:bg-plum-800 px-2 btn-press"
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
    className: "col-span-2 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold btn-press"
  }, ferBusy ? 'Scanning...' : 'Capture & Detect'), React.createElement("button", {
    type: "button",
    onClick: onToggleLiveScan,
    className: "min-h-[44px] rounded-xl text-xs font-bold border btn-press ".concat(liveScanActive ? 'bg-pastelPink-500 text-white border-pastelPink-500' : 'border-pastelPink-300 dark:border-plum-600 text-slate-700 dark:text-plum-100')
  }, liveScanActive ? 'Auto: ON' : 'Auto: OFF'), React.createElement("div", {
    className: "flex gap-1.5"
  }, React.createElement("button", {
    type: "button",
    onClick: onToggleFacing,
    className: "flex-1 min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-bold btn-press",
    title: "Switch front/back camera"
  }, "Flip"), React.createElement("button", {
    type: "button",
    onClick: onStopCamera,
    className: "flex-1 min-h-[44px] rounded-xl border border-red-300 dark:border-red-800 text-red-600 dark:text-red-300 text-xs font-bold btn-press"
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
    className: "space-y-2.5 bg-pastelPink-50/70 dark:bg-plum-900/60 p-3.5 rounded-2xl border border-pastelPink-200 dark:border-plum-700"
  }, React.createElement("div", {
    className: "flex items-center justify-between"
  }, React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement("span", {
    className: "text-lg"
  }, ferResult.emoji || '😊'), React.createElement("div", null, React.createElement("span", {
    className: "text-sm font-bold text-slate-900 dark:text-white capitalize"
  }, ferResult.emotion), ferResult.secondary && ferResult.secondary.confidence > 0.14 && React.createElement("span", {
    className: "ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white/70 dark:bg-plum-950/80 text-slate-600 dark:text-plum-200 capitalize"
  }, "+", ferResult.secondary.emotion))), React.createElement("span", {
    className: "text-xs font-mono font-bold text-pastelPink-700 dark:text-plum-200"
  }, Math.round(ferResult.confidence * 100), "% conf")), React.createElement("div", {
    className: "space-y-1.5"
  }, Object.entries(ferResult.probabilities || {}).sort(function (a, b) {
    return b[1] - a[1];
  }).map(function (_ref24) {
    var _ref25 = _slicedToArray(_ref24, 2),
      lbl = _ref25[0],
      prob = _ref25[1];
    return React.createElement("div", {
      key: lbl,
      className: "flex items-center gap-2 text-xs"
    }, React.createElement("span", {
      className: "w-20 capitalize text-slate-800 dark:text-plum-100"
    }, lbl), React.createElement("div", {
      className: "flex-1 h-2 bg-white dark:bg-plum-950 rounded-full overflow-hidden"
    }, React.createElement("div", {
      className: "h-full bg-pastelPink-500 dark:bg-plum-400 transition-all duration-150",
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
    className: "flex-1 min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 text-white text-xs font-bold btn-press"
  }, "Share Mood with ", companionName), React.createElement("button", {
    type: "button",
    onClick: onClearScan,
    className: "px-3.5 min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-bold text-slate-700 dark:text-plum-100 btn-press"
  }, "Clear")))));
};
var GiftTrayModal = function GiftTrayModal(_ref26) {
  var isOpen = _ref26.isOpen,
    onClose = _ref26.onClose,
    companionName = _ref26.companionName,
    giftNote = _ref26.giftNote,
    onChangeGiftNote = _ref26.onChangeGiftNote,
    onSendGift = _ref26.onSendGift;
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "gift-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("h2", {
    id: "gift-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "Send a Gift to ", companionName), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 gap-2"
  }, GIFTS.map(function (g) {
    return React.createElement("button", {
      key: g.id,
      type: "button",
      onClick: function onClick() {
        return onSendGift(g);
      },
      className: "p-3 rounded-2xl border border-pastelPink-200/80 dark:border-plum-700 bg-cream-50 dark:bg-plum-900/60 hover:border-pastelPink-500 flex flex-col items-center gap-1 min-h-[76px] btn-press"
    }, React.createElement("span", {
      className: "text-2xl",
      "aria-hidden": "true"
    }, g.emoji), React.createElement("span", {
      className: "text-xs font-bold text-slate-900 dark:text-plum-100"
    }, g.label), React.createElement("span", {
      className: "text-[11px] font-medium text-pastelPink-600 dark:text-plum-300"
    }, "+", g.points, " pts"));
  }))));
};
var SettingsModal = function SettingsModal(_ref27) {
  var _backendProvidersInfo;
  var isOpen = _ref27.isOpen,
    onClose = _ref27.onClose,
    tempTheme = _ref27.tempTheme,
    setTempTheme = _ref27.setTempTheme,
    tempMode = _ref27.tempMode,
    setTempMode = _ref27.setTempMode,
    tempBackendUrl = _ref27.tempBackendUrl,
    setTempBackendUrl = _ref27.setTempBackendUrl,
    tempAuthToken = _ref27.tempAuthToken,
    setTempAuthToken = _ref27.setTempAuthToken,
    tempApiProvider = _ref27.tempApiProvider,
    setTempApiProvider = _ref27.setTempApiProvider,
    tempPollinationsModel = _ref27.tempPollinationsModel,
    setTempPollinationsModel = _ref27.setTempPollinationsModel,
    tempGroqKey = _ref27.tempGroqKey,
    setTempGroqKey = _ref27.setTempGroqKey,
    tempGroqModel = _ref27.tempGroqModel,
    setTempGroqModel = _ref27.setTempGroqModel,
    tempOpenrouterKey = _ref27.tempOpenrouterKey,
    setTempOpenrouterKey = _ref27.setTempOpenrouterKey,
    tempOpenrouterModel = _ref27.tempOpenrouterModel,
    setTempOpenrouterModel = _ref27.setTempOpenrouterModel,
    tempOpencodeZenKey = _ref27.tempOpencodeZenKey,
    setTempOpencodeZenKey = _ref27.setTempOpencodeZenKey,
    tempOpencodeZenModel = _ref27.tempOpencodeZenModel,
    setTempOpencodeZenModel = _ref27.setTempOpencodeZenModel,
    tempNvidiaKey = _ref27.tempNvidiaKey,
    setTempNvidiaKey = _ref27.setTempNvidiaKey,
    tempNvidiaModel = _ref27.tempNvidiaModel,
    setTempNvidiaModel = _ref27.setTempNvidiaModel,
    tempThinkingMode = _ref27.tempThinkingMode,
    setTempThinkingMode = _ref27.setTempThinkingMode,
    backendProvidersInfo = _ref27.backendProvidersInfo,
    apiTestStatus = _ref27.apiTestStatus,
    onTestConnection = _ref27.onTestConnection,
    onOpenTinyAi = _ref27.onOpenTinyAi,
    tinyAiStatus = _ref27.tinyAiStatus,
    onOpenTinyTts = _ref27.onOpenTinyTts,
    tinyTtsStatus = _ref27.tinyTtsStatus,
    onSave = _ref27.onSave;
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "settings-modal-title",
    maxWidth: "max-w-lg"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "settings-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "Settings & Free AI"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Local Server, Direct Cloud (APK), or Offline Brain")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Close settings"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", null, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200 block mb-1.5"
  }, "Theme"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl"
  }, ['light', 'dark'].map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      onClick: function onClick() {
        return setTempTheme(t);
      },
      className: "min-h-[42px] rounded-lg text-xs font-bold capitalize btn-press ".concat(tempTheme === t ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200')
    }, t, " Mode");
  }))), React.createElement("div", null, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200 block mb-1.5"
  }, "Execution Mode"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl"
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
      className: "min-h-[42px] px-2 rounded-lg text-xs font-bold btn-press ".concat(tempMode === m.id ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200')
    }, m.label);
  }))), tempMode === 'tiny_local' && React.createElement("div", {
    className: "p-3.5 rounded-2xl bg-pastelPink-50/70 dark:bg-plum-900/60 border border-pastelPink-200 dark:border-plum-700 space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", null, React.createElement("p", {
    className: "text-xs font-bold text-slate-900 dark:text-white"
  }, "On-Device Tiny GGUF Engine"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Active: ".concat(tinyAiStatus.name) : tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.savedUrl ? 'Cached model available — tap to load' : 'Download a 10M–500M model inside APK'))), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyAi,
    className: "w-full min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-bold flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "download",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Open Tiny AI Model Downloader"))), tempMode === 'backend' && React.createElement("div", {
    className: "space-y-2"
  }, React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-backend-url",
    className: "text-xs font-semibold text-slate-800 dark:text-plum-100 block mb-1"
  }, "FastAPI Server URL"), React.createElement("input", {
    id: "cfg-backend-url",
    type: "url",
    value: tempBackendUrl,
    onChange: function onChange(e) {
      return setTempBackendUrl(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  })), React.createElement("div", null, React.createElement("label", {
    htmlFor: "cfg-auth-token",
    className: "text-xs font-semibold text-slate-800 dark:text-plum-100 block mb-1"
  }, "Server Auth Token (Optional for LAN)"), React.createElement("input", {
    id: "cfg-auth-token",
    type: "password",
    value: tempAuthToken || '',
    onChange: function onChange(e) {
      return setTempAuthToken && setTempAuthToken(e.target.value);
    },
    placeholder: "APP_AUTH_TOKEN if set on server",
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }))), (tempMode === 'direct' || tempMode === 'backend') && React.createElement("div", {
    className: "space-y-3 p-3.5 rounded-2xl bg-pastelPink-50/70 dark:bg-plum-900/60 border border-pastelPink-200 dark:border-plum-700"
  }, React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-pastelPink-700 dark:text-plum-200 block"
  }, "Free API Provider"), React.createElement("div", {
    className: "grid grid-cols-2 gap-1.5"
  }, Object.values(FREE_PROVIDERS).map(function (p) {
    return React.createElement("button", {
      key: p.id,
      type: "button",
      onClick: function onClick() {
        return setTempApiProvider(p.id);
      },
      className: "min-h-[46px] px-3 py-2 rounded-xl border text-left btn-press ".concat(tempApiProvider === p.id ? 'border-pastelPink-500 bg-white dark:bg-plum-700 text-pastelPink-700 dark:text-white shadow-sm' : 'border-pastelPink-200/70 dark:border-plum-800 text-slate-800 dark:text-plum-200')
    }, React.createElement("div", {
      className: "text-xs font-bold"
    }, p.name), React.createElement("div", {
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }, FREE_PROVIDERS.pollinations.models.map(function (m) {
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.label);
  }))), tempApiProvider === 'groq' && React.createElement("div", {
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("label", {
    htmlFor: "cfg-groq-model",
    className: "text-xs font-semibold block"
  }, "Groq Model"), React.createElement("select", {
    id: "cfg-groq-model",
    value: tempGroqModel,
    onChange: function onChange(e) {
      return setTempGroqModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }, FREE_PROVIDERS.groq.models.map(function (m) {
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.label);
  }))), tempApiProvider === 'openrouter' && React.createElement("div", {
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("label", {
    htmlFor: "cfg-or-model",
    className: "text-xs font-semibold block"
  }, "OpenRouter Free Model"), React.createElement("select", {
    id: "cfg-or-model",
    value: tempOpenrouterModel,
    onChange: function onChange(e) {
      return setTempOpenrouterModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }, FREE_PROVIDERS.openrouter.models.map(function (m) {
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.label);
  }))), tempApiProvider === 'opencode_zen' && React.createElement("div", {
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("label", {
    htmlFor: "cfg-oc-model",
    className: "text-xs font-semibold block"
  }, "OpenCode Zen Free Model"), React.createElement("select", {
    id: "cfg-oc-model",
    value: tempOpencodeZenModel,
    onChange: function onChange(e) {
      return setTempOpencodeZenModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }, FREE_PROVIDERS.opencode_zen.models.map(function (m) {
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.label);
  }))), tempApiProvider === 'nvidia' && React.createElement("div", {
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("label", {
    htmlFor: "cfg-nvidia-model",
    className: "text-xs font-semibold block"
  }, "NVIDIA Vision Model"), React.createElement("select", {
    id: "cfg-nvidia-model",
    value: tempNvidiaModel,
    onChange: function onChange(e) {
      return setTempNvidiaModel(e.target.value);
    },
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }, FREE_PROVIDERS.nvidia.models.map(function (m) {
    return React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.label);
  })), React.createElement("p", {
    className: "text-xs text-cyan-700 dark:text-cyan-300 font-medium"
  }, "Auto-selected for video calls & image sharing (Nemotron 3 Nano vision-capable)")), React.createElement("div", {
    className: "flex items-center justify-between pt-1"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-slate-800 dark:text-plum-100"
  }, "Deep Reasoning Mode"), React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": tempThinkingMode,
    onClick: function onClick() {
      return setTempThinkingMode(!tempThinkingMode);
    },
    "aria-label": "Toggle thinking mode",
    className: "w-12 h-7 rounded-full p-1 transition-colors ".concat(tempThinkingMode ? 'bg-pastelPink-500 dark:bg-plum-500' : 'bg-slate-300 dark:bg-plum-800')
  }, React.createElement("div", {
    className: "w-5 h-5 rounded-full bg-white transition-transform ".concat(tempThinkingMode ? 'translate-x-5' : 'translate-x-0')
  }))), React.createElement("div", {
    className: "pt-1"
  }, React.createElement("button", {
    type: "button",
    onClick: onTestConnection,
    className: "w-full min-h-[44px] rounded-xl border border-pastelPink-400 dark:border-plum-500 text-xs font-bold text-pastelPink-700 dark:text-plum-100 hover:bg-white dark:hover:bg-plum-800 btn-press"
  }, "Test Connection"), apiTestStatus && React.createElement("p", {
    role: "status",
    className: "mt-1.5 text-xs font-medium ".concat(apiTestStatus.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300')
  }, apiTestStatus.msg))), React.createElement("div", {
    className: "p-3.5 rounded-2xl bg-pastelPink-50/70 dark:bg-plum-900/60 border border-pastelPink-200 dark:border-plum-700 space-y-2.5"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", null, React.createElement("p", {
    className: "text-xs font-bold text-slate-900 dark:text-white"
  }, "Offline Voice Models (Tiny TTS)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Active offline voice: ".concat(tinyTtsStatus.name) : 'Hindi, Hinglish & English neural voices with device recommender'))), React.createElement("button", {
    type: "button",
    onClick: onOpenTinyTts,
    className: "w-full min-h-[44px] rounded-xl border border-pastelPink-400 dark:border-plum-500 text-xs font-bold text-pastelPink-700 dark:text-plum-100 hover:bg-white dark:hover:bg-plum-800 flex items-center justify-center gap-2 btn-press"
  }, React.createElement(Icon, {
    name: "volume2",
    className: "w-4 h-4"
  }), React.createElement("span", null, "Manage Offline Voice Models (6 Variants)")))), React.createElement("div", {
    className: "flex gap-2 pt-4 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "flex-1 min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-700 text-xs font-bold btn-press"
  }, "Cancel"), React.createElement("button", {
    type: "button",
    onClick: onSave,
    className: "flex-1 min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 text-white text-xs font-bold shadow-sm btn-press"
  }, "Save Settings")));
};
var EditProfileModal = function EditProfileModal(_ref28) {
  var isOpen = _ref28.isOpen,
    onClose = _ref28.onClose,
    tempCompanionAvatar = _ref28.tempCompanionAvatar,
    setTempCompanionAvatar = _ref28.setTempCompanionAvatar,
    tempCompanionName = _ref28.tempCompanionName,
    setTempCompanionName = _ref28.setTempCompanionName,
    tempCompanionBio = _ref28.tempCompanionBio,
    setTempCompanionBio = _ref28.setTempCompanionBio,
    tempUserName = _ref28.tempUserName,
    setTempUserName = _ref28.setTempUserName,
    tempUserBio = _ref28.tempUserBio,
    setTempUserBio = _ref28.setTempUserBio,
    onSave = _ref28.onSave;
  var _useState59 = useState(''),
    _useState60 = _slicedToArray(_useState59, 2),
    avatarError = _useState60[0],
    setAvatarError = _useState60[1];
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "profile-modal-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("h2", {
    id: "profile-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "Edit Profiles"), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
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
    className: "w-20 h-20 rounded-full overflow-hidden border-2 border-pastelPink-400"
  }, React.createElement("img", {
    src: tempCompanionAvatar || 'sofia_avatar.jpg',
    alt: "Companion avatar",
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_avatar.jpg';
    },
    className: "w-full h-full object-cover"
  })), React.createElement("input", {
    type: "file",
    accept: "image/*",
    className: "hidden",
    onChange: function () {
      var _ref29 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee8(e) {
        var _e$target$files;
        var f, compressed;
        return _regeneratorRuntime().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              f = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
              if (f) {
                _context8.next = 3;
                break;
              }
              return _context8.abrupt("return");
            case 3:
              setAvatarError('');
              _context8.prev = 4;
              _context8.next = 7;
              return compressImageFile(f, 256);
            case 7:
              compressed = _context8.sent;
              if (compressed) {
                _context8.next = 10;
                break;
              }
              throw new Error('Image too large — choose a smaller photo.');
            case 10:
              setTempCompanionAvatar(compressed);
              _context8.next = 16;
              break;
            case 13:
              _context8.prev = 13;
              _context8.t0 = _context8["catch"](4);
              setAvatarError((_context8.t0 === null || _context8.t0 === void 0 ? void 0 : _context8.t0.message) || 'Could not load image.');
            case 16:
              _context8.prev = 16;
              e.target.value = '';
              return _context8.finish(16);
            case 19:
            case "end":
              return _context8.stop();
          }
        }, _callee8, null, [[4, 13, 16, 19]]);
      }));
      return function (_x4) {
        return _ref29.apply(this, arguments);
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white resize-none"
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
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
    className: "w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white resize-none"
  }))), React.createElement("div", {
    className: "flex gap-2 pt-4 shrink-0"
  }, React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "flex-1 min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-700 text-xs font-bold btn-press"
  }, "Cancel"), React.createElement("button", {
    type: "button",
    onClick: onSave,
    className: "flex-1 min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 text-white text-xs font-bold btn-press"
  }, "Save Profile")));
};
var CallOverlayModal = function CallOverlayModal(_ref30) {
  var activeCall = _ref30.activeCall,
    companionAvatar = _ref30.companionAvatar,
    companionName = _ref30.companionName,
    callStatus = _ref30.callStatus,
    callPhase = _ref30.callPhase,
    callTime = _ref30.callTime,
    isMuted = _ref30.isMuted,
    speakerOn = _ref30.speakerOn,
    videoOn = _ref30.videoOn,
    micLevel = _ref30.micLevel,
    liveTranscript = _ref30.liveTranscript,
    companionLine = _ref30.companionLine,
    speechAvailable = _ref30.speechAvailable,
    speechStatusMsg = _ref30.speechStatusMsg,
    speechLang = _ref30.speechLang,
    onChangeSpeechLang = _ref30.onChangeSpeechLang,
    onTapOrb = _ref30.onTapOrb,
    callVideoRef = _ref30.callVideoRef,
    onToggleMute = _ref30.onToggleMute,
    onToggleSpeaker = _ref30.onToggleSpeaker,
    onToggleVideo = _ref30.onToggleVideo,
    onSendCallText = _ref30.onSendCallText,
    onEndCall = _ref30.onEndCall;
  var _useState61 = useState(''),
    _useState62 = _slicedToArray(_useState61, 2),
    quickSay = _useState62[0],
    setQuickSay = _useState62[1];
  var callPanelRef = useRef(null);
  useFocusTrap(!!activeCall, callPanelRef, onEndCall);
  if (!activeCall) return null;
  var captureVideoFrame = useCallback(function () {
    if (!callVideoRef || !callVideoRef.current) return null;
    var video = callVideoRef.current;
    if (video.readyState < 2 || !video.videoWidth) return null;
    try {
      var _video$style$transfor;
      var canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) return null;
      if ((_video$style$transfor = video.style.transform) !== null && _video$style$transfor !== void 0 && _video$style$transfor.includes('scaleX(-1)')) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
    } catch (e) {
      return null;
    }
  }, [callVideoRef]);
  var formatted = "".concat(String(Math.floor(callTime / 60)).padStart(2, '0'), ":").concat(String(callTime % 60).padStart(2, '0'));
  var phaseLabel = callStatus !== 'Connected' ? callStatus : callPhase === 'speaking' ? "".concat(companionName, " speaking \xB7 tap orb to interrupt") : callPhase === 'thinking' ? "".concat(companionName, " thinking...") : callPhase === 'muted' ? 'Microphone muted' : callPhase === 'permission_needed' ? 'Mic permission needed · tap orb' : callPhase === 'unavailable' ? 'Voice mic unavailable · type below' : callPhase === 'paused' ? 'Listening paused · tap orb to speak' : 'Listening... speak naturally';
  var orbRingClass = callStatus !== 'Connected' ? 'border-white/30' : callPhase === 'speaking' ? 'border-pastelPink-400 scale-105 shadow-[0_0_28px_rgba(244,63,94,0.45)]' : callPhase === 'listening' ? 'border-emerald-400 shadow-[0_0_28px_rgba(52,211,153,0.4)]' : callPhase === 'permission_needed' || callPhase === 'unavailable' || callPhase === 'paused' ? 'border-amber-400 border-dashed' : 'border-white/30';
  var handleQuickSend = function handleQuickSend() {
    var clean = quickSay.trim();
    if (!clean) return;
    setQuickSay('');
    var isVideoCall = activeCall === 'Video';
    var imageBase64 = isVideoCall ? captureVideoFrame() : null;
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
    className: "fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#160B29] via-[#0B0616] to-black text-white p-5 sm:p-6 animate-fade-in",
    style: {
      paddingTop: 'calc(1.5rem + env(safe-area-inset-top, 0px))',
      paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))'
    }
  }, React.createElement("div", {
    className: "w-full max-w-md flex items-start justify-between gap-2"
  }, React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 text-left"
  }, React.createElement("span", {
    className: "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-pastelPink-200 font-semibold"
  }, React.createElement("span", {
    className: "w-2 h-2 rounded-full ".concat(callStatus === 'Connected' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse')
  }), React.createElement("span", null, activeCall, " Call \xB7 ", callStatus === 'Connected' ? formatted : 'Ringing')), React.createElement("div", {
    className: "inline-flex rounded-full bg-white/10 p-0.5",
    role: "group",
    "aria-label": "Speech language"
  }, SPEECH_LANG_OPTIONS.map(function (opt) {
    return React.createElement("button", {
      key: opt.id,
      type: "button",
      onClick: function onClick() {
        return onChangeSpeechLang(opt.id);
      },
      className: "px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ".concat(speechLang === opt.id ? 'bg-pastelPink-500 text-white' : 'text-white/70 hover:text-white')
    }, opt.label);
  }))), videoOn && React.createElement("div", {
    className: "w-24 h-32 rounded-2xl overflow-hidden border-2 border-white/25 bg-black shadow-lg shrink-0"
  }, React.createElement("video", {
    ref: callVideoRef,
    playsInline: true,
    muted: true,
    autoPlay: true,
    className: "w-full h-full object-cover scale-x-[-1]"
  }))), React.createElement("div", {
    className: "flex flex-col items-center max-w-md w-full text-center space-y-4 my-auto"
  }, React.createElement("button", {
    type: "button",
    onClick: onTapOrb,
    disabled: callStatus !== 'Connected' || callPhase === 'thinking',
    "aria-label": callPhase === 'speaking' ? "Interrupt ".concat(companionName, " and speak") : 'Tap to speak or resume microphone',
    className: "relative rounded-full focus-visible:ring-2 focus-visible:ring-emerald-400 btn-press"
  }, React.createElement("div", {
    className: "w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 transition-all ".concat(orbRingClass)
  }, React.createElement("img", {
    src: companionAvatar || 'sofia_avatar.jpg',
    alt: companionName,
    onError: function onError(e) {
      e.currentTarget.src = 'sofia_avatar.jpg';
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
      className: "w-1.5 rounded-full transition-all duration-150 ".concat(callPhase === 'speaking' ? 'bg-pastelPink-400 waveform-bar-active' : callPhase === 'listening' ? 'bg-emerald-400' : 'bg-white/25'),
      style: {
        height: "".concat(boost, "%"),
        animationDelay: "".concat(idx * 0.08, "s")
      }
    });
  })), React.createElement("div", {
    className: "w-full space-y-2 min-h-[76px]"
  }, companionLine && React.createElement("div", {
    className: "rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white/95 leading-snug"
  }, companionLine), liveTranscript && React.createElement("p", {
    className: "text-xs text-emerald-300/95 px-2 leading-snug"
  }, "You: \"", liveTranscript, "\""), speechStatusMsg && React.createElement("p", {
    className: "text-[11px] text-amber-200/90 bg-amber-500/15 border border-amber-400/25 rounded-xl px-3 py-1.5"
  }, speechStatusMsg)), callStatus === 'Connected' && React.createElement("div", {
    className: "w-full space-y-2 pt-1"
  }, !speechAvailable && React.createElement("p", {
    className: "text-[11px] text-white/60"
  }, "Quick lines & text still trigger voice replies:"), React.createElement("div", {
    className: "flex flex-wrap justify-center gap-1.5"
  }, ['Hey babe', 'Miss me?', 'Kya chal raha hai?', 'Love you'].map(function (chip) {
    return React.createElement("button", {
      key: chip,
      type: "button",
      onClick: function onClick() {
        var isVideoCall = activeCall === 'Video';
        var imageBase64 = isVideoCall ? captureVideoFrame() : null;
        onSendCallText(chip, {
          isVideoCall: isVideoCall,
          imageBase64: imageBase64
        });
      },
      className: "px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white/90 btn-press"
    }, chip);
  })), React.createElement("div", {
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
    className: "flex-1 text-base sm:text-xs px-3.5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-pastelPink-400"
  }), React.createElement("button", {
    type: "button",
    disabled: !quickSay.trim(),
    onClick: handleQuickSend,
    "aria-label": "Send spoken line",
    className: "touch-target rounded-full bg-pastelPink-500 hover:bg-pastelPink-600 text-white flex items-center justify-center disabled:opacity-40 btn-press"
  }, React.createElement(Icon, {
    name: "send",
    className: "w-4 h-4"
  }))))), React.createElement("div", {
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
    className: "w-12 h-12 rounded-full border flex items-center justify-center btn-press ".concat(videoOn ? 'bg-pastelPink-500 border-pastelPink-400 text-white' : 'bg-white/15 border-white/25 text-white')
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
  }))));
};
var LightboxModal = function LightboxModal(_ref31) {
  var imageUrl = _ref31.imageUrl,
    onClose = _ref31.onClose;
  return React.createElement(ModalDialog, {
    isOpen: !!imageUrl,
    onClose: onClose,
    titleId: "lightbox-title",
    maxWidth: "max-w-md"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h2", {
    id: "lightbox-title",
    className: "text-sm font-bold text-slate-900 dark:text-white"
  }, "Shared Photo"), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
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
var TinyAiModal = function TinyAiModal(_ref32) {
  var isOpen = _ref32.isOpen,
    onClose = _ref32.onClose,
    tinyAiStatus = _ref32.tinyAiStatus,
    cachedModels = _ref32.cachedModels,
    downloadProgress = _ref32.downloadProgress,
    downloadingId = _ref32.downloadingId,
    tinyError = _ref32.tinyError,
    onDownloadModel = _ref32.onDownloadModel,
    onCancelDownload = _ref32.onCancelDownload,
    onDeleteModel = _ref32.onDeleteModel,
    onLoadLocalFile = _ref32.onLoadLocalFile;
  var _useState63 = useState(''),
    _useState64 = _slicedToArray(_useState63, 2),
    customUrl = _useState64[0],
    setCustomUrl = _useState64[1];
  var catalog = window.LocalTinyAI && window.LocalTinyAI.CATALOG || [];
  var cachedSet = new Set((cachedModels || []).map(function (c) {
    return c.url;
  }));
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "tiny-ai-modal-title",
    maxWidth: "max-w-lg"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "tiny-ai-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "Local Tiny AI (10M\u2013500M)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Download tiny GGUF models directly in APK & run 100% offline")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Close Local Tiny AI manager"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", {
    className: "rounded-2xl p-3.5 bg-pastelPink-50/70 dark:bg-plum-900/60 border border-pastelPink-200 dark:border-plum-700 flex items-center justify-between gap-3"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-pastelPink-700 dark:text-plum-200"
  }, "Engine Status"), React.createElement("div", {
    className: "text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5"
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? "Loaded & Active: ".concat(tinyAiStatus.name) : 'No tiny model loaded in RAM yet')), React.createElement("span", {
    className: "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ".concat(tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-cream-200 dark:bg-plum-800 text-slate-700 dark:text-plum-200')
  }, tinyAiStatus !== null && tinyAiStatus !== void 0 && tinyAiStatus.loaded ? 'Ready Offline' : 'Idle')), downloadProgress && React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: "rounded-2xl p-3.5 surface-card space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white"
  }, React.createElement("span", null, downloadProgress.stage === 'loading' ? 'Initializing WebAssembly weights...' : "Downloading model (".concat(downloadProgress.percent, "%)")), downloadProgress.total > 0 && React.createElement("span", {
    className: "font-mono text-[11px]"
  }, (downloadProgress.loaded / 1048576).toFixed(1), " / ", (downloadProgress.total / 1048576).toFixed(1), " MB")), React.createElement("div", {
    className: "w-full h-2.5 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-pastelPink-500 dark:bg-plum-400 transition-all duration-150",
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
  }, "Verified Tiny Models (10M\u2013500M Parameters)"), catalog.map(function (m) {
    var isCached = cachedSet.has(m.url);
    var isLoaded = (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.loaded) && (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.url) === m.url;
    var isBusy = downloadingId === m.id;
    return React.createElement("div", {
      key: m.id,
      className: "p-3.5 rounded-2xl border transition-colors ".concat(isLoaded ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20' : 'border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-900/50')
    }, React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, React.createElement("div", {
      className: "min-w-0"
    }, React.createElement("div", {
      className: "flex items-center gap-1.5 flex-wrap"
    }, React.createElement("span", {
      className: "text-sm font-bold text-slate-900 dark:text-white"
    }, m.name), React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-pastelPink-100 dark:bg-plum-800 text-pastelPink-700 dark:text-plum-200 font-semibold"
    }, m.params, " \xB7 ", m.quant), isCached && React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold"
    }, "Cached")), React.createElement("p", {
      className: "text-xs mt-1",
      style: {
        color: 'var(--color-text-secondary)'
      }
    }, m.desc, " (", m.sizeMB, " MB)"))), React.createElement("div", {
      className: "flex items-center gap-2 mt-3"
    }, React.createElement("button", {
      type: "button",
      disabled: !!downloadingId || isLoaded,
      onClick: function onClick() {
        return onDownloadModel(m);
      },
      className: "flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ".concat(isLoaded ? 'bg-emerald-600 text-white cursor-default' : downloadingId ? 'bg-cream-200 dark:bg-plum-800 text-slate-500 cursor-not-allowed' : 'bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white')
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
    className: "flex-1 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
  }), React.createElement("button", {
    type: "button",
    disabled: !customUrl.trim() || !!downloadingId,
    onClick: function onClick() {
      return onDownloadModel(customUrl.trim());
    },
    className: "touch-target px-3.5 rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-bold btn-press disabled:opacity-50"
  }, "Get")), React.createElement("label", {
    className: "w-full min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-bold text-pastelPink-700 dark:text-plum-100 flex items-center justify-center gap-2 btn-press ".concat(downloadingId ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-pastelPink-50 dark:hover:bg-plum-800')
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
var TinyTtsModal = function TinyTtsModal(_ref33) {
  var isOpen = _ref33.isOpen,
    onClose = _ref33.onClose,
    tinyTtsStatus = _ref33.tinyTtsStatus,
    cachedVoices = _ref33.cachedVoices,
    downloadProgress = _ref33.downloadProgress,
    downloadingId = _ref33.downloadingId,
    ttsError = _ref33.ttsError,
    currentGenderMode = _ref33.currentGenderMode,
    speechLang = _ref33.speechLang,
    onDownloadVoice = _ref33.onDownloadVoice,
    onCancelDownload = _ref33.onCancelDownload,
    onDeleteVoice = _ref33.onDeleteVoice,
    onTestVoice = _ref33.onTestVoice;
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
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-4 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "tiny-tts-modal-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "Offline Tiny Voice (TTS)"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "Hindi, Hinglish & English neural speech \xB7 runs 100% offline once cached")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target flex items-center justify-center rounded-full hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press",
    "aria-label": "Close Offline Voice Manager"
  }, React.createElement(Icon, {
    name: "x",
    className: "w-5 h-5"
  }))), React.createElement("div", {
    className: "space-y-4 overflow-y-auto pr-1 flex-1"
  }, React.createElement("div", {
    className: "rounded-2xl p-3.5 bg-pastelPink-50/70 dark:bg-plum-900/60 border border-pastelPink-200 dark:border-plum-700 space-y-2"
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-pastelPink-700 dark:text-plum-200"
  }, "Voice Engine \xB7 ", rec.device.ramGB, " GB RAM \xB7 ", rec.device.cores, " Cores ", rec.device.wasmSimd ? '· SIMD' : ''), React.createElement("div", {
    className: "text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5"
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? "Active Offline: ".concat(tinyTtsStatus.name) : 'Using Android / Browser System Voice (no model loaded)')), React.createElement("span", {
    className: "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ".concat(tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-cream-200 dark:bg-plum-800 text-slate-700 dark:text-plum-200')
  }, tinyTtsStatus !== null && tinyTtsStatus !== void 0 && tinyTtsStatus.loaded ? 'Offline Ready' : rec.device.tier.toUpperCase())), (tinyTtsStatus === null || tinyTtsStatus === void 0 ? void 0 : tinyTtsStatus.loaded) && React.createElement("button", {
    type: "button",
    onClick: onTestVoice,
    className: "w-full min-h-[38px] rounded-xl bg-white dark:bg-plum-800 border border-pastelPink-300 dark:border-plum-600 text-xs font-bold text-pastelPink-700 dark:text-white flex items-center justify-center gap-1.5 btn-press"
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
    className: "w-full h-2.5 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden"
  }, React.createElement("div", {
    className: "h-full bg-pastelPink-500 dark:bg-plum-400 transition-all duration-150",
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
      className: "p-3.5 rounded-2xl border transition-colors ".concat(isLoaded ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20' : v.recommended ? 'border-pastelPink-400 dark:border-plum-400 bg-white dark:bg-plum-900/70' : 'border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-900/50')
    }, React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, React.createElement("div", {
      className: "min-w-0"
    }, React.createElement("div", {
      className: "flex items-center gap-1.5 flex-wrap"
    }, React.createElement("span", {
      className: "text-sm font-bold text-slate-900 dark:text-white"
    }, v.name), v.recommended && React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-pastelPink-500 text-white font-bold"
    }, "Recommended"), React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-pastelPink-100 dark:bg-plum-800 text-pastelPink-700 dark:text-plum-200 font-semibold"
    }, v.langLabel), isCached && React.createElement("span", {
      className: "text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold"
    }, "Cached Offline")), React.createElement("p", {
      className: "text-xs mt-1",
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
      className: "flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ".concat(isLoaded ? 'bg-emerald-600 text-white cursor-default' : downloadingId ? 'bg-cream-200 dark:bg-plum-800 text-slate-500 cursor-not-allowed' : 'bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white')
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
var MascotGalleryModal = function MascotGalleryModal(_ref34) {
  var isOpen = _ref34.isOpen,
    onClose = _ref34.onClose,
    selectedId = _ref34.selectedId,
    onSelectCharacter = _ref34.onSelectCharacter,
    _ref34$customImages = _ref34.customImages,
    customImages = _ref34$customImages === void 0 ? {} : _ref34$customImages,
    onUploadImage = _ref34.onUploadImage,
    onClearImage = _ref34.onClearImage,
    _ref34$customModelNam = _ref34.customModelName,
    customModelName = _ref34$customModelNam === void 0 ? '' : _ref34$customModelNam,
    onImportModel = _ref34.onImportModel,
    onClearModel = _ref34.onClearModel;
  var _useState65 = useState('All'),
    _useState66 = _slicedToArray(_useState65, 2),
    seriesFilter = _useState66[0],
    setSeriesFilter = _useState66[1];
  var _useState67 = useState(''),
    _useState68 = _slicedToArray(_useState67, 2),
    uploadError = _useState68[0],
    setUploadError = _useState68[1];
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
    onImportModel === null || onImportModel === void 0 ? void 0 : onImportModel(file);
    onClose();
  };
  var handlePickFile = function () {
    var _ref35 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee9(e) {
      var file, targetId, compressed;
      return _regeneratorRuntime().wrap(function _callee9$(_context9) {
        while (1) switch (_context9.prev = _context9.next) {
          case 0:
            file = e.target.files && e.target.files[0];
            e.target.value = '';
            targetId = uploadTargetIdRef.current;
            if (!(!file || !targetId)) {
              _context9.next = 5;
              break;
            }
            return _context9.abrupt("return");
          case 5:
            setUploadError('');
            _context9.prev = 6;
            _context9.next = 9;
            return compressImageFile(file, 512);
          case 9:
            compressed = _context9.sent;
            onUploadImage === null || onUploadImage === void 0 ? void 0 : onUploadImage(targetId, compressed);
            onSelectCharacter === null || onSelectCharacter === void 0 ? void 0 : onSelectCharacter(targetId);
            _context9.next = 17;
            break;
          case 14:
            _context9.prev = 14;
            _context9.t0 = _context9["catch"](6);
            setUploadError((_context9.t0 === null || _context9.t0 === void 0 ? void 0 : _context9.t0.message) || 'Could not process selected image.');
          case 17:
          case "end":
            return _context9.stop();
        }
      }, _callee9, null, [[6, 14]]);
    }));
    return function handlePickFile(_x5) {
      return _ref35.apply(this, arguments);
    };
  }();
  return React.createElement(ModalDialog, {
    isOpen: isOpen,
    onClose: onClose,
    titleId: "mascot-gallery-title",
    maxWidth: "max-w-2xl"
  }, React.createElement("div", {
    className: "flex items-center justify-between border-b border-pastelPink-200/40 dark:border-plum-800 pb-3 mb-3 shrink-0"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "mascot-gallery-title",
    className: "font-heading font-bold text-lg text-slate-900 dark:text-white"
  }, "3D Chibi Character Gallery (", ANIME_MASCOT_CHARACTERS.length, ")"), React.createElement("p", {
    className: "text-xs",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, "Active 3D & Nendoroid companions \u2014 auto-saves character, pose, position & imported models.")), React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "touch-target rounded-xl flex items-center justify-center hover:bg-pastelPink-50 dark:hover:bg-plum-800",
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
  }, customModelName ? "Auto-saved 3D Model: ".concat(customModelName) : 'Import Custom 3D Rigged Model (.glb / .vrm)'), React.createElement("div", {
    className: "text-[10px]",
    style: {
      color: 'var(--color-text-secondary)'
    }
  }, customModelName ? 'Stored on device · Reloads automatically on reopen' : 'Auto-saved on device · VRoid J_Bip_* & Mixamo bones + hair/skirt sway')), React.createElement("div", {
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
      return onClearModel === null || onClearModel === void 0 ? void 0 : onClearModel();
    },
    className: "px-2 py-1.5 rounded-xl border border-slate-300 dark:border-plum-700 text-[11px] font-bold text-slate-700 dark:text-plum-200"
  }, "Clear"))), uploadError && React.createElement("p", {
    role: "alert",
    className: "mb-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 px-3 py-2 rounded-xl border border-red-200 dark:border-red-800 shrink-0"
  }, uploadError), React.createElement("div", {
    className: "flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 shrink-0"
  }, MASCOT_SERIES_GROUPS.map(function (grp) {
    return React.createElement("button", {
      key: grp,
      type: "button",
      onClick: function onClick() {
        return setSeriesFilter(grp);
      },
      className: "px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ".concat(seriesFilter === grp ? 'bg-pastelPink-500 dark:bg-plum-500 text-white' : 'bg-pastelPink-50 dark:bg-plum-900 text-slate-700 dark:text-plum-200 hover:bg-pastelPink-100 dark:hover:bg-plum-800')
    }, grp);
  })), React.createElement("div", {
    className: "overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5"
  }, visibleChars.map(function (char) {
    var isSelected = char.id === selectedId;
    var customSrc = customImages[char.id] || '';
    var previewSrc = customSrc || char.thumbUrl || char.fallbackPortrait || '';
    return React.createElement("div", {
      key: char.id,
      className: "p-3 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 ".concat(isSelected ? 'border-pastelPink-500 dark:border-plum-400 bg-pastelPink-50/70 dark:bg-plum-900/80 ring-2 ring-pastelPink-400/40' : 'border-pastelPink-200/70 dark:border-plum-800 bg-white/80 dark:bg-plum-950/60')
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
      className: "text-xs font-bold text-slate-900 dark:text-white truncate"
    }, char.name), React.createElement("div", {
      className: "text-[10px] font-semibold text-pastelPink-600 dark:text-plum-300 truncate"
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
      className: "flex-1 py-1 rounded-lg bg-pastelPink-100 hover:bg-pastelPink-200 dark:bg-plum-800 dark:hover:bg-plum-700 text-[10px] font-bold text-pastelPink-800 dark:text-plum-100"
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
var App = function App() {
  var _useState69 = useState(function () {
      return localStorage.getItem('theme') || 'light';
    }),
    _useState70 = _slicedToArray(_useState69, 2),
    theme = _useState70[0],
    setTheme = _useState70[1];
  var _useState71 = useState(function () {
      return localStorage.getItem('mode') || detectDefaultEngineMode();
    }),
    _useState72 = _slicedToArray(_useState71, 2),
    mode = _useState72[0],
    setMode = _useState72[1];
  var _useState73 = useState(function () {
      return localStorage.getItem('currentMod') || 'friendly';
    }),
    _useState74 = _slicedToArray(_useState73, 2),
    currentMod = _useState74[0],
    setCurrentMod = _useState74[1];
  var _useState75 = useState(function () {
      return localStorage.getItem('genderMode') || 'girlfriend';
    }),
    _useState76 = _slicedToArray(_useState75, 2),
    currentGenderMode = _useState76[0],
    setCurrentGenderMode = _useState76[1];
  var _useState77 = useState(function () {
      try {
        var saved = localStorage.getItem('localChatHistory');
        if (saved) {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {}
      return [];
    }),
    _useState78 = _slicedToArray(_useState77, 2),
    messages = _useState78[0],
    setMessages = _useState78[1];
  var _useState79 = useState(''),
    _useState80 = _slicedToArray(_useState79, 2),
    inputValue = _useState80[0],
    setInputValue = _useState80[1];
  var _useState81 = useState(false),
    _useState82 = _slicedToArray(_useState81, 2),
    isTyping = _useState82[0],
    setIsTyping = _useState82[1];
  var _useState83 = useState(false),
    _useState84 = _slicedToArray(_useState83, 2),
    sidebarOpen = _useState84[0],
    setSidebarOpen = _useState84[1];
  var _useState85 = useState('Ready'),
    _useState86 = _slicedToArray(_useState85, 2),
    lastActiveModeLabel = _useState86[0],
    setLastActiveModeLabel = _useState86[1];
  var _useState87 = useState(false),
    _useState88 = _slicedToArray(_useState87, 2),
    showScrollBottom = _useState88[0],
    setShowScrollBottom = _useState88[1];
  var _useState89 = useState(''),
    _useState90 = _slicedToArray(_useState89, 2),
    toastMsg = _useState90[0],
    setToastMsg = _useState90[1];
  var initialMascotPrefs = useMemo(function () {
    return MascotAutoSave.loadState();
  }, []);
  var _useState91 = useState(function () {
      return typeof initialMascotPrefs.enabled === 'boolean' ? initialMascotPrefs.enabled : localStorage.getItem('mascotEnabled') !== 'false';
    }),
    _useState92 = _slicedToArray(_useState91, 2),
    mascotEnabled = _useState92[0],
    setMascotEnabled = _useState92[1];
  var _useState93 = useState(function () {
      var saved = initialMascotPrefs.characterId || localStorage.getItem('mascotCharacterId') || 'sofia';
      return ANIME_MASCOT_CHARACTERS.some(function (c) {
        return c.id === saved;
      }) ? saved : 'sofia';
    }),
    _useState94 = _slicedToArray(_useState93, 2),
    mascotCharacterId = _useState94[0],
    setMascotCharacterId = _useState94[1];
  var _useState95 = useState(function () {
      var saved = Number(initialMascotPrefs.size || localStorage.getItem('mascotSize'));
      return [72, 96, 120].includes(saved) ? saved : 96;
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    mascotSize = _useState96[0],
    setMascotSize = _useState96[1];
  var _useState97 = useState(function () {
      return Number(initialMascotPrefs.boredomMs || localStorage.getItem('mascotBoredomMs')) || 25000;
    }),
    _useState98 = _slicedToArray(_useState97, 2),
    mascotBoredomMs = _useState98[0],
    setMascotBoredomMs = _useState98[1];
  var mascotSavedPosRef = useRef(initialMascotPrefs.position && _typeof(initialMascotPrefs.position) === 'object' ? initialMascotPrefs.position : null);
  var mascotInitialActionRef = useRef(typeof initialMascotPrefs.action === 'string' && MASCOT_ACTIONS.some(function (a) {
    return a.id === initialMascotPrefs.action;
  }) ? initialMascotPrefs.action : 'smile');
  var _useState99 = useState(function () {
      return Number(initialMascotPrefs.savedAt) || 0;
    }),
    _useState100 = _slicedToArray(_useState99, 2),
    mascotAutoSavedAt = _useState100[0],
    setMascotAutoSavedAt = _useState100[1];
  var _useState101 = useState(function () {
      try {
        var raw = localStorage.getItem('customMascotImages');
        var parsed = raw ? JSON.parse(raw) : {};
        return parsed && _typeof(parsed) === 'object' ? parsed : {};
      } catch (e) {
        return {};
      }
    }),
    _useState102 = _slicedToArray(_useState101, 2),
    customMascotImages = _useState102[0],
    setCustomMascotImages = _useState102[1];
  var _useState103 = useState(false),
    _useState104 = _slicedToArray(_useState103, 2),
    showMascotGallery = _useState104[0],
    setShowMascotGallery = _useState104[1];
  var _useState105 = useState(null),
    _useState106 = _slicedToArray(_useState105, 2),
    mascotEvent = _useState106[0],
    setMascotEvent = _useState106[1];
  var _useState107 = useState(''),
    _useState108 = _slicedToArray(_useState107, 2),
    customModelUrl = _useState108[0],
    setCustomModelUrl = _useState108[1];
  var _useState109 = useState(''),
    _useState110 = _slicedToArray(_useState109, 2),
    customModelName = _useState110[0],
    setCustomModelName = _useState110[1];
  useEffect(function () {
    var cancelled = false;
    MascotAutoSave.loadCustomModel().then(function (rec) {
      if (cancelled || !rec || !rec.blob) return;
      var url = URL.createObjectURL(rec.blob);
      setCustomModelUrl(function (prev) {
        if (prev && prev !== url) try {
          URL.revokeObjectURL(prev);
        } catch (e) {}
        return url;
      });
      setCustomModelName(rec.name || 'Custom 3D Model');
      if (rec.savedAt) setMascotAutoSavedAt(function (t) {
        return Math.max(t, Number(rec.savedAt) || 0);
      });
    });
    return function () {
      cancelled = true;
    };
  }, []);
  var handleImportMascotModel = useCallback(function (file) {
    var modelName = file.name || 'Custom 3D Model';
    setCustomModelUrl(function (prev) {
      if (prev) try {
        URL.revokeObjectURL(prev);
      } catch (e) {}
      return URL.createObjectURL(file);
    });
    setCustomModelName(modelName);
    setMascotEnabled(true);
    MascotAutoSave.saveCustomModel(file).then(function (ok) {
      var ts = MascotAutoSave.saveState({
        customModelName: ok ? modelName : ''
      });
      if (ts) setMascotAutoSavedAt(ts);
    });
  }, []);
  var handleClearMascotModel = useCallback(function () {
    setCustomModelUrl(function (prev) {
      if (prev) try {
        URL.revokeObjectURL(prev);
      } catch (e) {}
      return '';
    });
    setCustomModelName('');
    MascotAutoSave.clearCustomModel();
    var ts = MascotAutoSave.saveState({
      customModelName: ''
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, []);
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
      if (customModelUrl) try {
        URL.revokeObjectURL(customModelUrl);
      } catch (e) {}
    };
  }, [customModelUrl]);
  var onToggleMascot = useCallback(function () {
    setMascotEnabled(function (v) {
      return !v;
    });
  }, []);
  var onChangeMascotCharacter = useCallback(function (id) {
    var safeId = ANIME_MASCOT_CHARACTERS.some(function (c) {
      return c.id === id;
    }) ? id : 'sofia';
    handleClearMascotModel();
    setMascotCharacterId(safeId);
    setMascotEnabled(true);
  }, [handleClearMascotModel]);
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
  var _useState111 = useState(false),
    _useState112 = _slicedToArray(_useState111, 2),
    showSettingsModal = _useState112[0],
    setShowSettingsModal = _useState112[1];
  var _useState113 = useState(false),
    _useState114 = _slicedToArray(_useState113, 2),
    showEditProfile = _useState114[0],
    setShowEditProfile = _useState114[1];
  var _useState115 = useState(false),
    _useState116 = _slicedToArray(_useState115, 2),
    showGiftModal = _useState116[0],
    setShowGiftModal = _useState116[1];
  var _useState117 = useState(false),
    _useState118 = _slicedToArray(_useState117, 2),
    showFerModal = _useState118[0],
    setShowFerModal = _useState118[1];
  var _useState119 = useState(false),
    _useState120 = _slicedToArray(_useState119, 2),
    showTinyAiModal = _useState120[0],
    setShowTinyAiModal = _useState120[1];
  var _useState121 = useState(false),
    _useState122 = _slicedToArray(_useState121, 2),
    showTinyTtsModal = _useState122[0],
    setShowTinyTtsModal = _useState122[1];
  var _useState123 = useState(null),
    _useState124 = _slicedToArray(_useState123, 2),
    activeLightboxImage = _useState124[0],
    setActiveLightboxImage = _useState124[1];
  var _useState125 = useState(false),
    _useState126 = _slicedToArray(_useState125, 2),
    showEmojiPicker = _useState126[0],
    setShowEmojiPicker = _useState126[1];
  var _useState127 = useState(function () {
      return window.LocalTinyAI ? window.LocalTinyAI.getStatus() : {
        loaded: false,
        url: '',
        name: '',
        savedUrl: ''
      };
    }),
    _useState128 = _slicedToArray(_useState127, 2),
    tinyAiStatus = _useState128[0],
    setTinyAiStatus = _useState128[1];
  var _useState129 = useState([]),
    _useState130 = _slicedToArray(_useState129, 2),
    cachedTinyModels = _useState130[0],
    setCachedTinyModels = _useState130[1];
  var _useState131 = useState(null),
    _useState132 = _slicedToArray(_useState131, 2),
    tinyDownloadProgress = _useState132[0],
    setTinyDownloadProgress = _useState132[1];
  var _useState133 = useState(''),
    _useState134 = _slicedToArray(_useState133, 2),
    tinyDownloadingId = _useState134[0],
    setTinyDownloadingId = _useState134[1];
  var _useState135 = useState(''),
    _useState136 = _slicedToArray(_useState135, 2),
    tinyError = _useState136[0],
    setTinyError = _useState136[1];
  var _useState137 = useState(function () {
      return window.LocalTinyTTS ? window.LocalTinyTTS.getStatus() : {
        loaded: false,
        voiceId: '',
        name: '',
        savedId: ''
      };
    }),
    _useState138 = _slicedToArray(_useState137, 2),
    tinyTtsStatus = _useState138[0],
    setTinyTtsStatus = _useState138[1];
  var _useState139 = useState([]),
    _useState140 = _slicedToArray(_useState139, 2),
    cachedTtsVoices = _useState140[0],
    setCachedTtsVoices = _useState140[1];
  var _useState141 = useState(null),
    _useState142 = _slicedToArray(_useState141, 2),
    ttsDownloadProgress = _useState142[0],
    setTtsDownloadProgress = _useState142[1];
  var _useState143 = useState(''),
    _useState144 = _slicedToArray(_useState143, 2),
    ttsDownloadingId = _useState144[0],
    setTtsDownloadingId = _useState144[1];
  var _useState145 = useState(''),
    _useState146 = _slicedToArray(_useState145, 2),
    ttsError = _useState146[0],
    setTtsError = _useState146[1];
  var _useState147 = useState(function () {
      return typeof IdleBrainEngine !== 'undefined' ? IdleBrainEngine.getStatus() : null;
    }),
    _useState148 = _slicedToArray(_useState147, 2),
    brainStatus = _useState148[0],
    setBrainStatus = _useState148[1];
  var _useState149 = useState(function () {
      return localStorage.getItem('backendUrl') || window.location.origin;
    }),
    _useState150 = _slicedToArray(_useState149, 2),
    backendUrl = _useState150[0],
    setBackendUrl = _useState150[1];
  var _useState151 = useState(function () {
      return localStorage.getItem('appAuthToken') || '';
    }),
    _useState152 = _slicedToArray(_useState151, 2),
    authToken = _useState152[0],
    setAuthToken = _useState152[1];
  var _useState153 = useState(function () {
      return localStorage.getItem('apiProvider') || 'pollinations';
    }),
    _useState154 = _slicedToArray(_useState153, 2),
    apiProvider = _useState154[0],
    setApiProvider = _useState154[1];
  var _useState155 = useState(function () {
      return localStorage.getItem('thinkingMode') === 'true';
    }),
    _useState156 = _slicedToArray(_useState155, 2),
    thinkingMode = _useState156[0],
    setThinkingMode = _useState156[1];
  var _useState157 = useState(function () {
      return localStorage.getItem('pollinationsModel') || 'openai-fast';
    }),
    _useState158 = _slicedToArray(_useState157, 2),
    pollinationsModel = _useState158[0],
    setPollinationsModel = _useState158[1];
  var _useState159 = useState(function () {
      return localStorage.getItem('groqKey') || '';
    }),
    _useState160 = _slicedToArray(_useState159, 2),
    groqKey = _useState160[0],
    setGroqKey = _useState160[1];
  var _useState161 = useState(function () {
      return localStorage.getItem('groqModel') || 'qwen/qwen3.8-27b';
    }),
    _useState162 = _slicedToArray(_useState161, 2),
    groqModel = _useState162[0],
    setGroqModel = _useState162[1];
  var _useState163 = useState(function () {
      return localStorage.getItem('openrouterKey') || '';
    }),
    _useState164 = _slicedToArray(_useState163, 2),
    openrouterKey = _useState164[0],
    setOpenrouterKey = _useState164[1];
  var _useState165 = useState(function () {
      return localStorage.getItem('openrouterModel') || 'google/gemma-4-31b-it:free';
    }),
    _useState166 = _slicedToArray(_useState165, 2),
    openrouterModel = _useState166[0],
    setOpenrouterModel = _useState166[1];
  var _useState167 = useState(function () {
      return localStorage.getItem('opencodeZenKey') || '';
    }),
    _useState168 = _slicedToArray(_useState167, 2),
    opencodeZenKey = _useState168[0],
    setOpencodeZenKey = _useState168[1];
  var _useState169 = useState(function () {
      return localStorage.getItem('opencodeZenModel') || 'deepseek-v4.1-flash-free';
    }),
    _useState170 = _slicedToArray(_useState169, 2),
    opencodeZenModel = _useState170[0],
    setOpencodeZenModel = _useState170[1];
  var _useState171 = useState(function () {
      return localStorage.getItem('nvidiaKey') || '';
    }),
    _useState172 = _slicedToArray(_useState171, 2),
    nvidiaKey = _useState172[0],
    setNvidiaKey = _useState172[1];
  var _useState173 = useState(function () {
      return localStorage.getItem('nvidiaModel') || 'nvidia/nemotron-3-nano';
    }),
    _useState174 = _slicedToArray(_useState173, 2),
    nvidiaModel = _useState174[0],
    setNvidiaModel = _useState174[1];
  var _useState175 = useState(null),
    _useState176 = _slicedToArray(_useState175, 2),
    backendProvidersInfo = _useState176[0],
    setBackendProvidersInfo = _useState176[1];
  var _useState177 = useState(null),
    _useState178 = _slicedToArray(_useState177, 2),
    apiTestStatus = _useState178[0],
    setApiTestStatus = _useState178[1];
  var _useState179 = useState(backendUrl),
    _useState180 = _slicedToArray(_useState179, 2),
    tempBackendUrl = _useState180[0],
    setTempBackendUrl = _useState180[1];
  var _useState181 = useState(authToken),
    _useState182 = _slicedToArray(_useState181, 2),
    tempAuthToken = _useState182[0],
    setTempAuthToken = _useState182[1];
  var _useState183 = useState(apiProvider),
    _useState184 = _slicedToArray(_useState183, 2),
    tempApiProvider = _useState184[0],
    setTempApiProvider = _useState184[1];
  var _useState185 = useState(thinkingMode),
    _useState186 = _slicedToArray(_useState185, 2),
    tempThinkingMode = _useState186[0],
    setTempThinkingMode = _useState186[1];
  var _useState187 = useState(pollinationsModel),
    _useState188 = _slicedToArray(_useState187, 2),
    tempPollinationsModel = _useState188[0],
    setTempPollinationsModel = _useState188[1];
  var _useState189 = useState(groqKey),
    _useState190 = _slicedToArray(_useState189, 2),
    tempGroqKey = _useState190[0],
    setTempGroqKey = _useState190[1];
  var _useState191 = useState(groqModel),
    _useState192 = _slicedToArray(_useState191, 2),
    tempGroqModel = _useState192[0],
    setTempGroqModel = _useState192[1];
  var _useState193 = useState(openrouterKey),
    _useState194 = _slicedToArray(_useState193, 2),
    tempOpenrouterKey = _useState194[0],
    setTempOpenrouterKey = _useState194[1];
  var _useState195 = useState(openrouterModel),
    _useState196 = _slicedToArray(_useState195, 2),
    tempOpenrouterModel = _useState196[0],
    setTempOpenrouterModel = _useState196[1];
  var _useState197 = useState(opencodeZenKey),
    _useState198 = _slicedToArray(_useState197, 2),
    tempOpencodeZenKey = _useState198[0],
    setTempOpencodeZenKey = _useState198[1];
  var _useState199 = useState(opencodeZenModel),
    _useState200 = _slicedToArray(_useState199, 2),
    tempOpencodeZenModel = _useState200[0],
    setTempOpencodeZenModel = _useState200[1];
  var _useState201 = useState(nvidiaKey),
    _useState202 = _slicedToArray(_useState201, 2),
    tempNvidiaKey = _useState202[0],
    setTempNvidiaKey = _useState202[1];
  var _useState203 = useState(nvidiaModel),
    _useState204 = _slicedToArray(_useState203, 2),
    tempNvidiaModel = _useState204[0],
    setTempNvidiaModel = _useState204[1];
  var _useState205 = useState(mode),
    _useState206 = _slicedToArray(_useState205, 2),
    tempMode = _useState206[0],
    setTempMode = _useState206[1];
  var _useState207 = useState(theme),
    _useState208 = _slicedToArray(_useState207, 2),
    tempTheme = _useState208[0],
    setTempTheme = _useState208[1];
  var _useState209 = useState(function () {
      try {
        var saved = localStorage.getItem('userMemories');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
      return ['Masala chai', 'Late-night drives'];
    }),
    _useState210 = _slicedToArray(_useState209, 2),
    memories = _useState210[0],
    setMemories = _useState210[1];
  var _useState211 = useState(function () {
      return localStorage.getItem('responseStyle') || 'cozy';
    }),
    _useState212 = _slicedToArray(_useState211, 2),
    responseStyle = _useState212[0],
    setResponseStyle = _useState212[1];
  var _useState213 = useState(function () {
      return localStorage.getItem('ttsEnabled') === 'true';
    }),
    _useState214 = _slicedToArray(_useState213, 2),
    ttsEnabled = _useState214[0],
    setTtsEnabled = _useState214[1];
  var _useState215 = useState(function () {
      return localStorage.getItem('userName') || '';
    }),
    _useState216 = _slicedToArray(_useState215, 2),
    userName = _useState216[0],
    setUserName = _useState216[1];
  var _useState217 = useState(function () {
      return localStorage.getItem('userBio') || '';
    }),
    _useState218 = _slicedToArray(_useState217, 2),
    userBio = _useState218[0],
    setUserBio = _useState218[1];
  var _useState219 = useState(function () {
      return localStorage.getItem('companionName') || 'Sofia';
    }),
    _useState220 = _slicedToArray(_useState219, 2),
    companionName = _useState220[0],
    setCompanionName = _useState220[1];
  var _useState221 = useState(function () {
      return localStorage.getItem('companionBio') || '22 · Design student, masala chai & late-night banter ✨';
    }),
    _useState222 = _slicedToArray(_useState221, 2),
    companionBio = _useState222[0],
    setCompanionBio = _useState222[1];
  var _useState223 = useState(function () {
      return localStorage.getItem('companionGreeting') || '';
    }),
    _useState224 = _slicedToArray(_useState223, 2),
    companionGreeting = _useState224[0],
    setCompanionGreeting = _useState224[1];
  var _useState225 = useState(function () {
      return localStorage.getItem('companionAvatar') || 'sofia_avatar.jpg';
    }),
    _useState226 = _slicedToArray(_useState225, 2),
    companionAvatar = _useState226[0],
    setCompanionAvatar = _useState226[1];
  var _useState227 = useState(userName),
    _useState228 = _slicedToArray(_useState227, 2),
    tempUserName = _useState228[0],
    setTempUserName = _useState228[1];
  var _useState229 = useState(userBio),
    _useState230 = _slicedToArray(_useState229, 2),
    tempUserBio = _useState230[0],
    setTempUserBio = _useState230[1];
  var _useState231 = useState(companionName),
    _useState232 = _slicedToArray(_useState231, 2),
    tempCompanionName = _useState232[0],
    setTempCompanionName = _useState232[1];
  var _useState233 = useState(companionBio),
    _useState234 = _slicedToArray(_useState233, 2),
    tempCompanionBio = _useState234[0],
    setTempCompanionBio = _useState234[1];
  var _useState235 = useState(companionAvatar),
    _useState236 = _slicedToArray(_useState235, 2),
    tempCompanionAvatar = _useState236[0],
    setTempCompanionAvatar = _useState236[1];
  var _useState237 = useState(0),
    _useState238 = _slicedToArray(_useState237, 2),
    moodVal = _useState238[0],
    setMoodVal = _useState238[1];
  var _useState239 = useState(null),
    _useState240 = _slicedToArray(_useState239, 2),
    ferResult = _useState240[0],
    setFerResult = _useState240[1];
  var _useState241 = useState(false),
    _useState242 = _slicedToArray(_useState241, 2),
    ferBusy = _useState242[0],
    setFerBusy = _useState242[1];
  var _useState243 = useState(''),
    _useState244 = _slicedToArray(_useState243, 2),
    ferError = _useState244[0],
    setFerError = _useState244[1];
  var _useState245 = useState(''),
    _useState246 = _slicedToArray(_useState245, 2),
    ferPreviewUrl = _useState246[0],
    setFerPreviewUrl = _useState246[1];
  var _useState247 = useState(false),
    _useState248 = _slicedToArray(_useState247, 2),
    cameraActive = _useState248[0],
    setCameraActive = _useState248[1];
  var _useState249 = useState('user'),
    _useState250 = _slicedToArray(_useState249, 2),
    cameraFacing = _useState250[0],
    setCameraFacing = _useState250[1];
  var _useState251 = useState(false),
    _useState252 = _slicedToArray(_useState251, 2),
    liveScanActive = _useState252[0],
    setLiveScanActive = _useState252[1];
  var ferEmaRef = useRef(null);
  var _useState253 = useState(''),
    _useState254 = _slicedToArray(_useState253, 2),
    giftNote = _useState254[0],
    setGiftNote = _useState254[1];
  var _useState255 = useState(function () {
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
    _useState256 = _slicedToArray(_useState255, 2),
    localState = _useState256[0],
    setLocalState = _useState256[1];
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
  useEffect(function () {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);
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
  var refreshTinyCache = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee10() {
    var list;
    return _regeneratorRuntime().wrap(function _callee10$(_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          if (window.LocalTinyAI) {
            _context10.next = 2;
            break;
          }
          return _context10.abrupt("return");
        case 2:
          _context10.next = 4;
          return window.LocalTinyAI.listCachedModels();
        case 4:
          list = _context10.sent;
          setCachedTinyModels(list);
          setTinyAiStatus(window.LocalTinyAI.getStatus());
        case 7:
        case "end":
          return _context10.stop();
      }
    }, _callee10);
  })), []);
  var refreshTinyTtsCache = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee11() {
    var list;
    return _regeneratorRuntime().wrap(function _callee11$(_context11) {
      while (1) switch (_context11.prev = _context11.next) {
        case 0:
          if (window.LocalTinyTTS) {
            _context11.next = 2;
            break;
          }
          return _context11.abrupt("return");
        case 2:
          _context11.next = 4;
          return window.LocalTinyTTS.listCachedVoices();
        case 4:
          list = _context11.sent;
          setCachedTtsVoices(list);
          setTinyTtsStatus(window.LocalTinyTTS.getStatus());
        case 7:
        case "end":
          return _context11.stop();
      }
    }, _callee11);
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
    var _ref38 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee12(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee12$(_context12) {
        while (1) switch (_context12.prev = _context12.next) {
          case 0:
            _context12.prev = 0;
            _context12.next = 3;
            return fetch("".concat(url, "/state"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context12.sent;
            if (!res.ok) {
              _context12.next = 11;
              break;
            }
            _context12.next = 7;
            return res.json();
          case 7:
            data = _context12.sent;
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
            _context12.next = 15;
            break;
          case 13:
            _context12.prev = 13;
            _context12.t0 = _context12["catch"](0);
          case 15:
          case "end":
            return _context12.stop();
        }
      }, _callee12, null, [[0, 13]]);
    }));
    return function (_x6) {
      return _ref38.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchBackendProviders = useCallback(function () {
    var _ref39 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee13(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee13$(_context13) {
        while (1) switch (_context13.prev = _context13.next) {
          case 0:
            _context13.prev = 0;
            _context13.next = 3;
            return fetch("".concat(url, "/providers"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context13.sent;
            if (!res.ok) {
              _context13.next = 11;
              break;
            }
            _context13.next = 7;
            return res.json();
          case 7:
            data = _context13.sent;
            setBackendProvidersInfo(data);
            if (data.active_provider && !localStorage.getItem('apiProviderUserSet')) {
              setApiProvider(data.active_provider);
            }
            if (data.selected_models) {
              if (data.selected_models.groq) setGroqModel(data.selected_models.groq);
              if (data.selected_models.openrouter) setOpenrouterModel(data.selected_models.openrouter);
              if (data.selected_models.opencode_zen) setOpencodeZenModel(data.selected_models.opencode_zen);
              if (data.selected_models.pollinations) setPollinationsModel(data.selected_models.pollinations);
              if (data.selected_models.nvidia) setNvidiaModel(data.selected_models.nvidia);
            }
          case 11:
            _context13.next = 15;
            break;
          case 13:
            _context13.prev = 13;
            _context13.t0 = _context13["catch"](0);
          case 15:
          case "end":
            return _context13.stop();
        }
      }, _callee13, null, [[0, 13]]);
    }));
    return function (_x7) {
      return _ref39.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var loadChatHistory = useCallback(function () {
    var _ref40 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee14(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee14$(_context14) {
        while (1) switch (_context14.prev = _context14.next) {
          case 0:
            _context14.prev = 0;
            _context14.next = 3;
            return fetch("".concat(url, "/history"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context14.sent;
            if (!res.ok) {
              _context14.next = 11;
              break;
            }
            _context14.next = 7;
            return res.json();
          case 7:
            data = _context14.sent;
            if (!(data.history && data.history.length > 0)) {
              _context14.next = 11;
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
            return _context14.abrupt("return", true);
          case 11:
            _context14.next = 15;
            break;
          case 13:
            _context14.prev = 13;
            _context14.t0 = _context14["catch"](0);
          case 15:
            return _context14.abrupt("return", false);
          case 16:
          case "end":
            return _context14.stop();
        }
      }, _callee14, null, [[0, 13]]);
    }));
    return function (_x8) {
      return _ref40.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchProfile = useCallback(function () {
    var _ref41 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee15(url) {
      var res, data;
      return _regeneratorRuntime().wrap(function _callee15$(_context15) {
        while (1) switch (_context15.prev = _context15.next) {
          case 0:
            _context15.prev = 0;
            _context15.next = 3;
            return fetch("".concat(url, "/profile/me"), {
              headers: getAuthHeaders()
            });
          case 3:
            res = _context15.sent;
            if (!res.ok) {
              _context15.next = 10;
              break;
            }
            _context15.next = 7;
            return res.json();
          case 7:
            data = _context15.sent;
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
            _context15.next = 14;
            break;
          case 12:
            _context15.prev = 12;
            _context15.t0 = _context15["catch"](0);
          case 14:
          case "end":
            return _context15.stop();
        }
      }, _callee15, null, [[0, 12]]);
    }));
    return function (_x9) {
      return _ref41.apply(this, arguments);
    };
  }(), [getAuthHeaders]);
  var fetchBrainStatus = useCallback(function () {
    var _ref42 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee16(url) {
      var res;
      return _regeneratorRuntime().wrap(function _callee16$(_context16) {
        while (1) switch (_context16.prev = _context16.next) {
          case 0:
            if (!(mode === 'backend')) {
              _context16.next = 16;
              break;
            }
            _context16.prev = 1;
            _context16.next = 4;
            return fetch("".concat(url, "/brain/status"), {
              headers: getAuthHeaders()
            });
          case 4:
            res = _context16.sent;
            if (!res.ok) {
              _context16.next = 12;
              break;
            }
            _context16.t0 = setBrainStatus;
            _context16.next = 9;
            return res.json();
          case 9:
            _context16.t1 = _context16.sent;
            (0, _context16.t0)(_context16.t1);
            return _context16.abrupt("return");
          case 12:
            _context16.next = 16;
            break;
          case 14:
            _context16.prev = 14;
            _context16.t2 = _context16["catch"](1);
          case 16:
            setBrainStatus(IdleBrainEngine.getStatus());
          case 17:
          case "end":
            return _context16.stop();
        }
      }, _callee16, null, [[1, 14]]);
    }));
    return function (_x10) {
      return _ref42.apply(this, arguments);
    };
  }(), [mode, getAuthHeaders]);
  var handleConsolidateBrain = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee17() {
    var _res, data, res;
    return _regeneratorRuntime().wrap(function _callee17$(_context17) {
      while (1) switch (_context17.prev = _context17.next) {
        case 0:
          if (!(mode === 'backend')) {
            _context17.next = 17;
            break;
          }
          _context17.prev = 1;
          _context17.next = 4;
          return fetch("".concat(backendUrl, "/brain/consolidate"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 4:
          _res = _context17.sent;
          if (!_res.ok) {
            _context17.next = 13;
            break;
          }
          _context17.next = 8;
          return _res.json();
        case 8:
          data = _context17.sent;
          _context17.next = 11;
          return fetchBrainStatus(backendUrl);
        case 11:
          showToast(data.replayed > 0 ? "Learned from ".concat(data.replayed, " chat turns") : 'Brain is already up to date');
          return _context17.abrupt("return");
        case 13:
          _context17.next = 17;
          break;
        case 15:
          _context17.prev = 15;
          _context17.t0 = _context17["catch"](1);
        case 17:
          res = IdleBrainEngine.consolidate(memories);
          if (Array.isArray(res.memories)) setMemories(res.memories);
          setBrainStatus(res.brainStatus);
          showToast(res.replayed > 0 ? "Idle brain learned from ".concat(res.replayed, " turns") : 'Brain is already up to date');
        case 21:
        case "end":
          return _context17.stop();
      }
    }, _callee17, null, [[1, 15]]);
  })), [mode, backendUrl, getAuthHeaders, fetchBrainStatus, memories, showToast]);
  var handleForgetBrain = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee18() {
    var res, d;
    return _regeneratorRuntime().wrap(function _callee18$(_context18) {
      while (1) switch (_context18.prev = _context18.next) {
        case 0:
          if (!(mode === 'backend')) {
            _context18.next = 16;
            break;
          }
          _context18.prev = 1;
          _context18.next = 4;
          return fetch("".concat(backendUrl, "/brain/forget"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 4:
          res = _context18.sent;
          if (!res.ok) {
            _context18.next = 12;
            break;
          }
          _context18.next = 8;
          return res.json();
        case 8:
          d = _context18.sent;
          if (d.brain) setBrainStatus(d.brain);
          showToast('Learned brain memory cleared');
          return _context18.abrupt("return");
        case 12:
          _context18.next = 16;
          break;
        case 14:
          _context18.prev = 14;
          _context18.t0 = _context18["catch"](1);
        case 16:
          setBrainStatus(IdleBrainEngine.forgetAll());
          showToast('Learned brain memory cleared');
        case 18:
        case "end":
          return _context18.stop();
      }
    }, _callee18, null, [[1, 14]]);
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
  useEffect(function () {
    if (messages.length === 0) {
      var hasCustomBfGreeting = companionGreeting && !/miss kar rahi thi|chill kar rahi/i.test(companionGreeting);
      var welcome = currentGenderMode === 'girlfriend' ? companionGreeting || 'Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀' : hasCustomBfGreeting ? companionGreeting : 'Heyy! Just finished coffee—kaisa chal raha hai din? ☕';
      setMessages([{
        id: 'welcome-msg',
        role: 'ai',
        text: welcome,
        type: 'text',
        timestamp: new Date()
      }]);
    }
  }, [currentGenderMode, messages.length, companionGreeting]);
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
      nvidia: 'nvidia/nemotron-3-nano'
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
  }, [apiProvider, pollinationsModel, groqModel, openrouterModel, opencodeZenModel, groqKey, openrouterKey, opencodeZenKey, nvidiaKey]);
  var computeLocalResponse = useCallback(function (text) {
    var intent = detectLocalIntent(text);
    var modKey = resolveClientModKey(currentMod);
    var genderPools = LOCAL_RESPONSES[currentGenderMode] || LOCAL_RESPONSES.girlfriend;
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
    var cleanName = userName && !/^(user|none|null)$/i.test(userName.trim()) ? userName.trim() : modKey === 'dere' || modKey === 'yandere' ? 'jaan' : 'babe';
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
  var callDirectCloudProvider = useCallback(function () {
    var _ref45 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee20(userText, historySnapshot) {
      var callOpts,
        forceNoThink,
        isVideoCall,
        imageBase64,
        images,
        cfg,
        headers,
        recentMsgs,
        anchors,
        isReasoningModel,
        promptCtx,
        effectiveThinking,
        buildUserMessage,
        runRequest,
        rawReply,
        guard,
        genderHint,
        guard2,
        _args17 = arguments;
      return _regeneratorRuntime().wrap(function _callee20$(_context20) {
        while (1) switch (_context20.prev = _context20.next) {
          case 0:
            callOpts = _args17.length > 2 && _args17[2] !== undefined ? _args17[2] : {};
            forceNoThink = !!callOpts.isCall;
            isVideoCall = !!callOpts.isVideoCall;
            imageBase64 = callOpts.imageBase64 || null;
            images = callOpts.images || null;
            cfg = getActiveProviderConfig();
            if (!(cfg.requiresKey && !cfg.apiKey)) {
              _context20.next = 8;
              break;
            }
            throw new Error("".concat(cfg.name, " API key not configured"));
          case 8:
            headers = {
              'Content-Type': 'application/json'
            };
            if (cfg.apiKey) headers.Authorization = "Bearer ".concat(cfg.apiKey);
            if (cfg.id === 'openrouter') {
              headers['HTTP-Referer'] = window.location.origin || 'https://sofia.app';
              headers['X-Title'] = companionName || 'Sofia';
            }
            recentMsgs = historySnapshot.filter(function (m) {
              return m.type === 'text' && m.text;
            }).slice(-16).map(function (m) {
              return {
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.text
              };
            });
            anchors = recentMsgs.length < 6 ? getDirectFewShotMessages(currentGenderMode, currentMod) : [];
            isReasoningModel = /gpt-oss|qwen|reasoning|big-pickle|r1/i.test(cfg.model || '');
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
                  var b64 = img.startsWith('data:image') ? img : "data:image/jpeg;base64,".concat(img);
                  contentParts.push({
                    type: 'image_url',
                    image_url: {
                      url: b64,
                      detail: 'auto'
                    }
                  });
                });
                return contentParts;
              }
              return text;
            };
            runRequest = function () {
              var _ref46 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee19(sysPrompt) {
                var _data$choices, _data$choices$;
                var payload, res, data, msg, content, reasoning, inlineThink;
                return _regeneratorRuntime().wrap(function _callee19$(_context19) {
                  while (1) switch (_context19.prev = _context19.next) {
                    case 0:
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
                        max_tokens: effectiveThinking ? 1200 : isReasoningModel ? 520 : 160
                      };
                      if (effectiveThinking && (cfg.id === 'openrouter' || cfg.id === 'opencode_zen' || cfg.id === 'nvidia')) payload.reasoning = {
                        enabled: true
                      };
                      _context19.next = 4;
                      return fetch(cfg.url, {
                        method: 'POST',
                        headers: headers,
                        body: JSON.stringify(payload)
                      });
                    case 4:
                      res = _context19.sent;
                      if (res.ok) {
                        _context19.next = 7;
                        break;
                      }
                      throw new Error("".concat(cfg.name, " HTTP ").concat(res.status));
                    case 7:
                      _context19.next = 9;
                      return res.json();
                    case 9:
                      data = _context19.sent;
                      msg = (data === null || data === void 0 ? void 0 : (_data$choices = data.choices) === null || _data$choices === void 0 ? void 0 : (_data$choices$ = _data$choices[0]) === null || _data$choices$ === void 0 ? void 0 : _data$choices$.message) || {};
                      content = (msg.content || '').trim();
                      reasoning = (msg.reasoning || msg.reasoning_content || '').trim();
                      inlineThink = content.match(/<think>([\s\S]*?)<\/think>/i);
                      if (inlineThink) {
                        if (!reasoning) reasoning = inlineThink[1].trim();
                        content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
                      }
                      content = content.replace(/<think>[\s\S]*$/gi, '').trim();
                      if (!(effectiveThinking && reasoning && content)) {
                        _context19.next = 18;
                        break;
                      }
                      return _context19.abrupt("return", "[Thinking: ".concat(reasoning, "]\n\n").concat(content));
                    case 18:
                      return _context19.abrupt("return", content);
                    case 19:
                    case "end":
                      return _context19.stop();
                  }
                }, _callee19);
              }));
              return function runRequest(_x13) {
                return _ref46.apply(this, arguments);
              };
            }();
            _context20.next = 20;
            return runRequest(buildDirectSystemPrompt(promptCtx));
          case 20:
            rawReply = _context20.sent;
            guard = enforceGirlfriendReplyClient(rawReply, userText, currentGenderMode);
            if (!guard.needsRewrite) {
              _context20.next = 31;
              break;
            }
            genderHint = currentGenderMode === 'girlfriend' ? "Use strictly FEMININE Hindi verbs (karti/rehti/rahi, NEVER karta/rehta/raha)." : "Use strictly MASCULINE Hindi verbs (karta/rehta/raha, NEVER karti/rehti/rahi).";
            _context20.next = 26;
            return runRequest(buildDirectSystemPrompt(_objectSpread(_objectSpread({}, promptCtx), {}, {
              rewriteFeedback: "Your draft failed persona check (\"".concat(rawReply.slice(0, 120), "\"). Rewrite in MAX 1-2 short WhatsApp sentences matching partner language, using 'tum'. ").concat(genderHint, " Zero anime/AI tone.")
            })));
          case 26:
            rawReply = _context20.sent;
            guard2 = enforceGirlfriendReplyClient(rawReply, userText, currentGenderMode);
            if (!(!guard2.needsRewrite && guard2.clean)) {
              _context20.next = 30;
              break;
            }
            return _context20.abrupt("return", guard2.clean);
          case 30:
            return _context20.abrupt("return", computeLocalResponse(userText).response);
          case 31:
            return _context20.abrupt("return", guard.clean);
          case 32:
          case "end":
            return _context20.stop();
        }
      }, _callee20);
    }));
    return function (_x11, _x12) {
      return _ref45.apply(this, arguments);
    };
  }(), [getActiveProviderConfig, currentGenderMode, companionName, companionBio, currentMod, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, thinkingMode, computeLocalResponse]);
  var callTinyLocalAI = useCallback(function () {
    var _ref47 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee21(userText, historySnapshot) {
      var sys, recentMsgs, rawReply, guard;
      return _regeneratorRuntime().wrap(function _callee21$(_context21) {
        while (1) switch (_context21.prev = _context21.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context21.next = 2;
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
            _context21.next = 6;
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
            rawReply = _context21.sent;
            guard = enforceGirlfriendReplyClient(rawReply, userText, currentGenderMode);
            if (!(!guard.needsRewrite && guard.clean)) {
              _context21.next = 10;
              break;
            }
            return _context21.abrupt("return", guard.clean);
          case 10:
            return _context21.abrupt("return", computeLocalResponse(userText).response);
          case 11:
          case "end":
            return _context21.stop();
        }
      }, _callee21);
    }));
    return function (_x14, _x15) {
      return _ref47.apply(this, arguments);
    };
  }(), [companionName, companionBio, currentMod, currentGenderMode, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, computeLocalResponse]);
  var generateCallReply = useCallback(function () {
    var _ref48 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee22(spokenText) {
      var callOpts,
        isVideoCall,
        callCue,
        cfg,
        res,
        data,
        _args19 = arguments;
      return _regeneratorRuntime().wrap(function _callee22$(_context22) {
        while (1) switch (_context22.prev = _context22.next) {
          case 0:
            callOpts = _args19.length > 1 && _args19[1] !== undefined ? _args19[1] : {};
            isVideoCall = !!callOpts.isVideoCall;
            callCue = isVideoCall ? "[Video call: describe what you see briefly, then reply naturally in 1-2 short sentences] ".concat(spokenText) : "[Phone call: reply in 1 super short natural spoken sentence, under 15 words, zero emojis] ".concat(spokenText);
            if (!(mode === 'backend')) {
              _context22.next = 21;
              break;
            }
            _context22.prev = 4;
            cfg = getActiveProviderConfig();
            _context22.next = 8;
            return fetch("".concat(backendUrl, "/chat"), {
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
                response_style: responseStyle,
                mood_state: MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label || 'Cozy',
                user_name: userName || 'User'
              })
            });
          case 8:
            res = _context22.sent;
            if (!res.ok) {
              _context22.next = 17;
              break;
            }
            _context22.next = 12;
            return res.json();
          case 12:
            data = _context22.sent;
            _context22.next = 15;
            return fetchBackendState(backendUrl);
          case 15:
            if (!data.response) {
              _context22.next = 17;
              break;
            }
            return _context22.abrupt("return", data.response);
          case 17:
            _context22.next = 21;
            break;
          case 19:
            _context22.prev = 19;
            _context22.t0 = _context22["catch"](4);
          case 21:
            if (!(mode === 'tiny_local')) {
              _context22.next = 30;
              break;
            }
            _context22.prev = 22;
            _context22.next = 25;
            return callTinyLocalAI(callCue, messages);
          case 25:
            return _context22.abrupt("return", _context22.sent);
          case 28:
            _context22.prev = 28;
            _context22.t1 = _context22["catch"](22);
          case 30:
            if (!(mode === 'direct' || mode === 'backend')) {
              _context22.next = 39;
              break;
            }
            _context22.prev = 31;
            _context22.next = 34;
            return callDirectCloudProvider(callCue, messages, {
              isCall: true,
              isVideoCall: isVideoCall
            });
          case 34:
            return _context22.abrupt("return", _context22.sent);
          case 37:
            _context22.prev = 37;
            _context22.t2 = _context22["catch"](31);
          case 39:
            return _context22.abrupt("return", computeLocalResponse(spokenText).response);
          case 40:
          case "end":
            return _context22.stop();
        }
      }, _callee22, null, [[4, 19], [22, 28], [31, 37]]);
    }));
    return function (_x16) {
      return _ref48.apply(this, arguments);
    };
  }(), [mode, backendUrl, currentMod, currentGenderMode, apiProvider, responseStyle, moodVal, userName, getActiveProviderConfig, fetchBackendState, callTinyLocalAI, callDirectCloudProvider, messages, computeLocalResponse]);
  var callSession = useCallSession({
    companionName: companionName,
    currentGenderMode: currentGenderMode,
    onGenerateCallReply: generateCallReply,
    onCallTranscriptTurn: useCallback(function (heard, reply) {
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
    onCallSummary: useCallback(function (summaryText) {
      showToast(summaryText);
    }, [showToast]),
    onErrorToast: showToast,
    videoRef: callSession === null || callSession === void 0 ? void 0 : callSession.callVideoRef
  });
  var handleDownloadTinyModel = useCallback(function () {
    var _ref49 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee23(modelEntryOrUrl) {
      var isStr, busyKey, res;
      return _regeneratorRuntime().wrap(function _callee23$(_context23) {
        while (1) switch (_context23.prev = _context23.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context23.next = 2;
              break;
            }
            return _context23.abrupt("return");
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
            _context23.prev = 7;
            _context23.next = 10;
            return window.LocalTinyAI.downloadAndLoadModel(modelEntryOrUrl, function (p) {
              return setTinyDownloadProgress(p);
            });
          case 10:
            res = _context23.sent;
            _context23.next = 13;
            return refreshTinyCache();
          case 13:
            setMode('tiny_local');
            setTempMode('tiny_local');
            localStorage.setItem('mode', 'tiny_local');
            setLastActiveModeLabel("Tiny AI \xB7 ".concat(res.name));
            showToast("Loaded offline: ".concat(res.name));
            _context23.next = 23;
            break;
          case 20:
            _context23.prev = 20;
            _context23.t0 = _context23["catch"](7);
            if (_context23.t0 && _context23.t0.name === 'AbortError') {
              setTinyError('Download cancelled.');
            } else {
              setTinyError((_context23.t0 === null || _context23.t0 === void 0 ? void 0 : _context23.t0.message) || 'Failed to download/load model');
            }
          case 23:
            _context23.prev = 23;
            setTinyDownloadingId('');
            setTinyDownloadProgress(null);
            return _context23.finish(23);
          case 27:
          case "end":
            return _context23.stop();
        }
      }, _callee23, null, [[7, 20, 23, 27]]);
    }));
    return function (_x17) {
      return _ref49.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleLoadLocalTinyFile = useCallback(function () {
    var _ref50 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee24(file) {
      var res;
      return _regeneratorRuntime().wrap(function _callee24$(_context24) {
        while (1) switch (_context24.prev = _context24.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context24.next = 2;
              break;
            }
            return _context24.abrupt("return");
          case 2:
            setTinyError('');
            setTinyDownloadingId('__file__');
            setTinyDownloadProgress({
              loaded: file.size,
              total: file.size,
              percent: 100,
              stage: 'loading'
            });
            _context24.prev = 5;
            _context24.next = 8;
            return window.LocalTinyAI.loadLocalGgufFile(file, function (p) {
              return setTinyDownloadProgress(p);
            });
          case 8:
            res = _context24.sent;
            _context24.next = 11;
            return refreshTinyCache();
          case 11:
            setMode('tiny_local');
            setTempMode('tiny_local');
            localStorage.setItem('mode', 'tiny_local');
            setLastActiveModeLabel("Tiny AI \xB7 ".concat(res.name));
            showToast("Loaded local file: ".concat(res.name));
            _context24.next = 21;
            break;
          case 18:
            _context24.prev = 18;
            _context24.t0 = _context24["catch"](5);
            setTinyError((_context24.t0 === null || _context24.t0 === void 0 ? void 0 : _context24.t0.message) || 'Failed to load .gguf file');
          case 21:
            _context24.prev = 21;
            setTinyDownloadingId('');
            setTinyDownloadProgress(null);
            return _context24.finish(21);
          case 25:
          case "end":
            return _context24.stop();
        }
      }, _callee24, null, [[5, 18, 21, 25]]);
    }));
    return function (_x18) {
      return _ref50.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleDeleteTinyModel = useCallback(function () {
    var _ref51 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee25(url) {
      return _regeneratorRuntime().wrap(function _callee25$(_context25) {
        while (1) switch (_context25.prev = _context25.next) {
          case 0:
            if (window.LocalTinyAI) {
              _context25.next = 2;
              break;
            }
            return _context25.abrupt("return");
          case 2:
            _context25.prev = 2;
            _context25.next = 5;
            return window.LocalTinyAI.deleteCachedModel(url);
          case 5:
            _context25.next = 7;
            return refreshTinyCache();
          case 7:
            showToast('Cached tiny model removed');
            _context25.next = 13;
            break;
          case 10:
            _context25.prev = 10;
            _context25.t0 = _context25["catch"](2);
            setTinyError((_context25.t0 === null || _context25.t0 === void 0 ? void 0 : _context25.t0.message) || 'Could not remove cached model');
          case 13:
          case "end":
            return _context25.stop();
        }
      }, _callee25, null, [[2, 10]]);
    }));
    return function (_x19) {
      return _ref51.apply(this, arguments);
    };
  }(), [refreshTinyCache, showToast]);
  var handleDownloadTinyTtsVoice = useCallback(function () {
    var _ref52 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee26(voiceEntry) {
      var res;
      return _regeneratorRuntime().wrap(function _callee26$(_context26) {
        while (1) switch (_context26.prev = _context26.next) {
          case 0:
            if (window.LocalTinyTTS) {
              _context26.next = 2;
              break;
            }
            return _context26.abrupt("return");
          case 2:
            setTtsError('');
            setTtsDownloadingId(voiceEntry.id);
            setTtsDownloadProgress({
              loaded: 0,
              total: 0,
              percent: 0,
              stage: 'downloading'
            });
            _context26.prev = 5;
            _context26.next = 8;
            return window.LocalTinyTTS.downloadAndLoadVoice(voiceEntry, function (p) {
              return setTtsDownloadProgress(p);
            });
          case 8:
            res = _context26.sent;
            _context26.next = 11;
            return refreshTinyTtsCache();
          case 11:
            setTtsEnabled(true);
            showToast("Offline voice active: ".concat(res.name));
            _context26.next = 18;
            break;
          case 15:
            _context26.prev = 15;
            _context26.t0 = _context26["catch"](5);
            if (_context26.t0 && _context26.t0.name === 'AbortError') {
              setTtsError('Voice download cancelled.');
            } else {
              setTtsError((_context26.t0 === null || _context26.t0 === void 0 ? void 0 : _context26.t0.message) || 'Failed to download/load offline voice');
            }
          case 18:
            _context26.prev = 18;
            setTtsDownloadingId('');
            setTtsDownloadProgress(null);
            return _context26.finish(18);
          case 22:
          case "end":
            return _context26.stop();
        }
      }, _callee26, null, [[5, 15, 18, 22]]);
    }));
    return function (_x20) {
      return _ref52.apply(this, arguments);
    };
  }(), [refreshTinyTtsCache, showToast]);
  var handleDeleteTinyTtsVoice = useCallback(function () {
    var _ref53 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee27(voiceId) {
      return _regeneratorRuntime().wrap(function _callee27$(_context27) {
        while (1) switch (_context27.prev = _context27.next) {
          case 0:
            if (window.LocalTinyTTS) {
              _context27.next = 2;
              break;
            }
            return _context27.abrupt("return");
          case 2:
            _context27.prev = 2;
            _context27.next = 5;
            return window.LocalTinyTTS.deleteCachedVoice(voiceId);
          case 5:
            _context27.next = 7;
            return refreshTinyTtsCache();
          case 7:
            showToast('Cached offline voice removed');
            _context27.next = 13;
            break;
          case 10:
            _context27.prev = 10;
            _context27.t0 = _context27["catch"](2);
            setTtsError((_context27.t0 === null || _context27.t0 === void 0 ? void 0 : _context27.t0.message) || 'Could not remove cached voice');
          case 13:
          case "end":
            return _context27.stop();
        }
      }, _callee27, null, [[2, 10]]);
    }));
    return function (_x21) {
      return _ref53.apply(this, arguments);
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
    var _ref54 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee28(textToSend) {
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
        cfg,
        res,
        data,
        local,
        curStatus,
        _local,
        _local2,
        _local3,
        companionMsgId,
        shouldSpeak,
        _args25 = arguments;
      return _regeneratorRuntime().wrap(function _callee28$(_context28) {
        while (1) switch (_context28.prev = _context28.next) {
          case 0:
            customType = _args25.length > 1 && _args25[1] !== undefined ? _args25[1] : 'text';
            customMedia = _args25.length > 2 && _args25[2] !== undefined ? _args25[2] : null;
            callOpts = _args25.length > 3 && _args25[3] !== undefined ? _args25[3] : {};
            if (!isSendingRef.current) {
              _context28.next = 5;
              break;
            }
            return _context28.abrupt("return");
          case 5:
            text = (textToSend !== undefined ? textToSend : inputValue).trim();
            if (!(!text && !customMedia)) {
              _context28.next = 8;
              break;
            }
            return _context28.abrupt("return");
          case 8:
            isSendingRef.current = true;
            if (customType === 'text') setInputValue('');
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
            _context28.prev = 15;
            responseText = '';
            companionType = 'text';
            companionMedia = null;
            isVideoCall = !!callOpts.isVideoCall;
            _imageBase = callOpts.imageBase64 || null;
            _images = callOpts.images || null;
            if (!(customType === 'image')) {
              _context28.next = 27;
              break;
            }
            responseText = currentGenderMode === 'boyfriend' ? 'Nice click! Lookin good—saved this in mind 🥰' : 'Cute pic! Saved that straight to my mind 🥰';
            setLastActiveModeLabel('Media');
            _context28.next = 102;
            break;
          case 27:
            if (!(mode === 'backend')) {
              _context28.next = 62;
              break;
            }
            _context28.prev = 28;
            cfg = getActiveProviderConfig();
            _context28.next = 32;
            return fetch("".concat(backendUrl, "/chat"), {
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
            });
          case 32:
            res = _context28.sent;
            if (res.ok) {
              _context28.next = 35;
              break;
            }
            throw new Error("HTTP ".concat(res.status));
          case 35:
            _context28.next = 37;
            return res.json();
          case 37:
            data = _context28.sent;
            responseText = data.response;
            setLastActiveModeLabel("Server \xB7 ".concat(data.mode));
            _context28.next = 42;
            return fetchBackendState(backendUrl);
          case 42:
            _context28.next = 60;
            break;
          case 44:
            _context28.prev = 44;
            _context28.t0 = _context28["catch"](28);
            _context28.prev = 46;
            _context28.next = 49;
            return callDirectCloudProvider(text, historyBefore);
          case 49:
            responseText = _context28.sent;
            setLastActiveModeLabel("Direct \xB7 ".concat(getActiveProviderConfig().name));
            updateLocalMetrics(detectLocalIntent(text));
            _context28.next = 60;
            break;
          case 54:
            _context28.prev = 54;
            _context28.t1 = _context28["catch"](46);
            local = computeLocalResponse(text);
            responseText = local.response;
            setLastActiveModeLabel('Offline');
            updateLocalMetrics(local.intent);
          case 60:
            _context28.next = 102;
            break;
          case 62:
            if (!(mode === 'tiny_local')) {
              _context28.next = 81;
              break;
            }
            _context28.prev = 63;
            _context28.next = 66;
            return callTinyLocalAI(text, historyBefore);
          case 66:
            responseText = _context28.sent;
            curStatus = window.LocalTinyAI ? window.LocalTinyAI.getStatus() : tinyAiStatus;
            setLastActiveModeLabel("Tiny AI \xB7 ".concat((curStatus === null || curStatus === void 0 ? void 0 : curStatus.name) || 'Local'));
            updateLocalMetrics(detectLocalIntent(text));
            _context28.next = 79;
            break;
          case 72:
            _context28.prev = 72;
            _context28.t2 = _context28["catch"](63);
            _local = computeLocalResponse(text);
            responseText = _local.response;
            setLastActiveModeLabel('Offline Rules');
            updateLocalMetrics(_local.intent);
            showToast('Download a 10M–500M model in Tiny AI Manager first');
          case 79:
            _context28.next = 102;
            break;
          case 81:
            if (!(mode === 'direct')) {
              _context28.next = 98;
              break;
            }
            _context28.prev = 82;
            _context28.next = 85;
            return callDirectCloudProvider(text, historyBefore);
          case 85:
            responseText = _context28.sent;
            setLastActiveModeLabel("Direct \xB7 ".concat(getActiveProviderConfig().name));
            updateLocalMetrics(detectLocalIntent(text));
            _context28.next = 96;
            break;
          case 90:
            _context28.prev = 90;
            _context28.t3 = _context28["catch"](82);
            _local2 = computeLocalResponse(text);
            responseText = _local2.response;
            setLastActiveModeLabel('Offline Fallback');
            updateLocalMetrics(_local2.intent);
          case 96:
            _context28.next = 102;
            break;
          case 98:
            _local3 = computeLocalResponse(text);
            responseText = _local3.response;
            setLastActiveModeLabel('Offline');
            updateLocalMetrics(_local3.intent);
          case 102:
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
            } else {
              spokenTurnRef.current = false;
            }
            _context28.next = 114;
            break;
          case 110:
            _context28.prev = 110;
            _context28.t4 = _context28["catch"](15);
            spokenTurnRef.current = false;
            setIsTyping(false);
          case 114:
            _context28.prev = 114;
            isSendingRef.current = false;
            return _context28.finish(114);
          case 117:
          case "end":
            return _context28.stop();
        }
      }, _callee28, null, [[15, 110, 114, 117], [28, 44], [46, 54], [63, 72], [82, 90]]);
    }));
    return function (_x22) {
      return _ref54.apply(this, arguments);
    };
  }(), [inputValue, messages, mode, backendUrl, currentMod, currentGenderMode, apiProvider, thinkingMode, userName, ferResult, tinyAiStatus, responseStyle, moodVal, getAuthHeaders, getActiveProviderConfig, fetchBackendState, fetchBrainStatus, callDirectCloudProvider, callTinyLocalAI, updateLocalMetrics, computeLocalResponse, simulateTypewriter, speakText, showToast]);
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
  var handleSendGift = useCallback(function () {
    var _ref55 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee29(gift) {
      var reply, res, data;
      return _regeneratorRuntime().wrap(function _callee29$(_context29) {
        while (1) switch (_context29.prev = _context29.next) {
          case 0:
            setShowGiftModal(false);
            reply = "".concat(gift.emoji, " Thank you for the ").concat(gift.label, "! (+").concat(gift.points, " affection)");
            if (giftNote.trim()) reply += " \"".concat(giftNote.trim(), "\"");
            if (!(mode === 'backend')) {
              _context29.next = 22;
              break;
            }
            _context29.prev = 4;
            _context29.next = 7;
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
          case 7:
            res = _context29.sent;
            if (!res.ok) {
              _context29.next = 15;
              break;
            }
            _context29.next = 11;
            return res.json();
          case 11:
            data = _context29.sent;
            reply = data.response;
            _context29.next = 15;
            return fetchBackendState(backendUrl);
          case 15:
            _context29.next = 20;
            break;
          case 17:
            _context29.prev = 17;
            _context29.t0 = _context29["catch"](4);
            updateLocalMetrics('gift', gift.points);
          case 20:
            _context29.next = 23;
            break;
          case 22:
            updateLocalMetrics('gift', gift.points);
          case 23:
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
            speakText(reply);
            setMascotEvent({
              id: Date.now(),
              type: 'flying_kiss',
              text: "Thank you for ".concat(gift.emoji, "!")
            });
          case 27:
          case "end":
            return _context29.stop();
        }
      }, _callee29, null, [[4, 17]]);
    }));
    return function (_x23) {
      return _ref55.apply(this, arguments);
    };
  }(), [giftNote, mode, backendUrl, fetchBackendState, updateLocalMetrics, speakText]);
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
    var _ref56 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee30(facingOverride) {
      var seq, facing, attempts, stream, lastErr, _i3, _attempts2, constraints, msg;
      return _regeneratorRuntime().wrap(function _callee30$(_context30) {
        while (1) switch (_context30.prev = _context30.next) {
          case 0:
            setFerError('');
            seq = ++camSeqRef.current;
            facing = typeof facingOverride === 'string' ? facingOverride : cameraFacing;
            _context30.prev = 3;
            if (!(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
              _context30.next = 7;
              break;
            }
            setFerError('Live camera unavailable here — tap Snap Photo or Upload Selfie below.');
            return _context30.abrupt("return");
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
            _i3 = 0, _attempts2 = attempts;
          case 12:
            if (!(_i3 < _attempts2.length)) {
              _context30.next = 28;
              break;
            }
            constraints = _attempts2[_i3];
            _context30.prev = 14;
            _context30.next = 17;
            return navigator.mediaDevices.getUserMedia(constraints);
          case 17:
            stream = _context30.sent;
            if (!stream) {
              _context30.next = 20;
              break;
            }
            return _context30.abrupt("break", 28);
          case 20:
            _context30.next = 25;
            break;
          case 22:
            _context30.prev = 22;
            _context30.t0 = _context30["catch"](14);
            lastErr = _context30.t0;
          case 25:
            _i3++;
            _context30.next = 12;
            break;
          case 28:
            if (stream) {
              _context30.next = 30;
              break;
            }
            throw lastErr || new Error('Could not open camera');
          case 30:
            if (!(seq !== camSeqRef.current || !ferModalOpenRef.current)) {
              _context30.next = 33;
              break;
            }
            stream.getTracks().forEach(function (t) {
              try {
                t.stop();
              } catch (e) {}
            });
            return _context30.abrupt("return");
          case 33:
            ferEmaRef.current = null;
            streamRef.current = stream;
            setCameraActive(true);
            _context30.next = 44;
            break;
          case 38:
            _context30.prev = 38;
            _context30.t1 = _context30["catch"](3);
            if (!(seq !== camSeqRef.current)) {
              _context30.next = 42;
              break;
            }
            return _context30.abrupt("return");
          case 42:
            msg = _context30.t1 && _context30.t1.name === 'NotAllowedError' ? 'Camera permission denied — tap Snap Photo or Upload Selfie below.' : 'Camera unavailable on this device — tap Snap Photo or Upload Selfie below.';
            setFerError(msg);
          case 44:
          case "end":
            return _context30.stop();
        }
      }, _callee30, null, [[3, 38], [14, 22]]);
    }));
    return function (_x24) {
      return _ref56.apply(this, arguments);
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
    var _ref57 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee31(dataUrlOrVideo) {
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
        _args28 = arguments;
      return _regeneratorRuntime().wrap(function _callee31$(_context31) {
        while (1) switch (_context31.prev = _context31.next) {
          case 0:
            isVideo = _args28.length > 1 && _args28[1] !== undefined ? _args28[1] : false;
            options = _args28.length > 2 && _args28[2] !== undefined ? _args28[2] : {};
            silent = !!options.silent;
            if (!silent) setFerBusy(true);
            setFerError('');
            _context31.prev = 5;
            result = null;
            if (!isVideo) {
              _context31.next = 28;
              break;
            }
            videoEl = videoRef.current;
            if (!(!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth)) {
              _context31.next = 13;
              break;
            }
            if (!silent) {
              _context31.next = 12;
              break;
            }
            return _context31.abrupt("return");
          case 12:
            throw new Error('Camera warming up — wait 1 second and tap Capture again.');
          case 13:
            if (!window.FEREngine) {
              _context31.next = 25;
              break;
            }
            _context31.next = 16;
            return window.FEREngine.loadWeights('models/fer_weights.json');
          case 16:
            model = _context31.sent;
            if (!window.FEREngine.predictMultiView) {
              _context31.next = 23;
              break;
            }
            _context31.next = 20;
            return window.FEREngine.predictMultiView(videoEl, model, {
              includePreview: !silent,
              includePixels: !silent && mode === 'backend'
            });
          case 20:
            _context31.t0 = _context31.sent;
            _context31.next = 24;
            break;
          case 23:
            _context31.t0 = window.FEREngine.predictGrayscale48(window.FEREngine.imageElementToGrayscale48(videoEl), model);
          case 24:
            result = _context31.t0;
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
            _context31.next = 44;
            break;
          case 28:
            if (!(typeof dataUrlOrVideo === 'string')) {
              _context31.next = 44;
              break;
            }
            setFerPreviewUrl(dataUrlOrVideo);
            if (!window.FEREngine) {
              _context31.next = 36;
              break;
            }
            _context31.next = 33;
            return window.FEREngine.predictFromDataUrl(dataUrlOrVideo, 'models/fer_weights.json', {
              includePixels: !silent && mode === 'backend'
            });
          case 33:
            result = _context31.sent;
            _context31.next = 44;
            break;
          case 36:
            if (!(mode === 'backend')) {
              _context31.next = 44;
              break;
            }
            _context31.next = 39;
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
            res = _context31.sent;
            if (!res.ok) {
              _context31.next = 44;
              break;
            }
            _context31.next = 43;
            return res.json();
          case 43:
            result = _context31.sent;
          case 44:
            if (result) {
              _context31.next = 46;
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
            _context31.next = 54;
            break;
          case 51:
            _context31.prev = 51;
            _context31.t1 = _context31["catch"](5);
            if (!silent) setFerError(_context31.t1.message || 'FER analysis failed');
          case 54:
            _context31.prev = 54;
            if (!silent) setFerBusy(false);
            return _context31.finish(54);
          case 57:
          case "end":
            return _context31.stop();
        }
      }, _callee31, null, [[5, 51, 54, 57]]);
    }));
    return function (_x25) {
      return _ref57.apply(this, arguments);
    };
  }(), [mode, backendUrl, cameraFacing]);
  useEffect(function () {
    if (!showFerModal || !cameraActive || !liveScanActive) return;
    var cancelled = false;
    var timerId = null;
    var tick = function () {
      var _ref58 = _asyncToGenerator(_regeneratorRuntime().mark(function _callee32() {
        return _regeneratorRuntime().wrap(function _callee32$(_context32) {
          while (1) switch (_context32.prev = _context32.next) {
            case 0:
              if (!cancelled) {
                _context32.next = 2;
                break;
              }
              return _context32.abrupt("return");
            case 2:
              _context32.next = 4;
              return analyzeFerFromSource(null, true, {
                silent: true
              });
            case 4:
              if (!cancelled) timerId = setTimeout(tick, 900);
            case 5:
            case "end":
              return _context32.stop();
          }
        }, _callee32);
      }));
      return function tick() {
        return _ref58.apply(this, arguments);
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
  var testProviderConnection = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee33() {
    var def, modelMap, keyMap, key, _yield$provRes$json, _yield$provRes$json$c, res, h, provRes, serverHasKey, _data$choices2, _data$choices2$, _data$choices2$$messa, _data$choices3, _data$choices3$, _data$choices3$$messa, headers, _res2, data, reply;
    return _regeneratorRuntime().wrap(function _callee33$(_context33) {
      while (1) switch (_context33.prev = _context33.next) {
        case 0:
          setApiTestStatus({
            loading: true,
            ok: null,
            msg: 'Testing connection...'
          });
          _context33.prev = 1;
          def = FREE_PROVIDERS[tempApiProvider];
          modelMap = {
            pollinations: tempPollinationsModel,
            groq: tempGroqModel,
            openrouter: tempOpenrouterModel,
            opencode_zen: tempOpencodeZenModel
          };
          keyMap = {
            pollinations: '',
            groq: tempGroqKey,
            openrouter: tempOpenrouterKey,
            opencode_zen: tempOpencodeZenKey
          };
          key = (keyMap[def.id] || '').trim();
          if (!(def.requiresKey && !key && tempMode === 'direct')) {
            _context33.next = 9;
            break;
          }
          setApiTestStatus({
            loading: false,
            ok: false,
            msg: "Enter your ".concat(def.name, " API key first.")
          });
          return _context33.abrupt("return");
        case 9:
          if (!(tempMode === 'backend')) {
            _context33.next = 41;
            break;
          }
          _context33.next = 12;
          return fetch("".concat(tempBackendUrl, "/health"));
        case 12:
          res = _context33.sent;
          if (res.ok) {
            _context33.next = 15;
            break;
          }
          throw new Error("HTTP ".concat(res.status));
        case 15:
          _context33.next = 17;
          return res.json();
        case 17:
          h = _context33.sent;
          _context33.next = 20;
          return fetch("".concat(tempBackendUrl, "/providers"), {
            headers: getAuthHeaders({}, tempAuthToken)
          });
        case 20:
          provRes = _context33.sent;
          if (!(provRes.status === 401 || provRes.status === 403)) {
            _context33.next = 23;
            break;
          }
          throw new Error('Server requires valid APP_AUTH_TOKEN');
        case 23:
          if (!provRes.ok) {
            _context33.next = 36;
            break;
          }
          _context33.next = 26;
          return provRes.json();
        case 26:
          _context33.t3 = _yield$provRes$json = _context33.sent;
          _context33.t2 = _context33.t3 !== null;
          if (!_context33.t2) {
            _context33.next = 30;
            break;
          }
          _context33.t2 = _yield$provRes$json !== void 0;
        case 30:
          _context33.t1 = _context33.t2;
          if (!_context33.t1) {
            _context33.next = 33;
            break;
          }
          _context33.t1 = (_yield$provRes$json$c = _yield$provRes$json.configured) !== null && _yield$provRes$json$c !== void 0 && _yield$provRes$json$c[def.id];
        case 33:
          _context33.t0 = !!_context33.t1;
          _context33.next = 37;
          break;
        case 36:
          _context33.t0 = false;
        case 37:
          serverHasKey = _context33.t0;
          if (def.requiresKey && !key && !serverHasKey) {
            setApiTestStatus({
              loading: false,
              ok: true,
              msg: "Server OK, but enter ".concat(def.name, " API key or save it in .env.")
            });
          } else {
            setApiTestStatus({
              loading: false,
              ok: true,
              msg: "Connected (".concat(h.provider, ", FER ").concat(h.fer_ready ? 'ready' : 'off', ")")
            });
          }
          _context33.next = 54;
          break;
        case 41:
          headers = {
            'Content-Type': 'application/json'
          };
          if (key) headers.Authorization = "Bearer ".concat(key);
          if (def.id === 'openrouter') {
            headers['HTTP-Referer'] = window.location.origin || 'https://sofia.app';
            headers['X-Title'] = companionName || 'Sofia';
          }
          _context33.next = 46;
          return fetch(def.url, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({
              model: modelMap[def.id],
              messages: [{
                role: 'user',
                content: 'Say OK in 2 words.'
              }],
              max_tokens: 120
            })
          });
        case 46:
          _res2 = _context33.sent;
          if (_res2.ok) {
            _context33.next = 49;
            break;
          }
          throw new Error("HTTP ".concat(_res2.status));
        case 49:
          _context33.next = 51;
          return _res2.json();
        case 51:
          data = _context33.sent;
          reply = ((data === null || data === void 0 ? void 0 : (_data$choices2 = data.choices) === null || _data$choices2 === void 0 ? void 0 : (_data$choices2$ = _data$choices2[0]) === null || _data$choices2$ === void 0 ? void 0 : (_data$choices2$$messa = _data$choices2$.message) === null || _data$choices2$$messa === void 0 ? void 0 : _data$choices2$$messa.content) || (data === null || data === void 0 ? void 0 : (_data$choices3 = data.choices) === null || _data$choices3 === void 0 ? void 0 : (_data$choices3$ = _data$choices3[0]) === null || _data$choices3$ === void 0 ? void 0 : (_data$choices3$$messa = _data$choices3$.message) === null || _data$choices3$$messa === void 0 ? void 0 : _data$choices3$$messa.reasoning) || 'OK').slice(0, 48);
          setApiTestStatus({
            loading: false,
            ok: true,
            msg: "".concat(def.name, " OK: \"").concat(reply, "\"")
          });
        case 54:
          _context33.next = 59;
          break;
        case 56:
          _context33.prev = 56;
          _context33.t4 = _context33["catch"](1);
          setApiTestStatus({
            loading: false,
            ok: false,
            msg: "Error: ".concat(_context33.t4.message)
          });
        case 59:
        case "end":
          return _context33.stop();
      }
    }, _callee33, null, [[1, 56]]);
  })), [tempApiProvider, tempPollinationsModel, tempGroqModel, tempOpenrouterModel, tempOpencodeZenModel, tempGroqKey, tempOpenrouterKey, tempOpencodeZenKey, tempMode, tempBackendUrl]);
  var saveSettings = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee34() {
    return _regeneratorRuntime().wrap(function _callee34$(_context34) {
      while (1) switch (_context34.prev = _context34.next) {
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
            _context34.next = 43;
            break;
          }
          _context34.prev = 32;
          _context34.next = 35;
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
          _context34.next = 37;
          return fetchBackendState(tempBackendUrl);
        case 37:
          _context34.next = 39;
          return fetchBackendProviders(tempBackendUrl);
        case 39:
          _context34.next = 43;
          break;
        case 41:
          _context34.prev = 41;
          _context34.t0 = _context34["catch"](32);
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
          return _context34.stop();
      }
    }, _callee34, null, [[32, 41]]);
  })), [tempBackendUrl, tempApiProvider, tempThinkingMode, tempPollinationsModel, tempGroqKey, tempGroqModel, tempOpenrouterKey, tempOpenrouterModel, tempOpencodeZenKey, tempOpencodeZenModel, tempNvidiaKey, tempNvidiaModel, tempMode, tempTheme, currentMod, currentGenderMode, fetchBackendState, showToast]);
  var saveEditProfile = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee35() {
    var cleanPartnerName, cleanPartnerBio, cleanUserName, cleanUserBio, cleanAvatar, storageOk;
    return _regeneratorRuntime().wrap(function _callee35$(_context35) {
      while (1) switch (_context35.prev = _context35.next) {
        case 0:
          cleanPartnerName = (tempCompanionName || '').trim() || 'Sofia';
          cleanPartnerBio = (tempCompanionBio || '').trim();
          cleanUserName = (tempUserName || '').trim();
          cleanUserBio = (tempUserBio || '').trim();
          cleanAvatar = tempCompanionAvatar || 'sofia_avatar.jpg';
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
              localStorage.setItem('companionAvatar', 'sofia_avatar.jpg');
            } catch (inner) {}
          }
          syncDynamicAppIdentity(cleanPartnerName, cleanAvatar);
          if (!(mode === 'backend')) {
            _context35.next = 23;
            break;
          }
          _context35.prev = 14;
          _context35.next = 17;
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
          _context35.next = 19;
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
          _context35.next = 23;
          break;
        case 21:
          _context35.prev = 21;
          _context35.t0 = _context35["catch"](14);
        case 23:
          setShowEditProfile(false);
          showToast(storageOk ? "Updated identity to ".concat(cleanPartnerName) : 'Profile updated (photo too large for local storage)');
        case 25:
        case "end":
          return _context35.stop();
      }
    }, _callee35, null, [[14, 21]]);
  })), [tempUserName, tempUserBio, tempCompanionName, tempCompanionBio, tempCompanionAvatar, mode, backendUrl, showToast]);
  var handleReset = useCallback(_asyncToGenerator(_regeneratorRuntime().mark(function _callee36() {
    var blank, defaultMems;
    return _regeneratorRuntime().wrap(function _callee36$(_context36) {
      while (1) switch (_context36.prev = _context36.next) {
        case 0:
          if (window.confirm('Reset conversation and bond progress?')) {
            _context36.next = 2;
            break;
          }
          return _context36.abrupt("return");
        case 2:
          Object.values(typingIntervals.current).forEach(function (id) {
            return clearInterval(id);
          });
          typingIntervals.current = {};
          if (!(mode === 'backend')) {
            _context36.next = 12;
            break;
          }
          _context36.prev = 5;
          _context36.next = 8;
          return fetch("".concat(backendUrl, "/reset"), {
            method: 'POST',
            headers: getAuthHeaders()
          });
        case 8:
          _context36.next = 12;
          break;
        case 10:
          _context36.prev = 10;
          _context36.t0 = _context36["catch"](5);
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
          return _context36.stop();
      }
    }, _callee36, null, [[5, 10]]);
  })), [mode, backendUrl, showToast, fetchProfile, fetchBackendState]);
  var intimacyInfo = useMemo(function () {
    var pts = localState.affection || 0;
    if (pts < 150) return {
      name: 'Sweethearts',
      nextMin: 0,
      nextMax: 150,
      color: 'from-rose-400 to-pink-500'
    };
    if (pts < 500) return {
      name: 'Close & Cozy',
      nextMin: 150,
      nextMax: 500,
      color: 'from-pink-500 to-rose-500'
    };
    if (pts < 2000) return {
      name: 'Head Over Heels',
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
  return React.createElement("div", {
    className: "flex w-full overflow-hidden font-body app-shell-height",
    style: {
      paddingTop: 'env(safe-area-inset-top, 0px)'
    }
  }, React.createElement(ToastBanner, {
    toast: toastMsg,
    onDismiss: function onDismiss() {
      return setToastMsg('');
    }
  }), sidebarOpen && React.createElement("div", {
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
    onOpenMascotGallery: function onOpenMascotGallery() {
      setSidebarOpen(false);
      setShowMascotGallery(true);
    }
  }), React.createElement("main", {
    className: "flex-1 flex flex-col h-full relative z-10 min-w-0"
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
    ferResult: ferResult,
    moodLabel: MOOD_STATES[moodVal].label,
    onOpenFer: function onOpenFer() {
      return setShowFerModal(true);
    },
    onOpenGift: function onOpenGift() {
      return setShowGiftModal(true);
    },
    onStartCall: callSession.startCall,
    onOpenSettings: function onOpenSettings() {
      return setShowSettingsModal(true);
    }
  }), React.createElement("div", {
    className: "flex-1 relative overflow-hidden flex flex-col"
  }, React.createElement("div", {
    ref: chatContainerRef,
    role: "log",
    "aria-live": "polite",
    "aria-label": "Conversation",
    onScroll: function onScroll(e) {
      var el = e.currentTarget;
      setShowScrollBottom(el.scrollHeight - el.scrollTop - el.clientHeight > 120);
    },
    className: "flex-1 overflow-y-auto overscroll-contain px-3 sm:px-6 pt-4 pb-3 space-y-2.5 max-w-3xl w-full mx-auto"
  }, messages.map(function (msg, idx) {
    var prev = idx > 0 ? messages[idx - 1] : null;
    var isConsecutive = !!prev && prev.role === msg.role && new Date(msg.timestamp) - new Date(prev.timestamp) < 120000;
    return React.createElement(ChatMessageBubble, {
      key: msg.id,
      msg: msg,
      isConsecutive: isConsecutive,
      companionAvatar: companionAvatar,
      companionName: companionName,
      userName: userName,
      onOpenLightbox: setActiveLightboxImage
    });
  }), messages.length <= 1 && React.createElement(QuickStarters, {
    providerName: mode === 'tiny_local' ? (tinyAiStatus === null || tinyAiStatus === void 0 ? void 0 : tinyAiStatus.name) || 'Tiny AI' : mode === 'local' ? 'Offline Rules' : activeProviderCfg.name,
    onSelect: handleSendMessage
  }), isTyping && React.createElement("div", {
    className: "flex gap-2.5 items-center mt-2"
  }, React.createElement("div", {
    className: "w-8 h-8 rounded-full overflow-hidden border border-pastelPink-200 dark:border-plum-700 shrink-0"
  }, React.createElement("img", {
    src: companionAvatar,
    alt: "",
    className: "w-full h-full object-cover"
  })), React.createElement("div", {
    className: "bubble-ai rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5",
    "aria-label": "".concat(companionName, " is typing")
  }, React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-pastelPink-500 dark:bg-plum-400 typing-dot"
  }), React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-pastelPink-500 dark:bg-plum-400 typing-dot"
  }), React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-pastelPink-500 dark:bg-plum-400 typing-dot"
  })))), showScrollBottom && React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setShowScrollBottom(false);
      scrollToBottom(true);
    },
    "aria-label": "Scroll to latest message",
    className: "touch-target absolute bottom-3 right-4 z-20 rounded-full surface-modal flex items-center justify-center text-pastelPink-600 dark:text-plum-200 btn-press"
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
  })), React.createElement(ChibiMascot, {
    enabled: mascotEnabled,
    characterId: mascotCharacterId,
    size: mascotSize,
    boredomMs: mascotBoredomMs,
    mascotEvent: mascotEvent,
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
    callStatus: callSession.callStatus,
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
    onToggleMute: callSession.toggleMute,
    onToggleSpeaker: callSession.toggleSpeaker,
    onToggleVideo: callSession.toggleVideo,
    onSendCallText: callSession.sendCallUtterance,
    onEndCall: callSession.endCall
  }), React.createElement(MascotGalleryModal, {
    isOpen: showMascotGallery,
    onClose: function onClose() {
      return setShowMascotGallery(false);
    },
    selectedId: mascotCharacterId,
    onSelectCharacter: onChangeMascotCharacter,
    customImages: customMascotImages,
    onUploadImage: handleUploadMascotImage,
    onClearImage: handleClearMascotImage,
    customModelName: customModelName,
    onImportModel: handleImportMascotModel,
    onClearModel: handleClearMascotModel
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
    var _this5;
    _classCallCheck(this, UIErrorBoundary);
    _this5 = _super.call(this, props);
    _this5.state = {
      hasError: false,
      errMsg: ''
    };
    return _this5;
  }
  _createClass(UIErrorBoundary, [{
    key: "render",
    value: function render() {
      var _this6 = this;
      if (this.state.hasError) {
        return React.createElement("div", {
          className: "min-h-screen flex items-center justify-center p-6 text-center bg-cream-50 dark:bg-plum-950 text-slate-900 dark:text-white"
        }, React.createElement("div", {
          className: "surface-modal max-w-sm w-full rounded-3xl p-6 space-y-4"
        }, React.createElement("h2", {
          className: "font-heading font-bold text-lg"
        }, "Something went wrong"), React.createElement("p", {
          className: "text-xs opacity-80 break-words"
        }, this.state.errMsg), React.createElement("button", {
          type: "button",
          onClick: function onClick() {
            return _this6.setState({
              hasError: false,
              errMsg: ''
            });
          },
          className: "w-full min-h-[44px] rounded-xl bg-pastelPink-500 text-white text-xs font-bold"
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