# Choose an SDK

Install a pinned release for your runtime. All six SDKs have separate public repositories. Keep server keys on your backend and initialize clients with consent disabled until your consent flow grants permission.

| Platform | Version | Guide | Repository |
| --- | --- | --- | --- |
| javascript | 0.2.0 | [Integration guide](sdk-javascript.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-js) |
| react-native | 0.2.0 | [Integration guide](sdk-react-native.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-react-native) |
| expo | 0.2.0 | [Integration guide](sdk-expo.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-expo) |
| ios | 0.2.1 | [Integration guide](sdk-ios.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-ios) |
| android | 0.2.1 | [Integration guide](sdk-android.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-android) |
| flutter | 0.1.0 | [Integration guide](sdk-flutter.md) | [Source and releases](https://github.com/LinkRunway/linkrunway-sdk-flutter) |

## JavaScript, React Native, and Expo

These packages currently ship as GitHub release tarballs, not npm registry releases. Install the appropriate package:

### javascript

```sh
npm install https://github.com/LinkRunway/linkrunway-sdk-js/releases/download/0.2.0/linkrunway-sdk-0.2.0.tgz
```

### react-native

```sh
npm install https://github.com/LinkRunway/linkrunway-sdk-react-native/releases/download/0.2.0/linkrunway-sdk-react-native-0.2.0.tgz
```

### expo

```sh
npm install https://github.com/LinkRunway/linkrunway-sdk-expo/releases/download/0.2.0/linkrunway-sdk-expo-0.2.0.tgz
```

React Native and Expo use the JavaScript core, with native lifecycle and storage integration. Expo's config plugin is compiled in the published package; test native links in a development or release build, not only Expo Go.

## iOS

Add the Swift package in Xcode using this repository URL and version:

```swift
.package(url: "https://github.com/LinkRunway/linkrunway-sdk-ios", from: "0.2.1")
```

Read the [iOS guide](sdk-ios.md) for deployment targets, Universal Links, storage, and platform evidence.

## Android

Add JitPack to your repositories, then the pinned dependency:

```kotlin
maven("https://jitpack.io")
// app module:
implementation("com.github.LinkRunway:linkrunway-sdk-android:0.2.1")
```

Read the [Android guide](sdk-android.md) for the full Gradle configuration and App Links setup.

## Flutter

The package is a Git dependency, not a pub.dev release:

```yaml
dependencies:
  linkrunway:
    git:
      url: https://github.com/LinkRunway/linkrunway-sdk-flutter.git
      ref: 0.1.0
```

Read the [Flutter guide](sdk-flutter.md) for native bridges and supported platforms.

## Select an API endpoint

Use the API base URL supplied by your workspace, without a trailing /v1. Hosted integrations can use https://api.linkrunway.com. Placeholder domains in platform guides must be replaced with a host actually serving the LinkRunway API; a branded redirect-only host is insufficient.

## Report business events from your backend

JavaScript can run in a server runtime with a server key. Any backend language can call the [REST API](api.md). Confirm payments with your payment provider and use stable event IDs. Mobile SDKs never make a client payment event trusted.

Continue with [testing](testing.md), [errors and retries](errors.md), or [releases and support](releases.md).
