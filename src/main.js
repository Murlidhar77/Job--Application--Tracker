import { initApplicationForm } from "./js/components/forms/form.js";
import { Navigateto } from "./js/router.js";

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

let sidebar = document.querySelector("#sidebar")

sidebar.addEventListener("click",(e)=>{
  let link = e.target.closest("[data-page]")
  if (!link) {
    return
  }
  e.preventDefault()
  const page = link.dataset.page
  Navigateto(page)
})

Navigateto("dashboard")
