import { lazy } from "react";

const HomePage = lazy(() => import("./HomePage"));
const NotFound = lazy(() => import("./NotFound"));

export { HomePage, NotFound };
