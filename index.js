document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (hamburger && navMenu) {
    // <-- check exists
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Add to Cart buttons (shop.html)
  const cartButtons = document.querySelectorAll(".add-to-cart");
  if (cartButtons.length > 0) {
    cartButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        alert("Item added to cart!");
      });
    });
  }

  // Newsletter form (index.html)
  const form = document.querySelector(".newsletter form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing, ${email}!`);
      form.reset();
    });
  }

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => console.log("Service Worker registered", reg))
      .catch((err) => console.error("Service Worker registration failed", err));
  }
});

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  // Prevent automatic mini-info bar
  e.preventDefault();
  deferredPrompt = e;
  console.log("beforeinstallprompt fired!", deferredPrompt);

  // Show install button if it exists
  const installBtn = document.getElementById("downloadApp");
  if (installBtn) installBtn.style.display = "inline-block";
});

document.addEventListener("DOMContentLoaded", () => {
  const installBtn = document.getElementById("downloadApp");
  if (!installBtn) return; // button not on this page

  installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      // Show the install prompt
      deferredPrompt.prompt();

      // Wait for user choice
      const { outcome } = await deferredPrompt.userChoice;
      console.log("User choice outcome:", outcome);

      // Reset and hide button
      deferredPrompt = null;
      installBtn.style.display = "none";
    } else {
      // Fallback message
      alert(
        "Install not available yet. On desktop, click the '+' icon in the address bar. " +
          "On mobile, use Chrome or Edge and visit via HTTPS or localhost."
      );
    }
  });
});

// Optional: log when app is installed
window.addEventListener("appinstalled", () => {
  console.log("ARIVELLE PWA installed successfully!");
});
