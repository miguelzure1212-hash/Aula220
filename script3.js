const linhas = document.getElementsByClassName('linha-filme')

const filmes = [
  {nome : "Bastardos Inglorios", ano : 2008, assistido : true, nota : 5},
  {nome : "Django Livre", ano : 2012, assistido : true, nota : 5},
  {nome : "Era uma Vez em HollyWood", ano : 2019, assistido : true, nota : 3},
  
]
//const vetor = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
for (let i = 0; i <= 2; i++){
    const celulas = linhas[i].children
    
    celulas[0].textContent = filmes[i].nome
    celulas[1].textContent = filmes[i].ano
    celulas[2].textContent = filmes[i].assistido
    if(!filmes[i].assistido){
      celulas[2].style.backgroundColor = "red"
    }
    const img = document.createElement("img")
    img.src  = `images/star-rating-${filmes[i].nota}.png`
    celulas[3].appendChild(img)
    //for(let e = 0; e <= 3; e++){
     // celulas[e].textContent = `Coluna ${e}`
      //const img = document.createElement("img") 
      //img.scr = `images/star-ratig-${e+1}.png`
      //celulas[e].appendChild(img)
      
      
    //}
}

