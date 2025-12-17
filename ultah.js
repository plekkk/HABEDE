// =======================
// LOGIN
// =======================
const correctPassword = "26122004";

const loginBtn = document.getElementById("btn-login");
const errorMsg = document.getElementById("error-msg");

loginBtn.addEventListener("click", () => {
    const input = document.getElementById("pass").value;

    if (input === correctPassword) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("slide-container").classList.remove("hidden");
        updateSlide();
    } else {
        errorMsg.textContent = "coba lagi yaa, jangan lah sampe salah lagiii";
    }
});

// =======================
// SLIDE SETUP
// =======================
let currentSlide = 1;
const totalSlides = 4;

const slides = document.querySelectorAll(".slide");
const audio = document.getElementById("lagu");

let videoTimer = null;
const VIDEO_DURATION = 220 * 1000; // 3 menit 29 detik

// =======================
// UPDATE SLIDE
// =======================
function updateSlide() {

    slides.forEach((slide, index) => {
        slide.style.display = (index + 1 === currentSlide) ? "block" : "none";
    });

    // hentikan semua timer & audio
    clearTimeout(videoTimer);
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }

    // ================= VIDEO SLIDE 2 =================
    if (currentSlide === 2) {

        const iframe = document.querySelector("#slide2 iframe");
        if (iframe) iframe.src = iframe.src; // reload video

        // AUTO LANJUT SETELAH VIDEO SELESAI
        videoTimer = setTimeout(() => {
            currentSlide = 3;
            updateSlide();
        }, VIDEO_DURATION);
    }

    // ================= AUDIO SLIDE 3 & 4 =================
    if (currentSlide === 3 || currentSlide === 4) {
        if (audio) audio.play().catch(() => {});
    }
}

// =======================
// NAVIGASI
// =======================
function nextSlide() {
    if (currentSlide < totalSlides) {
        clearTimeout(videoTimer);
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        clearTimeout(videoTimer);
        currentSlide--;
        updateSlide();
    }
}

// =======================
// KLIK UNTUK NEXT (DESKTOP)
// =======================
document.addEventListener("click", () => {
    if (!document.getElementById("login-container").classList.contains("hidden")) return;
    nextSlide();
});

// =======================
// SWIPE UNTUK HP
// =======================
let startX = 0;
let endX = 0;
const threshold = 60;

document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    let diff = endX - startX;

    if (diff > threshold) prevSlide();
    if (diff < -threshold) nextSlide();
});
