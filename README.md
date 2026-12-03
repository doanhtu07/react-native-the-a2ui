# react-native-the-a2ui

A2UI renderer for React Native

[![npm version](https://img.shields.io/npm/v/@the-a2ui/renderer.svg)](https://www.npmjs.com/package/@the-a2ui/renderer)

## Packages

All `@the-a2ui/*` packages are released together in lockstep from the same
`v<version>` tag.

| Package                              | npm                                                  | Install                    |
| ------------------------------------ | ---------------------------------------------------- | -------------------------- |
| [`@the-a2ui/renderer`][npm-renderer] | [npmjs.com/package/@the-a2ui/renderer][npm-renderer] | `npm i @the-a2ui/renderer` |

[npm-renderer]: https://www.npmjs.com/package/@the-a2ui/renderer

## Setup

The renderer imports web_core's basic catalog from files its `exports` map doesn't expose yet. Wrap your Metro config with `withA2ui` so they resolve without pulling in Lit:

```js
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config')
const { withA2ui } = require('@the-a2ui/renderer/metro')

module.exports = withA2ui(getDefaultConfig(__dirname))
```

## Protocols

| Protocol | Catalog          | Status    |
| -------- | ---------------- | --------- |
| v0.9     | `basicCatalog`   | Supported |
| v1.0     | `basicCatalogV1` | Supported |

Register both catalogs to render either protocol version:

```ts
import { MessageProcessor } from '@a2ui/web_core'
import { basicCatalog, basicCatalogV1 } from '@the-a2ui/renderer'

const processor = new MessageProcessor([basicCatalog, basicCatalogV1])
```

Each surface uses one protocol version. v1.0 adds `@path` / `@call` bindings,
`@checks`, `@accessibility`, Markdown headings in `Text`, and
`TextField.placeholder`. v0.8 is not supported.

## Catalog

### Supported (13)

| Component    | Built with                | Notes                                                                                                                                                                                             |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text         | `Text`                    | No full markdown rendering. v0.9 uses `variant` h1–h5/caption/body and shows markers (`**`, `#`, `` ` ``, …) verbatim. v1.0 parses a leading `#`–`#####` heading and shows other markers verbatim |
| Image        | `Image`                   | `fit` → `resizeMode`; variants icon, avatar, small/medium/large feature, header                                                                                                                   |
| Row          | `View`                    | `justify`/`align` → flexbox; `weight` → `flex`                                                                                                                                                    |
| Column       | `View`                    | Same as Row                                                                                                                                                                                       |
| List         | `FlatList`                | Virtualized vertical or horizontal list; template children                                                                                                                                        |
| Card         | `View`                    | Shadow on iOS, `elevation` on Android; exactly one child                                                                                                                                          |
| Divider      | `View`                    | Hairline, horizontal or vertical                                                                                                                                                                  |
| Tabs         | `Pressable` + `View`      | Local `selectedIndex`; renders only the active child                                                                                                                                              |
| Modal        | `Modal`                   | Trigger child opens it; close button and backdrop tap close it                                                                                                                                    |
| Button       | `Pressable`               | Variants default/primary/borderless; `primaryColor`; disabled when `isValid === false`                                                                                                            |
| TextField    | `TextInput`               | `multiline` for longText, `keyboardType="numeric"`, `secureTextEntry` for obscured; validation errors; v1.0 `placeholder`                                                                         |
| CheckBox     | `Switch`                  | The spec allows "a native checkbox or toggle switch"                                                                                                                                              |
| ChoicePicker | `Pressable` + `TextInput` | Chips or list; filter input when `filterable` (case-insensitive substring match)                                                                                                                  |

**NOTES**:

- List is virtualized (`FlatList`): never place a scrolling `List` inside a plain `ScrollView` of the same orientation. Use a `FlatList`-backed screen instead, otherwise React Native logs a nesting warning and windowing breaks.
- Tabs and ChoicePicker are custom-built from core primitives, not native widgets.

### Unsupported (5)

React Native core has no implementation for these. Hosts add them to their catalog using whichever library they already use.

| Component     | Why core can't do it | Typical host choices                              |
| ------------- | -------------------- | ------------------------------------------------- |
| Icon          | No icon font in core | `@expo/vector-icons`, `react-native-vector-icons` |
| Video         | No video player      | `expo-video`, `react-native-video`                |
| AudioPlayer   | No audio player      | `expo-audio`, `react-native-track-player`         |
| Slider        | Removed from core    | `@react-native-community/slider`                  |
| DateTimeInput | Removed from core    | `@react-native-community/datetimepicker`          |

### Unsupported special cases (2)

| Component                          | Why core can't do it                                                                                       | Typical host choices                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Text (with markdown)               | No markdown support in core                                                                                | `react-native-markdown-display`, `react-native-enriched-markdown` |
| TextField (with keyboard avoiding) | No general keyboard avoiding solution. Different scenarios like bottom sheet could require custom handling | `react-native-keyboard-controller`                                |

### Override

If you want to have new behaviors or implementations for certain components, you can create custom components with `createComponentImplementation` and `createBinderlessComponentImplementation`.

Then, add your custom components to the renderer's catalog.

#### What implementation to choose?

`createComponentImplementation`:

- Default choice. All 13 built-in catalog components use it.
- Subscribe to props from @a2ui/web_core component context by default

`createBinderlessComponentImplementation`:

- Component will only get @a2ui/web_core component context
- You manage the props yourself

## Contributing

- Check out notes on contributing: [CONTRIBUTING.md](./CONTRIBUTING.md)

## Resources

- https://a2ui.org/guides/renderer-development/
- https://a2ui.org/reference/renderers/#using-a-renderer
- https://a2ui.org/ecosystem/renderers/#community-renderers
- https://a2ui.org/concepts/actions/
