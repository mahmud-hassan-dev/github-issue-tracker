
const DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
}

if (document.getElementById('loginForm')) {
    
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        window.location.href = 'index.html';
    }
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        
        if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
            // localStorage.setItem('isLoggedIn', 'true');
            // localStorage.setItem('username', username);
            
            errorMessage.classList.add('hidden');
            
            window.location.href = 'index.html';
            
        } else {
            errorText.textContent = 'Invalid username or password!';
            errorMessage.classList.remove('hidden');
            
            document.getElementById('password').value = '';
            
            setTimeout(() => {
                errorMessage.classList.add('hidden');
            }, 3000);
        }
    });
}
