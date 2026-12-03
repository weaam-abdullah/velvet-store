document.addEventListener("DOMContentLoaded", () => {
  const storePhone = "967731002177";

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll("#productsGrid .product-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-category");

      productCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const orderButtons = document.querySelectorAll(".order-btn");

  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const itemName = button.getAttribute("data-item") || "";
      const message = `مرحباً Velvet، أرغب بطلب:\n- الصنف: ${itemName}`;
      const whatsappUrl = `https://wa.me/${storePhone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");
    });
  });

  const customForm = document.getElementById("customOccasionForm");

  if (customForm) {
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const customerName = document.getElementById("customerName").value.trim();
      const occasionType = document.getElementById("occasionType").value;
      const giftMessage = document.getElementById("giftMessage").value.trim();

      let message = `مرحباً Velvet، لدي طلب تنسيق مناسبة خاص:\n- الاسم: ${customerName}\n- المناسبة: ${occasionType}`;
      if (giftMessage) {
        message += `\n- التفاصيل / عبارة الكرت: ${giftMessage}`;
      }

      const whatsappUrl = `https://wa.me/${storePhone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");
    });
  }
});
