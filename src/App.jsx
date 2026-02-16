import AppRouter from "./Router";
import { styled } from "@mui/material";

function App() {
  return (
    <AppContainer>
      <Main>
        <AppRouter />
      </Main>
    </AppContainer>
  );
}

export default App;

const AppContainer = styled("div")({
  width: "100%",
  height: "100%",
});

const Main = styled("main")({
  width: "100%",
  height: "100%",
});
