# School Golf Club
Open index.html to preview the site. No build step is required. Nine sections include 45 learner-specific lessons and 225 quiz items. Golf Fitness uses section ID 8 and appears before Resources. The school scenarios and success targets are practice adaptations. Each completed quiz counts once toward progress for that profile, regardless of score. Retries add to history. Scores are for practice and are calculated in the browser.

## GitHub Pages
1. Create a new repository. Upload the extracted files to the top level, with index.html at the root, and commit to main.
2. Open Settings → Pages → Build and deployment. Choose Deploy from a branch, main and / (root), then Save.
3. Open the site link displayed by GitHub after deployment. Test each profile and a quiz on that URL.

## Enable Google accounts and cross-device progress
1. Create or select a dedicated Firebase project and register a Web app. In Authentication → Sign-in method, enable Google and select a support email.
2. In Authentication → Settings → Authorized domains, add the hostname of your Pages site (for example, your-account.github.io). For local sign-in tests, add localhost explicitly and serve the directory with python3 -m http.server.
3. Create a Cloud Firestore database (default) in production mode. In its Rules tab paste firestore.rules and publish the rules.
4. Replace null in firebase-config.js with the web app configuration object from Firebase Project settings. Use only the public client configuration. Commit the change to the Pages branch.
5. Sign in before starting on a shared Chromebook. Submit a quiz, sign out, then sign in on a second device with the same Google account and check the profile's attempt history. Sign in with a different account and verify that its history is separate.

Signed-in attempts are stored in learners/{Firebase UID}/attempts/{unique ID}. Guest attempts stay in browser storage. Guests share the device guest history. Signing in starts or resumes the account history and leaves guest scores separate. Sign out at the end of a shared-device session.

## Edit the curriculum
curriculum.js contains section readings, skill instruction and profile-specific workshops. content.js contains the profile order, section outlines, source URLs, lessons, skill activities and question banks. Each question includes four options, the zero-based correct option and feedback. When adding assessed sections, extend the lesson renderer, quiz keys, progress denominator and Firestore section validation together.

References: https://firebase.google.com/docs/auth/web/google-signin and https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
