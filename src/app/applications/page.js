import ApplicationsView from "@/views/ApplicationsView";
import "./applications.css";

export const metadata = {
  title: "Pump Applications | Bronex",
  description: "Explore Bronex pumps and motors for water treatment, groundwater irrigation, water supply, chemical plant utilities and fire water storage.",
};

export default function ApplicationsPage() {
  return <ApplicationsView />;
}
