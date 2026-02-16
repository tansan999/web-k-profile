import { styled } from "@mui/material/styles";

const ProjectMeta = ({ project }) => {
  return (
    <Wrapper>
      <Section>
        <h2>About project</h2>
        <p>{project.description}</p>
      </Section>

      <Section>
        <h2>My role</h2>
        <p>{project.role}</p>
      </Section>

      <Section>
        <h2>Tech stack</h2>
        <StackList>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </StackList>
      </Section>
    </Wrapper>
  );
};

export default ProjectMeta;

const Wrapper = styled("section")({
  padding: "60px 20px",
  color: "white",
  maxWidth: "900px",
  margin: "0 auto",
});

const Section = styled("div")({
  marginBottom: "40px",
});

const StackList = styled("ul")({
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  listStyle: "none",
  padding: 0,
});
