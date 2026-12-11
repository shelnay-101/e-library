# Library redesign concept (unofficial)

Supabase stores the links. Vercel hosts the website. No build step.

## 1. Supabase
1. Create a project at supabase.com.
2. Open SQL Editor, paste all of `supabase.sql`, and run it once.
3. Copy the Project URL and the publishable (anon) key from the project's API settings.
4. Paste both into `config.js`. Never use the secret or service_role key.

## 2. Vercel
1. Upload these files to a new GitHub repository.
2. In Vercel: Add New > Project > import the repository.
3. Framework Preset: Other. Leave build settings empty. Deploy.

## Updating content
Edit rows in Supabase > Table Editor > links. The site shows changes on reload.
`data.json` is a backup copy used if Supabase is not set up or unreachable.

## Preview on your computer
Run `python -m http.server` in this folder and open http://localhost:8000
