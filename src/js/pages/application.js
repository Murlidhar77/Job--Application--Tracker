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

document.addEventListener("click", (e) => {
  const morebutton = e.target.closest(".more-options");

  if (!morebutton) return;

  const actionMenu = morebutton.closest(".action-menu");
  const dropdown = actionMenu.querySelector(".dropdown-menu");

  dropdown.classList.toggle("hidden");
});

 let tablebody = document.querySelector("#application-body");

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
Renderdata(tablebody);

