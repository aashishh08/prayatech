import ReactDOM from "react-dom/client";
import AppRouter from "AppRouter";
import { BrowserRouter } from "react-router-dom";
import "assets/css/index.css";
import { Suspense } from "react";
import { MainLoading } from "components";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Suspense fallback={<MainLoading />}>
      <AppRouter />
    </Suspense>
  </BrowserRouter>
);
