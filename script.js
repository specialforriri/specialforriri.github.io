const envelope = document.getElementById('envelope');
const instruction = document.querySelector('.instruction');
const heartsContainer = document.getElementById('hearts-container');

envelope.addEventListener('click', (e) => {
    // Jika surat sudah terbuka dan yang diklik adalah area teks untuk scroll,
    // maka jangan tutup amplopnya.
    if (envelope.classList.contains('open') && e.target.closest('.scrolling-text')) {
        return;
    }

    envelope.classList.toggle('open');
    
    if(envelope.classList.contains('open')) {
        instruction.innerText = "Scroll pesannya ya! ❤️";
        startHeartRain();
    } else {
        instruction.innerText = "Klik amplopnya ya! ✨";
        heartsContainer.innerHTML = ''; // Bersihkan hujan saat tutup
    }
});

function startHeartRain() {
    const symbols = ['❤️', '💖', '✨', '🌸', '🍭'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart-drop');
            heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heartsContainer.appendChild(heart);
            
            // Hapus elemen setelah jatuh agar ngga berat
            setTimeout(() => heart.remove(), 5000);
        }, i * 150);
    }
}
const bgDecor = document.getElementById('bg-decor');

function startBackgroundDecor() {
    const items = ['🌸','🧸','💖','🌷','🎀','💕','🍓'];

    for(let i = 0; i < 25; i++){
        const el = document.createElement('div');
        el.classList.add('bg-item');
        el.innerText = items[Math.floor(Math.random() * items.length)];
        
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 10 + 10) + 's';
        el.style.fontSize = (Math.random() * 20 + 20) + 'px';
        el.style.animationDelay = Math.random() * 5 + 's';
        
        bgDecor.appendChild(el);
    }
}

startBackgroundDecor();
const sparkleLayer = document.createElement('div');
sparkleLayer.classList.add('sparkle-bg');
document.body.appendChild(sparkleLayer);

for(let i=0;i<40;i++){
    const dot = document.createElement('div');
    dot.classList.add('sparkle-dot');
    dot.style.left = Math.random()*100 + 'vw';
    dot.style.top = Math.random()*100 + 'vh';
    dot.style.animationDelay = Math.random()*2 + 's';
    sparkleLayer.appendChild(dot);
}