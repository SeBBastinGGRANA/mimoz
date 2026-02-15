// Navegación Activa
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Smooth Scroll
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 100,
            behavior: 'smooth'
        });
    });
});

// Acordeón
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const isActive = accordionItem.classList.contains('active');

        // Cerrar todos los acordeones
        document.querySelectorAll('.accordion-item').forEach(item => {
            item.classList.remove('active');
        });

        // Abrir el clickeado si no estaba activo
        if (!isActive) {
            accordionItem.classList.add('active');
        }
    });
});

// Selección de Nombre
function selectName(name) {
    const selectedDiv = document.getElementById('name-selected');
    const selectedText = document.getElementById('selected-name-text');

    selectedText.textContent = name;
    selectedDiv.style.display = 'block';

    // Scroll suave hacia el mensaje
    setTimeout(() => {
        selectedDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    // Resaltar la tarjeta seleccionada
    document.querySelectorAll('.name-card').forEach(card => {
        card.style.opacity = '0.5';
    });

    event.target.closest('.name-card').style.opacity = '1';
    event.target.closest('.name-card').style.transform = 'scale(1.05)';
}

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animar
document.querySelectorAll('.problem-card, .pillar-card, .name-card, .timeline-item, .audience-card, .metric-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Guardar estado de checkboxes en localStorage
const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');

checkboxes.forEach(checkbox => {
    // Cargar estado guardado
    const savedState = localStorage.getItem(checkbox.id);
    if (savedState === 'true') {
        checkbox.checked = true;
    }

    // Guardar cambios
    checkbox.addEventListener('change', () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});

// Contador de tareas completadas
function updateProgress() {
    const total = checkboxes.length;
    const completed = document.querySelectorAll('.checklist input[type="checkbox"]:checked').length;
    const percentage = Math.round((completed / total) * 100);

    console.log(`Progreso: ${completed}/${total} tareas completadas (${percentage}%)`);
}

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
});

// Efecto parallax sutil en el header
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    const scrolled = window.scrollY;

    if (scrolled < 500) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
        header.style.opacity = 1 - (scrolled / 500);
    }
});

// Confetti effect cuando se selecciona un nombre (opcional)
function createConfetti() {
    const colors = ['#6B46C1', '#E74C3C', '#F39C12', '#27AE60'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';

        document.body.appendChild(confetti);

        const duration = 3000 + Math.random() * 2000;
        const startX = parseFloat(confetti.style.left);
        const endX = startX + (Math.random() - 0.5) * 200;

        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) translateX(${endX - startX}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        setTimeout(() => confetti.remove(), duration);
    }
}

// Console Art
console.log(`
%c
   ███╗   ███╗ ██████╗ ███╗   ██╗██╗ ██████╗ █████╗     ██████╗ ██████╗ ██████╗ ██╗   ██╗███████╗
   ████╗ ████║██╔═══██╗████╗  ██║██║██╔════╝██╔══██╗   ██╔═══██╗██╔══██╗██╔══██╗██║   ██║╚══███╔╝
   ██╔████╔██║██║   ██║██╔██╗ ██║██║██║     ███████║   ██║   ██║██████╔╝██║  ██║██║   ██║  ███╔╝ 
   ██║╚██╔╝██║██║   ██║██║╚██╗██║██║██║     ██╔══██║   ██║   ██║██╔══██╗██║  ██║██║   ██║ ███╔╝  
   ██║ ╚═╝ ██║╚██████╔╝██║ ╚████║██║╚██████╗██║  ██║   ╚██████╔╝██║  ██║██████╔╝╚██████╔╝███████╗
   ╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝ ╚═════╝╚═╝  ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚═════╝  ╚═════╝ ╚══════╝

   🎨 Tu arte merece tu nombre | Estrategia de Marca 2026
`, 'color: #6B46C1; font-weight: bold;');

console.log('%c📍 Preparado por: Juan Esteban - Estratega de Marca', 'color: #F39C12; font-size: 14px;');
console.log('%c✨ Para: Mónica Orduz - De MIMOZTIENDA a Marca Personal', 'color: #27AE60; font-size: 14px;');