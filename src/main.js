import { initApplicationForm } from "./js/components/forms/form.js";
import { Navigateto } from "./js/router.js";
import { DestroyAnalyticsCharts } from "./js/pages/analytics.js";
import { DestroyDashboardChart } from "./js/pages/dashboard.js";
async function openApplicationForm() {
  const response = await fetch("/src/js/components/forms/form.html");

  const html = await response.text();
  document.getElementById("modal-container").innerHTML = html;
  initApplicationForm();
}

const sidebarlinks = document.querySelectorAll(".sidebar-link");

sidebarlinks.forEach((link) => {
  link.addEventListener("click", () => {
    sidebarlinks.forEach((item) => {
      item.classList.remove("active-logs");
    });

    link.classList.add("active-logs");
  });
});


let searchinput = document.querySelector("#input");
let debounce;

searchinput.addEventListener("input", (e) => {
  clearTimeout(debounce);
  const searchvalue = e.target.value.trim();
  debounce = setTimeout(() => {
    window.dispatchEvent(
      new CustomEvent("application-search", {
        detail: searchvalue,
      }),
    );
  }, 500);
});

document.addEventListener("click", (e) => {
  if (e.target.closest(".add-application-btn")) {
    openApplicationForm();
  }
});

let sidebar = document.querySelector("#sidebar");

sidebar.addEventListener("click", (e) => {
  let link = e.target.closest("[data-page]");
  if (!link) {
    return;
  }
  e.preventDefault();
  const page = link.dataset.page;

  DestroyAnalyticsCharts();
  DestroyDashboardChart();

  Navigateto(page);
});

Navigateto("dashboard");
