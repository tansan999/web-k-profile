import { styled } from "@mui/material";
import React from "react";

const Profile = () => {
  return (
    <ConteinerProfile>
      <h1>Profile</h1>
    </ConteinerProfile>
  );
};

export default Profile;
const ConteinerProfile = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
  paddingTop: "102px",
}));




