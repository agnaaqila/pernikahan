// Smooth scroll untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Countdown Timer
var countDownDate = new Date("Oct 20, 2025 08:00:00").getTime();

function renderCountdown(days, hours, minutes, seconds) {
  return `
    <div class="countdown-circle">
      ${days}
      <div class="countdown-label">hari</div>
    </div>
    <div class="countdown-circle">
      ${hours}
      <div class="countdown-label">jam</div>
    </div>
    <div class="countdown-circle">
      ${minutes}
      <div class="countdown-label">menit</div>
    </div>
    <div class="countdown-circle">
      ${seconds}
      <div class="countdown-label">detik</div>
    </div>
  `;
}

var x = setInterval(function() {
  var now = new Date().getTime();
  var distance = countDownDate - now;

  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  var countdownEl = document.getElementById("countdown");
  if (distance < 0) {
    clearInterval(x);
    countdownEl.innerHTML = "Acara telah dimulai!";
  } else {
    countdownEl.innerHTML = renderCountdown(days, hours, minutes, seconds);
  }

}, 1000);

// Animasi fade-in untuk section utama
document.addEventListener("DOMContentLoaded", function() {
  var sections = document.querySelectorAll(".hero, #acara, #story, #gallery, #rsvp, #lokasi");
  sections.forEach(function(section, i) {
    setTimeout(function() {
      section.classList.add("fade-in");
    }, 300 + i * 200);
  });
});

// RSVP interaktif dan animasi
document.getElementById("rsvpBtn").addEventListener("click", function() {
  var form = document.getElementById("rsvpForm");
  form.classList.add("show");
  form.style.display = "block";
});

document.getElementById("submitRsvp").addEventListener("click", function() {
  var nama = document.getElementById("namaTamu").value;
  var result = document.getElementById("rsvpResult");
  if(nama.trim() !== "") {
    result.innerHTML = `<div class='alert alert-success mt-3'>Terima kasih, <strong>${nama}</strong> sudah konfirmasi kehadiran!</div>`;
    document.getElementById("rsvpForm").style.display = "none";
  } else {
    result.innerHTML = `<div class='alert alert-danger mt-3'>Silakan isi nama Anda terlebih dahulu.</div>`;
  }
});
