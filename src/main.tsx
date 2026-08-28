import * as React from "react";
import * as ReactDOM from "react-dom/client";

import Top20NewCharts from "@/components/analytics/Top20NewCharts";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Top20NewCharts />
  </React.StrictMode>,
);
