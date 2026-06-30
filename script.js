window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        loader.classList.add("hide");

    },800);

});
const themeToggle = document.getElementById("themeToggle");


themeToggle.addEventListener("click",()=>{


    document.body.classList.toggle("light");


    const icon = themeToggle.querySelector(".moon");


    if(document.body.classList.contains("light")){

        icon.textContent="☀️";

    }
    else{

        icon.textContent="🌙";

    }


    localStorage.setItem(

        "beatflow-theme",

        document.body.classList.contains("light")
        ? "light"
        : "dark"

    );


});
const savedTheme = localStorage.getItem("beatflow-theme");


if(savedTheme==="light"){

    document.body.classList.add("light");

    document.querySelector(".moon").textContent="☀️";

}
const hamburger =
document.getElementById("hamburger");


const nav =
document.querySelector(".nav");


hamburger.addEventListener("click",()=>{


    nav.classList.toggle("mobile-open");


    hamburger.classList.toggle("active");


});
const cursorGlow =
document.querySelector(".cursor-glow");


document.addEventListener(
"mousemove",
(e)=>{


    cursorGlow.style.left =
    e.clientX+"px";


    cursorGlow.style.top =
    e.clientY+"px";


});
const faqItems =
document.querySelectorAll(".faq-item");


faqItems.forEach(item=>{


    const button =
    item.querySelector(".faq-question");


    button.addEventListener("click",()=>{


        faqItems.forEach(other=>{


            if(other!==item){

                other.classList.remove("active");

            }


        });


        item.classList.toggle("active");


    });


});
const scrollBtn =
document.getElementById("scrollTop");


window.addEventListener(
"scroll",
()=>{


    if(window.scrollY > 500){

        scrollBtn.classList.add("show");

    }
    else{

        scrollBtn.classList.remove("show");

    }


});



scrollBtn.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});
const revealElements =
document.querySelectorAll(
".feature-card, .pricing-card, .testimonial, .why-card, .dashboard, .cta-box"
);



const observer =
new IntersectionObserver(

(entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("reveal");


            setTimeout(()=>{

                entry.target.classList.add("active");

            },100);


        }


    });


},

{

    threshold:.15

}

);



revealElements.forEach(el=>{


    el.classList.add("reveal");


    observer.observe(el);


});
document.querySelectorAll(
'a[href^="#"]'
)

.forEach(link=>{


    link.addEventListener(
    "click",
    e=>{


        const target =
        document.querySelector(
        link.getAttribute("href")
        );


        if(target){


            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });


        }


    });


});
const playButton =
document.querySelector(".play");


let playing=false;


playButton.addEventListener(
"click",
()=>{


    playing=!playing;


    if(playing){


        playButton.textContent="⏸";


    }
    else{


        playButton.textContent="▶";


    }


});
