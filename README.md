# Academia Cloud Practitioner | Tigo Business y AWS

Plataforma web de preparación para el examen **AWS Certified Cloud Practitioner (CLF-C02)**.

## Ruta de aprendizaje

1. **Teoría**: 17 lecciones organizadas en los 4 dominios oficiales del examen.
2. **Quizzes**: por lección, por dominio, mixtos y de repaso de errores, con explicación inmediata.
3. **Simulacros**: tres exámenes completos de 65 preguntas y 90 minutos, cada uno con preguntas diferentes, más un mini simulacro de 25 preguntas y 35 minutos. Incluyen temporizador, marcado para revisión, puntaje escalado de 100 a 1000 y análisis por dominio.

## Estructura

```
index.html
css/styles.css
js/data/lessons.js     # Contenido teórico por dominio
js/data/questions.js   # Banco de preguntas
js/store.js            # Cuentas de usuario y progreso (localStorage)
js/app.js              # Vistas, quizzes y motor de simulacros
assets/                # Logos oficiales de Tigo Business y AWS
```

## Ejecutar localmente

```bash
npx http-server -p 8080 .
```

## Usuarios, base de datos y administrador

Sin configuración, la plataforma funciona en **modo local**: cada cuenta y su progreso viven solo en el navegador del usuario.

Para tener cuentas centralizadas y el **Panel de usuarios** del administrador, conecta Supabase (plan gratuito):

1. Crea una cuenta en [supabase.com](https://supabase.com) y un proyecto nuevo.
2. En **SQL Editor**, pega y ejecuta el contenido de `supabase/schema.sql`.
3. En **Authentication**, sección **Sign In / Providers**, opción **Email**, desactiva **Confirm email** si no quieres que los usuarios deban confirmar su correo (el servicio de correo gratuito de Supabase tiene un límite bajo de envíos por hora).
4. En **Authentication**, sección **URL Configuration**, define como *Site URL* la dirección pública de la plataforma.
5. En **Project Settings, sección API**, copia la *Project URL* y la clave *anon / publishable* en `js/config.js`, y publica el cambio.
6. Regístrate en la plataforma y ejecuta en el SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'tu-correo@empresa.com';
   ```
7. Cierra sesión y vuelve a entrar: verás **Panel de usuarios** en el menú, con el avance de cada usuario y la descarga de un **informe PDF** (gráficas, porcentajes, detalle por usuario e historial de simulacros).
8. En el SQL Editor, ejecuta también `supabase/admin_rpc.sql`. Esto habilita que el administrador pueda **crear, editar, eliminar, reiniciar progreso y cambiar contraseñas** desde el panel.

Las políticas de seguridad (RLS) garantizan que cada usuario solo puede leer y modificar su propio progreso, que nadie puede asignarse el rol de administrador desde la web y que solo los administradores pueden gestionar a todos los usuarios.

## Agregar preguntas

Añade objetos a `js/data/questions.js` indicando la lección (`l`), el enunciado (`q`), las opciones (`o`), los índices correctos (`a`) y la explicación (`e`). Si `a` tiene más de un índice, la pregunta se muestra como respuesta múltiple. Los tres simulacros completos se reparten el banco automáticamente sin repetir preguntas; cada dominio necesita al menos 48, 60, 66 y 21 preguntas respectivamente.

---

Academia Cloud Practitioner, una iniciativa de Tigo Business para acompañar a sus clientes en el camino hacia la certificación AWS.
