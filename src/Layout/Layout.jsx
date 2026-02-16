import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./header/Header"; // Проверь путь к своему Header
import Footer from "./Footer"; // Проверь путь

const Layout = () => {
  // Состояние: открыт ли блок Hero (по умолчанию true)
  const [isHeroOpen, setIsHeroOpen] = useState(true);
  const location = useLocation();

  // Функция переключения
  const toggleHero = () => setIsHeroOpen((prev) => !prev);

  // Проверяем, находимся ли мы на странице Work (главная / или /work)
  const isWorkPage = location.pathname === "/" || location.pathname === "/work";

  return (
    <>
      {/* Передаем состояние и функцию в Header */}
      <Header
        isHeroOpen={isHeroOpen}
        toggleHero={toggleHero}
        isWorkPage={isWorkPage}
      />

      <main>
        {/* Передаем состояние вниз в Work.jsx через context */}
        <Outlet context={{ isHeroOpen, toggleHero }} />
      </main>

      <Footer />
    </>
  );
};

export default Layout;
