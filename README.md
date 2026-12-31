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

## Install it

- Android: open the address in Chrome and tap Install app at the bottom of the page.
- iPhone or iPad: open it in Safari, tap Share, then Add to Home Screen.

GitHub pauses daily updates after 60 days with no changes to a public repository. Press Enable workflow in the Actions tab to restart them.
