<script setup>
import { computed, ref, watch } from 'vue'

const STORAGE_KEYS = {
  cart: 'vue-shop-cart',
  products: 'vue-shop-products',
  favorites: 'vue-shop-favorites',
}

const seedProducts = [
  { id: 1, title: 'Беспроводные наушники', category: 'Электроника', price: 3490, emoji: '◉', description: 'Чистый звук и комфорт на каждый день.', stock: 6 },
  { id: 2, title: 'Механическая клавиатура', category: 'Электроника', price: 5290, emoji: '⌨', description: 'Точная отдача и приятный ход клавиш.', stock: 4 },
  { id: 3, title: 'Настольная лампа', category: 'Для дома', price: 2190, emoji: '◒', description: 'Мягкий свет для работы и отдыха.', stock: 8 },
  { id: 4, title: 'Рюкзак городской', category: 'Аксессуары', price: 2790, emoji: '▱', description: 'Лаконичный силуэт и продуманное хранение.', stock: 5 },
  { id: 5, title: 'Термокружка', category: 'Для дома', price: 990, emoji: '◍', description: 'Напиток остаётся горячим дольше.', stock: 12 },
  { id: 6, title: 'Умные часы', category: 'Электроника', price: 6990, emoji: '◷', description: 'Полезные показатели всегда под рукой.', stock: 3 },
]

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const products = ref(readStorage(STORAGE_KEYS.products, seedProducts))
const cart = ref(readStorage(STORAGE_KEYS.cart, []))
const favorites = ref(readStorage(STORAGE_KEYS.favorites, []))
const searchQuery = ref('')
const selectedCategory = ref('Все')
const sortMode = ref('popular')
const favoritesOnly = ref(false)
const promoInput = ref('')
const appliedPromo = ref('')
const promoMessage = ref('')
const productForm = ref({ title: '', category: 'Электроника', price: '' })
const productFormMessage = ref('')
const showProductForm = ref(false)

const categories = computed(() => ['Все', ...new Set(products.value.map((product) => product.category))])

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ru-RU')
  let result = products.value.filter((product) => {
    const matchesName = product.title.toLocaleLowerCase('ru-RU').includes(query)
    const matchesCategory = selectedCategory.value === 'Все' || product.category === selectedCategory.value
    const matchesFavorite = !favoritesOnly.value || favorites.value.includes(product.id)
    return matchesName && matchesCategory && matchesFavorite
  })

  result = [...result]
  if (sortMode.value === 'cheap') result.sort((a, b) => a.price - b.price)
  if (sortMode.value === 'expensive') result.sort((a, b) => b.price - a.price)
  if (sortMode.value === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  return result
})

const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
const cartTotal = computed(() => cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
const discountAmount = computed(() => appliedPromo.value === 'VUE10' ? Math.round(cartTotal.value * 0.1) : 0)
const finalTotal = computed(() => Math.max(0, cartTotal.value - discountAmount.value))
const formatPrice = (value) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value)

function cartQuantity(productId) {
  return cart.value.find((item) => item.id === productId)?.quantity ?? 0
}

function addToCart(product) {
  const existing = cart.value.find((item) => item.id === product.id)
  if (existing) {
    increaseQuantity(existing)
    return
  }
  if (product.stock < 1) return
  cart.value.push({ ...product, quantity: 1 })
}

function increaseQuantity(item) {
  const product = products.value.find((entry) => entry.id === item.id)
  const maxStock = product?.stock ?? item.stock ?? 0
  if (item.quantity < maxStock) item.quantity += 1
}

function decreaseQuantity(item) {
  if (item.quantity > 1) item.quantity -= 1
  else removeFromCart(item.id)
}

function removeFromCart(id) {
  cart.value = cart.value.filter((item) => item.id !== id)
}

function clearCart() {
  cart.value = []
  appliedPromo.value = ''
  promoInput.value = ''
  promoMessage.value = ''
}

function toggleFavorite(productId) {
  favorites.value = favorites.value.includes(productId)
    ? favorites.value.filter((id) => id !== productId)
    : [...favorites.value, productId]
}

function addProduct() {
  const title = productForm.value.title.trim()
  const category = productForm.value.category.trim()
  const price = Number(productForm.value.price)
  if (!title) {
    productFormMessage.value = 'Введите название товара.'
    return
  }
  if (!Number.isFinite(price) || price <= 0) {
    productFormMessage.value = 'Цена должна быть больше нуля.'
    return
  }
  const id = Math.max(0, ...products.value.map((item) => Number(item.id) || 0)) + 1
  products.value.push({
    id,
    title,
    category,
    price: Math.round(price),
    emoji: '✳',
    description: 'Новый товар, добавленный в каталог.',
    stock: 10,
  })
  productForm.value = { title: '', category: categories.value.includes(category) ? category : 'Электроника', price: '' }
  productFormMessage.value = `«${title}» добавлен в каталог.`
  showProductForm.value = false
}

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase()
  if (code === 'VUE10') {
    appliedPromo.value = code
    promoMessage.value = 'Промокод применён: скидка 10%.'
  } else {
    appliedPromo.value = ''
    promoMessage.value = 'Промокод не найден. Попробуйте VUE10.'
  }
}

function checkout() {
  if (!cart.value.length) return
  window.alert(`Заказ оформлен! К оплате: ${formatPrice(finalTotal.value)}`)
}

watch(cart, (value) => localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(value)), { deep: true })
watch(products, (value) => localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(value)), { deep: true })
watch(favorites, (value) => localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(value)), { deep: true })
</script>

<template>
  <div class="store-shell">
    <header class="site-header">
      <a class="brand" href="#top" aria-label="Vue Store — на главную">
        <span class="brand-symbol">V.</span>
        <span class="brand-name">VUE<span>STORE / 013</span></span>
      </a>
      <nav class="header-nav" aria-label="Основная навигация">
        <a href="#catalog">Каталог</a>
        <a href="#cart">Корзина</a>
      </nav>
      <a class="cart-link" href="#cart"><span class="cart-link-icon">▣</span> Корзина <b>{{ cartCount }}</b></a>
    </header>

    <main id="top">
      <section class="hero-band">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> A LITTLE MORE THOUGHTFUL</p>
          <h1>Выбирайте<br><em>с умом.</em></h1>
          <p>Техника и предметы для повседневных ритуалов. Соберите свою подборку — корзина сохранится даже после перезагрузки страницы.</p>
          <a class="hero-link" href="#catalog">Перейти в каталог <span>↘</span></a>
        </div>
        <div class="hero-art" aria-label="Подборка товаров магазина">
          <div class="art-card art-card-main"><span class="art-index">OBJECT / 01</span><span class="art-glyph">◉</span><span class="art-label">DESIGNED<br>FOR EVERY DAY</span></div>
          <div class="art-card art-card-small"><span class="art-glyph">◷</span><span class="art-index">OBJECT / 06</span></div>
          <div class="art-note">CURATED OBJECTS<br>2026 — 2027</div>
        </div>
      </section>

      <div class="content-grid">
        <section id="catalog" class="catalog-section">
          <div class="section-topline"><p class="eyebrow">01 / THE COLLECTION</p><span class="item-total">{{ products.length }} предметов</span></div>
          <div class="section-heading">
            <div><h2>Каталог товаров</h2><p>Найдите то, что подходит именно вам.</p></div>
            <button class="outline-button" type="button" @click="showProductForm = !showProductForm">{{ showProductForm ? 'Закрыть форму' : '+ Добавить товар' }}</button>
          </div>

          <form v-if="showProductForm" class="add-product-form" @submit.prevent="addProduct">
            <div class="form-title"><b>Новый предмет</b><span>Добавьте позицию в каталог</span></div>
            <label>Название<input v-model="productForm.title" type="text" placeholder="Например, Портативная колонка" maxlength="70"></label>
            <div class="form-row">
              <label>Категория<select v-model="productForm.category"><option>Электроника</option><option>Для дома</option><option>Аксессуары</option></select></label>
              <label>Цена, ₽<input v-model="productForm.price" type="number" min="1" step="1" placeholder="2500"></label>
            </div>
            <p v-if="productFormMessage" class="form-message" role="status">{{ productFormMessage }}</p>
            <button class="solid-button" type="submit">Добавить в каталог <span>↗</span></button>
          </form>

          <div class="filters-panel">
            <label class="search-box"><span>⌕</span><input v-model="searchQuery" type="search" placeholder="Поиск по названию..."></label>
            <label class="select-wrap"><span>Категория</span><select v-model="selectedCategory"><option v-for="category in categories" :key="category" :value="category">{{ category }}</option></select></label>
            <label class="select-wrap sort-select"><span>Сортировка</span><select v-model="sortMode"><option value="popular">По умолчанию</option><option value="cheap">Сначала дешевле</option><option value="expensive">Сначала дороже</option><option value="name">По названию</option></select></label>
          </div>
          <div class="favorite-toggle-row">
            <button class="text-toggle" :class="{ active: favoritesOnly }" type="button" @click="favoritesOnly = !favoritesOnly"><span>☆</span> {{ favoritesOnly ? 'Показаны избранные' : 'Показать избранное' }}</button>
            <span class="result-hint">Найдено: {{ filteredProducts.length }}</span>
          </div>

          <div v-if="filteredProducts.length" class="products-grid">
            <article v-for="(product, index) in filteredProducts" :key="product.id" class="product-card">
              <div class="product-visual" :class="`visual-${(index % 4) + 1}`">
                <span class="product-number">{{ String(product.id).padStart(2, '0') }}</span>
                <span class="product-emoji">{{ product.emoji }}</span>
                <button class="favorite-button" :class="{ selected: favorites.includes(product.id) }" type="button" :aria-label="favorites.includes(product.id) ? 'Убрать из избранного' : 'Добавить в избранное'" @click="toggleFavorite(product.id)">{{ favorites.includes(product.id) ? '★' : '☆' }}</button>
              </div>
              <div class="product-info">
                <div class="product-meta"><span>{{ product.category }}</span><span>{{ product.stock }} шт.</span></div>
                <h3>{{ product.title }}</h3>
                <p>{{ product.description }}</p>
                <div class="product-bottom"><strong>{{ formatPrice(product.price) }}</strong><button class="add-button" type="button" :disabled="product.stock <= cartQuantity(product.id)" @click="addToCart(product)">{{ product.stock <= cartQuantity(product.id) ? 'Нет в наличии' : 'В корзину +' }}</button></div>
              </div>
            </article>
          </div>
          <div v-else class="empty-products"><span>⌕</span><b>Ничего не найдено</b><p>Измените поисковый запрос или параметры фильтра.</p><button class="text-toggle" type="button" @click="searchQuery = ''; selectedCategory = 'Все'; favoritesOnly = false">Сбросить фильтры</button></div>
        </section>

        <aside id="cart" class="cart-panel">
          <div class="cart-panel-head"><div><p class="eyebrow">02 / YOUR SELECTION</p><h2>Ваша корзина</h2></div><span class="cart-count">{{ cartCount }}</span></div>
          <p v-if="!cart.length" class="cart-empty"><span>▢</span>Корзина пока пуста.<br>Добавьте в неё что-нибудь из каталога.</p>
          <div v-else class="cart-items">
            <article v-for="item in cart" :key="item.id" class="cart-item">
              <div class="cart-item-top"><div><b>{{ item.title }}</b><span>{{ formatPrice(item.price) }} / шт.</span></div><button class="remove-button" type="button" title="Удалить товар" @click="removeFromCart(item.id)">×</button></div>
              <div class="cart-item-bottom"><div class="quantity-control"><button type="button" :aria-label="'Уменьшить количество ' + item.title" @click="decreaseQuantity(item)">−</button><span>{{ item.quantity }}</span><button type="button" :disabled="item.quantity >= (products.find(product => product.id === item.id)?.stock ?? item.stock)" :aria-label="'Увеличить количество ' + item.title" @click="increaseQuantity(item)">+</button></div><strong>{{ formatPrice(item.price * item.quantity) }}</strong></div>
            </article>
            <button class="clear-cart" type="button" @click="clearCart">Очистить корзину</button>
          </div>

          <div class="promo-box">
            <label for="promo-code">Промокод</label>
            <div class="promo-input-row"><input id="promo-code" v-model="promoInput" type="text" placeholder="Введите код"><button type="button" @click="applyPromo">Применить</button></div>
            <p v-if="promoMessage" class="promo-message" :class="{ success: appliedPromo }" role="status">{{ promoMessage }}</p>
            <p v-else class="promo-hint">Попробуйте код VUE10</p>
          </div>
          <div class="cart-summary">
            <div><span>Товары</span><b>{{ formatPrice(cartTotal) }}</b></div>
            <div v-if="discountAmount" class="discount-line"><span>Скидка VUE10</span><b>−{{ formatPrice(discountAmount) }}</b></div>
            <div class="summary-total"><span>Итого</span><strong>{{ formatPrice(finalTotal) }}</strong></div>
          </div>
          <button class="checkout-button" type="button" :disabled="!cart.length" @click="checkout">Оформить заказ <span>↗</span></button>
          <p class="cart-footnote">Учебный магазин · Оплата не производится</p>
        </aside>
      </div>
    </main>
    <footer class="site-footer"><span>VUE STORE / PRACTICE 13</span><span>Built with Vue 3 · ref · computed · watch</span></footer>
  </div>
</template>
