// PASSWORD
function unlock(){

if(document.getElementById("password").value!="myqueen"){
alert("Wrong Password");
return;
}

document.getElementById("login").style.display="none";

let n=5;

document.getElementById("countdown").style.display="block";

let timer=setInterval(function(){

document.getElementById("countdown").innerHTML=n;
n--;

if(n<0){

clearInterval(timer);

document.getElementById("countdown").style.display="none";

document.getElementById("main").style.display="block";

// start everything AFTER UI loads
setTimeout(()=>{
startSlideshow();
typeMessage();
startMusic();
},500);

}

},1000);
}


// MUSIC FIX
function startMusic(){
let music=document.getElementById("music");
if(music){
music.src="https://www.youtube.com/embed/TSgugCxEg6Y?autoplay=1";
}
}



// PHOTOS
let photos=[
"https://i.ibb.co/pB8P5nWf/IMG-20260618-115458-997.jpg",
"https://i.ibb.co/V4B2P6x/Screenshot-20260618-115542-Telegram.jpg",
"https://i.ibb.co/JWj6Wbrz/IMG-20260618-115503-673.jpg",
"https://i.ibb.co/PvT6PWFM/Screenshot-20260618-115516-Telegram.jpg"
];

let captions=[
"❤️ Happy Birthday my dear sister Selamawit Tsega.",
"🌹 Your smile makes every day beautiful.",
"🎉 May all your dreams come true.",
"🎂 Wishing you happiness and success forever."
];

let current=0;

function startSlideshow(){

showPhoto(0);

setInterval(()=>{
current++;
if(current>=photos.length) current=0;
showPhoto(current);
},4000);

}

function showPhoto(i){
document.getElementById("photo").src=photos[i];
document.getElementById("caption").innerHTML=captions[i];
}



// TYPEWRITER
function typeMessage(){

let msg="Happy Birthday my dear sister Selamawit Tsega. May God bless you with happiness, success, good health, and many beautiful years ahead. ❤️";

let box=document.getElementById("letter");

let i=0;

let t=setInterval(()=>{
box.innerHTML=msg.slice(0,i);
i++;
if(i>msg.length) clearInterval(t);
},40);

}



// EMOJI RAIN (FIXED)
const canvas=document.getElementById("bg");
const ctx=canvas.getContext("2d");

function resize(){
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
}

resize();
window.addEventListener("resize",resize);

const emojis=["🎂","🎉","🎈","🎁","❤️","🌹","✨","🥳","💚","⭐"];

const size=28;
let cols=0;
let drops=[];

function init(){
cols=Math.floor(canvas.width/size);
drops=[];
for(let i=0;i<cols;i++){
drops[i]=1;
}
}

init();

function draw(){

ctx.fillStyle="rgba(0,0,0,0.08)";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.font=size+"px serif";

for(let i=0;i<drops.length;i++){

let e=emojis[Math.floor(Math.random()*emojis.length)];

ctx.fillStyle="white";

ctx.fillText(e,i*size,drops[i]*size);

if(drops[i]*size>canvas.height && Math.random()>0.97){
drops[i]=0;
}

drops[i]+=0.6;
}

}

setInterval(draw,50);
