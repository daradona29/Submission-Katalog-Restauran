import "regenerator-runtime"; /* for async await transpile */
import "../styles/main.css";

const navIcon = document.getElementById("nav-icon");
const navList = document.getElementById("nav-list");

// Fungsi untuk menampilkan atau menyembunyikan menu navigasi
function toggleNavMenu() {
  navList.classList.toggle("sembunyi");
}

navIcon.addEventListener("click", () => {
  navList.classList.toggle("sembunyi");
});

// Event listener untuk tombol enter saat tombol hamburger fokus
navIcon.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    toggleNavMenu();
  }
});

// Ambil semua tautan dalam daftar navigasi
const navLinks = document.querySelectorAll("#nav-list li a");

// Event listener untuk tombol enter saat tautan fokus
navLinks.forEach((link) => {
  link.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      // Tambahkan logika untuk tautan disini (misalnya: navigasi ke halaman yang ditautkan)
      console.log("Enter pressed on link:", link.textContent);
    }
  });
});
