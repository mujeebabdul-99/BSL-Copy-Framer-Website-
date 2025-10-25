// Brevo API Integration
// Handles contact form, hand carry form, and newsletter form submissions

// API Configuration
const BREVO_CONFIG = {
    apiKey: 'xxx',
    baseUrl: 'https://api.brevo.com/v3',
    headers: {
        'accept': 'application/json',
        'api-key': 'xxx',
        'content-type': 'application/json'
    },
    lists: {
        general: 2,      // "Générale" list
        handCarry: 5     // "Hand Carry" list
    },
    testMode: true  // Set to false for production
};

// Utility Functions
function showLoadingState(button, isLoading = true) {
    if (isLoading) {
        // Store original content if not already stored
        if (!button.dataset.originalContent) {
            button.dataset.originalContent = button.innerHTML;
        }
        button.disabled = true;
        button.style.opacity = '0.7';
        button.innerHTML = '<span>⏳ Sending...</span>';
    } else {
        button.disabled = false;
        button.style.opacity = '1';
        // Restore original content
        if (button.dataset.originalContent) {
            button.innerHTML = button.dataset.originalContent;
        }
    }
}

function showMessage(element, message, type = 'success') {
    // Remove existing messages
    const existingMessage = element.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create new message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.style.cssText = `
        padding: 12px 16px;
        margin-top: 12px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        ${type === 'success' 
            ? 'background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0;' 
            : 'background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;'
        }
    `;
    messageEl.textContent = message;
    
    element.appendChild(messageEl);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.remove();
        }
    }, 5000);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateRequired(value) {
    return value && value.trim().length > 0;
}

// Brevo API Functions
async function addContactToBrevo(email, attributes = {}, listId) {
    console.log('🔄 Adding contact to Brevo...', { email, attributes, listId });
    
    const payload = {
        email: email,
        attributes: attributes,
        listIds: [listId],
        updateEnabled: true
    };
    
    console.log('📤 Payload:', payload);
    
    // Test mode - simulate API call
    if (BREVO_CONFIG.testMode) {
        console.log('🧪 TEST MODE: Simulating API call...');
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
        console.log('✅ TEST MODE: Contact would be added successfully');
        return { id: 'test_' + Date.now(), email: email };
    }
    
    try {
        const response = await fetch(`${BREVO_CONFIG.baseUrl}/contacts`, {
            method: 'POST',
            headers: BREVO_CONFIG.headers,
            body: JSON.stringify(payload)
        });
        
        console.log('📥 Response status:', response.status);
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error('❌ Brevo API Error:', errorData);
            throw new Error(`API Error: ${response.status} - ${errorData.message || 'Unknown error'}`);
        }
        
        const result = await response.json();
        console.log('✅ Contact added successfully:', result);
        return result;
        
    } catch (error) {
        console.error('❌ Failed to add contact:', error);
        throw error;
    }
}

async function sendInternalNotification(firstName, lastName, email, message) {
    console.log('📧 Sending internal notification...');
    
    const payload = {
        sender: { 
            email: "noreply@bslogistics.com", 
            name: "BSL Website" 
        },
        to: [{ 
            email: "contact@bslogistics.com", 
            name: "BSL Team" 
        }],
        subject: "New Contact Form Submission",
        htmlContent: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1f2937;">New Contact Form Submission</h2>
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong></p>
                    <div style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #3B82F6;">
                        ${message.replace(/\n/g, '<br>')}
                    </div>
                </div>
                <p style="color: #6b7280; font-size: 14px;">This message was sent from the BSL website contact form.</p>
            </div>
        `
    };
    
    console.log('📤 Notification payload:', payload);
    
    // Test mode - simulate API call
    if (BREVO_CONFIG.testMode) {
        console.log('🧪 TEST MODE: Simulating notification...');
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        console.log('✅ TEST MODE: Notification would be sent successfully');
        return { messageId: 'test_notification_' + Date.now() };
    }
    
    try {
        const response = await fetch(`${BREVO_CONFIG.baseUrl}/smtp/email`, {
            method: 'POST',
            headers: BREVO_CONFIG.headers,
            body: JSON.stringify(payload)
        });
        
        console.log('📥 Notification response status:', response.status);
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error('❌ Notification Error:', errorData);
            throw new Error(`Notification Error: ${response.status} - ${errorData.message || 'Unknown error'}`);
        }
        
        const result = await response.json();
        console.log('✅ Notification sent successfully:', result);
        return result;
        
    } catch (error) {
        console.error('❌ Failed to send notification:', error);
        throw error;
    }
}

// Form Handlers
async function handleContactForm(event) {
    event.preventDefault();
    console.log('📝 Handling contact form submission...');
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const message = formData.get('message');
    
    console.log('📋 Form data:', { firstName, lastName, email, message });
    
    // Validation
    if (!validateRequired(firstName)) {
        showMessage(form, 'Veuillez entrer votre prénom.', 'error');
        return;
    }
    
    if (!validateRequired(lastName)) {
        showMessage(form, 'Veuillez entrer votre nom.', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showMessage(form, 'Veuillez entrer une adresse email valide.', 'error');
        return;
    }
    
    if (!validateRequired(message)) {
        showMessage(form, 'Veuillez entrer votre message.', 'error');
        return;
    }
    
    showLoadingState(submitButton, true);
    
    try {
        // Add contact to Brevo
        await addContactToBrevo(email, {
            FIRSTNAME: firstName,
            LASTNAME: lastName,
            MESSAGE: message
        }, BREVO_CONFIG.lists.general);
        
        // Send internal notification
        await sendInternalNotification(firstName, lastName, email, message);
        
        // Show success message
        showMessage(form, 'Votre message a été envoyé avec succès. Notre équipe vous répondra bientôt.', 'success');
        
        // Reset form
        form.reset();
        
        console.log('✅ Contact form processed successfully');
        
    } catch (error) {
        console.error('❌ Contact form error:', error);
        showMessage(form, 'Désolé, une erreur s\'est produite lors de l\'envoi de votre message. Veuillez réessayer plus tard.', 'error');
    } finally {
        showLoadingState(submitButton, false);
    }
}

async function handleHandCarryForm(event) {
    event.preventDefault();
    console.log('✈️ Handling hand carry form submission...');
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    console.log('📋 Hand carry email:', email);
    
    // Validation
    if (!validateEmail(email)) {
        showMessage(form, 'Veuillez entrer une adresse email valide.', 'error');
        return;
    }
    
    showLoadingState(submitButton, true);
    
    try {
        // Add email to Hand Carry list
        await addContactToBrevo(email, {}, BREVO_CONFIG.lists.handCarry);
        
        // Show success message
        showMessage(form, 'Abonnement confirmé.', 'success');
        
        // Reset form
        form.reset();
        
        console.log('✅ Hand carry form processed successfully');
        
    } catch (error) {
        console.error('❌ Hand carry form error:', error);
        showMessage(form, 'Désolé, une erreur s\'est produite avec votre abonnement. Veuillez réessayer plus tard.', 'error');
    } finally {
        showLoadingState(submitButton, false);
    }
}

async function handleNewsletterForm(event) {
    event.preventDefault();
    console.log('📰 Handling newsletter form submission...');
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    console.log('📋 Newsletter email:', email);
    
    // Validation
    if (!validateEmail(email)) {
        showMessage(form, 'Veuillez entrer une adresse email valide.', 'error');
        return;
    }
    
    showLoadingState(submitButton, true);
    
    try {
        // Add email to Hand Carry list (same as hand carry)
        await addContactToBrevo(email, {}, BREVO_CONFIG.lists.handCarry);
        
        // Show success message
        showMessage(form, 'Abonnement confirmé.', 'success');
        
        // Reset form
        form.reset();
        
        console.log('✅ Newsletter form processed successfully');
        
    } catch (error) {
        console.error('❌ Newsletter form error:', error);
        showMessage(form, 'Désolé, une erreur s\'est produite avec votre abonnement. Veuillez réessayer plus tard.', 'error');
    } finally {
        showLoadingState(submitButton, false);
    }
}

// Initialize Brevo Integration
function initBrevoIntegration() {
    console.log('🚀 Initializing Brevo API integration...');
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        console.log('📝 Found contact form');
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Hand carry form
    const handCarryForm = document.querySelector('.hand-carry-form');
    if (handCarryForm) {
        console.log('✈️ Found hand carry form');
        handCarryForm.addEventListener('submit', handleHandCarryForm);
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        console.log('📰 Found newsletter form');
        newsletterForm.addEventListener('submit', handleNewsletterForm);
    }
    
    console.log('✅ Brevo integration initialized');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM loaded, initializing Brevo...');
    initBrevoIntegration();
});

// Export for testing
window.BrevoAPI = {
    addContactToBrevo,
    sendInternalNotification,
    handleContactForm,
    handleHandCarryForm,
    handleNewsletterForm
};
