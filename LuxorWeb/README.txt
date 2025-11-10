──────────────────────────────────────────────
LUXOR PANEL ADMIN / SUPERADMIN
──────────────────────────────────────────────
Versión: 1.0
Autor: Miguel Ortega
Fecha: Noviembre 2025
──────────────────────────────────────────────

📦 ESTRUCTURA DE CARPETAS

LuxorWeb/
├── index.html
├── tienda.html
├── style.css
├── data.js
├── images/
│   ├── slider1.jpg
│   ├── slider2.jpg
│   ├── slider3.jpg
│   └── productos.jpg
└── admin/
    ├── login.html
    ├── dashboard.html
    ├── superadmin.html
    ├── style-admin.css
    ├── style-superadmin.css
    ├── admin.js
    └── data.js

──────────────────────────────────────────────
🔑 ACCESO AL SISTEMA

Credenciales por defecto:
- Admin → usuario: luxoradmin | clave: cliente2025
- SuperAdmin → usuario: superluxor | clave: root2025

Los usuarios pueden modificarse desde el panel del SuperAdmin.

──────────────────────────────────────────────
🧭 FUNCIONALIDAD GENERAL

1️⃣ LOGIN:
- Valida el rol del usuario (Admin o SuperAdmin).
- Redirige automáticamente al panel correspondiente.

2️⃣ ADMIN (dashboard.html):
- Permite editar:
  • Texto “Quiénes Somos”
  • Beneficios (agregar / eliminar / modificar)
  • Productos (nombre, descripción, precio)
- Guarda los cambios en localStorage.

3️⃣ SUPERADMIN (superadmin.html):
- Control total del sistema:
  • Agregar o eliminar usuarios
  • Editar textos globales del sitio
  • Modificar colores y logo
  • Cambiar credenciales del Admin
  • Control de logs y apariencia general

──────────────────────────────────────────────
🎨 ESTÉTICAS

ADMIN:
- Paleta: beige, dorado, verde oscuro
- Tipografía serif clásica
- Diseño elegante, coherente con la web pública

SUPERADMIN:
- Paleta: negro carbón, gris grafito, verde terminal
- Tipografía sans-serif moderna
- Diseño técnico, limpio y de control profesional

──────────────────────────────────────────────
🧠 EDICIÓN DE DATOS

Todos los cambios se almacenan localmente en el navegador (localStorage).  
Esto permite persistencia entre sesiones sin necesidad de backend.

Para reiniciar los datos:
→ Abrir la consola del navegador (F12) → pestaña “Application” → “Local Storage” → “Clear”.

──────────────────────────────────────────────
🌐 PUBLICACIÓN EN VERCEL

1️⃣ Accedé a https://vercel.com  
2️⃣ Nuevo proyecto → “Import Project”  
3️⃣ Subí la carpeta completa “LuxorWeb”  
4️⃣ Elegí framework: “Other / Static”  
5️⃣ Click en “Deploy”

URL final (ejemplo):  
https://luxor-store.vercel.app

──────────────────────────────────────────────
🧩 OPCIONAL: SERVIDOR LOCAL

Podés ejecutar el archivo:
→ `run-luxor.bat`
Esto abrirá el sitio completo en localhost:5500 usando live-server.

──────────────────────────────────────────────
📞 SOPORTE

SuperAdmin: Miguel Ortega  
WhatsApp: +54 9 11 6439 2566  
Instagram: @luxor.hongos
──────────────────────────────────────────────
