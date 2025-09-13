// Script for Intelligent Campus Information System

// Navigation
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');

            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(link => link.classList.remove('active'));

            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            this.classList.add('active');

            // Load content for non-chatbot sections
            if (sectionId !== 'chatbot') {
                loadSectionContent(sectionId);
            }
        });
    });

    // Initialize chatbot
    initChatbot();

    // Load initial content
    loadSectionContent('academic');
    loadSectionContent('facilities');
    loadSectionContent('events');
});

// Load content for sections
function loadSectionContent(sectionId) {
    const contentDiv = document.getElementById(sectionId + '-content');

    if (sectionId === 'academic') {
        contentDiv.innerHTML = '<ul>' +
            academicSchedules.map(schedule =>
                `<li><strong>${schedule.day}:</strong> ${schedule.classes.join(', ')}</li>`
            ).join('') + '</ul>';
    } else if (sectionId === 'facilities') {
        contentDiv.innerHTML = '<ul>' +
            Object.entries(facilityTimings).map(([facility, timing]) =>
                `<li><strong>${facility}:</strong> ${timing}</li>`
            ).join('') + '</ul>';
    } else if (sectionId === 'events') {
        contentDiv.innerHTML = '<ul>' +
            campusEvents.map(event =>
                `<li><strong>${event.date}:</strong> ${event.event}</li>`
            ).join('') + '</ul>';
    }
}

// Chatbot functionality
function initChatbot() {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (message) {
            addMessage('user', message);
            processQuery(message);
            chatInput.value = '';
        }
    });

    // Add initial bot message
    addMessage('bot', 'Hello! I\'m your campus assistant. How can I help you today?');
}

function addMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ' + sender;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function processQuery(query) {
    const lowerQuery = query.toLowerCase();
    let response = 'I\'m sorry, I didn\'t understand that. Please try asking about academic schedules, facility timings, campus events, dining services, library resources, or administrative procedures.';

    if (lowerQuery.includes('schedule') || lowerQuery.includes('class')) {
        response = 'Here are the academic schedules: ' +
            academicSchedules.map(s => `${s.day}: ${s.classes.join(', ')}`).join('; ');
    } else if (lowerQuery.includes('facility') || lowerQuery.includes('timing') || lowerQuery.includes('open')) {
        response = 'Facility timings: ' +
            Object.entries(facilityTimings).map(([f, t]) => `${f}: ${t}`).join('; ');
    } else if (lowerQuery.includes('event')) {
        response = 'Upcoming campus events: ' +
            campusEvents.map(e => `${e.date}: ${e.event}`).join('; ');
    } else if (lowerQuery.includes('dining') || lowerQuery.includes('food')) {
        response = commonQueries.dining;
    } else if (lowerQuery.includes('library') || lowerQuery.includes('book')) {
        response = commonQueries.library;
    } else if (lowerQuery.includes('administrative') || lowerQuery.includes('procedure') || lowerQuery.includes('admin')) {
        response = commonQueries.administrative;
    }

    setTimeout(() => addMessage('bot', response), 500); // Simulate typing delay
}
