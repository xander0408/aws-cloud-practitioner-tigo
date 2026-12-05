# Academia Cloud Practitioner · Tigo Business × AWS

Plataforma web de preparación para el examen **AWS Certified Cloud Practitioner (CLF-C02)**.

## Ruta de aprendizaje

1. **Teoría**: 17 lecciones organizadas en los 4 dominios oficiales del examen.
2. **Quizzes**: por lección, por dominio, mixtos y de repaso de errores, con explicación inmediata.
3. **Simulacros**: examen completo (65 preguntas · 90 min) y mini simulacro (25 preguntas · 35 min), con temporizador, marcado para revisión, puntaje escalado 100–1000 y análisis por dominio.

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

## Usuarios y datos

Cada persona crea su cuenta desde la web. El progreso se guarda en el navegador del usuario (localStorage), por lo que es independiente por dispositivo. Desde **Mi progreso** se puede exportar en formato JSON.

## Agregar preguntas

Añade objetos a `js/data/questions.js` indicando la lección (`l`), el enunciado (`q`), las opciones (`o`), los índices correctos (`a`) y la explicación (`e`). Si `a` tiene más de un índice, la pregunta se muestra como respuesta múltiple.

---

AWS, Amazon Web Services y sus logotipos son marcas de Amazon.com, Inc. o sus afiliadas. Tigo Business es marca de Millicom. Material de estudio no oficial.
