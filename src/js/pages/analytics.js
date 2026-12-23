import { getApplications } from "../service/applicationservice.js";
import ApexCharts from "https://cdn.jsdelivr.net/npm/apexcharts@3.54.1/+esm";
const application = getApplications();

function Createdata() {
  function Finddata(elements) {
    if (!Array.isArray(elements)) {
      elements = [elements];
    }

    let amount = application.reduce(function (acc, value) {
      if (elements.includes(value.status)) {
        acc++;
      }
      return acc;
    }, 0);

    let total = application.length;
    const percentage = total > 0 ? Math.floor((amount / total) * 100) : 0;
    return percentage;
  }

  let respercentage = Finddata(["interview", "screening", "offer", "rejected"]);
  let interviewpercentage = Finddata("interview");
  let offerpercentage = Finddata("offer");

  const todaydate = new Date();

  const lastmonth = new Date(
    todaydate.getFullYear(),
    todaydate.getMonth() - 1,
    1,
  );

  const lastmonthapplication = application.filter((value) => {
    const applieddate = new Date(value.dateApplied);
    return (
      applieddate.getMonth() === lastmonth.getMonth() &&
      applieddate.getFullYear() === lastmonth.getFullYear()
    );
  });

  let responsediv = document.querySelector("#stat-value-res");
  let interviewdiv = document.querySelector("#stat-value-interview");
  let offerdiv = document.querySelector("#stat-value-offer");
  let recentapplication = document.querySelector("#stat-value-avg");

  responsediv.textContent = `${respercentage}%`;
  interviewdiv.textContent = `${interviewpercentage}%`;
  offerdiv.textContent = `${offerpercentage}%`;
  recentapplication.textContent = lastmonthapplication.length;
}

export function CreateGraph() {
  let monthapplication = application.reduce(function (acc, value) {
    let date = new Date(value.dateApplied);

    if (isNaN(date.getTime())) return acc;

    let month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0",
    )}`;

    acc[month] = (acc[month] || 0) + 1;

    return acc;
  }, {});

  let sortedMonths = Object.keys(monthapplication).sort();

  let data = sortedMonths.map((month) => monthapplication[month]);

  let categories = sortedMonths.map((month) => {
    let [year, monthNumber] = month.split("-");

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
  const [data, categories] = CreateGraph();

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

  const chart = new ApexCharts(document.querySelector("#chart"), options);

  chart.render();
}

function CreateSeconddata() {
  let statuses = ["rejected", "offer", "saved", "screening", "applied"];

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

  const options = {
    chart: {
      type: "donut",
      height: 350,
      background: "transparent",
    },

    series: data.series,

    labels: data.labels,

    colors: ["#EF4444", "#22C55E", "#71717A", "#F97316", "#3B82F6"],

    legend: {
      position: "bottom",
      labels: {
        colors: "#A1A1AA",
      },
    },

    dataLabels: {
      enabled: true,
    },

    stroke: {
      show: true,
      colors: ["#18181B"],
      width: 3,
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
  };

  const chart = new ApexCharts(
    document.querySelector("#status-chart"),
    options,
  );

  chart.render();
}


export function InitAnalytics() {
  const barchart = document.querySelector("#chart");
  const donutchart = document.querySelector("#status-chart");

  if (!barchart || !donutchart) {
    return;
  }

  Createdata();
  RenderBarChart();
  RenderChart();
}
document.addEventListener("applications:changed", InitAnalytics);