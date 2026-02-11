// Header scroll effect
    document.addEventListener('DOMContentLoaded', function () {
      const header = document.querySelector('.header-nav');
      window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });
    });

    // Mobile menu
    document.addEventListener('DOMContentLoaded', function () {
      const mobileMenuButton = document.getElementById('mobile-menu-button');
      const mobileMenu = document.getElementById('mobile-menu');
      mobileMenuButton.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
      });
      const mobileLinks = mobileMenu.querySelectorAll('a');
      mobileLinks.forEach(link => {
        link.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
        });
      });
    });

    // Price range slider
    document.addEventListener('DOMContentLoaded', function () {
      const priceRange = document.getElementById('price-range');
      const priceValue = document.getElementById('price-value');
      if (priceRange && priceValue) {
        priceRange.addEventListener('input', function () {
          const value = this.value;
          priceValue.textContent = '₹' + parseInt(value).toLocaleString();
        });
      }
    });

    // Testimonial slider
    document.addEventListener('DOMContentLoaded', function () {
      const container = document.getElementById('testimonial-container');
      const slides = document.querySelectorAll('.testimonial-slide');
      const dots = document.querySelectorAll('.testimonial-dot');
      const prevBtn = document.getElementById('prev-testimonial');
      const nextBtn = document.getElementById('next-testimonial');
      let currentIndex = 0;
      const slideWidth = 100;

      function updateSlider() {
        if (window.innerWidth < 768) {
          container.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        } else {
          container.style.transform = `translateX(-${currentIndex * (slideWidth / 3)}%)`;
        }
        dots.forEach((dot, index) => {
          if (index === currentIndex) {
            dot.classList.add('bg-primary');
            dot.classList.remove('bg-gray-300');
          } else {
            dot.classList.remove('bg-primary');
            dot.classList.add('bg-gray-300');
          }
        });
      }

      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          currentIndex = index;
          updateSlider();
        });
      });

      if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
          currentIndex = (currentIndex - 1 + slides.length) % slides.length;
          updateSlider();
        });
        nextBtn.addEventListener('click', () => {
          currentIndex = (currentIndex + 1) % slides.length;
          updateSlider();
        });
      }

      setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
      }, 5000);

      window.addEventListener('resize', updateSlider);
      updateSlider();
    });

    // Quick view modal
    document.addEventListener('DOMContentLoaded', function () {
      const modal = document.getElementById('quick-view-modal');
      const closeBtn = document.getElementById('close-modal');
      const quickViewBtns = document.querySelectorAll('.quick-view-btn');
      const quantityInput = document.getElementById('quantity');
      const decreaseBtn = document.getElementById('decrease-quantity');
      const increaseBtn = document.getElementById('increase-quantity');
      const sizeBtns = document.querySelectorAll('.size-btn');

      function openModal(productCard) {
        const img = productCard.querySelector('img');
        const name = productCard.querySelector('h3').textContent;
        const originalPrice = productCard.querySelector('.text-gray-400').textContent;
        const price = productCard.querySelector('.text-gray-800').textContent;
        const category = productCard.querySelector('.bg-primary\\/10').textContent;

        document.getElementById('modal-product-image').src = img.src;
        document.getElementById('modal-product-name').textContent = name;
        document.getElementById('modal-product-original-price').textContent = originalPrice;
        document.getElementById('modal-product-price').textContent = price;
        document.getElementById('modal-product-description').textContent = "This premium beauty product is formulated with the finest natural ingredients and cutting-edge skincare technology. Dermatologist-tested and cruelty-free, it delivers visible results while being gentle on your skin. Perfect for daily use as part of your beauty routine.";
        document.getElementById('modal-product-category').innerHTML = `<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">${category}</span>`;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }

      function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        quantityInput.value = 1;
        sizeBtns.forEach(btn => btn.classList.remove('border-primary', 'text-primary'));
      }

      quickViewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const productCard = btn.closest('.product-card');
          openModal(productCard);
        });
      });

      closeBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      decreaseBtn.addEventListener('click', () => {
        const value = parseInt(quantityInput.value);
        if (value > 1) quantityInput.value = value - 1;
      });

      increaseBtn.addEventListener('click', () => {
        const value = parseInt(quantityInput.value);
        quantityInput.value = value + 1;
      });

      sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sizeBtns.forEach(b => b.classList.remove('border-primary', 'text-primary'));
          btn.classList.add('border-primary', 'text-primary');
        });
      });
    });

    // Contact form
    document.addEventListener('DOMContentLoaded', function () {
      const contactForm = document.getElementById('contact-form');
      if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const submitButton = contactForm.querySelector('button[type="submit"]');
          const originalText = submitButton.innerHTML;
          submitButton.disabled = true;
          submitButton.innerHTML = '<i class="ri-loader-4-line animate-spin mr-2"></i> Sending...';
          setTimeout(() => {
            alert('Thank you for your message! Our beauty experts will get back to you soon.');
            contactForm.reset();
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
          }, 1500);
        });
      }
    });
  