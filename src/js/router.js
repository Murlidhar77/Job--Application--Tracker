import { Renderapplication,InitApplication } from "./pages/application.js";
import { RenderAnalytic ,InitAnalytics} from "./pages/analytics.js";
import { RenderInterviewPage,InitInterview } from "./pages/interview.js";
import { RenderKabanboard, InitKanban } from "./pages/kaban.js";
import { RenderDashboards, InitDashboard } from "./pages/dashboard.js";

const maincontent = document.querySelector("#Containt-bar");

const routes = {
  dashboard: RenderDashboards,
  application: Renderapplication,
  kabanboard: RenderKabanboard,
  interview: RenderInterviewPage,
  analytics: RenderAnalytic,
};

const initializers = {
  application:InitApplication,
  kabanboard: InitKanban,
  dashboard: InitDashboard,
  interview:InitInterview,
  analytics:InitAnalytics,
};

export function Navigateto(pages = "dashboard") {
  const renderpage = routes[pages];

  if (!renderpage) {
    console.error("Page not found:", pages);
    return;
  }

  maincontent.innerHTML = renderpage();
  initializers[pages]?.();
}
