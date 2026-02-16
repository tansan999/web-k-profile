import { styled } from "@mui/material/styles";

const ProjectHero = ({ project }) => {
  return (
    <HeroWrapper>
      <Title>{project.title}</Title>
      <Type>{project.type}</Type>
      <Description>{project.shortDescription}</Description>
    </HeroWrapper>
  );
};

export default ProjectHero;

const HeroWrapper = styled("section")({
  padding: "140px 20px 60px",
  textAlign: "center",
  color: "white",
});

const Title = styled("h1")({
  fontSize: "3rem",
  marginBottom: "12px",
});

const Type = styled("div")({
  opacity: 0.6,
  marginBottom: "20px",
  textTransform: "uppercase",
  letterSpacing: "1px",
});

const Description = styled("p")({
  maxWidth: "700px",
  margin: "0 auto",
  opacity: 0.8,
});
