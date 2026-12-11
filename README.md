# Mockito Mobile

The candidate app for Mockito mock exams, for Android phones. Built with [Capacitor](https://capacitorjs.com), React and TypeScript.

Candidates see their schedule, results, answers and progress, and read an IELTS guide. They take exams and practices on a computer, not here.

## Requirements

- Node.js 22 or newer
- [Android Studio](https://developer.android.com/studio), which brings the Android SDK
- A running Mockito backend

Set `ANDROID_HOME` to the SDK folder (Windows: `%LOCALAPPDATA%\Android\Sdk`) and `JAVA_HOME` to Android Studio's `jbr` folder.

## Run it

```bash
npm install
npm run android
```

The app asks for the server address on first start. To set a default one, copy `.env.example` to `.env` and fill in `VITE_API_URL`.

To use a backend on your own computer, run this first, then enter `localhost:3000` in the app:

```bash
adb reverse tcp:3000 tcp:3000
```

## Build an APK

```bash
npm run apk
```

The file is written to `android/app/build/outputs/apk/debug/app-debug.apk`. It is for testing only.

## Publish a release

Set the new version in `package.json`, push, and run **Actions → Release** on GitHub. The signed APK appears under **Releases**.

Releases need two repository secrets, set once:

| Secret | What it holds |
| --- | --- |
| `ANDROID_KEYSTORE` | The signing key file with the alias `mockito`, as base64 |
| `ANDROID_KEYSTORE_PASSWORD` | Its password |

**Keep the key and its password safe.** Phones only accept an update signed with the same key.

## Project layout

| Folder | What it holds |
| --- | --- |
| `src/pages/` | One folder per screen |
| `src/features/` | Sittings, results, progress, sign-in |
| `src/widgets/` | The tab bar, sign-in frame and score displays |
| `src/shared/` | API client, design system, phone features |
| `android/` | The native Android project |
