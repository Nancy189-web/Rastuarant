# Backend (Express)
This backend provides a simple health endpoint and optional Firestore admin access.

To use Firestore admin endpoints:
1. Create a Firebase service account JSON in the Firebase Console > Project Settings > Service accounts.
2. Save the JSON file in the backend folder (or elsewhere) and set environment variable:
   export SERVICE_ACCOUNT_PATH="./serviceAccountKey.json"
3. Run `npm install` then `npm start`.
