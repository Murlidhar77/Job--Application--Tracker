import { getApplications } from "../service/applicationservice.js";
import ApexCharts from "https://cdn.jsdelivr.net/npm/apexcharts@3.54.1/+esm";

let application = [];
let barChartInstance = null;
let donutChartInstance = null;

function RefreshApplications() {
  application = getApplications() || [];
}

function Createdata() {
  function Finddata(elements) {
    if (!Array.isArray(elements)) {
      elements = [elements];
    }

    const amount = application.filter((value) =>
      elements.includes(value.status),
    ).length;

    const total = application.length;

    return total > 0 ? Math.floor((amount / total) * 100) : 0;
  }

  const respercentage = Finddata([
    "interview",
    "screening",
    "offer",
    "rejected",
  ]);

  const interviewpercentage = Finddata("interview");
  const offerpercentage = Finddata("offer");

  const todaydate = new Date();

  const lastmonth = new Date(
    todaydate.getFullYear(),
    todaydate.getMonth() - 1,
    1,
  );

  const lastmonthapplication = application.filter((value) => {
    const applieddate = new Date(value.dateApplied);

    return (
      !isNaN(applieddate.getTime()) &&
      applieddate.getMonth() === lastmonth.getMonth() &&
      applieddate.getFullYear() === lastmonth.getFullYear()
    );
  });

  document.querySelector("#stat-value-res").textContent = `${respercentage}%`;

  document.querySelector("#stat-value-interview").textContent =
    `${interviewpercentage}%`;

  document.querySelector("#stat-value-offer").textContent =
    `${offerpercentage}%`;

  document.querySelector("#stat-value-avg").textContent =
    lastmonthapplication.length;
}

export function CreateGraph(application) {
  const monthapplication = application.reduce((acc, value) => {
    const date = new Date(value.dateApplied);

    if (isNaN(date.getTime())) return acc;

    const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0",
    )}`;

    acc[month] = (acc[month] || 0) + 1;

    return acc;
  }, {});

  const sortedMonths = Object.keys(monthapplication).sort();

  const data = sortedMonths.map((month) => monthapplication[month]);

  const categories = sortedMonths.map((month) => {
    const [year, monthNumber] = month.split("-");

    return new Date(Number(year), Number(monthNumber) - 1).toLocaleString(
      "en-US",
      {
        month: "short",
        year: "numeric",
      },
    );
  });

  return [data, categories];
}

export function RenderBarChart() {
  const [data, categories] = CreateGraph(application);

  const element = document.querySelector("#chart");

  if (!element) return;

  if (barChartInstance) {
    barChartInstance.destroy();
  }

  const options = {
    series: [
      {
        name: "Applications",
        data: data,
      },
    ],

    chart: {
      type: "bar",
      height: 350,
      background: "transparent",
      toolbar: {
        show: false,
      },
    },

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "40%",
        borderRadius: 5,
      },
    },

    dataLabels: {
      enabled: false,
    },

    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: "#A1A1AA",
        },
      },
    },

    yaxis: {
      min: 0,
      forceNiceScale: true,
      labels: { formatter: (v) => Math.round(v)
        ,style:{
          color:"#a0a6af"
        }
       },
    },

    grid: {
      borderColor: "#27272A",
    },

    colors: ["#6366F1"],

    theme: {
      mode: "dark",
    },

    tooltip: {
      theme: "dark",
    },
  };

  barChartInstance = new ApexCharts(element, options);

  barChartInstance.render();
}

function CreateSeconddata() {
  const statuses = ["rejected", "offer", "saved", "screening", "applied"];

  const counts = statuses.map((status) => {
    return application.filter((app) => app.status === status).length;
  });

  return {
    labels: ["Rejected", "Offer", "Saved", "Screening", "Applied"],
    series: counts,
  };
}

function RenderChart() {
  const data = CreateSeconddata();

  const element = document.querySelector("#status-chart");

  if (!element) return;

  if (donutChartInstance) {
    donutChartInstance.destroy();
  }

  const options = {
    chart: {
      type: "donut",
      height: 350,
      background: "transparent",
    },

    series: data.series,

    labels: data.labels,

    colors: ["#EF4444", "#10B981", "#CBD5E1", "#F59E0B", "#60A5FA"],

    legend: {
      position: "bottom",
      labels: {
        colors: "#A1A1AA",
      },
    },

    dataLabels: {
      enabled: true,
    },

    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total Applications",
              color: "#A1A1AA",
              formatter: function (w) {
                return w.globals.seriesTotals.reduce((a, b) => a + b, 0);
              },
            },
          },
        },
      },
    },

    theme: {
      mode: "dark",
    },

    tooltip: {
      theme: "dark",
    },
  };

  donutChartInstance = new ApexCharts(element, options);

  donutChartInstance.render();
}

export function InitAnalytics() {
  const barchart = document.querySelector("#chart");
  const donutchart = document.querySelector("#status-chart");

  if (!barchart || !donutchart) return;

  RefreshApplications();

  Createdata();
  RenderBarChart();
  RenderChart();
}

document.addEventListener("applications:changed", InitAnalytics);


export function DestroyAnalyticsCharts() {
  barChartInstance?.destroy();
  donutChartInstance?.destroy();
  barChartInstance = null;
  donutChartInstance = null;
}
export function RenderAnalytic() {
  return `
<section class="Analytics">
  <section class="top">
    <div class="left page-header">
      <h1 class="page-title">Analytics</h1>
      <p class="page-subtitle">Understand your job search performance.</p>
    </div>
    <div class="right">
      <button class="add-application-btn">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          stroke-width="2.25"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-plus preview-icon"
        >
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
        Add application
      </button>
    </div>
  </section>

  <section class="Cards">
    <!-- card-one -->
    <div class="stat-card">
      <div class="stat-header">
        <span class="stat-label">Response rate</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-target preview-icon"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
      </div>
      <div class="stat-value" id="stat-value-res">57%</div>
      <div class="stat-change">+8.4% from last month</div>
    </div>

    <!-- card-two -->
    <div class="stat-card">
      <div class="stat-header">
        <span class="stat-label">Interview rate</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-video preview-icon"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
      </div>
      <div class="stat-value" id="stat-value-interview">29%</div>
      <div class="stat-change">2 of 7 applications</div>
    </div>

    <!-- card-three -->
    <div class="stat-card">
      <div class="stat-header">
        <span class="stat-label">Offer rate</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check preview-icon"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg>
      </div>
      <div class="stat-value" id="stat-value-offer">29%</div>
      <div class="stat-change">Above 10% benchmark</div>
    </div>

    <!-- card-four -->
    <div class="stat-card">
      <div class="stat-header">
        <span class="stat-label">Lastest Application</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
      </div>
      <div class="stat-value" id="stat-value-avg">6.2d</div>
      <div class="stat-change">1.3 days faster</div>
    </div>
  </section>

  <!-- Graph section -->
  <section class="graph-section">
    <!-- graph-one -->
   <section class="graph-one">
  <div class="graph-head">
    <div>
      <h2>Application performance</h2>
      <p>Applications over time</p>
    </div>

    <select class="range-select" aria-label="Time range">
      <option>Last 6 months</option>
      <option>Last 3 months</option>
      <option>Last 12 months</option>
    </select>
  </div>

  <div class="chart-wrap">
    <div id="chart"></div>
  </div>
</section>
    <!-- graph-two -->
    <section class="graph-two">
  <div class="graph-head">
    <div>
      <h2>Stage distribution</h2>
      <p>Where your applications stand</p>
    </div>
  </div>
  <div class="chart-wrap">
    <div id="status-chart"></div>
  </div>
</section>
  </section>
</section>

`;
}
