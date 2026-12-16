# CompSec-MFA

A web app that protects logins with multi-factor authentication (MFA). Users sign in with a username and password, then confirm a 6-digit code from an authenticator app (TOTP).

## How it works

1. Create an account on the register page.
2. Log in with your username and password.
3. On your first login, scan the QR code with an authenticator app (Google Authenticator, Authy, Microsoft Authenticator, etc.).
4. Enter the 6-digit code shown in the app.
5. If the code is correct, you see the "Login successful" page.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express, SQLite
- **Security:** bcrypt (password hashing), otplib (one-time codes)

## Project structure

```
CompSec-MFA/
├── backend/            Express API (port 3000)
│   ├── app.js          Server entry point
│   ├── password.js     Password helpers
│   ├── db/             SQLite setup (database.js, queries.js, schema.sql)
│   └── paths/          API routes (login.js, register.js, auth.js)
└── frontend/           React app (port 5173)
    └── src/
        ├── pages/      Login, Register, QRCode, Validate, LoginSuccess
        ├── lib/api.js  Backend address
        └── App.jsx     Chooses which page to show
```

## Prerequisites

- [Node.js](https://nodejs.org/) 20.12 or newer (check with `node -v`)
- [Git](https://git-scm.com/)
- An authenticator app on your phone

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/iiamolu/CompSec-MFA.git
cd CompSec-MFA
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and set:

| Variable | Meaning |
| --- | --- |
| `CLIENT_URL` | Address of the frontend, `http://localhost:5173` |
| `SYMMETRIC_KEY` | Secret key used for encryption. Replace the example value with a long random one |

The backend will not start without this file.

### 3. Frontend

```bash
cd ../frontend
npm install
cp .env.example .env
```

`frontend/.env` should contain:

```
VITE_API_BASE_URL=http://localhost:3000
```

## Run the app

Use two terminals.

**Terminal 1: backend**

```bash
cd backend
node app.js
```

You should see `Server running on http://localhost:3000`. The SQLite database (`backend/db/mfa.db`) is created automatically on the first start.

**Terminal 2: frontend**

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173/#register` in your browser.

The page shown depends on the end of the address: `#register`, `#login`, `#qrcode`, `#validate` or `#success`.

## API

| Route | Purpose |
| --- | --- |
| `POST /api/register` | Create an account |
| `POST /api/login` | Check the username and password |
| `POST /api/auth` | Check the 6-digit code |

## Security notes

- Never commit `.env` files. They are listed in `.gitignore`.
- `.env.example` files hold placeholders only. Never put real keys or passwords in them or in this README.
- Passwords are hashed with bcrypt, and each user's authenticator secret is stored encrypted.

## Team workflow

1. Pick an issue and assign yourself.
2. Create a branch from `main` (for example `feature/my-change` or `docs/update-readme`).
3. Commit your work and open a pull request that includes `Closes #<issue number>`.
4. Ask a teammate to review it, then merge.