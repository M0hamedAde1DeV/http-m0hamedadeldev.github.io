// --- 3. Typing and Deleting Text Animation ---

const texts = ["Full Stack Developer", "Backend Specialist", "Software Engineer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter');
const typingSpeed = 100;
const deletingSpeed = 60;
const pauseTime = 1500;

function typeWriter() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        // Deleting effect
        charIndex--;
        typewriterElement.textContent = currentText.substring(0, charIndex);
    } else {
        // Typing effect
        charIndex++;
        typewriterElement.textContent = currentText.substring(0, charIndex);
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentText.length) {
        // Finished typing, now pause and start deleting
        speed = pauseTime;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Finished deleting, move to next text
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        speed = 500; // Small pause before starting next text
    }

    setTimeout(typeWriter, speed);
}

// Start the animation when the script loads
document.addEventListener('DOMContentLoaded', typeWriter);


// --- 6. Interactive Bot Functionality ---

const botIcon = document.getElementById('bot-icon');
const chatBox = document.getElementById('chat-box');
const startButton = document.getElementById('start-button');
const chatBody = document.getElementById('chat-body');

// On Bot Click: Toggle Chat Box
botIcon.addEventListener('click', () => {
    chatBox.classList.toggle('open');
});

// On Start Button Click: Display Contact Info
startButton.addEventListener('click', () => {
    // Clear the current content
    chatBody.innerHTML = ''; 
    
    // Display contact info
    const contactHTML = `
        <p>I'd love to connect! Here is my professional contact:</p>
        <p>
            <strong>Email:</strong> 
            <a href="mailto:alsaker804@gmail.com" style="color: var(--color-cyan); text-decoration: none;">alsaker804@gmail.com</a>
        </p>
        <p style="margin-top: 20px;">Thank you for reaching out!</p>
    `;
    
    chatBody.innerHTML = contactHTML;
});