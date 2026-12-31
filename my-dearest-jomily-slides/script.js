const defaults={
 name:"Jomily",
 heroTitle:"My dearest Jomily ♡",
 heroIntro:"If I could wrap every good thought I have about you into a gift, it would look a little like this.",
 birthdayHeading:"Happy Birthday, Jomily!",
 birthdayIntro:"Today, the world gets to celebrate the person who makes my world brighter.",
 letterTitle:"Happy Birthday, my love.",
 letter:"Happy birthday, my love.\\n\\nI hope today reminds you how special you are, not just to me, but to everyone lucky enough to know you. I wish you a year filled with peace, answered prayers, brave new beginnings, and little moments that make your heart feel full. You deserve to be celebrated in ways both big and small.\\n\\nThank you for letting me be part of your life. I know we are not perfect, and I know that love is not always made of easy days. But I am grateful for the laughter, the lessons, the memories, and every chance we get to understand each other a little better. I hope I can keep being someone who cheers for you, believes in you, and reminds you that you never have to make yourself smaller to be loved.\\n\\nMay this new chapter be gentle with you. May you grow into everything you dream of becoming. And whenever the days get difficult, I hope you remember that there is someone here who is proud of you, rooting for you, and wishing you the very best.\\n\\nEnjoy your day, beautiful. You deserve all the happiness this world can give.\\n\\nI love you. Happy birthday. ♡",
 signature:"Always yours,",
 closing:"Thank you for being you. That's already more than enough.",
 reasons:["Your smile makes an ordinary day feel special.","I love how your eyes light up when you talk about something you like.","You make me want to become a better person.","Even the simplest moments feel memorable with you.","I admire how you keep going, even when things are difficult."],
 quizQuestion:"What is one thing I never get tired of?",
 quizChoices:["Hearing your stories","Doing laundry","Losing my keys"],
 quizCorrect:0
};
let data={...defaults}; let reasonIndex=0; let audioURL=null;
const $=id=>document.getElementById(id);
function load(){try{data={...defaults,...JSON.parse(localStorage.getItem("lovePageSettings")||"{}")}}catch{}}
function apply(){
 $("heroTitle").textContent=data.heroTitle;$("heroIntro").textContent=data.heroIntro;
 $("birthdayHeading").textContent=data.birthdayHeading;$("birthdayIntro").textContent=data.birthdayIntro;
 $("letterTitle").textContent=data.letterTitle;$("longLetter").textContent=data.letter;$("letterSignature").textContent=data.signature;
 $("closingLine").textContent=data.closing;$("footerName").textContent=data.name;$("footerYear").textContent=new Date().getFullYear();
 $("quizQuestion").textContent=data.quizQuestion;
 document.documentElement.style.setProperty("--accent",$("colorInput").value||"#d95782");
}
function openSettings(on){$("settingsPanel").classList.toggle("open",on);$("scrim").classList.toggle("show",on)}
function fillSettings(){
 $("nameInput").value=data.name;$("heroTitleInput").value=data.heroTitle;$("heroIntroInput").value=data.heroIntro;
 $("birthdayHeadingInput").value=data.birthdayHeading;$("birthdayIntroInput").value=data.birthdayIntro;
 $("letterInput").value=data.letter;$("signatureInput").value=data.signature;$("closingInput").value=data.closing;
 $("reasonsInput").value=data.reasons.join("\n");$("quizQuestionInput").value=data.quizQuestion;
 $("quizInput").value=data.quizChoices.join("\n");$("colorInput").value="#d95782";
}
$("settingsBtn").onclick=()=>openSettings(true);$("closeSettings").onclick=$("scrim").onclick=()=>openSettings(false);
$("saveSettings").onclick=()=>{
 data={...data,name:$("nameInput").value,heroTitle:$("heroTitleInput").value,heroIntro:$("heroIntroInput").value,
 birthdayHeading:$("birthdayHeadingInput").value,birthdayIntro:$("birthdayIntroInput").value,letter:$("letterInput").value,
 signature:$("signatureInput").value,closing:$("closingInput").value,reasons:$("reasonsInput").value.split("\n").map(x=>x.trim()).filter(Boolean),
 quizQuestion:$("quizQuestionInput").value,quizChoices:$("quizInput").value.split("\n").map(x=>x.trim()).filter(Boolean)};
 localStorage.setItem("lovePageSettings",JSON.stringify(data));apply();setupQuiz();openSettings(false);
};
$("openBirthday").onclick=()=>{$("letterModal").classList.add("open");$("letterModal").setAttribute("aria-hidden","false")};
function closeLetter(){$("letterModal").classList.remove("open");$("letterModal").setAttribute("aria-hidden","true")}
$("closeLetter").onclick=$("letterDone").onclick=closeLetter;
$("letterModal").onclick=e=>{if(e.target===$("letterModal"))closeLetter()};
$("reasonBtn").onclick=()=>{const list=data.reasons.length?data.reasons:defaults.reasons;$("reasonText").textContent=list[reasonIndex%list.length];reasonIndex++};
function setupQuiz(){
 $("quizQuestion").textContent=data.quizQuestion;$("quizFeedback").textContent="";
 $("quizChoices").innerHTML="";
 data.quizChoices.forEach((choice,i)=>{const b=document.createElement("button");b.textContent=choice;b.onclick=()=>{$("quizFeedback").textContent=i===data.quizCorrect?"You know me so well. That's one of my favorite things about you. ♡":"Not quite! But you still get a kiss for trying. Try again. ♡"}; $("quizChoices").appendChild(b)});
}
$("startQuiz").onclick=()=>{setupQuiz();$("quizFeedback").textContent="Pick your answer above!";};
$("wishBtn").onclick=()=>{$("wishFeedback").textContent="Wish made! I hope the universe is listening. ✨";burst()};
function burst(){for(let i=0;i<24;i++){const s=document.createElement("span");s.textContent=["♡","✦","✿","♥"][i%4];s.className="burst";s.style.cssText=`position:fixed;z-index:30;left:${45+Math.random()*10}%;top:50%;font-size:${14+Math.random()*20}px;color:var(--accent);pointer-events:none;transition:transform 1.1s,opacity 1.1s`;document.body.appendChild(s);requestAnimationFrame(()=>{s.style.transform=`translate(${(Math.random()-.5)*380}px,${-80-Math.random()*280}px) rotate(${Math.random()*200}deg)`;s.style.opacity=0});setTimeout(()=>s.remove(),1200)}}
function setPhoto(inputId,imgId){$(inputId).onchange=e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/"))return alert("Please choose an image file.");const reader=new FileReader();reader.onload=()=>$(imgId).src=reader.result;reader.readAsDataURL(f)}}
setPhoto("heroUpload","heroPhoto");setPhoto("photoUpload1","galleryPhoto1");setPhoto("photoUpload2","galleryPhoto2");setPhoto("photoUpload3","galleryPhoto3");
$("musicInput").onchange=e=>{const f=e.target.files[0];if(!f)return;if(audioURL)URL.revokeObjectURL(audioURL);audioURL=URL.createObjectURL(f);$("music").src=audioURL};
$("musicBtn").onclick=async()=>{if(!$("music").src){alert("Choose a music file in Settings first.");return}if($("music").paused){try{await $("music").play();$("musicBtn").textContent="Ⅱ"}catch{alert("Tap the music button again to allow playback.")}}else{$("music").pause();$("musicBtn").textContent="♫"}};
load();fillSettings();apply();setupQuiz();

// Floating hearts background
const c=$("hearts"),ctx=c.getContext("2d");let particles=[];
function resize(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
window.addEventListener("resize",resize);resize();
function seed(){return{x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight,size:6+Math.random()*9,speed:.4+Math.random()*.8}}
particles=Array.from({length:22},seed);
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles.forEach(p=>{p.y+=p.speed;ctx.globalAlpha=.2;ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent");ctx.font=`${p.size*2}px serif`;ctx.fillText("♥",p.x,p.y);if(p.y>innerHeight+20)Object.assign(p,seed())});requestAnimationFrame(animate)}animate();


// Slide-style navigation: each main section is a separate screen.
const slides = Array.from(document.querySelectorAll("main .slide"));
let currentSlide = 0;
function showSlide(index){
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide,i)=>{
    slide.classList.toggle("active", i === currentSlide);
    slide.setAttribute("aria-hidden", i === currentSlide ? "false" : "true");
  });
  $("slideCount").textContent = `${String(currentSlide+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
  $("prevSlide").disabled = currentSlide === 0;
  $("nextSlide").disabled = currentSlide === slides.length - 1;
  $("prevSlide").style.opacity = currentSlide === 0 ? ".35" : "1";
  $("nextSlide").style.opacity = currentSlide === slides.length - 1 ? ".35" : "1";
  document.querySelectorAll(".slide-dot").forEach((dot,i)=>dot.classList.toggle("active",i===currentSlide));
  history.replaceState(null,"",`#${slides[currentSlide].id}`);
}
const dots=$("slideDots");
slides.forEach((slide,i)=>{
  const dot=document.createElement("button");
  dot.className="slide-dot";dot.type="button";dot.setAttribute("aria-label",`Go to slide ${i+1}`);
  dot.onclick=()=>showSlide(i);dots.appendChild(dot);
});
$("prevSlide").onclick=()=>showSlide(currentSlide-1);
$("nextSlide").onclick=()=>showSlide(currentSlide+1);
document.querySelectorAll("nav a[data-slide]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showSlide(Number(a.dataset.slide))}));
document.querySelectorAll('a[href="#birthday"],a[href="#memories"],a[href="#home"]').forEach(a=>{
  if(!a.closest("nav")) a.addEventListener("click",e=>{const target=a.getAttribute("href");const i=slides.findIndex(s=>"#"+s.id===target);if(i>=0){e.preventDefault();showSlide(i)}});
});
showSlide(0);
