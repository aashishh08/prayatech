import MainRoutes from "MainRouter";

interface AppRouterInterface {}

const AppRouter: React.FC<AppRouterInterface> = () => {
  return (
    <>
      <MainRoutes />
    </>
  );
};

export default AppRouter;
