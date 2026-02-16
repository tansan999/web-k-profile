import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export const useHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  // Эффект: следим за скроллом для прозрачности
  useEffect(() => {
    const handleScroll = () => {
      // Если прокрутили больше 20px, включаем фон
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return {
    isScrolled, // Состояние скролла (прозрачный/цветной)
    pathname,   // Текущий путь (если понадобится для логики логотипа)
  };
};