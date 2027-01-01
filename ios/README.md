# The iPhone app

This folder turns the web app into an iPhone app that can go to TestFlight and, later, the App Store.

It is a shell. The iPhone app is one full-screen web view that shows the same `index.html` as the website, copied into the app when it is built. Nothing about how the app behaves lives here; change `index.html` and both the website and the next iPhone build change.

## What is in here

| File | What it is |
|---|---|
| `Us.xcodeproj` | The Xcode project. Open this. |
| `Us/UsApp.swift` | Starts the app and fills the screen with the web view |
| `Us/WebViewController.swift` | The web view: hands it the app's files, opens outside links in Safari, draws "Are you sure?" pop-ups |
| `Us/Assets.xcassets` | The app icon and the colour shown while the app opens |
| `Info.plist` | Three settings Apple reads (see the comments in the file) |
| `Config.xcconfig` | Pulls in `Signing.xcconfig` |
| `Signing.xcconfig` | Your Apple team. **Not in the repository**; you make it once, below. |

The app's identifier is `com.uscards.app`. It cannot change once a build has been uploaded.

## One-time setup

1. **Membership.** At developer.apple.com/account, check that Membership details shows a Team ID. Copy it: ten letters and numbers.
2. **Agreements.** Sign in at appstoreconnect.apple.com and accept anything it asks on the Business page.
3. **Xcode.** Open Xcode, then Settings > Accounts, press **+** and sign in with your Apple ID.
4. **Your team.** Open Terminal, type `cd ` (with a space after it), drag the project folder onto the window and press Return. Then paste this, with your Team ID in place of `XXXXXXXXXX`:
   ```bash
   echo "DEVELOPMENT_TEAM = XXXXXXXXXX" > ios/Signing.xcconfig
   ```

Do not pick a team on Xcode's "Signing & Capabilities" screen. That writes the Team ID into the project file, which is public. The file made in step 4 does the same job and stays on this computer.

## Send a build to TestFlight

1. In Terminal, from the project folder:
   ```bash
   open ios/Us.xcodeproj
   ```
2. At the top of the Xcode window, click the device name beside **Us** and choose **Any iOS Device (arm64)**.
3. In the menu bar choose **Product > Archive**. After a minute or two a window called Organizer opens with the new archive selected.
4. Press **Distribute App**, choose **TestFlight Internal Only**, then **Distribute**.
5. The first time, Xcode says there is no app record and offers to make one. It asks for a name, which must not already be in use on the App Store ("Us" alone will be taken; something like "Us: Conversation Cards" is needed). This name can be changed later. The name under the icon stays "Us" either way.
6. Wait for Apple's email saying the build has finished processing. It usually takes 5 to 30 minutes.

If Xcode says the identifier `com.uscards.app` is not available, stop and say so in a coding session: it needs changing in the project before anything is uploaded.

## Put it on your phone

1. At appstoreconnect.apple.com, open the app, then the **TestFlight** tab.
2. Beside **Internal Testing** press **+**, name the group, and add yourself. Anyone else has to be added under Users and Access first.
3. On the iPhone, install **TestFlight** from the App Store and open the invitation email on the phone.

A TestFlight build stops opening after 90 days unless a newer one has been uploaded.

## Sending an update

Changes to `index.html` reach the website when pushed. They reach the iPhone app only when a new build is uploaded: repeat "Send a build to TestFlight". Xcode raises the build number by itself during the upload.

## Try it on this computer

No Apple account is needed for this. In Xcode, choose an iPhone under **iOS Simulators** where step 2 above says Any iOS Device, and press the ▶ button.

## How the shell differs from the website

- **It starts empty.** Loved cards and settings on the website or a Home Screen copy do not move across by themselves. Export backup there, Import backup here.
- **The page's address is `us-app://local/index.html`.** Saved data is stored against it. Changing the scheme or host in `WebViewController.swift` would empty every phone.
- **No service worker.** The files are inside the app, so it needs none. `sw.js` and `manifest.json` are not copied in.
- **Fonts still come from Google Fonts.** With no connection the app opens in plain fonts, as the website does on a first visit.
- **Links elsewhere open in Safari.**
- **Audio may continue when the phone is locked** (`UIBackgroundModes` in `Info.plist`). It is there for Drive. Apple's App Store review will ask why; TestFlight's internal testing does not.
- **iPhone only, portrait only, iOS 17 or later.**
