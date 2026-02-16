import { Routes, Route, Navigate } from "react-router-dom";

// Импорт страниц
import Work from "./pages/my-work/Work";
import Profile from "./pages/my-profile/Profile";
import Stack from "./pages/my-stack/Stack";
import Service from "./pages/my-services/Service";

// Заглушка для страницы проекта (создай файл ProjectPage.jsx позже)
const ProjectDetails = () => (
  <div style={{ padding: 20, color: "white" }}>Страница проекта (ID)</div>
);

const AppRouter = () => {
  return (
    <Routes>
      {/* Главная страница - My Work. 
         Если пользователь заходит просто на сайт (/), 
         мы показываем Work или делаем редирект.
      */}
      <Route path="/" element={<Work />} />

      {/* Основные разделы */}
      <Route path="/work" element={<Work />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/stack" element={<Stack />} />
      <Route path="/services" element={<Service />} />

      {/* Динамический роут для проектов.
         :id означает, что сюда можно подставить любое число или название.
         Например: /project/1 или /project/tesla-replica
      */}
      <Route path="/project/:id" element={<ProjectDetails />} />

      {/* Если ввели ерунду - возвращаем на главную */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
