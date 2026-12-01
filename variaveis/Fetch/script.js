const sobre = fetch('./sobre.html');

const div = document.createElement('div')

sobre.then(r => r.text())
.then(body => {
div.innerHTML = body;
const titulo = div.querySelector('h1');
console.log(titulo);
});