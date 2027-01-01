import { getApplications } from "../service/applicationservice.js";
import { UpdateApplicationStatus } from "../service/applicationservice.js";


function Createcard() {
  const application = getApplications();
  const Cardarray = application.map((element) => {
    let date = new Date(element.dateApplied);
    let month = date.toLocaleString("en-US", {
      month: "short",
    });
    let day = date.getDate();
    const article = document.createElement("article");
    let name = element.company;
    let logo = name.slice(0, 2).toUpperCase();
    article.classList.add("card");
    article.dataset.status = element.status;
    article.draggable = true;
    article.dataset.id = element.id;
    article.innerHTML = `
        <div class="card-header">
          <div class="company">
            <div class="logo vercel">${logo}</div>
            <span class="company-name">${name}</span>
          </div>
          <button class="menu-btn" aria-label="More options">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#050505"
              stroke-width="2.25"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-ellipsis preview-icon"
            >
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </button>
        </div>
        <div class="card-body">
          <h3 class="job-title">${element.role}</h3>
          <div class="location">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bfbfbf"
              stroke-width="2.25"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-map-pin preview-icon"
            >
              <path
                d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
              />
              <circle cx="12" cy="10" r="3" /></svg
            ><span>${element.location}</span>
          </div>
          <div class="tags">
            <span class="tag">${element.employmentType}</span
            ><span class="tag">${element.salary}</span>
          </div>
        </div>
        <div class="card-footer">
          <div class="date">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bfbfbf"
              stroke-width="2.25"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-calendar preview-icon"
            >
              <path d="M8 2v3" />
              <path d="M16 2v3" />
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" /></svg
            ><span>${month} ${day}</span>
          </div>
        </div>
        
        `;
    return article;
  });

  return Cardarray;
}

function CountCard(cards) {
  let divscreeing = document.querySelector(".screening-count");
  let divsaved = document.querySelector(".saved-count");
  let divapplied = document.querySelector(".applied-count");
  let divinterview = document.querySelector(".interview-count");
  let divoffer = document.querySelector(".offer-count");

  const countcard = (value) => {
    let count = cards.reduce(function (acc, element) {
      if (element.dataset.status === value) {
        acc++;
      }

      return acc;
    }, 0);

    return count;
  };

  divscreeing.textContent = countcard("screening");
  divsaved.textContent = countcard("saved");
  divapplied.textContent = countcard("applied");
  divinterview.textContent = countcard("interview");
  divoffer.textContent = countcard("offer");
}

function DeployCard() {
  let cards = Createcard();
  const columns = {
    saved: document.querySelector(".saved"),
    applied: document.querySelector(".applied"),
    screening: document.querySelector(".screening"),
    offer: document.querySelector(".offer"),
    interview: document.querySelector(".interview"),
  };

  cards.forEach((card) => {
    let status = card.dataset.status;
    let column = columns[status];
    if (column) {
      columns[status].appendChild(card);
    }
  });

  return cards;
}

let dragedelement = null;

function Draghandle(cards) {
  let saved = document.querySelector(".saved");
  let applied = document.querySelector(".applied");
  let screening = document.querySelector(".screening");
  let interview = document.querySelector(".interview");
  let offer = document.querySelector(".offer");

  cards.forEach((card) => {
    card.addEventListener("dragstart", function (e) {
      dragedelement = card;
    });

    card.addEventListener("dragend", function () {
      dragedelement = null;
    });
  });

  const columns = {
    saved: document.querySelector(".saved"),
    applied: document.querySelector(".applied"),
    screening: document.querySelector(".screening"),
    offer: document.querySelector(".offer"),
    interview: document.querySelector(".interview"),
  };

  function handledargleave(column) {
    column.addEventListener("dragenter", function (e) {
      column.classList.add("hoverover");
    });

    column.addEventListener("dragover", function (e) {
      e.preventDefault();
    });

    column.addEventListener("drop", function (e) {
      e.preventDefault();
      column.classList.remove("hoverover");
      if (!dragedelement) return;
      column.appendChild(dragedelement);
      let livestatus = Object.keys(columns).find((keys) => {
        return columns[keys] === column;
      });
      dragedelement.dataset.status = livestatus;
      CountCard(cards);
      UpdateApplicationStatus(dragedelement.dataset.id, livestatus);
    });

    column.addEventListener("dragleave", function (e) {
      if (!column.contains(e.relatedTarget)) {
        column.classList.remove("hoverover");
      }
    });
  }
  handledargleave(saved);
  handledargleave(applied);
  handledargleave(interview);
  handledargleave(offer);
  handledargleave(screening);
}

export function InitKanban() {
  const board = document.querySelector(".kanaban-board");
  if (!board) return;

  board.querySelectorAll(".card").forEach((card) => card.remove());

  const cards = DeployCard();
  CountCard(cards);
  Draghandle(cards);
}

document.addEventListener("applications:changed", InitKanban);

document.addEventListener("applications:changed", InitKanban);

export function RenderKabanboard() {
  return `
<section class="kanaban-board">
  <section class="top">
    <div class="left page-header">
      <h1 class="page-title">Kanban Board</h1>
      <p class="page-subtitle">Move applications through your hiring pipeline.</p>
    </div>
    <div class="right">
      <button class="add-application-btn">
        Add application
      </button>
    </div>
  </section>

  <section class="section-kaban-board">

    <!-- Saved -->
    <section class="column saved ">
      <div class="column-header">
        <div class="left">
          <span class="dot"></span>
          <h2>Saved</h2>
          <p class="saved-count">0</p>
        </div>

        <button class="add-kanban" aria-label="Add to Saved">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      <button class="add-card">
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>Add application</span>
      </button>
    </section>

    <!-- Applied -->
    <section class="column applied">
      <div class="column-header">
        <div class="left">
          <span class="dot"></span>
          <h2>Applied</h2>
          <p class="applied-count">0</p>
        </div>

        <button class="add-kanban" aria-label="Add to Applied">
         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      <button class="add-card">
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>Add application</span>
      </button>
    </section>

    <!-- Screening -->
    <section class="column screening">
      <div class="column-header">
        <div class="left">
          <span class="dot"></span>
          <h2>Screening</h2>
          <p class="screening-count">0</p>
        </div>

        <button class="add-kanban" aria-label="Add to Screening">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      <button class="add-card">
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>Add application</span>
      </button>
    </section>

    <!-- Interview -->
    <section class="column interview">
      <div class="column-header">
        <div class="left">
          <span class="dot"></span>
          <h2>Interview</h2>
          <p class="interview-count">0</p>
        </div>

        <button class="add-kanban" aria-label="Add to Interview">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      <button class="add-card">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>Add application</span>
      </button>
    </section>

    <!-- Offer -->
    <section class="column offer">
      <div class="column-header">
        <div class="left">
          <span class="dot"></span>
          <h2>Offer</h2>
          <p class="offer-count">0</p>
        </div>

        <button class="add-kanban" aria-label="Add to Offer">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      <button class="add-card">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>Add application</span>
      </button>
    </section>

  </section>

  <div id="modal-container"></div>
</section>
`;
}
