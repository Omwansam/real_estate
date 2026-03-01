# Supabase Setup Checklist

Follow these steps to set up Supabase with your Real Estate App:

## ✅ Step 1: Create Supabase Project
- [ ] Go to https://supabase.com
- [ ] Sign up or log in
- [ ] Click "New Project"
- [ ] Enter project name and strong password
- [ ] Select your region closer to your users
- [ ] Wait for project to be created (2-3 minutes)

## ✅ Step 2: Get API Credentials
- [ ] Go to your project dashboard
- [ ] Click "Settings" in the left menu
- [ ] Click "API" in the settings submenu
- [ ] Copy **Project URL** (looks like: `https://xxxxx.supabase.co`)
- [ ] Copy **Anon Public Key** (under Project API keys)

## ✅ Step 3: Configure Environment Variables
- [ ] Open `.env.local` file in your project root
- [ ] Add your Supabase URL and key:
  ```env
  EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
  EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
  ```
- [ ] Save the file
- [ ] **DO NOT commit this file to Git!**

## ✅ Step 4: Create Database Schema
- [ ] In Supabase dashboard, go to "SQL Editor"
- [ ] Click "New Query"
- [ ] Copy entire content from `lib/supabase-schema.sql`
- [ ] Paste the SQL into the editor
- [ ] Click "Run" button
- [ ] Wait for success confirmation

## ✅ Step 5: (Optional) Seed Initial Data
- [ ] Go to "SQL Editor" in Supabase
- [ ] Click "New Query"
- [ ] Copy content from `lib/seed-data.sql`
- [ ] Paste the SQL into the editor
- [ ] Click "Run" button
- [ ] Verify data appears in tables

## ✅ Step 6: Configure Authentication
- [ ] In Supabase dashboard, go to "Authentication"
- [ ] Click "Providers"
- [ ] Ensure "Email" provider is enabled
- [ ] (Optional) Enable Google, GitHub for social auth

## ✅ Step 7: Set Row Level Security (RLS)
- [ ] Go to "SQL Editor"
- [ ] The schema already includes RLS policies
- [ ] Verify in "Authentication" > "Policies"
- [ ] Check that public tables allow read access
- [ ] Check that user-specific tables have user_id filtering

## ✅ Step 8: Test the Connection
- [ ] Run your dev server: `npm run android` or `npx expo start`
- [ ] The app should load without auth errors
- [ ] Try basic operations (search properties, etc.)

## ✅ Step 9: Test Authentication (Optional)
- [ ] Create a test user account
- [ ] Try signing in
- [ ] Add a property to favorites
- [ ] Check if favorites persist after app restart

## ✅ Step 10: Deploy to Production
- [ ] Create separate Supabase project for production
- [ ] Get production API keys
- [ ] Set up environment variables for production
- [ ] Enable Row Level Security policies
- [ ] Set up database backups
- [ ] Configure CORS if needed

## 📝 Important Notes

### Security
⚠️ **Never commit** `.env.local` to Git
- Add `.env.local` to `.gitignore`
- Use separate API keys for dev/prod
- Keep Anon Key public, but secure Serivce Key
- Always use Row Level Security in production

### Troubleshooting
If you encounter issues:

1. **"Cannot connect to Supabase"**
   - Check environment variables are set correctly
   - Verify Supabase project is running
   - Check internet connection

2. **"Authentication not working"**
   - Verify Email provider is enabled in Auth settings
   - Check RLS policies allow authentication
   - Check user creation triggers are enabled

3. **"Data not appearing"**
   - Verify tables exist in SQL Editor
   - Check RLS policies aren't blocking access
   - Run seed-data.sql to add test data

## 🔗 Useful Links

- **Supabase Docs**: https://supabase.com/docs
- **React Native Guide**: https://supabase.com/docs/guides/getting-started/quickstarts/react-native
- **Auth Guide**: https://supabase.com/docs/guides/auth
- **Database Guide**: https://supabase.com/docs/guides/database
- **API Reference**: https://supabase.com/docs/reference/javascript

## 🚀 Next Steps After Setup

1. ✅ Test basic property listing functionality
2. ✅ Test user authentication flows
3. ✅ Test favorites (add/remove)
4. ✅ Test property reviews
5. ✅ Test search functionality
6. ✅ Add email notifications (optional)
7. ✅ Set up image optimization (optional)
8. ✅ Monitor performance and scale as needed

## 💡 Tips

- Use Supabase's built-in Dashboard to manage data
- Enable Row Level Security for production
- Set up automated backups
- Monitor usage and upgrade plan as needed
- Use Supabase's Analytics for insights
- Consider Edge Functions for serverless logic

Once you complete all steps, your app will be fully connected to Supabase! 🎉
