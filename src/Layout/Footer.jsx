import { styled } from "@mui/material/styles";
import { Box, Typography, IconButton } from "@mui/material";
import { Github, Linkedin, Mail, Send } from "lucide-react";

const Footer = () => {
  return (
    <FooterWrapper>
      <Content>
        {/* Logo */}
        <Logo>YOUR LOGO</Logo>

        {/* Socials */}
        <Socials>
          <IconButton>
            <Github size={20} />
          </IconButton>

          <IconButton>
            <Linkedin size={20} />
          </IconButton>

          <IconButton>
            <Send size={20} />
          </IconButton>

          <IconButton>
            <Mail size={20} />
          </IconButton>
        </Socials>

        <Divider />

        {/* Bottom signature */}
        <Typography
          variant="body2"
          sx={{ opacity: 0.6, letterSpacing: "0.4px" }}
        >
          © {new Date().getFullYear()} Kudash — Frontend Developer
        </Typography>
      </Content>
    </FooterWrapper>
  );
};

export default Footer;

const FooterWrapper = styled("footer")(({ theme }) => ({
  marginTop: "120px",
  padding: theme.spacing(6, 2),
  background: "rgba(255,255,255,0.02)",
  backdropFilter: "blur(10px)",
  borderTop: "1px solid rgba(255,255,255,0.06)",
}));

const Content = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "28px",
});

const Logo = styled("div")({
  fontSize: "1.4rem",
  fontWeight: 700,
  letterSpacing: "1px",
});

const Socials = styled(Box)({
  display: "flex",
  gap: "12px",

  "& button": {
    color: "#fff",
    opacity: 0.7,
    transition: "all .2s ease",

    "&:hover": {
      opacity: 1,
      transform: "translateY(-2px)",
    },
  },
});

const Divider = styled("div")({
  width: "140px",
  height: "1px",
  background: "rgba(255,255,255,0.15)",
});
