-- Link da apresentação do projeto (ver.html?p=<id>) mostrado no portal do cliente como "Ver meu projeto".
alter table public.eloi_clientes add column if not exists projeto_link text;
