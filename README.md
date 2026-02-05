# react-native-iap tvOS Nitro Initialization Issue

Minimal reproduction for react-native-iap failing on tvOS with "Nitro runtime not installed yet" error.

## Issue

When using `useIAP()` hook on tvOS, the app crashes with:

```
ERROR  [RN-IAP] Failed to initialize IAP connection: [Error: Nitro runtime not installed yet. Ensure react-native-nitro-modules is initialized before calling IAP.]
```

This happens because react-native-nitro-modules is not fully initialized when the component mounts on tvOS.

## Environment

- react-native-tvos: 0.81-stable
- react-native-iap: 14.7.7
- react-native-nitro-modules: 0.33.7
- expo: 54.0.0
- Platform: tvOS (Apple TV)

## Steps to Reproduce

1. Clone this repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Prebuild for tvOS:
   ```bash
   npm run prebuild
   ```
4. Run on Apple TV simulator:
   ```bash
   npm run ios
   ```
5. Observe the error in the console

## Expected Behavior

The IAP module should either:
1. Wait for Nitro to be ready before initializing
2. Provide a way to check if Nitro is ready
3. Handle tvOS gracefully (since tvOS IAP support may be limited)

## Actual Behavior

The app crashes immediately when `useIAP()` is called because Nitro modules are not ready yet.

## Workaround

Currently, the only workaround is to conditionally skip IAP initialization on tvOS:

```tsx
const useIAPHook = Platform.isTV ? null : require("react-native-iap").useIAP;

// In component:
const iapResult = useIAPHook ? useIAPHook({ ... }) : null;
```

## Related

- react-native-iap uses react-native-nitro-modules for native bridge
- tvOS may have different initialization timing than iOS
