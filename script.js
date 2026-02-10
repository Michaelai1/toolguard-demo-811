// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initializeModal();
    initializeForm();
    initializeToggleButtons();
    setDefaultStrikeTime();
});

// Modal Functions
function initializeModal() {
    const reportStrikeBtn = document.getElementById('reportStrikeBtn');
    const strikeModal = document.getElementById('strikeModal');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');

    // Open modal
    if (reportStrikeBtn) {
        reportStrikeBtn.addEventListener('click', function() {
            strikeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close modal
    function closeModalFunc() {
        strikeModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModalFunc);
    }

    // Close on overlay click
    if (strikeModal) {
        strikeModal.addEventListener('click', function(e) {
            if (e.target === strikeModal) {
                closeModalFunc();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && strikeModal.classList.contains('active')) {
            closeModalFunc();
        }
    });
}

// Form Functions
function initializeForm() {
    const strikeForm = document.getElementById('strikeForm');
    const markingToggle = document.querySelectorAll('.toggle-btn[data-value]');
    const markingAlert = document.getElementById('markingAlert');

    // Handle form submission
    if (strikeForm) {
        strikeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateForm()) {
                // Show success message
                showSuccessMessage();
                
                // Close modal
                const strikeModal = document.getElementById('strikeModal');
                strikeModal.classList.remove('active');
                document.body.style.overflow = '';
                
                // Reset form
                strikeForm.reset();
                resetToggleButtons();
                if (markingAlert) {
                    markingAlert.classList.remove('hidden');
                }
                
                // In a real application, you would send the data to a server here
                console.log('Strike report submitted:', {
                    ticketNumber: document.getElementById('ticketNumber').value,
                    utilityType: document.getElementById('utilityType').value,
                    strikeTime: document.getElementById('strikeTime').value,
                    markingsAccurate: getMarkingsAccurateValue(),
                    rootCause: document.getElementById('rootCause').value,
                    notes: document.getElementById('notes').value
                });
            }
        });
    }

    // Handle marking accuracy toggle
    if (markingToggle.length > 0) {
        markingToggle.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all toggle buttons
                markingToggle.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show/hide alert based on selection
                if (markingAlert) {
                    if (this.dataset.value === 'no') {
                        markingAlert.classList.remove('hidden');
                    } else {
                        markingAlert.classList.add('hidden');
                    }
                }
            });
        });
    }
}

// Toggle Button Functions
function initializeToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // If this is part of a toggle group, handle it
            const toggleGroup = this.closest('.toggle-group');
            if (toggleGroup) {
                const groupButtons = toggleGroup.querySelectorAll('.toggle-btn');
                groupButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

function resetToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    // Set default to "No"
    const noButton = document.querySelector('.toggle-btn[data-value="no"]');
    if (noButton) {
        noButton.classList.add('active');
    }
}

function getMarkingsAccurateValue() {
    const activeToggle = document.querySelector('.toggle-btn.active[data-value]');
    return activeToggle ? activeToggle.dataset.value : 'no';
}

// Form Validation
function validateForm() {
    const ticketNumber = document.getElementById('ticketNumber');
    const utilityType = document.getElementById('utilityType');
    const strikeTime = document.getElementById('strikeTime');
    const rootCause = document.getElementById('rootCause');
    const photos = document.getElementById('photos');

    let isValid = true;

    // Reset previous error states
    [ticketNumber, utilityType, strikeTime, rootCause, photos].forEach(field => {
        if (field) {
            field.style.borderColor = '#1f1f1f';
        }
    });

    // Validate ticket number
    if (!ticketNumber || !ticketNumber.value) {
        if (ticketNumber) {
            ticketNumber.style.borderColor = '#f87171';
        }
        isValid = false;
    }

    // Validate utility type
    if (!utilityType || !utilityType.value) {
        if (utilityType) {
            utilityType.style.borderColor = '#f87171';
        }
        isValid = false;
    }

    // Validate strike time
    if (!strikeTime || !strikeTime.value) {
        if (strikeTime) {
            strikeTime.style.borderColor = '#f87171';
        }
        isValid = false;
    }

    // Validate root cause
    if (!rootCause || !rootCause.value) {
        if (rootCause) {
            rootCause.style.borderColor = '#f87171';
        }
        isValid = false;
    }

    // Validate photos
    if (!photos || !photos.files || photos.files.length === 0) {
        if (photos) {
            photos.style.borderColor = '#f87171';
        }
        isValid = false;
    }

    return isValid;
}

// Success Message
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.add('show');
        
        // Hide after 5 seconds
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 5000);
    }
}

// Set default strike time to current time
function setDefaultStrikeTime() {
    const strikeTimeInput = document.getElementById('strikeTime');
    if (strikeTimeInput) {
        const now = new Date();
        // Format as YYYY-MM-DDTHH:mm
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        strikeTimeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
    }
}

// Utility function to format time remaining
function formatTimeRemaining(hours) {
    if (hours < 1) {
        const minutes = Math.floor(hours * 60);
        return `${minutes}m`;
    } else if (hours < 24) {
        return `${Math.floor(hours)}h`;
    } else {
        const days = Math.floor(hours / 24);
        return `${days}d`;
    }
}

// Auto-refresh ticket status (placeholder for future implementation)
function refreshTicketStatus(ticketId) {
    console.log('Refreshing status for ticket:', ticketId);
    // In a real application, this would make an API call to check ticket status
}

// Add click handlers for refresh buttons
document.addEventListener('DOMContentLoaded', function() {
    const refreshButtons = document.querySelectorAll('.btn-action');
    refreshButtons.forEach(btn => {
        if (btn.textContent.includes('Refresh')) {
            btn.addEventListener('click', function() {
                // Get ticket number from the row
                const row = this.closest('tr');
                const ticketNumber = row.querySelector('.ticket-number')?.textContent;
                if (ticketNumber) {
                    refreshTicketStatus(ticketNumber);
                    // Show a brief loading state
                    const originalText = this.textContent;
                    this.textContent = 'Refreshing...';
                    this.disabled = true;
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.disabled = false;
                    }, 1500);
                }
            });
        }
    });
});
