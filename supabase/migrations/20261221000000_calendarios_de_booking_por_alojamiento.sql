-- Booking: cada alojamiento tiene siempre un calendario por unidad. Antes los calendarios solo se crearon una vez, con
-- las cabañas que existían al crear la tabla (20261106000000_booking_por_ical.sql); los alojamientos creados después no
-- aparecían en el panel para conectarlos con Booking.
--
-- · Al crear un alojamiento o cambiar su número de unidades se crean los calendarios que falten. El nombre es el de la
--   unidad (unit_names) o el del alojamiento con su número (unit_labels o el número de la unidad): «Bungalow 1».
-- · Si bajan las unidades, se quitan los calendarios de las unidades que sobran, salvo los que ya tienen enlace de
--   Booking: esos se desconectan primero desde el panel (así no se pierde una conexión por error).
-- · Se completan los calendarios de los alojamientos que ya existen.

create or replace function public.ensure_channel_calendars() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.channel_calendars (cabin_type_id, unit, label)
  select new.id, u,
         coalesce(nullif(trim(new.unit_names[u]), ''), new.nombre || ' ' || coalesce(nullif(trim(new.unit_labels[u]), ''), u::text))
  from generate_series(1, new.units) as u
  on conflict (cabin_type_id, unit) do nothing;

  if tg_op = 'UPDATE' then
    delete from public.channel_calendars
    where cabin_type_id = new.id and unit > new.units and import_url is null;
  end if;
  return new;
end;
$$;

revoke execute on function public.ensure_channel_calendars() from public, anon, authenticated;

create trigger cabin_types_channel_calendars after insert or update of units on public.cabin_types
  for each row execute function public.ensure_channel_calendars();

insert into public.channel_calendars (cabin_type_id, unit, label)
select c.id, u,
       coalesce(nullif(trim(c.unit_names[u]), ''), c.nombre || ' ' || coalesce(nullif(trim(c.unit_labels[u]), ''), u::text))
from public.cabin_types c, generate_series(1, c.units) as u
on conflict (cabin_type_id, unit) do nothing;
