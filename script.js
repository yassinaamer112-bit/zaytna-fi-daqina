document.addEventListener("DOMContentLoaded", () => {

  // WhatsApp business number
  const WHATSAPP_NUMBER = "201011744305";

  // Elements
  const orderForm = document.getElementById("orderForm");
  const quantitySelect = document.getElementById("productQuantity");
  const orderTotal = document.getElementById("orderTotal");
  const successOverlay = document.getElementById("successOverlay");
  const closeSuccess = document.getElementById("closeSuccess");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");

  // Product prices
  const prices = {
    1: 450,
    2: 850
  };

  // Update total price
  function updateTotal() {
    const quantity = quantitySelect.value;
    const total = prices[quantity];

    orderTotal.textContent = `${total.toLocaleString("en-US")} جنيه`;
  }

  quantitySelect.addEventListener("change", updateTotal);

  // Product buttons
  document.querySelectorAll("[data-product]").forEach(button => {
    button.addEventListener("click", () => {
      const product = button.dataset.product;

      quantitySelect.value = product;
      updateTotal();

      document.getElementById("order").scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile navigation after clicking a link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Show confirmation
  function showSuccess() {
    successOverlay.classList.add("show");
    successOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // Close confirmation
  function hideSuccess() {
    successOverlay.classList.remove("show");
    successOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeSuccess.addEventListener("click", hideSuccess);

  successOverlay.addEventListener("click", event => {
    if (event.target === successOverlay) {
      hideSuccess();
    }
  });

  // Submit order
  orderForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!orderForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const city = document.getElementById("customerCity").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const notes = document.getElementById("customerNotes").value.trim();

    const quantity = quantitySelect.value;
    const total = prices[quantity];

    // Validate Egyptian phone number
    const normalizedPhone = phone.replace(/[\s\-()]/g, "");

    if (!/^(01[0125]\d{8}|\+?20?1[0125]\d{8})$/.test(normalizedPhone)) {
      alert("من فضلك اكتب رقم هاتف مصري صحيح.");
      return;
    }

    // Build WhatsApp message
    const message = `
🌿 *طلب جديد - زيتنا في دقيقنا*

━━━━━━━━━━━━━━━━

👤 *بيانات العميل*
الاسم: ${name}
رقم الهاتف: ${phone}

📍 *عنوان التوصيل*
المحافظة: ${city}
العنوان: ${address}

🫒 *تفاصيل الطلب*
المنتج: زيت زيتون بكر
الكمية: ${quantity} كيلو
السعر الإجمالي: ${total} جنيه

📝 *ملاحظات*
${notes || "لا توجد ملاحظات"}

━━━━━━━━━━━━━━━━
شكراً لثقتكم في زيتنا في دقيقنا 🌿
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    const whatsappWindow = window.open(whatsappURL, "_blank");

    // Display confirmation
    if (whatsappWindow) {
      showSuccess();
    } else {
      window.location.href = whatsappURL;
    }
  });

  // Initialize total
  updateTotal();

});
