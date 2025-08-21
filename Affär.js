

const products = [
    {
      name: "Protective necklace for vampires",
      image: "onion necklace.jpg",
      price: 49.99
    },
    {
      name: "Lizard man detector",
      image: "Lizard man detector.jpg",
      price: 199.99
    },
    {
      name: "Alien be gone!",
      image: "Alien be gone.jpg",
      price: 35.35
    }
  ];
  const container = document.getElementById("product-container");

  const cart = JSON.parse(localStorage.getItem("cart")) || {};


  products.forEach(product => {
    const productHTML = `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <div>${product.name}: $${product.price}</div>
<button data-index="${products.indexOf(product)}">Add to cart</button>    
  </div>
    `;
    container.innerHTML += productHTML;
  });
     
  container.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const index = e.target.getAttribute("data-index");
      const product = products[index];

      if (cart[product.name]) {
        cart[product.name]++;
      } else {
        cart[product.name] = 1;
      }

      console.log("Cart contents:", cart);
    }
    localStorage.setItem("cart", JSON.stringify(cart));

      console.log("Cart updated:", cart);
  });
