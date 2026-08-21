// Function to switch between pages
function nextScreen(screenNum) {
    // Hide all screens
    document.querySelectorAll('.card').forEach(card => {
        card.classList.remove('active');
    });
    // Show the requested screen
    document.getElementById('screen' + screenNum).classList.add('active');
}

// Logic to make the "No" button run away
const noBtn = document.getElementById('noBtn');

function moveButton() {
    // Calculate random position limits based on screen size
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

// Move button when mouse moves over it (for Computers)
noBtn.addEventListener('mouseover', moveButton);

// Move button when tapped (for Mobile Phones)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevents accidental clicking
    moveButton();
});
