function welcomein() {
  document.body.style.backgroundImage = "url(./img/Leo_SetUp_Illu.PNG)";
  document.getElementById("W-Btn").style.display = "none";
  document.getElementById("reload-btn").hidden = false;
  document.getElementById("drawing-btn").hidden = false;
  document.getElementById("anime-btn").hidden = false;
  document.getElementById("music-btn").hidden = false;
  document.getElementById("coding-btn").hidden = false;
  document.getElementById("board-btn").hidden = false;
}

function ReloadPage() {
  window.location.reload();
}