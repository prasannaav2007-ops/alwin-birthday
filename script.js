const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");
const giftBox = document.getElementById("giftBox");
const card = document.getElementById("card");
const popSound = document.getElementById("popSound");

intro.addEventListener("click", () => {
    intro.style.display = "none";
    mainContent.classList.remove("hidden");
    music.play().catch(()=>{});
});

giftBox.addEventListener("click", () => {
    giftBox.classList.add("open");
    popSound.play().catch(()=>{});
    setTimeout(() => {
        giftBox.style.display = "none";
        card.classList.remove("hidden");
    }, 900);
});

card.addEventListener("click", () => {
    card.classList.toggle("flipped");
});

/* FIREWORKS */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles=[];

function createFirework(){
    const x=Math.random()*canvas.width;
    const y=Math.random()*canvas.height*0.6;
    for(let i=0;i<70;i++){
        particles.push({
            x,y,
            angle:Math.random()*2*Math.PI,
            speed:Math.random()*5+2,
            alpha:1,
            color:`hsl(${Math.random()*360},100%,60%)`
        });
    }
}

function animate(){
    ctx.fillStyle="rgba(0,0,0,0.2)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,i)=>{
        p.x+=Math.cos(p.angle)*p.speed;
        p.y+=Math.sin(p.angle)*p.speed;
        p.alpha-=0.02;

        ctx.globalAlpha=p.alpha;
        ctx.beginPath();
        ctx.arc(p.x,p.y,2,0,Math.PI*2);
        ctx.fillStyle=p.color;
        ctx.fill();

        if(p.alpha<=0) particles.splice(i,1);
    });

    ctx.globalAlpha=1;
    requestAnimationFrame(animate);
}

setInterval(createFirework,1200);
animate();