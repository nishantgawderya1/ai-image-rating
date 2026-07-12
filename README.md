# FestiveScript

A web app for evaluating AI-generated festive poster images. Human raters view 4 AI-generated
images side by side and pick their favourite. Built with React + Vite + Supabase.

## 1. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Once the project is ready, open the **SQL Editor** and run:

   ```sql
   create table raters (
     id uuid default gen_random_uuid() primary key,
     name text not null,
     email text not null,
     phone text not null,
     age integer not null,
     consent boolean not null default true,
     created_at timestamptz default now()
   );

   create table ratings (
     id uuid default gen_random_uuid() primary key,
     rater_id uuid references raters(id),
     prompt_id text not null,
     picked_letter text not null,
     hindi_note text,
     created_at timestamptz default now()
   );

   alter table raters enable row level security;
   alter table ratings enable row level security;

   create policy "anon insert raters" on raters
     for insert to anon with check (true);
   create policy "anon select raters" on raters
     for select to anon using (true);

   create policy "anon insert ratings" on ratings
     for insert to anon with check (true);
   create policy "anon select ratings" on ratings
     for select to anon using (true);
   ```

3. Go to **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public key** → `VITE_SUPABASE_ANON_KEY`

## 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_ADMIN_PASSWORD=joshtalks26
```

## 3. Fill in image URLs

Open `src/images.js` and paste a direct image URL for each prompt/letter combination.

For Google Drive files, convert a normal share link into a direct link:

- Share link: `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`
- Direct link: `https://drive.google.com/uc?export=view&id=FILE_ID`

Set the file's sharing setting to "Anyone with the link" so it loads without authentication.
Any other publicly hosted image URL (S3, Imgur, Supabase Storage, etc.) also works — the app
falls back to a lettered placeholder tile if a URL is empty or fails to load.

## 4. Run locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

- Rater flow: `http://localhost:5173/`
- Admin dashboard: `http://localhost:5173/admin` (password from `VITE_ADMIN_PASSWORD`)

## 5. Deploy to Vercel

```bash
npx vercel
```

When prompted, add the three environment variables (`VITE_SUPABASE_URL`,
`VITE_SUPABASE_ANON_KEY`, `VITE_ADMIN_PASSWORD`) in the Vercel project settings, or pass them
with `vercel env add`. Then run `npx vercel --prod` to ship the production build.
