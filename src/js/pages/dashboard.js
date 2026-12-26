import { Renderdata } from "./application.js";
import { RenderInterview } from "./interview.js";
import { getApplications } from "../service/applicationservice.js";

const applications = getApplications();

const countByStatus = (status) =>
  applications.filter((app) => app.status === status).length;

document.querySelector("#total-app").textContent = applications.length;
document.querySelector("#active-app").textContent = applications.filter(
  (app) => app.status !== "rejected" && app.status !== "saved"
).length;
document.querySelector("#offer-app").textContent = countByStatus("offer");
document.querySelector("#interview-app").textContent = countByStatus("interview");

Renderdata(document.querySelector("#table-body-one"));

RenderInterview({
  upcomingContainer: document.querySelector("#table-body-two"),
  showCompleted: false,
});