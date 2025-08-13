// بيانات المنتجات (يمكنك تعديلها أو جلبها من قاعدة بيانات لاحقاً)
const products = [
    {
        id: 1,
        name: "Stronger With You",
        price: 300,
        image: "THE PERFUM/stronger with you.jpg",
        discount: 10 // نسبة الخصم
    },
    {
        id: 2,
        name: "Roperto Cavalli",
        price: 150,
        image: "THE PERFUM/صورة واتساب بتاريخ 2025-08-10 في 14.12.30_bcc85a5b.jpg",
        discount: 20
    },
    {
        id: 3,
        name: "عطر الورود الشرقية",
        price: 180,
        image: "perfume3.jpg",
        discount: 15
  
    },
    
];

const productsList = document.getElementById('products-list');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');

let cart = [];

function renderProducts() {
    productsList.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        img.className = 'product-img';

        const title = document.createElement('h3');
        title.className = 'product-title';
        title.textContent = product.name;

        const price = document.createElement('p');
        price.className = 'product-price';
        let finalPrice = product.price;
        if (product.discount > 0) {
            finalPrice = Math.round(product.price * (1 - product.discount / 100));
            price.innerHTML = `<span style="text-decoration:line-through;color:#e57373;font-size:0.95rem;">${product.price}ج</span> <b>${finalPrice}ج</b>`;
        } else {
            price.textContent = `${product.price} جنيه`;
        }

        if (product.discount > 0) {
            const discount = document.createElement('div');
            discount.className = 'discount-label';
            discount.textContent = `خصم ${product.discount}%`;
            card.appendChild(discount);
        }

        const btn = document.createElement('button');
        btn.className = 'add-to-cart-btn';
        btn.textContent = 'أضف للسلة';
        btn.onclick = () => addToCart(product);

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(btn);

        productsList.appendChild(card);
    });
}

function addToCart(product) {
    const found = cart.find(item => item.id === product.id);
    if (found) {
        found.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartCount();
}

function updateCartCount() {
    cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

cartBtn.onclick = function() {
    renderCart();
    cartModal.classList.add('active');
};

closeCartBtn.onclick = function() {
    cartModal.classList.remove('active');
};

function renderCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>سلة التسوق فارغة.</p>';
    } else {
        cart.forEach(item => {
            let itemPrice = item.price;
            if (item.discount > 0) {
                itemPrice = Math.round(item.price * (1 - item.discount / 100));
            }
            total += itemPrice * item.qty;

            const div = document.createElement('div');
            div.style.marginBottom = '12px';
            div.innerHTML = `
                <b>${item.name}</b> × ${item.qty}
                <span style="color:#a06c53;">${itemPrice * item.qty}ج</span>
                <button style="margin-right:8px;" onclick="removeFromCart(${item.id})">حذف</button>
            `;
            cartItemsDiv.appendChild(div);
        });
    }
    cartTotalSpan.textContent = total;
}

// حذف منتج من السلة
window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderCart();
};

renderProducts();
updateCartCount();
document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro");

    // بعد 3 ثواني من تحميل الصفحة نضيف كلاس الإخفاء
    setTimeout(() => {
        intro.style.display = "none";
        document.body.style.overflow = "auto"; // رجع التمرير الطبيعي
    }, 4000); // شوية وقت زيادة عشان الأنيميشن يكمل
});
document.addEventListener('DOMContentLoaded', function () {
  const cartCountEl = document.getElementById('cart-count');
  const addButtons = document.querySelectorAll('.add-to-cart-btn');

  // تحميل عدد السلة من localStorage
  let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
  updateCartCount();

  function updateCartCount() {
    if (cartCountEl) cartCountEl.textContent = cartItems.length;
  }

  addButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const product = btn.closest('.product');
      const title = product.querySelector('.product-title').textContent.trim();
      const price = product.querySelector('.product-price').textContent.trim();

      // إضافة المنتج للمصفوفة
      cartItems.push({ title, price });
      localStorage.setItem('cartItems', JSON.stringify(cartItems));

      updateCartCount();

      // الانتقال لصفحة السلة
      window.location.href = 'cart.html';
    });
  });
});
document.querySelector('.cart-btn').addEventListener('click', function() {
  document.querySelector('.cart').classList.toggle('active');
});
// تحميل الأصوات
const clickSound = new Audio('sounds/click.mp3');
const successSound = new Audio('sounds/success.mp3');

// تشغيل صوت عند الضغط على المنتج
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
        clickSound.currentTime = 0; // علشان يشتغل كل مرة
        clickSound.play();
        // هنا كود إضافة المنتج للسلة
    });
});

// تشغيل صوت عند إتمام الشراء
document.querySelector('#checkout-btn').addEventListener('click', () => {
    successSound.currentTime = 0;
    successSound.play();
    // هنا كود إتمام الشراء
});
 // إضافة الأحداث للزر "إضافة للسلة"
        const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-name');
                const productPrice = parseFloat(this.getAttribute('data-price'));
                addToCart(productName, productPrice);
            });
        });

        // دالة لإضافة المنتج إلى السلة
        function addToCart(name, price) {
            const cartItems = document.getElementById('cart-items');
            const cartCount = document.getElementById('cart-count');
            const cartTotal = document.getElementById('cart-total');

            // إنشاء عنصر جديد في السلة
            const item = document.createElement('div');
            item.classList.add('cart-item');
            item.textContent = `${name} - ${price} جنيه`;
            cartItems.appendChild(item);

            // تحديث عدد العناصر في السلة
            cartCount.textContent = parseInt(cartCount.textContent) + 1;

            // تحديث الإجمالي
            const currentTotal = parseFloat(cartTotal.textContent);
            cartTotal.textContent = (currentTotal + price).toFixed(2);
        }

        // إغلاق سلة التسوق
        document.getElementById('close-cart-btn').addEventListener('click', function() {
            document.getElementById('cart-modal').style.display = 'none';
        });

        // فتح سلة التسوق عند الضغط على زر السلة
        document.getElementById('cart-btn').addEventListener('click', function() {
            document.getElementById('cart-modal').style.display = 'block';
        });
     
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
        const product = button.closest('.product-card');
        const title = product.querySelector('.product-title').textContent.trim();
        const price = product.querySelector('.product-price').textContent.trim();

        // إضافة المنتج إلى السلة
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push({ title, price });
        localStorage.setItem('cart', JSON.stringify(cart));

        // عرض السلة
        document.getElementById('cart-modal').style.display = 'block';

        // عرض المنتجات في السلة
        const cartItems = document.getElementById('cart-items');
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const div = document.createElement('div');
            div.innerHTML = `
                <b>${item.title}</b> × 1
                <span style="color:#a06c53;">${item.price} جنيه</span>
            `;
            cartItems.appendChild(div);
        });

        // تحديث الإجمالي في السلة
        const cartTotal = document.getElementById('cart-total');
        const total = cart.reduce((sum, item) => sum + parseInt(item.price), 0);
        cartTotal.textContent = total;
    });
});

// إغلاق السلة عند الضغط على الزر "إغلاق"
document.getElementById('close-cart-btn').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'none';
});
   