import React from "react";
import { styled, alpha, keyframes } from "@mui/material/styles";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Container, IconButton, Box } from "@mui/material";

import LightModeIcon from "@mui/icons-material/LightMode";
import TranslateIcon from "@mui/icons-material/Translate";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import { useHeader } from "./useHeader";

const Header = ({ isHeroOpen, toggleHero, isWorkPage }) => {
  const { isScrolled } = useHeader();

  return (
    <GlassAppBar position="fixed" elevation={0} isScrolled={isScrolled}>
      <Container maxWidth="xl">
        <StyledToolbar disableGutters>
          <LogoLink to="/">
            WK<span style={{ color: "#1976d2" }}>.</span>
          </LogoLink>

          <CenterActionBox>
            {!isHeroOpen && isWorkPage && (
              <PulsingButton onClick={toggleHero} color="primary">
                <KeyboardDoubleArrowDownIcon />
              </PulsingButton>
            )}
          </CenterActionBox>

          <ActionsBox>
            <IconButton size="small" color="inherit">
              <TranslateIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" color="inherit">
              <LightModeIcon fontSize="small" />
            </IconButton>
          </ActionsBox>
        </StyledToolbar>
      </Container>
    </GlassAppBar>
  );
};

export default Header;

const ripple = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(25, 118, 210, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0);
  }
`;

const GlassAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== "isScrolled",
})(({ theme, isScrolled }) => ({
  backgroundColor: isScrolled
    ? alpha(theme.palette.background.default, 0.8)
    : "transparent",
  backdropFilter: "blur(12px)",
  borderBottom: isScrolled ? `1px solid ${theme.palette.divider}` : "none",
  transition: "all 0.3s ease-in-out",
  height: "70px",
  justifyContent: "center",
}));

const StyledToolbar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "70px !important",
});

const LogoLink = styled(Link)(({ theme }) => ({
  fontSize: "26px",
  fontWeight: 800,
  textDecoration: "none",
  color: theme.palette.text.primary,
  fontFamily: "'Fira Code', monospace",
  letterSpacing: "-1px",
  zIndex: 10,
  width: "100px",
}));

const ActionsBox = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  zIndex: 10,
  width: "100px",
  justifyContent: "flex-end",
});

const CenterActionBox = styled(Box)({
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: "translate(-50%, -50%)",
  zIndex: 20,
});

const PulsingButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
  animation: `${ripple} 1.2s ease-out 2`,
  animationFillMode: "forwards",

  "&:hover": {
    backgroundColor: theme.palette.primary.main,
    color: "#fff",
  },
}));
