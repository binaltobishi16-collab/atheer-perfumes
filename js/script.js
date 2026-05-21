document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. NAVBAR SCROLL EFFECT ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. MOBILE MENU TOGGLE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle) menuToggle.classList.remove('active');
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    // --- 3. SCROLL REVEAL ANIMATION ---
    const revealElements = document.querySelectorAll('.reveal-element');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // --- 4. GOLD DUST INTERACTIVE CANVAS ANIMATION ---
    const canvas = document.getElementById('gold-dust-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 120 };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * -0.5 - 0.1; // Float upwards
                this.density = (Math.random() * 15) + 1;
                this.alpha = Math.random() * 0.5 + 0.2;
                this.glowSpeed = Math.random() * 0.02 + 0.005;
            }

            draw() {
                ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`;
                ctx.shadowBlur = this.size * 2;
                ctx.shadowColor = '#d4af37';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0; // reset
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                
                // Pulsing glow
                this.alpha += this.glowSpeed;
                if (this.alpha > 0.8 || this.alpha < 0.1) {
                    this.glowSpeed = -this.glowSpeed;
                }

                // Wrap around edges
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }
                if (this.x < 0 || this.x > canvas.width) {
                    this.speedX = -this.speedX;
                }

                // Mouse interaction (repel)
                if (mouse.x != null && mouse.y != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let forceDirectionX = dx / distance;
                        let forceDirectionY = dy / distance;
                        let force = (mouse.radius - distance) / mouse.radius;
                        let directionX = forceDirectionX * force * this.density * 0.5;
                        let directionY = forceDirectionY * force * this.density * 0.5;
                        
                        this.x -= directionX;
                        this.y -= directionY;
                    }
                }
            }
        }

        function initParticles() {
            particles = [];
            const numberOfParticles = Math.min((canvas.width * canvas.height) / 15000, 80);
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            requestAnimationFrame(animate);
        }

        initParticles();
        animate();

        // Re-init particles on resize
        window.addEventListener('resize', initParticles);
    }

    // --- 5. PERFUME PROFILER QUIZ ENGINE ---
    const quizSteps = document.querySelectorAll('.quiz-step');
    const prevBtn = document.getElementById('quiz-prev');
    const nextBtn = document.getElementById('quiz-next');
    const progressBar = document.querySelector('.quiz-progress');
    
    let currentStepIndex = 0;
    const answers = {
        personality: '',
        season: '',
        intensity: ''
    };

    // Beautiful Scent Recommendations
    const perfumeProfiles = {
        royal: {
            title: 'أثير العود الملكي (Royal Oud)',
            subtitle: 'عطر النخبة والمهابة الملكية',
            desc: 'توليفة ساحرة تجمع بين عمق العود الكمبودي النادر، ونفحات العنبر الذهبي الدافئ، تتوجها بتلات من الورد الطائفي الندي. يعبر عن شخصية تجمع بين القوة والأصالة والجاذبية الطاغية.',
            ingredients: ['العود الكمبودي المعتق', 'الورد الطائفي الفاخر', 'العنبر السيامي', 'خشب الصندل الدافئ'],
            image: 'assets/perfume_hero.png'
        },
        mystic: {
            title: 'سر الشرق الغامض (Mystic Amber)',
            subtitle: 'عطر الجاذبية والغموض الساحر',
            desc: 'مزيج مخملي مغمور بدفء العنبر ولمسات التوابل النادرة مع الباتشولي الجاوي والمسك الداكن. صُمم خصيصاً لأولئك الذين يفضلون الكاريزما العميقة والغموض الراقي الذي يأسر الحواس.',
            ingredients: ['العنبر السائل النادر', 'الباتشولي الإندونيسي', 'المسك الأسود', 'حبوب التونكا والزعفران'],
            image: 'assets/amber.png'
        },
        fresh: {
            title: 'شذى النخبة (Elysian Breeze)',
            subtitle: 'عطر الحيوية والبهجة والأناقة العصرية',
            desc: 'توليفة فائقة النقاء والانتعاش تجمع بين المسك الأبيض الحريري، والياسمين البري النقي، مع لمسة حمضية مشرقة من البرغموت الإيطالي. مثالي للظهور اليومي المليء بالنشاط والرقي المتفرد.',
            ingredients: ['المسك الأبيض الفاخر', 'الياسمين البري الفرنسي', 'البرغموت الصقلي', 'براعم الليمون الفواحة'],
            image: 'assets/rose.png'
        }
    };

    // Option Clicks
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            const questionType = this.dataset.question;
            const value = this.dataset.value;

            // Remove selected class from siblings
            this.parentElement.querySelectorAll('.quiz-option').forEach(sibling => {
                sibling.classList.remove('selected');
            });

            // Select clicked
            this.classList.add('selected');
            answers[questionType] = value;

            // Enable Next Button
            nextBtn.removeAttribute('disabled');
        });
    });

    function updateQuizProgress() {
        const totalSteps = quizSteps.length;
        const progressPercentage = ((currentStepIndex + 1) / totalSteps) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Update Prev Button Visibility
        if (currentStepIndex === 0) {
            prevBtn.style.visibility = 'hidden';
        } else {
            prevBtn.style.visibility = 'visible';
        }

        // Update Next / Show Result Button text
        if (currentStepIndex === totalSteps - 1) {
            nextBtn.textContent = 'اكتشف عطرك الخاص';
        } else {
            nextBtn.textContent = 'التالي';
        }

        // Enable or disable Next button based on whether current question has selection
        const activeStep = quizSteps[currentStepIndex];
        const hasSelection = activeStep.querySelector('.quiz-option.selected');
        if (hasSelection) {
            nextBtn.removeAttribute('disabled');
        } else {
            nextBtn.setAttribute('disabled', 'true');
        }
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStepIndex < quizSteps.length - 1) {
                // Move to next step
                quizSteps[currentStepIndex].classList.remove('active');
                currentStepIndex++;
                quizSteps[currentStepIndex].classList.add('active');
                updateQuizProgress();
            } else {
                // Show Result
                showQuizResult();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentStepIndex > 0) {
                quizSteps[currentStepIndex].classList.remove('active');
                currentStepIndex--;
                quizSteps[currentStepIndex].classList.add('active');
                updateQuizProgress();
            }
        });

        // Initialize progress
        updateQuizProgress();
    }

    function showQuizResult() {
        const quizContent = document.getElementById('quiz-questions-content');
        const quizLoader = document.getElementById('quiz-loader');
        const quizResult = document.getElementById('quiz-result');

        // Hide questions
        quizContent.style.display = 'none';
        nextBtn.style.display = 'none';
        prevBtn.style.display = 'none';
        progressBar.parentElement.style.display = 'none';
        
        // Show Luxury Loader
        quizLoader.style.display = 'flex';

        setTimeout(() => {
            // Determine result based on selection
            let recommendedProfile = perfumeProfiles.royal; // default

            if (answers.personality === 'mysterious' || answers.intensity === 'strong') {
                recommendedProfile = perfumeProfiles.mystic;
            } else if (answers.season === 'spring' || answers.intensity === 'light') {
                recommendedProfile = perfumeProfiles.fresh;
            }

            // Fill Result details
            document.getElementById('result-perfume-name').textContent = recommendedProfile.title;
            document.getElementById('result-perfume-subtitle').textContent = recommendedProfile.subtitle;
            document.getElementById('result-perfume-desc').textContent = recommendedProfile.desc;
            document.getElementById('result-perfume-img').src = recommendedProfile.image;

            const tagsContainer = document.getElementById('result-ingredients-tags');
            tagsContainer.innerHTML = '';
            recommendedProfile.ingredients.forEach(ing => {
                const tag = document.createElement('span');
                tag.className = 'ingredient-tag';
                tag.textContent = ing;
                tagsContainer.appendChild(tag);
            });

            // Store recommended perfume name for form auto-fill
            const orderBtn = document.getElementById('order-recommended-scent');
            if (orderBtn) {
                orderBtn.addEventListener('click', () => {
                    const fragranceSelect = document.getElementById('fragrance-interest');
                    if (fragranceSelect) {
                        fragranceSelect.value = recommendedProfile.title;
                    }
                    // Smooth scroll to form section
                    document.getElementById('vip-booking').scrollIntoView({ behavior: 'smooth' });
                });
            }

            // Hide loader & Show result card
            quizLoader.style.display = 'none';
            quizResult.style.display = 'block';

        }, 2200); // Luxury slow reveal loader
    }

    // Allow user to reset quiz
    const resetQuizBtn = document.getElementById('reset-quiz-btn');
    if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', () => {
            currentStepIndex = 0;
            answers.personality = '';
            answers.season = '';
            answers.intensity = '';

            // Reset choices visual state
            document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));

            // Show questions again
            document.getElementById('quiz-questions-content').style.display = 'block';
            nextBtn.style.display = 'inline-block';
            prevBtn.style.display = 'inline-block';
            progressBar.parentElement.style.display = 'block';

            // Hide result & loader
            document.getElementById('quiz-loader').style.display = 'none';
            document.getElementById('quiz-result').style.display = 'none';

            // Reset active states
            quizSteps.forEach((step, idx) => {
                if (idx === 0) step.classList.add('active');
                else step.classList.remove('active');
            });

            updateQuizProgress();
        });
    }

    // --- 6. VIP PRE-ORDER FORM SUBMISSION ---
    const vipForm = document.getElementById('vip-order-form');
    const successOverlay = document.querySelector('.form-success-overlay');

    if (vipForm) {
        vipForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple client-side validation
            const name = document.getElementById('vip-name').value.trim();
            const phone = document.getElementById('vip-phone').value.trim();
            const email = document.getElementById('vip-email').value.trim();

            if (!name || !phone || !email) {
                alert('عذراً، يرجى ملء كافة الحقول الإلزامية بنجاح.');
                return;
            }

            // Animate beautiful success overlay
            successOverlay.style.display = 'flex';
            
            // Log for verification
            console.log("VIP Booking Submitted successfully:", { name, phone, email });

            // Clear form
            vipForm.reset();
        });
    }

    // Allow closing success overlay
    const closeSuccessBtn = document.getElementById('close-success-btn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            successOverlay.style.display = 'none';
        });
    }
});
