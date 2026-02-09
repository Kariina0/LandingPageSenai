// ==================== DARK MODE ====================
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Carregar preferência salva
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
updateDarkModeIcon(currentTheme);

darkModeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateDarkModeIcon(newTheme);
});

function updateDarkModeIcon(theme) {
  darkModeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const offsetTop = target.offsetTop - 80; // Offset para navbar fixa
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ==================== FAQ ACCORDION ====================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    
    // Fechar todos os itens
    faqItems.forEach(faqItem => {
      faqItem.classList.remove('active');
    });
    
    // Abrir o item clicado se não estava ativo
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ==================== VALIDAÇÃO DE FORMULÁRIO ====================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');

// Validação em tempo real
nameInput.addEventListener('input', () => validateField(nameInput, 'name'));
emailInput.addEventListener('input', () => validateField(emailInput, 'email'));
phoneInput.addEventListener('input', () => validateField(phoneInput, 'phone'));
messageInput.addEventListener('input', () => validateField(messageInput, 'message'));

function validateField(field, type) {
  const errorElement = document.getElementById(`${type}Error`);
  let isValid = true;
  let errorMessage = '';

  // Limpar classes anteriores
  field.classList.remove('error', 'success');

  switch(type) {
    case 'name':
      if (field.value.trim().length < 3) {
        isValid = false;
        errorMessage = 'Nome deve ter pelo menos 3 caracteres';
      }
      break;

    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) {
        isValid = false;
        errorMessage = 'Email inválido';
      }
      break;

    case 'phone':
      // Validação opcional de telefone
      if (field.value.trim() !== '') {
        const phoneRegex = /^[\d\s\(\)\-\+]+$/;
        if (!phoneRegex.test(field.value.trim()) || field.value.trim().length < 10) {
          isValid = false;
          errorMessage = 'Telefone inválido';
        }
      }
      break;

    case 'message':
      if (field.value.trim().length < 10) {
        isValid = false;
        errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
      }
      break;
  }

  // Aplicar feedback visual
  if (field.value.trim() === '') {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
  } else if (!isValid) {
    field.classList.add('error');
    errorElement.textContent = errorMessage;
    errorElement.classList.add('show');
  } else {
    field.classList.add('success');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
  }

  return isValid;
}

// ==================== ENVIO DE FORMULÁRIO ====================
contactForm.addEventListener('submit', function(event) {
  event.preventDefault();

  // Validar todos os campos
  const isNameValid = validateField(nameInput, 'name');
  const isEmailValid = validateField(emailInput, 'email');
  const isPhoneValid = phoneInput.value.trim() === '' || validateField(phoneInput, 'phone');
  const isMessageValid = validateField(messageInput, 'message');

  // Verificar se campos obrigatórios estão preenchidos
  if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || messageInput.value.trim() === '') {
    showToast('Por favor, preencha todos os campos obrigatórios!', 'error');
    return;
  }

  // Verificar se todos os campos são válidos
  if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
    // Simular envio (em produção, aqui seria uma chamada API)
    showToast('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    
    // Limpar formulário após 2 segundos
    setTimeout(() => {
      contactForm.reset();
      document.querySelectorAll('.contact input, .contact textarea').forEach(field => {
        field.classList.remove('success', 'error');
      });
      document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
      });
    }, 2000);
  } else {
    showToast('❌ Por favor, corrija os erros no formulário.', 'error');
  }
});

// ==================== TOAST NOTIFICATION ====================
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// ==================== SCROLL REVEAL ====================
// Adiciona animação aos elementos quando aparecem na tela
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observar seções para animação
document.querySelectorAll('main section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});
