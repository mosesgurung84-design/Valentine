
let photos = [
  {src:'1.jpg', text:'Like something straight out of a book, some stories begin quietly.'},
  {src:'2.jpg', text:'Two characters, unaware they are already changing each other.'},
  {src:'3.jpg', text:'Moments turn into memories, memories into meaning.'},
  {src:'4.jpg', text:'And suddenly, the story feels like home.'}
];

let index = 0;
const photo = document.getElementById('photo');
const text = document.getElementById('text');
const slide = document.getElementById('slide');
const question = document.getElementById('question');
const end = document.getElementById('end');

slide.onclick = () => {
  index++;
  if(index < photos.length){
    photo.src = photos[index].src;
    text.innerText = photos[index].text;
  } else {
    slide.classList.add('hidden');
    question.classList.remove('hidden');
  }
}

document.getElementById('no').onmouseover = () => {
  document.getElementById('no').style.transform = `translate(${Math.random()*200-100}px, ${Math.random()*200-100}px)`;
}

document.getElementById('yes').onclick = () => {
  question.classList.add('hidden');
  end.classList.remove('hidden');
}
