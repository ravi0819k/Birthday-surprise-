// Birthday Date
const birthday = new Date("July 8, 2026 00:00:00").getTime();

const countdownPage = document.getElementById("countdownPage");
const birthdayPage = document.getElementById("birthdayPage");
const music = document.getElementById("music");

const timer = setInterval(() => {

const now = new Date().getTime();

const distance = birthday - now;

if(distance <= 0){

clearInterval(timer);

countdownPage.style.display = "none";
birthdayPage.style.display = "block";

// Music
music.play().catch(()=>{});

// Confetti
confetti();

return;

}

const days = Math.floor(distance / (1000*60*60*24));

const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));

const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));

const seconds = Math.floor((distance % (1000*60)) / 1000);

document.getElementById("days").innerHTML = days;

document.getElementById("hours").innerHTML = hours;

document.getElementById("minutes").innerHTML = minutes;

document.getElementById("seconds").innerHTML = seconds;

},1000);


// Simple Confetti

function confetti(){

for(let i=0;i<150;i++){

let c=document.createElement("div");

c.style.position="fixed";

c.style.width="10px";

c.style.height="10px";

c.style.background=`hsl(${Math.random()*360},100%,50%)`;

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.borderRadius="50%";

c.style.zIndex="9999";

c.style.transition="4s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.style.transform=`translateY(${window.innerHeight+200}px) rotate(720deg)`;

},100);

setTimeout(()=>{

c.remove();

},4500);

}

}


// Photo Slideshow

const photos=document.querySelectorAll(".gallery img");

let current=0;

setInterval(()=>{

photos.forEach((img,index)=>{

img.style.display=index===current?"block":"none";

});

current++;

if(current>=photos.length){

current=0;

}

},3000);