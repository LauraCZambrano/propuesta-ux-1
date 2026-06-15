# TarimaH — Propuesta de rediseño UX (maqueta navegable)

Maqueta estática de la propuesta de mejora de experiencia de usuario. **Sin frameworks, sin build, sin backend**: HTML + CSS + JS planos con datos de ejemplo.

## Cómo verla

Doble clic en `index.html` (funciona con el protocolo `file://`, no requiere servidor).

> Tip: el flujo completo se recorre así — Landing → **Empieza gratis** → Registro → Onboarding (5 pasos) → Nueva columna → enviar un tema → **Investigar** → pantalla de generación → Detalle de columna → **Publicar**.

## Mapa de archivos

| Archivo | Vista |
|---|---|
| `index.html` | Landing pública |
| `login.html` / `registro.html` | Acceso (validación visual en vivo) |
| `onboarding.html` | Wizard de 5 pasos (marca, estilo, personalización, canales, resumen) |
| `nueva-columna.html` | Chat con IA + sugerencias del día |
| `generando.html` | Progreso de generación simulado (redirige solo) |
| `columnas.html` | Listado con búsqueda, filtros, paginación y pipeline de estados |
| `columna-detalle.html` | Detalle con tabs por formato + edición inline + publicación simulada |
| `configuracion.html` | Configuración por pestañas (marca, estilo, voz, canales, avanzado) |
| `plan.html` | Planes + consumo del mes |
| `perfil.html` | Datos personales, contraseña y zona de peligro |
| `logs.html` | Tabla de errores con filtro y detalle expandible |
| `publicidad.html` | Próximamente |
| `assets/` | `styles.css` (design system), `app.js` (shell/toasts/modales/tabs), `mock-data.js`, fuentes Amsi Pro, logo |

## Mejoras UX implementadas

- **Pipeline de estados** en cada tarjeta de columna (Investigado → Multimedia → Distribuido → Completado) con la siguiente acción siempre visible.
- **Detalle por pestañas** (Columna · Podcast · Imágenes · Video · PDF · Instagram) en lugar de scroll largo; la edición de texto es inline (desaparece la página "editar" separada).
- **Onboarding por preguntas**: el paso de estilo muestra una pregunta a la vez con contador y barra de progreso.
- **Estados diseñados**: vacíos, carga (skeletons), error y éxito en todas las vistas; toasts y modales de confirmación coherentes.
- **Accesibilidad**: contraste AA, foco visible, navegación por teclado en tabs/modales/wizard, `aria-*`, skip-links y `prefers-reduced-motion`.
- **Responsive**: sidebar en escritorio y bottom-nav en móvil.

## Notas técnicas

- Los botones de acción simulan estados (toasts, badges, spinners); los formularios no envían datos.
- `localStorage` se usa solo para recordar el nombre tras el registro (con fallback silencioso).
- Tipografía Amsi Pro y logo tomados del proyecto real (`public/fonts`, `src/assets`).
