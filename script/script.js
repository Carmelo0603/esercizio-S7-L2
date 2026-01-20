const LOCALSTORAGE_NAME = "saved-name";

const updateSavedNameDisplay = function () {
  const savedName = localStorage.getItem(LOCALSTORAGE_NAME);
  const labelText = document.getElementById("previouseName");
  if (savedName) {
    labelText.innerText = `Nome precedentemente salvato: ${savedName}`;
  } else {
    labelText.innerText = "";
  }
};

const addNameFunction = function () {
  const inputArea = document.getElementById("inputName");
  const inputText = inputArea.value.trim();
  const toast = document.getElementById("saveToast");
  const innerTextToast = document.getElementById("toastText");
  const indicator = document.getElementById("toastIndicator");

  if (inputText === "") {
    innerTextToast.textContent = "Errore: l'input è vuoto!";
    indicator.className = "rounded me-2 p-2 bg-danger";
  } else {
    localStorage.setItem(LOCALSTORAGE_NAME, inputText);
    innerTextToast.textContent = "Nome utente salvato!";
    indicator.className = "rounded me-2 p-2 bg-success";
    inputArea.value = "";
    updateSavedNameDisplay();
  }

  const bsToast = bootstrap.Toast.getOrCreateInstance(toast);
  bsToast.show();
};

const removeNameFunction = function () {
  localStorage.removeItem(LOCALSTORAGE_NAME);
  const toast = document.getElementById("saveToast");
  const innerTextToast = document.getElementById("toastText");
  const indicator = document.getElementById("toastIndicator");

  innerTextToast.textContent = "Nome utente rimosso!";
  indicator.className = "rounded me-2 p-2 bg-warning";
  updateSavedNameDisplay();

  const bsToast = bootstrap.Toast.getOrCreateInstance(toast);
  bsToast.show();
};

document.getElementById("addBtn").addEventListener("click", addNameFunction);
document.getElementById("removeBtn").addEventListener("click", removeNameFunction);

const timerElement = document.getElementById("timerCount");

function updateTimer() {
  let currentTime = sessionStorage.getItem("timer");
  if (!currentTime) {
    currentTime = 0;
  } else {
    currentTime = parseInt(currentTime);
  }
  timerElement.innerText = `Tempo trascorso: ${currentTime} secondi`;
  currentTime++;
  sessionStorage.setItem("timer", currentTime);
}
setInterval(updateTimer, 1000);
updateTimer();
updateSavedNameDisplay();
