-- Replace this email with the Google account you used to sign in.
update public.profiles
set role = 'ADMIN'
where id = (
  select id
  from auth.users
  where email = 'YOUR_EMAIL_HERE'
);

select id, full_name, role
from public.profiles
where role = 'ADMIN';
