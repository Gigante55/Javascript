const cep = fetch('./style.css');

cep.then(r => r.json())
.then(body => {
  const conteudo = document.querySelector('.conteudo');
  const style = document.createElement('style');
  style.innerHTML = body;
  conteudo.appendChild(style) = style;
});