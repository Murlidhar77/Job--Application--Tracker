import { getApplications } from "../service/applicationservice.js";
import { DeleteRow } from "../service/applicationservice.js";
const colors = [
  "#6366F1",
  "#22C55E",
  "#F97316",
  "#EC4899",
  "#8B5CF6",
  "#06B6D4",
  "#EAB308",
  "#EF4444",
  "#14B8A6",
  "#A855F7",
  "#3B82F6",
  "#F43F5E",
  "#84CC16",
  "#D946EF",
  "#0EA5E9",
];

export function InitApplication() {
  console.log("bell heard");
  const tableBody = document.querySelector("#application-body");
  if (!tableBody) return;

  const updateBadges = () => {
    const applications = getApplications();

    document.querySelectorAll(".tab").forEach((tab) => {
      const status = tab.querySelector(".label").textContent.trim().toLowerCase();

      tab.querySelector(".badge").textContent =
        status === "all"
          ? applications.length
          : applications.filter((app) => app.status === status).length;
    });
  };

  tableBody.innerHTML = "";
  Renderdata(tableBody);
  updateBadges();

  tableBody.onclick = (e) => {
    if (e.target.closest(".delete-btn")) updateBadges();
  };


  let Tab = document.querySelectorAll(".tab")

Tab.forEach(element => {
  element.addEventListener("click",()=>{
    
    Tab.forEach(item => {
      item.classList.remove("active")
    });


    element.classList.add("active")

  })
});
}

document.addEventListener("applications:changed", InitApplication);

document.addEventListener("click", (e) => {
  const morebutton = e.target.closest(".more-options");

  if (!morebutton) return;

  const actionMenu = morebutton.closest(".action-menu");
  const dropdown = actionMenu.querySelector(".dropdown-menu");

  dropdown.classList.toggle("hidden");
});





export function Renderdata(tablebody) {
  const applications = getApplications();
  applications.forEach((element) => {
    const date = new Date(element.dateApplied);
    let row = document.createElement("tr");
    const month = date.toLocaleString("en-US", {
      month: "short",
    });
    const day = date.getDate();
    let logo = element.company.slice(0, 2).toUpperCase();
    row.innerHTML = `
    <td>
      <div class="company-cell">
        <div class="logo">${logo}</div>

        <div class="job-info">
          <h3 class="role">${element.role}</h3>
          <p class="company-details">
            ${element.company} · ${element.location}
          </p>
        </div>
      </div>
    </td>

    <td>
      <span class="status status--${element.status}">
        <select name="status">
          <option value="applied" ${element.status === "applied" ? "selected" : ""}>Applied</option>
          <option value="screening" ${element.status === "screening" ? "selected" : ""}>Screening</option>
          <option value="interview" ${element.status === "interview" ? "selected" : ""}>Interview</option>
          <option value="offer" ${element.status === "offer" ? "selected" : ""}>Offer</option>
          <option value="rejected" ${element.status === "rejected" ? "selected" : ""}>Rejected</option>
        </select>
      </span>
    </td>

    <td><span class="date">${month} ${day}</span></td>

    <td><span class="salary">${element.salary}</span></td>

   <td>
  <div class="action-menu">

    <button class="more-options">
      <!-- Your three-dot SVG -->
      <svg xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round">
        <circle cx="12" cy="12" r="1"/>
        <circle cx="19" cy="12" r="1"/>
        <circle cx="5" cy="12" r="1"/>
      </svg>
    </button>

    <div class="dropdown-menu hidden">
      <button class="edit-btn">
        <!-- Your edit SVG -->
        Edit
      </button>

      <button class="delete-btn">
        <!-- Your delete SVG -->
        Delete
      </button>
    </div>

  </div>
</td>
  `;
    const randomcolors = colors[Math.floor(Math.random() * colors.length)];
    row.querySelector(".logo").style.backgroundColor = randomcolors;
    row.querySelector(".delete-btn").addEventListener("click", function () {
      DeleteRow(element.id);
      row.remove();
    });
     tablebody.appendChild(row);
  });
  
}


export function Renderapplication() {
  return `

<section class="application">
  <!-- top section -->
  <section class="top">
    <div class="left">
      <h1>My Application</h1>
      <p>Manage and track Every opportunity in one place</p>
    </div>
    <div class="right">
      <button class="add-application-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e3e3e3"
          stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>Add Application
      </button>
    </div>
  </section>
  <!-- Mid section-->
  <section class="Mid-bar">
    <div class="tabs-wrapper">
      <div class="tabs">
        <button class="tab active">
          <span class="label">All</span>
          <span class="badge">7</span>
        </button>
        <button class="tab">
          <span class="label">Saved</span>
          <span class="badge">1</span>
        </button>
        <button class="tab">
          <span class="label">Applied</span>
          <span class="badge">2</span>
        </button>
        <button class="tab">
          <span class="label">Screening</span>
          <span class="badge">1</span>
        </button>
        <button class="tab">
          <span class="label">Interview</span>
          <span class="badge">1</span>
        </button>
        <button class="tab">
          <span class="label">Offer</span>
          <span class="badge">1</span>
        </button>
      </div>
    </div>

    <button class="filter">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000"
        stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-sliders-horizontal preview-icon">
        <path d="M10 5H3" />
        <path d="M12 19H3" />
        <path d="M14 3v4" />
        <path d="M16 17v4" />
        <path d="M21 12h-9" />
        <path d="M21 19h-5" />
        <path d="M21 5h-7" />
        <path d="M8 10v4" />
        <path d="M8 12H3" />
      </svg>
      Filter
    </button>
  </section>

  <!--Section - End -->
  <section class="end">
    <table>
      <thead>
        <th>
          <p>COMPANY & ROLE</p>
        </th>
        <th>
          <p>STATUS</p>
        </th>
        <th>
          <p>APPLIED</p>
        </th>
        <th>
          <p>SALARY</p>
        </th>
        </tr>
      </thead>
      <tbody id="application-body">
        <td>
          <div class="company-cell">
            <div class="logo" style="--logo-bg: #6366d1">Li</div>
            <div class="job-info">
              <h3 class="role">Senior Product Designer</h3>
              <p class="company-details">Linear · San Francisco, CA</p>
            </div>
          </div>
        </td>
        <td>
          <span class="status status--offer">
            <select name="status" id="status">
              <option value="" disabled selected>Select Status</option>
              <option value="applied">Applied</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </span>
        </td>
        <td><span class="date">May 20</span></td>
        <td><span class="salary">$145k–$175k</span></td>
        <td>
          <div class="action-menu">

            <button class="more-options">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button>

            <div class="dropdown-menu hidden">
              <button class="edit-btn">
                Edit
              </button>

              <button class="delete-btn">

                Delete
              </button>
            </div>

          </div>
        </td>
        </tr>

      </tbody>
    </table>
  </section>
</section>`
}