# Native tab rail stale after a back drawer closes

Synthetic reproduction using Expo Router native tabs, native stacks, and react-native-drawer-layout. No account, backend, app-specific state, or dependency patches.

## Run

Use Node 22+ and Xcode with an iPhone Duo simulator.

```sh
npm install
npx expo run:ios --configuration Release --device
```

Select the intended Duo simulator. On the cover display, tap the native Menu button, then select `two` in the drawer. The native rail can remain displaced toward the left after the spring ends. Expected: it returns to its original position, the page retains its width, and navigation does not need a hide/show cycle. Repeat selecting the current tab, then folded and unfolded.

The default deliberately keeps the tab bar visible. To test the original visibility-toggle variant, build with `EXPO_PUBLIC_HIDE_TAB_BAR_WITH_DRAWER=1`. A `drawerType="front"` control leaves the native navigator stationary.

Verified initially with Screens 4.30.1, React Native 0.88.1, Expo 58.1.1, Expo Router 58.0.34, drawer-layout 4.2.13, Reanimated 4.7.1, Hermes, signed Release, iOS 27.2 Duo simulator. A native Screens fix that refreshes layout after host movement restores the rail without hiding it or resizing content.

This repository is an isolated upstream bug reproduction. It contains only synthetic text and navigation.
