let second = 0;
let minute = 0;
let hour = 0;
let crono = null
let timer = document.getElementById("timer");
function display() {
  let s = second < 10?"0"+second:second;
  let m = minute < 10?"0"+minute:minute;
  let h = hour < 10?"0"+hour:hour;
  timer.innerHTML = `${h}:${m}:${s}`;
}
function start() {
  if (crono !== null) return;
  crono = setInterval(function () {
    second++
    if (second === 60) {
      ++minute
      second = 0
    }
    if (minute === 60) {
      ++hour
      minute = 0
    }
    display()
  }, 1000)
}
function pause() {
  clearInterval(crono)
  crono = null
  display()
}
function reset() {
  second = 0 
  minute = 0 
  hour = 0
  display()
}