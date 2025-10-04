# Build Your Android TV APK with GitHub (No Android Studio Needed!)

Since Android Studio isn't working, use this **completely free** cloud build method instead.

## Step 1: Push to GitHub

1. **Create a new repository** on GitHub.com
2. **Copy your repository URL** (looks like: `https://github.com/yourusername/t6v-gaming.git`)

3. **Initialize git and push** (run these commands in your project folder):

```bash
git init
git add .
git commit -m "Initial commit - T6V Gaming Android TV app"
git branch -M main
git remote add origin YOUR_GITHUB_URL_HERE
git push -u origin main
```

Replace `YOUR_GITHUB_URL_HERE` with your actual GitHub repository URL.

---

## Step 2: GitHub Builds Your APK Automatically

Once you push, GitHub Actions will automatically:
- ✅ Install all dependencies
- ✅ Build your web app
- ✅ Package it with Capacitor
- ✅ Build the Android APK
- ✅ Make it available for download

**No Android Studio required!**

---

## Step 3: Download Your APK

1. Go to your GitHub repository
2. Click the **"Actions"** tab at the top
3. Click on the most recent workflow run (green checkmark = success)
4. Scroll down to **"Artifacts"** section
5. Click **"t6v-gaming-debug-apk"** to download

That's it! You'll have your `app-debug.apk` file ready to install on Android TV.

---

## Step 4: Install on Android TV

### Method A: USB Cable (Easiest)
```bash
adb install app-debug.apk
```

### Method B: USB Drive
1. Copy `app-debug.apk` to a USB drive
2. Plug the USB drive into your Android TV
3. Use a file manager app to find and install the APK
4. Enable "Install from Unknown Sources" in TV settings if needed

### Method C: Cloud Transfer
1. Upload the APK to Google Drive or Dropbox
2. Download on Android TV using a browser
3. Install the downloaded APK

---

## Troubleshooting

**Build fails on GitHub?**
- Check the Actions tab for error logs
- Most common issue: `npm ci` fails → Make sure package-lock.json is committed

**APK won't install on TV?**
- Enable "Unknown Sources" in Settings → Security
- Make sure you're using the debug APK (not release)

**Want to trigger a new build?**
- Make any change to your code
- Commit and push again
- Or click "Run workflow" in the Actions tab

---

## Every Time You Make Changes

1. Make your code changes
2. Commit and push:
```bash
git add .
git commit -m "Your change description"
git push
```
3. GitHub automatically builds a new APK
4. Download from Actions tab

---

## What's Next?

Once your app is working well, you can:
- Create a signed release APK for Google Play Store
- Set up automatic versioning
- Add release notes

For now, the debug APK works perfectly for testing on your Android TV! 🎮📺
