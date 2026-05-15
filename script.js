const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){
  revealElements.forEach((element)=>{
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(elementTop < windowHeight - 100){
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event)=>{
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const rainContainer = document.querySelector(".rain");

function createRain(){
  const totalDrops = 90;

  for(let i = 0; i < totalDrops; i++){
    const drop = document.createElement("span");

    drop.classList.add("raindrop");
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.height = `${40 + Math.random() * 70}px`;
    drop.style.animationDuration = `${0.5 + Math.random() * 0.8}s`;
    drop.style.animationDelay = `${Math.random() * 2}s`;

    rainContainer.appendChild(drop);
  }
}

createRain();

const rainSound = document.getElementById("rainSound");
const bgMusic = document.getElementById("bgMusic");
const soundBtn = document.getElementById("soundBtn");

let isPlaying = false;

soundBtn.addEventListener("click", async ()=>{
  try{
    if(!isPlaying){
      rainSound.volume = 0.4;
      bgMusic.volume = 0.2;

      await rainSound.play();
      await bgMusic.play();

      soundBtn.textContent = "☔ Matikan Sound";
      isPlaying = true;
    }else{
      rainSound.pause();
      bgMusic.pause();

      soundBtn.textContent = "☔ Aktifkan Sound";
      isPlaying = false;
    }
  }catch(error){
    alert("Audio gagal diputar. Cek nama file, lokasi file, atau format audio.");
    console.log(error);
  }
});