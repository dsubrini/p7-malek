const gallery = document.querySelector('.gallery');

// fetch('http://localhost:5678/api/works')
//   .then((response) => response.json())
//   .then((data) => {
//     const p = document.createElement('p');
//     p.innerHTML = data[0].title;
//     document.querySelector('.gallery').appendChild(p);
//   });

let works = [];
let categories = [];

async function getWorks() {
  const response = await fetch('http://localhost:5678/api/works');
  works = await response.json();
}

async function getCategories() {
  const response = await fetch('http://localhost:5678/api/categories');
  categories = await response.json();
}

function createWorks(works) {
  works.forEach((work) => {
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    const figcaption = document.createElement('figcaption');

    img.src = work.imageUrl;
    img.alt = work.title;
    figcaption.textContent = work.title;

    figure.appendChild(img);
    figure.appendChild(figcaption);

    gallery.appendChild(figure);
  });
}

async function init() {
  console.log(works);
  await getWorks();
  await getCategories();
  console.log(categories);
  createWorks(works);
}

init();
