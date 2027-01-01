# NEETFLARE 2027

**Tagline:** *"Plan smarter. Revise better. Crack NEET 2027."*

A commercial, mobile-first Progressive Web App (PWA) built specifically for **NEET UG 2027** aspirants across **Physics, Chemistry, Botany, and Zoology**.

---

## Core Business & Integrity Guarantees
- **Price & Validity:** ₹499 for **6 calendar months** from manual administrator activation.
- **Manual Payment Verification Only:** Zero third-party payment gateways, zero automated webhooks, and zero instant activation on screenshot upload. Students pay via UPI/bank transfer and submit their UTR/reference; the administrator verifies the credit independently and activates via the protected Admin Dashboard.
- **Official Exam Date Safeguard:** Displays `"NEET UG 2027 examination date: Awaiting official confirmation."` until NTA publishes the official date and the administrator confirms it in Admin Settings.
- **Timezone:** All student-facing dates and streaks use `Asia/Kolkata` (IST).
- **Strict Data Isolation:** Every student account is scoped to its Firebase UID via `firestore.rules`. Students cannot alter their subscription status, expiry date, admin privileges, or global question bank.
- **Zero Exposed Secrets:** Gemini API keys and Firebase service account private keys live strictly inside Cloudflare Worker Secrets.

---

## Complete Deployment Guide (Beginner-Friendly · Android Tablet Chrome)

> **Tablet Tip:** Open Chrome in **landscape mode** or tap the three-dot menu (`⋮`) → **Desktop site** if any sidebar panels in Firebase, GitHub, or Cloudflare are collapsed.

### Step 1: Upload Code to GitHub
1. Extract `neetflare-2027-stage10-final.zip`.
2. Create a new private or public repository on [GitHub](https://github.com) named `neetflare-2027`.
3. Upload the contents of the `neetflare-2027/` folder to the repository root (so `package.json`, `index.html`, `src/`, `public/`, `worker/`, and `firestore.rules` sit at the top level).

### Step 2: Set Up Firebase (Auth + Firestore)
1. Go to [Firebase Console](https://console.firebase.google.com/) → **Create a project** → name it `neetflare-2027`.
2. **Enable Google Sign-In:**
   - Open **Build → Authentication → Get started → Sign-in method → Google → Enable → Save**.
3. **Create Firestore Database:**
   - Open **Build → Firestore Database → Create database → Production mode →** choose region **`asia-south1` (Mumbai)** → **Enable**.
4. **Publish Security Rules:**
   - Go to **Firestore Database → Rules**, paste the exact contents of `firestore.rules` from this repo, and tap **Publish**.
5. **Create Web App & Copy Public Config:**
   - Tap the gear icon (**Project settings**) → **Your apps** → tap **`</>` (Web)** → register `neetflare-web`.
   - Copy these 6 public values for Cloudflare Pages (Step 4):
     - `apiKey`
     - `authDomain`
     - `projectId`
     - `storageBucket`
     - `messagingSenderId`
     - `appId`
6. **Generate Service Account Key (for Cloudflare Worker only — NEVER share publicly):**
   - In **Project settings → Service accounts → Firebase Admin SDK → Generate new private key**.
   - Open the downloaded JSON file and note two values:
     - `client_email`
     - `private_key` (including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`)

### Step 3: Deploy the Protected Backend (Cloudflare Workers)
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Workers → Connect to Git**.
2. Select your `neetflare-2027` repository and set the root/working directory to `worker`.
3. After deploying, copy your live Worker URL (for example: `https://neetflare-2027-api.your-subdomain.workers.dev`).
4. In the Worker's **Settings → Variables and Secrets**, add these **Encrypted Secrets**:
   - `GEMINI_API_KEY` — Your Google AI Studio Gemini API key.
   - `FIREBASE_PROJECT_ID` — Your Firebase Project ID.
   - `FIREBASE_CLIENT_EMAIL` — From the Step 2.6 JSON file.
   - `FIREBASE_PRIVATE_KEY` — From the Step 2.6 JSON file.
5. Also add a plain **Environment Variable**:
   - `ALLOWED_ORIGIN` — Your Cloudflare Pages URL (set this after Step 4, e.g. `https://neetflare-2027.pages.dev`).

### Step 4: Deploy the Frontend (Cloudflare Pages)
1. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your `neetflare-2027` repository.
3. Configure build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Under **Environment variables (Production)**, add:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_API_BASE_URL` (your live Worker URL from Step 3, without a trailing slash)
5. Tap **Save and Deploy**.
6. **Authorize Domain in Firebase:**
   - Copy your new `*.pages.dev` (or custom) domain.
   - Go to Firebase Console → **Authentication → Settings → Authorized domains → Add domain** and paste it.
7. Update `ALLOWED_ORIGIN` in your Cloudflare Worker (Step 3.5) to match your live frontend domain.

### Step 5: Activate Your Admin Account & UPI Details
1. Open your live NEETFLARE website and sign in once with your own Google account.
2. In Firebase Console → **Authentication → Users**, copy your **User UID**.
3. Go to **Firestore Database → Data → Start collection**:
   - **Collection ID:** `adminUsers`
   - **Document ID:** paste your **User UID**
   - **Field:** `active` | **Type:** `boolean` | **Value:** `true` → **Save**
4. Refresh NEETFLARE → open **Admin Dashboard** → **System Settings** → enter your real **UPI ID**, **Payee Name**, and optional bank transfer details → tap **Save Payment Instructions**.

---

## Daily Owner Operations (Manual Payment Verification)
1. Open **Admin Dashboard → Payment Queue**.
2. Check each pending student's UTR / transaction reference directly inside your own UPI/bank app to verify ₹499 was actually credited.
3. Tap **Approve & Activate (6 Mo)** to activate their 6-calendar-month subscription automatically, or tap **Reject** and enter a clear reason if the credit is not found.
4. When NTA announces the official NEET UG 2027 exam date, open **Admin Dashboard → System Settings → NEET UG 2027 Examination Configuration**, enter the official date, tick **NTA Official Date Confirmed**, and tap **Save Exam Configuration**.
