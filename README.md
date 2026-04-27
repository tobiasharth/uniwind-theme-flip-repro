# Uniwind theme-flip repro — expo-router fix reference

Companion branch to `react-navigation-bug-repro`. Same screen content,
same animations, same Uniwind classes — but routed through
`expo-router` instead of `@react-navigation/*`. On this branch the iOS
Uniwind Pro 1.1.0 appearance-flip bug does **not** reproduce, which is
what makes this branch the reference / proposed fix path.

## Quick start

```bash
pnpm install
pnpm expo prebuild
pnpm ios
```

## Layout

```
app/
  _layout.tsx              providers + root Stack (tabs + detail/[id])
  (tabs)/
    _layout.tsx            3-tab navigator (Feed, List, Inline)
    index.tsx              Feed
    list.tsx               re-exports screens/ListScreen
    inline.tsx             useCSSVariable + inline `style` props probe
  detail/
    [id].tsx               push target
data/fixtures.ts           FEED_ITEMS + LIST_CARDS
screens/
  ListScreen.tsx           Animated.FlatList + sliding header overlay
global.css                 theme tokens + custom shadow utilities
```

## Versions

- Expo SDK 55, React Native 0.83.6
- expo-router 55
- Reanimated 4.2.1, Worklets 0.7.4, Nitro 0.35.5
- Uniwind Pro 1.1.0
- iOS Simulator only

## Credits

Forked from the official Uniwind Pro demo
(`uniwind-pro-demo-ios-only-rn.0.81.5.tgz`). Original copyright Uniwind
2026.
