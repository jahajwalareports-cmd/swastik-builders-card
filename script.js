// VCard Download Function
function downloadVCard() {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Harish Bansal
ORG:Swastik Group
TITLE:Founder & CEO
TEL;TYPE=CELL:+919876039888
EMAIL:swastikbuilders2@gmail.com
URL:www.sharmaboutique.com
ADR:;;Moar Road, Rampura Phul;Bathinda;Punjab;;India
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Harish_Bansal_Contact.vcf';
    link.click();
    window.URL.revokeObjectURL(url);
    
    // Success message
    showMessage('✅ Contact saved successfully!');
}

// Share Function
function shareCard() {
    const shareData = {
        title: 'Harish Bansal - Swastik Group',
        text: 'Check out my digital business card! Connect with me on WhatsApp or save my contact.',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => {
                showMessage('✅ Card shared successfully!');
            })
            .catch((error) => {
                console.log('Share cancelled or failed:', error);
                copyToClipboard();
            });
    } else {
        // Fallback: Copy link to clipboard
        copyToClipboard();
    }
}

// Copy link to clipboard
function copyToClipboard() {
    const url = window.location.href;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url)
            .then(() => {
                showMessage('📋 Link copied! Ab share kar sakte ho');
            })
            .catch(() => {
                fallbackCopy(url);
            });
    } else {
        fallbackCopy(url);
    }
}

// Fallback copy method
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showMessage('📋 Link copied! Ab share kar sakte ho');
    } catch (err) {
        showMessage('❌ Copy failed. Please try again.');
    }
    
    document.body.removeChild(textArea);
}

// Show message popup
function showMessage(message) {
    // Remove existing message if any
    const existingMsg = document.querySelector('.toast-message');
    if (existingMsg) {
        existingMsg.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #2d3748;
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideDown 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
    }
`;
document.head.appendChild(style);

// Add click tracking (optional)
document.addEventListener('DOMContentLoaded', function() {
    // Track button clicks
    document.querySelectorAll('.btn, .social-btn').forEach(button => {
        button.addEventListener('click', function() {
            console.log('Button clicked:', this.textContent);
        });
    });
});