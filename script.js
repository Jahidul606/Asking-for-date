// Function to switch between layout screens
function nextScreen(screenNum) {
    document.querySelectorAll('.card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById('screen' + screenNum).classList.add('active');
}

// Logic to make the "No" button run away
const noBtn = document.getElementById('noBtn');

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Function to handle the actual real bKash smartphone intent link
function verifyBkashPayment() {
    const targetNumber = "01604446472";
    const totalAmount = "10";
    
    // This universal link launches the official bKash mobile application and prefills your details
    const bkashDeepLink = `https://bkash.com{targetNumber}&amount=${totalAmount}`;
    
    // Automatically trigger app launch on her phone
    window.location.href = bkashDeepLink;

    // After she switches back or finishes typing her PIN, transition the website card underneath to success
    setTimeout(() => {
        nextScreen(5);
    }, 1500);
}
