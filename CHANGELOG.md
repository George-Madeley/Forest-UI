## [2.1.0](https://github.com/George-Madeley/Forest-UI/compare/v2.0.0...v2.1.0) (2026-12-06)

### Features

- add useGeoMapUserLocation to track the user's position for maps ([978b7ea](https://github.com/George-Madeley/Forest-UI/commit/978b7ea50888dd0d202ec8332ef14cfd46593243))
- **forest-geomap:** give every hook, util, context and provider its own folder ([8dde9b2](https://github.com/George-Madeley/Forest-UI/commit/8dde9b2abc62eaa8bf77617eb0942716b3663c04))
- **forest-geomap:** show GeoMapFitBoundsControl's label in a tooltip ([812d7dd](https://github.com/George-Madeley/Forest-UI/commit/812d7dd5865c474771c84eda3aa9cd0d9333159d))
- **forest-ui-claude:** add guides from the docs site's MDX pages ([2ffc5eb](https://github.com/George-Madeley/Forest-UI/commit/2ffc5eb4d8f4f2626a6c7d8cc194371e879ad1a2))
- **forest-ui-claude:** add setup and upgrade skills and plugin hooks ([37de201](https://github.com/George-Madeley/Forest-UI/commit/37de20131f98a9c62dcc40d7cab311c4e8f42b64))
- **forest-ui-claude:** add the forest-ui Claude Code plugin ([c9379ca](https://github.com/George-Madeley/Forest-UI/commit/c9379ca808ea45feea604b37aae6f75eb29d2232))
- **forest-ui-claude:** connect the plugin with a script, and support npm ([41a6361](https://github.com/George-Madeley/Forest-UI/commit/41a63611dc6a91c3e9cf45aa244b6c0dff670479))
- **forest-ui-claude:** generate a markdown API reference for the plugin skills ([e860560](https://github.com/George-Madeley/Forest-UI/commit/e860560a67c7a00423924a9e3ef8ac0910d2b8a0))
- **forest-ui:** add a ScrollToTop button ([fcbc66b](https://github.com/George-Madeley/Forest-UI/commit/fcbc66b303bcb8cc24d5fde8c16c120af50dc8a1))
- **forest-ui:** add a useClipboard hook ([f24c187](https://github.com/George-Madeley/Forest-UI/commit/f24c187e34e45628bc8689bf2895f44ba244eed5))
- **forest-ui:** add ButtonDropdown, a button with a menu of actions ([f40a699](https://github.com/George-Madeley/Forest-UI/commit/f40a6995d0922d1b39647a7ada9aed06b475cc86))
- **forest-ui:** add landmarks and a skip link, and fix the docs site's a11y ([daeaa3a](https://github.com/George-Madeley/Forest-UI/commit/daeaa3a696a8be1286df2649c42e5194b76f385d))
- **forest-ui:** add menu items to Account as children and make the sign-out button full width ([8f52d3f](https://github.com/George-Madeley/Forest-UI/commit/8f52d3fdb2c337362c8d57a6b657f206e1701952))
- **forest-ui:** add RemoteIcon component, which fetches an SVG from a URL and renders its paths as a themed MUI icon ([7db53f5](https://github.com/George-Madeley/Forest-UI/commit/7db53f554d988adbdaaf8677237161241295083e))
- **forest-ui:** export styles by folder, like utils ([5db5d93](https://github.com/George-Madeley/Forest-UI/commit/5db5d9371fb0785203feec663ec19593f2c8a82c))
- **forest-ui:** give every context and provider its own folder ([4e63362](https://github.com/George-Madeley/Forest-UI/commit/4e633620230de4c1421b54020878fd4ea7052d76))
- **forest-ui:** give every hook its own folder and export hooks by folder ([7e61537](https://github.com/George-Madeley/Forest-UI/commit/7e61537d89b38e161204baffcac9680c75046431))
- **forest-ui:** test the navigation utilities and export them from @forest/ui ([2d06003](https://github.com/George-Madeley/Forest-UI/commit/2d060035da9586776d0f16ced45df086af040cec))
- **web:** add a copy button to every code block ([57bfc5a](https://github.com/George-Madeley/Forest-UI/commit/57bfc5a33e0abc48bee1745b61504e46916eda3a))
- **web:** give GeoMap and the Claude plugin their own logos ([e1fad60](https://github.com/George-Madeley/Forest-UI/commit/e1fad602c7fc6f9921998148ef43dbcf82fabfc3))
- **web:** illustrate the docs contents cards and stop clipping their text ([69fa846](https://github.com/George-Madeley/Forest-UI/commit/69fa846a97e67ea97a3ac41c37ac9ee772bd8c29))
- **web:** let visitors try Forest UI live on the home page ([d48f588](https://github.com/George-Madeley/Forest-UI/commit/d48f588cbbe558737a5403b2c95db428efc24558))
- **web:** link docs pages to their source and add a mobile contents list ([85ecc85](https://github.com/George-Madeley/Forest-UI/commit/85ecc85637113de4ab4f6891cb186d7660d0e286))
- **web:** open the docs search with Ctrl+K and search page descriptions ([8a34684](https://github.com/George-Madeley/Forest-UI/commit/8a34684e560abb167da989f986e12027ec92b75a))
- **web:** rebuild the home page footer for every screen size ([ed072bb](https://github.com/George-Madeley/Forest-UI/commit/ed072bb7696be6420e5e4ba18833e03ff6ce3990))
- **web:** show a docs example and its source with one import ([53205bc](https://github.com/George-Madeley/Forest-UI/commit/53205bc5cd7157675c126d68a478b0a9ee4ae28a))
- **web:** show a random library fact in the tag above the hero ([3373a58](https://github.com/George-Madeley/Forest-UI/commit/3373a586677d3a3cb41b371b4c7e8e023a5e414d))
- **web:** showcase the forest-ui Claude plugin on the home page ([e8332af](https://github.com/George-Madeley/Forest-UI/commit/e8332afaf3aebee54d7cf5f616f073d11856b065))

### Fixes

- **forest-geomap:** clear useGeoMapOffline's savedCount when the layer changes ([de1ec87](https://github.com/George-Madeley/Forest-UI/commit/de1ec876140b73f97dc948547ee479213a80344a))
- **forest-geomap:** count and download tiles across the antimeridian ([13d94fe](https://github.com/George-Madeley/Forest-UI/commit/13d94fe02b67f49fa325257ecdd953e478540e27))
- **forest-geomap:** document that fromGeoJSON drops polygon holes ([eec82bf](https://github.com/George-Madeley/Forest-UI/commit/eec82bf32c4459345eec3d7330b3ce716b7afb97))
- **forest-geomap:** expose GeoMapLayerControl's menu and layer state ([b5075b6](https://github.com/George-Madeley/Forest-UI/commit/b5075b6bfe2bd9b5ccca70e71daab54b851796eb))
- **forest-geomap:** fix the accessibility violations axe finds in GeoMap ([c0528e7](https://github.com/George-Madeley/Forest-UI/commit/c0528e76c87d46342b3130dd28f523ee7c45070c))
- **forest-geomap:** follow the map's zoom limits in GeoMapDownloadControl ([b83c448](https://github.com/George-Madeley/Forest-UI/commit/b83c4481dad27a6a72054f9d582943935721c5d8))
- **forest-geomap:** ignore progress from a replaced offline download ([356c73b](https://github.com/George-Madeley/Forest-UI/commit/356c73bd0f32392d5b47ec4250a05275231931c0))
- **forest-geomap:** let shape editing handles be used from the keyboard ([a7153ec](https://github.com/George-Madeley/Forest-UI/commit/a7153ec5608aa39dec58d9cddbe994c8e55247c1))
- **forest-geomap:** let shapes be drawn from the keyboard ([eb4e521](https://github.com/George-Madeley/Forest-UI/commit/eb4e521144b8bc7aaef8e37c7d3e14fd097200e0))
- **forest-geomap:** make GeoMapDownloadControl's panel usable with a reader ([2c8f0bd](https://github.com/George-Madeley/Forest-UI/commit/2c8f0bd9a1544913b859db87a1f2770650692138))
- **forest-geomap:** name GeoMapDevice markers that have no title ([eb5c89c](https://github.com/George-Madeley/Forest-UI/commit/eb5c89c2ccb4300aa24d400d1e66da74239a5898))
- **forest-geomap:** name GeoMapLoadingIndicator's progress bar ([2ae5bf7](https://github.com/George-Madeley/Forest-UI/commit/2ae5bf78a2156ea66ce65fc16198bca3781df6a9))
- **forest-geomap:** pass a one-item subdomains list to Leaflet as a list ([32dd48d](https://github.com/George-Madeley/Forest-UI/commit/32dd48d90bbe990badca05987a1ab82f9d3286cb))
- **forest-geomap:** pass in-range longitudes to GeoMapCoordinates' formatter ([d560ae1](https://github.com/George-Madeley/Forest-UI/commit/d560ae15a92b4e86d583e3a1e1ce8c41287d2b20))
- **forest-geomap:** read tile sizes given as a point for offline tiles ([8349284](https://github.com/George-Madeley/Forest-UI/commit/83492840546c6f1fe85d8c9031a69bfa8eb39e6b))
- **forest-geomap:** reject points with an invalid radius in fromGeoJSON ([d7cedf8](https://github.com/George-Madeley/Forest-UI/commit/d7cedf87614532adb488ddb1dcd80411e5c86305))
- **forest-geomap:** round fractional zooms in offlineTileRanges ([01ac3dc](https://github.com/George-Madeley/Forest-UI/commit/01ac3dcfe71d7e573221260cc4300401c19cd92e))
- **forest-geomap:** say "1 tile" in the default offline labels ([5cc13c6](https://github.com/George-Madeley/Forest-UI/commit/5cc13c640b3a4eed65b204cb4bd52b9ebccd51dc))
- **forest-geomap:** wrap useGeoMapOffline views across the antimeridian ([046326b](https://github.com/George-Madeley/Forest-UI/commit/046326bd1568ed710e7b8a1a17b0336182915bad))
- **forest-geomap:** write no rings for polygons with under three vertices ([dcff457](https://github.com/George-Madeley/Forest-UI/commit/dcff457a6117db95a1e86c4e4371549dbde62604))
- **forest-ui-claude:** add vite, which vitest needs, to dev dependencies ([4d54f13](https://github.com/George-Madeley/Forest-UI/commit/4d54f1393e3b4163b4f6eead5cdbf9c893ba98bb))
- **forest-ui:** apply PageContainer's slot props and label its breadcrumbs ([f0c945e](https://github.com/George-Madeley/Forest-UI/commit/f0c945ec166b187ebb0210f18eeda683baf731fb))
- **forest-ui:** apply PasswordField's state classes and link its helper text ([5fbe98c](https://github.com/George-Madeley/Forest-UI/commit/5fbe98ca5630e1d72d1ec209e7d8e15a5bf08c18))
- **forest-ui:** call useNoti's onLeave when the notification leaves ([d3df9e3](https://github.com/George-Madeley/Forest-UI/commit/d3df9e3069defa523c147a561b5a6066f4a46f96))
- **forest-ui:** close ButtonDropdown's menu on Escape and expose its state ([72727a8](https://github.com/George-Madeley/Forest-UI/commit/72727a88ff7b6b1a1afa865fa75a7b34329b0848))
- **forest-ui:** count doctype, html, head and body tags in isHtml ([f9a8178](https://github.com/George-Madeley/Forest-UI/commit/f9a81786029f3a25191eee4ed7746427cc927d21))
- **forest-ui:** draw DashboardList headers in the secondary text colour ([5b7430d](https://github.com/George-Madeley/Forest-UI/commit/5b7430d5edea8f0c38a79b0cb66790efcb20e113))
- **forest-ui:** expose DashboardLayout's drawer state and theme its content ([a1675f8](https://github.com/George-Madeley/Forest-UI/commit/a1675f871963286d2b1b655904f019147d3c9bd3))
- **forest-ui:** find active navigation children that have children ([b3463be](https://github.com/George-Madeley/Forest-UI/commit/b3463be4e4716855f4f47fd309c4dc94df4fc569))
- **forest-ui:** fix the accessibility violations axe finds in every component ([0b4ed13](https://github.com/George-Madeley/Forest-UI/commit/0b4ed13ddca17351111d227236e7a6aeb711928b))
- **forest-ui:** give whole-number mesh seeds distinct PlateButton meshes ([0a09975](https://github.com/George-Madeley/Forest-UI/commit/0a09975b358e407acab89c856dadd9235c60803f))
- **forest-ui:** ignore out-of-range indexes in useArray update and remove ([c3aff30](https://github.com/George-Madeley/Forest-UI/commit/c3aff305ea2d99d17bf72f166216e9daa75b2f83))
- **forest-ui:** infer widened state types in history and storage hooks ([7e2560c](https://github.com/George-Madeley/Forest-UI/commit/7e2560cb609616cd7b35ad95fc05d5e37fe222dc))
- **forest-ui:** keep AwesomeIcon's Font Awesome style and apply its root class ([1973924](https://github.com/George-Madeley/Forest-UI/commit/19739242833f35a7b8baa8540ac6ccd5e59a8ca2))
- **forest-ui:** keep CoordinateDdmField in range and its props off subfields ([a84956f](https://github.com/George-Madeley/Forest-UI/commit/a84956f9124526e00894a2554e16e1a856d2dfa9))
- **forest-ui:** keep CoordinateDmsField in range and its props off subfields ([1a21b98](https://github.com/George-Madeley/Forest-UI/commit/1a21b98914886642502aba040466461902819ea7))
- **forest-ui:** keep ownerState off PasswordField's strength segments ([0000d34](https://github.com/George-Madeley/Forest-UI/commit/0000d34dffc27fa43d155e81be7b6d8ab225f518))
- **forest-ui:** keep separate storage fallbacks per storage area ([319a8a8](https://github.com/George-Madeley/Forest-UI/commit/319a8a89648e05585646196918d2a34ad6cd45a1))
- **forest-ui:** keep slot classNames in Account ([c4b6e9c](https://github.com/George-Madeley/Forest-UI/commit/c4b6e9cefdf75684fccf8298436c48dea24cc8a4))
- **forest-ui:** keep the consumer's classes on ToggleForm ([b1f822d](https://github.com/George-Madeley/Forest-UI/commit/b1f822df84c4f8de9ebf0db13d7508e0c860d2ce))
- **forest-ui:** keep useOnMount's effect set up until unmount ([2036978](https://github.com/George-Madeley/Forest-UI/commit/20369789374b188ab30d548daecf3f21bc521426))
- **forest-ui:** keep utils deep imports working after moving them into folders ([7229abd](https://github.com/George-Madeley/Forest-UI/commit/7229abd54a62314047d0eaa83bd13db9b2513792))
- **forest-ui:** let InfoLabel's tooltip close and colour it without CSS vars ([1020c98](https://github.com/George-Madeley/Forest-UI/commit/1020c983c40cad7a9cae79544502ce6e74c47cac))
- **forest-ui:** let Link's onClick cancel router navigation ([ee70758](https://github.com/George-Madeley/Forest-UI/commit/ee707583373227e487e923bc7c35317cf3517330))
- **forest-ui:** let NotiDrawer close on Escape and keep the consumer's class ([be83444](https://github.com/George-Madeley/Forest-UI/commit/be834444099f96216f38cb0d53ea145771a001e3))
- **forest-ui:** make retryAsync try at least once ([53bd794](https://github.com/George-Madeley/Forest-UI/commit/53bd79424a4604d6a16b7040e1a96ba7a24b19b0))
- **forest-ui:** match CoordinateField's format exactly and forward its ref ([2bb46c0](https://github.com/George-Madeley/Forest-UI/commit/2bb46c0954febbba634a8915305e83998dc1e42d))
- **forest-ui:** match static route prefixes on segment boundaries ([e5b03d9](https://github.com/George-Madeley/Forest-UI/commit/e5b03d9bf9fae56927d04efc40099d59835fd81a))
- **forest-ui:** name ResponsiveButton's icon button and keep its classes ([9ba37e8](https://github.com/George-Madeley/Forest-UI/commit/9ba37e86ba41de668c609c42249d41fdc4e83feb))
- **forest-ui:** pass the URL pathname to DashboardList predicates ([f036dcc](https://github.com/George-Madeley/Forest-UI/commit/f036dcc190ef15851eebbc0114de74eef1961770))
- **forest-ui:** prefer static navigation routes to dynamic siblings ([03a41c5](https://github.com/George-Madeley/Forest-UI/commit/03a41c527889b72a299bdb3a8e0f11bb465e9125))
- **forest-ui:** put inputMode on coordinate inputs and apply their classes ([d71af54](https://github.com/George-Madeley/Forest-UI/commit/d71af54ee45408a15d86c5f4f89daaad49b4c827))
- **forest-ui:** read typed national numbers in PhoneField's country ([fc331d0](https://github.com/George-Madeley/Forest-UI/commit/fc331d04953dd16b250a5a233551d1ab7a1dc98c))
- **forest-ui:** record one history entry per set under StrictMode ([5f8979d](https://github.com/George-Madeley/Forest-UI/commit/5f8979d2bf96aaa3e9dae422a2bc41aafd90fc9d))
- **forest-ui:** reject bigint in the storage hooks' types ([f0e207b](https://github.com/George-Madeley/Forest-UI/commit/f0e207bc987ab921498d82c021776d7f4b98c075))
- **forest-ui:** render IconStatus's boolean headings and 0 captions ([e25cb7d](https://github.com/George-Madeley/Forest-UI/commit/e25cb7de00366b220204f5ff0be527521c068bcf))
- **forest-ui:** reset the router when a blocker's onBlock rejects ([5298678](https://github.com/George-Madeley/Forest-UI/commit/52986784da4bfa452a01878299d67099af11a0de))
- **forest-ui:** resolve retryAsync when fn resolves to undefined ([310cd47](https://github.com/George-Madeley/Forest-UI/commit/310cd476bfc97ef777a8c41735cef38bf6557756))
- **forest-ui:** show thrown strings in addErrorNoti ([0b3f005](https://github.com/George-Madeley/Forest-UI/commit/0b3f005416216b3127156d5e70e082f7d33a1f63))
- **forest-ui:** skip numeric enum reverse mappings in getEnumLabel ([e0eb067](https://github.com/George-Madeley/Forest-UI/commit/e0eb06721bdcafbda84e99918782134843b738ec))
- **forest-ui:** skip the mount of useUpdateEffect under StrictMode ([6a17901](https://github.com/George-Madeley/Forest-UI/commit/6a17901ceae0a565f90cde78d14f4a2eaac1ccd6))
- **forest-ui:** stop changing built-in objects and export helper functions ([4b5060c](https://github.com/George-Madeley/Forest-UI/commit/4b5060c9c728a035b162f84a3d18042a018ab977))
- **forest-ui:** stop disabled DashboardItems from navigating ([6091be2](https://github.com/George-Madeley/Forest-UI/commit/6091be259f9f78966007f62bd3eeb84427f1d55b))
- **forest-ui:** title and label PromptDialog's text field properly ([c56c3e4](https://github.com/George-Madeley/Forest-UI/commit/c56c3e480cee46b5fde34236031c8fb235aa1b11))
- correct the casing of imports in the theme override declarations ([b17d766](https://github.com/George-Madeley/Forest-UI/commit/b17d7660cb4710729c8a95037a8eee35b42bb482))
- drop the @mui/system and @mui/utils peer dependencies ([bb42dc3](https://github.com/George-Madeley/Forest-UI/commit/bb42dc358bd37d1f413cbcc9f658202d121021b2))
- make the playground typecheck again ([9cd1c4a](https://github.com/George-Madeley/Forest-UI/commit/9cd1c4accfb7a98f14625974fb664e36c6091c91))
- stop GeoMap crashing with light-only CSS variable themes ([2015dc6](https://github.com/George-Madeley/Forest-UI/commit/2015dc6eced42adc02fb668781c705b5bba61424))
- **web:** fill the Forest UI showcase's code pane with the code ([311326e](https://github.com/George-Madeley/Forest-UI/commit/311326eeb1e5992d17e73a5f056c0490da1e9cc6))
- **web:** keep the docs page footer at the bottom of short pages ([a3553e2](https://github.com/George-Madeley/Forest-UI/commit/a3553e29de1f6ffe5a84279c620c6420ead70a4d))
- **web:** keep the generated docs when a generator fails in dev ([7bd5fca](https://github.com/George-Madeley/Forest-UI/commit/7bd5fcab424ace8b99a0747a5f98041e60638955))
- **web:** show missing docs pages inside the docs, and fix the icon imports ([dd0c350](https://github.com/George-Madeley/Forest-UI/commit/dd0c3505488aa726722ee46dcd7dd0d570ea5a73))
- **web:** show the Forest UI showcase's features as cards ([64d1830](https://github.com/George-Madeley/Forest-UI/commit/64d183090d76dcadef16725bc538772e72eb152c))
- **web:** stop the table of contents' update loop, and fix docs typos ([74219d8](https://github.com/George-Madeley/Forest-UI/commit/74219d82dc203a51c32bd7f0507ff810d7e7e94b))
- **web:** give the GeoMap showcase's tabs an opaque background ([37085c1](https://github.com/George-Madeley/Forest-UI/commit/37085c1a0cf40a7f3178c7053efa6f465aff4088))

### Documentation

- document how @forest/ui is unit and integration tested ([820b3cd](https://github.com/George-Madeley/Forest-UI/commit/820b3cd55e8d5e5f9df2f3ef9c2cef1cb130fe17))
- **web:** document installing the packages from npm ([dcd558d](https://github.com/George-Madeley/Forest-UI/commit/dcd558d93d290eb122471e319033e3f768f7bb2a))
- **web:** document the forest-ui Claude plugin ([9b65310](https://github.com/George-Madeley/Forest-UI/commit/9b653100636323c5834fe13d562773a18acb21fd))
- **web:** document the storage types on the useLocalStorage page ([f59da68](https://github.com/George-Madeley/Forest-UI/commit/f59da68c29d25a0a4c4b721e3090fa2b63a5cd27))
- **web:** document useGeoMapUserLocation on the GeoMap devices page ([0251c70](https://github.com/George-Madeley/Forest-UI/commit/0251c70e8bf96871a504db460e5ce11f3ecb4713))
- **web:** write the docs pages in MDX ([45fe926](https://github.com/George-Madeley/Forest-UI/commit/45fe92672ccf26a0a45442cac940de84c44b4774))
- **web:** write the docs pages with tables in MDX ([e104d78](https://github.com/George-Madeley/Forest-UI/commit/e104d78d89f75f67ae48a33af2969528ff31b6b4))

### Styles

- fixed lint issues ([31a8eef](https://github.com/George-Madeley/Forest-UI/commit/31a8eef0b82a4cfc8b02b020637d3deb1501cf37))
- fixed style conflicts ([06615d2](https://github.com/George-Madeley/Forest-UI/commit/06615d2dfbd0aadfc4e50a4a76641d4659a9c5fc))

### Chores

- add agent-lsp MCP server for TypeScript code intelligence ([5014047](https://github.com/George-Madeley/Forest-UI/commit/50140474739787f31a4074b20b0dbb9aeded036b))
- add Claude Code hooks that protect generated files and format edited files ([db70278](https://github.com/George-Madeley/Forest-UI/commit/db70278180fb6365da22a57156a50b8d4e3d125d))
- add Claude Code skills for commit messages and PR descriptions ([1d06238](https://github.com/George-Madeley/Forest-UI/commit/1d06238d40614a4681a7d9b332f71dfddd441e26))
- add Claude Code skills for scaffolding components and checking docs coverage ([69598f2](https://github.com/George-Madeley/Forest-UI/commit/69598f265b6d7561e08785837d844f04f41fa309))
- add Claude Code subagents for reviewing library API changes and accessibility ([4a013f1](https://github.com/George-Madeley/Forest-UI/commit/4a013f11ccb61628ac382e1ed30fa3c195ebb785))
- add Playwright MCP server ([de972f0](https://github.com/George-Madeley/Forest-UI/commit/de972f0f71f701204e418d1b0ba69165c2f8bb5f))
- add React best practices skill and Next.js devtools MCP server ([b7fa7fe](https://github.com/George-Madeley/Forest-UI/commit/b7fa7fe1c06e8913c351087a1d9244dc181a1043))
- enforce commit scopes with commitlint and move commit skills to global ([f2e581f](https://github.com/George-Madeley/Forest-UI/commit/f2e581fbad9e0a68fcb813aec931e388b544a37e))
- enable the official claude-code-setup plugin ([2e5eac1](https://github.com/George-Madeley/Forest-UI/commit/2e5eac1b892bdfa1bf83d73fa3503df1ccdb08d2))
- scaffold @forest/geomap components and class tests in new-component ([c511de1](https://github.com/George-Madeley/Forest-UI/commit/c511de16c93df2479459a3c6994c21b65303b1ef))
- stop tracking yarn's install state ([af71ca6](https://github.com/George-Madeley/Forest-UI/commit/af71ca6fea24981021a12334122683b39b26fc12))
- typecheck every workspace with one command and quiet knip's noise ([fae1532](https://github.com/George-Madeley/Forest-UI/commit/fae1532e8f837f09747b07ce8318d1b11ca5cc6c))

### Refactors

- **forest-geomap:** narrow types instead of casting through unknown ([cf99203](https://github.com/George-Madeley/Forest-UI/commit/cf99203f55b1509cefe3950a0eec03a51795cb5a))
- **forest-ui:** move the prototype overrides into utils/overrides ([e614e24](https://github.com/George-Madeley/Forest-UI/commit/e614e24a9beaaea6e14111a645e38493a683e318))
- import MUI utilities through @mui/material ([15ff244](https://github.com/George-Madeley/Forest-UI/commit/15ff244648dfc6fc091b0865e88a645cb3e5b101))
- **web:** render docs pages' MDX content with docsPage ([c557249](https://github.com/George-Madeley/Forest-UI/commit/c55724974eb3a50f5f06f307fabdd09abe1687b6))
- **web:** let the Icons docs dialog show any SvgIcon component ([2efdb58](https://github.com/George-Madeley/Forest-UI/commit/2efdb5890eca3172fbaa0b251fe237e3c355e74a))

### Tests

- **forest-geomap:** add integration tests for drawing and editing shapes ([d37d6cf](https://github.com/George-Madeley/Forest-UI/commit/d37d6cf9b60331785e173e1d127159a4a0576253))
- **forest-geomap:** add integration tests for GeoMapProvider ([20a101a](https://github.com/George-Madeley/Forest-UI/commit/20a101afd57e723bb9b942e34f5669474076ca70))
- **forest-geomap:** add integration tests for saving maps offline ([58b642f](https://github.com/George-Madeley/Forest-UI/commit/58b642f15857270a3baf8b365ea756c61328488a))
- **forest-geomap:** add unit tests for GeoMap ([3852d64](https://github.com/George-Madeley/Forest-UI/commit/3852d640942b51b982187a4ddcda6ed55320ed2d))
- **forest-geomap:** add unit tests for GeoMapCircle ([2f1016e](https://github.com/George-Madeley/Forest-UI/commit/2f1016e0bae97f5e9102f5fc6031c0a3913d71d8))
- **forest-geomap:** add unit tests for GeoMapControl ([2515cbc](https://github.com/George-Madeley/Forest-UI/commit/2515cbc3c1b581a323d04d97dfaaba78f6e7228f))
- **forest-geomap:** add unit tests for GeoMapCoordinates ([315915a](https://github.com/George-Madeley/Forest-UI/commit/315915aaa4a2f8c9d7db616e6e745ddd5b836a19))
- **forest-geomap:** add unit tests for GeoMapDevice ([6d0431e](https://github.com/George-Madeley/Forest-UI/commit/6d0431ed21e8e4ba2a848b0d131972d64b67de64))
- **forest-geomap:** add unit tests for GeoMapDownloadControl ([cb5dfd1](https://github.com/George-Madeley/Forest-UI/commit/cb5dfd17e4fc84186e8729d58dc26ff839313f37))
- **forest-geomap:** add unit tests for GeoMapDraw ([cafcacc](https://github.com/George-Madeley/Forest-UI/commit/cafcacca96d8652482c5ce5fa33336bd1248df8c))
- **forest-geomap:** add unit tests for GeoMapDrawControl ([c4190ca](https://github.com/George-Madeley/Forest-UI/commit/c4190caf8f1b1e89d68f04142ac0e30b4878b394))
- **forest-geomap:** add unit tests for GeoMapFitBoundsControl ([7c80fd0](https://github.com/George-Madeley/Forest-UI/commit/7c80fd01da95db46faba370c912ff29cc5e0d548))
- **forest-geomap:** add unit tests for GeoMapFocusControl ([048f624](https://github.com/George-Madeley/Forest-UI/commit/048f6240b7afe28e6bacee1b05e7462190aa0b41))
- **forest-geomap:** add unit tests for GeoMapHandle ([1b920b9](https://github.com/George-Madeley/Forest-UI/commit/1b920b95b7d402326e754008dff865eeeeea50e4))
- **forest-geomap:** add unit tests for GeoMapLayerControl ([fb5d30d](https://github.com/George-Madeley/Forest-UI/commit/fb5d30d9a195ac868a46a593436a47af79c3c9c2))
- **forest-geomap:** add unit tests for GeoMapLoadingIndicator ([a42a3c9](https://github.com/George-Madeley/Forest-UI/commit/a42a3c9365bc4e5e9971a48577b59d486299f883))
- **forest-geomap:** add unit tests for GeoMapOfflineList ([a244e2d](https://github.com/George-Madeley/Forest-UI/commit/a244e2d225b957bbaf679a7788ece80798d8d069))
- **forest-geomap:** add unit tests for GeoMapPolygon and GeoMapPolyline ([c4a5fad](https://github.com/George-Madeley/Forest-UI/commit/c4a5fad3d98ff24a1294a4e36babb0b33576c4c9))
- **forest-geomap:** add unit tests for GeoMapRasterLayer ([3943560](https://github.com/George-Madeley/Forest-UI/commit/3943560f76361f5454d28fbc7ab50da767b941fb))
- **forest-geomap:** add unit tests for GeoMapRectangle ([7513b65](https://github.com/George-Madeley/Forest-UI/commit/7513b65c77816462cd85524a8b90254b630cd097))
- **forest-geomap:** add unit tests for GeoMapScaleControl ([cd195fd](https://github.com/George-Madeley/Forest-UI/commit/cd195fdda9a16410350168298cd854a15ce2d033))
- **forest-geomap:** add unit tests for GeoMapVectorLayer ([ef0bd85](https://github.com/George-Madeley/Forest-UI/commit/ef0bd85b2e537738728279ee4e9cd0a343bacc7a))
- **forest-geomap:** add unit tests for GeoMapVertexHandles ([ed99b6b](https://github.com/George-Madeley/Forest-UI/commit/ed99b6b3c73f12ea37b07ee21b3dc7622b8592f6))
- **forest-geomap:** add unit tests for GeoMapWmsLayer ([1488f6b](https://github.com/George-Madeley/Forest-UI/commit/1488f6be36593d98fd472399579ba535b27fef36))
- **forest-geomap:** add unit tests for GeoMapWmtsLayer ([b57792f](https://github.com/George-Madeley/Forest-UI/commit/b57792f4455ad1a542155fd9b611cbca7b6e0307))
- **forest-geomap:** add unit tests for GeoMapZoomControl ([07371a6](https://github.com/George-Madeley/Forest-UI/commit/07371a64396e386c1589ba2ac0bb27791acaa985))
- **forest-geomap:** add unit tests for the component class files ([c83d421](https://github.com/George-Madeley/Forest-UI/commit/c83d421276999d686496ec5e11bb6d1f40c0009f))
- **forest-geomap:** add unit tests for the offline tile store ([60303fd](https://github.com/George-Madeley/Forest-UI/commit/60303fd69f3bcbaca2bbc037f0482e10a8f463e9))
- **forest-geomap:** add unit tests for the offline tile utilities ([ab86c9b](https://github.com/George-Madeley/Forest-UI/commit/ab86c9b5b3c9fb1e5e6e1e10bf5d1975a3453ece))
- **forest-geomap:** add unit tests for the tile utilities ([c502712](https://github.com/George-Madeley/Forest-UI/commit/c502712a9e1f739ef0cc48e5c303873a5a14e824))
- **forest-geomap:** add unit tests for useGeoMap and useGeoMapColor ([8d69a49](https://github.com/George-Madeley/Forest-UI/commit/8d69a498f04b49c5189c783acaa2d93f34d32e64))
- **forest-geomap:** add unit tests for useGeoMapLayer ([31d9409](https://github.com/George-Madeley/Forest-UI/commit/31d9409ee8c787d99553d3ab238972b57e006da8))
- **forest-geomap:** add unit tests for useGeoMapOffline ([ab3410a](https://github.com/George-Madeley/Forest-UI/commit/ab3410a10ad7fa1a31ce52af9e5fe9230e0b01f0))
- **forest-geomap:** add unit tests for useGeoMapShape and useStableValue ([3413d0d](https://github.com/George-Madeley/Forest-UI/commit/3413d0db36062b838c471a13b5d2aa1d4a0a8e96))
- **forest-geomap:** add unit tests for useGeoMapUserLocation ([0227ff4](https://github.com/George-Madeley/Forest-UI/commit/0227ff487b06ccd3996c6df7761600157c071a03))
- **forest-geomap:** add Vitest unit tests ([c6b2631](https://github.com/George-Madeley/Forest-UI/commit/c6b2631dfdac931ec636cdf293a549fd01471db8))
- **forest-geomap:** check that a double tap in a control misses the map ([724e531](https://github.com/George-Madeley/Forest-UI/commit/724e5318bd69689a82f9a6426d42ded1ee0aecc5))
- **forest-geomap:** enforce coverage thresholds ([c547f36](https://github.com/George-Madeley/Forest-UI/commit/c547f3617042911e24168fa3c81c4c17c880ab8d))
- **forest-ui:** add integration tests for useAppTheme and AppThemeProvider ([47e03ba](https://github.com/George-Madeley/Forest-UI/commit/47e03ba63ac463005c671106610367f94ba6992f))
- **forest-ui:** add integration tests for useBlocker and BlockerProvider ([46d8965](https://github.com/George-Madeley/Forest-UI/commit/46d8965b56f260f0a2b3e10d2895d2123ebe0596))
- **forest-ui:** add integration tests for useDialogs and DialogsProvider ([c45b157](https://github.com/George-Madeley/Forest-UI/commit/c45b15760779836d4be3402098ee0de399ff9d70))
- **forest-ui:** add integration tests for useDownload and DownloadProvider ([ad936b8](https://github.com/George-Madeley/Forest-UI/commit/ad936b80bf66724f9864eb88279099687b1c5540))
- **forest-ui:** add integration tests for useNoti and NotiProvider ([7da73dc](https://github.com/George-Madeley/Forest-UI/commit/7da73dc1c977a67cbb139e5a0ab473dae3ac649f))
- **forest-ui:** add unit tests for Account and AccountPreview ([0c7580b](https://github.com/George-Madeley/Forest-UI/commit/0c7580b7e3aa46d03824b2a525155cf86b7514bd))
- **forest-ui:** add unit tests for AppProvider and its router adapters ([2c89ca8](https://github.com/George-Madeley/Forest-UI/commit/2c89ca820ad777b4c53750f252cae143d40ecc13))
- **forest-ui:** add unit tests for AwesomeIcon ([d96f521](https://github.com/George-Madeley/Forest-UI/commit/d96f521bb16a11cf1622e32ec3c83d8aab3dfaa0))
- **forest-ui:** add unit tests for ButtonDropdown ([8dc9008](https://github.com/George-Madeley/Forest-UI/commit/8dc9008f80e81670502463bf55854a105ae4abb4))
- **forest-ui:** add unit tests for CoordinateDdmField ([0b8c53b](https://github.com/George-Madeley/Forest-UI/commit/0b8c53b2da5406734bfb2be97e3c70d4af6f72c4))
- **forest-ui:** add unit tests for CoordinateDecimalField ([0306e78](https://github.com/George-Madeley/Forest-UI/commit/0306e78e7da4f1dae0b61b15f6ccebc946a6cfbf))
- **forest-ui:** add unit tests for CoordinateDmsField ([caa6c89](https://github.com/George-Madeley/Forest-UI/commit/caa6c894ec8576e924200d995030d049d5173ab7))
- **forest-ui:** add unit tests for CoordinateField ([f3e480a](https://github.com/George-Madeley/Forest-UI/commit/f3e480a535b1d71e4b804efe71b4c29b493f529c))
- **forest-ui:** add unit tests for DashboardItem ([300d9af](https://github.com/George-Madeley/Forest-UI/commit/300d9af92cb2992cd9515fa863ef2884eb6f1b29))
- **forest-ui:** add unit tests for DashboardLayout ([11fdc5f](https://github.com/George-Madeley/Forest-UI/commit/11fdc5f7e39d4970b59261235b2f2fa78ea6da38))
- **forest-ui:** add unit tests for DashboardList ([b27538e](https://github.com/George-Madeley/Forest-UI/commit/b27538e7b7d6b953899f3198c92cda3be863ddd2))
- **forest-ui:** add unit tests for getMesh ([407d0cd](https://github.com/George-Madeley/Forest-UI/commit/407d0cd1bcb1bf99599e8d3920478514e2ad4a28))
- **forest-ui:** add unit tests for IconStatus ([fe419a0](https://github.com/George-Madeley/Forest-UI/commit/fe419a06eb521c6a9c752d602432db353968f6ca))
- **forest-ui:** add unit tests for InfoLabel ([882c70b](https://github.com/George-Madeley/Forest-UI/commit/882c70b3bcf034684631be2d1b4ef3987984d99d))
- **forest-ui:** add unit tests for Link ([9cc9ad9](https://github.com/George-Madeley/Forest-UI/commit/9cc9ad9cd82a3165720b99cf8541c68cc9d1c3a2))
- **forest-ui:** add unit tests for NotiAlert ([0f6493a](https://github.com/George-Madeley/Forest-UI/commit/0f6493a3c89aba842eb724a8e8b94a4de0aa1105))
- **forest-ui:** add unit tests for NotiDrawer ([53d2956](https://github.com/George-Madeley/Forest-UI/commit/53d295667c8a76de198629a95382fdd632aa8784))
- **forest-ui:** add unit tests for PageContainer ([d2688c4](https://github.com/George-Madeley/Forest-UI/commit/d2688c40042657a3d2911a79c714e1b74310d7d9))
- **forest-ui:** add unit tests for PasswordField ([9d4bad2](https://github.com/George-Madeley/Forest-UI/commit/9d4bad2644a413b5950e2c9dec71cd49820c4eac))
- **forest-ui:** add unit tests for PhoneField ([8e8c264](https://github.com/George-Madeley/Forest-UI/commit/8e8c26494a97d5319f9ec710a5c29ecf2114bfe8))
- **forest-ui:** add unit tests for PlateButton ([fdbb0ba](https://github.com/George-Madeley/Forest-UI/commit/fdbb0baecbc3247144b08281d431ac106b61dc03))
- **forest-ui:** add unit tests for ResponsiveButton ([9d0d029](https://github.com/George-Madeley/Forest-UI/commit/9d0d0294f3d0659fda41735d0b0c2945920430a0))
- **forest-ui:** add unit tests for retryAsync ([ea39c9b](https://github.com/George-Madeley/Forest-UI/commit/ea39c9bffd27ac0727d797d46f2aff901b404f29))
- **forest-ui:** add unit tests for the component class files ([c082af3](https://github.com/George-Madeley/Forest-UI/commit/c082af3c4e85d06900609096424fc683025ba7f1))
- **forest-ui:** add unit tests for the coordinate utilities ([66e5084](https://github.com/George-Madeley/Forest-UI/commit/66e5084289ec137314ee886d173ea6e25541af94))
- **forest-ui:** add unit tests for the dialog components ([0f8cb79](https://github.com/George-Madeley/Forest-UI/commit/0f8cb798f53a53a2bbe0c2859e034ec68a31fe58))
- **forest-ui:** add unit tests for the grpc module ([0678407](https://github.com/George-Madeley/Forest-UI/commit/06784078bb264436c554d1679bbd225b53d2f1c7))
- **forest-ui:** add unit tests for the labels module ([c46ce68](https://github.com/George-Madeley/Forest-UI/commit/c46ce68d2c692d7a79263dd7d4818431005a86d8))
- **forest-ui:** add unit tests for the prototype overrides ([4825050](https://github.com/George-Madeley/Forest-UI/commit/4825050b42b41b44188708d8e88e4cd46c09246d))
- **forest-ui:** add unit tests for the storage hooks ([060ef6c](https://github.com/George-Madeley/Forest-UI/commit/060ef6c622aa96688bdcada2564a73399a733f02))
- **forest-ui:** add unit tests for ThemeSwitcher ([d2f9b34](https://github.com/George-Madeley/Forest-UI/commit/d2f9b34262967e8729073b1152cc1a1a704ad268))
- **forest-ui:** add unit tests for ToggleForm ([f2bf016](https://github.com/George-Madeley/Forest-UI/commit/f2bf016fda38859f0f08a0cbfa3c1fae64821ff7))
- **forest-ui:** add unit tests for useAppTheme, useBlocker and useActivePage ([5b97209](https://github.com/George-Madeley/Forest-UI/commit/5b97209634df1a9dd94167ffc9d5c0d85d001909))
- **forest-ui:** add unit tests for useArray ([0321906](https://github.com/George-Madeley/Forest-UI/commit/032190633d7559966aac3b2b1c0101cd740c9969))
- **forest-ui:** add unit tests for useEventListener ([c6c7bb7](https://github.com/George-Madeley/Forest-UI/commit/c6c7bb77c46cf34063f2b20aedafa32633db6cab))
- **forest-ui:** add unit tests for useLoading and the context accessor hooks ([7cbc3ee](https://github.com/George-Madeley/Forest-UI/commit/7cbc3ee3f6b41314218d26fcf5dfb30eb66ab3ef))
- **forest-ui:** add unit tests for usePrevious ([f800357](https://github.com/George-Madeley/Forest-UI/commit/f80035751afd52c35d3b3925ae67e8cb130a588e))
- **forest-ui:** add unit tests for useSize and useWindowSize ([51a9cd8](https://github.com/George-Madeley/Forest-UI/commit/51a9cd8f6949a314ce59fa14cb2d67f1d531dc01))
- **forest-ui:** add unit tests for useSsr ([b610e17](https://github.com/George-Madeley/Forest-UI/commit/b610e17bf24be50a0c35301e42affb544014ffc3))
- **forest-ui:** add unit tests for useStateWithHistory ([938bc15](https://github.com/George-Madeley/Forest-UI/commit/938bc15d7bcd97e95c40ac05528119d8577c85ae))
- **forest-ui:** add unit tests for useTimeout and useDebounce ([bfe18e6](https://github.com/George-Madeley/Forest-UI/commit/bfe18e680fb57f82ab20b1b962fc1dbfe3c5a961))
- **forest-ui:** add unit tests for useToggle ([ac8e345](https://github.com/George-Madeley/Forest-UI/commit/ac8e3457c528db3759fa1e467b55a79e0b295f83))
- **forest-ui:** add unit tests for useUpdateEffect and useOnMount ([638fa75](https://github.com/George-Madeley/Forest-UI/commit/638fa75a2ba758064e2a0ad76c2f3b304c6a872a))
- **forest-ui:** add Vitest unit tests and move isHtml into its own folder ([b52768d](https://github.com/George-Madeley/Forest-UI/commit/b52768d7b7cd0fc71fcf63d4332c88049175690b))
- **forest-ui:** cover NotiProvider's options in the noti integration tests ([d6b05e2](https://github.com/George-Madeley/Forest-UI/commit/d6b05e26d677288581c28270e994ce0118a0cfa3))
- **forest-ui:** enforce coverage thresholds ([e9e0aae](https://github.com/George-Madeley/Forest-UI/commit/e9e0aae8a28bbed9804745ce742da82e1f913eb6))
- **forest-ui:** raise the coverage thresholds ([766b194](https://github.com/George-Madeley/Forest-UI/commit/766b1946a72dcc08c270436eb7ef8194c4fe0e54))
- **forest-ui:** scaffold a unit test for every new component ([4243ec0](https://github.com/George-Madeley/Forest-UI/commit/4243ec0e56b895eea1f5e747978adc7b11357436))
- **forest-ui:** test mapProperties and export it from @forest/ui ([ed7a486](https://github.com/George-Madeley/Forest-UI/commit/ed7a486d97b565531e5c61cd58829ca41945960f))
- require an accessibility test for every library component ([32e50aa](https://github.com/George-Madeley/Forest-UI/commit/32e50aaad27dd5071733d952b3331da2bdfbe809))

### Build

- **forest-geomap:** add the test dependencies ([fe310fd](https://github.com/George-Madeley/Forest-UI/commit/fe310fdb76f0ca03d3a69e432a6580ad75712b9f))
- **forest-geomap:** typecheck the accessibility test as Node code ([4cdd1cf](https://github.com/George-Madeley/Forest-UI/commit/4cdd1cf8a66f7d22662cca4215e406571723dc99))
- **forest-ui:** require Node 20.19 and fix the manifests for publishing ([49cf9cd](https://github.com/George-Madeley/Forest-UI/commit/49cf9cdeecb827d1dafe762508f10ae2d6d8fc98))
- create a GitHub release and publish before the release commit ([d9338f7](https://github.com/George-Madeley/Forest-UI/commit/d9338f7247eb56ac5d22443cfe3b911ccb7ced24))
- publish the packages to npmjs.org on every release ([d006871](https://github.com/George-Madeley/Forest-UI/commit/d0068712c90775c90d44d178964b0d953b73f76d))

### CI/CD

- only publish the packages when the publish input is set ([78dd760](https://github.com/George-Madeley/Forest-UI/commit/78dd7605e8b7a6c967b4ed7f54c89c5c5e185b9e))
- run the @forest/geomap tests alongside @forest/ui ([914df3a](https://github.com/George-Madeley/Forest-UI/commit/914df3a07785798bf240ceb0cb44ba48c84aefc9))
- run the @forest/ui unit tests before the build ([5fa12e7](https://github.com/George-Madeley/Forest-UI/commit/5fa12e767f34f092e9ee21b0ab9c06807f59f991))
- test @forest/geomap against @forest/ui's source ([9ac6c4e](https://github.com/George-Madeley/Forest-UI/commit/9ac6c4eac2d9eba7c0f46e6308ada5d5c0fdf38b))

## [2.0.0](https://github.com/George-Madeley/Forest-UI/compare/v1.7.0...v2.0.0) (2026-11-06)

### ⚠ BREAKING CHANGES

- **forest-ui:** the modules listed above are no longer exported from `@forest/ui`. Import them from their own path instead, e.g. `import PasswordField from "@forest/ui/components/PasswordField"`.
- **forest-ui:** string notifications containing HTML now render as plain text. Pass `{ html: true }` to `addNoti` for trusted HTML content.

### Features

- **forest-geomap:** add GeoMap layers, layer registry, layer control and loading indicator ([925ec1c](https://github.com/George-Madeley/Forest-UI/commit/925ec1c061e4ae4f3f5e221dda1fd7248e971d69))
- **forest-geomap:** add GeoMap offline tile caching, download control and offline list ([f3cd093](https://github.com/George-Madeley/Forest-UI/commit/f3cd093b95502169ebe14aa27fd0dfaabd0792e4))
- **forest-geomap:** add GeoMap shapes, shape editing, drawing, draw and fit-bounds controls ([b995101](https://github.com/George-Madeley/Forest-UI/commit/b9951017bd15b8a24e2e0fc02f4d1187284ea376))
- **forest-geomap:** add GeoMap zoom, scale and coordinates controls ([79f1139](https://github.com/George-Madeley/Forest-UI/commit/79f11396e63579c2e9c40e533c2897c7d97a3a86))
- **forest-geomap:** add GeoMapDevice, focus/follow behaviour and GeoMapFocusControl ([44e6912](https://github.com/George-Madeley/Forest-UI/commit/44e6912c494a20870b72be25eeb70b9ee8bda90e))
- **forest-geomap:** create @forest/geomap package with GeoMap root component, provider, hook and context ([6ede6ac](https://github.com/George-Madeley/Forest-UI/commit/6ede6accf8d6499a90f88a4c49b94a4e65c7c50b))
- **forest-ui:** add a sectioned ToggleForm variant and space nested open forms apart ([b18ce31](https://github.com/George-Madeley/Forest-UI/commit/b18ce31bfe7ae59188b696a6bc96382985f12eda))
- **forest-ui:** add Account component showing the signed-in user with sign-in and sign-out ([2dd530f](https://github.com/George-Madeley/Forest-UI/commit/2dd530fe0dbdd59df96cb631fb4e53bd94b8a571))
- **forest-ui:** add geographicCenter coordinate utility ([b324dbf](https://github.com/George-Madeley/Forest-UI/commit/b324dbfa338a69374ca1120c2989748be205e849))
- **forest-ui:** add session and authentication to AppProvider with useSession and useAuthentication ([0b6ece0](https://github.com/George-Madeley/Forest-UI/commit/0b6ece0ff3fc4c27f0e92a6faa389fd82aeb55c3))
- **forest-ui:** add toSorted and EnumLabelCollection.from to label collections ([15eff1f](https://github.com/George-Madeley/Forest-UI/commit/15eff1f72105c56296b141e65bd9de98bc4da131))
- implement Number.clamp, toFixedDown and withUnits ([6f3cc04](https://github.com/George-Madeley/Forest-UI/commit/6f3cc04e0c7d060b970f6bd18f1ce433284f07ee))

### Fixes

- added emotion caching to AppThemeProvider ([67909ee](https://github.com/George-Madeley/Forest-UI/commit/67909ee007560a31db93a67cffed511a5cf88536))
- **forest-geomap:** apply scrollWheelZoom changes after the map is created and keep GeoMap's refs stable ([6c24922](https://github.com/George-Madeley/Forest-UI/commit/6c249220926e8600b4eccc74f134f2915b61dd97))
- **forest-geomap:** clear a shape's vertex selection when a vertex is added or removed ([6a4647e](https://github.com/George-Madeley/Forest-UI/commit/6a4647ea7c6373df70c63c3777abc64425718ee8))
- **forest-geomap:** count downloaded tiles as done only once committed, and batch tile store reads and writes ([4739bb8](https://github.com/George-Madeley/Forest-UI/commit/4739bb8f159a18461440960b5ef278123eddebef))
- **forest-geomap:** free saved-tile object URLs on abort and build offline tile URLs as Leaflet does ([0c6f03f](https://github.com/George-Madeley/Forest-UI/commit/0c6f03f7c3071e708f61b3eb72fcb17b0ec7619e))
- **forest-geomap:** handle empty and closed GeoJSON rings and remove layers replaced by a duplicate name ([07b8827](https://github.com/George-Madeley/Forest-UI/commit/07b88273db39dcc1268abbed74bdecbc7b5f0827))
- **forest-geomap:** keep the GeoMap context and layer registrations stable when change callbacks are inline ([b66c249](https://github.com/George-Madeley/Forest-UI/commit/b66c24945e11b3f7c196b8d76fce2b344841687d))
- **forest-geomap:** refresh GeoMapOfflineList one read at a time and at most every 2 seconds ([56190d8](https://github.com/George-Madeley/Forest-UI/commit/56190d8ef9c204f3e056a0f1611940eb24a45739))
- **forest-geomap:** ship theme override declarations and declare side effects and missing dependencies ([d14d394](https://github.com/George-Madeley/Forest-UI/commit/d14d394df30c132453a8d5ec4f9a4b8242115be6))
- **forest-geomap:** snap edit handles back to their position when an edit is rejected ([703c37d](https://github.com/George-Madeley/Forest-UI/commit/703c37d15c522781fa51b3a87e55ea856203e1f5))
- **forest-geomap:** throttle coordinate, scale and draw-preview updates and compare stable values without JSON ([168c54f](https://github.com/George-Madeley/Forest-UI/commit/168c54f2c9fc0e46825f3954c612995250a67303))
- **forest-ui:** cancel timers on unmount and make storage hooks hydration-safe ([2450650](https://github.com/George-Madeley/Forest-UI/commit/2450650e0f37ea4f578b51e8ba1b4c07fff4954e))
- **forest-ui:** declare @mui/utils as a peer dependency ([6a03aef](https://github.com/George-Madeley/Forest-UI/commit/6a03aef782356583c014f8b05ea550dff75763e9))
- **forest-ui:** define global helpers as non-enumerable properties ([c0cdeec](https://github.com/George-Madeley/Forest-UI/commit/c0cdeecb12732cde6b6a06e8b4af77902ab093f6))
- **forest-ui:** keep Next.js app-router pages server-rendered ([ef0d89a](https://github.com/George-Madeley/Forest-UI/commit/ef0d89a41e4acacb27a1cdd9b1e8eb43fd945cb6))
- **forest-ui:** keep useToggle's overloaded type so toggleValue can be passed as an event handler ([f0dce4e](https://github.com/George-Madeley/Forest-UI/commit/f0dce4ebb90666b4d5603b444a0c121d26323b66))
- **forest-ui:** make Link, PageContainer and useActivePage work without a router, keep query and hash ([e42aa2d](https://github.com/George-Madeley/Forest-UI/commit/e42aa2ddc6d96daa8a5d4c8c4738fdb5ca44bb52))
- **forest-ui:** mark contexts, hooks and providers as client modules ([b6146bc](https://github.com/George-Madeley/Forest-UI/commit/b6146bcddc508e82274f9351647b37e3db9f1db7))
- **forest-ui:** memoise provider context values and stop gRPC options leaking into queries ([400816b](https://github.com/George-Madeley/Forest-UI/commit/400816bb5424535744c80985be863ab462dfe352))
- **forest-ui:** name useNoti and NotiProvider in useNoti's missing-provider error ([58ffe1b](https://github.com/George-Madeley/Forest-UI/commit/58ffe1b22cb5fd8387d9831e82dc4a7f3e4d0a55))
- **forest-ui:** register PhoneField theme overrides in the theme augmentation ([8d1a19e](https://github.com/George-Madeley/Forest-UI/commit/8d1a19eaa50a2edd037a0f7bf3931b4ab30c97a9))
- **forest-ui:** restore the @forest/ui build after PromptDialog's event type change ([ce130a1](https://github.com/George-Madeley/Forest-UI/commit/ce130a1c07a74edc7f547796fcca24f30e16dcdd))
- **forest-ui:** ship theme augmentation types in dist ([7bbd6b5](https://github.com/George-Madeley/Forest-UI/commit/7bbd6b53d931b5c7d37813776fc7bfd77fb28138))
- **forest-ui:** start the DashboardLayout sidebar in its viewport default after server rendering ([5321226](https://github.com/George-Madeley/Forest-UI/commit/5321226041495391cb872f79a22c74e2fb6f4f01))
- **forest-ui:** type PromptDialog's submit handler with SyntheticEvent so it compiles with older React types ([39c73d0](https://github.com/George-Madeley/Forest-UI/commit/39c73d074be6e0e7a2b6bf732d34fe56d0662ba8))
- call the latest callback ([89e929f](https://github.com/George-Madeley/Forest-UI/commit/89e929f6e1d24e27f06d1de4f214f218775e1a36))
- **coordinates:** pad and carry DDM/DMS values, keep fractional seconds ([cd71383](https://github.com/George-Madeley/Forest-UI/commit/cd713838f848d41d92de8745b0571478f96e52b8))
- dashboard items with no visible children are now rendered as items and not dropdowns ([b709e4a](https://github.com/George-Madeley/Forest-UI/commit/b709e4abdda65ae274c9a5dbbc58e51210f2111f))
- Dashboard lists can now be auto-expanded when list entries are dynamically fetched at runtime ([b1a4e9d](https://github.com/George-Madeley/Forest-UI/commit/b1a4e9d2e90cf0e1eefeeb72cf4ea1d08dc0cbe8))
- keep falsy stored values on load ([adf09ab](https://github.com/George-Madeley/Forest-UI/commit/adf09ab5d03e2810836a21222857ea615d7d1dac))
- let the browser handle external and modified clicks ([4bdcb3d](https://github.com/George-Madeley/Forest-UI/commit/4bdcb3de4296547692650105f9264e5e5bcfa1ee))
- merge tooltip slot props and fix classes name ([a52a427](https://github.com/George-Madeley/Forest-UI/commit/a52a4275d663d807dea414e2449892f850f23a28))
- read search params with useSearchParams ([182430b](https://github.com/George-Madeley/Forest-UI/commit/182430b0fd302b321433921c000b00d47dc046ac))
- remove debug console logs ([b2c23cf](https://github.com/George-Madeley/Forest-UI/commit/b2c23cfaf30342ea0ea330c2019a24b1b1c58926))
- rename getIconButtonUtilityClass to getIconStatusUtilityClass ([02de102](https://github.com/George-Madeley/Forest-UI/commit/02de102baa2eb38849794d5032cc4c687bc12819))
- stop props overriding the adapter's router ([6ad3eed](https://github.com/George-Madeley/Forest-UI/commit/6ad3eeda88b1ff31aa83ee00f386aa4f6a369877))
- title resolvers now receive all dynamic route params as an object ([67c2acd](https://github.com/George-Madeley/Forest-UI/commit/67c2acd81199187db5fffb839226f8633346de45))
- toggle from the mode on screen ([97871e5](https://github.com/George-Madeley/Forest-UI/commit/97871e5d3934f74662b38467a2087697663df803))
- **web:** give every docs page its own title and description ([3ee24a1](https://github.com/George-Madeley/Forest-UI/commit/3ee24a159145b1b585007d3b26c0f2116237547e))
- **web:** show the released version in the footer instead of v0.0.0 ([01a19c8](https://github.com/George-Madeley/Forest-UI/commit/01a19c8de456998d7114af241d5dc58d4aa6c53b))
- **web:** stop exposing getPageId as a server action, import motion/react, and fix stale docs link text ([4c39712](https://github.com/George-Madeley/Forest-UI/commit/4c397124b82508ccc43a845faaaff8cd1b0072fe))

### Performance Improvements

- **web:** highlight code with PrismLight and register only the languages the docs use ([8f45970](https://github.com/George-Madeley/Forest-UI/commit/8f4597079f71c4b48b52dbd88c64225f270acb0a))
- **web:** load each library's docs search index on first use instead of embedding it in every page ([6c70bd3](https://github.com/George-Madeley/Forest-UI/commit/6c70bd3f355c07419b5ae957e5b2838988ba960f))
- **web:** load the home page's GeoMap demo only when it nears the viewport ([f2ce531](https://github.com/George-Madeley/Forest-UI/commit/f2ce5317a13cd2747ef9276e2ca867b73a22f5c7))
- **web:** remove unused KaTeX stylesheet and math plugins ([487641b](https://github.com/George-Madeley/Forest-UI/commit/487641b52a469b8d7b0c858cdcf7ba036046ba61))
- **web:** skip API and dependency generation when its inputs are unchanged ([735674d](https://github.com/George-Madeley/Forest-UI/commit/735674d01b8421b26bc5c00559ed540642647521))

### Documentation

- add missing JSDoc to @forest/ui ([80571ae](https://github.com/George-Madeley/Forest-UI/commit/80571ae853bdea350ca1590cfca95f3f28aca14e))
- added API pages ([e70f643](https://github.com/George-Madeley/Forest-UI/commit/e70f6436a442810ba346e5c7731b5d9a9119c57b))
- added props table ([36a1267](https://github.com/George-Madeley/Forest-UI/commit/36a12678ae03fb8f2fef86ae4aa9154084a0c8fd))
- added search bar to library pages ([62b2b9d](https://github.com/George-Madeley/Forest-UI/commit/62b2b9d79d6db64686c58d352fa2d5f78ea61229))
- restructure sidebar navigation into collapsible groups ([078ecdc](https://github.com/George-Madeley/Forest-UI/commit/078ecdc860c0074b23359f6a5a70bab01b172556))
- search bar now includes tag-based searching ([68be298](https://github.com/George-Madeley/Forest-UI/commit/68be298b0ec28f5f3283372c1d32ce3d48bc8ef7))
- **web:** document which GeoMap modules can be imported on the server ([1b10e82](https://github.com/George-Madeley/Forest-UI/commit/1b10e82fd693dfefa3deacd685f9c14e2b0d0b96))
- **web:** split docs into per-library dashboards and add Forest GeoMap section ([fe7c615](https://github.com/George-Madeley/Forest-UI/commit/fe7c615af6c9b065e1bc2ceac135107e5dc18a95))

### Styles

- require JSDoc on non-exported items ([bc7e2c4](https://github.com/George-Madeley/Forest-UI/commit/bc7e2c457c8ce7a974be1a1f6edb529e03abd6e5))

### Chores

- add GitHub PR and feature request templates and sync issue template versions on release ([8c093b8](https://github.com/George-Madeley/Forest-UI/commit/8c093b894444e869bf927eaa6c4bb04e4906a474))
- added claude support ([2c16081](https://github.com/George-Madeley/Forest-UI/commit/2c160818963feeed13ec9e122f201c5d0027360f))
- ran claude init ([d06dcc4](https://github.com/George-Madeley/Forest-UI/commit/d06dcc47ec6aaf1d038bb3ceb39c65f5ea567999))

### Build

- **forest-geomap:** fixed unsyned yarn lock file ([5c050b3](https://github.com/George-Madeley/Forest-UI/commit/5c050b3af55d7eba2eae3ecb97e2696e479cc3a1))
- **forest-geomap:** update yarn.lock for the @mui/utils peer and rollup-preserve-directives devDependency ([d7f5c47](https://github.com/George-Madeley/Forest-UI/commit/d7f5c47e6061bd2ce82cd02ec7d9bb9857823476))
- fixed dependency issues ([5888696](https://github.com/George-Madeley/Forest-UI/commit/5888696c601fcd557db8f94d98004edc1038ef5d))
- report missing documentation ([ddf9fa2](https://github.com/George-Madeley/Forest-UI/commit/ddf9fa24fc7bd60a3d781438a471cd5467b9775a))
- **web:** upgrade Next.js to 16.4.5 ([c488a8e](https://github.com/George-Madeley/Forest-UI/commit/c488a8ea410cbaf4297d2afb78de419683633180))

### CI/CD

- added script to sync package.json version with the root ([86d408f](https://github.com/George-Madeley/Forest-UI/commit/86d408f280c16f3c528bbe7d6d222ac2188f7e66))
- **forest-geomap:** build @forest/geomap in CI and the deploy image ([ba5ab76](https://github.com/George-Madeley/Forest-UI/commit/ba5ab76865567c5fa4c1a4cda7826a2364988c50))
- changelog now formatted after generation ([3e0ab72](https://github.com/George-Madeley/Forest-UI/commit/3e0ab727006dea85c2454d78096c32ed10b95d9d))
- drop unused build-stage packages from Dockerfile.deploy and cache Yarn downloads ([95b9d16](https://github.com/George-Madeley/Forest-UI/commit/95b9d16fdcae560e8eca385ebd219dec2c964f15))
- exclude .git, .devcontainer and the playground from the Docker build context ([dd34f26](https://github.com/George-Madeley/Forest-UI/commit/dd34f26d5d550ee511d28052a49390a3b36871bb))
- let the release prepare step update yarn.lock ([f83486b](https://github.com/George-Madeley/Forest-UI/commit/f83486baba98002492b21f053444786a2802d85c))
- tag and smoke-test the Docker image with the upcoming version before releasing ([a736a6a](https://github.com/George-Madeley/Forest-UI/commit/a736a6a627e990fb7915c53ebb6c2d5cec3dd6a5))

### breaking

- **forest-ui:** declare sideEffects and export optional-peer modules only by deep import ([f47f353](https://github.com/George-Madeley/Forest-UI/commit/f47f3535b7ea64ded56b61d63bc13552dbfe913c))
- **forest-ui:** render notification HTML only when opted in with `html` ([5aac8f0](https://github.com/George-Madeley/Forest-UI/commit/5aac8f013f90ffc8e0457dd5664fdb8ab4674b1e))

## [1.7.0](https://github.com/George-Madeley/Forest-UI/compare/v1.6.0...v1.7.0) (2026-09-27)

### Features

- expanded labels API to include value-based overwrites ([64c6473](https://github.com/George-Madeley/Forest-UI/commit/64c6473fcf30973fe10a0b844fbab577b74426f6))
- expanded the InfoLabel API to now provide the ability to overwrite the default icons ([ecda599](https://github.com/George-Madeley/Forest-UI/commit/ecda599305f19814566c3a253beea7453adef2ab))
- migrate toolpad-core into forest-ui with an improved API ([a55889e](https://github.com/George-Madeley/Forest-UI/commit/a55889e237d7538735deecc7547bf5e9e6aef130))
- MUI theme enhanced Noti components ([86173c2](https://github.com/George-Madeley/Forest-UI/commit/86173c27c1cb63d12d4cebc0a9dd891536fbba9b))
- MUI theme enhanced PasswordField ([2568bc0](https://github.com/George-Madeley/Forest-UI/commit/2568bc0fdc58e861a047b5ec5bcb6999638153ec))
- MUI theme enhanced PhoneField ([3289831](https://github.com/George-Madeley/Forest-UI/commit/3289831e8a55b254940ec57ff0ee3eebaf2126b3))
- MUI theme enhanced PlateButton ([696411e](https://github.com/George-Madeley/Forest-UI/commit/696411e9d3e06a165f695365aaeee4ff82e1611f))
- overhauled labels API ([e07b82b](https://github.com/George-Madeley/Forest-UI/commit/e07b82b572d09de3bbfcfa2d5d64859862023fe9))
- removed code sandbox ([c3756dd](https://github.com/George-Madeley/Forest-UI/commit/c3756dd8335edd93ab8a3d3cb08be800f7beba1a))
- updated `ResponsiveButton` API to now be MUI Enhanced ([319fa19](https://github.com/George-Madeley/Forest-UI/commit/319fa19803b73f9135317b8cbd0c3c2078d18f58))
- updated `ToggleForm` API to now be MUI Enhanced ([7167e7b](https://github.com/George-Madeley/Forest-UI/commit/7167e7bc80c7ff57008bb6214e379ed0645e424a))

### Fixes

- a multitude of fixes ([deec9ba](https://github.com/George-Madeley/Forest-UI/commit/deec9ba5c0733e72bbfbe37fd6c983b92a040b26))
- coordinate field to handle negative and decimal numbers in an eay to manage way ([1a5cb97](https://github.com/George-Madeley/Forest-UI/commit/1a5cb97e6f8d91ed8a01bacee6ff7953539ba1fe))
- CoordinateField not showing 0 value ([d761382](https://github.com/George-Madeley/Forest-UI/commit/d761382e21f3874e6d8e563bb867c59b30552777))
- password field no longer auto completes or makes suggestions ([e3958e1](https://github.com/George-Madeley/Forest-UI/commit/e3958e1cc96c9a574e63d932cb8290a868806f27))
- phone field flags now have a fixed width of 25px ([8b8252a](https://github.com/George-Madeley/Forest-UI/commit/8b8252aaba42a9000434d1b49f68f53f22a4e00e))

### Reverts

- removed expandable card ([a81fae6](https://github.com/George-Madeley/Forest-UI/commit/a81fae6cf1346b5dd5713a68f65d7d5d93522741))
- removed InfoButton ([e8f42b5](https://github.com/George-Madeley/Forest-UI/commit/e8f42b57fac7c87f7eb40c02909c799d805aa71c))
- removed learning resources ([2ffe74e](https://github.com/George-Madeley/Forest-UI/commit/2ffe74e11b996bda0cb288ba80e7cc9abbcda515))

### Documentation

- added documentation for `PageContainer`, `DashboardLayout`, ([e5b7be7](https://github.com/George-Madeley/Forest-UI/commit/e5b7be73963f5b56c4de856300a76ccc946fe7bf))

### Refactors

- moved documentation website away from toolpad core ([857e6a4](https://github.com/George-Madeley/Forest-UI/commit/857e6a45c996372a360472f6fb99b34a6d584eef))
- **web:** move MuiEnhancedDialog into its own file ([d2880f3](https://github.com/George-Madeley/Forest-UI/commit/d2880f3d6c7584d92f25497279832b3165d2844c))

### Tests

- added test playground ([b6e7b31](https://github.com/George-Madeley/Forest-UI/commit/b6e7b3114199294a45c296bc3c0d166402a44043))

### Build

- added dev containers ([1567fee](https://github.com/George-Madeley/Forest-UI/commit/1567fee42633bfda72f98954438ba10aeffa80d5))
- added inkscape to deployment docker image ([a90a8f4](https://github.com/George-Madeley/Forest-UI/commit/a90a8f490ad5b260be931043548880b5a14f1cb3))
- fixed Next.js build warnings ([906d497](https://github.com/George-Madeley/Forest-UI/commit/906d49733a92e5e893d7b0b7e2df66fc22b861a1))
- fixed typechecking when building ([3c60bd4](https://github.com/George-Madeley/Forest-UI/commit/3c60bd48cf2d5add42df9dd1c6e4bb2c56ee2181))
- removed `interop` arg ([d65c4a3](https://github.com/George-Madeley/Forest-UI/commit/d65c4a3c5132b13299a0d4aa6c8fe46da1b184c4))
- updated forest-ui build output ([eb67a95](https://github.com/George-Madeley/Forest-UI/commit/eb67a958ff81773f04d01eceeca2fba26fffb8ab))
- updated web to MUIv9 ([3c5608f](https://github.com/George-Madeley/Forest-UI/commit/3c5608fc8182cd8f6ed91b38345d1132fb726b5f))
- build the docs site with tsx on Debian bookworm ([fd4bd24](https://github.com/George-Madeley/Forest-UI/commit/fd4bd2458ef84c1c2202c2ac200d6ac50e0ba79e))

### CI/CD

- added docker deploy image to CI build ([16209e3](https://github.com/George-Madeley/Forest-UI/commit/16209e3490c497ad7324bac72313f86131f83553))
- fix the Docker build ([d73e5d2](https://github.com/George-Madeley/Forest-UI/commit/d73e5d2f3143559c8e2f607015bcc52e04b0c414))

## [1.6.0](https://github.com/George-Madeley/Forest-UI/compare/v1.5.2...v1.6.0) (2026-07-31)

### Features

- add useBlocker ([c7ac604](https://github.com/George-Madeley/Forest-UI/commit/c7ac6045dc9cdf2c42c74daf7cc1f95a4b399c4b))
- added gRPC method hook to get a gRPC method (unary and/or stream) without the tanstack query wrappers ([3ad1ac1](https://github.com/George-Madeley/Forest-UI/commit/3ad1ac1ddb78a37804bd540e82364609b76eb779))
- added useOnMount hook ([6691f8d](https://github.com/George-Madeley/Forest-UI/commit/6691f8d59d906bba41e9824e83d85246b845cd18))

### Fixes

- code sandboxes by no longer building the forest-ui library and instead just copying the source code ([6aa43e1](https://github.com/George-Madeley/Forest-UI/commit/6aa43e1f046d4f35ecb987de14e0ced05cedc529))
- homepage layout ([f3fb2da](https://github.com/George-Madeley/Forest-UI/commit/f3fb2da4fd9506bd3458a4975fa90d46a2b11521))
- missing dependencies in demos ([cdcb635](https://github.com/George-Madeley/Forest-UI/commit/cdcb63505a37d823c86c263d825c1dc09ebcc9a1))
- missing globals types ([ad2b571](https://github.com/George-Madeley/Forest-UI/commit/ad2b571b45e2cbf1cb3504752a1d1c887051e361))

### Documentation

- added documentation for the blocker feature ([5909626](https://github.com/George-Madeley/Forest-UI/commit/59096262cc0103a12cf309ebdf1335f94e28139a))
- added info on tauri icon command ([a54fcb6](https://github.com/George-Madeley/Forest-UI/commit/a54fcb6037032db409034e612fd61b6cd8a8b6e4))
- update gRPC documentation to include `useGrpcMethod` ([780ac4b](https://github.com/George-Madeley/Forest-UI/commit/780ac4beecd685189290d632b0af0f6732a64045))

### Styles

- fixed lint issues ([0d82af4](https://github.com/George-Madeley/Forest-UI/commit/0d82af4a5a6a0f603d334700a6593dca97371db1))
- fixed linting issues ([4c5f613](https://github.com/George-Madeley/Forest-UI/commit/4c5f6135e39fbcb3ad499c103f25b13d678d08e2))

### Refactors

- renamed `forest-ui` route to `docs` ([cbc3d4a](https://github.com/George-Madeley/Forest-UI/commit/cbc3d4af5af7efae96987688fbee8d7373850b56))

### Tests

- code preview now shows console if in dev mode ([44e4083](https://github.com/George-Madeley/Forest-UI/commit/44e4083644207c287d5ae024b57d1dc762faba4b))

### Build

- updated the usage of the MUI API to be MUI v9 compliant ([9a50064](https://github.com/George-Madeley/Forest-UI/commit/9a50064758b14b763c40282e8479df78af486f3f))

## [1.5.2](https://github.com/George-Madeley/Forest-UI/compare/v1.5.1...v1.5.2) (2026-04-29)

### Build

- docker deploy clones submodules instead of initializing them ([598a484](https://github.com/George-Madeley/Forest-UI/commit/598a4846a576579802a99ca6337aad0ecd7df89d))

## [1.5.1](https://github.com/George-Madeley/Forest-UI/compare/v1.5.0...v1.5.1) (2026-04-29)

### Build

- improved docker image build times for deployment image ([17a73a7](https://github.com/George-Madeley/Forest-UI/commit/17a73a7c33cddc7e4b8d60637ac0e90457aca066))

## [1.5.0](https://github.com/George-Madeley/Forest-UI/compare/v1.4.0...v1.5.0) (2026-04-29)

### Features

- added a usePreDebounce hook ([7cff4f7](https://github.com/George-Madeley/Forest-UI/commit/7cff4f7f68e198d4473a799bd1bf936484af7c51))

### Documentation

- fixed logo on README file ([ef63d6e](https://github.com/George-Madeley/Forest-UI/commit/ef63d6e8a967d91706a90c369010a109811b94c4))

### Build

- audited packages ([9409b66](https://github.com/George-Madeley/Forest-UI/commit/9409b66732b85bd2d3f84cb31974f49143ff8e1e))

## [1.4.0](https://github.com/George-Madeley/Forest-UI/compare/v1.3.0...v1.4.0) (2026-04-01)

### Features

- added custom icons ([ed2f44a](https://github.com/George-Madeley/Forest-UI/commit/ed2f44a0130bca39acdc1f36f4641fc54a56c1f8))

### Fixes

- icon file name miss-spellings ([628beb7](https://github.com/George-Madeley/Forest-UI/commit/628beb7a83bc3f3f46787fbbd5b27802a252894e))

### Documentation

- added dialog explaining icon usage ([4b18709](https://github.com/George-Madeley/Forest-UI/commit/4b187091354b0e86c46ad2f1c25dfa824f1a38d4))
- added icons page to web ([a2c9f41](https://github.com/George-Madeley/Forest-UI/commit/a2c9f4173d255dc691a095dad6f7d0c977704acc))
- added search bar for list of icons ([403bd14](https://github.com/George-Madeley/Forest-UI/commit/403bd14c923beaa555a93e7a371304d47799661c))
- added tutorial on how to create your own MUI icons ([16eb48e](https://github.com/George-Madeley/Forest-UI/commit/16eb48ebd1d4056cfef4e0497b183a7ea424a517))

### Styles

- fixed linting issues ([442b224](https://github.com/George-Madeley/Forest-UI/commit/442b224c80e273601f712294017861e058bd7c17))

### Chores

- added workspace file ([fb62eff](https://github.com/George-Madeley/Forest-UI/commit/fb62eff45e85f91c33a0a8d99b635055293f60e5))

### Refactors

- split IconList and IconDialog into two separate components ([80c602e](https://github.com/George-Madeley/Forest-UI/commit/80c602eeda2b4ac01735bce22519fa451b2bb638))

## [1.3.0](https://github.com/George-Madeley/Forest-UI/compare/v1.2.1...v1.3.0) (2026-03-30)

### Features

- added CSS classes to Icon Status component depending on applied color ([ced605d](https://github.com/George-Madeley/Forest-UI/commit/ced605d5d63afd0766b6f6675d107e27d2183c66))

## [1.2.1](https://github.com/George-Madeley/Forest-UI/compare/v1.2.0...v1.2.1) (2026-03-27)

### Documentation

- updated docs to include build and deployment guidelines ([6730134](https://github.com/George-Madeley/Forest-UI/commit/673013452c9961077730200877d181f6e3945fe8))

## [1.2.0](https://github.com/George-Madeley/Forest-UI/compare/v1.1.1...v1.2.0) (2026-03-26)

### Features

- added a prop to PhoneField allowing developers to host the flags locally instead of fetching from a thrid-party API ([814740a](https://github.com/George-Madeley/Forest-UI/commit/814740a55fd13b7d34fb873b3e392f03b1ce6267))
- added flag download script ([3a9d85f](https://github.com/George-Madeley/Forest-UI/commit/3a9d85faef3c59d74ce4f3d3d7e77caa1e51466e))
- added onVisibilityChange callback prop to PasswordField ([6619c7d](https://github.com/George-Madeley/Forest-UI/commit/6619c7d62e6a29132531ee5b3615df34bf2509ee))
- added severity to InfoLabel ([7b6db4b](https://github.com/George-Madeley/Forest-UI/commit/7b6db4b686c0f3e6591aac58e3bfc388ed77d750))
- added wrapper for FontAwesome Icon to adhere to MUI standards ([d08dcee](https://github.com/George-Madeley/Forest-UI/commit/d08dceea2a7fa7d573a7e44d5cb5d387e9005d00))
- migrated InfoLabel component to MUI theme ([8c8517d](https://github.com/George-Madeley/Forest-UI/commit/8c8517d158f4c8fc739872c35f5c586d672baa77))
- noti system now checks for serialized HTML in messages ([a4d2ae8](https://github.com/George-Madeley/Forest-UI/commit/a4d2ae88e47c2d29b54a52ccc26f995549a6d48f))

### Fixes

- browser code accessing node types ([08341b1](https://github.com/George-Madeley/Forest-UI/commit/08341b1736b802f3faa61620c8bc5ab284b05d9d))
- icon status caption styling not applying correctly ([e0aa81d](https://github.com/George-Madeley/Forest-UI/commit/e0aa81d37dd90395b0599fa9d078848b85468a7d))
- iconStatus missing classes ([7bdf128](https://github.com/George-Madeley/Forest-UI/commit/7bdf12886951e41e0bfad99ab3fe88f3e8b74789))
- info label text colour ([d8d6904](https://github.com/George-Madeley/Forest-UI/commit/d8d6904e883097af8e11d7c2c2ece3f891f18485))
- nesting and disabled state for InfoLabel ([c3aadc9](https://github.com/George-Madeley/Forest-UI/commit/c3aadc9e682bb0114ceefa91198cbde344b8d376))
- phone field not using provided src for the selected flag ([ae65eb4](https://github.com/George-Madeley/Forest-UI/commit/ae65eb4e8836733c9cb3e249c6a0a79ed8af2294))
- prevented PhoneField from prepending a "+" character on mount ([09214eb](https://github.com/George-Madeley/Forest-UI/commit/09214eb3f627d71ac203615a23051ae3639a9682))
- web build issue with parsing FontAwesome icons from server- to client-side code ([3ad4987](https://github.com/George-Madeley/Forest-UI/commit/3ad49873ebf957d574b1f7cf33e7927ba8c728ca))

### Reverts

- the prefixed + char on phone numbers is now no longer removed automatically ([56d61ca](https://github.com/George-Madeley/Forest-UI/commit/56d61ca6ed334e2fd90ddb4d369f45d8ff51be31))

### Documentation

- added documentation for changes ([a21e3b6](https://github.com/George-Madeley/Forest-UI/commit/a21e3b65935273ba6964a546a1c8b6cf0713870b))

### Styles

- fixed linting issue ([8a7272f](https://github.com/George-Madeley/Forest-UI/commit/8a7272f58000cc9b45c05898f8b1471e2faeebb7))

### Refactors

- adjusted spacing between alert and info label ([667a9f0](https://github.com/George-Madeley/Forest-UI/commit/667a9f0ec93bce886f3fe92301851fe698da7a19))
- changed the type of caption in IconStatus and provided a means to bypas the caption from being wrapped in a Typography ([9497e31](https://github.com/George-Madeley/Forest-UI/commit/9497e31f5855de24328a66584aad37d7fd9805b8))
- no longer render icon container in IconStatus if a given icon is falsy ([bc6e021](https://github.com/George-Madeley/Forest-UI/commit/bc6e021292b01fff853e2600a0968b2409d49ecf))

### Build

- fix deployment system ([3e5c201](https://github.com/George-Madeley/Forest-UI/commit/3e5c201eae792ba2d59362d2ad465cdbcd3be33d))
- fix package build script ([1fe3b5a](https://github.com/George-Madeley/Forest-UI/commit/1fe3b5a9ee67a14ccbc204e94ab8643a6de7ecca))

## [1.1.1](https://github.com/George-Madeley/Forest-UI/compare/v1.1.0...v1.1.1) (2026-03-03)

### Fixes

- decimal point issue on coordinate field component ([dcf73bf](https://github.com/George-Madeley/Forest-UI/commit/dcf73bf0032c51e967dbffa6e294c3ca22b2b6ee))
- negative coordinate issue ([0b05f50](https://github.com/George-Madeley/Forest-UI/commit/0b05f503d9fb2aff85a76b6a1b3030712a9101fc))

### Documentation

- updated CoordinateField docs to reflect recent changes ([b038ece](https://github.com/George-Madeley/Forest-UI/commit/b038ece2c9092ced92a310a21c78ef710c04c9ac))

### Styles

- fixed linting and formatting issues ([1d17aff](https://github.com/George-Madeley/Forest-UI/commit/1d17aff9a0f4bc3c19401e9e5e5c7c4bb566a7b1))

## [1.1.0](https://github.com/George-Madeley/Forest-UI/compare/v1.0.0...v1.1.0) (2026-03-03)

### Features

- added code block formatting and styling ([56dce0d](https://github.com/George-Madeley/Forest-UI/commit/56dce0d2bfcabf793f993c8fb8c144a522c6f2f1))
- added courses feature to home page ([8e7b42b](https://github.com/George-Madeley/Forest-UI/commit/8e7b42bffa6cb98271ca1f5f68834e1545670f08))
- added learning contents page ([0aaf1f7](https://github.com/George-Madeley/Forest-UI/commit/0aaf1f76b8901eba81cfc121e7ffd8990d70a411))
- added learning links to home page footer ([fae7d2b](https://github.com/George-Madeley/Forest-UI/commit/fae7d2bbd5f6689a38c443a1733d703846843266))
- added overview and license page to learn routes ([37a071c](https://github.com/George-Madeley/Forest-UI/commit/37a071c5f491fbd424f1ea3ee8a431d5bf1f4206))
- rendering all markdown documents ([e0d0e48](https://github.com/George-Madeley/Forest-UI/commit/e0d0e480431ea33aa629740cd71207ee0210fdf7))

### Fixes

- added vertical scroll to the table of contents ([b9e9a14](https://github.com/George-Madeley/Forest-UI/commit/b9e9a146012b4c976f07a71dc401291976d21123))
- code blocks startup color no matching user preferred color scheme ([141e802](https://github.com/George-Madeley/Forest-UI/commit/141e802ce9579c10f84531035c06fbc8022beb8c))
- image and code horizontal overflow ([40608f1](https://github.com/George-Madeley/Forest-UI/commit/40608f177f3ea56d5f620d12c82cbc6255c0af3a))
- images now load correctly ([f6aa766](https://github.com/George-Madeley/Forest-UI/commit/f6aa76618b249b8f8286e6eccf801d8a314f61cb))
- markdown equations now render correctly ([ea88d1c](https://github.com/George-Madeley/Forest-UI/commit/ea88d1c42c9cd9ffec2c7f3dce717cd3b639db6d))
- navigation sidebar in the `/learn/*` routes ([e77f9f8](https://github.com/George-Madeley/Forest-UI/commit/e77f9f8461676c1c5d0ef8ac321491ea61b3736d))
- removed markdown contents section from generated pages ([08bcd95](https://github.com/George-Madeley/Forest-UI/commit/08bcd95da80f8dec43cca815f92186cdbfcdc69f))
- table of contents highlighting and ordering on markdown pages ([a63aa34](https://github.com/George-Madeley/Forest-UI/commit/a63aa345054cfea460ad60d68f34c03f81e503b1))

### Styles

- fixed linting and formatting issues ([5650ca3](https://github.com/George-Madeley/Forest-UI/commit/5650ca362d114f3f8d1d4ec06e725b3bd2b591a0))

### Refactors

- grouped note navigation items via dropdown menus ([a1b3dc7](https://github.com/George-Madeley/Forest-UI/commit/a1b3dc781c8c8b5d8cdf33b326b79b31d03b5e71))
- removed border radius from courses section on homepage ([7f8a857](https://github.com/George-Madeley/Forest-UI/commit/7f8a85738f2ed53ceaacf8856ff533f53b004f04))
- split markdown files into separate smaller files ([cc1a4c7](https://github.com/George-Madeley/Forest-UI/commit/cc1a4c772922cac0b739e9f6bd45e03cd92203fe))
- switched to library for markdown to MUI components ([125cb6a](https://github.com/George-Madeley/Forest-UI/commit/125cb6af59d2688d100e500795bc5056c653f738))

### Build

- added notes submodule ([63e0621](https://github.com/George-Madeley/Forest-UI/commit/63e06216e8cccd4a0cc91406750c7a952d052eb3))
- updated dependencies ([fe76a27](https://github.com/George-Madeley/Forest-UI/commit/fe76a277ff049625f0328254a019861238adfcaa))

### CI/CD

- updated build scripts ([127366f](https://github.com/George-Madeley/Forest-UI/commit/127366f21988a2e0b4d3bccfb83c97af8c7bf8e1))

## 1.0.0 (2026-02-25)

### Features

- added ability to extend gRPC mutation key ([3a707ae](https://github.com/George-Madeley/Forest-UI/commit/3a707ae4d5b78287b2620c0c70d73637294fc0c8))
- added coordinate field components ([196d5d1](https://github.com/George-Madeley/Forest-UI/commit/196d5d1fbe8528d019ebf42cdb2490a6acd06e93))
- added coordinate utility functions ([eafcd5f](https://github.com/George-Madeley/Forest-UI/commit/eafcd5f50b781fa7db73df7a0613ca3703b5edf4))
- added documentation website ([7726065](https://github.com/George-Madeley/Forest-UI/commit/7726065ea14aedbbd0c9c0174c95ff86190d7150))
- added dynamic and typesafe dependency list mechanism ([53a94b8](https://github.com/George-Madeley/Forest-UI/commit/53a94b8f2dab737448323a4d740f6b8c92e997d3))
- added ExpandableCard component ([90daa9b](https://github.com/George-Madeley/Forest-UI/commit/90daa9ba758bf5988a245f1d0e3bb39e12e55c41))
- added file download system for react-router framework applications ([7669e92](https://github.com/George-Madeley/Forest-UI/commit/7669e92f0d7dcd68fa875e4676c64d4808694383))
- added format label utility functions ([81255ad](https://github.com/George-Madeley/Forest-UI/commit/81255ad7c559700a8aaaafda3a52ef19f704eab6))
- added generic gRPC service provider ([0abda88](https://github.com/George-Madeley/Forest-UI/commit/0abda885b0f28d21e412414dabb810bec195d8da))
- added InfoButton ([7e69ef4](https://github.com/George-Madeley/Forest-UI/commit/7e69ef4a553d14390f26dcac416c52c2d766ba8c))
- added InfoLabel ([26192d7](https://github.com/George-Madeley/Forest-UI/commit/26192d73f1605f77dc9094319716e5d58e2fa9aa))
- added MUI toolpad/core react router framework app provider ([97b524a](https://github.com/George-Madeley/Forest-UI/commit/97b524a5612956d467b2b6eac18a1773dc3a0e05))
- added nesting to info label ([681a15f](https://github.com/George-Madeley/Forest-UI/commit/681a15f22f358cf522bbf86ab70fc1a86fccfa59))
- added NotiDrawer component ([eef3674](https://github.com/George-Madeley/Forest-UI/commit/eef367431aac6e5f101046892f9ca79b168fb49f))
- added Notification system ([0fbe842](https://github.com/George-Madeley/Forest-UI/commit/0fbe842e87a9a5bc6682daa7dace4aeda29ed422))
- added PasswordField ([238453f](https://github.com/George-Madeley/Forest-UI/commit/238453f5bc1413a27529f30335d2722977f4dc0c))
- added phone field component ([42780da](https://github.com/George-Madeley/Forest-UI/commit/42780daaf5cc9718f0094921f613b230536a205e))
- added PlateButton component ([1247e9c](https://github.com/George-Madeley/Forest-UI/commit/1247e9cdd2221cee38b42c006fc05b13434d4bbc))
- added Responsive Button component ([90c6eaf](https://github.com/George-Madeley/Forest-UI/commit/90c6eafc18dcff483e0d5eeac2870823ac88c0b3))
- added retryAsync utility function ([e581817](https://github.com/George-Madeley/Forest-UI/commit/e581817992fbae43ed1de84818bbabcf6d7b0c72))
- added ToggleForm component ([de6d9ab](https://github.com/George-Madeley/Forest-UI/commit/de6d9ab16d7bf91a2ed0f07257949715d0688e4c))
- added useArray hook ([d1a6ad7](https://github.com/George-Madeley/Forest-UI/commit/d1a6ad7dd1b76e5279bbc1488fd8ddf4a503269b))
- added useDebounce hook ([4c3cd75](https://github.com/George-Madeley/Forest-UI/commit/4c3cd759cead1bc0024d51cea51a73432d6d7b1b))
- added useEventListener hook ([3ddc13f](https://github.com/George-Madeley/Forest-UI/commit/3ddc13f00529697ad7d9c5a74d1ec07384517fb1))
- added usePrevious hook ([c530f2f](https://github.com/George-Madeley/Forest-UI/commit/c530f2f0977b6f445c2a2c0fb162f54e47d4cc93))
- added useSize hook ([6a1c3bb](https://github.com/George-Madeley/Forest-UI/commit/6a1c3bb5e5f27d3badd60ecd49d2d4bc3892cb94))
- added useStateValidation hook ([67fde16](https://github.com/George-Madeley/Forest-UI/commit/67fde168d7985c60f8f18dd8d21c6fe75d758dc5))
- added useStateWithHistory hook ([84cf209](https://github.com/George-Madeley/Forest-UI/commit/84cf20900b41321e5ceec890d1944b4511f330cd))
- added useStorage hook ([dbe18fc](https://github.com/George-Madeley/Forest-UI/commit/dbe18fc19cb3c0aec27674c3458b5d2bb37729b5))
- added useTimeout hook ([978dbb7](https://github.com/George-Madeley/Forest-UI/commit/978dbb70c6c4404d6d593ff765e38d51dada8345))
- added useToggle Hook ([646db61](https://github.com/George-Madeley/Forest-UI/commit/646db61e45248aedb52d192bedcef3246ad63c8b))
- added useUpdateEffect hook ([336a17f](https://github.com/George-Madeley/Forest-UI/commit/336a17fd897295f69b0a59c8971e919ab524df96))
- added useWindowSize hook ([60d4a8d](https://github.com/George-Madeley/Forest-UI/commit/60d4a8d05f9dccad1b55189136a8483c858f27f1))
- added variants of the InfoLabel ([78c7a50](https://github.com/George-Madeley/Forest-UI/commit/78c7a5066bc5283f3d693487579cc1fc5cd007c2))
- label generator now supports RegEx for removes and overwrites ([a0a1cdb](https://github.com/George-Madeley/Forest-UI/commit/a0a1cdbccd79ce66300760dca7084150ec0616df))
- useNoti() not provided committed notifications ([3c044b9](https://github.com/George-Madeley/Forest-UI/commit/3c044b91efba2bcb4b2c813e53e5d00260b78771))
- **web:** added dynamic table of contents to lib route ([3100f53](https://github.com/George-Madeley/Forest-UI/commit/3100f53cd40deff6edb62a1e7571035e64858e5a))

### Fixes

- **forest-ui:** gRPC Provider now updates client instance when props change ([57861ea](https://github.com/George-Madeley/Forest-UI/commit/57861ea163f0264bbd5aecbbe7ebfc4cadadcfad))
- css issues with getMesh ([3505333](https://github.com/George-Madeley/Forest-UI/commit/3505333894ab4cac79f5b0e800b4eeaf8c5b5697))
- disabled color for password field ([1a73cc3](https://github.com/George-Madeley/Forest-UI/commit/1a73cc377817cf30cc9c82b60ce719dcba503148))
- general website fixes ([4501899](https://github.com/George-Madeley/Forest-UI/commit/450189955d34e0fae842415e2400f2525701bc95))
- gRPC Provider and hook merge and override ([318453d](https://github.com/George-Madeley/Forest-UI/commit/318453d5bf097e327d21074268fb7f2eb2fa5b4d))
- **web:** updated links ([2c3aa42](https://github.com/George-Madeley/Forest-UI/commit/2c3aa4249727dc1dd46751d1945cefdc0aab8475))

### Documentation

- added GitHub issue template ([08adc19](https://github.com/George-Madeley/Forest-UI/commit/08adc19062f5d3f40fc7a7f0722247d742203c8b))
- updated readme and contributing markdowns ([4f0659c](https://github.com/George-Madeley/Forest-UI/commit/4f0659c858e4a1511c108259eedbe7dbf3776be2))

### Styles

- added linters and formatters ([97b00a2](https://github.com/George-Madeley/Forest-UI/commit/97b00a231b4cf9b4a685b15a8019bbb00133a8c8))
- changed end of line to lf ([33081f8](https://github.com/George-Madeley/Forest-UI/commit/33081f842808c9375c1d200b577e4231f11259af))
- linted project files ([f60aef6](https://github.com/George-Madeley/Forest-UI/commit/f60aef6ad93943cee2ff24de25785f9d2b440d94))
- updated ESLint and Prettier config ([5b7be49](https://github.com/George-Madeley/Forest-UI/commit/5b7be49389b4a087375e98b21479a07975fe0ee6))
- **web:** added wave to every page in docs ([fa17705](https://github.com/George-Madeley/Forest-UI/commit/fa17705c6a590b26a0eacd23f94373745a6c3242))
- **web:** updated brand icon ([3415ba0](https://github.com/George-Madeley/Forest-UI/commit/3415ba0b7bd6826b19158f2c269e76b8bfbb8b06))

### Chores

- added assets ([8ac349b](https://github.com/George-Madeley/Forest-UI/commit/8ac349b8c7016c4978c4494d03fd0c028fc46b64))
- init repo ([1601a86](https://github.com/George-Madeley/Forest-UI/commit/1601a8663c7f506558b49f3b2b5ae231e8d11da1))
- updated website metadata ([75b2f26](https://github.com/George-Madeley/Forest-UI/commit/75b2f26ee87ae78fc7545eac18ad4d4056290d2c))
- **web:** added loading, error, and not-found handlers ([8c5e555](https://github.com/George-Madeley/Forest-UI/commit/8c5e5555f766f6d358f6247e0e5580a270131980))

### Refactors

- renamed lib directory to src ([e160ec1](https://github.com/George-Madeley/Forest-UI/commit/e160ec15aaa021974ced4809c28e5d303a8d65a4))

### Build

- added docker deployment scripts for the website ([3233bb5](https://github.com/George-Madeley/Forest-UI/commit/3233bb5c50cf1a7ab8e6a163e6cd302db29ef00f))
- added lerna for multi-package support ([d5cc000](https://github.com/George-Madeley/Forest-UI/commit/d5cc00013b67499050b5aa7a3e5aa9ce67e673eb))
- fixed audit issues ([617d462](https://github.com/George-Madeley/Forest-UI/commit/617d4620361f0f7c2f3ec50aee1c15f43ecf57ff))
- switched from tsup to Vite and switched from Lerna to Yarn Workspaces ([2136435](https://github.com/George-Madeley/Forest-UI/commit/2136435628c289018dae703d47b3d90d115fcafb))
- updated index files ([fbb7ffe](https://github.com/George-Madeley/Forest-UI/commit/fbb7ffe5684668014f3c954324ad7ce5777e7b5c))

### CI/CD

- added CI workflow ([09b6cb6](https://github.com/George-Madeley/Forest-UI/commit/09b6cb6b244e8694c30b20d8f3727a1c1e27a000))
- updated build system to support automatic versioning ([ada63ab](https://github.com/George-Madeley/Forest-UI/commit/ada63ab9803cd8b16ad234437a50c63573686b9e))
