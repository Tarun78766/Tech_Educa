// Dark Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    const darkModeIcon = document.getElementById('dark-mode-icon');
    const body = document.body;
    
    // Check if user has a saved preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        body.classList.add('dark-mode');
        darkModeIcon.classList.remove('fa-moon');
        darkModeIcon.classList.add('fa-sun');
    }
    
    // Toggle dark mode
    darkModeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Update icon
        if (body.classList.contains('dark-mode')) {
            darkModeIcon.classList.remove('fa-moon');
            darkModeIcon.classList.add('fa-sun');
            localStorage.setItem('darkMode', 'true');
            
            // Add smooth transition effect
            body.style.transition = 'all 0.3s ease';
            
            // Update any additional elements that might need dynamic styling
            updateDarkModeElements(true);
        } else {
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon');
            localStorage.setItem('darkMode', 'false');
            
            // Add smooth transition effect
            body.style.transition = 'all 0.3s ease';
            
            // Update any additional elements that might need dynamic styling
            updateDarkModeElements(false);
        }
    });
    
    // Function to update additional elements for dark mode
    function updateDarkModeElements(isDarkMode) {
        // Update any dynamically created elements or elements that might not be covered by CSS
        const allTextElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, li, a');
        
        allTextElements.forEach(element => {
            if (isDarkMode) {
                // Add dark mode class to ensure proper styling
                element.classList.add('dark-mode-text');
            } else {
                element.classList.remove('dark-mode-text');
            }
        });
        
        // Update form elements
        const formInputs = document.querySelectorAll('input, textarea, select');
        formInputs.forEach(input => {
            if (isDarkMode) {
                input.style.backgroundColor = '#1a1a1a';
                input.style.color = '#ffffff';
                input.style.borderColor = '#444';
            } else {
                input.style.backgroundColor = '';
                input.style.color = '';
                input.style.borderColor = '';
            }
        });
    }
    
    // Initialize dark mode elements on page load
    if (savedDarkMode === 'true') {
        updateDarkModeElements(true);
    }
});

// Mobile Menu Functionality (if not already present)
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const navigation = document.querySelector('.navigation ul');
    const menuClose = document.getElementById('menu-close');
    const darkModeToggleEl = document.querySelector('.dark-mode-toggle');
    const darkOriginalParent = darkModeToggleEl ? darkModeToggleEl.parentElement : null;
    const darkOriginalNextSibling = darkModeToggleEl ? darkModeToggleEl.nextSibling : null;
    const greetingEl = document.getElementById('user-greeting');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            navigation.classList.add('active');
            // Move dark mode toggle into mobile menu
            if (navigation && darkModeToggleEl && !document.getElementById('mobile-dark-toggle')) {
                const li = document.createElement('li');
                li.id = 'mobile-dark-toggle';
                li.appendChild(darkModeToggleEl);
                // If greeting exists, move it next to the toggle inside the menu
                const greet = document.getElementById('user-greeting');
                if (greet) {
                    li.appendChild(greet);
                }
                navigation.appendChild(li);
            }
        });
    }
    
    if (menuClose) {
        menuClose.addEventListener('click', function() {
            navigation.classList.remove('active');
            // Restore dark mode toggle to original position
            const wrapper = document.getElementById('mobile-dark-toggle');
            if (wrapper && darkModeToggleEl && darkOriginalParent) {
                if (darkOriginalNextSibling) {
                    darkOriginalParent.insertBefore(darkModeToggleEl, darkOriginalNextSibling);
                } else {
                    darkOriginalParent.appendChild(darkModeToggleEl);
                }
                // If greeting exists, place it right after the dark toggle back in navbar
                const greet = document.getElementById('user-greeting');
                if (greet) {
                    darkModeToggleEl.insertAdjacentElement('afterend', greet);
                }
                wrapper.remove();
            }
        });
    }
});

// Login, Registration, and Session Handling
document.addEventListener('DOMContentLoaded', function() {
    const loginLink = document.getElementById('login-link');
    const registrationSection = document.getElementById('Registration');
    const registrationForm = document.getElementById('registration-form');
    const loginModal = document.getElementById('login-modal');
    const loginClose = document.getElementById('login-close');
    const loginForm = document.getElementById('login-form');

    function getSessionUser() {
        try { return JSON.parse(localStorage.getItem('sessionUser') || 'null'); } catch { return null; }
    }

    function setSessionUser(user) {
        localStorage.setItem('sessionUser', JSON.stringify(user));
    }

    function clearSessionUser() {
        localStorage.removeItem('sessionUser');
    }

    function renderSessionUI() {
        const navList = document.querySelector('nav .navigation ul');
        const navigationContainer = document.querySelector('nav .navigation');
        if (!navList || !navigationContainer) return;
        const existingBadge = document.getElementById('user-badge');
        const session = getSessionUser();

        if (session) {
            if (loginLink) loginLink.style.display = 'none';

            // Ensure greeting exists next to the dark mode toggle (top-right)
            let greeting = document.getElementById('user-greeting');
            if (!greeting) {
                greeting = document.createElement('span');
                greeting.id = 'user-greeting';
                greeting.className = 'user-greeting';
                // Place after dark mode toggle if present, else append to navigation
                const darkToggle = document.querySelector('.dark-mode-toggle');
                if (darkToggle && darkToggle.parentElement === navigationContainer) {
                    darkToggle.insertAdjacentElement('afterend', greeting);
                } else {
                    navigationContainer.appendChild(greeting);
                }
            }
            greeting.textContent = `Hi, ${session.name || session.email}`;

            // Ensure logout link exists in the menu list
            if (!existingBadge) {
                const li = document.createElement('li');
                li.id = 'user-badge';
                li.innerHTML = '<a href="#" id="logout-link" title="Logout">Logout</a>';
                navList.appendChild(li);
            }
            const logoutLink = document.getElementById('logout-link');
            if (logoutLink) {
                const newLogout = logoutLink.cloneNode(true);
                logoutLink.parentNode.replaceChild(newLogout, logoutLink);
                newLogout.addEventListener('click', function(e){
                    e.preventDefault();
                    clearSessionUser();
                    if (loginLink) loginLink.style.display = '';
                    const badge = document.getElementById('user-badge');
                    if (badge) badge.remove();
                    const greetEl = document.getElementById('user-greeting');
                    if (greetEl) greetEl.remove();
                });
            }
        } else {
            if (loginLink) loginLink.style.display = '';
            if (existingBadge) existingBadge.remove();
            const greetEl = document.getElementById('user-greeting');
            if (greetEl) greetEl.remove();
        }
    }

    // Navbar Login: works on any page
    if (loginLink) {
        loginLink.addEventListener('click', function(e){
            const loginTab = document.getElementById('tab-login');
            const registerTab = document.getElementById('tab-register');
            const loginPanel = document.getElementById('panel-login');
            const registerPanel = document.getElementById('panel-register');
            if (registrationSection && loginTab && registerTab && loginPanel && registerPanel) {
                e.preventDefault();
                registerTab.classList.remove('active');
                registerTab.setAttribute('aria-selected', 'false');
                registerPanel.classList.remove('active');
                registerPanel.setAttribute('hidden', '');
                loginTab.classList.add('active');
                loginTab.setAttribute('aria-selected', 'true');
                loginPanel.classList.add('active');
                loginPanel.removeAttribute('hidden');
                const navigation = document.querySelector('nav .navigation ul');
                if (navigation && navigation.classList.contains('active')) {
                    navigation.classList.remove('active');
                }
                registrationSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                // Not on index page; go to login on home
                window.location.href = 'index.html#login';
            }
        });
    }

    // Open login tab on load if hash is #login
    if (window.location.hash === '#login' && registrationSection) {
        const loginTab = document.getElementById('tab-login');
        const registerTab = document.getElementById('tab-register');
        const loginPanel = document.getElementById('panel-login');
        const registerPanel = document.getElementById('panel-register');
        if (loginTab && registerTab && loginPanel && registerPanel) {
            registerTab.classList.remove('active');
            registerTab.setAttribute('aria-selected', 'false');
            registerPanel.classList.remove('active');
            registerPanel.setAttribute('hidden', '');
            loginTab.classList.add('active');
            loginTab.setAttribute('aria-selected', 'true');
            loginPanel.classList.add('active');
            loginPanel.removeAttribute('hidden');
            registrationSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Close modal handlers
    if (loginClose && loginModal) {
        loginClose.addEventListener('click', function(){
            loginModal.classList.remove('show');
            loginModal.setAttribute('aria-hidden', 'true');
        });
    }
    if (loginModal) {
        loginModal.addEventListener('click', function(e){
            if (e.target === loginModal) {
                loginModal.classList.remove('show');
                loginModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Validation helpers
    function isValidEmail(email){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    function isStrongPassword(pw){
        return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,}$/.test(pw);
    }
    async function hashPassword(password){
        const data = new TextEncoder().encode(password);
        const digest = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');
    }

    // Handle registration form submit (with password)
    if (registrationForm) {
        registrationForm.addEventListener('submit', async function(e){
            e.preventDefault();
            const nameEl = document.getElementById('reg-name');
            const emailEl = document.getElementById('reg-email');
            const phoneEl = document.getElementById('reg-phone');
            const pwEl = document.getElementById('reg-password');
            const confirmEl = document.getElementById('reg-confirm');
            const name = (nameEl && nameEl.value || '').trim();
            const email = (emailEl && emailEl.value || '').trim();
            const phone = (phoneEl && phoneEl.value || '').trim();
            const password = (pwEl && pwEl.value || '');
            const confirm = (confirmEl && confirmEl.value || '');

            if (!isValidEmail(email)) { alert('Invalid email address.'); return; }
            if (!isStrongPassword(password)) { alert('Password must be at least 8 characters and include a number.'); return; }
            if (password !== confirm) { alert('Passwords do not match.'); return; }

            const passwordHash = await hashPassword(password);
            const account = { name, email, phone, passwordHash, createdAt: new Date().toISOString() };
            localStorage.setItem('account:' + email, JSON.stringify(account));
            setSessionUser({ name, email, phone });
            renderSessionUI();
            alert('Registration successful! You are now logged in.');
            registrationForm.reset();
        });
    }

    // Tabs switching in Registration section
    const registerTabBtn = document.getElementById('tab-register');
    const loginTabBtn = document.getElementById('tab-login');
    const registerPanelEl = document.getElementById('panel-register');
    const loginPanelEl = document.getElementById('panel-login');

    function activateTab(target) {
        if (!registerTabBtn || !loginTabBtn || !registerPanelEl || !loginPanelEl) return;
        if (target === 'register') {
            registerTabBtn.classList.add('active');
            registerTabBtn.setAttribute('aria-selected', 'true');
            registerPanelEl.classList.add('active');
            registerPanelEl.removeAttribute('hidden');

            loginTabBtn.classList.remove('active');
            loginTabBtn.setAttribute('aria-selected', 'false');
            loginPanelEl.classList.remove('active');
            loginPanelEl.setAttribute('hidden', '');
        } else if (target === 'login') {
            loginTabBtn.classList.add('active');
            loginTabBtn.setAttribute('aria-selected', 'true');
            loginPanelEl.classList.add('active');
            loginPanelEl.removeAttribute('hidden');

            registerTabBtn.classList.remove('active');
            registerTabBtn.setAttribute('aria-selected', 'false');
            registerPanelEl.classList.remove('active');
            registerPanelEl.setAttribute('hidden', '');
        }
    }

    if (registerTabBtn) {
        registerTabBtn.addEventListener('click', function(){ activateTab('register'); });
    }
    if (loginTabBtn) {
        loginTabBtn.addEventListener('click', function(){ activateTab('login'); });
    }

    // Handle login form (modal) submit with password check
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e){
            e.preventDefault();
            const emailEl = document.getElementById('login-email');
            const pwEl = document.getElementById('login-password');
            const email = (emailEl && emailEl.value || '').trim();
            const password = (pwEl && pwEl.value || '');
            if (!isValidEmail(email)) { alert('Invalid email address.'); return; }
            const accountRaw = localStorage.getItem('account:' + email);
            if (!accountRaw) { alert('Account not found. Please register.'); return; }
            let account; try { account = JSON.parse(accountRaw); } catch { alert('Account data corrupted.'); return; }
            const passwordHash = await hashPassword(password);
            if (account.passwordHash !== passwordHash) { alert('Invalid credentials.'); return; }
            setSessionUser({ name: account.name, email: account.email, phone: account.phone });
            renderSessionUI();
            if (loginModal) {
                loginModal.classList.remove('show');
                loginModal.setAttribute('aria-hidden', 'true');
            }
            alert('Logged in successfully.');
        });
    }

    // Embedded login form inside tabs
    const embeddedLoginForm = document.getElementById('embedded-login-form');
    if (embeddedLoginForm) {
        embeddedLoginForm.addEventListener('submit', async function(e){
            e.preventDefault();
            const emailEl = document.getElementById('login-email-embedded');
            const pwEl = document.getElementById('login-password-embedded');
            const email = (emailEl && emailEl.value || '').trim();
            const password = (pwEl && pwEl.value || '');
            if (!isValidEmail(email)) { alert('Invalid email address.'); return; }
            const accountRaw = localStorage.getItem('account:' + email);
            if (!accountRaw) { alert('Account not found. Please register.'); return; }
            let account; try { account = JSON.parse(accountRaw); } catch { alert('Account data corrupted.'); return; }
            const passwordHash = await hashPassword(password);
            if (account.passwordHash !== passwordHash) { alert('Invalid credentials.'); return; }
            setSessionUser({ name: account.name, email: account.email, phone: account.phone });
            renderSessionUI();
            alert('Logged in successfully.');
            embeddedLoginForm.reset();
        });
    }

    // Initial UI
    renderSessionUI();
});