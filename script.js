document.addEventListener("DOMContentLoaded", () => {

  // رقم واتساب استقبال الطلبات
  const WHATSAPP_NUMBER = "201011744305";

  // عناصر الصفحة
  const orderForm = document.getElementById("orderForm");
  const quantitySelect = document.getElementById("productQuantity");
  const customQuantityBox = document.getElementById("customQuantityBox");
  const customQuantity = document.getElementById("customQuantity");
  const orderTotal = document.getElementById("orderTotal");

  const successOverlay = document.getElementById("successOverlay");
  const closeSuccess = document.getElementById("closeSuccess");

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");

  // أسعار المنتجات
  const prices = {
    1: 450,
    2: 850
  };

  // الحصول على عدد الكيلوهات
  function getQuantity() {
    if (quantitySelect.value === "custom") {
      return Number(customQuantity.value);
    }

    return Number(quantitySelect.value);
  }

  // حساب الإجمالي
  function getTotal() {
    const quantity = getQuantity();

    if (quantity === 1) return 450;
    if (quantity === 2) return 850;

    return quantity * 450;
  }

  // تحديث السعر عند تغيير الكمية
  function updateTotal() {

    const isCustom = quantitySelect.value === "custom";

    if (customQuantityBox) {
      customQuantityBox.style.display = isCustom ? "block" : "none";
    }

    if (customQuantity) {
      customQuantity.required = isCustom;
    }

    const quantity = getQuantity();

    if (isCustom && (!Number.isInteger(quantity) || quantity < 3)) {
      orderTotal.textContent = "اكتب عدد الكيلوهات";
      return;
    }

    const total = getTotal();

    orderTotal.textContent =
      total.toLocaleString("en-US") + " جنيه";
  }

  quantitySelect.addEventListener("change", updateTotal);

  if (customQuantity) {
    customQuantity.addEventListener("input", updateTotal);
  }

  // أزرار شراء المنتجات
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

  // القائمة في الموبايل
  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      navLinks.classList.toggle("open");

      const isOpen = navLinks.classList.contains("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

  }

  // إظهار رسالة التأكيد
  function showSuccess() {

    successOverlay.classList.add("show");

    successOverlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

  }

  // إغلاق رسالة التأكيد
  function hideSuccess() {

    successOverlay.classList.remove("show");

    successOverlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

  }

  if (closeSuccess) {
    closeSuccess.addEventListener("click", hideSuccess);
  }

  if (successOverlay) {

    successOverlay.addEventListener("click", event => {

      if (event.target === successOverlay) {
        hideSuccess();
      }

    });

  }

  // إرسال الطلب إلى واتساب
  orderForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!orderForm.reportValidity()) return;

    // بيانات العميل
    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const city = document.getElementById("customerCity").value.trim();

    const address = document.getElementById("customerAddress").value.trim();

    const notes = document.getElementById("customerNotes").value.trim();

    // بيانات الكمية والسعر
    const quantity = getQuantity();

    if (!Number.isInteger(quantity) || quantity < 1) {

      alert("من فضلك اكتب كمية صحيحة.");

      return;

    }

    if (quantitySelect.value === "custom" && quantity < 3) {

      alert("الكمية الإضافية يجب أن تكون 3 كيلو أو أكثر.");

      return;

    }

    const total = getTotal();

    // التحقق من رقم الهاتف المصري
    const normalizedPhone = phone.replace(/[\s\-()]/g, "");

    if (!/^(01[0125]\d{8}|\+?20?1[0125]\d{8})$/.test(normalizedPhone)) {

      alert("من فضلك اكتب رقم هاتف مصري صحيح.");

      return;

    }

    // تجهيز رسالة واتساب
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
السعر الإجمالي: ${total.toLocaleString("en-US")} جنيه

📝 *ملاحظات*

${notes || "لا توجد ملاحظات"}

━━━━━━━━━━━━━━━━

شكراً لثقتكم في زيتنا في دقيقنا 🌿
    `.trim();

    // فتح واتساب
    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    const whatsappWindow = window.open(
      whatsappURL,
      "_blank"
    );

    if (whatsappWindow) {

      showSuccess();

    } else {

      window.location.href = whatsappURL;

    }

  });

  // عرض السعر عند فتح الصفحة
  updateTotal();

});
