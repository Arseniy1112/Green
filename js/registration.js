// Скрипт для многоступенчатой формы регистрации

document.addEventListener('DOMContentLoaded', function()); {
    const form = document.getElementById('registrationForm');
    const userRoleInput = document.getElementById('userRole');
}
    // Элементы шагов
    const steps = document.querySelectorAll('.form-step');
    const stepButtons = document.querySelectorAll('[id^="nextStep"], [id^="prevStep"]');
    
    // Данные формы
    let formData = {
        role: '',
        personal: {},
        additional: {},
        confirmation: {}
    };
    
    // Инициализация выбора роли
    initRoleSelection();
    
    // Инициализация навигации по шагам
    initStepNavigation();
    
    // Инициализация загрузки аватара
    initAvatarUpload();
    
    // Инициализация обновления сводки
    initSummaryUpdate();
    
    // Выбор роли
    function initRoleSelection() {
        const roleOptions = document.querySelectorAll('.role-option');
        
        roleOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Убираем выделение у всех вариантов
                roleOptions.forEach(opt => opt.classList.remove('selected'));
                
                // Выделяем выбранный вариант
                this.classList.add('selected');
                
                // Сохраняем выбранную роль
                const role = this.getAttribute('data-role');
                formData.role = role;
                userRoleInput.value = role;
                
                // Обновляем описание в шаге 3
                updateStep3Description(role);
                
                // Показываем соответствующий контент в шаге 3
                showStep3Content(role);
                
                // Разблокируем кнопку продолжения
                document.getElementById('nextStep1').disabled = false;
            });
        });
    }
    
    // Навигация по шагам
    function initStepNavigation() {
        // Следующий шаг 1 → 2
        document.getElementById('nextStep1')?.addEventListener('click', function() {
            if (formData.role) {
                goToStep(2);
            } else {
                alert('Пожалуйста, выберите роль');
            }
        });
        
        // Следующий шаг 2 → 3
        document.getElementById('nextStep2')?.addEventListener('click', function() {
            if (validateStep2()) {
                saveStep2Data();
                goToStep(3);
            }
        });
        
        // Предыдущий шаг 2 → 1
        document.getElementById('prevStep2')?.addEventListener('click', function() {
            goToStep(1);
        });
        
        // Следующий шаг 3 → 4
        document.getElementById('nextStep3')?.addEventListener('click', function() {
            if (validateStep3()) {
                saveStep3Data();
                updateSummary();
                goToStep(4);
            }
        });
        
        // Предыдущий шаг 3 → 2
        document.getElementById('prevStep3')?.addEventListener('click', function() {
            goToStep(2);
        });
        
        // Предыдущий шаг 4 → 3
        document.getElementById('prevStep4')?.addEventListener('click', function() {
            goToStep(3);
        });
    }
    
    // Переход между шагами
    function goToStep(stepNumber) {
        // Скрываем все шаги
        steps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Показываем нужный шаг
        const targetStep = document.getElementById(`step${stepNumber}`);
        if (targetStep) {
            targetStep.classList.add('active');
            
            // Обновляем индикатор прогресса
            updateProgressIndicator(stepNumber);
            
            // Прокрутка к началу формы
            targetStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Обновление индикатора прогресса
    function updateProgressIndicator(activeStep) {
        const progressSteps = document.querySelectorAll('.step');
        
        progressSteps.forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 < activeStep) {
                step.classList.add('completed');
            } else if (index + 1 === activeStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('completed');
            }
        });
    }
    
    // Валидация шага 2
    function validateStep2() {
        const requiredFields = ['firstName', 'lastName', 'birthDate', 'phone', 'email', 'city'];
        let isValid = true;
        
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field && !field.value.trim()) {
                field.classList.add('invalid');
                isValid = false;
            } else if (field) {
                field.classList.remove('invalid');
            }
        });
        
        // Валидация email
        const emailField = document.getElementById('email');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                emailField.classList.add('invalid');
                isValid = false;
            }
        }
        
        // Валидация телефона
        const phoneField = document.getElementById('phone');
        if (phoneField && phoneField.value) {
            const phoneRegex = /^\+7\s?\(?\d{3}\)?\s?\d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(phoneField.value)) {
                phoneField.classList.add('invalid');
                isValid = false;
            }
        }
        
        if (!isValid) {
            alert('Пожалуйста, заполните все обязательные поля правильно');
        }
        
        return isValid;
    }
    
    // Сохранение данных шага 2
    function saveStep2Data() {
        formData.personal = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            birthDate: document.getElementById('birthDate').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            city: document.getElementById('city').value
        };
    }
    
    // Обновление описания шага 3
    function updateStep3Description(role) {
        const description = document.getElementById('step3Description');
        if (description) {
            if (role === 'participant') {
                description.textContent = 'Расскажите о своих интересах и планах на фестиваль';
            } else {
                description.textContent = 'Расскажите о своем опыте и предпочтениях в волонтерской работе';
            }
        }
    }
    
    // Показ соответствующего контента в шаге 3
    function showStep3Content(role) {
        const participantContent = document.getElementById('participantContent');
        const volunteerContent = document.getElementById('volunteerContent');
        
        if (participantContent && volunteerContent) {
            if (role === 'participant') {
                participantContent.style.display = 'block';
                volunteerContent.style.display = 'none';
            } else {
                participantContent.style.display = 'none';
                volunteerContent.style.display = 'block';
            }
        }
    }
    
    // Валидация шага 3
    function validateStep3() {
        let isValid = true;
        
        if (formData.role === 'participant') {
            // Проверяем, что выбрана хотя бы одна активность
            const activities = document.querySelectorAll('input[name="activities"]:checked');
            if (activities.length === 0) {
                alert('Пожалуйста, выберите хотя бы одну интересующую активность');
                isValid = false;
            }
        } else {
            // Проверяем, что выбрана зона работы
            const workZone = document.querySelector('input[name="workZone"]:checked');
            if (!workZone) {
                alert('Пожалуйста, выберите предпочтительную зону работы');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    // Сохранение данных шага 3
    function saveStep3Data() {
        if (form);
    }