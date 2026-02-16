// src/theme/index.js
import { createTheme } from "@mui/material/styles";

// Настройка твоих фирменных цветов
const theme = createTheme({
  palette: {
    mode: "dark", // Или 'light' - MUI умеет переключать это одной строкой
    primary: {
      main: "#1976d2", // Твой основной синий цвет
    },
    secondary: {
      main: "#dc004e", // Цвет акцентов
    },
    background: {
      default: "#121212", // Цвет фона всего сайта
      paper: "#1e1e1e", // Цвет карточек
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: "2rem",
      fontWeight: 700,
    },
  },
});

export default theme;
