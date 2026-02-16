import { styled } from "@mui/material/styles";

const ProjectGallery = ({ project }) => {
  return (
    <GalleryWrapper>
      {/* длинный скриншот */}
      {project.longImage && (
        <LongImage src={project.longImage} alt="Full preview" />
      )}

      {/* обычные скриншоты */}
      <Grid>
        {project.images.map((img, index) => (
          <img key={index} src={img} alt="preview" />
        ))}
      </Grid>
    </GalleryWrapper>
  );
};

export default ProjectGallery;

const GalleryWrapper = styled("section")({
  padding: "60px 20px",
  maxWidth: "1100px",
  margin: "0 auto",
});

const LongImage = styled("img")({
  width: "100%",
  borderRadius: "16px",
  marginBottom: "40px",
});

const Grid = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",

  "& img": {
    width: "100%",
    borderRadius: "12px",
  },
});
