# Building T6V Gaming Android TV APK

Your Android TV app is now configured and ready to build! Since Replit doesn't include the Android SDK, you'll need to build the APK locally on your computer or use a cloud build service.

## Option 1: Build Locally (Recommended)

### Prerequisites
1. **Install Android Studio** from https://developer.android.com/studio
2. **Install Java JDK 17** from https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html

### Common Build Errors & Fixes

**Error: "Could not resolve project :capacitor-android"**

Solution:
```bash
# Clean and rebuild
cd android
./gradlew clean
cd ..
npx cap sync android
cd android
./gradlew assembleDebug
```

### Steps to Build

1. **Download this project** to your local computer

2. **Open the Android project** in Android Studio:
   ```bash
   cd android
   # Android Studio will automatically open when you open this folder
   ```

3. **Sync Gradle** (Android Studio will prompt you)

4. **Build the APK**:
   - Click **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - Or run from terminal:
   ```bash
   cd android
   ./gradlew assembleDebug  # For testing
   ./gradlew assembleRelease  # For production
   ```

5. **Find your APK** at:
   - Debug: `android/app/build/outputs/apk/debug/app-debug.apk`
   - Release: `android/app/build/outputs/apk/release/app-release.apk`

### Install on Android TV

**Method 1: USB Connection**
```bash
adb install app-debug.apk
```

**Method 2: Sideload via File Manager**
1. Copy APK to USB drive
2. Plug into Android TV
3. Install using a file manager app (like X-plore)

---

## Option 2: Build with GitHub Actions (Cloud)

If you push this project to GitHub, you can use GitHub Actions to build automatically.

1. **Create `.github/workflows/build-android.yml`**:

```yaml
name: Build Android TV APK

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
    
    - name: Set up Java
      uses: actions/setup-java@v3
      with:
        distribution: 'zulu'
        java-version: '17'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build web app
      run: npm run build
    
    - name: Sync Capacitor
      run: npx cap sync android
    
    - name: Build APK
      run: cd android && ./gradlew assembleDebug
    
    - name: Upload APK
      uses: actions/upload-artifact@v3
      with:
        name: t6v-gaming-tv-apk
        path: android/app/build/outputs/apk/debug/app-debug.apk
```

2. **Push to GitHub** and the APK will build automatically
3. **Download the APK** from the Actions tab

---

## Option 3: Quick Test (Without Full Build)

You can test the app in Android Studio's Android TV emulator:

1. Open Android Studio
2. **AVD Manager** → **Create Virtual Device**
3. Select **TV** category
4. Choose a TV device (like Android TV 1080p)
5. Run the app with:
   ```bash
   npx cap open android
   # Then click the Run button in Android Studio
   ```

---

## App Configuration

The app is configured for Android TV with:
- ✅ **Leanback launcher** support (shows in TV app launcher)
- ✅ **Landscape orientation** (TV default)
- ✅ **Remote control navigation** (D-pad support)
- ✅ **10-foot UI** (large text and buttons)
- ✅ **TV banner** (320x180 image)

**App Details:**
- **Package ID**: com.t6vgaming.androidtv
- **App Name**: T6V Gaming
- **Min SDK**: 23 (Android 6.0)

---

## Troubleshooting

**"SDK location not found"**
- Set `ANDROID_HOME` environment variable to your Android SDK path
- Or create `android/local.properties`:
  ```
  sdk.dir=/path/to/Android/sdk
  ```

**"Gradle build failed"**
- Run `./gradlew clean` in the android folder
- Make sure Java 17 is installed

**"APK not installing on TV"**
- Enable "Unknown sources" in TV settings
- Make sure the APK is built for the correct architecture (arm64-v8a)

---

## Next Steps

After building your APK:
1. **Test on actual Android TV device** for best results
2. **Create a keystore** for signing release builds
3. **Submit to Google Play Store** (requires developer account - $25 one-time fee)

For Google Play submission, you'll need to create a signed release build and follow Android TV app quality guidelines.

---

## Need Help?

- **Capacitor Docs**: https://capacitorjs.com/docs/android
- **Android TV Docs**: https://developer.android.com/tv
- **Replit Agent**: Ask me any questions!
