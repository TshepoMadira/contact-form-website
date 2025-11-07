import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";


const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));


const contactForm = document.getElementById('contactForm');
const messageContainer = document.getElementById('messageContainer');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    

    const formData = {
        name: document.getElementById('name').value.trim(),
        surname: document.getElementById('surname').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value.trim(),
        timestamp: serverTimestamp(),
        status: 'new',
        read: false
    };

 
    if (!validateForm(formData)) {
        return;
    }

    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
       
        const docRef = await addDoc(collection(db, 'contacts'), formData);
        
        
        showMessage('Message sent successfully! We\'ll get back to you soon.', 'success');
        
   
        contactForm.reset();
        
       
        console.log('Message saved to Firestore with ID:', docRef.id);
        
    } catch (error) {
        console.error('Error saving message to Firestore:', error);
        showMessage('Sorry, there was an error sending your message. Please try again.', 'error');
    } finally {
        
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});

function validateForm(data) {
    if (!data.name || !data.surname || !data.email || !data.subject || !data.message) {
        showMessage('Please fill in all fields.', 'error');
        return false;
    }

    if (!isValidEmail(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return false;
    }

    if (data.message.length < 10) {
        showMessage('Please write a more detailed message (at least 10 characters).', 'error');
        return false;
    }

    return true;
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function showMessage(text, type) {
    messageContainer.textContent = text;
    messageContainer.className = type;
    messageContainer.style.display = 'block';

    
    setTimeout(() => {
        messageContainer.style.display = 'none';
    }, 5000);
}


async function testFirestoreConnection() {
    try {
        console.log('Testing Firestore connection...');
     
        const testDoc = await addDoc(collection(db, 'test'), {
            test: true,
            timestamp: serverTimestamp()
        });
        console.log('Firestore connection: SUCCESS');
       
    } catch (error) {
        console.warn('Firestore connection: FAILED -', error.message);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    testFirestoreConnection();
});