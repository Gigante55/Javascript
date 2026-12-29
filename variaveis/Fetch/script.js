fetch('./dados.json')
.then(r => r.text())
.then(jsonText => {
    const jsonFinal = JSON.parse(jsonText);
    console.log(jsonFinal);
  });

  const configuracoes = {
    player: "Google", 
    tempo: 25.5,
    aula: "2.1 JavaScript"
  }

  localStorage.cofig = JSON.stringify(configuracoes)

  const stringConfig = ;

  console.log(stringConfig)