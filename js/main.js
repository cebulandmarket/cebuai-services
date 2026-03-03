document.addEventListener('DOMContentLoaded', function() {

    // ===== TYPEWRITER =====
    var tw = document.getElementById('typewriter');
    if (tw) {
        var words = ['Goes Viral', 'Converts Customers', 'Ranks on Google', 'Saves You Money', 'Grows Your Brand', 'Looks Professional'];
        var wordIdx = 0, charIdx = 0, deleting = false, pause = 0;

        function type() {
            var current = words[wordIdx];
            if (pause > 0) { pause--; requestAnimationFrame(type); return; }

            if (!deleting) {
                tw.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) { pause = 120; deleting = true; }
            } else {
                tw.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; }
            }
            setTimeout(function() { requestAnimationFrame(type); }, deleting ? 30 : 60);
        }
        setTimeout(type, 800);
    }

    // ===== SCROLL REVEAL =====
    var revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(function(el) { revealObserver.observe(el); });

    // ===== ANIMATED COUNTERS =====
    var counted = false;
    var counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !counted) {
                counted = true;
                document.querySelectorAll('.stat-value').forEach(function(num) {
                    var target = parseInt(num.getAttribute('data-count'));
                    var duration = 1200;
                    var startTime = null;
                    function animate(time) {
                        if (!startTime) startTime = time;
                        var progress = Math.min((time - startTime) / duration, 1);
                        var eased = 1 - Math.pow(1 - progress, 3);
                        num.textContent = Math.floor(eased * target);
                        if (progress < 1) requestAnimationFrame(animate);
                        else num.textContent = target;
                    }
                    requestAnimationFrame(animate);
                });
            }
        });
    }, { threshold: 0.5 });
    var statsSection = document.querySelector('.hero-stats');
    if (statsSection) counterObserver.observe(statsSection);

    // ===== NAV SCROLL =====
    var nav = document.getElementById('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }, { passive: true });

    // ===== MOBILE MENU =====
    var toggle = document.getElementById('menuToggle');
    var navLinks = document.getElementById('navLinks');
    if (toggle && navLinks) {
        toggle.addEventListener('click', function() { navLinks.classList.toggle('active'); });
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() { navLinks.classList.remove('active'); });
        });
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
        a.addEventListener('click', function(e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
            }
        });
    });

    // ===== ANIMATED TERMINAL =====
    var termBody = document.getElementById('termBody');
    if (termBody) {
        var termLines = [
            { text: '> initializing ai engine...', cls: '', delay: 1200 },
            { text: '> scanning business profile...', cls: '', delay: 800 },
            { text: '> analyzing target audience...', cls: '', delay: 900 },
            { text: '> generating script...', cls: '', delay: 1000 },
            { text: '> rendering video... [████████████] 100%', cls: 'term-accent', delay: 1400 },
            { text: '> optimizing for social media...', cls: '', delay: 700 },
            { text: '> ✓ promo video ready — delivered in 24hrs', cls: 'term-success', delay: 600 },
            { text: '> cost: ₱3,000 | roi: priceless', cls: 'term-success', delay: 0 }
        ];
        var lineIdx = 0;
        function addTermLine() {
            if (lineIdx >= termLines.length) {
                // Add blinking cursor at end
                var cursorSpan = document.createElement('span');
                cursorSpan.className = 'term-cursor';
                termBody.lastElementChild.appendChild(cursorSpan);
                // Loop: clear and replay after 4 seconds
                setTimeout(function() {
                    // Keep only the first line (the command)
                    while (termBody.children.length > 1) {
                        termBody.removeChild(termBody.lastChild);
                    }
                    lineIdx = 0;
                    addTermLine();
                }, 4000);
                return;
            }
            var div = document.createElement('div');
            div.className = 'term-line';
            if (termLines[lineIdx].cls) div.classList.add(termLines[lineIdx].cls);
            div.textContent = termLines[lineIdx].text;
            termBody.appendChild(div);
            // Force reflow for animation
            div.offsetHeight;
            div.style.animationDelay = '0s';
            lineIdx++;
            if (lineIdx < termLines.length) {
                setTimeout(addTermLine, termLines[lineIdx - 1].delay);
            } else {
                setTimeout(addTermLine, termLines[lineIdx - 1].delay);
            }
        }
        // Start after the slide-in animation
        setTimeout(addTermLine, 2000);
    }

    // ===== CONTACT FORM =====
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = document.getElementById('submitBtn');
            var originalHTML = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span>SENDING...</span>';

            fetch(form.action, { method: 'POST', body: new FormData(form) })
            .then(function(r) { return r.json(); })
            .then(function(data) {
                if (data.success) {
                    status.textContent = '> message sent. reply within 24hrs.';
                    status.className = 'form-success';
                    form.reset();
                } else {
                    status.textContent = '> error. try again.';
                    status.className = 'form-error';
                }
            })
            .catch(function() {
                status.textContent = '> network error. check connection.';
                status.className = 'form-error';
            })
            .finally(function() {
                btn.disabled = false;
                btn.innerHTML = originalHTML;
            });
        });
    }
});
