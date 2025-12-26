// Общие функции для всего сайта

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация модального окна политики конфиденциальности
    initPrivacyModal();
    
    // Инициализация табов (если есть)
    initTabs();
    
    // Инициализация форм
    initForms();
});

// Модальное окно политики конфиденциальности
function initPrivacyModal() {
    const privacyLink = document.getElementById('privacyLink');
    const privacyModal = document.getElementById('privacyModal');
    const closeModal = document.getElementById('closeModal');
    
    if (privacyLink && privacyModal) {
        privacyLink.addEventListener('click', function(e) {
            e.preventDefault();
            privacyModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                privacyModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        
        // Закрытие модального окна при клике вне его
        privacyModal.addEventListener('click', function(e) {
            if (e.target === privacyModal) {
                privacyModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Закрытие модального окна при нажатии ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && privacyModal.style.display === 'flex') {
                privacyModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// Инициализация табов
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            const tabContainer = this.closest('.tabs-container');
            
            if (tabContainer) {
                // Убираем активный класс у всех кнопок
                tabContainer.querySelectorAll('.tab-button').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Скрываем все содержимое табов
                tabContainer.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                // Активируем текущую кнопку и содержимое
                this.classList.add('active');
                const activeContent = tabContainer.querySelector(`#${tabId}`);
                if (activeContent) {
                    activeContent.classList.add('active');
                }
            }
        });
    });
}

// Инициализация форм
function initForms() {
    // Валидация форм
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!this.checkValidity()) {
                e.preventDefault();
                highlightInvalidFields(this);
            }
        });
    });
    
    // Подсветка невалидных полей
    function highlightInvalidFields(form) {
        const invalidFields = form.querySelectorAll(':invalid');
        
        invalidFields.forEach(field => {
            field.classList.add('invalid');
            
            // Убираем класс при исправлении
            field.addEventListener('input', function() {
                if (this.checkValidity()) {
                    this.classList.remove('invalid');
                }
            });
        });
        
        // Прокрутка к первому невалидному полю
        if (invalidFields.length > 0) {
            invalidFields[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            invalidFields[0].focus();
        }
    }
}

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#') return;
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Закрываем мобильное меню если оно открыто
            const navList = document.getElementById('navList');
            const menuToggle = document.getElementById('menuToggle');
            
            if (navList && navList.classList.contains('active')) {
                navList.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
});

// Анимация при скролле
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Инициализация анимаций при скролле после загрузки DOM
if (document.querySelectorAll('.animate-on-scroll').length > 0) {
    initScrollAnimations();
}