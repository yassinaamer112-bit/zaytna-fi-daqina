(() => {
  const phone = "201011744305";
  const messages = {
    one: "مرحبًا، أريد طلب 1 كيلو من زيتنا في دقيقنا بسعر 450 جنيهًا.",
    two: "مرحبًا، أريد طلب عرض 2 كيلو من زيتنا في دقيقنا بسعر 850 جنيهًا بدلًا من 900 جنيه."
  };

  document.querySelectorAll(".order-button").forEach((button) => {
    const key = button.dataset.product;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(messages[key])}`;
    button.href = url;
    button.target = "_blank";
    button.rel = "noopener";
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
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .quality-item, .product-card").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
})();