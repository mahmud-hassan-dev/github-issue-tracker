
const DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function logout() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('username');
    window.location.href = 'login.html';
}

if (document.getElementById('loginForm')) {
    // Check if already logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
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
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', username);
            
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
