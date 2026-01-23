import { useRoutes } from "react-router-dom";
import { PrivateLayout } from "layouts";
import { HomePage, NotFound } from "pages";

interface MainRouterInterface {}

const MainRoutes: React.FC<MainRouterInterface> = () => {
  let element = useRoutes([
    {
      path: "",
      element: <PrivateLayout />,
      children: [{ path: "", element: <HomePage /> }],
    },
    { path: "*", element: <NotFound /> },
  ]);
  return element;
};

export default MainRoutes;
