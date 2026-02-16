import React from "react";
import { styled, Container, Typography } from "@mui/material";
import PyramidNav from "../../components/ui/PyramidNav";
import {
  Code,
  Brackets,
  Palette,
  Layers,
  GitBranch,
  Figma,
  MessageCircle,
} from "lucide-react";
import { useEffect, useRef } from "react";

const Stack = () => {
  return (
    <PageWrapper>
      <Container maxWidth={false}>
        <PyramidNav />

        <Header>
          <Typography variant="h3" align="center">
            My Stack
          </Typography>
          <Subtitle>
            Technologies, tools and workflow I use in real projects
          </Subtitle>
        </Header>

        <SectionWrapper>
          <SectionTitle>Core Technologies</SectionTitle>
          <Grid>
            <StackCard index={0} icon={Code} title="React">
              Hooks, component architecture, React Router, Redux Toolkit,
              Material UI
            </StackCard>

            <StackCard icon={Brackets} title="JavaScript">
              Writing clean, readable JavaScript with modern syntax and
              asynchronous logic
            </StackCard>

            <StackCard icon={Palette} title="HTML & CSS">
              Creating semantic, responsive layouts with attention to structure
              and accessibility
            </StackCard>

            <StackCard icon={Layers} title="Material UI">
              Designing consistent UI systems with custom theming and reusable
              components
            </StackCard>
          </Grid>
        </SectionWrapper>

        <SectionWrapper>
          <SectionTitle>Tools & Workflow</SectionTitle>
          <Grid>
            <StackCard icon={GitBranch} title="GitHub">
              Version control, repositories, commits, workflow
            </StackCard>

            <StackCard icon={Figma} title="Figma">
              UI analysis, layouts, spacing, components
            </StackCard>

            <StackCard title="Webflow / Relume AI">
              Prototyping, structure planning, layout inspiration
            </StackCard>

            <StackCard title="ClickUp">
              Task management and personal workflow
            </StackCard>
          </Grid>
        </SectionWrapper>

        <SectionWrapper>
          <SectionTitle>Communication</SectionTitle>
          <Grid small>
            <StackCard icon={MessageCircle} title="Telegram / Slack">
              Daily communication and collaboration
            </StackCard>

            <StackCard title="Discord">Communities and teamwork</StackCard>
          </Grid>
        </SectionWrapper>
      </Container>
    </PageWrapper>
  );
};

export default Stack;

const StackCard = ({ index = 0, icon: Icon, title, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${index * 80}ms`;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [index]);

  return (
    <Card ref={ref}>
      {Icon && (
        <IconWrap>
          <Icon size={22} />
        </IconWrap>
      )}

      <h3>{title}</h3>
      <p>{children}</p>
    </Card>
  );
};

const SectionWrapper = ({ children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      },
      { threshold: 0.25 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return <Section ref={ref}>{children}</Section>;
};

const PageWrapper = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
  paddingTop: "102px",
}));

const Header = styled("div")({
  textAlign: "center",
  marginBottom: "80px",
});

const Subtitle = styled("p")({
  opacity: 0.6,
  marginTop: "12px",
});

const Section = styled("section")({
  position: "relative",
  marginBottom: "100px",
  padding: "40px 24px",
  borderRadius: "28px",

  transition: "background .6s ease, box-shadow .6s ease",

  "&.active": {
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0))",
    boxShadow: "0 0 0 1px rgba(255,255,255,0.05)",
  },
  "&.active::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "28px",
    background:
      "radial-gradient(600px circle at top center, rgba(79,124,255,0.08), transparent 70%)",
    pointerEvents: "none",
  },
});

const SectionTitle = styled("h4")({
  marginBottom: "32px",
  fontWeight: 700,
  letterSpacing: "-0.3px",
});

const Grid = styled("div")(({ $small }) => ({
  display: "grid",
  gridTemplateColumns: $small
    ? "repeat(auto-fit, minmax(280px, 1fr))"
    : "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "32px",
}));

const IconWrap = styled("div")({
  width: "38px",
  height: "38px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",

  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#7aa2ff",
});

const Card = styled("div")({
  position: "relative",
  background: "rgba(255,255,255,0.03)",
  backdropFilter: "blur(12px)",
  borderRadius: "20px",
  padding: "28px",
  border: "1px solid rgba(255,255,255,0.08)",

  opacity: 0,
  transform: "translateY(30px)",
  transition: "opacity .6s ease, transform .6s ease, box-shadow .3s ease",

  "&.visible": {
    opacity: 1,
    transform: "translateY(0)",
  },

  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
  },
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    inset: "-1px",
    borderRadius: "20px",
    background:
      "linear-gradient(135deg, rgba(79,124,255,0.35), transparent 60%)",
    opacity: 0,
    transition: "opacity .4s ease",
    pointerEvents: "none",
  },

  "&:hover::before": {
    opacity: 1,
  },
  "&:hover svg": {
    transform: "scale(1.15)",
  },
  "& svg": {
    transition: "transform .3s ease",
  },
});
