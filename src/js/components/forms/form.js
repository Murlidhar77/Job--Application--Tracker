import { addApplication } from "../../service/applicationservice.js";
import { Renderdata } from "../../pages/application.js";
export function initApplicationForm() {
  const form = document.getElementById("applicationForm");
  const cancelbtn = document.getElementById("closeModalBtn");
  const secondcancelbtn = document.getElementById("cancelBtn");

  cancelbtn.addEventListener("click", function () {
    document.getElementById("modal-container").innerHTML = "";
  });
  secondcancelbtn.addEventListener("click", function () {
    document.getElementById("modal-container").innerHTML = "";
  });
  if (!form) return;

  function Createdata(form) {
    let data = Object.fromEntries(new FormData(form));

    for (const key in data) {
      if (typeof data[key] === "string") {
        data[key] = data[key].trim();
      }
    }

    return data;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const values = Createdata(form);
    addApplication(values);
    form.reset();
    document.getElementById("modal-container").innerHTML = "";
    console.log(values);
    Renderdata()
    document.dispatchEvent(new CustomEvent("applications:changed"));
  });
}
