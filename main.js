 (function(){
    const slidesEl = document.getElementById('slides');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');
    const dotsContainer = document.getElementById('dots');
    let idx = 0;
    let slideCount = slides.length;
    let autoplayInterval = 4500;
    let timer;

    // create dots
    const dots = [];
    for(let i=0;i<slideCount;i++){
      const d = document.createElement('div');
      d.className = 'dot' + (i===0 ? ' active':'');
      d.setAttribute('data-index', i);
      d.setAttribute('role','button');
      d.setAttribute('aria-label', 'Go to slide ' + (i+1));
      dotsContainer.appendChild(d);
      dots.push(d);
      d.addEventListener('click', ()=> goTo(i));
    }

    function update(){
      slidesEl.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d,i)=> d.classList.toggle('active', i===idx));
    }

    function next(){
      idx = (idx + 1) % slideCount;
      update();
    }
    function prev(){
      idx = (idx - 1 + slideCount) % slideCount;
      update();
    }
    function goTo(i){
      idx = i;
      update();
      restartTimer();
    }

    nextBtn.addEventListener('click', ()=>{
      next();
      restartTimer();
    });
    prevBtn.addEventListener('click', ()=>{
      prev();
      restartTimer();
    });

    // autoplay
    function startTimer(){
      timer = setInterval(next, autoplayInterval);
    }
    function restartTimer(){
      clearInterval(timer);
      startTimer();
    }

    // pause on hover
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', ()=> clearInterval(timer));
    carousel.addEventListener('mouseleave', ()=> startTimer());

    // keyboard controls
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowRight') { next(); restartTimer(); }
      if(e.key === 'ArrowLeft') { prev(); restartTimer(); }
    });

    // init
    update();
    startTimer();

    // optional: hide arrows on small screens (handled by CSS), but keep accessible
  })();






 const carousel4 = document.querySelector('.carousel4');
const dots4 = document.querySelectorAll('.dot4');
const slides = document.querySelectorAll('.slide4');

let currentIndex = 0;
const slidesToShow = 3;
const totalSlides = slides.length;

function updateCarousel() {
  const slideWidth = slides[0].clientWidth;
  carousel4.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

  dots4.forEach(dot => dot.classList.remove('active'));
  dots4[currentIndex].classList.add('active');
}

dots4.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    if (index <= totalSlides - slidesToShow) {
      currentIndex = index;
      updateCarousel();
    }
  });
});


