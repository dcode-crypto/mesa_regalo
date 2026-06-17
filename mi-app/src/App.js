import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import RecuperarPassword from "./components/RecuperarPassword";
import AdminDashboard from "./components/AdminDashboard";
import AnfitrionDashboard from "./components/AnfitrionDashboard";
import Acinvitado from "./components/Acinvitado";

function App() {
 const [rol, setRol] = useState(null);
  const [usuarioActivo, setUsuarioActivo] = useState(null);
  const [vista, setVista] = useState("login");

const handleLogin = (usuario) => {
  setRol(usuario.rol);
  setUsuarioActivo(usuario);
};

  // Si ya inició sesión
  if (rol === "anfitrion") {
  return <AnfitrionDashboard usuario={usuarioActivo} />;
}

if (rol === "invitado") {
  return <Acinvitado usuario={usuarioActivo} />;
}

if (rol === "admin") {
  return <AdminDashboard usuario={usuarioActivo} />;
}

  return (
    <>
      {vista === "login" && (
        <Login
          onLogin={handleLogin}
          onRegistro={() => setVista("registro")}
          onRecuperar={() => setVista("recuperar")}
        />
      )}

      {vista === "registro" && (
        <Register
          onBack={() => setVista("login")}
        />
      )}

      {vista === "recuperar" && (
        <RecuperarPassword
          onBack={() => setVista("login")}
        />
      )}
    </>
  );
}


export default App;