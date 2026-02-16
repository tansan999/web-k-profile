import React from "react";
import { styled } from "@mui/material/styles";
import { useNavigate, useLocation } from "react-router-dom";
import { Box, Button } from "@mui/material";

const PyramidNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <NavContainer>
      <Box display="flex" justifyContent="center" mb={2}>
        <NavButton
          active={isActive("/work") || isActive("/")}
          onClick={() => navigate("/work")}
        >
          My Work
        </NavButton>
      </Box>

      <Box display="flex" justifyContent="center" gap={4}>
        <NavButton
          active={isActive("/stack")}
          onClick={() => navigate("/stack")}
        >
          My Stack
        </NavButton>

        <NavButton
          active={isActive("/services")}
          onClick={() => navigate("/services")}
        >
          My Services
        </NavButton>
      </Box>
    </NavContainer>
  );
};

export default PyramidNav;

const NavContainer = styled("div")(({ theme }) => ({
  marginBottom: theme.spacing(4),
  marginTop: theme.spacing(2),
}));

const NavButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  borderRadius: "50px",
  padding: "10px 30px",
  fontSize: "14px",
  fontWeight: 600,
  textTransform: "uppercase",
  border: `1px solid ${active ? theme.palette.primary.main : theme.palette.divider}`,
  color: active ? "#fff" : theme.palette.text.secondary,
  backgroundColor: active ? theme.palette.primary.main : "transparent",
  transition: "all 0.3s ease-in-out",

  boxShadow: active
    ? `0 0 15px ${theme.palette.primary.main}, 0 0 30px ${theme.palette.primary.dark}`
    : "none",

  "&:hover": {
    backgroundColor: active
      ? theme.palette.primary.dark
      : "rgba(255, 255, 255, 0.05)",
    boxShadow: active ? `0 0 20px ${theme.palette.primary.main}` : "none",
    borderColor: theme.palette.text.primary,
  },
}));
