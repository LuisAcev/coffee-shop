import { CssBaseline } from "@mui/material";
import { useSelector } from "react-redux";
import { Login } from "./components/Login";
import { DrawerLayout } from "./layout/DrawerLayout";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <>
      <CssBaseline />
      {token ? <DrawerLayout /> : <Login />}
    </>
  );
}

export default App;
