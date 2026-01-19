// ===== CARRINHO =====
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCounter() {
  document.querySelectorAll(".cart-counter")
    .forEach(el => el.innerText = getCart().length);
}

function addCart(nome, preco, img) {
  const user = localStorage.getItem("user");

  if (!user) {
    alert("Você precisa estar logado para adicionar produtos 🛑");
    window.location.href = "login.html";
    return;
  }

  const cart = getCart();
  cart.push({ nome, preco, img });

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounter();

  alert("Produto adicionado ao carrinho 🛒");
}

// ===== CARRINHO PAGE =====
function renderCart() {
  const area = document.getElementById("cart");
  if (!area) return;

  const cart = getCart();
  let total = 0;
  area.innerHTML = "";

  cart.forEach(p => {
    total += p.preco;
    area.innerHTML += `
      <div class="cart-item">
        <img src="${p.img}">
        <div>
          <strong>${p.nome}</strong>
          <p>R$ ${p.preco.toFixed(2)}</p>
        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText =
    "Total: R$ " + total.toFixed(2);
}

// ===== LOGIN / LOGOUT =====
function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user.length < 4 || pass.length < 6) {
    alert("Usuário (mín. 4) e senha (mín. 6)");
    return;
  }

  localStorage.setItem("user", user);
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("user");
  window.location.reload();
}

// ===== HEADER AUTH =====
function authHeader() {
  const area = document.getElementById("auth-area");
  if (!area) return;

  if (localStorage.getItem("user")) {
    area.innerHTML = '<span>Olá 👋</span> <button class="btn" onclick="logout()">Logout</button>';
  } else {
    area.innerHTML = '<a href="login.html">Login</a>';
  }
}
function clearCart() {
  if (confirm("Deseja esvaziar o carrinho?")) {
    localStorage.removeItem("cart");
    updateCounter();
    renderCart();
  }
}

function finalizarCompra() {
  const cart = getCart();

  if (cart.length === 0) {
    alert("Carrinho vazio 🛑");
    return;
  }

  let mensagem = "🛒 *Pedido Farmácia Vida+*%0A%0A";
  let total = 0;

  cart.forEach(p => {
    mensagem += `• ${p.nome} - R$ ${p.preco.toFixed(2)}%0A`;
    total += p.preco;
  });

  mensagem += `%0A*Total:* R$ ${total.toFixed(2)}`;

  // TROCA PELO SEU NÚMERO
  const telefone = "5500000000000";

  window.open(
    `https://wa.me/${telefone}?text=${mensagem}`,
    "_blank"
  );
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  updateCounter();
  authHeader();
});