document.addEventListener("DOMContentLoaded",()=>{
  createParticles();
  setupTilt();
});

function goToPage(page){
  document.body.style.opacity=0;
  setTimeout(()=>window.location.href=page,500);
}

function startJourney(){
  playMusic();
  goToPage('page2.html');
}

function checkPassword(){
  // Accept any password
  document.getElementById('lock-screen').style.display='none';
  secretAnimation();
  playMusic();
}

function playMusic(){
  const music=document.getElementById("music");
  if(music){music.volume=0.5; music.play().catch(()=>{});}
}

function secretAnimation(){
  for(let i=0;i<30;i++){
    const heart=document.createElement('img');
    heart.src='heart.png'; // Replace with your floating heart image
    heart.className='particle';
    heart.style.left=Math.random()*100+'vw';
    heart.style.width=(20+Math.random()*20)+'px';
    heart.style.animationDuration=(3+Math.random()*5)+'s';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),5000);
  }
}

// 3D tilt effect
function setupTilt(){
  if(window.DeviceOrientationEvent){
    window.addEventListener('deviceorientation',(e)=>{
      document.querySelectorAll('.card').forEach(card=>{
        card.style.transform=rotateY(${e.gamma/10}deg) rotateX(${e.beta/20}deg);
      });
    });
  }else{
    document.addEventListener('mousemove',(e)=>{
      document.querySelectorAll('.card').forEach(card=>{
        const x=(window.innerWidth/2-e.clientX)/50;
        const y=(window.innerHeight/2-e.clientY)/50;
        card.style.transform=rotateY(${x}deg) rotateX(${y}deg);
      });
    });
  }
}

// Floating heart/flower/petal images
function createParticles(){
  const images=['heart.png','flower.png','petal.png'];
  for(let i=0;i<40;i++){
    const p=document.createElement('img');
    p.src=images[Math.floor(Math.random()*images.length)];
    p.className='particle';
    p.style.left=Math.random()*100+'vw';
    p.style.width=(20+Math.random()*20)+'px';
    p.style.animationDuration=(3+Math.random()*5)+'s';
    document.body.appendChild(p);
  }
}