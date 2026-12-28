---
id: TC-MOB-11
title: iOS and Android apps build from one React Native project
reqs: ["REQ-MOB-03"]
priority: high
type: functional
layer: mobile
mode: deferred
effort: L
risk: medium
grade: REQ-MOB-03 is planned and the case needs a React Native project plus Android and macOS/iOS build and device environments (no impact data).
---

## Preconditions
Clean checkout of the mobile source. React Native toolchain, Android SDK, and macOS with Xcode are available.

## Steps
1. Inspect the project's package.json and folder structure. => One React Native project has a single package.json that depends on react-native and contains both android and ios targets with a shared JavaScript or TypeScript source tree.
2. Install dependencies and run the Android build from that project. => The build succeeds and produces an installable Android artifact.
3. From the same commit and project, run the iOS build on macOS. => The build succeeds and produces an iOS app.
4. Install and launch each artifact on an Android and an iOS device or simulator. => Both apps start and show the product catalog from the shared screens.

## Notes
Manual verification in the mobile iteration. Planned (DRIFT-033).
