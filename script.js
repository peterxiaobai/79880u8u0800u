// 移动端菜单
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // 关闭移动端菜单
            navLinks.classList.remove('active');
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// 表单提交
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 模拟表单提交
        const formData = new FormData(contactForm);
        console.log('表单提交数据:', Object.fromEntries(formData));
        
        // 显示提交成功消息
        alert('提交成功！我们会尽快与您联系。');
        contactForm.reset();
    });
}

// 课程卡片悬停效果
const courseCards = document.querySelectorAll('.course-card');

courseCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    });
});

// 办学成果数字动画
const animateNumbers = () => {
    const achievementNumbers = document.querySelectorAll('.achievement-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberElement = entry.target;
                const finalNumber = numberElement.textContent;
                const isPlus = finalNumber.includes('+');
                const num = parseInt(finalNumber.replace(/\D/g, ''));
                
                let currentNumber = 0;
                const increment = Math.ceil(num / 50);
                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= num) {
                        currentNumber = num;
                        clearInterval(timer);
                    }
                    numberElement.textContent = isPlus ? currentNumber + '+' : currentNumber;
                }, 30);
                
                observer.unobserve(numberElement);
            }
        });
    }, { threshold: 0.5 });
    
    achievementNumbers.forEach(number => {
        observer.observe(number);
    });
};

// 初始化数字动画
window.addEventListener('load', animateNumbers);