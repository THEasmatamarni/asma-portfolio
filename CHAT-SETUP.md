# Private Chatbox setup (Supabase)

The fictional group conversations are local demo content. The visitor form sends only to the `visitor_messages` table when Supabase is configured.

## 1. Create the table

In your Supabase project, open **SQL Editor** and run:

```sql
create table if not exists public.visitor_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 80),
  message text not null check (char_length(message) between 1 and 3000),
  created_at timestamptz not null default now()
);

alter table public.visitor_messages enable row level security;

-- Visitors can submit messages, but the public/anonymous role cannot read them.
create policy "Visitors can send messages"
on public.visitor_messages
for insert
to anon
with check (
  char_length(trim(name)) between 1 and 80
  and char_length(trim(message)) between 1 and 3000
);

-- Do not create an anon SELECT policy.
```

## 2. Restrict reading to your own authenticated account

1. In Supabase **Authentication → Users**, create/identify the account you will use as the portfolio owner.
2. Copy that account's UUID.
3. Replace `YOUR_AUTH_USER_UUID` below with that UUID and run:

```sql
create policy "Only portfolio owner can read visitor messages"
on public.visitor_messages
for select
to authenticated
using (auth.uid() = 'YOUR_AUTH_USER_UUID'::uuid);
```

Do not add a public SELECT policy. Do not put a Supabase `service_role` key in the website.

## 3. Add the public project settings

In the Supabase project settings, copy the Project URL and the publishable/anon key. Create a file named `.env.local` in the project root (next to `package.json`):

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Restart the dev server after saving `.env.local`:

```powershell
npm.cmd run dev
```

The publishable/anon key is designed for browser use; the table's RLS policies are what protect the messages. Never use the `service_role` secret in `.env.local` or frontend code.

## 4. Read your messages

Sign in to Supabase using the owner account and open **Table Editor → visitor_messages**. The authenticated owner can read the messages; anonymous website visitors can only insert and cannot select messages.

For a public production launch, also add rate limiting / CAPTCHA (for example, Cloudflare Turnstile) to reduce spam. The current form validates required fields and length, but that alone is not spam protection.
