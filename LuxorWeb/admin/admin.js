/* =====================================================
   LUXOR PANEL ADMINISTRATIVO
   Gestión de login, roles, edición y contenido
   Autor: Miguel Ortega
   ===================================================== */

// --- LOGIN Y VALIDACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", loginHandler);
  }
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", logout);
});

function loginHandler(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    localStorage.setItem("userRole", user.role);
    if (user.role === "admin") {
      window.location.href = "dashboard.html";
    } else if (user.role === "superadmin") {
      window.location.href = "superadmin.html";
    }
  } else {
    document.getElementById("loginMessage").textContent = "Usuario o contraseña incorrectos.";
  }
}

function logout() {
  localStorage.removeItem("userRole");
  window.location.href = "login.html";
}

// --- ADMIN: CARGA DE DATOS Y EDICIÓN ---
if (window.location.pathname.includes("dashboard.html")) {
  loadAdminPanel();
}

function loadAdminPanel() {
  const quienesTextarea = document.getElementById("editQuienesSomos");
  const beneficiosContainer = document.getElementById("beneficiosContainer");
  const productosContainer = document.getElementById("productosContainer");

  // Cargar texto
  quienesTextarea.value = localStorage.getItem("quienesSomos") || QUIENES_SOMOS;

  // Cargar beneficios
  beneficiosContainer.innerHTML = "";
  (JSON.parse(localStorage.getItem("beneficios")) || BENEFICIOS).forEach((b, i) => {
    beneficiosContainer.innerHTML += `
      <div class="beneficio-card">
        <input type="text" id="benef-titulo-${i}" value="${b.titulo}" />
        <textarea id="benef-texto-${i}">${b.texto}</textarea>
        <button onclick="deleteBeneficio(${i})">Eliminar</button>
      </div>`;
  });

  // Cargar productos
  productosContainer.innerHTML = "";
  (JSON.parse(localStorage.getItem("productos")) || PRODUCTOS).forEach((p, i) => {
    productosContainer.innerHTML += `
      <div class="product-card">
        <input type="text" id="prod-nombre-${i}" value="${p.nombre}" />
        <input type="number" id="prod-precio-${i}" value="${p.precio}" />
        <textarea id="prod-desc-${i}">${p.descripcion}</textarea>
        <button onclick="deleteProducto(${i})">Eliminar</button>
      </div>`;
  });
}

// Guardar cambios
function saveQuienesSomos() {
  const val = document.getElementById("editQuienesSomos").value;
  localStorage.setItem("quienesSomos", val);
  alert("Sección 'Quiénes Somos' actualizada con éxito.");
}

function addBeneficio() {
  const beneficios = JSON.parse(localStorage.getItem("beneficios")) || BENEFICIOS;
  beneficios.push({ titulo: "Nuevo Beneficio", texto: "Descripción..." });
  localStorage.setItem("beneficios", JSON.stringify(beneficios));
  location.reload();
}

function deleteBeneficio(i) {
  const beneficios = JSON.parse(localStorage.getItem("beneficios")) || BENEFICIOS;
  beneficios.splice(i, 1);
  localStorage.setItem("beneficios", JSON.stringify(beneficios));
  location.reload();
}

function addProducto() {
  const productos = JSON.parse(localStorage.getItem("productos")) || PRODUCTOS;
  productos.push({ nombre: "Nuevo Producto", precio: 0, descripcion: "Descripción..." });
  localStorage.setItem("productos", JSON.stringify(productos));
  location.reload();
}

function deleteProducto(i) {
  const productos = JSON.parse(localStorage.getItem("productos")) || PRODUCTOS;
  productos.splice(i, 1);
  localStorage.setItem("productos", JSON.stringify(productos));
  location.reload();
}

// --- SUPERADMIN: GESTIÓN GLOBAL ---
if (window.location.pathname.includes("superadmin.html")) {
  loadSuperAdminPanel();
}

function loadSuperAdminPanel() {
  const usuariosContainer = document.getElementById("usuariosContainer");
  const usuarios = JSON.parse(localStorage.getItem("users")) || users;

  usuariosContainer.innerHTML = usuarios.map(
    (u, i) => `
    <div class="user-card">
      <input type="text" id="user-name-${i}" value="${u.username}" />
      <input type="password" id="user-pass-${i}" value="${u.password}" />
      <select id="user-role-${i}">
        <option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin</option>
        <option value="superadmin" ${u.role === "superadmin" ? "selected" : ""}>Super Admin</option>
      </select>
      <button onclick="deleteUsuario(${i})">Eliminar</button>
    </div>`
  ).join("");
}

function addUsuario() {
  const usuarios = JSON.parse(localStorage.getItem("users")) || users;
  usuarios.push({ username: "nuevoUsuario", password: "1234", role: "admin" });
  localStorage.setItem("users", JSON.stringify(usuarios));
  location.reload();
}

function deleteUsuario(i) {
  const usuarios = JSON.parse(localStorage.getItem("users")) || users;
  usuarios.splice(i, 1);
  localStorage.setItem("users", JSON.stringify(usuarios));
  location.reload();
}

function saveGlobalContent() {
  localStorage.setItem("quienesSomos", document.getElementById("editQuienesSomos").value);
  localStorage.setItem("beneficios", JSON.stringify([{ texto: document.getElementById("editBeneficios").value }]));
  alert("Contenido global actualizado con éxito.");
}

function saveAppearance() {
  alert("Configuración de apariencia guardada correctamente.");
}
