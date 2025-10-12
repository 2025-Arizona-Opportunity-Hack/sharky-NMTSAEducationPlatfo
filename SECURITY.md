# Security Notes

## Firebase API Key Exposure

You may notice that Firebase API keys appear in your built JavaScript files (`build/assets/*.js`). **This is normal and intentional.**

### Why This Is Safe

1. **Firebase API keys are not secret keys** - They are meant to be public and exposed in client-side code
2. **Firebase uses Security Rules** - Your data is protected by Firestore Security Rules and Storage Rules, NOT by hiding API keys
3. **Google's official stance** - This is the recommended approach per [Firebase documentation](https://firebase.google.com/docs/projects/api-keys)

### What Actually Protects Your Data

- **Firestore Security Rules** (`firestore.rules`)
- **Firebase Storage Rules** (`storage.rules`)
- **Firebase Authentication** (user authentication state)
- **Proper authorization logic** in your security rules

## Environment Variables

### Setup Instructions

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your actual Firebase credentials in `.env`

3. **NEVER commit `.env` to git** - it's already in `.gitignore`

### Environment Variables Used

- `VITE_FIREBASE_*` - Firebase configuration (safe to expose in client)
- `VITE_ADMIN_EMAIL` - Admin account email
- `VITE_ADMIN_PASSWORD` - Admin account password (used only by `create-admin.js` script)

## Best Practices

1. **Keep `.env` out of version control** ✓ (already configured)
2. **Use strong passwords** for admin accounts
3. **Review Firebase Security Rules** regularly
4. **Enable Firebase App Check** for production (optional but recommended)
5. **Rotate admin passwords** if exposed in source code

## Recommended Actions

1. **Change your admin password** - The current one was previously hardcoded
2. **Review your Firestore Security Rules** - Ensure proper access control
3. **Consider enabling Firebase App Check** - Additional layer of protection

## For Production Deployment

When deploying to production:

1. Set environment variables in your hosting platform (Vercel, Netlify, etc.)
2. Never commit `.env` file
3. Review and test your Firebase Security Rules
4. Enable Firebase App Check for additional protection
5. Monitor Firebase usage and set up alerts

## Questions?

If you're concerned about security, review:
- [Firebase Security Rules Documentation](https://firebase.google.com/docs/rules)
- [Firebase API Key Best Practices](https://firebase.google.com/docs/projects/api-keys)
