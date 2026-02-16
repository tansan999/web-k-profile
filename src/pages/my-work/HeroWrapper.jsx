import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  IconButton,
  Stack,
  styled,
  Collapse,
} from "@mui/material";

// Иконки
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TelegramIcon from "@mui/icons-material/Telegram";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";

// Ассеты
import avatarImage from "../../assets/images/аватар_инста.png";

const HeroWrapper = ({ isHeroOpen, toggleHero }) => {
  const navigate = useNavigate();

  return (
    <ConteinerHeroWraper>
      {/* ЛОГИКА: Оборачиваем карточку в Collapse для анимации */}
      <StyledCollapse in={isHeroOpen} timeout="auto" unmountOnExit>
        <BoxConteiner>
          {/* Верхняя часть: Аватар и Описание */}
          <StyledBoxAvatar>
            {/* Блок Аватара */}
            <BoxAvatarWrapper>
              <BoxName>
                <AvatarRing>
                  <img src={avatarImage} alt="Avatar" />
                </AvatarRing>
                <AvatarNameText>Taabaldiev Kudaibergen</AvatarNameText>
              </BoxName>
            </BoxAvatarWrapper>

            {/* Блок Текста */}
            <DivlayConteiner>
              <LabelMainP>Web Developer</LabelMainP>
              <DivLayaut>
                Frontend Web Developer. Passionate full-stack developer
                specializing in modern web technologies. I create beautiful,
                responsive, and user-friendly applications with expertise in
                React and MUI.
              </DivLayaut>
            </DivlayConteiner>
          </StyledBoxAvatar>

          {/* Нижняя часть: Соцсети и Кнопка профиля */}
          <StyledLink>
            {/* Социальные кнопки */}
            <Stack
              direction="row"
              spacing={2}
              sx={{
                flexWrap: "wrap",
                gap: 2,
                justifyContent: { xs: "center", md: "flex-start" },
                minWidth: "200px",
              }}
            >
              <GlossyIconButton href="#" aria-label="LinkedIn">
                <LinkedInIcon />
              </GlossyIconButton>
              <GlossyIconButton href="#" aria-label="Telegram">
                <TelegramIcon />
              </GlossyIconButton>
              <GlossyIconButton href="#" aria-label="Email">
                <EmailIcon />
              </GlossyIconButton>
              <GlossyIconButton href="#" aria-label="GitHub">
                <GitHubIcon />
              </GlossyIconButton>
            </Stack>

            {/* Правый блок: Кнопка и иконка закрытия */}
            <BoxCont>
              <BoxGotoProfile>
                <GlossyButton onClick={() => navigate("/profile")}>
                  переход в profile
                </GlossyButton>
              </BoxGotoProfile>

              <SwapIcon>
                {/* ЛОГИКА: Вешаем функцию toggleHero */}
                <IconButton
                  onClick={toggleHero}
                  sx={{ color: "#555", "&:hover": { color: "#fff" } }}
                >
                  <ExpandLessIcon />
                </IconButton>
              </SwapIcon>
            </BoxCont>
          </StyledLink>
        </BoxConteiner>
      </StyledCollapse>
    </ConteinerHeroWraper>
  );
};

export default HeroWrapper;

// --- Logic Wrappers ---

const ConteinerHeroWraper = styled("div")({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  padding: "10px 0px 20px 0px",
});

const StyledCollapse = styled(Collapse)({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  "& .MuiCollapse-wrapperInner": {
    display: "flex",
    justifyContent: "center",
    width: "100%",
  },
});

// --- Visual Card ---

const BoxConteiner = styled(Card)(({ theme }) => ({
  position: "relative",
  width: "80%",
  maxWidth: "1100px",
  backgroundColor: "#1a1a1a",
  borderRadius: "24px",
  padding: theme.spacing(4),
  border: "1px solid #333",
  color: "#fff",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    inset: "-1px",
    borderRadius: "24px",
    background:
      "linear-gradient(120deg, transparent, rgba(90,140,255,0.35), transparent)",
    opacity: 0.6,
    pointerEvents: "none",
  },
}));

// --- Avatar Section ---

const StyledBoxAvatar = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-around",
  flexWrap: "wrap",

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    justifyContent: "center",
  },
}));

const BoxAvatarWrapper = styled("div")({
  // Обертка для стабильности аватара
});

const BoxName = styled("div")({
  margin: "10px",
  width: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

const AvatarRing = styled("div")({
  width: "160px",
  height: "160px",
  borderRadius: "50%",
  background: "linear-gradient(145deg, #111, #222)",
  boxShadow: "5px 5px 10px #0e0e0e, -5px -5px 10px #262626",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "5px",
  "& img": {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid rgba(0,0,0,0.5)",
  },
});

const AvatarNameText = styled("p")({
  marginTop: "15px",
  fontWeight: 600,
  color: "#ccc",
});

// --- Text Section ---

const DivlayConteiner = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  flex: 1,
  marginLeft: theme.spacing(4),

  [theme.breakpoints.down("md")]: {
    marginLeft: 0,
    marginTop: theme.spacing(2),
    alignItems: "center",
    textAlign: "center",
    width: "100%",
  },
}));

const LabelMainP = styled("h2")(({ theme }) => ({
  fontSize: "2.7rem",
  fontWeight: 800,
  letterSpacing: "-0.5px",
  marginBottom: theme.spacing(2),
  background: "linear-gradient(135deg, #ffffff 0%, #7aa2ff 40%, #ffffff 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

const DivLayaut = styled("p")(({ theme }) => ({
  color: "#b0b0b0",
  fontSize: "1rem",
  lineHeight: 1.7,
  margin: 0,
  maxWidth: "600px",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.95rem",
    maxWidth: "100%",
  },
}));

// --- Footer/Links Section ---

const StyledLink = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "20px",
  paddingTop: "20px",
  borderTop: "1px solid rgba(255,255,255,0.05)",
  width: "100%",
  flexWrap: "wrap",
  gap: "20px",

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    justifyContent: "center",
  },
}));

const BoxCont = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
});

const BoxGotoProfile = styled("div")({});

const SwapIcon = styled("div")({});

// --- UI Elements ---

const GlossyIconButton = styled("a")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "45px",
  height: "45px",
  borderRadius: "12px",
  textDecoration: "none",
  color: "#888",
  transition: "all 0.2s ease",
  background:
    "linear-gradient(180deg, rgba(40,40,40,1) 0%, rgba(10,10,10,1) 100%)",
  border: "1px solid #333",
  boxShadow: "0 4px 6px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",

  "&:hover": {
    color: "#fff",
    background:
      "linear-gradient(180deg, rgba(60,60,60,1) 0%, rgba(20,20,20,1) 100%)",
    transform: "translateY(-2px)",
    boxShadow:
      "0 6px 12px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.2)",
  },
  "&:hover svg": {
    color: "#4f7cff",
  },
  "& svg": {
    fontSize: "22px",
  },
});

const GlossyButton = styled(Button)({
  fontWeight: 600,
  color: "#fff",
  background: "linear-gradient(135deg, #4f7cff, #1f3cff)",
  border: "none",
  boxShadow: "0 10px 30px rgba(79,124,255,0.35)",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 14px 40px rgba(79,124,255,0.5)",
  },
});
