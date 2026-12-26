# Live demo deploy (no local install needed)
1. neon.com: create a free project, copy the connection string (turn "Connection pooling" off).
2. aistudio.google.com: create an API key.
3. github.com: new repository > "uploading an existing file". Unzip this and drag in ALL the contents (not the zip).
4. vercel.com: Add New > Project > import the repo. Add environment variables
   DATABASE_URL, GEMINI_API_KEY, NEXT_PUBLIC_CONTACT_URL, then Deploy.
5. Open https://YOUR-PROJECT.vercel.app/demo

Edit demo knowledge in scripts/seed.ts before the first deploy.
Notes: Vercel Hobby is for non-commercial use only. Gemini free tier has rate limits and Google may use the prompts.
Not included yet: admin dashboard, crawling, file upload, leads, analytics.
