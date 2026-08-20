/* ===== Live Date & Time in Footer ===== */
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    const el = document.getElementById('live-datetime');
    if (el) el.textContent = now.toLocaleString('en-US', options);
}
setInterval(updateDateTime, 1000);
updateDateTime();

/* ===== Navbar Active Link ===== */
(function () {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
})();

/* ===== Navbar Scroll Effect ===== */
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
        }
    }

    // Back to top button
    const btn = document.getElementById('back-to-top');
    if (btn) {
        btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }
});

/* ===== Back to Top ===== */
const backTopBtn = document.getElementById('back-to-top');
if (backTopBtn) {
    backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===== Skill Bar Animation on Scroll ===== */
function animateSkills() {
    const skillFills = document.querySelectorAll('.skill-fill');
    skillFills.forEach(fill => {
        const rect = fill.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            const width = fill.getAttribute('data-width');
            if (width && !fill.style.width) fill.style.width = width + '%';
        }
    });
}
window.addEventListener('scroll', animateSkills);
animateSkills();

/* ===== Contact Form Validation ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        // Name
        const name = document.getElementById('name');
        const nameErr = document.getElementById('nameErr');
        if (name && name.value.trim().length < 2) {
            name.classList.add('is-invalid');
            name.classList.remove('is-valid');
            if (nameErr) nameErr.textContent = 'Please enter your full name (min 2 characters).';
            valid = false;
        } else if (name) {
            name.classList.remove('is-invalid');
            name.classList.add('is-valid');
        }

        // Email
        const email = document.getElementById('email');
        const emailErr = document.getElementById('emailErr');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email.value.trim())) {
            email.classList.add('is-invalid');
            email.classList.remove('is-valid');
            if (emailErr) emailErr.textContent = 'Please enter a valid email address.';
            valid = false;
        } else if (email) {
            email.classList.remove('is-invalid');
            email.classList.add('is-valid');
        }

        // Phone
        const phone = document.getElementById('phone');
        const phoneErr = document.getElementById('phoneErr');
        const phoneRegex = /^[\d\s\+\-\(\)]{7,15}$/;
        if (phone && !phoneRegex.test(phone.value.trim())) {
            phone.classList.add('is-invalid');
            phone.classList.remove('is-valid');
            if (phoneErr) phoneErr.textContent = 'Please enter a valid phone number.';
            valid = false;
        } else if (phone) {
            phone.classList.remove('is-invalid');
            phone.classList.add('is-valid');
        }

        // Address
        const address = document.getElementById('address');
        const addressErr = document.getElementById('addressErr');
        if (address && address.value.trim().length < 5) {
            address.classList.add('is-invalid');
            address.classList.remove('is-valid');
            if (addressErr) addressErr.textContent = 'Please enter your address.';
            valid = false;
        } else if (address) {
            address.classList.remove('is-invalid');
            address.classList.add('is-valid');
        }

        // Message
        const message = document.getElementById('message');
        const messageErr = document.getElementById('messageErr');
        if (message && message.value.trim().length < 10) {
            message.classList.add('is-invalid');
            message.classList.remove('is-valid');
            if (messageErr) messageErr.textContent = 'Message must be at least 10 characters.';
            valid = false;
        } else if (message) {
            message.classList.remove('is-invalid');
            message.classList.add('is-valid');
        }

        if (valid) {
            const successMsg = document.getElementById('formSuccess');
            if (successMsg) {
                successMsg.style.display = 'block';
                contactForm.reset();
                contactForm.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
                setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
            }
        }
    });

    // Real-time validation
    contactForm.querySelectorAll('.form-control').forEach(input => {
        input.addEventListener('input', function () {
            if (this.classList.contains('is-invalid')) {
                this.classList.remove('is-invalid');
            }
        });
    });
}

/* ===== Scroll Reveal Animation ===== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});