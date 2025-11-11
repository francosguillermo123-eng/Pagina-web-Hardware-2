# G-HARD | Tienda de Hardware Gamer Premium

Plataforma e-commerce de hardware gamer de alta calidad con estética profesional gamer, animaciones orgánicas y experiencia de usuario optimizada.

## 📋 Características

- ✨ Diseño moderno con estética gamer profesional
- 🎨 Animaciones suaves y orgánicas
- 📱 Totalmente responsivo (mobile-first)
- ⚡ Rendimiento optimizado
- 🛒 Carrito de compras funcional
- 🎯 Interfaz limpia y profesional
- 🌐 SEO optimizado

## 📂 Estructura del Proyecto

```
Pagina-web/
├── index.html          # Página principal
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── products/
│   │   ├── icons/
│   │   └── texture-circuit.jpg
│   └── logos/
├── css/
│   └── styles.css      # Estilos principal (organizados por secciones)
├── js/
│   └── scripts.js      # Lógica de la aplicación
├── data/
│   └── products.json   # Catálogo de productos
└── docs/
    └── README.md       # Este archivo
```

## 🚀 Inicio Rápido

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Un servidor local (Live Server, Python, etc.)

### Instalación

1. **Clonar o descargar** el repositorio
2. **Abrir con Live Server** en Visual Studio Code:
   - Instala la extensión "Live Server"
   - Click derecho en `index.html`
   - Selecciona "Open with Live Server"

3. **O usar un servidor local Python:**
   ```bash
   python -m http.server 8000
   # Luego abre: http://localhost:8000
   ```

## 📝 Cómo Usar

### Agregar o Editar Productos

Edita el archivo `data/products.json`:

```json
{
  "id": 1,
  "name": "Nombre del Producto",
  "specs": "Especificaciones técnicas",
  "price": 99999,
  "image": "assets/images/products/imagen.png"
}
```

- `id`: Identificador único del producto
- `name`: Nombre completo del producto
- `specs`: Especificaciones técnicas (ej: "DDR5 | 16GB | 7200MHz")
- `price`: Precio en ARS (pesos argentinos)
- `image`: Ruta a la imagen del producto

### Cambiar Imagen del Hero

Reemplaza la imagen en `assets/images/hero/hero-setup.png` con tu imagen preferida (PNG, JPG o SVG recomendado).

### Personalizar Colores

En `css/styles.css`, modifica las variables CSS en `:root`:

```css
--primary: #4ade80;         /* Color primario */
--primary-dark: #22c55e;    /* Color primario oscuro */
--bg: #0a0a0e;              /* Color de fondo */
--surface: #14151a;         /* Color de superficie */
```

## 🎨 Estructura de Estilos CSS

El archivo `styles.css` está organizado en secciones claras:

- **BASE STYLES**: Estilos generales
- **HEADER**: Cabecera y navegación
- **HERO SECTION**: Sección hero con imagen
- **PRODUCTS SECTION**: Catálogo de productos
- **PRODUCT CARD**: Estilos de tarjetas
- **ABOUT SECTION**: Sección "Sobre Nosotros"
- **CONTACT SECTION**: Sección de contacto
- **FOOTER**: Pie de página
- **RESPONSIVE DESIGN**: Media queries

## 🔧 Scripts JavaScript

El archivo `scripts.js` está organizado por funcionalidad:

- **CONFIGURACIÓN GLOBAL**: Variables y setup
- **FUNCIONES UTILITARIAS**: Funciones helper
- **TARJETA DE PRODUCTO**: Creación de cards
- **CARRITO**: Manejo del carrito
- **CARGA DE PRODUCTOS**: Fetch y renderización
- **INICIALIZACIÓN**: Setup de la app

## 🌐 Información de Contacto

- **WhatsApp**: +54 9 3425 236089
- **Email**: info@g-hard.com
- **Ubicación**: Santa Fe Capital, Argentina
- **Envíos**: A todo el país 🇦🇷

## 📱 Responsividad

La página es totalmente responsiva con breakpoints en:
- **900px**: Tabletas y pantallas medianas
- **600px**: Teléfonos
- **380px**: Teléfonos muy pequeños

## 🔐 Compatibilidad

- ✅ Chrome (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Mobile browsers

## 📄 Licencia

© 2025 G-HARD — Todos los derechos reservados.

---

**Última actualización**: Noviembre 2025

Para dudas o sugerencias, contacta a través de WhatsApp o email.