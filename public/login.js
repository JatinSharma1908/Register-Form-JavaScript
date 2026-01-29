document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    messageDiv.className = 'message';
    messageDiv.textContent = '';
    
    if (!username || !password) {
        showMessage('Username and password are required!', 'error');
        return;
    }
    
    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage(data.message, 'success');
            localStorage.setItem('username', username);
            
            setTimeout(() => {
                window.location.href = '/home';
            }, 1000);

        } else {
            showMessage(data.message || 'Login failed. Please try again.', 'error');
        }
        
    } catch (error) {
        console.error('Error:', error);
        showMessage('An error occurred. Please try again later.', 'error');
    }
});

function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}