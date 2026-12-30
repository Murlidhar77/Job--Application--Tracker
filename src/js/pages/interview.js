import { initInterviewForm } from "../components/forms2/form2.js";
import { getInterview } from "../service/applicationservice.js";
import { Updateinterview } from "../service/applicationservice.js";

async function OpenInterviewForm() {
  let response = await fetch("/src/js/components/forms2/form2.html");
  let html = await response.text();

  document.getElementById("modal-container").innerHTML = html;
  initInterviewForm();
}

export function RenderInterview({
  upcomingContainer,
  completedContainer = null,
  showCompleted = true,
  countElement = null,
  completedCountElement = null,
}) {
  const interview = getInterview();

  const upcoming = interview.filter((el) => el.status !== "completed");
  const completed = interview.filter((el) => el.status === "completed");

  if (countElement) countElement.textContent = upcoming.length;
  if (completedCountElement)
    completedCountElement.textContent = completed.length;

  upcomingContainer.innerHTML = "";
  if (completedContainer) completedContainer.innerHTML = "";

  if (upcoming.length === 0) {
    upcomingContainer.innerHTML = `
      <div class="empty-state">
        <p>No upcoming interviews found.</p>
      </div>
    `;
  }

  function renderCard(element) {
    const timevalue = element.time;
    const [hour, minutes] = timevalue.split(":");

    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;

    const date = new Date(element.dateApplied);

    const startletter = element.company.slice(0, 2).toUpperCase();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const day = date.getDate();

    const divrow = document.createElement("div");

    divrow.className = `event-bar ${
      element.status === "completed" ? "event-bar--completed" : ""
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
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bfbfbf" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              <span>${hour12}:${minutes} ${period}</span>
            </span>

            <span class="meta-dot"></span>

            <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bfbfbf" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users preview-icon"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>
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
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bfbfbf" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>
                <span>Mark done</span>
              </button>
            `
            : `
              <span class="completed-label">Completed</span>
            `
        }
      </div>
    `;

    const donebtn = divrow.querySelector(".mark-done-btn");

    if (donebtn) {
      donebtn.addEventListener("click", function () {
        Updateinterview(element.id);

        RenderInterview({
          upcomingContainer,
          completedContainer,
          showCompleted,
          countElement,
          completedCountElement,
        });
      });
    }

    return divrow;
  }

  upcoming.forEach((element) => {
    upcomingContainer.appendChild(renderCard(element));
  });

  if (showCompleted && completedContainer) {
    completed.forEach((element) => {
      completedContainer.appendChild(renderCard(element));
    });
  }
}

export function InitInterview() {
  const addBtn = document.querySelector(".interview .add-application-btn");

  addBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    OpenInterviewForm();
  });

  RenderInterview({
    upcomingContainer: document.querySelector("#upcoming-list"),
    completedContainer: document.querySelector("#completed-list"),
    countElement: document.querySelector("#count"),
    completedCountElement: document.querySelector("#completed-count"),
  });
}

export function RenderInterviewPage() {
  return `
<section class="interview">

    <!-- Header -->
    <section class="top">

        <div class="left">
            <h1>Interview</h1>
            <p>Your interview starts from here. Prepare yourself.</p>
        </div>

        <div class="right">    
  <button class="add-application-btn">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e3e3e3"
          stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
    Add Interview
   </button>
        </div>

    </section>


    <!-- Interview Sections -->
    <section class="interview-solts">

        <!-- Upcoming -->
        <section class="upcoming">

            <div class="upcoming-header">
                <h2 class="upcoming-title">Upcoming</h2>

                <span class="upcoming-count">
                    <span id="count">0</span> scheduled
                </span>
            </div>

            <!-- JavaScript renders upcoming interviews here -->
            <div id="upcoming-list"></div>
        </section>


        <!-- Completed -->
        <section class="completed">

            <div class="completed-header">
                <h2 class="completed-title">Completed</h2>

                <span class="completed-count">
                    <span id="completed-count">0</span> interviews
                </span>
            </div>

            <!-- JavaScript renders completed interviews here -->
            <div id="completed-list"></div>
        </section>

    </section>

</section>

`;
}
