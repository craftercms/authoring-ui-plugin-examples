function isPlainObject(value) {
	if (value === null || typeof value !== 'object') return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}

function canSet(object, key) {
	const property = Object.getOwnPropertyDescriptor(object, key);
	return property ? Boolean(property.writable || property.set) : Object.isExtensible(object);
}


function pluginExportOf(entry) {
	return entry.plugin !== undefined && entry.plugin !== null ? entry.plugin : entry.default;
}


function stampEntry(entry, build) {
	const loaded = pluginExportOf(entry);
	const stamped = applyBuildInfo(loaded, build);
	return {
		plugin: entry.plugin === loaded ? stamped : entry.plugin,
		default: entry.default === loaded ? stamped : entry.default
	};
}


function applyBuildInfo(descriptor, build) {
	if (!isPlainObject(descriptor)) return descriptor;
	const updates = build.pluginId ? { build, id: build.pluginId } : { build };
	const target = Object.keys(updates).every((key) => canSet(descriptor, key)) ? descriptor : { ...descriptor };
	return Object.assign(target, updates);
}

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol */


function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

const modules = new Map();


function readShared(specifier) {
	if (modules.has(specifier)) return modules.get(specifier);

	const registry = globalThis.craftercms && globalThis.craftercms.modules;
	if (!registry) {
		throw new Error(
			'This plugin was built with @craftercms/vite-plugin-studio and needs a Studio that provides craftercms.modules (CrafterCMS 5+).'
		);
	}
	const found = registry.get(specifier);
	if (!found) throw new Error('This Studio does not provide "' + specifier + '" to plugins (craftercms.modules).');
	modules.set(specifier, found);
	return found;
}

const __module$h = readShared("react/jsx-runtime");
'default' in __module$h ? __module$h.default : __module$h;
const jsx$1 = __module$h["jsx"];
const jsxs = __module$h["jsxs"];

const __module$g = readShared("react");
'default' in __module$g ? __module$g.default : __module$g;
const useCallback = __module$g["useCallback"];
const useEffect = __module$g["useEffect"];
const useMemo = __module$g["useMemo"];
const useState = __module$g["useState"];

const __module$f = readShared("@mui/material/Alert");
var Alert = 'default' in __module$f ? __module$f.default : __module$f;

const __module$e = readShared("@mui/material/Box");
var Box = 'default' in __module$e ? __module$e.default : __module$e;

const __module$d = readShared("@mui/material/Card");
var Card = 'default' in __module$d ? __module$d.default : __module$d;

const __module$c = readShared("@mui/material/CardContent");
var CardContent = 'default' in __module$c ? __module$c.default : __module$c;

const __module$b = readShared("@mui/material/CardMedia");
var CardMedia = 'default' in __module$b ? __module$b.default : __module$b;

const __module$a = readShared("@mui/material/Stack");
var Stack = 'default' in __module$a ? __module$a.default : __module$a;

const __module$9 = readShared("@mui/material/Typography");
var Typography = 'default' in __module$9 ? __module$9.default : __module$9;

const __module$8 = readShared("@mui/material/Tooltip");
var Tooltip = 'default' in __module$8 ? __module$8.default : __module$8;

const __module$7 = readShared("@mui/material/IconButton");
var IconButton = 'default' in __module$7 ? __module$7.default : __module$7;

const __module$6 = readShared("@mui/material/utils");
'default' in __module$6 ? __module$6.default : __module$6;
const createSvgIcon = __module$6["createSvgIcon"];

const __module$5 = readShared("react/jsx-runtime");
'default' in __module$5 ? __module$5.default : __module$5;
const jsx = __module$5["jsx"];

var DeleteOutlineOutlinedIcon = createSvgIcon(/*#__PURE__*/jsx("path", {
  d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z"
}), 'DeleteOutlineOutlined');

var VisibilityOutlinedIcon = createSvgIcon(/*#__PURE__*/jsx("path", {
  d: "M12 6c3.79 0 7.17 2.13 8.82 5.5C19.17 14.87 15.79 17 12 17s-7.17-2.13-8.82-5.5C4.83 8.13 8.21 6 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4m0 5c1.38 0 2.5 1.12 2.5 2.5S13.38 14 12 14s-2.5-1.12-2.5-2.5S10.62 9 12 9m0-2c-2.48 0-4.5 2.02-4.5 4.5S9.52 16 12 16s4.5-2.02 4.5-4.5S14.48 7 12 7"
}), 'VisibilityOutlined');

var CachedOutlinedIcon = createSvgIcon(/*#__PURE__*/jsx("path", {
  d: "m19 8-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4z"
}), 'CachedOutlined');

const __module$4 = readShared("@mui/material/ListItemIcon");
var ListItemIcon = 'default' in __module$4 ? __module$4.default : __module$4;

const __module$3 = readShared("@mui/material/MenuItem");
var MenuItem = 'default' in __module$3 ? __module$3.default : __module$3;

const __module$2 = readShared("@mui/material/ListItemText");
var ListItemText = 'default' in __module$2 ? __module$2.default : __module$2;

const __module$1 = readShared("@mui/material/Button");
var Button = 'default' in __module$1 ? __module$1.default : __module$1;

const __module = readShared("@mui/material");
'default' in __module ? __module.default : __module;
const MenuList = __module["MenuList"];

function findApodInstance(dataSources) {
    var _a, _b;
    var instances = (_a = dataSources === null || dataSources === void 0 ? void 0 : dataSources.instances) !== null && _a !== void 0 ? _a : [];
    for (var _i = 0, instances_1 = instances; _i < instances_1.length; _i++) {
        var resolved = instances_1[_i];
        var instance = resolved === null || resolved === void 0 ? void 0 : resolved.instance;
        if (!instance)
            continue;
        var interfaces = (_b = instance.interfaces) !== null && _b !== void 0 ? _b : [];
        if (interfaces.includes('apod-image')) {
            return instance;
        }
    }
    return null;
}
function retrieveFromInstance(instance, context) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            if (typeof instance.list === 'function') {
                return [2 /*return*/, instance.list(context)];
            }
            throw new Error('Bound data source does not expose list() method.');
        });
    });
}
/**
 * FE2 control: asks the bound apod-image DS for today's picture and displays it.
 * Field value is a JSON string of the APOD payload (empty when unset).
 */
function ApodControl(props) {
    var _this = this;
    var _a, _b, _c, _d, _e;
    var value = props.value, setValue = props.setValue, field = props.field, readonly = props.readonly, dataSources = props.dataSources;
    var id = "fe2-plugin-control-apod-".concat((_a = field === null || field === void 0 ? void 0 : field.id) !== null && _a !== void 0 ? _a : 'field');
    var _f = useState(value), preview = _f[0], setPreview = _f[1];
    var _g = useState(false), loading = _g[0], setLoading = _g[1];
    var _h = useState(null), error = _h[0], setError = _h[1];
    useEffect(function () {
        setPreview(value);
    }, [value]);
    var instance = useMemo(function () { return findApodInstance(dataSources); }, [dataSources]);
    var dsStatus = (_b = dataSources === null || dataSources === void 0 ? void 0 : dataSources.status) !== null && _b !== void 0 ? _b : 'idle';
    var dsReady = dsStatus === 'ready' || dsStatus === 'idle';
    var fetchApod = useCallback(function () { return __awaiter(_this, void 0, void 0, function () {
        var resource, apod, err_1;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!instance) {
                        setError('No apod-image data source is bound to this field. Update the content type definition to add options to this control.');
                        return [2 /*return*/];
                    }
                    setLoading(true);
                    setError(null);
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, retrieveFromInstance(instance, (_a = dataSources === null || dataSources === void 0 ? void 0 : dataSources.context) !== null && _a !== void 0 ? _a : null)];
                case 2:
                    resource = _c.sent();
                    apod = (_b = resource === null || resource === void 0 ? void 0 : resource[0]) === null || _b === void 0 ? void 0 : _b.apod;
                    setPreview(apod);
                    setValue(apod);
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _c.sent();
                    console.error('APOD fetch failed.', err_1);
                    setError(err_1 instanceof Error ? err_1.message : String(err_1));
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [instance, setValue, dataSources === null || dataSources === void 0 ? void 0 : dataSources.context]);
    var clearValue = useCallback(function () {
        setPreview(null);
        setValue(null);
        setError(null);
    }, [setValue]);
    var FormsEngineField = (_e = (_d = (_c = globalThis.craftercms) === null || _c === void 0 ? void 0 : _c.formsEngine) === null || _d === void 0 ? void 0 : _d.controls) === null || _e === void 0 ? void 0 : _e.FormsEngineField;
    if (!FormsEngineField) {
        return null;
    }
    // WordPress APOD: `url` is the article page; the image file is `hdurl`.
    var mediaUrl = (preview === null || preview === void 0 ? void 0 : preview.hdurl) || (preview === null || preview === void 0 ? void 0 : preview.url);
    return (jsxs(Stack, { spacing: 1.5, id: id, children: [!instance && dsReady && (jsx$1(Alert, { severity: "warning", children: "Bind an Astronomy Picture of the Day data source (interface apod-image) on this field to fetch the picture of the day." })), error && (jsx$1(Alert, { severity: "error", onClose: function () { return setError(null); }, children: error })), !preview && (jsx$1(Box, { sx: {
                    p: 1,
                    gap: 1,
                    py: 0.5,
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    color: 'primary.main',
                    justifyContent: 'center'
                }, children: jsx$1(MenuList, { children: jsxs(MenuItem, { component: Button, variant: "text", loading: loading, onClick: fetchApod, disabled: Boolean(readonly) || loading || !instance, sx: { flexDirection: 'column', justifyContent: 'center' }, children: [jsx$1(ListItemIcon, { sx: { mr: 0, color: 'inherit' }, children: jsx$1(CachedOutlinedIcon, {}) }), jsx$1(ListItemText, { children: jsx$1(Typography, { children: "Fetch Astronomy Picture of the Day" }) })] }) }) })), preview && (jsxs(Card, { sx: { display: 'flex' }, children: [mediaUrl && (jsx$1(CardMedia, { component: "img", sx: { width: '40%' }, image: mediaUrl, alt: preview.title || 'Astronomy Picture of the Day' })), jsx$1(Box, { sx: { display: 'flex', flexDirection: 'column' }, children: jsxs(CardContent, { sx: { flex: '1 0 auto' }, children: [jsx$1(Typography, { component: "div", variant: "body1", marginBottom: 1, children: preview.title || 'Astronomy Picture of the Day' }), preview.date && (jsxs(Typography, { variant: "caption", color: "text.secondary", display: "block", gutterBottom: true, children: [preview.date, preview.copyright ? " \u00B7 \u00A9 ".concat(preview.copyright) : ''] })), preview.explanation && (jsx$1(Typography, { variant: "body2", color: "text.secondary", children: preview.explanation })), jsxs(Box, { sx: { mt: 1 }, children: [preview && !readonly && (jsx$1(Tooltip, { title: "Refresh Astronomy Picture of the Day", children: jsx$1(IconButton, { size: "small", onClick: fetchApod, disabled: Boolean(readonly) || loading || !instance, children: jsx$1(CachedOutlinedIcon, {}) }) })), preview.hdurl && (jsx$1(Tooltip, { title: "HD image", children: jsx$1(IconButton, { size: "small", onClick: function () {
                                                    if (preview.hdurl) {
                                                        window.open(preview.hdurl, '_blank');
                                                    }
                                                }, children: jsx$1(VisibilityOutlinedIcon, {}) }) })), preview && !readonly && (jsx$1(Tooltip, { title: "Clear", children: jsx$1(IconButton, { size: "small", onClick: clearValue, disabled: readonly, children: jsx$1(DeleteOutlineOutlinedIcon, {}) }) }))] })] }) })] }))] }));
}

/**
 * FE2 control plugin — NASA Astronomy Picture of the Day (APOD).
 *
 * Locator (form-definition): pluginId=org.craftercms.examples type=control name=apod filename=index.js
 * Asset path: /static-assets/plugins/org/craftercms/examples/control/apod/index.js
 */
var plugin = {
    /** Runtime registry identity — not the same as form-definition locator `pluginId`. */
    id: 'org.craftercms.examples.control',
    controls: {
        /** Key must equal field.type */
        apod: {
            Component: ApodControl,
            dataSourceBindings: [{ propertyName: 'datasource', interfaces: ['apod-image'], selection: 'single' }],
            valueRetriever: function (value) {
                if (value == null || value === '')
                    return null;
                if (typeof value === 'object')
                    return value;
                var text = String(value).trim();
                if (!text)
                    return null;
                try {
                    return JSON.parse(text);
                }
                catch (_a) {
                    // Legacy / plain URL storage
                    return { url: text, title: text, date: '', explanation: '' };
                }
            },
            valueSerializer: function (value) {
                var _a, _b, _c, _d, _e, _f, _g, _h;
                var apod = value;
                if (!apod || typeof apod !== 'object')
                    return '';
                return JSON.stringify({
                    date: (_a = apod.date) !== null && _a !== void 0 ? _a : '',
                    title: (_b = apod.title) !== null && _b !== void 0 ? _b : '',
                    explanation: (_c = apod.explanation) !== null && _c !== void 0 ? _c : '',
                    url: (_d = apod.url) !== null && _d !== void 0 ? _d : '',
                    hdurl: (_e = apod.hdurl) !== null && _e !== void 0 ? _e : '',
                    copyright: (_f = apod.copyright) !== null && _f !== void 0 ? _f : '',
                    thumbnail_url: (_g = apod.thumbnail_url) !== null && _g !== void 0 ? _g : '',
                    service_version: (_h = apod.service_version) !== null && _h !== void 0 ? _h : ''
                });
            }
        }
    }
};

const __stamped = stampEntry({ default: plugin }, {"pluginId":"org.craftercms.examples","pluginVersion":"1.0.0","crafterCmsVersions":[{"major":5,"minor":0,"patch":0}],"studioUi":"6.0.0-alpha.0","productVersions":["5.0"]});
var apodControlPlugin = __stamped.default;

export { apodControlPlugin as default };
