
document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("motherCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const W = 900;
    const H = 650;

    const mask = document.createElement("canvas");
    mask.width = W;
    mask.height = H;

    const m = mask.getContext("2d");

    // =====================================
    // GAMBAR SILUET IBU DAN ANAK
    // =====================================

    function drawCharacter() {

        m.clearRect(0, 0, W, H);

        m.fillStyle = "#000";
        m.strokeStyle = "#000";
        m.lineCap = "round";
        m.lineJoin = "round";

        // =================================
        // IBU — TINGGI DAN LEBIH BESAR
        // =================================

        // Rambut panjang ibu
        m.beginPath();
        m.moveTo(230, 45);
        m.bezierCurveTo(145, 35, 120, 125, 140, 240);
        m.bezierCurveTo(120, 330, 150, 395, 185, 420);
        m.lineTo(290, 420);
        m.bezierCurveTo(325, 335, 320, 120, 275, 65);
        m.closePath();
        m.fill();

        // Wajah ibu
        m.beginPath();
        m.ellipse(230, 125, 51, 68, 0, 0, Math.PI * 2);
        m.fill();

        // Leher ibu
        m.fillRect(208, 185, 44, 65);

        // Badan ibu dengan gaun panjang
        m.beginPath();
        m.moveTo(190, 230);
        m.quadraticCurveTo(120, 245, 110, 340);
        m.lineTo(75, 565);
        m.quadraticCurveTo(225, 610, 365, 565);
        m.lineTo(330, 340);
        m.quadraticCurveTo(320, 245, 270, 230);
        m.closePath();
        m.fill();

        // =================================
        // ANAK — LEBIH PENDEK DAN KECIL
        // =================================

        // Rambut belakang anak
        m.beginPath();
        m.ellipse(590, 245, 42, 51, 0, 0, Math.PI * 2);
        m.fill();

        // Wajah anak
        m.beginPath();
        m.ellipse(590, 245, 34, 44, 0, 0, Math.PI * 2);
        m.fill();

        // Leher anak
        m.fillRect(576, 280, 28, 35);

        // Dua kepang kecil
        function makeBraid(x, y) {

            for (let i = 0; i < 8; i++) {

                const side = i % 2 === 0 ? -4 : 4;

                m.beginPath();
                m.ellipse(
                    x + side,
                    y + i * 9,
                    7,
                    10,
                    0,
                    0,
                    Math.PI * 2
                );

                m.fill();
            }

            // Ujung kepang
            m.beginPath();
            m.arc(x, y + 75, 5, 0, Math.PI * 2);
            m.fill();
        }

        makeBraid(548, 286);
        makeBraid(632, 286);

        // Badan anak dengan gaun
        m.beginPath();
        m.moveTo(560, 310);
        m.quadraticCurveTo(520, 320, 510, 380);
        m.lineTo(490, 535);
        m.quadraticCurveTo(590, 565, 690, 535);
        m.lineTo(670, 380);
        m.quadraticCurveTo(660, 320, 620, 310);
        m.closePath();
        m.fill();

        // =================================
        // LENGAN DAN TANGAN BERGANDENGAN
        // =================================

        // Lengan ibu
        m.beginPath();
        m.moveTo(315, 295);
        m.quadraticCurveTo(365, 330, 425, 365);
        m.lineWidth = 26;
        m.stroke();

        // Lengan anak
        m.beginPath();
        m.moveTo(520, 355);
        m.quadraticCurveTo(475, 360, 425, 365);
        m.lineWidth = 20;
        m.stroke();

        // Tangan yang bertemu
        m.beginPath();
        m.ellipse(425, 365, 16, 13, 0, 0, Math.PI * 2);
        m.fill();

        // =================================
        // KAKI IBU
        // =================================

        m.fillRect(145, 545, 65, 80);
        m.fillRect(250, 545, 65, 80);

        // =================================
        // KAKI ANAK
        // =================================

        m.fillRect(530, 520, 43, 105);
        m.fillRect(620, 520, 43, 105);

    }

    drawCharacter();


    // =====================================
    // KONVERSI SILUET MENJADI PARTIKEL KODE
    // =====================================

    const pixels = m.getImageData(0, 0, W, H).data;

    const code = [
        "0101", "1010", "{ }", "</>",
        "LOVE", "MAMA", "Naura", "0110",
        "const", "♡", "0100", "HOME",
        "=>", "true", "01", "function"
    ];

    const particles = [];

    for (let y = 5; y < H; y += 7) {

        for (let x = 5; x < W; x += 7) {

            const index = (y * W + x) * 4;

            if (pixels[index + 3] > 100) {

                particles.push({

                    x: Math.random() * W,
                    y: Math.random() * H,

                    targetX: x,
                    targetY: y,

                    word: code[
                        Math.floor(Math.random() * code.length)
                    ],

                    size: 7 + Math.random() * 2,

                    speed: 0.045 + Math.random() * 0.045

                });

            }

        }

    }


    // =====================================
    // ANIMASI KODE BERKUMPUL
    // =====================================

    function animate() {

        ctx.clearRect(0, 0, W, H);

        particles.forEach(p => {

            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;

            ctx.font = `bold ${p.size}px monospace`;
            ctx.fillStyle = "#080808";

            ctx.fillText(p.word, p.x, p.y);

        });

        requestAnimationFrame(animate);

    }

    animate();


    // =====================================
    // SURPRISE BUTTON
    // =====================================

    const button = document.getElementById("surpriseButton");
    const message = document.getElementById("surpriseMessage");

    if (button && message) {

        button.addEventListener("click", () => {

            message.classList.toggle("show");

            button.textContent = message.classList.contains("show")
                ? "MESSAGE OPENED ♡"
                : "OPEN MY SURPRISE ♡";

        });

    }

});

