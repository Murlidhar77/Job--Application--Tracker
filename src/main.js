import { initApplicationForm } from "./js/components/forms/form.js";
import { Renderdata } from "./js/pages/application.js";


async function openApplicationForm() {
  const response = await fetch("/src/js/components/forms/form.html");
  const html = await response.text();
  document.getElementById("modal-container").innerHTML = html;
  initApplicationForm();
}

document.addEventListener("click", (e) => {
  if (e.target.closest(".add-application-btn")) {
    openApplicationForm();
  }
});