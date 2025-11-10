/* =====================================================
   LUXOR DATA FILE
   Textos iniciales, productos, beneficios y usuarios
   ===================================================== */

// --- USUARIOS ---
const users = [
  { username: "luxoradmin", password: "cliente2025", role: "admin" },
  { username: "superluxor", password: "root2025", role: "superadmin" }
];

// --- QUIÉNES SOMOS ---
const QUIENES_SOMOS = `
En Luxor elaboramos extractos premium de hongos medicinales
utilizando procesos artesanales combinados con tecnología moderna.
Nuestro objetivo es preservar la pureza y potencia de cada especie,
ofreciendo suplementos naturales que promueven el bienestar físico
y mental de manera sostenible desde el año 2023.
`;

// --- BENEFICIOS ---
const BENEFICIOS = [
  {
    titulo: "Reishi",
    texto: "Fortalece el sistema inmunológico y favorece la calma interior. Conocido como el 'hongo de la inmortalidad'."
  },
  {
    titulo: "Melena de León",
    texto: "Favorece la memoria, la claridad mental y la regeneración neuronal. Ideal para el enfoque y la creatividad."
  },
  {
    titulo: "Ashwagandha",
    texto: "Adaptógeno natural que ayuda a manejar el estrés y equilibra los niveles de energía."
  },
  {
    titulo: "Cordyceps",
    texto: "Aumenta la resistencia física y mejora el rendimiento deportivo, potenciando la oxigenación celular."
  }
];

// --- PRODUCTOS ---
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Reishi",
    precio: 15500,
    imagen: "../images/reishi.jpg",
    descripcion: "Extracto puro de Ganoderma lucidum, ideal para el sistema inmune."
  },
  {
    id: 2,
    nombre: "Melena de León",
    precio: 16000,
    imagen: "../images/melena.jpg",
    descripcion: "Extracto de Hericium erinaceus, estimula la concentración y memoria."
  },
  {
    id: 3,
    nombre: "Ashwagandha",
    precio: 15000,
    imagen: "../images/ashwagandha.jpg",
    descripcion: "Extracto de Withania somnifera, regulador del estrés y energizante natural."
  },
  {
    id: 4,
    nombre: "Cordyceps",
    precio: 17000,
    imagen: "../images/cordyceps.jpg",
    descripcion: "Extracto de Cordyceps militaris, mejora la vitalidad y el rendimiento físico."
  },
  {
    id: 5,
    nombre: "Cola de Pavo",
    precio: 15000,
    imagen: "../images/cola-de-pavo.jpg",
    descripcion: "Extracto antioxidante que fortalece las defensas y la salud intestinal."
  },
  {
    id: 6,
    nombre: "Chaga",
    precio: 17500,
    imagen: "../images/chaga.jpg",
    descripcion: "Hongo de alto poder antioxidante, ideal para la piel y el sistema inmune."
  }
];

// --- CONTACTO / WHATSAPP ---
const WHATSAPP_NUMBER = "5491164392566";
