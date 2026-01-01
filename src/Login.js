
import { Button, Container, TextField } from "@mui/material";
import { login } from "./auth";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const nav = useNavigate();
  return (
    <Container>
      <h2>Login</h2>
      <Button variant="contained" onClick={()=>{login("user");nav("/")}}>Login as User</Button>
      <Button variant="outlined" onClick={()=>{login("admin");nav("/admin")}}>Login as Admin</Button>
    </Container>
  );
}
