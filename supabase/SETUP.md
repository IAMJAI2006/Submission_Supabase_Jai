# Spark Finder Supabase setup

Spark Finder uses Supabase for a top-10 leaderboard, anonymous player profiles and cloud progress, a shared Realtime room, and AI-generated career challenges.

## Connect a project

1. Create a Supabase project and open **Project Settings → API Keys**. Copy the project URL and the **publishable** key.
2. In **Authentication → Sign In / Providers**, enable **Anonymous Sign-Ins**.
3. In the SQL Editor, run `migrations/202612100001_spark_finder_backend.sql`.
4. Put the project URL and publishable key in `dist/supabase-config.js`. These values are used by the browser. Never put a secret/service-role key in this file.
5. In Supabase **Edge Functions → Secrets**, add `OPENAI_API_KEY`. Optionally set `OPENAI_MODEL`; the default is `gpt-4.1-mini`.
6. Install and sign in to the Supabase CLI, link the project, apply the migration, then deploy the functions:

   ```sh
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   supabase functions deploy submit-score
   supabase functions deploy spark-challenge
   ```

7. Deploy the static `dist/` website to Vercel.

Anonymous profiles keep progress on the same browser. Clearing browser data or switching devices loses access to an anonymous profile; a future account-linking flow is needed for portable profiles. The leaderboard accepts short nicknames only. Score submissions are authenticated, rate-limited, and checked against each game’s maximum score; this is basic validation, not tamper-proof replay verification.

## Features

- `player_progress`: per-user JSON save behind Row Level Security.
- `leaderboard_scores`: public read-only top scores; writes go through `submit-score`.
- `spark-challenge`: asks OpenAI for one short, validated, child-safe career challenge; the OpenAI key stays in Edge Function secrets.
- Realtime presence and Broadcast: a shared demo room shows who's there, broadcasts a challenge, and shares answers live.
