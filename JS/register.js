 // Form Validation
    const registerForm = document.getElementById('registerForm');
    const registerMessage = document.getElementById('registerMessage');

    registerForm.addEventListener('submit', function(e){
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();

      if(!fullName || !username || !email || !password || !confirmPassword){
        registerMessage.textContent = 'Please fill all fields!';
        registerMessage.style.color = 'red';
        return;
      }

      if(password !== confirmPassword){
        registerMessage.textContent = 'Passwords do not match!';
        registerMessage.style.color = 'red';
        return;
      }

      registerMessage.textContent = 'Registration successful!';
      registerMessage.style.color = 'green';
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1000);
    });