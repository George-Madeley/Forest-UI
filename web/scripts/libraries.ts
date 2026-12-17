import { join } from "path";

/**
 * A library documented on the docs site, with its generated API reference.
 */
export interface DocsLibraryConfig {
  /**
   * Prefix of the generated files and exports, e.g. `forestUi` for
   * `src/gen/api/forestUiApiIndex.ts` and `forestUiApiSymbols`.
   */
  id: string;
  /**
   * Package name used in import examples, e.g. `@forest/ui`.
   */
  packageName: string;
  /**
   * Absolute path to the library's `src` folder.
   */
  srcDir: string;
  /**
   * Route of the library's docs, e.g. `/docs/forest-ui`. Guide pages live at
   * `<docsRoute>/<name>` or `<docsRoute>/<category>/<Name>`, and API pages at
   * `<docsRoute>/api`.
   */
  docsRoute: string;
  /**
   * Library paths (relative to `src`, without extension) documented by a docs
   * page in addition to the default `<category>/<Name>` match.
   */
  extraSources: Record<string, string[]>;
  /**
   * The library's first release. Every release after it has a migration
   * guide at `<docsRoute>/migration/<version>`; without it, the library has
   * none.
   */
  firstRelease?: string;
}

/**
 * Returns the libraries whose API reference is generated.
 *
 * @param workspaceRoot - Absolute path to the repository root.
 * @returns Library configs.
 */
export function getDocsLibraries(workspaceRoot: string): DocsLibraryConfig[] {
  return [
    {
      id: "forestUi",
      packageName: "@forest/ui",
      srcDir: join(workspaceRoot, "packages", "forest-ui", "src"),
      docsRoute: "/docs/forest-ui",
      firstRelease: "1.0.0",
      extraSources: {
        "/docs/forest-ui/components/DashboardLayout": [
          "components/DashboardItem",
          "components/DashboardList",
          "contexts/dashboardContext",
          "hooks/useDashboard",
        ],
        "/docs/forest-ui/components/Icons": ["icons", "types/icon"],
        "/docs/forest-ui/dialogs/Dialogs": [
          "providers/DialogsProvider",
          "contexts/dialogsContext",
          "hooks/useDialogs",
          "types/dialogs",
        ],
        "/docs/forest-ui/dialogs/AlertDialog": ["components/AlertDialog"],
        "/docs/forest-ui/dialogs/ConfirmDialog": ["components/ConfirmDialog"],
        "/docs/forest-ui/dialogs/EditorDialog": ["components/EditorDialog"],
        "/docs/forest-ui/dialogs/ProgressDialog": ["components/ProgressDialog"],
        "/docs/forest-ui/dialogs/PromptDialog": ["components/PromptDialog"],
        "/docs/forest-ui/fields/ChipsField": ["components/ChipsField"],
        "/docs/forest-ui/fields/CoordinateField": [
          "components/CoordinateField",
          "components/CoordinateDdmField",
          "components/CoordinateDecimalField",
          "components/CoordinateDmsField",
          "utils/coordinates",
        ],
        "/docs/forest-ui/fields/IpAddressField": ["components/IpAddressField"],
        "/docs/forest-ui/fields/MacAddressField": [
          "components/MacAddressField",
        ],
        "/docs/forest-ui/fields/OtpField": ["components/OtpField"],
        "/docs/forest-ui/fields/PasswordField": ["components/PasswordField"],
        "/docs/forest-ui/fields/PhoneField": ["components/PhoneField"],
        "/docs/forest-ui/fields/WeekdayPicker": ["components/WeekdayPicker"],
        "/docs/forest-ui/hooks/useLocalStorage": [
          "hooks/useStorage",
          "types/serializable",
        ],
        "/docs/forest-ui/hooks/useSelectorContext": [
          "contexts/createSelectorContext",
        ],
        "/docs/forest-ui/modules/app": [
          "providers/AppProvider",
          "providers/RouterProvider",
          "contexts/routerContext",
          "contexts/sessionContext",
          "contexts/authenticationContext",
          "contexts/windowContext",
          "hooks/useRouter",
          "hooks/useSession",
          "hooks/useAuthentication",
          "components/Link",
          "types/router",
        ],
        "/docs/forest-ui/modules/blocker": [
          "providers/BlockerProvider",
          "contexts/blockerContext",
          "hooks/useBlocker",
        ],
        "/docs/forest-ui/modules/download": [
          "providers/DownloadProvider",
          "contexts/downloadContext",
          "hooks/useDownload",
        ],
        "/docs/forest-ui/modules/noti": [
          "providers/NotiProvider",
          "contexts/notiContext",
          "hooks/useNoti",
          "components/NotiAlert",
          "components/NotiDrawer",
        ],
        "/docs/forest-ui/modules/theme": [
          "providers/AppThemeProvider",
          "contexts/appThemeContext",
          "hooks/useAppTheme",
          "components/ThemeSwitcher",
        ],
        "/docs/forest-ui/report-cards/ErrorReport": ["components/ErrorReport"],
        "/docs/forest-ui/report-cards/LoadingReport": [
          "components/LoadingReport",
        ],
        "/docs/forest-ui/report-cards/ReportCard": ["components/ReportCard"],
        "/docs/forest-ui/styles/alertVariants": ["styles/alertVariants"],
        "/docs/forest-ui/styles/dots": ["styles/getDots"],
        "/docs/forest-ui/styles/mesh": ["styles/getMesh"],
        "/docs/forest-ui/styles/thinScrollbar": ["styles/getThinScrollbar"],
        "/docs/forest-ui/styles/visuallyHidden": ["styles/visuallyHidden"],
        "/docs/forest-ui/utils/navigation": ["types/navigation"],
        "/docs/forest-ui/utils/renderWithProviders": [
          "testing/renderWithProviders",
        ],
      },
    },
    {
      id: "forestGeoMap",
      packageName: "@forest/geomap",
      srcDir: join(workspaceRoot, "packages", "forest-geomap", "src"),
      docsRoute: "/docs/forest-geomap",
      firstRelease: "2.0.0",
      extraSources: {
        "/docs/forest-geomap/map": [
          "components/GeoMap",
          "providers/GeoMapProvider",
          "contexts/geoMapContext",
          "hooks/useGeoMap",
          "hooks/useGeoMapColor",
        ],
        "/docs/forest-geomap/controls": [
          "components/GeoMapControl",
          "components/GeoMapCoordinates",
          "components/GeoMapScaleControl",
          "components/GeoMapZoomControl",
        ],
        "/docs/forest-geomap/devices": [
          "components/GeoMapDevice",
          "components/GeoMapFocusControl",
          "hooks/useGeoMapUserLocation",
        ],
        "/docs/forest-geomap/getting-started/Installation": [
          "styles/leaflet",
          "utils/createClientGeoMap",
        ],
        "/docs/forest-geomap/layers": [
          "components/GeoMapLayerControl",
          "components/GeoMapLayers",
          "components/GeoMapLoadingIndicator",
          "components/GeoMapRasterLayer",
          "components/GeoMapVectorLayer",
          "components/GeoMapWmsLayer",
          "components/GeoMapWmtsLayer",
          "hooks/useGeoMapLayer",
          "utils/geoMapLayerUrl",
        ],
        "/docs/forest-geomap/offline": [
          "components/GeoMapDownloadControl",
          "components/GeoMapOfflineList",
          "hooks/useGeoMapOffline",
          "utils/geoMapOffline",
          "utils/geoMapTileStore",
          "utils/geoMapTiles",
        ],
        "/docs/forest-geomap/shapes": [
          "components/GeoMapCircle",
          "components/GeoMapDraw",
          "components/GeoMapDrawControl",
          "components/GeoMapFitBoundsControl",
          "components/GeoMapHandle",
          "components/GeoMapPolygon",
          "components/GeoMapPolyline",
          "components/GeoMapRectangle",
          "components/GeoMapVertexHandles",
          "hooks/useGeoMapShape",
          "utils/geoMap",
        ],
      },
    },
    {
      id: "forestForm",
      packageName: "@forest/form",
      srcDir: join(workspaceRoot, "packages", "forest-form", "src"),
      docsRoute: "/docs/forest-form",
      extraSources: {
        "/docs/forest-form/fields/FormAutocomplete": [
          "components/FormAutocomplete",
        ],
        "/docs/forest-form/fields/FormCheckboxGroup": [
          "components/FormCheckboxGroup",
        ],
        "/docs/forest-form/fields/FormRadioGroup": [
          "components/FormRadioGroup",
        ],
        "/docs/forest-form/fields/FormRating": ["components/FormRating"],
        "/docs/forest-form/fields/FormSlider": ["components/FormSlider"],
        "/docs/forest-form/fields/FormToggleButtonGroup": [
          "components/FormToggleButtonGroup",
        ],
        "/docs/forest-form/enum-fields/FormEnumAutocomplete": [
          "components/FormEnumAutocomplete",
        ],
        "/docs/forest-form/enum-fields/FormEnumCheckboxGroup": [
          "components/FormEnumCheckboxGroup",
        ],
        "/docs/forest-form/enum-fields/FormEnumRadioGroup": [
          "components/FormEnumRadioGroup",
        ],
        "/docs/forest-form/enum-fields/FormEnumSelect": [
          "components/FormEnumSelect",
        ],
        "/docs/forest-form/enum-fields/FormEnumSlider": [
          "components/FormEnumSlider",
        ],
        "/docs/forest-form/enum-fields/FormEnumToggleButtonGroup": [
          "components/FormEnumToggleButtonGroup",
        ],
        "/docs/forest-form/enum-fields": ["utils/options"],
        "/docs/forest-form/controller": [
          "components/FormController",
          "components/FormField",
        ],
        "/docs/forest-form/fields/FormCheckbox": ["components/FormCheckbox"],
        "/docs/forest-form/fields/FormSelect": ["components/FormSelect"],
        "/docs/forest-form/fields/FormSwitch": ["components/FormSwitch"],
        "/docs/forest-form/fields/FormTextField": ["components/FormTextField"],
        "/docs/forest-form/gutter": ["components/FormGutter"],
        "/docs/forest-form/notifications": [
          "hooks/useFormErrorNotifier",
          "utils/errors",
          "utils/formFields",
        ],
        "/docs/forest-form/severity": [
          "components/FormHelperText",
          "hooks/useFieldSeverity",
          "hooks/useFormSeverity",
          "utils/formSeverityStore",
          "utils/standardSchema",
        ],
        "/docs/forest-form/ui-fields/FormChipsField": [
          "components/FormChipsField",
        ],
        "/docs/forest-form/ui-fields/FormCoordinateField": [
          "components/FormCoordinateField",
        ],
        "/docs/forest-form/ui-fields/FormIpAddressField": [
          "components/FormIpAddressField",
        ],
        "/docs/forest-form/ui-fields/FormMacAddressField": [
          "components/FormMacAddressField",
        ],
        "/docs/forest-form/ui-fields/FormOtpField": ["components/FormOtpField"],
        "/docs/forest-form/ui-fields/FormPasswordField": [
          "components/FormPasswordField",
        ],
        "/docs/forest-form/ui-fields/FormPhoneField": [
          "components/FormPhoneField",
        ],
        "/docs/forest-form/ui-fields/FormWeekdayPicker": [
          "components/FormWeekdayPicker",
        ],
      },
    },
  ];
}
