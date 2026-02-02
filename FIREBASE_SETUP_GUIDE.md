# Firebase Configuration Guide for DEC Website

## 1. Authentication Setup (Critical)
To allow users to log in, you must enable Authentication methods in the Firebase Console.

1. Go to [Firebase Console > Authentication](https://console.firebase.google.com/project/daffodilentrepreneursclub/authentication/providers)
2. Click **"Get Started"** if you haven't already.
3. Select **"Sign-in method"** tab.
4. Enable **Email/Password**:
   - Toggle "Enable".
   - Keep "Email link (passwordless sign-in)" **Disabled**.
   - Click **Save**.
5. Enable **Google**:
   - Click **"Add new provider"** > **Google**.
   - Toggle "Enable".
   - Set the support email (use your email).
   - Click **Save**.

## 2. Firestore Database Rules
Secure your database so only authorized users can read/write data.

1. Go to [Firebase Console > Firestore Database](https://console.firebase.google.com/project/daffodilentrepreneursclub/firestore)
2. Click **"Create Database"**.
3. Choose **"Production Mode"**.
4. Select a location (e.g., `asia-southeast1` for Singapore, closest to BD).
5. Once created, go to the **"Rules"** tab and paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user is admin (you'll implement roles later)
    function isAdmin() {
      return isAuthenticated() && 
        (request.auth.token.email == "your-admin-email@diu.edu.bd" || 
         request.auth.token.admin == true);
    }

    // User Profiles: Users can read/write their own profile
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isAuthenticated() && request.auth.uid == userId;
      allow delete: if isAdmin();
    }

    // Businesses: Public read, Members create
    match /businesses/{businessId} {
      allow read: if true;
      allow create: if isAuthenticated();
      allow update: if isAuthenticated() && (resource.data.createdBy == request.auth.uid || isAdmin());
    }

    // Events: Public read, Admins write
    match /events/{eventId} {
      allow read: if true;
      allow write: if isAdmin();
    }
    
    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## 3. Storage Rules (For Images)
1. Go to [Firebase Console > Storage](https://console.firebase.google.com/project/daffodilentrepreneursclub/storage)
2. Click **"Get Started"** -> **"Start in production mode"** -> **Done**.
3. Go to **"Rules"** tab and paste:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 4. Admin SDK Setup (Completed)
We have automatically configured your Admin SDK!
- **Service Account Key**: We found your file `daffodilentrepreneursclub-firebase-adminsdk...json` and moved it to the project root as `serviceAccountKey.json`.
- **Security**: It is already added to `.gitignore` so it won't be leaked to GitHub.

## 5. Environment Variables (Completed)
Your `.env.local` file is already populated with the correct keys for **daffodilentrepreneursclub**.

---

### ✅ Next Steps
Once you enable Email/Google auth in the console, your login page at `http://localhost:3002/auth/login` will start working immediately!
