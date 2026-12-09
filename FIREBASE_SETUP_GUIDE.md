# DeepGya Resume Builder — Firebase Setup Guide (A to Z)

This guide walks you through connecting **Google Firebase Authentication** (including 1-Click Google Sign-In) and **Cloud Firestore Database** (for saving multiple CVs, profile data, and pinned resumes) to **DeepGya Resume Builder**.

---

## Step 1: Create a Free Firebase Project

1. Open your browser and navigate to the [Firebase Console](https://console.firebase.google.com/).
2. Sign in with your Google account.
3. Click on **"+ Add project"** (or **"Create a project"**).
4. Enter your project name: e.g. `deepgya-resume-builder`.
5. (Optional) Disable Google Analytics or leave it enabled, then click **"Create project"**.
6. Wait 10 seconds for provisioning to finish, then click **"Continue"**.

---

## Step 2: Register Web App in Firebase

1. On your Firebase Project Overview dashboard, click the **Web icon (`</>`)** to add a web application.
2. Enter an App nickname: e.g. `DeepGya Web`.
3. Leave "Firebase Hosting" unchecked for now, and click **"Register app"**.
4. You will see a code block containing your `firebaseConfig` object:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "deepgya-resume-builder.firebaseapp.com",
     projectId: "deepgya-resume-builder",
     storageBucket: "deepgya-resume-builder.appspot.com",
     messagingSenderId: "...",
     appId: "..."
   };
   ```
5. Keep this page open or copy these values.

---

## Step 3: Enable Authentication & Google Login

1. In the left-hand sidebar of Firebase Console, click **"Build"** → **"Authentication"**.
2. Click **"Get started"**.
3. Under the **"Sign-in method"** tab, enable the following providers:
   - **Google**:
     1. Click on **"Google"**.
     2. Toggle **Enable**.
     3. Select your project support email.
     4. Click **"Save"**.
   - **Email/Password**:
     1. Click on **"Email/Password"**.
     2. Toggle **Enable**.
     3. Click **"Save"**.

> [!TIP]
> If testing on localhost (`http://localhost:5173/`), `localhost` is authorized by default under Authentication → Settings → Authorized domains.

---

## Step 4: Create Cloud Firestore Database

1. In the left-hand sidebar, click **"Build"** → **"Firestore Database"**.
2. Click **"Create database"**.
3. Choose a database location close to your users (e.g., `nam5 (us-central)` or `asia-south1`).
4. Select **"Start in test mode"** (this allows read/write access during development).
5. Click **"Enable"**.

### Production Security Rules:
When ready for production, go to **Firestore Database** → **"Rules"** tab and paste:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
Click **"Publish"**. This ensures each user can only read and write their own CVs!

---

## Step 5: Add Credentials to `.env` File

Open the `.env` file located in `d:\DeepGyaTechnologies\deepgya-resume-builder\.env` and paste your credentials:

```env
VITE_FIREBASE_API_KEY=your_actual_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Save the file. Vite will automatically reload, and the Auth Modal will display:
`🟢 Firebase Live`.

---

## Step 6: Verify Everything in the App

1. Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.
2. Click **"Sign In"** in the top navigation bar.
3. Click **"Continue with Google"** to test 1-click Google Sign-In.
4. Once signed in:
   - Your avatar and name will show in the top header.
   - Any resumes you create, edit, or pin (📌) will instantly sync to your Cloud Firestore database in real-time!
