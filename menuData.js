let cartInfo=[];
const PRICE=10;
const menuContainer = document.getElementById("menu-item");
let cartContainer = document.getElementById("cart-item");

let currentUser = sessionStorage.getItem("user")

if(!currentUser){
    alert("Please login first")
    window.location.href= "login.html";
}

window.onload = function () {
    document.getElementById("user").innerText = currentUser;
    loadFakeData();
};

let savedCart = sessionStorage.getItem("cart");

if (savedCart) {
    cartInfo = JSON.parse(savedCart);
}


function searchItemData () {
    
    let mid = document.getElementById("mid").value

    if(!mid) {
        alert("Please enter menu ID");
        return;
    }

    hideAll();
    menuContainer.classList.remove("hidden");
    menuContainer.innerHTML = "";

    fetch(`https://dummyjson.com/recipes/${mid}`)
        .then(res => {
            if(!res.ok) throw new Error("Not Found");
            return res.json();
        })
        .then(menu => {

            let div = document.createElement("div");
            div.className = "bg-white p-4 rounded shadow w-64 text-center";

            div.innerHTML = `
            <img src="${menu.image}" class="w-full h-40 object-cover rounded mb-2"/>
            <p class="font-medium">${menu.name}</p>
            `;

            div.onclick = () => {
                let item = cartInfo.find(c => c.name === menu.name);
                if (!item) {
                    cartInfo.push({name: menu.name, qty: 1, price: PRICE});
                    saveCart();
                    updateCartCount();
                    showCartData();
                }
            };

            menuContainer.appendChild(div);
        })
        .catch(() => {
            menuContainer.innerHTML = "<p class='text-red-500'>Item not found</p>"
        });
}

function showCartData() {
    
    document.getElementById("menu-item").classList.add("hidden");
    let cartContainer = document.getElementById("cart-item")
    cartContainer.classList.remove("hidden");

    cartContainer.innerHTML = "";

    if (cartInfo.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty</p>"
        return;
    }

    let totalAmount = 0;

    cartInfo.forEach((item, index) => {
        let itemTotal = item.qty * item.price;
        totalAmount += itemTotal;

        cartContainer.innerHTML += `
            <div class="bg-white p-4 mb-3 rounded shadow flex justify-between items-center">
               <span class="font-medium">${item.name}</span>

                <div class="flex items-center gap-2">
                  <button onclick="updateQtyByName('${item.name}', -1)" class="px-2 bg-gray-300 rounded">-</button>

                  <span>${item.qty}</span>

                  <button onclick="updateQtyByName('${item.name}', 1)" class="px-2 bg-gray-300 rounded">+</button>

                  <button onclick="removeItem('${item.name}')" class="px-2 bg-red-500 text-white rounded">❌</button>
                </div>
                
                <span class="font-semibold">₹${itemTotal}</span>
            </div>
        `;
    });

    cartContainer.innerHTML += `
    <div class="text-right font-bold mt-4">Total: ₹${totalAmount}</div>
    `;
}

function loadFakeData() {
    hideAll();

    let menuContainer = document.getElementById("menu-item");
    menuContainer.classList.remove("hidden");
    menuContainer.innerHTML = "";

    fetch('https://dummyjson.com/recipes')
       .then(res => res.json())
       .then(result => {

        result.recipes.forEach(menu => {

            let div = document.createElement("div");
            div.className = "bg-white p-4 rounded shadow w-48 text-center";

            let img = document.createElement("img");
            img.src = menu.image;
            img.className = "w-full h-32 object-cover rounded mb-2 cursor-pointer";

            let p = document.createElement("p");
            p.innerText = menu.name;
            p.className = "font-medium"

            div.appendChild(img);
            div.appendChild(p);

            img.addEventListener("click", () => {
                let item = cartInfo.find(c => c.name === menu.name);

                if(!item) {
                    cartInfo.push({name: menu.name, qty: 1, price: PRICE});
                    saveCart();
                    updateCartCount();
                    alert("Item added to cart");
                } else {
                    alert("Item already in cart");
                }
            });

            menuContainer.appendChild(div);
        });
    });
}

function updateQtyByName(name, change) {
    let item = cartInfo.find(c => c.name=== name);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        cartInfo = cartInfo.filter(c => c.name !== name);
    }

    saveCart();
    updateCartCount();
    showCartData();
}

function saveCart() {
    sessionStorage.setItem("cart",JSON.stringify(cartInfo));
}

function updateCartCount(){

}

function removeItem(name) {
    cartInfo = cartInfo.filter(item => item.name !== name);
    saveCart();
    updateCartCount();
    showCartData();
}


function hideAll() {
    document.getElementById("cart-item").classList.add("hidden");
    document.getElementById("menu-item").classList.add("hidden");
}

function logout() {
    sessionStorage.removeItem("user");
    window.location.href="login.html";
}