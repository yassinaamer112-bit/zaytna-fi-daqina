(() => {
  "use strict";
  const STORE_PHONE = "201011744305";
  const prices = { one: 450, two: 850 };
  const productNames = { one: "عبوة 1 كيلو", two: "عرض 2 كيلو" };
  const modal = document.getElementById("checkoutModal");
  const form = document.getElementById("checkoutForm");
  const productSelect = document.getElementById("checkoutProduct");
  const quantityInput = document.getElementById("quantity");
  const totalPrice = document.getElementById("totalPrice");
  const errorBox = document.getElementById("formError");

  function updateTotal() {
    const key = productSelect.value;
    const quantity = Math.max(1, Math.min(20, Number(quantityInput.value) || 1));
    totalPrice.textContent = `${(prices[key] * quantity).toLocaleString("ar-EG")} جنيه`;
  }
  function openCheckout(key = "one") {
    productSelect.value = prices[key] ? key : "one";
    quantityInput.value = "1";
    errorBox.textContent = "";
    updateTotal();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => form.elements.customerName.focus(), 80);
  }
  function closeCheckout() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
  document.querySelectorAll("[data-open-checkout]").forEach(button => {
    button.addEventListener("click", () => openCheckout(button.dataset.product || "one"));
  });
  document.querySelectorAll("[data-close-checkout]").forEach(button => button.addEventListener("click", closeCheckout));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeCheckout(); });
  productSelect.addEventListener("change", updateTotal);
  quantityInput.addEventListener("input", updateTotal);

  form.addEventListener("submit", event => {
    event.preventDefault();
    errorBox.textContent = "";
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const phone = String(data.get("customerPhone")).replace(/\s+/g, "");
    if (!/^01[0125][0-9]{8}$/.test(phone)) {
      errorBox.textContent = "من فضلك أدخل رقم موبايل مصري صحيح مكوّنًا من 11 رقمًا.";
      form.elements.customerPhone.focus();
      return;
    }
    const key = String(data.get("product"));
    const quantity = Math.max(1, Math.min(20, Number(data.get("quantity")) || 1));
    const unitPrice = prices[key];
    const total = unitPrice * quantity;
    const lines = [
      "🫒 طلب جديد من متجر زيتنا في دقيقنا",
      "— — — — — — — — —",
      `الاسم: ${data.get("customerName")}`,
      `موبايل العميل: ${phone}`,
      `المنتج: ${productNames[key]}`,
      `الكمية: ${quantity}`,
      `سعر الوحدة: ${unitPrice} جنيه`,
      `الإجمالي: ${total} جنيه`,
      `المحافظة: ${data.get("governorate")}`,
      `المدينة / المركز: ${data.get("city")}`,
      `العنوان: ${data.get("address")}`,
      `ملاحظات: ${data.get("notes") || "لا يوجد"}`,
      "— — — — — — — — —",
      "يرجى تأكيد الطلب وتفاصيل التوصيل."
    ];
    const whatsappUrl = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    closeCheckout();
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle?.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
    toggle.textContent = opened ? "×" : "☰";
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    if (toggle) toggle.textContent = "☰";
  }));
  document.getElementById("year").textContent = new Date().getFullYear();
})();