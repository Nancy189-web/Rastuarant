# Deploying to Firebase (Frontend hosting + optional backend as Cloud Functions)

## Frontend (Firebase Hosting)
1. Install Firebase CLI:
   ```
   npm install -g firebase-tools
   ```
2. Login:
   ```
   firebase login
   ```
3. Create or select a Firebase project in the Firebase Console.
4. In the console enable **Authentication > Sign-in method > Email/Password** and enable **Firestore** (create database in production or test mode).
5. Create a Web App in the Firebase Console and copy the web config into `frontend/src/firebaseConfig.js`.
6. Build the React app:
   ```
   cd frontend
   npm install
   npm run build
   ```
7. Initialize hosting:
   ```
   firebase init hosting
   ```
   - Choose the project.
   - Set public directory to `frontend/build`.
   - Configure as single-page app? Yes.
8. Deploy:
   ```
   firebase deploy --only hosting
   ```

## Backend (Cloud Functions) - optional
You can deploy the Express backend as Cloud Functions or use other hosts.

### Cloud Functions (basic):
1. Install and initialize functions:
   ```
   firebase init functions
   ```
   Choose Node version and move your code into `functions` folder.
2. Modify your index.js to export the Express app via `functions.https.onRequest(app)`.
3. Deploy:
   ```
   firebase deploy --only functions
   ```

Alternatively host the backend on a VPS, Render, Heroku, or Railway. If using Firestore admin SDK, provide service account JSON to the host.

