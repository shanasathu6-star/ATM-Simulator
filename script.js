// ATM State
const CORRECT_PIN = '1234';
let balance = 1000.00;
let currentPin = '';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showScreen('loginScreen');
    updateBalanceDisplay();
});

// Screen Management
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
    
    // Clear messages when switching screens
    clearAllMessages();
    
    // Update balance display when showing balance screen
    if (screenId === 'balanceScreen') {
        document.getElementById('currentBalance').textContent = balance.toFixed(2);
    }
}

// PIN Functions
function addDigit(digit) {
    if (currentPin.length < 4) {
        currentPin += digit;
        document.getElementById('pinInput').value = currentPin;
    }
}

function clearPin() {
    currentPin = '';
    document.getElementById('pinInput').value = '';
    clearMessage('loginMessage');
}

function login() {
    const messageDiv = document.getElementById('loginMessage');
    
    if (currentPin === CORRECT_PIN) {
        showMessage('loginMessage', 'LOGIN SUCCESSFUL!', 'success');
        setTimeout(() => {
            showScreen('mainMenuScreen');
            clearPin();
        }, 1000);
    } else {
        showMessage('loginMessage', 'INVALID PIN! PLEASE TRY AGAIN.', 'error');
        clearPin();
    }
}

function logout() {
    showScreen('loginScreen');
    clearPin();
}

// Balance Functions
function updateBalanceDisplay() {
    document.getElementById('balanceDisplay').textContent = balance.toFixed(2);
}

// Transaction Functions
function deposit() {
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const messageDiv = document.getElementById('depositMessage');
    
    if (isNaN(amount) || amount <= 0) {
        showMessage('depositMessage', 'PLEASE ENTER A VALID AMOUNT GREATER THAN 0', 'error');
        return;
    }
    
    balance += amount;
    updateBalanceDisplay();
    showMessage('depositMessage', `SUCCESSFULLY DEPOSITED Rs.${amount.toFixed(2)}`, 'success');
    document.getElementById('depositAmount').value = '';
    
    setTimeout(() => {
        showScreen('mainMenuScreen');
    }, 2000);
}

function withdraw() {
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const messageDiv = document.getElementById('withdrawMessage');
    
    if (isNaN(amount) || amount <= 0) {
        showMessage('withdrawMessage', 'PLEASE ENTER A VALID AMOUNT GREATER THAN 0', 'error');
        return;
    }
    
    if (amount > balance) {
        showMessage('withdrawMessage', 'INSUFFICIENT FUNDS!', 'error');
        return;
    }
    
    balance -= amount;
    updateBalanceDisplay();
    showMessage('withdrawMessage', `SUCCESSFULLY WITHDREW Rs.${amount.toFixed(2)}`, 'success');
    document.getElementById('withdrawAmount').value = '';
    
    setTimeout(() => {
        showScreen('mainMenuScreen');
    }, 2000);
}

// Message Functions
function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.innerHTML = `<div class="message ${type}">${message}</div>`;
}

function clearMessage(elementId) {
    document.getElementById(elementId).innerHTML = '';
}

function clearAllMessages() {
    const messageElements = ['loginMessage', 'depositMessage', 'withdrawMessage'];
    messageElements.forEach(id => clearMessage(id));
}

// Keyboard support for PIN input
document.getElementById('pinInput').addEventListener('input', function(e) {
    currentPin = e.target.value.replace(/\D/g, '').slice(0, 4);
    e.target.value = currentPin;
});

// Enter key support for login
document.getElementById('pinInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        login();
    }
});

// Enter key support for deposit
document.getElementById('depositAmount').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        deposit();
    }
});

// Enter key support for withdraw
document.getElementById('withdrawAmount').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        withdraw();
    }
});
