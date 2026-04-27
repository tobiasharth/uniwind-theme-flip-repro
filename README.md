# Uniwind theme-flip repro

Minimal repro for an iOS Uniwind Pro 1.1.0 bug where an OS appearance
flip leaves some `bg-*` views stuck on the previous theme until they
are touched / scrolled / interacted with.

Rapid flipping makes it more likely, but a **single** flip is often
enough — the most reliable path is on the **List** tab: flip the
appearance, push into Detail, come back, and the List screen's
`bg-surface` views are still rendering the previous theme's color.

Forked from the official Uniwind Pro demo. Two branches share the same
screen content but differ only in their navigation layer:

| Branch | Navigation | Reproduces bug |
|---|---|---|
| `react-navigation-bug-repro` | `@react-navigation/native-stack` + `bottom-tabs` v7 | Yes |
| `expo-router-fix-reference` | `expo-router` v55 | No |

## Reproduction steps

1. `pnpm install && pnpm expo prebuild && pnpm ios`
2. Open the **List** tab.
3. Toggle the iOS Simulator's appearance once from the Control Center
   (not Settings → Display).
4. Tap any card to push into **Detail**, then tap **Back**.
5. Some `bg-surface` views on the returned List screen stay on the
   previous theme's color until you scroll or tap them.

Rapidly flipping appearance while moving between Feed / List / Inline
and pushing into Detail amplifies the failure rate, but is not
required.

The same flow on the `expo-router-fix-reference` branch never produces
stuck backgrounds.

## Not the screen-freeze path (#466)

Uniwind issue [#466](https://github.com/uni-stack/uniwind/issues/466)
fixed a related symptom on screens frozen by `react-native-screens`
(`enableFreeze(true)` / `freezeOnBlur: true`); the fix shipped in
uniwind-pro `1.0.0-rc.7`. To rule out a #466 regression, this repro
disables the freeze path explicitly:

- `enableFreeze(false)` is called at module top before any screen
  mounts (`App.tsx`).
- Both `Stack.Navigator` and `Tab.Navigator` set
  `screenOptions={{ freezeOnBlur: false }}`.

The bug still reproduces under those conditions, so it is independent
of #466's frozen-screen path.

## Layout

```
App.tsx                       providers + navigator wiring (3 tabs + 1 stack push)
global.css                    theme tokens + custom shadow utilities
navigation/types.ts           TabParamList + StackParamList
data/fixtures.ts              FEED_ITEMS + LIST_CARDS
screens/
  FeedScreen.tsx              simple list, className theming
  ListScreen.tsx              Animated.FlatList + sliding header overlay (the heavy reproducer)
  InlineScreen.tsx            useCSSVariable + inline `style` props (comparison surface)
  DetailScreen.tsx            push target
```

## Versions

- Expo SDK 55, React Native 0.83.6
- `@react-navigation/native-stack` 7.14, `@react-navigation/bottom-tabs` 7.15
- Reanimated 4.2.1, Worklets 0.7.4, Nitro 0.35.5
- Uniwind Pro 1.1.0
- iOS Simulator only

## Credits

Forked from the official Uniwind Pro demo
(`uniwind-pro-demo-ios-only-rn.0.81.5.tgz`). Original copyright Uniwind
2026.
