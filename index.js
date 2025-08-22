document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    function showImage(index) {
        galleryItems.forEach((item, i) => {
            item.classList.remove('active');
            if (i === index) {
                item.classList.add('active');
            }
        });
    }

    function showNextImage() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        showImage(currentIndex);
    }

    function showPrevImage() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        showImage(currentIndex);
    }

    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);

    // Auto-advance the gallery every few seconds
    setInterval(showNextImage, 5000); // Change image every 5 seconds

    // Confetti effect on load
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#e94e77', '#f7b731', '#4a90e2', '#6dd5ed', '#f06292'];

    function createConfetti() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * -10;
        const width = Math.random() * 8 + 4;
        const height = Math.random() * 12 + 8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const tilt = Math.random() * 10;
        const tiltAngle = 0;
        const tiltAngleIncrement = Math.random() * 0.1;
        const velocity = {
            x: Math.random() * 3 - 1.5,
            y: Math.random() * 2 + 3
        };

        particles.push({
            x,
            y,
            width,
            height,
            color,
            tilt,
            tiltAngle,
            tiltAngleIncrement,
            velocity
        });
    }

    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.width / 2, p.y + p.height);
            ctx.lineTo(p.x - p.width / 2, p.y + p.height);
            ctx.closePath();
            ctx.fill();
        });
    }

    function updateConfetti() {
        particles.forEach(p => {
            p.x += p.velocity.x;
            p.y += p.velocity.y;
            p.tiltAngle += p.tiltAngleIncrement;
            p.tilt = Math.cos(p.tiltAngle);
        });

        particles = particles.filter(p => p.y < canvas.height);
    }

    function animateConfetti() {
        requestAnimationFrame(animateConfetti);
        drawConfetti();
        updateConfetti();
    }

    for (let i = 0; i < 100; i++) {
        setTimeout(createConfetti, i * 50);
    }

    animateConfetti();

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});