const grid = document.querySelector('#testimonials .grid');
const cards = document.querySelectorAll('#testimonials .card');


grid.innerHTML += grid.innerHTML; 

let speed = 0.5; 
let position = 0;
let paused = false;

function animate() {
  if (!paused) {
    position -= speed;
    if (position <= -grid.scrollWidth / 2) {
      position = 0;
    }
    grid.style.transform = `translateX(${position}px)`;
  }
  requestAnimationFrame(animate);
}
animate();

// pause on hover
grid.addEventListener('mouseenter', () => paused = true);
grid.addEventListener('mouseleave', () => paused = false);
