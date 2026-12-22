const $ = (selector) => document.querySelector(selector);
const song = $("#loveSong");
const musicButton = $("#musicButton");
const toast = $("#toast");

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try {
      await song.play();
      musicButton.innerHTML = "♫ <span>Pause song</span>";
    } catch {
      notify("assets ফোল্ডারে love-song.mp3 যোগ করে আবার চেষ্টা করো।");
    }
  } else {
    song.pause();
    musicButton.innerHTML = "♫ <span>Our song</span>";
  }
});

$("#beginButton").addEventListener("click", () => {
  $("#letter").scrollIntoView({ behavior: "smooth" });
  notify("এই কথাগুলো শুধু তোমার জন্য, Aisha ♡");
});

$("#envelope").addEventListener("click", () => {
  const envelope = $("#envelope");
  const opened = envelope.classList.toggle("open");
  $("#loveLetter").classList.toggle("show", opened);
  $("#tapNote").textContent = opened ? "A letter written with love, just for you ♡" : "Tap the envelope to open your letter";
  if (opened) {
    setTimeout(() => $("#loveLetter").scrollIntoView({ behavior: "smooth", block: "center" }), 450);
    heartBurst(20);
  }
});

$("#photoInput").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    notify("একটি ছবি নির্বাচন করো।");
    return;
  }
  const previewUrl = URL.createObjectURL(file);
  document.querySelectorAll('img[src="assets/couple.jpg"]').forEach((img) => {
    img.src = previewUrl;
  });
  notify("ছবিটি preview-তে যোগ হয়েছে! অনলাইনে রাখতে assets/couple.jpg বদলাবে।");
});

$("#foreverButton").addEventListener("click", () => {
  heartBurst(42);
  notify("Zisan-এর ভালোবাসা সবসময় Aisha-র সঙ্গে থাকুক। ∞");
});

function heartBurst(amount = 20) {
  const symbols = ["♡", "♥", "✦", "💗"];
  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("span");
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.cssText = `position:fixed;z-index:30;left:${Math.random()*100}vw;bottom:-28px;color:${Math.random()>.5?"#ff70dc":"#ffd0f3"};font-size:${14+Math.random()*25}px;pointer-events:none;text-shadow:0 0 12px #ff3bc8`;
    document.body.appendChild(particle);
    const drift = (Math.random() - .5) * 180;
    const animation = particle.animate([
      { transform: "translate3d(0,0,0) rotate(0deg)", opacity: 0 },
      { opacity: 1, offset: .12 },
      { transform: `translate3d(${drift}px,-${innerHeight+100}px,0) rotate(${Math.random()*300-150}deg)`, opacity: 0 }
    ], { duration: 2400 + Math.random()*1700, easing: "cubic-bezier(.2,.65,.35,1)" });
    animation.onfinish = () => particle.remove();
  }
}

// Soft falling rose-petal symbols; decorative only.
const petalLayer = $("#petalLayer");
function makePetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > .5 ? "♥" : "✿";
  petal.style.left = `${Math.random()*100}%`;
  petal.style.fontSize = `${9 + Math.random()*13}px`;
  petal.style.setProperty("--drift", `${(Math.random()-.5)*180}px`);
  petal.style.animationDuration = `${8 + Math.random()*9}s`;
  petalLayer.appendChild(petal);
  setTimeout(() => petal.remove(), 18000);
}
for (let i = 0; i < 12; i++) setTimeout(makePetal, i*550);
setInterval(makePetal, 1100);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Music starts only after the visitor taps the music button (browser autoplay rules).
