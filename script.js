const products = [
  {
    id: 1,
    name: "თეთრი მაისური",
    price: 35,
    img: "https://img.joomcdn.net/c8984a723db4024890dbd1a5626ff45edba6e757_1024_1024.jpeg",
    category: "კაცები",
    badge: "new",
  },
  {
    id: 2,
    name: "შავი ქურთუკი",
    price: 120,
    img: "https://img-lcwaikiki.mncdn.com/mnresize/1020/1360/pim/productimages/20241/7111018/v1/l_20241-s4hc28z4-cvl_a.jpg",
    category: "კაცები",
  },
  {
    id: 3,
    name: "წითელი კაბა",
    price: 80,
    img: "https://www.femigeorgiaroyal.ge/img/product/inbound2836574071161783343_1694559796.png",
    category: "ქალები",
    badge: "sale",
  },
  {
    id: 4,
    name: "ჯინსის შარვალი",
    price: 60,
    img: "https://shopshop.ge/assets/images/products/2000/B066119_MDWASH_1.jpg",
    category: "კაცები",
  },
  {
    id: 5,
    name: "მაღალყელიანი ბოტასი",
    price: 140,
    img: "https://images.stockmann.com/products/f6ef5a988ffebdbcc1dd776be59eefb15f700e50/550x734/123622493_2.jpg",
    category: "ქალები",
  },
  {
    id: 6,
    name: "მოდური ჟილეტი",
    price: 70,
    img: "https://shopshop.ge/assets/images/products/750/21FW050101_1.jpg",
    category: "კაცები",
    badge: "new",
  },
  {
    id: 7,
    name: "თბილი ქუდი",
    price: 25,
    img: "https://sportmaster.ge/wp-content/smush-webp/2024/12/patagoniaz1.jpg.webp",
    category: "ბავშვები",
  },
  {
    id: 8,
    name: "გრძელი კაბა",
    price: 95,
    img: "https://shopshop.ge/assets/images/products/750/matters_8044_black_8.jpg",
    category: "ქალები",
    badge: "sale",
  },
  {
    id: 9,
    name: "ბაფთა პერანგი",
    price: 50,
    img: "https://img.joomcdn.net/3b8a3063862a49ac525c344dd5d972d618544878_original.jpeg",
    category: "კაცები",
  },
  {
    id: 10,
    name: "კაპიშონიანი ჰუდი",
    price: 65,
    img: "https://qartulia.com/cdn/shop/files/IMG_7654.jpg?v=1713384655",
    category: "ბავშვები",
  },
  {
    id: 11,
    name: "სპორტული ტოპი",
    price: 40,
    img: "https://shopshop.ge/assets/images/products/750/199809010010_1.jpg",
    category: "ქალები",
  },
  {
    id: 12,
    name: "კანის ქურთუკი",
    price: 160,
    img: "https://img.joomcdn.net/65a7aa9eb5ae06d23716636088bf6bddacc07ecd_original.jpeg",
    category: "ქალები",
    badge: "new",
  },
  {
    id: 13,
    name: "ზამშის ქურთუკი",
    price: 130,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFGtSi-Eauv3eksgRLDZRy1W6FOZ8kzQMoFQ&s",
    category: "ქალები",
  },
  {
    id: 14,
    name: "მოკლე შორტები",
    price: 30,
    img: "https://shopshop.ge/assets/images/products/750/M584164_KHAKI_1.jpg",
    category: "ბავშვები",
  },
  {
    id: 15,
    name: "მაღალქუსლიანი ფეხსაცმელი",
    price: 150,
    img: "https://upload.joomcdn.net/f00c16eee4fbd63637439d824121498a0028cab4_original.jpeg",
    category: "ქალები",
  },
  {
    id: 16,
    name: "სპორტული შარვალი",
    price: 55,
    img: "https://sonic.ge/dyn/5SM3UL_kxtOM3c2WeZjOwDP8RQVm9t7cF4dJtQknCuU/rs:fit:720:0/plain/images/products/original/b6856fc7-4574-471a-91b4-67a9e65ff008.jpg",
    category: "კაცები",
  },
  {
    id: 17,
    name: "შარფი",
    price: 20,
    img: "https://shopshop.ge/assets/images/products/750/1314932_red_1.jpg",
    category: "ბავშვები",
  },
  {
    id: 18,
    name: "ჯინსის ჟაკეტი",
    price: 110,
    img: "https://shopshop.ge/assets/images/products/2000/1268340_blue_2.jpg",
    category: "კაცები",
    badge: "sale",
  },
  {
    id: 19,
    name: "ყავისფერი ქურთუკი",
    price: 125,
    img: "https://come4buy.com/cdn/shop/files/come4buy1_58e46264-c5cf-433b-a8fc-d7c1099ac4c5_1080x.jpg?v=1698655972",
    category: "კაცები",
  },
  {
    id: 20,
    name: "შავი კაბა",
    price: 85,
    img: "https://shopshop.ge/assets/images/products/750/kemkhadze_10047_1.jpg",
    category: "ქალები",
    badge: "new",
  },
];

const productGrid = document.getElementById("product-grid");
const cartPanel = document.getElementById("cart-panel");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
let cart = [];

function renderProducts(list = products) {
  productGrid.innerHTML = "";
  list.forEach((prod) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `${
      prod.badge
        ? `<div class="${prod.badge}-badge">${prod.badge.toUpperCase()}</div>`
        : ""
    }
    <img src="${prod.img}" alt="${prod.name}">
    <h3>${prod.name}</h3>
    <p>${prod.price} ₾</p>
    <button class="add-btn" onclick="addToCart(${
      prod.id
    })">დამატება კალათაში</button>`;
    productGrid.appendChild(div);
    setTimeout(() => {
      div.classList.add("show");
    }, 100);
  });
}

function toggleCart() {
  cartPanel.classList.toggle("open");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `<img src="${item.img}">
      <div><strong>${item.name}</strong><br>${item.price} ₾ x ${item.qty}</div>
      <button onclick="removeItem(${item.id})">❌</button>`;
    cartItemsContainer.appendChild(cartItem);
  });
  cartTotalEl.textContent = `${total} ₾`;
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("კალათა ცარიელია!");
    return;
  }
  alert("გადახდა წარმატებით შესრულდა 🛍️");
  cart = [];
  updateCart();
  toggleCart();
}

function filterCategory(cat) {
  renderProducts(
    cat === "all" ? products : products.filter((p) => p.category === cat)
  );
}

function toggleMode() {
  document.body.classList.toggle("dark-mode");
}

renderProducts();
