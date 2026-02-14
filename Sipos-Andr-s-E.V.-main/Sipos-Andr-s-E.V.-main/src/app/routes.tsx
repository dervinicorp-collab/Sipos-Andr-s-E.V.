import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ResidentialPage } from "./pages/ResidentialPage";
import { CommercialPage } from "./pages/CommercialPage";
import { SpecialtyPage } from "./pages/SpecialtyPage";
import { EmergencyPage } from "./pages/EmergencyPage";
import { ContactPage } from "./pages/ContactPage";
import { ReferenciaPage } from "./pages/ReferenciaPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "projects", Component: ProjectsPage },
      { path: "services", Component: ServicesPage },
      { path: "services/residential", Component: ResidentialPage },
      { path: "services/commercial", Component: CommercialPage },
      { path: "services/specialty", Component: SpecialtyPage },
      { path: "services/emergency", Component: EmergencyPage },
      { path: "residential", Component: ResidentialPage }, // Keep direct links if used elsewhere
      { path: "commercial", Component: CommercialPage },
      { path: "specialty", Component: SpecialtyPage },
      { path: "emergency", Component: EmergencyPage },
      { path: "contact", Component: ContactPage },
      { path: "referencia", Component: ReferenciaPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
