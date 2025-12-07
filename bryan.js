
function ShowMessage() {
    alert('Halo, Bryan Abiyyu Reyes! Selamat mengerjakan UTS.');
    document.body.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

function ChangeColor() {
    const warna = [
        // Dark Blue & Purple
        'linear-gradient(135deg, #0a0e27 0%, #1a1d35 100%)',
        // Deep Purple & Magenta
        'linear-gradient(135deg, #1e1b2e 0%, #3d2c5d 100%)',
        // Dark Teal & Navy
        'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)',
        // Charcoal & Dark Green
        'linear-gradient(135deg, #1a1d1f 0%, #2d3e2f 100%)',
        // Midnight Blue
        'linear-gradient(135deg, #0f1419 0%, #1e3a5f 100%)',
        // Dark Burgundy
        'linear-gradient(135deg, #1a0e14 0%, #3d1e28 100%)',
        // Deep Ocean
        'linear-gradient(135deg, #0d1821 0%, #1e3d59 100%)',
        // Dark Slate
        'linear-gradient(135deg, #1e1e2e 0%, #2d3250 100%)'
    ];
    
    const warnaRandom = warna[Math.floor(Math.random() * warna.length)];
    document.body.style.background = warnaRandom;
    document.body.style.backgroundImage = `
        ${warnaRandom},
        radial-gradient(circle at 10% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 20%),
        radial-gradient(circle at 90% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 20%)
    `;
    
    document.body.style.transition = 'all 0.8s ease';
    
    const header = document.querySelector('header');
    header.style.borderBottomColor = '#f4d03f';
    setTimeout(() => {
        header.style.borderBottomColor = '#d4af37';
    }, 300);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            target.style.boxShadow = '0 0 50px rgba(212, 175, 55, 0.4)';
            setTimeout(() => {
                target.style.boxShadow = '';
            }, 1500);
        }
    });
});

window.addEventListener('load', function() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 150 * index);
    });
    
    const header = document.querySelector('header');
    header.style.opacity = '0';
    header.style.transform = 'translateY(-20px)';
    header.style.transition = 'all 0.8s ease';
    
    setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
    }, 100);
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const scrolled = window.pageYOffset;
    
    sections.forEach((section, index) => {
        const speed = 0.05 * (index + 1);
        const yPos = -(scrolled * speed);
        
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            section.style.transform = `translateY(${yPos}px)`;
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 40px rgba(212, 175, 55, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
});

window.addEventListener('load', function() {
    const biodataItems = document.querySelectorAll('.biodata-list li');
    
    biodataItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.4s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 300 + (index * 80));
    });
});

function animateSectionNumbers() {
    const sectionNumbers = document.querySelectorAll('.section-number');
    
    sectionNumbers.forEach((number, index) => {
        const targetNumber = index + 1;
        let currentNumber = 0;
        const duration = 1000; // 1 detik
        const increment = targetNumber / (duration / 16); // 60fps
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            number.textContent = String(Math.floor(currentNumber)).padStart(2, '0');
        }, 16);
    });
}

window.addEventListener('load', function() {
    setTimeout(animateSectionNumbers, 500);
});

function updateWaktu() {
    const sekarang = new Date();
    const waktu = sekarang.toLocaleTimeString('id-ID');
    const tanggal = sekarang.toLocaleDateString('id-ID', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    console.log(`%c🕐 Waktu Akses`, 'color: #d4af37; font-weight: bold; font-size: 14px;');
    console.log(`📅 ${tanggal}`);
    console.log(`⏰ ${waktu}`);
}

window.addEventListener('load', updateWaktu);

let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase()) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 3s linear infinite';
            alert('🎉 Easter Egg Activated! You found the secret! 🎉');
            konamiIndex = 0;
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 3000);
        }
    } else {
        konamiIndex = 0;
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
    
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);