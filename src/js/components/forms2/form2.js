import { addinterview } from "../../service/applicationservice.js";
import { RenderInterview } from "../../pages/interview.js";
export function initInterviewForm() {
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
    const data = Object.fromEntries(new FormData(form));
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
    addinterview(values);

    RenderInterview({
      upcomingContainer: document.querySelector(".upcoming"),
      completedContainer: document.querySelector(".completed"),
      showCompleted: true,
      countElement: document.querySelector(".interview-count"),
    });
    console.log(values);
    form.reset();
    document.getElementById("modal-container").innerHTML = "";
  });
}
