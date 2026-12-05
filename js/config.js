// Datos del proyecto en Supabase (Project Settings → API).
// La clave "anon / publishable" es pública por diseño; la seguridad la dan las políticas RLS de supabase/schema.sql.
// Si se dejan vacíos, la plataforma funciona en modo local (datos solo en el navegador).
window.APP_CONFIG = {
  supabaseUrl: '',
  supabaseKey: ''
};
