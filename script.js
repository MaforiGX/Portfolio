const canvas = document.getElementById("stars-bg");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();

window.addEventListener("resize", resize);

const stars = [];

for (let i = 0; i < 200; i++) {

    stars.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
        speed: Math.random() * 0.3 + 0.1

    });

}

function animate() {

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

        ctx.fill();

        star.y+=star.speed;

        if(star.y>canvas.height){

            star.y=0;

            star.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(animate);

}

animate();
// ===========================
// PORTFOLIO FILTER
// ===========================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            } else {

                if (card.dataset.category === filter) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            }

        });

    });

});


// ===========================
// MODAL
// ===========================

const modal = document.getElementById("projectModal");

const modalVideo = document.getElementById("modalVideo");

const modalTitle = document.getElementById("modalTitle");

const modalDate = document.getElementById("modalDate");

const modalPlatform = document.getElementById("modalPlatform");

const modalDescription = document.getElementById("modalDescription");

const modalAuthor = document.getElementById("modalAuthor");

const modalRole = document.getElementById("modalRole");

const modalSoftware = document.getElementById("modalSoftware");

const modalLink = document.getElementById("modalLink");

const modalCategory = document.getElementById("modalCategory");

const closeModal = document.querySelector(".close");


projectCards.forEach(card => {

    card.addEventListener("click", () => {

        modal.classList.add("show");

        modalVideo.src = card.dataset.video;

        modalTitle.textContent = card.dataset.title;

        modalAuthor.textContent = card.dataset.author;

        modalRole.textContent = card.dataset.role;

        modalSoftware.textContent = card.dataset.software;

        modalDate.textContent = card.dataset.date;

        modalPlatform.textContent = card.dataset.platform;

        modalDescription.textContent = card.dataset.description;

        modalCategory.textContent = card.dataset.category.toUpperCase();

modalLink.href = card.dataset.link;

        modalVideo.load();

        modalVideo.play().catch(() => {});

    });

});


closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

    modalVideo.pause();
    modalVideo.currentTime = 0;

});


window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("show");

        modalVideo.pause();
        modalVideo.currentTime = 0;
    }

});

const sections = document.querySelectorAll(".hidden-section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-section");

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{
    observer.observe(section);
}); 

document.querySelectorAll(".hidden-section").forEach(section=>{

    observer.observe(section);

});

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.background="rgba(5,5,5,.92)";
        header.style.backdropFilter="blur(25px)";

    }else{

        header.style.background="rgba(5,5,5,.75)";
        header.style.backdropFilter="blur(18px)";

    }

});

const navLinks = document.querySelectorAll("nav a");
const pageSections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});