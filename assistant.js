(() => {
  const status = document.getElementById("status");
  const message = document.getElementById("message");
  const pageInfo = document.getElementById("pageInfo");
  const assistantInfo = document.getElementById("assistantInfo");
  const logs = document.getElementById("logs");
  const startBtn = document.getElementById("startBtn");

  function log(text) {
    const time = new Date().toLocaleTimeString();
    logs.textContent = `[${time}] ${text}`;
  }

  function startAssistant() {
    status.textContent = "ONLINE";
    status.style.background = "#153b2a";
    status.style.color = "#72ed9d";

    message.textContent = "Yordamchi ishga tushdi.";
    assistantInfo.textContent = "Faol";

    const hostname = location.hostname;

    if (hostname.includes("qorgon.io")) {
      pageInfo.textContent = "Qorgon.io";
      log("Qorgon.io sahifasi aniqlandi.");
    } else {
      pageInfo.textContent = hostname || "Mahalliy sahifa";
      log("Sinov rejimi ishga tushdi.");
    }
  }

  startBtn.addEventListener("click", startAssistant);

  log("QG Assistant V4 yuklandi.");
})();
