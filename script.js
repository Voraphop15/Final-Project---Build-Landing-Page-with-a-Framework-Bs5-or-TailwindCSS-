document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. NAVBAR DYNAMIC NOTCH LOGIC ---
    const navbar = document.getElementById('mainNavbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            // เมื่อเลื่อนจอลงมาเกิน 60px ให้หด Navbar
            navbar.classList.add('scrolled-notch');
            navbar.classList.remove('border-bottom'); // เอาเส้นขอบล่างออกเวลาลอยตัว
        } else {
            // เมื่อกลับไปบนสุด ให้ขยายกลับเต็มจอ
            navbar.classList.remove('scrolled-notch');
            navbar.classList.add('border-bottom');
        }
    });

    // --- 2. THEME TOGGLE (DARK/LIGHT BROWN) ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (theme === 'dark') {
            themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
        } else {
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // ... โค้ดเก่าต่างๆ (Theme, Navbar Notch) ...

    // --- 3. HORIZONTAL SCROLL LOGIC (HOW IT WORKS) ---
    const scrollWrapper = document.querySelector('.horizontal-scroll-wrapper');
    const stepTrack = document.getElementById('stepTrack');

    if (scrollWrapper && stepTrack) {
        window.addEventListener('scroll', () => {
            const wrapperRect = scrollWrapper.getBoundingClientRect();
            const wrapperTop = wrapperRect.top;
            const wrapperHeight = wrapperRect.height;
            const windowHeight = window.innerHeight;

            // เช็คว่าหน้าจอเลื่อนมาถึง Section นี้หรือยัง (ขอบบนชนขอบบนจอ)
            if (wrapperTop <= 0 && wrapperTop > -(wrapperHeight - windowHeight)) {
                
                // คำนวณเป็นเปอร์เซ็นต์ว่าเลื่อนเมาส์ลงมาลึกแค่ไหนแล้ว (ได้ค่า 0.00 ถึง 1.00)
                const scrollProgress = Math.abs(wrapperTop) / (wrapperHeight - windowHeight);
                
                // คำนวณระยะที่ต้องขยับแทร็กไปทางซ้าย (200vw คือระยะทางสูงสุด เพื่อโชว์ Step ที่ 3)
                const moveDistance = scrollProgress * 200; 
                
                // สั่งขยับ!
                stepTrack.style.transform = `translateX(-${moveDistance}vw)`;
                
            } else if (wrapperTop > 0) {
                // ถ้าเลื่อนกลับขึ้นไปข้างบนสุดแล้ว ให้มันกลับมาหน้าแรก
                stepTrack.style.transform = `translateX(0vw)`;
            } else {
                // ถ้ากลิ้งเมาส์ทะลุจบ Section แล้ว ให้มันค้างอยู่ที่หน้าสุดท้าย
                stepTrack.style.transform = `translateX(-200vw)`;
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- MAGNETIC BUTTON LOGIC ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            // หาจุดกึ่งกลางของปุ่ม
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // ใส่คลาส dragging และขยับปุ่มตามเมาส์ (คูณ 0.3 เพื่อไม่ให้มันขยับแรงเกินไป)
            btn.classList.add('dragging');
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            
            // ขยับตัวหนังสือด้านในด้วยความเร็วที่ต่างกัน (Parallax effect)
            const text = btn.querySelector('.magnetic-text');
            if (text) {
                text.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            }
        });

        // เมื่อเมาส์ออกจากปุ่ม ให้รีเซ็ตกลับไปตำแหน่งเดิม
        btn.addEventListener('mouseleave', () => {
            btn.classList.remove('dragging');
            btn.style.transform = 'translate(0px, 0px)';
            
            const text = btn.querySelector('.magnetic-text');
            if (text) {
                text.style.transform = 'translate(0px, 0px)';
            }
        });
    });

});

AOS.init({
    duration: 800,     /* ความเร็วในการเล่น (0.8 วินาที กำลังสวย ไม่ช้าไม่เร็วไป) */
    once: true,        /* ให้แอนิเมชันเล่นแค่ครั้งเดียวตอนเลื่อนมาเจอ จะได้ไม่ดูน่ารำคาญเวลาไถขึ้นลง */
    offset: 100,       /* ระยะเผื่อ (px) เลื่อนมาเจอไปแล้วนิดนึงค่อยเริ่มเล่น */
    easing: 'ease-out' /* จังหวะความสมูทของแอนิเมชัน */
});

document.addEventListener("DOMContentLoaded", function() {
    // ค้นหาทุกๆ อย่างที่มีคลาส reveal-fade-up
    const reveals = document.querySelectorAll(".reveal-fade-up");

    // สร้างตัวดักจับการเลื่อนจอ
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // ถ้าเลื่อนมาเห็นองค์ประกอบนั้นแล้ว
        if (entry.isIntersecting) {
          entry.target.classList.add("active"); // เติมคลาส active ให้โชว์ขึ้นมา
          observer.unobserve(entry.target); // ให้เล่นแอนิเมชันแค่รอบเดียวพอ
        }
      });
    }, { 
      threshold: 0.1, // เห็นแค่ 10% ของกล่องก็เริ่มแสดงผลเลย
      rootMargin: "0px 0px -50px 0px" // เผื่อระยะขอบล่างไว้นิดนึง จะได้ดูเป็นธรรมชาติ
    });

    // สั่งให้ตัวดักจับเริ่มทำงานกับทุกกล่อง
    reveals.forEach(reveal => {
      observer.observe(reveal);
    });
  });