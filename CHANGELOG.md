## [1.7.0](https://github.com/George-Madeley/Forest-UI/compare/v1.6.0...v1.7.0) (2026-09-27)

### Features

* expanded labels API to include value-based overwrites ([64c6473](https://github.com/George-Madeley/Forest-UI/commit/64c6473fcf30973fe10a0b844fbab577b74426f6))
* expanded the InfoLabel API to now provide the ability to overwrite the default icons ([ecda599](https://github.com/George-Madeley/Forest-UI/commit/ecda599305f19814566c3a253beea7453adef2ab))
* migrate toolpad-core into forest-ui with an improved API ([a55889e](https://github.com/George-Madeley/Forest-UI/commit/a55889e237d7538735deecc7547bf5e9e6aef130))
* MUI theme enhanced Noti components ([86173c2](https://github.com/George-Madeley/Forest-UI/commit/86173c27c1cb63d12d4cebc0a9dd891536fbba9b))
* MUI theme enhanced PasswordField ([2568bc0](https://github.com/George-Madeley/Forest-UI/commit/2568bc0fdc58e861a047b5ec5bcb6999638153ec))
* MUI theme enhanced PhoneField ([3289831](https://github.com/George-Madeley/Forest-UI/commit/3289831e8a55b254940ec57ff0ee3eebaf2126b3))
* MUI theme enhanced PlateButton ([696411e](https://github.com/George-Madeley/Forest-UI/commit/696411e9d3e06a165f695365aaeee4ff82e1611f))
* overhauled labels API ([e07b82b](https://github.com/George-Madeley/Forest-UI/commit/e07b82b572d09de3bbfcfa2d5d64859862023fe9))
* removed code sandbox ([c3756dd](https://github.com/George-Madeley/Forest-UI/commit/c3756dd8335edd93ab8a3d3cb08be800f7beba1a))
* updated `ResponsiveButton` API to now be MUI Enhanced ([319fa19](https://github.com/George-Madeley/Forest-UI/commit/319fa19803b73f9135317b8cbd0c3c2078d18f58))
* updated `ToggleForm` API to now be MUI Enhanced ([7167e7b](https://github.com/George-Madeley/Forest-UI/commit/7167e7bc80c7ff57008bb6214e379ed0645e424a))

### Fixes

* a multitude of fixes ([deec9ba](https://github.com/George-Madeley/Forest-UI/commit/deec9ba5c0733e72bbfbe37fd6c983b92a040b26))
* coordinate field to handle negative and decimal numbers in an eay to manage way ([1a5cb97](https://github.com/George-Madeley/Forest-UI/commit/1a5cb97e6f8d91ed8a01bacee6ff7953539ba1fe))
* CoordinateField not showing 0 value ([d761382](https://github.com/George-Madeley/Forest-UI/commit/d761382e21f3874e6d8e563bb867c59b30552777))
* password field no longer auto completes or makes suggestions ([e3958e1](https://github.com/George-Madeley/Forest-UI/commit/e3958e1cc96c9a574e63d932cb8290a868806f27))
* phone field flags now have a fixed width of 25px ([8b8252a](https://github.com/George-Madeley/Forest-UI/commit/8b8252aaba42a9000434d1b49f68f53f22a4e00e))

### Reverts

* removed expandable card ([a81fae6](https://github.com/George-Madeley/Forest-UI/commit/a81fae6cf1346b5dd5713a68f65d7d5d93522741))
* removed InfoButton ([e8f42b5](https://github.com/George-Madeley/Forest-UI/commit/e8f42b57fac7c87f7eb40c02909c799d805aa71c))
* removed learning resources ([2ffe74e](https://github.com/George-Madeley/Forest-UI/commit/2ffe74e11b996bda0cb288ba80e7cc9abbcda515))

### Documentation

* added documentation for `PageContainer`, `DashboardLayout`, ([e5b7be7](https://github.com/George-Madeley/Forest-UI/commit/e5b7be73963f5b56c4de856300a76ccc946fe7bf))

### Refactors

* moved documentation website away from toolpad core ([857e6a4](https://github.com/George-Madeley/Forest-UI/commit/857e6a45c996372a360472f6fb99b34a6d584eef))
* **web:** move MuiEnhancedDialog into its own file ([d2880f3](https://github.com/George-Madeley/Forest-UI/commit/d2880f3d6c7584d92f25497279832b3165d2844c))

### Tests

* added test playground ([b6e7b31](https://github.com/George-Madeley/Forest-UI/commit/b6e7b3114199294a45c296bc3c0d166402a44043))

### Build

* added dev containers ([1567fee](https://github.com/George-Madeley/Forest-UI/commit/1567fee42633bfda72f98954438ba10aeffa80d5))
* added inkscape to deployment docker image ([a90a8f4](https://github.com/George-Madeley/Forest-UI/commit/a90a8f490ad5b260be931043548880b5a14f1cb3))
* fixed Next.js build warnings ([906d497](https://github.com/George-Madeley/Forest-UI/commit/906d49733a92e5e893d7b0b7e2df66fc22b861a1))
* fixed typechecking when building ([3c60bd4](https://github.com/George-Madeley/Forest-UI/commit/3c60bd48cf2d5add42df9dd1c6e4bb2c56ee2181))
* removed `interop` arg ([d65c4a3](https://github.com/George-Madeley/Forest-UI/commit/d65c4a3c5132b13299a0d4aa6c8fe46da1b184c4))
* updated forest-ui build output ([eb67a95](https://github.com/George-Madeley/Forest-UI/commit/eb67a958ff81773f04d01eceeca2fba26fffb8ab))
* updated web to MUIv9 ([3c5608f](https://github.com/George-Madeley/Forest-UI/commit/3c5608fc8182cd8f6ed91b38345d1132fb726b5f))
* build the docs site with tsx on Debian bookworm ([fd4bd24](https://github.com/George-Madeley/Forest-UI/commit/fd4bd2458ef84c1c2202c2ac200d6ac50e0ba79e))

### CI/CD

* added docker deploy image to CI build ([16209e3](https://github.com/George-Madeley/Forest-UI/commit/16209e3490c497ad7324bac72313f86131f83553))
* fix the Docker build ([d73e5d2](https://github.com/George-Madeley/Forest-UI/commit/d73e5d2f3143559c8e2f607015bcc52e04b0c414))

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

- updated the usage of the MUI API  to be MUI v9 compliant ([9a50064](https://github.com/George-Madeley/Forest-UI/commit/9a50064758b14b763c40282e8479df78af486f3f))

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

- added a  prop to PhoneField allowing developers to host the flags locally instead of fetching from a thrid-party API ([814740a](https://github.com/George-Madeley/Forest-UI/commit/814740a55fd13b7d34fb873b3e392f03b1ce6267))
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
