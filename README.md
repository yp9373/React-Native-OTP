# React-Native-OTP

An OTP verification app built with React Native CLI and TypeScript for Android and iOS.

## Features

- Four-digit OTP input
- OTP validation and verification feedback
- Resend code with a 60-second cooldown
- Loading, success, and error states
- Keyboard-aware layout and safe area support
- Shared Poppins typography on Android and iOS
- Reusable UI components and custom hooks
- Automated tests using Jest and React Native Testing Library

## Tech Stack

- React Native 0.85.3
- React 19.2.3
- TypeScript
- React Native CLI
- Jest

## Prerequisites

The fresh-clone verification used the following toolchain:

| Tool | Verified version or configuration |
| --- | --- |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| Android JDK | 21 |
| Android SDK / Build Tools | API 36 / 36.0.0 |
| Android NDK | 27.1.12297006 |
| Ruby | 3.3.0 |
| Bundler | 2.5.4 |
| CocoaPods | 1.15.2, resolved through Bundler |
| Xcode | 16.2, with an installed iOS simulator runtime |

Use a Node.js version matching `engines.node` in `package.json`. iOS development requires macOS and an Xcode version compatible with the selected simulator or physical device.

Use Ruby 3.3 and Bundler 2.5 for the verified iOS setup. Installation with macOS system Ruby 2.6 failed dependency resolution during verification. Confirm `ruby --version` and `bundle --version` select your intended installations before running the iOS setup commands.

For Android, install Android Studio and the SDK components listed above. Set `JAVA_HOME` to your JDK installation and `ANDROID_HOME` to your Android SDK directory. Add the SDK's `platform-tools` and `emulator` directories to your shell's `PATH`. On macOS, the SDK is commonly located at `~/Library/Android/sdk`.

The Android app supports API 24 and above. The iOS deployment target is 15.1.

## Installation

Clone the public repository and install the locked JavaScript dependencies:

```bash
git clone https://github.com/yp9373/React-Native-OTP.git
cd React-Native-OTP
npm ci
```

For iOS, use the Ruby and Bundler versions above, then install Ruby dependencies and native pods:

```bash
bundle install
cd ios
bundle exec pod install
cd ..
```

`Gemfile.lock` pins the tested Ruby dependencies, including CocoaPods 1.15.2 and xcodeproj 1.25.1. Run `bundle install` to install those locked versions and use `bundle exec pod install` so CocoaPods runs through Bundler. Keep `Gemfile.lock` in version control alongside `Gemfile`.

## Run the App

Start Metro:

```bash
npm start
```

In another terminal, run the app on an emulator, simulator, or connected device.

### Android

Start an Android emulator from Android Studio's Device Manager, or connect a device with USB debugging enabled. Confirm it appears with status `device`:

```bash
adb devices
npm run android
```

If the emulator cannot start, check its error output and available disk space before retrying installation.

### iOS

List available simulators and run on an installed model, for example:

```bash
xcrun simctl list devices available
npm run ios -- --simulator "iPhone 15"
```

Replace `iPhone 15` with an available simulator name. To use a physical iPhone, configure signing in `ios/OTPVerification.xcworkspace` and ensure Xcode supports the device's iOS version.

If port 8081 is already in use, start Metro with `npm start -- --port 8082` and pass `--port 8082` to the Android or iOS run command.

## Demo Verification

Use the following OTP to test successful verification:

```text
2468
```

Other four-digit codes display an invalid-code message.

Verification and resend requests simulate a two-second delay. Resend is available when the screen opens. After a successful resend, its button displays a 60-second countdown and stays disabled until the countdown finishes. A failed resend can be retried without waiting for a cooldown.

This app uses a local demo service. It does not send real email or SMS messages.

## Project Structure

```text
├── App.tsx
├── assets/
│   └── fonts/
├── android/
├── ios/
├── __tests__/
├── scripts/
└── src/
    ├── components/
    │   ├── Button/
    │   └── Typography/
    ├── features/
    │   └── otp/
    │       ├── components/
    │       ├── constants/
    │       ├── hooks/
    │       ├── screens/
    │       ├── services/
    │       ├── types/
    │       └── utils/
    ├── theme/
    └── utils/
```

## Checks

Run tests:

```bash
npm test
```

Check TypeScript types:

```bash
npm run typecheck
```

Run ESLint using the project’s `.eslintrc.cjs` configuration:

```bash
npm run lint
```

## Configuration

- Change the displayed recipient in `App.tsx`.
- Configure the OTP length and resend cooldown in `src/features/otp/constants/otp.constants.ts`.
- Replace `demoOTPService` with a backend implementation of the `OTPService` interface to support real verification and delivery.

## Git Ignore

The `.gitignore` excludes dependencies, generated builds, local environment files, signing credentials, logs, and caches.

Commit source files and dependency lockfiles so installations remain reproducible.

## Typography

Android and iOS use the same bundled **Poppins** font files. Fonts load locally and do not require a network connection or an additional runtime dependency.

| Style | Font | Size | Line height |
| --- | --- | --- | --- |
| Heading | Poppins Bold | 32 | 42 |
| Body | Poppins Regular | 18 | 27 |
| Button label | Poppins SemiBold | 18 | 26 |
| Helper text | Poppins Regular | 14 | 21 |
| OTP digit | Poppins SemiBold | 27 | 36 |

Sizes and line heights use React Native logical units. Accessibility font scaling remains enabled, so text can grow with the device's text-size settings. Android's extra font padding is disabled to improve alignment across platforms.

### Font Files and Configuration

- `assets/fonts/`: Poppins Regular, SemiBold, and Bold font files.
- `src/theme/typography.ts`: shared font families, sizes, and line heights.
- `android/app/build.gradle`: includes the shared assets directory in the Android app.
- `ios/OTPVerification/Info.plist`: registers the fonts under `UIAppFonts`.
- `ios/OTPVerification.xcodeproj/project.pbxproj`: includes the fonts in the iOS app resources.
- `assets/fonts/OFL.txt`: font license supplied with the Google Fonts distribution.

Use the shared `Typography` component for visible text. Select the bundled weight through its font family instead of applying platform-specific system fonts or synthesized font weights.

### Rebuild After Font Changes

Adding or replacing native font assets requires rebuilding the app; Metro hot reload alone does not install fonts.

For Android:

```bash
npm run android
```

For iOS, choose an available simulator, for example:

```bash
npm run ios -- --simulator "iPhone 15"
```
