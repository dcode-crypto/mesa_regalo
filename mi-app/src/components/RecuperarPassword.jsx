import { useState } from "react";
import logo from "../assets/logo.png";

export default function RecuperarPassword({ onBack }) {
  const [correo, setCorreo] = useState("");
  const [enviado, setEnviado] = useState(false);

  const enviar = (e) => {
    e.preventDefault();
    // Simulación de envío de correo: no se modifica ningún dato real.
    setEnviado(true);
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
          padding: "60px 40px",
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
            marginBottom: "10px",
          }}
        >
          <img
            src={logo}
            alt="AC Celebraciones y Regalos"
            style={{
              width: "300px",
              maxWidth: "100%",
              height: "auto",
              display: "block",
              margin: "0 auto",
            }}
          />
        </div>

        {!enviado ? (
          <>
            <h1 style={{ color: "#1E3A8A", marginBottom: "10px" }}>
              Recuperar contraseña
            </h1>
            <p style={{ color: "#6B7280", marginBottom: "25px", fontSize: "14px" }}>
              Ingresa el correo asociado a tu cuenta y te enviaremos
              instrucciones para restablecer tu contraseña.
            </p>

            <form onSubmit={enviar}>
              <input
                type="email"
                placeholder="Correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
                style={inputStyle}
              />

              <button type="submit" style={buttonStyle}>
                Enviar instrucciones
              </button>
            </form>
          </>
        ) : (
          <>
            <div style={{ fontSize: "50px", marginBottom: "10px" }}>📧</div>
            <h1 style={{ color: "#1E3A8A", marginBottom: "10px" }}>
              ¡Correo enviado!
            </h1>
            <p style={{ color: "#6B7280", marginBottom: "5px", fontSize: "14px" }}>
              Hemos enviado las instrucciones para restablecer tu
              contraseña a:
            </p>
            <p style={{ color: "#1E3A8A", fontWeight: "bold", marginBottom: "25px" }}>
              {correo}
            </p>
            <p style={{ color: "#9CA3AF", fontSize: "12px", marginBottom: "25px" }}>
              Si no encuentras el correo, revisa tu carpeta de spam.
            </p>
          </>
        )}

        <button onClick={onBack} style={linkStyle}>
          ← Volver al inicio de sesión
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

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(135deg, #1E3A8A, #2563EB, #60A5FA)",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};

const linkStyle = {
  marginTop: "20px",
  background: "none",
  border: "none",
  color: "#2563EB",
  cursor: "pointer",
  fontWeight: "bold",
};