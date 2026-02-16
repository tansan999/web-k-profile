import React from "react";
import { styled, Container, Typography } from "@mui/material";
import PyramidNav from "../../components/ui/PyramidNav";

const Service = () => {
  return (
    <PageWrapper>
      <Container maxWidth={false}>
        {/* Та же навигация, но теперь подсветится "MY SERVICES" */}
        <PyramidNav />

        <Typography variant="h3" align="center" gutterBottom>
          My Services
        </Typography>
        {/* Твои тарифы будут тут */}
      </Container>
    </PageWrapper>
  );
};

export default Service;

const PageWrapper = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
  paddingTop: "102px",
}));
