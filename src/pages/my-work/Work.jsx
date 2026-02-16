import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { Container, Grid, Typography, Chip, Box } from "@mui/material";
import { useWork } from "./useWork";
import PyramidNav from "../../components/ui/PyramidNav";
import HeroWrapper from "./HeroWrapper";

const Work = () => {
  const navigate = useNavigate();
  const {
    isHeroOpen,
    toggleHero,
    activeFilter,
    handleFilterChange,
    filters,
    projects,
  } = useWork();

  return (
    <PageWrapper>
      <ContainerWork maxWidth={false}>
        <PyramidNav />

        <HeroWrapper isHeroOpen={isHeroOpen} toggleHero={toggleHero} />

        <FiltersContainer>
          {filters.map((filter) => (
            <StyledChip
              key={filter}
              label={filter}
              clickable
              isActive={activeFilter === filter}
              onClick={() => handleFilterChange(filter)}
            />
          ))}
        </FiltersContainer>

        <Grid
          container
          sx={{
            marginTop: 3,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "32px",
            justifyContent: "center",
            maxWidth: "1600px",
            marginInline: "auto",
          }}
        >
          {projects.map((project) => (
            <Grid item key={project.id}>
              <ProjectCard onClick={() => navigate(`/project/${project.id}`)}>
                <CardImagePlaceholder />
                <CardHover>
                  <span>View project →</span>
                </CardHover>

                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      letterSpacing: "-0.3px",
                    }}
                  >
                    {project.title}
                  </Typography>

                  <Box mt={1} display="flex" gap={1} flexWrap="wrap">
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        background: "rgba(79,124,255,0.15)",
                        color: "#7aa2ff",
                        fontWeight: 500,
                      }}
                    />

                    {project.tech.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        size="small"
                        variant="outlined"
                        sx={{
                          opacity: 0.7,
                          fontSize: "0.75rem",
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </ProjectCard>
            </Grid>
          ))}
        </Grid>
      </ContainerWork>
    </PageWrapper>
  );
};

export default Work;

const PageWrapper = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: "#121212",
  paddingTop: "102px",
  paddingBottom: theme.spacing(4),
}));

const ContainerWork = styled(Container)({
  maxWidth: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

const FiltersContainer = styled("div")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "center",
  marginBottom: theme.spacing(4),
  flexWrap: "wrap",
}));

const StyledChip = styled(Chip)(({ isActive }) => ({
  padding: "6px 4px",
  borderRadius: "999px",
  fontWeight: 500,
  background: isActive
    ? "linear-gradient(135deg, #4f7cff, #1f3cff)"
    : "transparent",
  boxShadow: isActive ? "0 6px 20px rgba(79,124,255,0.4)" : "none",
  color: "#fff",
  transition: "all 0.2s ease",
}));

const CardHover = styled("div")({
  position: "absolute",
  inset: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 600,
  color: "#fff",
  fontSize: "1.1rem",
  letterSpacing: "0.3px",
  background: "linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.75))",
  opacity: 0,
  transition: "opacity 0.3s ease",
  pointerEvents: "none",
});

const ProjectCard = styled("div")(() => ({
  width: "100%",
  // minWidth: "339px",

  position: "relative",
  transition: "transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s",

  backgroundColor: "#1e1e1e",
  borderRadius: "20px",
  overflow: "hidden",
  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.7)",
  },
  "&:hover div::after": {
    opacity: 1,
  },
}));

const CardImagePlaceholder = styled("div")(({ theme }) => ({
  position: "relative",
  height: "220px",

  [theme.breakpoints.up("lg")]: {
    height: "260px",
  },

  background: "linear-gradient(135deg, #2a2a2a 0%, #111 100%)",

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75))",
    opacity: 0,
    transition: "opacity 0.3s ease",
  },
}));

const CardContent = styled("div")(({ theme }) => ({
  padding: theme.spacing(3),
}));
