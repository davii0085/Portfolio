let btn1 = document.getElementById("btn1")
let btn2 = document.getElementById("btn2")
let clica = document.getElementById("click")
let clique = Number(clica)
btn1.addEventListener('click', clicar)
btn2.addEventListener('click', resetar)

function clicar() {
  let clique = parseInt(clica.innerHTML)
  clique++
  clica.innerHTML = clique
}

function resetar() {
  click.innerHTML = "0"
}