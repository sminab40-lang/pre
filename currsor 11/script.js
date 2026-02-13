// ============================================
// Intersection Observer for Fade-in Animations
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Set up Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: Unobserve after animation to improve performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with fade-in class
  const fadeInElements = document.querySelectorAll('.fade-in');
  fadeInElements.forEach(element => {
    observer.observe(element);
  });

  // ============================================
  // Form Validation & Enhancement
  // ============================================
  
  const form = document.querySelector('form[name="preposition-lesson"]');
  const submitButton = document.querySelector('.submit-button');
  
  if (form) {
    // Add visual feedback when form fields are filled
    const formInputs = form.querySelectorAll('input[type="text"], input[type="radio"]');
    
    formInputs.forEach(input => {
      input.addEventListener('change', function() {
        // Add a subtle animation when field is filled
        if (this.type === 'text' && this.value.trim() !== '') {
          this.style.borderColor = 'rgba(16, 185, 129, 0.5)';
        }
      });
      
      input.addEventListener('blur', function() {
        if (this.type === 'text' && this.value.trim() === '') {
          this.style.borderColor = 'rgba(99, 102, 241, 0.3)';
        }
      });
    });

    // Submit via AJAX so Netlify receives the form and page does not reload
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const studentName = document.getElementById('student-name').value.trim();
      const classGroup = document.getElementById('class-group').value.trim();
      const radioButtons = form.querySelectorAll('input[type="radio"]:checked');

      if (!studentName || !classGroup) {
        alert('Please fill in your name and class/group before submitting.');
        return;
      }

      if (radioButtons.length < 8) {
        alert('Please answer all questions before submitting.');
        return;
      }

      // Loading state
      submitButton.disabled = true;
      submitButton.style.opacity = '0.7';
      submitButton.style.cursor = 'not-allowed';
      submitButton.querySelector('.submit-text').textContent = 'Sending…';

      var formData = new FormData(form);
      var encoded = new URLSearchParams(formData).toString();
      // Netlify requires form-name in the body; prepend it so it's always present
      var body = (encoded.indexOf('form-name=') === 0 ? encoded : 'form-name=preposition-lesson&' + encoded);

      var submitUrl = form.getAttribute('action') || window.location.pathname || '/';
      if (submitUrl === '' || submitUrl === 'thank-you.html') submitUrl = '/';

      fetch(submitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      })
        .then(function(response) {
          if (response.ok || response.status === 302) return response;
          throw new Error('Submit failed: ' + response.status);
        })
        .then(function() {
          var thankYou = document.getElementById('form-thank-you');
          submitButton.classList.add('hidden');
          document.querySelector('.submit-note').classList.add('hidden');
          thankYou.classList.remove('hidden');
        })
        .catch(function() {
          submitButton.disabled = false;
          submitButton.style.opacity = '1';
          submitButton.style.cursor = 'pointer';
          submitButton.querySelector('.submit-text').textContent = 'Submit Answers';
          alert('Something went wrong. Please try again.');
        });
    });
  }

  // ============================================
  // Answer Button Interactions
  // ============================================
  
  const answerButtons = document.querySelectorAll('.answer-button');
  
  answerButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      if (!this.previousElementSibling.checked) {
        this.style.transform = 'translateY(-4px) scale(1.02)';
      }
    });
    
    button.addEventListener('mouseleave', function() {
      if (!this.previousElementSibling.checked) {
        this.style.transform = 'translateY(0) scale(1)';
      }
    });
  });

  // ============================================
  // Smooth Scroll Enhancement
  // ============================================
  
  // Smooth scroll behavior for better UX
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // Progress Indicator (Optional Enhancement)
  // ============================================
  
  // Track progress through questions
  function updateProgress() {
    const totalQuestions = document.querySelectorAll('.question-card').length;
    const answeredQuestions = document.querySelectorAll('input[type="radio"]:checked').length;
    const progress = (answeredQuestions / totalQuestions) * 100;
    
    // You could add a progress bar here if desired
    // console.log(`Progress: ${progress.toFixed(0)}%`);
  }
  
  // Update progress when answers are selected
  const radioInputs = document.querySelectorAll('input[type="radio"]');
  radioInputs.forEach(input => {
    input.addEventListener('change', updateProgress);
  });
  
  // Initial progress check
  updateProgress();
});

// ============================================
// Header Animation Enhancement
// ============================================

// Add parallax effect to header on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (header) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    header.style.transform = `translateY(${rate}px)`;
  }
});

// ============================================
// Keyboard Navigation Enhancement
// ============================================

// Allow keyboard navigation for radio buttons
document.addEventListener('keydown', function(e) {
  const focusedElement = document.activeElement;
  
  if (focusedElement && focusedElement.type === 'radio') {
    const radioGroup = document.querySelectorAll(`input[name="${focusedElement.name}"]`);
    const currentIndex = Array.from(radioGroup).indexOf(focusedElement);
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % radioGroup.length;
      radioGroup[nextIndex].focus();
      radioGroup[nextIndex].click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + radioGroup.length) % radioGroup.length;
      radioGroup[prevIndex].focus();
      radioGroup[prevIndex].click();
    }
  }
});
