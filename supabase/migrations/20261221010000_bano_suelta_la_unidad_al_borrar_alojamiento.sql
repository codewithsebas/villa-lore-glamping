-- Baños: al borrar un alojamiento, su baño queda sin alojamiento (on delete set null) pero conservaba la unidad, y la
-- regla bathrooms_unit_needs_cabin (una unidad exige alojamiento) rechazaba el borrado del alojamiento. Ahora, cuando un
-- baño queda sin alojamiento, también suelta la unidad; el baño sigue existiendo, sin asignar.

create or replace function public.bathroom_unit_follows_cabin() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.cabin_type_id is null then
    new.unit := null;
  end if;
  return new;
end;
$$;

revoke execute on function public.bathroom_unit_follows_cabin() from public, anon, authenticated;

create trigger bathrooms_unit_follows_cabin before insert or update of cabin_type_id on public.bathrooms
  for each row execute function public.bathroom_unit_follows_cabin();
