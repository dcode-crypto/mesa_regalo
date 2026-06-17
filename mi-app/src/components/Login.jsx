import { useState } from "react";
import logo from "../assets/logo.png";

export default function Login({ onLogin, onRegistro, onRecuperar }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const usuarioActivo =
  JSON.parse(localStorage.getItem("usuarioActivo")) || {};
const ingresar = (e) => {
  e.preventDefault();

  if (usuario === "admin" && password === "1234") {
    localStorage.setItem(
    "usuarioActivo",
    JSON.stringify({
      usuario: "admin",
      nombre: "Administrador",
      rol: "admin",
    })
  );

 onLogin({
  nombre: "Administrador",
  usuario: "admin",
  rol: "admin",
});
  return;
}

  const usuarios =
    JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuarioEncontrado = usuarios.find(
    (u) =>
      u.usuario === usuario &&
      u.password === password
  );

    if (usuarioEncontrado) {
  localStorage.setItem(
    "usuarioActivo",
    JSON.stringify(usuarioEncontrado)
  );

  onLogin(usuarioEncontrado);
}
};
  return (
    <div
  style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6bceec, #3874f7, #60A5FA)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "80px",
    fontFamily: "Arial, sans-serif",
  }}
>
      <div
        style={{
          background: "#fff",
          padding: "80px 40px 40px 40px",
          borderRadius: "20px",
          width: "650px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
       
<div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "10px",
    marginBottom: "0px",
  }}
>
  <img
    src={logo}
    alt="AC Celebraciones y Regalos"
    style={{
      width: "400px",
    maxWidth: "100%",
    height: "auto",
    display: "block",
    margin: "0 auto",
    }}
  />
</div>

        <h1
          style={{
            color: "#1E3A8A",
            marginBottom: "0px",
          }}
        >
Iniciar sesión
        </h1>



        <form onSubmit={ingresar}>
          <input
            type="text"
            placeholder="👤 Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #D1D5DB",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          />

          <input
            type="password"
            placeholder="🔒 Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #D1D5DB",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, #1E3A8A, #2563EB, #60A5FA)",
              color: "#fff",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Iniciar Sesión
          </button>
        </form>

        <div
  style={{
    marginTop: "10px",
    fontSize: "14px",
    textAlign: "center",
  }}
>
  <p>
    <button
      type="button"
      onClick={onRecuperar}
      style={{
        background: "none",
        border: "none",
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: "600",
        cursor: "pointer",
      }}
    >
      ¿Olvidaste tu contraseña?
    </button>
  </p>

  <p>
    ¿No tienes cuenta?{" "}
    <button
  type="button"
  onClick={onRegistro}
  style={{
    background: "none",
    border: "none",
    color: "#2563EB",
    fontWeight: "700",
    cursor: "pointer",
  }}
>
  Regístrate aquí
</button>
  </p>
</div>
      </div>
    </div>
  );
}