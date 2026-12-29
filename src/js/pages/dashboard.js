import { Renderdata } from "./application.js";
import { RenderInterview } from "./interview.js";
import { getApplications } from "../service/applicationservice.js";
import { CreateGraph } from "./analytics.js";
import ApexCharts from "https://cdn.jsdelivr.net/npm/apexcharts@3.54.1/+esm";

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

  const chart = new ApexCharts(chartElement, options);

  chart.render();

  return chart;
}

Creatareagraph();
