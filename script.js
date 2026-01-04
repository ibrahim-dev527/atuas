// ============================================
// ATUAS WEBSITE JAVASCRIPT
// Association of Technical University Accounting Students
// ============================================

// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const dropdownItems = document.querySelectorAll('.has-dropdown');

    // Toggle mobile menu on hamburger click
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Handle dropdown menus on mobile
    dropdownItems.forEach(item => {
        const link = item.querySelector('a');
        
        link.addEventListener('click', function(e) {
            // Only prevent default and toggle on mobile
            if (window.innerWidth <= 968) {
                e.preventDefault();
                
                // Close other open dropdowns
                dropdownItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                item.classList.toggle('active');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 968) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Remove active class from mobile dropdowns
            dropdownItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
});

// ============================================
// HERO IMAGE SLIDER FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    // Only run if slides exist (on home page)
    if (slides.length > 0) {
        // Function to show a specific slide
        function showSlide(index) {
            // Remove active class from all slides and dots
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Add active class to current slide and dot
            slides[index].classList.add('active');
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        }

        // Function to go to next slide
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        // Function to go to previous slide
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        // Auto-advance slides every 5 seconds
        function startSlideshow() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        // Stop auto-advance
        function stopSlideshow() {
            clearInterval(slideInterval);
        }

        // Click event for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                stopSlideshow();
                currentSlide = index;
                showSlide(currentSlide);
                startSlideshow();
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                stopSlideshow();
                prevSlide();
                startSlideshow();
            } else if (e.key === 'ArrowRight') {
                stopSlideshow();
                nextSlide();
                startSlideshow();
            }
        });

        // Pause on hover
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', stopSlideshow);
            heroSection.addEventListener('mouseleave', startSlideshow);
        }

        // Start the slideshow
        startSlideshow();
    }
});

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links
            if (href && href !== '#' && href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    // Close mobile menu if open
                    const hamburger = document.getElementById('hamburger');
                    const navMenu = document.getElementById('navMenu');
                    if (hamburger && navMenu) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                    
                    // Smooth scroll to target
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// ============================================
// CONTACT FORM SUBMISSION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Here you would normally send the data to your server
            // For now, we'll just show a success message
            console.log('Form submitted:', data);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
            
            // In a real implementation, you would do something like:
            /*
            fetch('your-server-endpoint.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            })
            .catch(error => {
                alert('Sorry, there was an error sending your message. Please try again.');
                console.error('Error:', error);
            });
            */
        });
    }
});

// ============================================
// SCROLL TO TOP BUTTON (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #C41E3A, #FFB81C);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        z-index: 999;
        transition: all 0.3s;
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'flex';
        } else {
            scrollButton.style.display = 'none';
        }
    });
    
    // Scroll to top when clicked
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    scrollButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ============================================
// LAZY LOADING IMAGES (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// ============================================
// ANIMATION ON SCROLL (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Add animation to cards and sections
    const animatedElements = document.querySelectorAll('.program-card, .lecturer-card, .news-card, .event-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// ACTIVE PAGE HIGHLIGHT
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const currentLocation = window.location.pathname;
    const menuLinks = document.querySelectorAll('.nav-menu a');
    
    menuLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        
        if (currentLocation === linkPath) {
            link.classList.add('active');
        }
    });
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c ATUAS Website ', 'background: linear-gradient(135deg, #C41E3A, #FFB81C); color: white; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%c Association of Technical University Accounting Students ', 'color: #C41E3A; font-size: 14px;');
console.log('%c Website developed for ATUAS ', 'color: #666; font-size: 12px;');






// ============================================
// ATUAS CHATBOT FUNCTIONALITY
// Add this to the bottom of your script.js file
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotBody = document.getElementById('chatbotBody');
    const chatbotFooter = document.getElementById('chatbotFooter');
    
    let userName = '';
    let userContact = '';
    let chatStarted = false;

    // FAQ Data with answers and links
    const faqData = [
        {
            question: "How do I become an ATUAS member?",
            icon: "fa-user-plus",
            answer: "To become an ATUAS member, you need to: 1) Be enrolled in an accounting program at a technical university, 2) Complete the membership registration form, 3) Pay the annual membership dues. Membership gives you access to all our resources, workshops, and networking events.",
            link: {
                text: "Download Membership Form",
                url: "students.html#downloads"
            }
        },
        {
            question: "What are the membership fees?",
            icon: "fa-money-bill-wave",
            answer: "The annual ATUAS membership fee is GHS 50 for regular members. This fee covers access to study materials, workshops, career fairs, and all association events throughout the academic year. Renewal members receive a 10% discount.",
            link: {
                text: "View Payment Details",
                url: "contact.html"
            }
        },
        {
            question: "When are the examination timetables released?",
            icon: "fa-calendar-check",
            answer: "Examination timetables are typically released 4-6 weeks before the start of exams each semester. You can download the latest timetables from our website, and we also send notifications to all members via email and WhatsApp.",
            link: {
                text: "View Current Timetables",
                url: "academics.html#timetables"
            }
        },
        {
            question: "How can I access study materials and past questions?",
            icon: "fa-book",
            answer: "All ATUAS members have free access to study materials, lecture notes, and past examination questions. You can download them from the Student Resources section. Materials are organized by level and course.",
            link: {
                text: "Go to Resources",
                url: "students.html#resources"
            }
        },
        {
            question: "What professional workshops do you offer?",
            icon: "fa-chalkboard-teacher",
            answer: "ATUAS organizes regular workshops on topics like IFRS, taxation, auditing, accounting software (QuickBooks, Sage), and professional exam preparation (ACCA, ICAG, CPA). Check our events calendar for upcoming workshops.",
            link: {
                text: "View Upcoming Events",
                url: "media.html#events"
            }
        },
        {
            question: "How can I get internship opportunities?",
            icon: "fa-briefcase",
            answer: "ATUAS partners with leading accounting firms and companies to provide internship opportunities. We host an annual career fair, send internship announcements to members, and maintain a database of available positions.",
            link: {
                text: "View Career Opportunities",
                url: "students.html#notices"
            }
        },
        {
            question: "Who are the ATUAS executives?",
            icon: "fa-users",
            answer: "Our current executive team includes the President, Vice President, General Secretary, Financial Secretary, Organizing Secretary, and Public Relations Officer. Each executive is dedicated to serving our members and advancing the association's mission.",
            link: {
                text: "Meet Our Leaders",
                url: "people.html#leaders"
            }
        },
        {
            question: "How can I contact the association?",
            icon: "fa-envelope",
            answer: "You can contact ATUAS through: Email: info@atuas.edu.gh, Phone: +233 123 456 789, WhatsApp: +233 987 654 321. Our office is located at Building B, Technical University Campus. Office hours: Monday - Friday, 8:00 AM - 5:00 PM.",
            link: {
                text: "Visit Contact Page",
                url: "contact.html"
            }
        },
        {
            question: "When is the next career fair?",
            icon: "fa-building",
            answer: "The ATUAS Career Fair 2026 is scheduled for February 10-11, 2026. Top accounting firms including the Big Four (Deloitte, PwC, EY, KPMG) and other major employers will be present offering internships and job opportunities.",
            link: {
                text: "Career Fair Details",
                url: "media.html#events"
            }
        },
        {
            question: "What accounting programs are available?",
            icon: "fa-graduation-cap",
            answer: "We support students in HND Accounting, BTech Accounting, and those pursuing professional certifications like ACCA, ICAG, CIMA, and CPA. Our programs cover all aspects of accounting education and professional development.",
            link: {
                text: "View Academic Programs",
                url: "academics.html#programs"
            }
        }
    ];

    // Open chatbot
    if (chatbotButton) {
        chatbotButton.addEventListener('click', function() {
            chatbotWindow.classList.add('active');
            chatbotButton.style.display = 'none';
            
            if (!chatStarted) {
                initializeChat();
            }
        });
    }

    // Close chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            chatbotWindow.classList.remove('active');
            chatbotButton.style.display = 'flex';
        });
    }

    // Initialize chat with contact form
    function initializeChat() {
        chatStarted = true;
        
        setTimeout(() => {
            addBotMessage("To get started, I'll need a few details from you. Please provide your name and contact information.");
        }, 800);
        
        setTimeout(() => {
            showContactForm();
        }, 1500);
    }

    // Show contact form
    function showContactForm() {
        const formHTML = `
            <form class="chat-form" id="chatContactForm">
                <div class="chat-form-group">
                    <label for="chatName">Your Name *</label>
                    <input type="text" id="chatName" required placeholder="Enter your full name">
                </div>
                <div class="chat-form-group">
                    <label for="chatEmail">Email Address</label>
                    <input type="email" id="chatEmail" placeholder="your.email@example.com">
                </div>
                <div class="chat-form-group">
                    <label for="chatPhone">Phone Number</label>
                    <input type="tel" id="chatPhone" placeholder="+233 XXX XXX XXX">
                </div>
                <button type="submit" class="chat-submit-btn">
                    <i class="fas fa-check"></i> Continue
                </button>
            </form>
        `;
        
        chatbotFooter.innerHTML = formHTML;
        
        // Handle form submission
        const contactForm = document.getElementById('chatContactForm');
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmission();
        });
    }

    // Handle contact form submission
    function handleContactSubmission() {
        const nameInput = document.getElementById('chatName');
        const emailInput = document.getElementById('chatEmail');
        const phoneInput = document.getElementById('chatPhone');
        
        userName = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        
        if (!userName) {
            alert('Please enter your name');
            return;
        }
        
        if (!email && !phone) {
            alert('Please provide either an email or phone number');
            return;
        }
        
        userContact = email || phone;
        
        // Add user message
        addUserMessage(`Name: ${userName}\nContact: ${userContact}`);
        
        // Clear footer temporarily
        chatbotFooter.innerHTML = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Bot response
        setTimeout(() => {
            removeTypingIndicator();
            addBotMessage(`Great to meet you, ${userName}! 😊 I'm ready to help you. Here are some commonly asked questions. Click on any question to get an instant answer:`);
            
            setTimeout(() => {
                showFAQButtons();
            }, 500);
        }, 2000);
    }

    // Show FAQ buttons
    function showFAQButtons() {
        const faqHTML = `
            <div class="faq-buttons" id="faqButtons">
                ${faqData.map((faq, index) => `
                    <button class="faq-button" data-index="${index}">
                        <i class="fas ${faq.icon}"></i>
                        <span>${faq.question}</span>
                    </button>
                `).join('')}
            </div>
        `;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                ${faqHTML}
            </div>
        `;
        
        chatbotBody.appendChild(messageDiv);
        scrollToBottom();
        
        // Add click handlers to FAQ buttons
        const faqButtons = document.querySelectorAll('.faq-button');
        faqButtons.forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                handleFAQClick(index);
            });
        });
        
        // Show back to FAQ button in footer
        showBackToFAQButton();
    }

    // Handle FAQ button click
    function handleFAQClick(index) {
        const faq = faqData[index];
        
        // Add user's question
        addUserMessage(faq.question);
        
        // Show typing indicator
        showTypingIndicator();
        
        // Show answer after delay
        setTimeout(() => {
            removeTypingIndicator();
            
            let answerHTML = `<p>${faq.answer}</p>`;
            
            if (faq.link) {
                answerHTML += `
                    <a href="${faq.link.url}" class="answer-link" target="_blank">
                        ${faq.link.text} <i class="fas fa-arrow-right"></i>
                    </a>
                `;
            }
            
            const messageDiv = document.createElement('div');
            messageDiv.className = 'chatbot-message bot-message';
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    ${answerHTML}
                </div>
            `;
            
            chatbotBody.appendChild(messageDiv);
            scrollToBottom();
            
            // Ask if they need more help
            setTimeout(() => {
                addBotMessage("Do you have any other questions? Click on another question above or use the 'Back to Questions' button.");
            }, 1000);
        }, 1500);
    }

    // Show back to FAQ button
    function showBackToFAQButton() {
        chatbotFooter.innerHTML = `
            <button class="back-to-faq" id="backToFAQ">
                <i class="fas fa-arrow-left"></i> Back to Questions
            </button>
        `;
        
        const backButton = document.getElementById('backToFAQ');
        backButton.addEventListener('click', function() {
            addBotMessage("Here are the questions again. Feel free to ask about anything:");
            setTimeout(() => {
                showFAQButtons();
            }, 500);
        });
    }

    // Add bot message
    function addBotMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
        
        chatbotBody.appendChild(messageDiv);
        scrollToBottom();
    }

    // Add user message
    function addUserMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
            </div>
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
        `;
        
        chatbotBody.appendChild(messageDiv);
        scrollToBottom();
    }

    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot-message';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        chatbotBody.appendChild(typingDiv);
        scrollToBottom();
    }

    // Remove typing indicator
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Scroll to bottom of chat
    function scrollToBottom() {
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    // Store chat data (optional - for analytics)
    function saveChatData() {
        const chatData = {
            name: userName,
            contact: userContact,
            timestamp: new Date().toISOString(),
            questions: []
        };
        
        // In a real implementation, send this to your server
        console.log('Chat data:', chatData);
        
        // You could use localStorage to save temporarily
        // localStorage.setItem('atuas_chat_' + Date.now(), JSON.stringify(chatData));
    }
});