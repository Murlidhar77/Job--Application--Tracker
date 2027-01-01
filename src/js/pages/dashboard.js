import { Renderdata } from "./application.js";
import { RenderInterview } from "./interview.js";
import { getApplications } from "../service/applicationservice.js";
import { CreateGraph } from "./analytics.js";
import ApexCharts from "https://cdn.jsdelivr.net/npm/apexcharts@3.54.1/+esm";

export function InitDashboard() {
  if (!document.querySelector("#total-app")) return;

  document.querySelector("#table-body-one").innerHTML = "";
  document.querySelector("#table-body-two").innerHTML = "";

  const applications = getApplications();
  const countByStatus = (status) =>
    applications.filter((app) => app.status === status).length;

  document.querySelector("#total-app").textContent = applications.length;

  document.querySelector("#active-app").textContent = applications.filter(
    (app) => app.status !== "rejected" && app.status !== "saved",
  ).length;

  document.querySelector("#offer-app").textContent = countByStatus("offer");

  document.querySelector("#interview-app").textContent =
    countByStatus("interview");

  Renderdata(document.querySelector("#table-body-one"));

  RenderInterview({
    upcomingContainer: document.querySelector("#table-body-two"),
    showCompleted: false,
  });

  Creatareagraph();
  document.addEventListener("applications:changed", InitDashboard);
}

let areaChart = null;

export function DestroyDashboardChart() {
  areaChart?.destroy();
  areaChart = null;
}

function Creatareagraph() {
  const applications = getApplications();
  const [data, categories] = CreateGraph(applications);

  const chartElement = document.querySelector("#chart");

  if (!chartElement) return;

  const options = {
    series: [
      {
        name: "Applications",
        data,
      },
    ],

    chart: {
      type: "area",
      background: "transparent",
      height: 220,
      width: "100%",
      parentHeightOffset: 0,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },

    colors: ["#2563EB"],

    stroke: {
      curve: "smooth",
      width: 3,
    },

    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.5,
        opacityFrom: 0.4,
        opacityTo: 0.02,
        stops: [0, 100],
      },
    },

    markers: {
      size: 4,
      colors: ["#2563EB"],
      strokeColors: "#FFFFFF",
      strokeWidth: 2,
      hover: {
        size: 7,
      },
    },

    dataLabels: {
      enabled: false,
    },

    xaxis: {
      categories,
      labels: {
        style: {
          colors: "#070707",
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },

    yaxis: {
      min: 0,
      forceNiceScale: true,
      labels: {
        style: {
          colors: "#A1A1AA",
        },
      },
    },

    grid: {
      borderColor: "#27272A",
      strokeDashArray: 4,
    },

    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `${value} Applications`,
      },
    },

    theme: {
      mode: "dark",
    },

    noData: {
      text: "No application data available",
      style: {
        color: "#A1A1AA",
      },
    },
  };

  DestroyDashboardChart();
  areaChart = new ApexCharts(chartElement, options);
  areaChart.render();

  return areaChart;
}

Creatareagraph();
export function RenderDashboards() {
  return `
<section class="main-dashboard">
  <section class="main-top">
    <h1>Dashborad</h1>
    <p>Here's What Happening wiht your Job Carrer</p>
  </section>

  <section class="Cards">
    <article class="stat-card">
      <header class="stat-card__header">
        <div class="stat-card__icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#225bbd"
            stroke-width="2.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-briefcase-business preview-icon"
          >
            <path d="M12 12h.01" />
            <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            <path d="M22 13a18.15 18.15 0 0 1-20 0" />
            <rect width="20" height="14" x="2" y="6" rx="2" />
          </svg>
        </div>

        <button type="button" class="stat-card__menu" aria-label="More options">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="1.8"></circle>
            <circle cx="12" cy="12" r="1.8"></circle>
            <circle cx="19" cy="12" r="1.8"></circle>
          </svg>
        </button>
      </header>

      <div class="stat-card__body">
        <p class="stat-card__title">Total applications</p>

        <div class="stat-card__metric">
          <strong id="total-app" class="stat-card__value">7</strong>
          <span class="stat-card__change">+12%</span>
        </div>
      </div>
    </article>

    <!-- card -two -->

    <article class="stat-card">
      <header class="stat-card__header">
        <div class="stat-card__icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5112c7"
            stroke-width="2.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-trending-up preview-icon"
          >
            <path d="M16 7h6v6" />
            <path d="m22 7-8.5 8.5-5-5L2 17" />
          </svg>
        </div>

        <button type="button" class="stat-card__menu" aria-label="More options">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="1.8"></circle>
            <circle cx="12" cy="12" r="1.8"></circle>
            <circle cx="19" cy="12" r="1.8"></circle>
          </svg>
        </button>
      </header>

      <div class="stat-card__body">
        <p class="stat-card__title">Active applications</p>

        <div class="stat-card__metric">
          <strong id="active-app" class="stat-card__value">7</strong>
          <span class="stat-card__change">+2 this week</span>
        </div>
      </div>
    </article>

    <!-- Card three -->

    <article class="stat-card">
      <header class="stat-card__header">
        <div class="stat-card__icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ded35d"
            stroke-width="2.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-video preview-icon"
          >
            <path
              d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"
            />
            <rect x="2" y="6" width="14" height="12" rx="2" />
          </svg>
        </div>

        <button type="button" class="stat-card__menu" aria-label="More options">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="1.8"></circle>
            <circle cx="12" cy="12" r="1.8"></circle>
            <circle cx="19" cy="12" r="1.8"></circle>
          </svg>
        </button>
      </header>

      <div class="stat-card__body">
        <p class="stat-card__title">Upcoming Interviews</p>

        <div class="stat-card__metric">
          <strong id="interview-app" class="stat-card__value">7</strong>
          <span class="stat-card__change">Next in 4 days</span>
        </div>
      </div>
    </article>

    <!-- card-four-->

    <article class="stat-card">
      <header class="stat-card__header">
        <div class="stat-card__icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#18d99c"
            stroke-width="2.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-sparkles preview-icon"
          >
            <path
              d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
            />
            <path d="M20 2v4" />
            <path d="M22 4h-4" />
            <circle cx="4" cy="20" r="2" />
          </svg>
        </div>

        <button type="button" class="stat-card__menu" aria-label="More options">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="1.8"></circle>
            <circle cx="12" cy="12" r="1.8"></circle>
            <circle cx="19" cy="12" r="1.8"></circle>
          </svg>
        </button>
      </header>

      <div class="stat-card__body">
        <p class="stat-card__title">Offers Received</p>

        <div class="stat-card__metric">
          <strong id="offer-app" class="stat-card__value">7</strong>
          <span class="stat-card__change">Top 14% Outcome</span>
        </div>
      </div>
    </article>
  </section>

  <!-- Graph -->
  <section class="mid">
    <div class="chart-header">
    <h1>Appication Activity</h1>
    <p>Your aplplication over the last six month</p>
    </div>
   <div class="chart-wrap">
    <div id="chart"></div>
  </div>
  </section>

  <!-- application -->
  <section class="dash-application">
    <section class="table-one">
      <div class="section-header">
        <div>
          <h2>Recent Application</h2>
          <p>Here Your latest Oppurtunities</p>
        </div>

        <a class="view" href=""> View all <img src="" alt="" /> </a>
      </div>

      <table class="application-table">
        <tbody id="table-body-one">
         
        </tbody>
      </table>
    </section>

    <!-- table two -->
    <section class="table-two">
      <div class="headersection">
        <div>
          <h2>Upcoming interviews</h2>
          <p>Prepare for your next step</p>
        </div>
        <a href="" class="view-interview">
          View all
          <i data-lucide="chevron-right"></i>
        </a>
      </div>

      <table class="interview-table">
        <tbody id="table-body-two">
          <tr>
            <td>
              <div class="table-logo">
                <h1 class="date-day">28</h1>
                <p class="date-month">May</p>
              </div>
            </td>
            <td>
              <div class="interview-info">
                <h3>Linear</h3>
                <p class="interview-role">Portfolio Review</p>
                <span class="interview-time">
                  <i data-lucide="clock"></i>
                  10:30 AM
                </span>
              </div>
            </td>
            <td>
              <span class="row-arrow">
                <i data-lucide="chevron-right"></i>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</section>
`;
}
