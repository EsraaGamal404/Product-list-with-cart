 let cart = [];

  function addToCart(name, price) {
    let item = cart.find(p => p.name === name);
    if (item) {
      item.quantity++;
    } else {
      cart.push({ name: name, price: price, quantity: 1 });
    }
    renderCart();
  }

  function renderCart() {
    let cartDiv = document.getElementById("cartItems");
    let total = 0;
    let count = 0;
    cartDiv.innerHTML = "";

    cart.forEach((item, index) => {
      let itemTotal = item.price * item.quantity;
      total += itemTotal;
      count += item.quantity;

   cartDiv.innerHTML += `
        <div class="item">
          ${item.quantity}x ${item.name} $${itemTotal.toFixed(2)}
          <button onclick="removeItem(${index})">❌</button>
        </div>
      `;
    });

    document.getElementById("total").textContent = "$" + total.toFixed(2);
    document.getElementById("count").textContent = count; 
  }

  function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
  }

  function confirmOrder() {
    if (cart.length === 0) {
      alert("Cart is empty ❌");
    } else {
      alert("Order Confirmed ✅");
      cart = [];
      renderCart();
    }
  }
