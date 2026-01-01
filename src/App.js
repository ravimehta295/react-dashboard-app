
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import { getUser } from "./auth";

const Protected = ({children, role}) => {
  const user = getUser();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <h3>Access Denied</h3>;
  return children;
};

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={
        <Protected>
          <Dashboard/>
        </Protected>
      }/>
      <Route path="/admin" element={
        <Protected role="admin">
          <Dashboard admin/>
        </Protected>
      }/>
    </Routes>
  );
}
