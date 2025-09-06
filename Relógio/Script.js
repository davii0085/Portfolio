function display() {
  setInterval(function () {
    let date = new Date()
    let timer = document.getElementById("timer")
    let second = date.getSeconds()
    let minute = date.getMinutes()
    let hour = date.getHours()
    let segundo = second < 10 ? "0" + second :second
    let minuto = minute < 10 ? "0" + minute : minute
    let hora = hour < 10 ? "0" + hour : hour
    timer.innerHTML = `${hora}:${minuto}:${segundo}`
  }, 1000)
}
display()