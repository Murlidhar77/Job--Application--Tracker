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

export function RenderInterview({
  upcomingContainer,
  completedContainer = null,
  showCompleted = true,
  countElement = null,
}) {
  const interview = getInterview();

  // Update interview count
  if (countElement) {
    countElement.textContent = interview.length;
  }

  // Clear containers
  upcomingContainer.innerHTML = "";

  if (completedContainer) {
    completedContainer.innerHTML = "";
  }

  // Separate upcoming and completed interviews
  const upcoming = interview.filter(
    (element) => element.status !== "completed"
  );

  const completed = interview.filter(
    (element) => element.status === "completed"
  );

  // Empty state
  if (upcoming.length === 0) {
    upcomingContainer.innerHTML = `
      <div class="empty-state">
        <p>No upcoming interviews found.</p>
      </div>
    `;
  }

  // Create interview card
  function renderCard(element) {
    const timevalue = element.time;
    const [hour, minutes] = timevalue.split(":");

    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;

    const date = new Date(element.dateApplied);

    const startletter = element.company
      .slice(0, 2)
      .toUpperCase();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const day = date.getDate();

    const divrow = document.createElement("div");

    divrow.className = `event-bar ${
      element.status === "completed"
        ? "event-bar--completed"
        : ""
    }`;

    divrow.innerHTML = `
      <div class="event-left">
        <div class="date-box">
          <span class="date-day">${day}</span>
          <span class="date-month">${month}</span>
        </div>

        <div class="event-logo">${startletter}</div>

        <div class="event-info">
          <span class="event-type">${element.Round}</span>

          <h3 class="event-title">
            ${element.company} · ${element.role}
          </h3>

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
        ${
          element.status !== "completed"
            ? `
              <button class="btn btn-outline">Prepare</button>

              <button class="btn btn-primary mark-done-btn">
                <i data-lucide="check"></i>
                <span>Mark done</span>
              </button>
            `
            : `
              <span class="completed-label">Completed</span>
            `
        }
      </div>
    `;

    // Mark interview as completed
    const donebtn = divrow.querySelector(".mark-done-btn");

    if (donebtn) {
      donebtn.addEventListener("click", function () {
        Updateinterview(element.id);

        RenderInterview({
          upcomingContainer,
          completedContainer,
          showCompleted,
          countElement,
        });
      });
    }

    return divrow;
  }

  // Render upcoming interviews
  upcoming.forEach((element) => {
    upcomingContainer.appendChild(renderCard(element));
  });

  // Render completed interviews when required
  if (showCompleted && completedContainer) {
    completed.forEach((element) => {
      completedContainer.appendChild(renderCard(element));
    });
  }

  // Render Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

RenderInterview({
  upcomingContainer: document.querySelector(".upcoming"),
  completedContainer: document.querySelector(".completed"),
  showCompleted: true,
  countElement: document.querySelector("#count"),
});