-- Área do cliente: login + senha (antes só senha).
-- O login identifica o cliente; a senha continua no mesmo formato e hash.
alter table public.eloi_clientes add column if not exists portal_login text;
create unique index if not exists eloi_clientes_portal_login_unico
  on public.eloi_clientes (lower(portal_login)) where portal_login is not null;
