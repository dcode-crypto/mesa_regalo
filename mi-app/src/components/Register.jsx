import { useState } from "react";
import logo from "../assets/logo.png";

// Genera un código de invitación aleatorio de 6 caracteres (letras y números).
function generarCodigoAleatorio() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin caracteres confusos (0,O,1,I)
  let codigo = "";
  for (let i = 0; i < 6; i++) {
    codigo += chars[Math.floor(Math.random() * chars.length)];
  }
  return codigo;
}

// Genera un código y, si ya existe en algún anfitrión registrado, lo vuelve
// a generar hasta encontrar uno que no esté repetido.
function generarCodigoInvitacionUnico(usuariosExistentes) {
  const codigosUsados = new Set(
    usuariosExistentes
      .filter((u) => u.rol === "anfitrion" && u.codigoInvitacion)
      .map((u) => u.codigoInvitacion)
  );

  let codigo = generarCodigoAleatorio();
  while (codigosUsados.has(codigo)) {
    codigo = generarCodigoAleatorio();
  }
  return codigo;
}

export default function Register({ onRegister, onBack }) {
  const [nombre, setNombre] = useState("");
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("invitado");
  const [tipoEvento, setTipoEvento] = useState("");
  const [correo, setCorreo] = useState("");
  const [codigoInvitacion, setCodigoInvitacion] = useState("");
  const [errorCodigo, setErrorCodigo] = useState("");

  const registrar = (e) => {
    e.preventDefault();
    setErrorCodigo("");

    const usuarios =
      JSON.parse(localStorage.getItem("usuarios")) || [];

    let nuevoUsuario;

    if (rol === "anfitrion") {
      nuevoUsuario = {
        nombre,
        correo,
        usuario,
        password,
        rol,
        tipoEvento,
        codigoInvitacion: generarCodigoInvitacionUnico(usuarios),
      };
    } else {
      // Invitado: el código debe corresponder a un anfitrión ya registrado.
      const codigoIngresado = codigoInvitacion.trim().toUpperCase();
      const anfitrionEncontrado = usuarios.find(
        (u) => u.rol === "anfitrion" && u.codigoInvitacion === codigoIngresado
      );

      if (!anfitrionEncontrado) {
        setErrorCodigo("Código de invitación inválido. Verifícalo con tu anfitrión.");
        return;
      }

      nuevoUsuario = {
        nombre,
        correo,
        usuario,
        password,
        rol,
        anfitrionUsuario: anfitrionEncontrado.usuario,
      };
    }

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    if (rol === "anfitrion") {
      alert(
        `Usuario registrado correctamente.\nTu código de invitación es: ${nuevoUsuario.codigoInvitacion}\nCompártelo con tus invitados.`
      );
    } else {
      alert("Usuario registrado correctamente");
    }

    if (onRegister) {
      onRegister(nuevoUsuario);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #6bceec, #3874f7, #60A5FA)",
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
          padding: "60px 40px",
          borderRadius: "20px",
          width: "650px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{
            width: "300px",
            maxWidth: "100%",
            marginBottom: "20px",
          }}
        />

        <h1 style={{ color: "#1E3A8A" }}>
          Registro de Usuario
        </h1>

        <form onSubmit={registrar}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={inputStyle}
          />
          <input
  type="email"
  placeholder="Correo electrónico"
  value={correo}
  onChange={(e) => setCorreo(e.target.value)}
  required
  style={inputStyle}
/>

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <select
            value={rol}
            onChange={(e) => {
              setRol(e.target.value);
              setErrorCodigo("");
            }}
            style={inputStyle}
          >
            <option value="anfitrion">Anfitrión</option>
            <option value="invitado">Invitado</option>
          </select>

{rol === "anfitrion" && (
  <select
    value={tipoEvento}
    onChange={(e) => setTipoEvento(e.target.value)}
    style={inputStyle}
    required
  >
    <option value="">Selecciona un evento</option>
    <option value="XV Años">XV Años</option>
    <option value="Boda">Boda</option>
    <option value="Cumpleaños">Cumpleaños</option>
    <option value="Baby Shower">Baby Shower</option>
    <option value="Bautizo">Bautizo</option>
  </select>
)}

{rol === "invitado" && (
  <>
    <input
      type="text"
      placeholder="Código de invitación"
      value={codigoInvitacion}
      onChange={(e) => {
        setCodigoInvitacion(e.target.value);
        setErrorCodigo("");
      }}
      required
      style={{
        ...inputStyle,
        textTransform: "uppercase",
        letterSpacing: "2px",
        textAlign: "center",
        fontWeight: "bold",
        borderColor: errorCodigo ? "#DC2626" : "#D1D5DB",
      }}
    />
    {errorCodigo && (
      <p
        style={{
          color: "#DC2626",
          fontSize: "13px",
          marginTop: "-10px",
          marginBottom: "15px",
          textAlign: "left",
        }}
      >
        {errorCodigo}
      </p>
    )}
  </>
)}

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
            Registrarse
          </button>
        </form>

        <button
          onClick={onBack}
          style={{
            marginTop: "15px",
            background: "none",
            border: "none",
            color: "#2563EB",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Volver al inicio de sesión
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #D1D5DB",
  fontSize: "14px",
  boxSizing: "border-box",
};