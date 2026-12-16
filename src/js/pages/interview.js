import { initInterviewForm } from "../components/forms2/form2.js";
import { getInterview } from "../service/applicationservice.js";
import { Updateinterview } from "../service/applicationservice.js";

async function OpenInterviewForm() {
  let response = await fetch("/src/js/components/forms2/form2.html");
  let html = await response.text();

  document.getElementById("modal-container").innerHTML = html;
  initInterviewForm();
}

document.addEventListener("click", function (e) {
  if (e.target.closest(".add-application-btn")) {
    OpenInterviewForm();
  }
});

export function RenderInterview() {
  let tablebody = document.querySelector(".upcoming");
  let secondbody = document.querySelector(".completed");
  const interview = getInterview();
  let countdiv = document.querySelector("#count");
  countdiv.textContent = interview.length;

  if (!interview || interview.length === 0) {
    tablebody.innerHTML = `
      <div class="empty-state">
        <p>No upcoming interviews found.</p>
      </div>
    `;
    return;
  }
  interview.forEach((element) => {
    const timevalue = element.time;
    const [hour, minutes] = timevalue.split(":");

    const period = hour >= 12 ? "AM" : "PM";
    const hour12 = hour % 12 || 12;

    const date = new Date(element.dateApplied);
    const startletter = element.company.slice(0, 2).toUpperCase();
    const divrow = document.createElement("div");
    const month = date.toLocaleString("en-US", {
      month: "short",
    });
    const day = date.getDate();
    divrow.classList.add("event-bar");
    divrow.innerHTML = `
    <div class="event-bar">
     <div class="event-left">
            <div class="date-box">
              <span class="date-day">${day}</span>
              <span class="date-month">${month}</span>
            </div>

            <div class="event-logo">${startletter}</div>

            <div class="event-info">
              <span class="event-type">${element.Round}</span>
              <h3 class="event-title">${element.company} · ${element.role}</h3>

              <div class="event-meta">
                <span class="meta-item">
                  <i data-lucide="clock"></i>
                  <span>${hour12}:${minutes} ${period}</span>
                </span>
                <span class="meta-dot"></span>
                <span class="meta-item">
                  <i data-lucide="users"></i>
                  <span>With - ${element.person}</span>
                </span>
              </div>
            </div>
          </div>

          <div class="event-actions">
            <button class="btn btn-outline">Prepare</button>
            ${
              element.status !== "completed"
                ? `
              <button class="btn btn-primary mark-done-btn">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>
                <span>Mark done</span>
              </button>
            `
                : `
              <span class="completed-label">Completed</span>
            `
            }
          </div>
          </div>
    `;

    const donebtn = divrow.querySelector(".mark-done-btn");
    if (donebtn) {
      donebtn.addEventListener("click", function () {
        Updateinterview(element.id);
        RenderInterview();
      });
    }
    if (element.status === "completed") {
      secondbody.appendChild(divrow);
    } else {
      tablebody.appendChild(divrow);
    }
  });
}

RenderInterview();
