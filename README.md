# Marble Jar

Games, puzzles and kids' videos for ages 2 to 15. It runs in a web browser and installs like an app. Games work offline once the app has been opened. Videos need the internet.

## Put it online

1. Make a new public repository on GitHub and upload everything in this folder, including the `.github` folder. Use `main` as the branch.
2. Open Settings, then Pages. Under Source, choose GitHub Actions.
3. Open the Actions tab, choose Publish Marble Jar, and press Run workflow.
4. The app's address appears when it finishes: `https://YOUR-NAME.github.io/YOUR-REPO/`.

## Turn on new videos every day

The app starts with a short list of videos. To add new ones each day, it needs a free YouTube key.

1. At https://console.cloud.google.com, make a project, turn on YouTube Data API v3, and create an API key. Restrict the key to that API.
2. In your GitHub repository, open Settings, then Secrets and variables, then Actions. Add a secret named `YOUTUBE_API_KEY` and paste the key.
3. Run the workflow again.

The key stays in GitHub. It is never in the app.

## How videos are kept safe

- Search looks only through the app's own list, never all of YouTube.
- New videos come only from the channels in `channels.json`. Edit that file to add or remove a channel.
- For ages 2 to 10, YouTube must also mark a video "made for kids". Ages 11 to 15 use chosen learning channels.
- The starter list gets these checks only once the YouTube key is added.
- What a child watches is saved only on their device, to choose what to show next.
- The YouTube player shows a YouTube logo that can open YouTube. YouTube's rules do not allow removing it.

## Turn on Google sign-in

This keeps every child's profile and marbles the same on all your tablets. It uses Firebase, a free Google service, in your own account.

1. At https://console.firebase.google.com, create a project. You can turn off Analytics.
2. Open Authentication, press Get started, choose Google, and turn it on.
3. In Authentication, open Settings, then Authorized domains, and add `YOUR-NAME.github.io`.
4. Open Firestore Database and create a database in production mode. Open its Rules tab, replace everything with the text in `firestore.rules`, and press Publish.
5. Open Project settings. Under Your apps, add a web app. It shows an `apiKey`, `authDomain` and `projectId`. Put those three in `site/config.json`.

These three values are meant to be public. The rules in step 4 are what keep each family's data private, so do not skip them.

Only names, birthday month and year, marbles, video choices and settings are saved online. Drawings stay on the device. Settings in the app has a button to delete the online copy.

## Install it

- Android: open the address in Chrome and tap Install at the top.
- iPhone or iPad: open it in Safari, tap Share, then Add to Home Screen.

## Update the Android app file (APK)

In the app, tap the settings wheel, answer the question, and paste this page's `github.io` address under App updates. It then gets new games, fixes and videos by itself each time it opens with internet, and shows them the next time it starts. Update now does it right away.

GitHub pauses daily updates after 60 days with no changes to a public repository. Press Enable workflow in the Actions tab to restart them.

## Credits

- Spoken lines were made with Kokoro-82M, an open text-to-speech model (Apache 2.0).
- Animal sounds are real recordings. See `site/sounds/CREDITS.txt`.
- Fonts are Grandstander and Lexend (SIL Open Font License). Sign-in uses the Firebase JavaScript SDK (Apache 2.0).
