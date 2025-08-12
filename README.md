# Supabase Login Demo

A simple Vue.js demo application demonstrating Supabase authentication with email/password login.

## Features

- Login page with email/password authentication
- Protected dashboard page
- Logout functionality
- Route protection
- Responsive design

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Supabase:**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API
   - Copy your project URL and anon key
   - Update `src/supabase.js` with your credentials:
     ```js
     const supabaseUrl = 'YOUR_SUPABASE_URL'
     const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'
     ```

3. **Enable Email Authentication in Supabase:**
   - Go to Authentication > Settings
   - Enable Email authentication
   - Configure email templates if needed

4. **Create a test user:**
   - Go to Authentication > Users
   - Add a new user with email and password
   - Or use the Supabase auth signup if you enable it

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Build for production:**
   ```bash
   npm run build
   ```

## Usage

1. Navigate to the login page
2. Enter your email and password
3. Successfully logged in users are redirected to the dashboard
4. Click logout to return to the login page

## Project Structure

```
src/
├── components/
│   ├── LoginPage.vue      # Login form component
│   └── Dashboard.vue      # Protected dashboard page
├── composables/
│   └── useAuth.js         # Authentication logic
├── router/
│   └── index.js           # Vue Router configuration
├── App.vue                # Main app component
├── main.js                # App entry point
├── style.css              # Global styles
└── supabase.js            # Supabase client configuration
```

## Authentication Flow

1. User enters credentials on login page
2. Supabase validates credentials
3. On success, user is redirected to dashboard
4. Dashboard checks for authenticated user
5. Logout clears session and redirects to login