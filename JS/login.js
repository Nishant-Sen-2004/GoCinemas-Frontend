 // Form Validation
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');

    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();

      if(username === '' || password === ''){
        loginMessage.textContent = 'Please fill all fields!';
        loginMessage.style.color = 'red';
        return;
      }

      // Simple demo validation
      if(username === 'admin' && password === '12345'){
        loginMessage.textContent = 'Login successful!';
        loginMessage.style.color = 'green';
        setTimeout(() => {
          window.location.href = 'home.html';
        }, 1000);
      } else {
        loginMessage.textContent = 'Invalid username or password';
        loginMessage.style.color = 'red';
      }
    });