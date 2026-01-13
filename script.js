document.addEventListener('DOMContentLoaded', () => {
    
    // Referencias
    const coverScreen = document.getElementById('cover-screen');
    const btnAbrir = document.getElementById('btnAbrir');
    const audioPlayer = document.getElementById('audioPlayer');
    const clickSound = document.getElementById('clickSound');
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab');

    // Zoom Refs
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('expanded-img');
    const closeModal = document.querySelector('.close-modal');
    const zoomableImages = document.querySelectorAll('.zoomable, .gallery-item img');

    function playClick() {
        clickSound.currentTime = 0;
        clickSound.volume = 0.6;
        clickSound.play().catch(e => {});
    }

    // ABRIR
    btnAbrir.addEventListener('click', () => {
        playClick();
        coverScreen.style.transform = 'translateY(-100%)';
        
        audioPlayer.volume = 0.5;
        audioPlayer.play().catch(e => console.log("Audio:", e));

        lanzarConfeti();
    });

    // NAVEGACIÓN
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            playClick();
            navBtns.forEach(b => b.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ZOOM
    zoomableImages.forEach(img => {
        img.addEventListener('click', () => {
            playClick();
            modal.style.display = "flex";
            modalImg.src = img.src;
        });
    });

    closeModal.addEventListener('click', () => { modal.style.display = "none"; });
    modal.addEventListener('click', (e) => {
        if(e.target === modal) modal.style.display = "none";
    });

    // CONFETI
    function lanzarConfeti() {
        const colores = ['#ff8fab', '#c5a3ff', '#ffd700', '#81d4fa'];
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
            confetti.style.top = -10 + 'px';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000);
        }
    }
});