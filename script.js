/* =========================
SLIDER
========================= */

const slides = document.querySelectorAll(".slides");

if(slides.length > 0){

    let currentSlide = 0;

    function showSlide(index){

        slides.forEach(slide => {
            slide.style.display = "none";
        });

        slides[index].style.display = "block";
    }

    function nextSlide(){

        currentSlide++;

        if(currentSlide >= slides.length){
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }

    window.plusSlides = function(n){

        currentSlide += n;

        if(currentSlide >= slides.length){
            currentSlide = 0;
        }

        if(currentSlide < 0){
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    }

    showSlide(currentSlide);

    setInterval(nextSlide, 4000);
}

/* =========================
SCROLL ANIMATIONS
========================= */

const hiddenElements = document.querySelectorAll('.hidden');

if(hiddenElements.length > 0){

    window.addEventListener('scroll', () => {

        hiddenElements.forEach(el => {

            const elementTop = el.getBoundingClientRect().top;

            const windowHeight = window.innerHeight;

            if(elementTop < windowHeight - 100){

                el.classList.add('show');

            }

        });

    });

}

/* =========================
ACCORDION FAQ
========================= */

const accordion = document.querySelectorAll(".accordion-btn");

if(accordion.length > 0){

    accordion.forEach(button => {

        button.addEventListener("click", () => {

            const content = button.nextElementSibling;

            if(content.style.maxHeight){

                content.style.maxHeight = null;

            }else{

                content.style.maxHeight =
                content.scrollHeight + "px";
            }

        });

    });

}

/* =========================
GALERÍA CARRUSEL
========================= */

const track = document.querySelector('.carousel-track');

if(track){

    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    nextBtn.addEventListener('click', () => {

        track.scrollBy({
            left:350,
            behavior:"smooth"
        });

    });

    prevBtn.addEventListener('click', () => {

        track.scrollBy({
            left:-350,
            behavior:"smooth"
        });

    });

}

/* =========================
LIGHTBOX GALERÍA
========================= */

const galleryImages =
document.querySelectorAll(".carousel-track .card img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

const closeBtn =
document.querySelector(".cerrar");

if(galleryImages.length > 0){

    galleryImages.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.style.display = "flex";

            lightboxImg.src = image.src;

        });

    });

}

if(closeBtn){

    closeBtn.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

}

if(lightbox){

    lightbox.addEventListener("click", (e) => {

        if(e.target !== lightboxImg){

            lightbox.style.display = "none";

        }

    });

}
