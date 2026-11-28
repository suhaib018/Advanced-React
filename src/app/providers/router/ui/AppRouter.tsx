import { Routes, Route } from "react-router";
import { routeConfig } from "../routerConfig";
import { Suspense } from "react";

export const AppRouter = () => {
  return (
    <Routes>
      {routeConfig.map((route, index) => (
        <Route
          key={index}
          path={route.path}
          element={
            <Suspense key={route.path} fallback={<div>Loading...</div>}>
              {route.element}
            </Suspense>
          }
        />
      ))}
    </Routes>
  );
};
