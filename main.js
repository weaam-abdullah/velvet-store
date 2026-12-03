document.addEventListener("DOMContentLoaded", function () {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var selectedCategory = button.getAttribute("data-category");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      productCards.forEach(function (card) {
        var cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  var orderButtons = document.querySelectorAll(".order-btn");
  orderButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var itemName = btn.getAttribute("data-item") || "منتجات Velvet";
      var message = "مرحباً Velvet، أود الاستفسار أو الطلب بخصوص: " + itemName + " (مأرب - الشارع العام - جولة سبأفون).";
      var whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(message);
      window.open(whatsappUrl, "_blank", "noopener");
    });
  });
});