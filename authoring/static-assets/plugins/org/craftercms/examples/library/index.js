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

var en = {
	"org.craftercms.examples.sitesView.noContentTypesMessage": "There are no content types",
	"org.craftercms.examples.sitesView.numOfContentTypesMessage": "There {total, plural, one {is one content type} other {are {total} content types}}",
	"org.craftercms.examples.sitesView.numOfProjectsMessage": "You have {total, plural, one {one project} other {{total} projects}}",
	"org.craftercms.examples.vanilla.exampleTranslations": "Hello. This text is internationalized.",
	"org.craftercms.examples.vanilla.myProjects": "My Projects",
	"org.craftercms.examples.vanilla.viewProjects": "View my projects"
};

var es = {
	"org.craftercms.examples.sitesView.noContentTypesMessage": "No hay tipos de contenido",
	"org.craftercms.examples.sitesView.numOfContentTypesMessage": "Hay {total, plural, one {un tipo de contenido} other {{total} tipos de contenido}}",
	"org.craftercms.examples.sitesView.numOfProjectsMessage": "Hay {total, plural, one {un proyecto} other {{total} proyectos}}",
	"org.craftercms.examples.vanilla.exampleTranslations": "Hola. Este text esta traducido.",
	"org.craftercms.examples.vanilla.myProjects": "Mis Proyectos",
	"org.craftercms.examples.vanilla.viewProjects": "Ver mis proyectos"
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

const __module$j = readShared("react/jsx-runtime");
'default' in __module$j ? __module$j.default : __module$j;
const jsx$1 = __module$j["jsx"];

const __module$i = readShared("react-intl");
'default' in __module$i ? __module$i.default : __module$i;
const useIntl = __module$i["useIntl"];

const __module$h = readShared("@craftercms/studio-ui/components/ToolsPanelListItemButton");
var ToolsPanelListItemButton = 'default' in __module$h ? __module$h.default : __module$h;

const __module$g = readShared("@craftercms/studio-ui/state/actions/dialogs");
'default' in __module$g ? __module$g.default : __module$g;
const showWidgetDialog = __module$g["showWidgetDialog"];

const __module$f = readShared("react-redux");
'default' in __module$f ? __module$f.default : __module$f;
const useDispatch = __module$f["useDispatch"];

function ViewProjectsPanelButton() {
    var formatMessage = useIntl().formatMessage;
    var dispatch = useDispatch();
    return (jsx$1(ToolsPanelListItemButton, { icon: { id: '@mui/icons-material/AutoAwesomeMotionOutlined' }, onClick: function () {
            return dispatch(showWidgetDialog({
                title: formatMessage({
                    id: 'org.craftercms.examples.vanilla.myProjects',
                    defaultMessage: 'My Projects'
                }),
                widget: {
                    id: 'org.craftercms.examples.projectsView'
                }
            }));
        }, title: formatMessage({
            id: 'org.craftercms.examples.vanilla.viewProjects',
            defaultMessage: 'View my projects'
        }) }));
}

const __module$e = readShared("@emotion/css/create-instance");
var createEmotion = 'default' in __module$e ? __module$e.default : __module$e;

const __module$d = readShared("@craftercms/studio-ui/state/actions/system");
'default' in __module$d ? __module$d.default : __module$d;
const showSystemNotification = __module$d["showSystemNotification"];

const __module$c = readShared("react-intl");
'default' in __module$c ? __module$c.default : __module$c;
const defineMessages = __module$c["defineMessages"];

var messages = defineMessages({
    systemNotification: {
        id: 'org.craftercms.examples.vanilla.exampleTranslations',
        defaultMessage: 'Hello. This text is internationalized.'
    }
});
var Vanilla = {
    main: function (_a) {
        var _b;
        var craftercms = _a.craftercms, element = _a.element, configuration = _a.configuration;
        var _c = createEmotion({ key: 'vanilla_component' }), css = _c.css, flush = _c.flush;
        var store = craftercms.getStore();
        var className = css({
            margin: '.5em',
            padding: '.5em',
            border: '2px solid #000',
            textAlign: 'center',
            color: (_b = configuration.fontColor) !== null && _b !== void 0 ? _b : 'green'
        });
        var user = store.getState().user.username;
        var button = document.createElement('button');
        button.innerText = 'Click for snack';
        button.style.margin = '10px auto 0';
        button.style.display = 'block';
        button.onclick = function () {
            store.dispatch(showSystemNotification({
                message: craftercms.utils.i18n.getCurrentIntl().formatMessage(messages.systemNotification)
            }));
        };
        element.classList.add(className);
        element.innerHTML = "Hello from vanilla component, ".concat(user, ".");
        element.appendChild(button);
        return function () {
            // Component destruction logic
            flush();
        };
    }
};

const __module$b = readShared("react/jsx-runtime");
'default' in __module$b ? __module$b.default : __module$b;
const jsx = __module$b["jsx"];
const jsxs = __module$b["jsxs"];

const __module$a = readShared("react");
'default' in __module$a ? __module$a.default : __module$a;
const useEffect = __module$a["useEffect"];
const useState$1 = __module$a["useState"];

const __module$9 = readShared("@mui/material");
'default' in __module$9 ? __module$9.default : __module$9;
const Box$2 = __module$9["Box"];
const Grid = __module$9["Grid"];
const Typography$1 = __module$9["Typography"];

const __module$8 = readShared("@craftercms/studio-ui/services/sites");
'default' in __module$8 ? __module$8.default : __module$8;
const fetchAll = __module$8["fetchAll"];

const __module$7 = readShared("@craftercms/studio-ui");
'default' in __module$7 ? __module$7.default : __module$7;
const LoadingState$1 = __module$7["LoadingState"];
const SiteCard = __module$7["SiteCard"];

const __module$6 = readShared("react-intl");
'default' in __module$6 ? __module$6.default : __module$6;
const FormattedMessage = __module$6["FormattedMessage"];

function ProjectsView(props) {
    var _a = useState$1(), sites = _a[0], setSites = _a[1];
    useEffect(function () {
        var subscription = fetchAll().subscribe(function (sites) { return setSites(sites); });
        return function () { return subscription.unsubscribe(); };
    }, []);
    if (!sites) {
        return jsx(LoadingState$1, {});
    }
    return (jsxs(Box$2, { sx: { p: 1 }, children: [jsx(Grid, { container: true, spacing: 2, children: sites.map(function (site) { return (jsx(Grid, { children: jsx(SiteCard, { site: site, onSiteClick: function () { return undefined; }, onDeleteSiteClick: null, onEditSiteClick: null, onPublishButtonClick: null, onDuplicateSiteClick: null }) }, site.id)); }) }), jsx(Typography$1, { variant: "body2", textAlign: "center", children: jsx(FormattedMessage, { id: "org.craftercms.examples.sitesView.numOfProjectsMessage", defaultMessage: "You have {total, plural, one {one project} other {{total} projects}}", values: { total: sites.total } }) })] }));
}

const __module$5 = readShared("react");
'default' in __module$5 ? __module$5.default : __module$5;
const useId = __module$5["useId"];
const useState = __module$5["useState"];

const __module$4 = readShared("@mui/material");
'default' in __module$4 ? __module$4.default : __module$4;
const Box$1 = __module$4["Box"];

const __module$3 = readShared("@craftercms/studio-ui");
'default' in __module$3 ? __module$3.default : __module$3;
const PathNavigatorTree = __module$3["PathNavigatorTree"];
const PathSelector = __module$3["PathSelector"];

function PathExploringView(props) {
    var _a = useState(''), path = _a[0], setPath = _a[1];
    var id = useId();
    return (jsxs(Box$1, { sx: { p: 1, minHeight: '30vh' }, children: [jsx(PathSelector, { value: path, disabled: false, onPathSelected: setPath, stripXmlIndex: false }), path && jsx(PathNavigatorTree, { id: "".concat(id, "_").concat(path), label: "Explorer", rootPath: path, initialCollapsed: false })] }));
}

const __module$2 = readShared("@mui/material");
'default' in __module$2 ? __module$2.default : __module$2;
const Box = __module$2["Box"];
const List = __module$2["List"];
const ListItem = __module$2["ListItem"];
const ListItemText = __module$2["ListItemText"];
const Typography = __module$2["Typography"];

const __module$1 = readShared("@craftercms/studio-ui");
'default' in __module$1 ? __module$1.default : __module$1;
const LoadingState = __module$1["LoadingState"];

const __module = readShared("@craftercms/studio-ui/hooks/useContentTypeList");
var useContentTypeList = 'default' in __module ? __module.default : __module;

function ContentTypesView(props) {
    /**
     * You could also...
     * - `useContentTypes()` to get the content types as a lookup table of content types indexed by their id.
     * - Fetch them "manually":
     *      import { fetchContentTypes } from '@craftercms/studio-ui/services/contentTypes';
     *      import { ContentType } from '@craftercms/studio-ui';
     *      const [contentTypes, setContentTypes] = useState<ContentType[]>();
     *      fetchContentTypes().subscribe((contentTypes) => setContentTypes(contentTypes))
     * */
    var contentTypes = useContentTypeList();
    if (!contentTypes) {
        return jsx(LoadingState, {});
    }
    var numOfTypes = contentTypes.length;
    return (jsxs(Box, { sx: { p: 1 }, children: [jsx(List, { children: contentTypes.map(function (contentType) { return (jsx(ListItem, { children: jsx(ListItemText, { primary: contentType.name }) }, contentType.id)); }) }), jsx(Typography, { variant: "body2", textAlign: "center", children: numOfTypes ? (jsx(FormattedMessage, { id: "org.craftercms.examples.sitesView.numOfContentTypesMessage", defaultMessage: "There {total, plural, one {is one content type} other {are {total} content types}}", values: { total: numOfTypes } })) : (jsx(FormattedMessage, { id: "org.craftercms.examples.sitesView.noContentTypesMessage", defaultMessage: "There are no content types" })) })] }));
}

var plugin = {
    id: 'org.craftercms.examples.componentLibrary',
    locales: {
        en: en,
        es: es
    },
    widgets: {
        'org.craftercms.examples.vanilla': Vanilla,
        'org.craftercms.examples.projectsView': ProjectsView,
        'org.craftercms.examples.contentTypesView': ContentTypesView,
        'org.craftercms.examples.pathExploringView': PathExploringView,
        'org.craftercms.examples.viewProjectsPanelButton': ViewProjectsPanelButton
    },
    scripts: [
    // Below are examples of how to load scripts into the Studio runtime
    // {
    //   src: 'https://code.jquery.com/jquery-3.5.1.min.js',
    //   integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    //   crossorigin: 'anonymous'
    // },
    // 'script.js'
    ],
    stylesheets: [
    // Examples of how to load stylesheets into the Studio runtime
    // 'index.css'
    ]
};

const __stamped = stampEntry({ default: plugin }, {"pluginId":"org.craftercms.examples","pluginVersion":"1.0.0","crafterCmsVersions":[{"major":5,"minor":0,"patch":0}],"studioUi":"6.0.0-alpha.0","productVersions":["5.0"]});
var index = __stamped.default;

export { ContentTypesView, PathExploringView, ProjectsView, Vanilla, ViewProjectsPanelButton, index as default };
