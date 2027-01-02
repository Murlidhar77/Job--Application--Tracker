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




let searchterm = "";

function applyFilters() {
  const label = document.querySelector(".tab.active .label");
  const status = label ? label.textContent.trim().toLowerCase() : "all";

  document.querySelectorAll("#application-body tr").forEach((row) => {
    const matchesStatus = status === "all" || row.dataset.status === status;
    const matchesSearch = row.dataset.search.includes(searchterm);

    row.hidden = !(matchesStatus && matchesSearch);
  });
}

function handleSearch(e) {
  searchterm = (e.detail ?? "").trim().toLowerCase();
  applyFilters();
}





export function InitApplication() {

  const tableBody = document.querySelector("#application-body");
  if (!tableBody) return;

  const updateBadges = () => {
    const applications = getApplications();

    document.querySelectorAll(".tab").forEach((tab) => {
      const status = tab
        .querySelector(".label")
        .textContent.trim()
        .toLowerCase();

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



  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.onclick = () => {
      tabs.forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      applyFilters();
    };
  });

  applyFilters();
}

window.addEventListener("application-search", handleSearch);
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
    row.dataset.search = `${element.company} ${element.role}`.toLowerCase();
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
        <option value="saved" ${element.status === "saved" ? "selected" : ""}>Saved</option>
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
    row.dataset.status = element.status;
    tablebody.appendChild(row);
  });
}

export function Renderapplication() {
  return ` 
  <section class = "application">
  <section class="top">
    <div class="left page-header">
      <h1 class="page-title">My Application</h1>
      <p class="page-subtitle">Manage and track Every opportunity in one place</p>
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
        <button class="tab">
  <span class="label">Rejected</span>
  <span class="badge">0</span>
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
      </tbody>
    </table>
  </section>
  <div id="modal-container"></div>
</section>`;
}
