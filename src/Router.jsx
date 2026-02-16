import { Routes, Route, Navigate } from "react-router-dom";

import Work from "./pages/my-work/Work";
import Profile from "./pages/my-profile/Profile";
import Stack from "./pages/my-stack/Stack";
import Service from "./pages/my-services/Service";
import Layout from "./Layout/Layout";
import ProjectDetails from "./pages/project-details/ProjectDetails";

const AppRouter = () => {
  return (
    <Routes>
      {/* ВСЁ приложение живёт внутри Layout */}
      <Route element={<Layout />}>
        {/* Главная */}
        <Route path="/" element={<Work />} />

        {/* Основные страницы */}
        <Route path="/work" element={<Work />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/stack" element={<Stack />} />
        <Route path="/services" element={<Service />} />
        {/* Проекты */}
        <Route path="/project/:id" element={<ProjectDetails />} />
        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
