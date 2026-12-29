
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
      elements.includes(value.status)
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
    1
  );

  const lastmonthapplication = application.filter((value) => {
    const applieddate = new Date(value.dateApplied);

    return (
      !isNaN(applieddate.getTime()) &&
      applieddate.getMonth() === lastmonth.getMonth() &&
      applieddate.getFullYear() === lastmonth.getFullYear()
    );
  });

  document.querySelector("#stat-value-res").textContent =
    `${respercentage}%`;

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

    const month = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    acc[month] = (acc[month] || 0) + 1;

    return acc;
  }, {});

  const sortedMonths = Object.keys(monthapplication).sort();

  const data = sortedMonths.map(
    (month) => monthapplication[month]
  );

  const categories = sortedMonths.map((month) => {
    const [year, monthNumber] = month.split("-");

    return new Date(
      Number(year),
      Number(monthNumber) - 1
    ).toLocaleString("en-US", {
      month: "short",
      year: "numeric",
    });
  });

  return [data, categories];
}

export function RenderBarChart() {
  const [data, categories] = CreateGraph();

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
      labels: {
        style: {
          colors: "#A1A1AA",
        },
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
  const statuses = [
    "rejected",
    "offer",
    "saved",
    "screening",
    "applied",
  ];

  const counts = statuses.map((status) => {
    return application.filter(
      (app) => app.status === status
    ).length;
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

    colors: [
      "#EF4444",
      "#10B981",
      "#CBD5E1",
      "#F59E0B",
      "#60A5FA",
    ],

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
                return w.globals.seriesTotals.reduce(
                  (a, b) => a + b,
                  0
                );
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
