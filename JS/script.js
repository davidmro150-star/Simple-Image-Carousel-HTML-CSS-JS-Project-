


let index = 0;
const slides = document.querySelectorAll('#slides img')

const total = slides.length

function showSlide(i) {
  index = (i + total) % total
  console.log(index);

  slides.forEach((image, j) => {
    console.log(j);
    image.classList.toggle('active',j === index)
  })
}


const prevSlide = () => {
  showSlide(index - 1);
};

const nextSlide = () => {
  showSlide(index + 1);
};
