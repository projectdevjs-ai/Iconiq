-- ICONIQ — v5 : notifications push planifiées + annonces de mise à jour
create extension if not exists pg_net;
create extension if not exists pg_cron;
drop policy if exists "own push update" on push_subscriptions;
create policy "own push update" on push_subscriptions for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- annonce envoyée à tous les joueurs (appelée par l'équipe, jamais par les joueurs)
create or replace function broadcast(p_title text, p_body text, p_url text default '/') returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  insert into notifications(user_id, title, body, url) select id, p_title, p_body, p_url from profiles;
  get diagnostics n = row_count;
  return n;
end $$;
revoke execute on function broadcast(text, text, text) from public, anon, authenticated;
