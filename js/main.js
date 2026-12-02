document.addEventListener('DOMContentLoaded', () => {
    const storePhone = '967731002177';

    // 1. تفعيل قائمة التنقل في الجوال
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // 2. تصفية المنتجات في صفحة المنتجات
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('#productsContainer .product-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. إرسال طلب الصنف مع الخيار والكمية عبر واتساب
    const orderButtons = document.querySelectorAll('.order-wa-btn');

    orderButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.product-card');
            const productName = button.getAttribute('data-product');
            const optionSelect = card.querySelector('.option-select');
            const qtyInput = card.querySelector('.qty-input');

            const selectedOption = optionSelect ? optionSelect.value : '';
            const quantity = qtyInput ? qtyInput.value : '1';

            const message = `مرحباً Velvet، أرغب بطلب:\n- الصنف: ${productName}\n- الخيار: ${selectedOption}\n- الكمية: ${quantity}`;
            const whatsappUrl = `https://wa.me/${storePhone}?text=${encodeURIComponent(message)}`;

            window.open(whatsappUrl, '_blank');
        });
    });

    // 4. نموذج تصميم طلب خاص في صفحة المناسبات والهدايا
    const customForm = document.getElementById('customOccasionForm');

    if (customForm) {
        customForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const customerName = document.getElementById('customerName').value.trim();
            const occasionType = document.getElementById('occasionType').value;
            const giftMessage = document.getElementById('giftMessage').value.trim();

            let message = `مرحباً Velvet، لدي طلب تنسيق مناسبة خاص:\n- الاسم: ${customerName}\n- المناسبة: ${occasionType}`;
            if (giftMessage) {
                message += `\n- التفاصيل / عبارة الكرت: ${giftMessage}`;
            }

            const whatsappUrl = `https://wa.me/${storePhone}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
