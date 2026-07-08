// ===== ЗАГРУЗОЧНЫЙ ЭКРАН =====
window.addEventListener('load', () => {
setTimeout(() => {
document.getElementById('loadingScreen').classList.add('hidden');
}, 2000);
});

// ===== МОБИЛЬНОЕ МЕНЮ (БУРГЕР) =====
// При открытии меню включаем и саму панель, и затемнение фона —
// используем тот же класс .modal-overlay, что и у корзины,
// чтобы поведение было полностью одинаковым (плавное появление
// / исчезание, клик мимо панели закрывает меню).
function openMobileNav() {
document.getElementById('mobileNav').classList.add('active');
document.getElementById('mobileNavOverlay').classList.add('active');
document.body.classList.add('modal-open');
}

function closeMobileNav() {
document.getElementById('mobileNav').classList.remove('active');
document.getElementById('mobileNavOverlay').classList.remove('active');
document.body.classList.remove('modal-open');
}

// ===== ФИЛЬТРЫ КАТАЛОГА =====
document.querySelectorAll('.filter-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
const f = btn.dataset.filter;
document.querySelectorAll('.product-card').forEach(card => {
card.style.display = (f === 'all' || card.dataset.category === f) ? 'flex' : 'none';
});
});
});

// ===== КОРЗИНА У ТОВАРА =====
function toggleProductCart(btn) {
const counter = btn.nextElementSibling;
btn.classList.add('hidden');
counter.classList.add('visible');
const card = btn.closest('.product-card');
const productId = card.dataset.productId;
const productName = card.dataset.productName;
const productPrice = parseInt(card.dataset.productPrice);
const productImage = card.dataset.productImage;
addToCart(productId, productName, productPrice, productImage);
}

function changeCount(counterBtn, delta, event) {
event.stopPropagation();
const counter = counterBtn.closest('.product-counter');
const cartBtn = counter.previousElementSibling;
const valueEl = counter.querySelector('.counter-value');
let value = parseInt(valueEl.textContent);
value += delta;
if (value < 1) {
cartBtn.classList.remove('hidden');
counter.classList.remove('visible');
valueEl.textContent = '1';
} else {
valueEl.textContent = value;
}
}

// ===== КОРЗИНА =====
let cart = [];

function addToCart(id, name, price, image) {
const existingItem = cart.find(item => item.id === id);
if (existingItem) {
existingItem.quantity++;
} else {
cart.push({ id, name, price, image, quantity: 1 });
}
updateCartDisplay();
}

function removeFromCart(id) {
cart = cart.filter(item => item.id !== id);
updateCartDisplay();
}

function updateQuantity(id, delta) {
const item = cart.find(item => item.id === id);
if (item) {
item.quantity += delta;
if (item.quantity <= 0) {
removeFromCart(id);
} else {
updateCartDisplay();
}
}
}

function updateCartDisplay() {
const cartCount = document.getElementById('cartCount');
const cartEmpty = document.getElementById('cartEmpty');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
cartCount.textContent = totalItems;
if (totalItems > 0) {
cartCount.classList.add('show');
cartEmpty.style.display = 'none';
cartTotal.style.display = 'block';
cartItems.innerHTML = cart.map(item => `
<div class="cart-item">
<div class="cart-item-image">
<img src="${item.image}" alt="${item.name}" />
</div>
<div class="cart-item-info">
<div class="cart-item-name">${item.name}</div>
<div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
<div class="cart-item-quantity">
<button class="cart-item-qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
<span>${item.quantity}</span>
<button class="cart-item-qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
</div>
</div>
</div>
`).join('');
const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
cartTotalPrice.textContent = totalPrice.toLocaleString() + ' ₽';
} else {
cartCount.classList.remove('show');
cartEmpty.style.display = 'block';
cartTotal.style.display = 'none';
cartItems.innerHTML = '';
}
}

// ===== ГАЛЕРЕЯ ТОВАРА (только для desktop) =====
const productGalleryImages = {
0: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 43.1.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 43.2.png'
],
1: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle2.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 43_1.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 43_2.png'
],
2: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle3.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 44.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 45.png'
],
3: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle4.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 1.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 2.png'
],
4: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle5.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 4.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 5.png'
],
5: [
'c:\\Users\\User\\Desktop\\veb_project\\Rectangle6.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 7.png',
'c:\\Users\\User\\Desktop\\veb_project\\image 8.png'
]
};

let currentProductImageIndex = 0;
let currentProductIndex = 0;

function isMobile() {
return window.innerWidth <= 480;
}

function handleProductImageClick(wrapper, index) {
if (isMobile()) return;
openProductGallery(index);
}

function openProductGallery(index) {
currentProductIndex = index;
currentProductImageIndex = 0;
updateProductGalleryImage();
document.getElementById('productGalleryModal').classList.add('active');
document.getElementById('productGalleryOverlay').classList.add('active');
document.body.classList.add('modal-open');
}

function closeProductGallery() {
document.getElementById('productGalleryModal').classList.remove('active');
document.getElementById('productGalleryOverlay').classList.remove('active');
document.body.classList.remove('modal-open');
}

function updateProductGalleryImage() {
const images = productGalleryImages[currentProductIndex] || productGalleryImages[0];
document.getElementById('productGalleryImage').src = images[currentProductImageIndex];
document.getElementById('productGalleryCounter').textContent = `${currentProductImageIndex + 1} / ${images.length}`;
}

function nextProductImage() {
const images = productGalleryImages[currentProductIndex] || productGalleryImages[0];
currentProductImageIndex = (currentProductImageIndex + 1) % images.length;
updateProductGalleryImage();
}

function prevProductImage() {
const images = productGalleryImages[currentProductIndex] || productGalleryImages[0];
currentProductImageIndex = (currentProductImageIndex - 1 + images.length) % images.length;
updateProductGalleryImage();
}

// ===== МОБИЛЬНАЯ КАРУСЕЛЬ ТОВАРОВ =====
const carouselState = new Map();

function getCarouselState(wrapper) {
if (!carouselState.has(wrapper)) {
const track = wrapper.querySelector('.product-image-track');
const total = track ? track.children.length : 1;
carouselState.set(wrapper, { index: 0, total });
}
return carouselState.get(wrapper);
}

function updateCarousel(wrapper) {
const state = getCarouselState(wrapper);
const track = wrapper.querySelector('.product-image-track');
const dots = wrapper.querySelectorAll('.carousel-dot');
if (track) {
track.style.transform = `translateX(-${state.index * 100}%)`;
}
dots.forEach((dot, i) => {
dot.classList.toggle('active', i === state.index);
});
}

function carouselNext(btn, event) {
event.stopPropagation();
const wrapper = btn.closest('.product-image-wrapper');
const state = getCarouselState(wrapper);
state.index = (state.index + 1) % state.total;
updateCarousel(wrapper);
}

function carouselPrev(btn, event) {
event.stopPropagation();
const wrapper = btn.closest('.product-image-wrapper');
const state = getCarouselState(wrapper);
state.index = (state.index - 1 + state.total) % state.total;
updateCarousel(wrapper);
}

// Свайп для мобильной карусели
(function initSwipe() {
document.querySelectorAll('.product-image-wrapper').forEach(wrapper => {
let startX = 0;
let isDragging = false;
wrapper.addEventListener('touchstart', (e) => {
startX = e.touches[0].clientX;
isDragging = true;
}, { passive: true });
wrapper.addEventListener('touchend', (e) => {
if (!isDragging) return;
isDragging = false;
const delta = e.changedTouches[0].clientX - startX;
if (Math.abs(delta) < 30) return;
const state = getCarouselState(wrapper);
if (delta < 0) {
state.index = (state.index + 1) % state.total;
} else {
state.index = (state.index - 1 + state.total) % state.total;
}
updateCarousel(wrapper);
}, { passive: true });
});
})();

// ===== БОКОВАЯ КОРЗИНА =====
function toggleCartSidebar() {
document.getElementById('cartSidebar').classList.toggle('active');
document.getElementById('cartOverlay').classList.toggle('active');
document.body.classList.toggle('modal-open');
}

// ===== ФОРМА ОБРАТНОЙ СВЯЗИ =====
document.getElementById('contactForm').addEventListener('submit', e => {
e.preventDefault();
document.getElementById('successModal').classList.add('active');
document.getElementById('successOverlay').classList.add('active');
document.body.classList.add('modal-open');
e.target.reset();
});

function closeSuccessModal() {
document.getElementById('successModal').classList.remove('active');
document.getElementById('successOverlay').classList.remove('active');
document.body.classList.remove('modal-open');
}

function showError404() {
document.getElementById('errorModal').classList.add('active');
document.getElementById('errorOverlay').classList.add('active');
document.body.classList.add('modal-open');
}

function closeError404() {
document.getElementById('errorModal').classList.remove('active');
document.getElementById('errorOverlay').classList.remove('active');
document.body.classList.remove('modal-open');
}

// ===== ВАЛИДАЦИЯ ПОЛЕЙ ВВОДА =====
document.getElementById('firstName').addEventListener('input', function() {
this.value = this.value.replace(/[0-9]/g, '');
});

document.getElementById('lastName').addEventListener('input', function() {
this.value = this.value.replace(/[0-9]/g, '');
});

// ===== КАСТОМНЫЙ SELECT =====
function toggleSelect() {
document.getElementById('topicSelect').classList.toggle('open');
}

function selectOption(value) {
document.querySelector('.custom-select-trigger').textContent = value;
document.getElementById('selectedTopic').value = value;
document.getElementById('topicSelect').classList.remove('open');
}

document.addEventListener('click', (e) => {
if (!e.target.closest('.custom-select')) {
document.getElementById('topicSelect').classList.remove('open');
}
});

// ===== ПЛАВНЫЙ СКРОЛЛ ПО ЯКОРЯМ =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
a.addEventListener('click', e => {
const href = a.getAttribute('href');
if (href !== '#') {
e.preventDefault();
const t = document.querySelector(href);
if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});

// ===== АНИМАЦИИ ПРИ СКРОЛЛЕ (только для desktop) =====
if (window.innerWidth > 480) {
const io = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) {
setTimeout(() => {
e.target.style.opacity = '1';
e.target.style.transform = 'translateY(0)';
}, 300);
}
});
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.product-card, .advantage-card, .material-card, .gallery-item').forEach(el => {
el.style.opacity = '0';
el.style.transform = 'translateY(28px)';
el.style.transition = 'opacity 1s ease, transform 1s ease';
io.observe(el);
});
}