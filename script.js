const REDIRECT_URL = "https://subwaymoneyangola-azure.vercel.app/";

const verifyBtn = document.getElementById("verify-btn");
const btnText = document.getElementById("btn-text");
const spinner = document.getElementById("spinner");
const iconWrap = document.getElementById("icon-wrap");
const iconShield = document.getElementById("icon-shield");
const iconCheck = document.getElementById("icon-check");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");

verifyBtn.addEventListener("click", () => {
  verifyBtn.disabled = true;
  spinner.classList.remove("hidden");
  btnText.textContent = "Verificando...";

  setTimeout(() => {
    spinner.classList.add("hidden");
    iconShield.classList.add("hidden");
    iconCheck.classList.remove("hidden");
    iconWrap.classList.add("is-success");
    pageTitle.textContent = "Verificado";
    pageSubtitle.textContent = "Redirecionando...";
    btnText.textContent = "Verificado";

    setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, 400);
  }, 700);
});
