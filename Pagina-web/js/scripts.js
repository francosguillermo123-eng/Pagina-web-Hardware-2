// ============================================
// CONFIGURACIÓN GLOBAL / GLOBAL CONFIG
// ============================================

document.addEventListener('DOMContentLoaded', initializeApp);

// Variables globales / Global variables
let cartQty = 0;
const productGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCountBadge = document.getElementById('cart-count');

// ============================================
// FUNCIONES UTILITARIAS / UTILITY FUNCTIONS
// ============================================

/**
 * Formatea un número a formato de moneda ARS
 * @param {number} value - Valor a formatear
 * @returns {string} - Valor formateado como moneda
 */
function formatToARS(value) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Actualiza el badge del carrito
 * @param {number} quantity - Nueva cantidad
 */
function updateCartBadge(quantity) {
  cartCountBadge.textContent = quantity;
  cartCountBadge.hidden = quantity === 0;
}

/**
 * Muestra una notificación al usuario
 * @param {string} message - Mensaje a mostrar
 */
function showNotification(message) {
  alert(message);
}

// ============================================
// TARJETA DE PRODUCTO / PRODUCT CARD
// ============================================

/**
 * Crea un elemento de tarjeta de producto
 * @param {Object} product - Objeto del producto
 * @returns {HTMLElement} - Elemento de la tarjeta
 */
function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'card';
  card.setAttribute('role', 'article');
  card.setAttribute('data-product-id', product.id);

  card.innerHTML = `
    <img class="card__img" src="${product.image}" alt="${product.name}" loading="lazy">
    <div class="card__title">${product.name}</div>
    <div class="card__specs">${product.specs}</div>
    <div class="card__price">${formatToARS(product.price)}</div>
    <div class="card__actions">
      <button class="btn-card" aria-label="Agregar ${product.name} al carrito">
        <img src="assets/images/icons/icon-cart.svg" alt="">
        Comprar
      </button>
    </div>
  `;

  // Event listener para el botón de compra
  const buyBtn = card.querySelector('.btn-card');
  buyBtn.addEventListener('click', () => handleAddToCart(card, buyBtn, product));

  return card;
}

/**
 * Maneja la acción de agregar al carrito
 * @param {HTMLElement} card - Elemento de la tarjeta
 * @param {HTMLElement} button - Elemento del botón
 * @param {Object} product - Objeto del producto
 */
function handleAddToCart(card, button, product) {
  cartQty++;
  updateCartBadge(cartQty);

  // Deshabilitar botón temporalmente
  button.disabled = true;
  const originalHTML = button.innerHTML;
  button.innerHTML = '<img src="assets/images/icons/icon-cart.svg" alt=""> Agregado!';

  // Reestablecer botón después de 900ms
  setTimeout(() => {
    button.disabled = false;
    button.innerHTML = originalHTML;
  }, 900);
}

// ============================================
// CARRITO / CART MANAGEMENT
// ============================================

/**
 * Inicializa el evento del carrito
 */
function initializeCartButton() {
  cartBtn.addEventListener('click', () => {
    if (cartQty === 0) {
      showNotification('Tu carrito está vacío. ¡Agrega algunos productos!');
    } else {
      showNotification(
        `Productos en carrito: ${cartQty}\n\nCheckout disponible pronto. Contáctanos por WhatsApp para completar tu compra.`
      );
    }
  });
}

// ============================================
// CARGA DE PRODUCTOS / PRODUCTS LOADING
// ============================================

/**
 * Carga los productos desde el archivo JSON
 */
async function loadProducts() {
  try {
    const response = await fetch('data/products.json');
    if (!response.ok) throw new Error('Error al cargar productos');

    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error('Error cargando productos:', error);
    productGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--neutral-3);">Error al cargar productos. Intenta más tarde.</p>';
  }
}

/**
 * Renderiza los productos en la grilla
 * @param {Array} products - Array de productos
 */
function renderProducts(products) {
  productGrid.innerHTML = '';
  products.forEach((product) => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });
}

// ============================================
// INICIALIZACIÓN / INITIALIZATION
// ============================================

/**
 * Inicializa la aplicación
 */
function initializeApp() {
  // Cargar productos
  loadProducts();

  // Inicializar carrito
  initializeCartButton();

  // Inicializar badge del carrito (oculto por defecto)
  updateCartBadge(0);
}