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

- Node.js matching the version requirements in `package.json`
- npm
- Android Studio, Android SDK, and a compatible JDK for Android
- macOS, Xcode, Ruby, Bundler, and CocoaPods for iOS

The Android project uses SDK 36 and supports Android API 24 and above.

## Installation

From the project directory, install dependencies:

```bash
npm install
```

For iOS, also install Ruby dependencies and CocoaPods:

```bash
bundle install
cd ios
bundle exec pod install
cd ..
```

## Run the App

Start Metro:

```bash
npm start
```

In another terminal, run the app on an emulator, simulator, or connected device.

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

## Demo Verification

Use the following OTP to test successful verification:

```text
2468
```

Other four-digit codes display an invalid-code message.

Verification and resend requests simulate a two-second delay. Resending becomes available after 60 seconds.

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

Run ESLint:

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
