-- Los códigos de reserva de Villa Lore empiezan por VLG- (lib/booking.ts, newReservationCode). La restricción del código
-- de grupo (reservas_en_grupo) solo aceptaba un prefijo fijo: ahora acepta cualquier prefijo de 2 a 5 letras o números,
-- el mismo formato que valida la consulta de «Mi reserva». Solo amplía lo permitido: ninguna fila existente deja de
-- cumplirla.
alter table public.reservations drop constraint if exists reservations_group_code_check;
alter table public.reservations
  add constraint reservations_group_code_check check (group_code is null or group_code ~ '^[A-Z0-9]{2,5}-[A-Z0-9]{5}$');
