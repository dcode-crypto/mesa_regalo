import { useState, useRef, useEffect } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const PRODUCTOS = [
  { emoji: "💎", name: "Aretes de perla Liverpool", cat: "Joyería · Liverpool", price: 1850, stock: "En stock", comprado: true, comprador: "Ana Lechuga" },
  { emoji: "☕", name: "Cafetera Nespresso", cat: "Hogar · El Palacio", price: 3200, stock: "En stock", comprado: true, comprador: "Jorge López" },
  { emoji: "💡", name: "Lámpara decorativa", cat: "Hogar · Walmart", price: 890, stock: "Pocas piezas", comprado: false },
  { emoji: "👔", name: "Camisa formal Hugo Boss", cat: "Ropa · Liverpool", price: 2100, stock: "En stock", comprado: false },
  { emoji: "📺", name: 'Smart TV 43" Samsung', cat: "Electrónica · Sam's", price: 9499, stock: "En stock", comprado: false },
  { emoji: "🛏️", name: "Juego de sábanas 400 hilos", cat: "Hogar · Liverpool", price: 1450, stock: "Agotado", comprado: true, comprador: "Sofía García" },
];

const INVITADOS = [
  { ini: "MR", cls: "av1", nombre: "María Rodríguez", acomp: 2, menu: "Regular", status: "Confirmado", fecha: "Hace 2h" },
  { ini: "JL", cls: "av2", nombre: "Jorge López", acomp: 4, menu: "Vegano", status: "Pendiente", fecha: "Hace 1d" },
  { ini: "SG", cls: "av3", nombre: "Sofía García", acomp: 1, menu: "Infantil", status: "Confirmado", fecha: "Hace 3d" },
  { ini: "CF", cls: "av1", nombre: "Carlos Fuentes", acomp: 2, menu: "Regular", status: "No asiste", fecha: "Hace 5d" },
  { ini: "LM", cls: "av2", nombre: "Lupita Martínez", acomp: 3, menu: "Sin gluten", status: "Confirmado", fecha: "Hace 1sem" },
  { ini: "RP", cls: "av3", nombre: "Raúl Ponce", acomp: 2, menu: "Regular", status: "Pendiente", fecha: "Hace 2sem" },
];

const COMPRAS = [
  { ini: "MR", cls: "av1", comprador: "Ana Lechuga", producto: "Aretes de perla", monto: 1850, fecha: "09 Jun", status: "Entregado" },
  { ini: "JL", cls: "av2", comprador: "Jorge López", producto: "Cafetera Nespresso", monto: 3200, fecha: "08 Jun", status: "En camino" },
  { ini: "SG", cls: "av3", comprador: "Sofía García", producto: "Juego de sábanas", monto: 1450, fecha: "07 Jun", status: "Procesando" },
  { ini: "RP", cls: "av1", comprador: "Raúl Pérez", producto: "Lámpara decorativa", monto: 890, fecha: "05 Jun", status: "Entregado" },
];

const SUGERENCIAS = [
  { emoji: "🍳", name: "Batería de cocina Le Creuset", price: 4800, cat: "Hogar" },
  { emoji: "🎧", name: "AirPods Pro 3a gen.", price: 6999, cat: "Electrónica" },
  { emoji: "💐", name: "Servicio de florería para el evento", price: 3500, cat: "Decoración" },
  { emoji: "📷", name: "Cámara instantánea Fujifilm", price: 2200, cat: "Electrónica" },
];

const fmt = (n) => "$" + Number(n).toLocaleString("es-MX");

// ─── Persistencia de usuario ───────────────────────────────────────────────
// Actualiza tanto "usuarioActivo" como la entrada correspondiente dentro de
// la lista "usuarios", para que los cambios persistan entre sesiones.
function actualizarUsuario(usuarioActivo, cambios) {
  const actualizado = { ...usuarioActivo, ...cambios };
  localStorage.setItem("usuarioActivo", JSON.stringify(actualizado));

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const idx = usuarios.findIndex((u) => u.usuario === usuarioActivo.usuario);
  if (idx !== -1) {
    usuarios[idx] = { ...usuarios[idx], ...cambios };
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  return actualizado;
}

// ─── Badge ────────────────────────────────────────────────────────────────────
const BADGE_CLASSES = {
  Confirmado: "badge-blue", Pendiente: "badge-amber", "No asiste": "badge-red",
  Entregado: "badge-green", "En camino": "badge-amber", Procesando: "badge-blue", Cancelado: "badge-red",
  "En stock": "badge-green", "Pocas piezas": "badge-amber", Agotado: "badge-red",
};

function Badge({ status }) {
  const cls = BADGE_CLASSES[status] || "badge-gray";
  return <span className={`badge ${cls}`}>{status}</span>;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AV_COLORS = {
  av1: { bg: "#E3F2FC", color: "#4DA3D4" },
  av2: { bg: "#E1EBF5", color: "#1A4A7A" },
  av3: { bg: "#E8DFC8", color: "#6B5A2E" },
};

function Avatar({ ini, cls }) {
  const style = AV_COLORS[cls] || AV_COLORS.av1;
  return (
    <div style={{
      width: 24, height: 24, borderRadius: "50%", display: "flex",
      alignItems: "center", justifyContent: "center",
      fontSize: 9, fontWeight: 500, flexShrink: 0,
      background: style.bg, color: style.color,
    }}>{ini}</div>
  );
}

// ─── BarRow ───────────────────────────────────────────────────────────────────
function BarRow({ label, pct }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
      <span style={{ fontSize: 10, color: "#6B8FAD", width: 80 }}>{label}</span>
      <div style={{ flex: 1, height: 5, background: "#E8DFC8", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: "#1A4A7A" }} />
      </div>
      <span style={{ fontSize: 10, color: "#0D2F52", fontWeight: 500, minWidth: 28, textAlign: "right" }}>{pct}%</span>
    </div>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
function StatCard({ label, val, sub, accent }) {
  return (
    <div style={{
      background: accent ? "#0D2F52" : "#fff",
      border: `1px solid ${accent ? "#0D2F52" : "#D6C9A8"}`,
      borderRadius: 10, padding: "12px 14px",
    }}>
      <div style={{ fontSize: 10, color: accent ? "rgba(255,255,255,0.5)" : "#6B8FAD", marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 500, color: accent ? "#fff" : "#0D2F52" }}>{val}</div>
      <div style={{ fontSize: 9, color: accent ? "#7BBFEA" : "#4DA3D4", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

// ─── CardHeader ──────────────────────────────────────────────────────────────
function CardHeader({ title, badge, badgeColor = "badge-blue" }) {
  return (
    <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8", display: "flex", alignItems: "center", gap: 7 }}>
      <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>{title}</span>
      {badge && <span className={`badge ${badgeColor} ml-auto`}>{badge}</span>}
    </div>
  );
}

// ─── Toggle ──────────────────────────────────────────────────────────────────
function Toggle({ on, onChange }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: 34, height: 19, borderRadius: 10, display: "flex",
        alignItems: "center", padding: 2, cursor: "pointer", flexShrink: 0,
        background: on ? "#1A4A7A" : "#D6C9A8",
        justifyContent: on ? "flex-end" : "flex-start",
      }}
    >
      <div style={{ width: 15, height: 15, background: "#fff", borderRadius: "50%" }} />
    </div>
  );
}

// ─── Pages ────────────────────────────────────────────────────────────────────

function PageEvento({
  usuarioActivo,
  editing,
  setEditing,
  onSave,
}) {
  const [nombreEvento, setNombreEvento] = useState(
    usuarioActivo.tipoEvento
      ? `${usuarioActivo.tipoEvento} de ${usuarioActivo.nombre}`
      : usuarioActivo.nombre
  );
  const [fecha, setFecha] = useState(usuarioActivo.fechaEvento || "2026-09-14");
  const [hora, setHora] = useState(usuarioActivo.horaEvento || "19:00");
  const [lugar, setLugar] = useState(usuarioActivo.lugarEvento || "Salón Versalles, CDMX");
  const [capacidad, setCapacidad] = useState(usuarioActivo.capacidadEvento || 200);
  const [tipoEvento, setTipoEvento] = useState(usuarioActivo.tipoEvento || "XV Años");
  const [descripcion, setDescripcion] = useState(
    usuarioActivo.descripcionEvento ||
    "¡Estás invitado a celebrar conmigo este momento tan especial! Te espero para compartir juntos esta noche inolvidable."
  );

  const [copiado, setCopiado] = useState(false);
  const link = `accelebraciones.mx/invitacion/${usuarioActivo.codigoInvitacion || "—"}`;

  const copiarLink = () => {
    navigator.clipboard?.writeText(`https://${link}`).catch(() => {});
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  };

  const guardar = () => {
    onSave({
      tipoEvento,
      fechaEvento: fecha,
      horaEvento: hora,
      lugarEvento: lugar,
      capacidadEvento: capacidad,
      descripcionEvento: descripcion,
    });
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="card">
        <CardHeader title="✏️ Editar datos del evento" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16 }}>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Nombre del evento</label>
            <input
              value={nombreEvento}
              onChange={(e) => setNombreEvento(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Fecha</label>
            <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Hora</label>
            <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} className="form-input" />
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Lugar</label>
            <input value={lugar} onChange={(e) => setLugar(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Capacidad estimada</label>
            <input type="number" value={capacidad} onChange={(e) => setCapacidad(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Tipo de evento</label>
            <select value={tipoEvento} onChange={(e) => setTipoEvento(e.target.value)} className="form-input">
              <option>XV Años</option><option>Boda</option><option>Cumpleaños</option>
              <option>Baby Shower</option><option>Bautizo</option>
            </select>
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Descripción / mensaje de bienvenida</label>
            <textarea
              className="form-input"
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>
          <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-outline" onClick={() => setEditing(false)}>Cancelar</button>
            <button className="btn" onClick={guardar}>✓ Guardar cambios</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0D2F52 0%,#1A4A7A 60%,#4DA3D4 100%)",
        borderRadius: 12, padding: "22px 20px", marginBottom: 14, color: "#fff",
      }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
          {usuarioActivo.tipoEvento} de {usuarioActivo.nombre}
        </h2>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>
          📅 {usuarioActivo.fechaEvento || "14 de septiembre de 2026"} &nbsp;·&nbsp; 📍 {usuarioActivo.lugarEvento || "Salón Versalles, CDMX"} &nbsp;·&nbsp; {usuarioActivo.horaEvento || "7:00 PM"}
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[["148","Invitados"],["93","Confirmados"],["26","Regalos"],["$142k","Recaudado"]].map(([v,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#7BBFEA" }}>{v}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", marginTop: 1 }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{
          background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8, marginTop: 12,
        }}>
          <span style={{
            fontSize: 10, color: "#7BBFEA", flex: 1,
            overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis",
          }}>
            🔗 {link}
          </span>
          <button onClick={copiarLink} style={{
            background: "rgba(255,255,255,0.15)", border: "none", color: "#fff",
            fontSize: 10, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", flexShrink: 0,
          }}>{copiado ? "✓ Copiado" : "Copiar"}</button>
        </div>
        {usuarioActivo.codigoInvitacion && (
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>
            Código de invitación: <strong style={{ color: "#7BBFEA", letterSpacing: "1px" }}>{usuarioActivo.codigoInvitacion}</strong>
          </div>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <StatCard accent label="Días para el evento" val="90" sub="14 sep 2026" />
        <StatCard label="Invitados conf." val="93" sub="63% del total" />
        <StatCard label="Regalos recibidos" val="3" sub="de 26 en mesa" />
        <StatCard label="Total recaudado" val="$6,540" sub="Este mes" />
      </div>

      {/* Two cols */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card">
          <CardHeader title="Actividad reciente" />
          <div style={{ padding: "10px 14px" }}>
            {[
              ["🛒", <>Ana Lechuga compró <b>Aretes de perla</b></>, "Hace 2h"],
              ["✅", "María Rodríguez confirmó asistencia", "Hace 3h"],
              ["🛒", <>Jorge López compró <b>Cafetera Nespresso</b></>, "Ayer"],
              ["👤", "Nuevo invitado: Raúl Ponce", "Hace 2d"],
            ].map(([icon, text, time], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 3 ? "1px solid #E8DFC8" : "none" }}>
                <span style={{ fontSize: 15, flexShrink: 0 }}>{icon}</span>
                <span style={{ fontSize: 11, color: "#0D2F52", flex: 1 }}>{text}</span>
                <span style={{ fontSize: 10, color: "#6B8FAD" }}>{time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <CardHeader title="Próximos pasos" />
          <div style={{ padding: "10px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              "Envía recordatorios a 38 invitados pendientes",
              "Confirma el menú con el salón",
              "Agrega más productos a tu mesa de regalos",
              "Comparte el enlace en redes sociales",
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%", background: "#E3F2FC",
                  color: "#1A4A7A", fontSize: 10, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>{i + 1}</div>
                <span style={{ fontSize: 11, color: "#0D2F52" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function PageRegalos() {
  const tot = PRODUCTOS.length;
  const comp = PRODUCTOS.filter(p => p.comprado).length;
  const pct = Math.round(comp / tot * 100);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <StatCard accent label="Productos en mesa" val={tot} sub="226 disponibles" />
        <StatCard label="Comprados" val={comp} sub={`${pct}% completado`} />
        <StatCard label="Disponibles" val={tot - comp} sub="Sin comprar" />
        <StatCard label="Total estimado" val={fmt(PRODUCTOS.reduce((a, p) => a + p.price, 0))} sub="En lista" />
      </div>
      <div className="card">
        <CardHeader title="Mis productos" badge={`${comp}/${tot} comprados`} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, padding: 12 }}>
          {PRODUCTOS.map((p, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #D6C9A8", borderRadius: 10, overflow: "hidden" }}>
              <div style={{ width: "100%", height: 70, background: "#E8DFC8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{p.emoji}</div>
              <div style={{ padding: "9px 11px" }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: "#0D2F52", marginBottom: 2 }}>{p.name}</div>
                <div style={{ fontSize: 9, color: "#6B8FAD", marginBottom: 5 }}>{p.cat}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#1A4A7A" }}>{fmt(p.price)}</span>
                  <Badge status={p.comprado ? "Entregado" : p.stock} />
                </div>
                {p.comprado && <div style={{ fontSize: 9, color: "#1A5C35", marginTop: 4 }}>✓ Comprado por {p.comprador}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function PageProductos() {
  return (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <CardHeader title="➕ Agregar nuevo producto" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16 }}>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Nombre del producto</label>
            <input className="form-input" placeholder="Ej. Cafetera Nespresso Vertuo" />
          </div>
          <div>
            <label className="form-label">Precio estimado (MXN)</label>
            <input type="number" className="form-input" placeholder="0.00" />
          </div>
          <div>
            <label className="form-label">Categoría</label>
            <select className="form-input">
              <option>Joyería y accesorios</option><option>Hogar y decoración</option>
              <option>Ropa y moda</option><option>Electrónica</option><option>Otro</option>
            </select>
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Tienda / enlace</label>
            <input className="form-input" placeholder="liverpool.com.mx/..." />
          </div>
          <div>
            <label className="form-label">Prioridad</label>
            <select className="form-input"><option>Alta</option><option>Media</option><option>Baja</option></select>
          </div>
          <div>
            <label className="form-label">Cantidad deseada</label>
            <input type="number" className="form-input" defaultValue="1" />
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Notas opcionales</label>
            <textarea className="form-input" rows={3} placeholder="Color preferido, talla, modelo específico..." />
          </div>
          <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-outline">Cancelar</button>
            <button className="btn">✓ Agregar a mesa de regalos</button>
          </div>
        </div>
      </div>
      <div className="card">
        <CardHeader title="Sugerencias populares" />
        <div style={{ padding: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {SUGERENCIAS.map((p, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 9,
              background: "#F5EFE0", border: "1px solid #D6C9A8",
              borderRadius: 8, padding: "9px 11px", cursor: "pointer",
            }}>
              <span style={{ fontSize: 20 }}>{p.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: "#0D2F52" }}>{p.name}</div>
                <div style={{ fontSize: 9, color: "#6B8FAD" }}>{p.cat} · {fmt(p.price)}</div>
              </div>
              <button className="btn btn-sm">+</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function PageCompras() {
  const total = COMPRAS.reduce((a, c) => a + c.monto, 0);
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <StatCard accent label="Total recaudado" val={fmt(total)} sub="En regalos" />
        <StatCard label="Compradores" val={COMPRAS.length} sub="Personas" />
        <StatCard label="Entregados" val={COMPRAS.filter(c => c.status === "Entregado").length} sub={`De ${COMPRAS.length} pedidos`} />
        <StatCard label="Pendientes" val={COMPRAS.filter(c => c.status !== "Entregado").length} sub="Por llegar" />
      </div>
      <div className="card">
        <CardHeader title="Regalos comprados" badge={`${COMPRAS.length} pedidos`} />
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>{["Comprador","Regalo","Monto","Fecha","Estado","Acción"].map(h => (
              <th key={h} style={{ fontSize: 9, fontWeight: 500, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".06em", textAlign: "left", padding: "8px 12px", borderBottom: "1px solid #D6C9A8", background: "#F5EFE0" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {COMPRAS.map((c, i) => (
              <tr key={i}>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", borderBottom: "1px solid #E8DFC8" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Avatar ini={c.ini} cls={c.cls} />{c.comprador}</div>
                </td>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", borderBottom: "1px solid #E8DFC8" }}>{c.producto}</td>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", fontWeight: 500, borderBottom: "1px solid #E8DFC8" }}>{fmt(c.monto)}</td>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#6B8FAD", borderBottom: "1px solid #E8DFC8" }}>{c.fecha}</td>
                <td style={{ padding: "9px 12px", borderBottom: "1px solid #E8DFC8" }}><Badge status={c.status} /></td>
                <td style={{ padding: "9px 12px", borderBottom: "1px solid #E8DFC8" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12 }}>💌</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <CardHeader title="Métodos de pago" />
          <div style={{ padding: "12px 14px" }}>
            <BarRow label="Tarjeta" pct={58} /><BarRow label="SPEI" pct={28} /><BarRow label="OXXO Pay" pct={14} />
          </div>
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <CardHeader title="Tiendas más usadas" />
          <div style={{ padding: "12px 14px" }}>
            <BarRow label="Liverpool" pct={44} /><BarRow label="El Palacio" pct={30} /><BarRow label="Walmart" pct={26} />
          </div>
        </div>
      </div>
    </>
  );
}

function PageConfirmaciones() {
  const [activeTab, setActiveTab] = useState("Todos");
  const conf = INVITADOS.filter(i => i.status === "Confirmado").length;
  const pend = INVITADOS.filter(i => i.status === "Pendiente").length;
  const novas = INVITADOS.filter(i => i.status === "No asiste").length;
  const filtered = activeTab === "Todos" ? INVITADOS : INVITADOS.filter(i => i.status === activeTab);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <StatCard accent label="Total invitados" val="148" sub="15 mesas" />
        <StatCard label="Confirmados" val={conf} sub={`${Math.round(conf / INVITADOS.length * 100)}%`} />
        <StatCard label="Pendientes" val={pend} sub={`${Math.round(pend / INVITADOS.length * 100)}%`} />
        <StatCard label="No asisten" val={novas} sub={`${Math.round(novas / INVITADOS.length * 100)}%`} />
      </div>
      <div className="card">
        <CardHeader title="Lista de invitados" badge="148 total" />
        <div style={{ display: "flex", gap: 4, padding: "0 14px", borderBottom: "1px solid #D6C9A8" }}>
          {["Todos","Confirmado","Pendiente","No asiste"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: "9px 12px", fontSize: 11, cursor: "pointer",
              background: "none", border: "none", borderBottom: `2px solid ${activeTab === t ? "#1A4A7A" : "transparent"}`,
              color: activeTab === t ? "#1A4A7A" : "#6B8FAD",
              fontWeight: activeTab === t ? 500 : 400, fontFamily: "inherit",
            }}>{t}</button>
          ))}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>{["Nombre","Acompañantes","Menú","Estado","Respuesta",""].map(h => (
              <th key={h} style={{ fontSize: 9, fontWeight: 500, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".06em", textAlign: "left", padding: "8px 12px", borderBottom: "1px solid #D6C9A8", background: "#F5EFE0" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.map((inv, i) => (
              <tr key={i}>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", borderBottom: "1px solid #E8DFC8" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Avatar ini={inv.ini} cls={inv.cls} />{inv.nombre}</div>
                </td>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", borderBottom: "1px solid #E8DFC8" }}>{inv.acomp}</td>
                <td style={{ padding: "9px 12px", fontSize: 11, color: "#0D2F52", borderBottom: "1px solid #E8DFC8" }}>{inv.menu}</td>
                <td style={{ padding: "9px 12px", borderBottom: "1px solid #E8DFC8" }}><Badge status={inv.status} /></td>
                <td style={{ padding: "9px 12px", fontSize: 10, color: "#6B8FAD", borderBottom: "1px solid #E8DFC8" }}>{inv.fecha}</td>
                <td style={{ padding: "9px 12px", borderBottom: "1px solid #E8DFC8" }}>
                  <div style={{ display: "flex", gap: 3 }}>
                    <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12 }}>✏️</button>
                    <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12 }}>💌</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <CardHeader title="Respuestas RSVP" />
          <div style={{ padding: "12px 14px" }}>
            <BarRow label="Confirmados" pct={63} /><BarRow label="Pendientes" pct={26} /><BarRow label="No asisten" pct={11} />
          </div>
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <CardHeader title="Menús solicitados" />
          <div style={{ padding: "12px 14px" }}>
            <BarRow label="Regular" pct={60} /><BarRow label="Vegano" pct={20} /><BarRow label="Infantil" pct={12} /><BarRow label="Sin gluten" pct={8} />
          </div>
        </div>
      </div>
    </>
  );
}

function PagePerfil({
  usuarioActivo,
  editing,
  setEditing,
  onSave,
  fotoPerfil,
  onChangeFoto,
}) {
  const [notifs, setNotifs] = useState([
    { label: "Nuevas compras de regalos", on: true },
    { label: "Confirmaciones de invitados", on: true },
    { label: "Resumen diario por email", on: false },
  ]);

  const [nombre, setNombre] = useState(usuarioActivo.nombre || "");
  const [correo, setCorreo] = useState(usuarioActivo.correo || "");
  const [telefono, setTelefono] = useState(usuarioActivo.telefono || "");
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [errorPassword, setErrorPassword] = useState("");

  const fileInputRef = useRef(null);

  const toggleNotif = (i) => setNotifs(prev => prev.map((n, idx) => idx === i ? { ...n, on: !n.on } : n));

  const abrirSelectorFoto = () => fileInputRef.current?.click();

  const manejarFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChangeFoto(reader.result); // base64
    reader.readAsDataURL(file);
  };

  const guardar = () => {
    setErrorPassword("");
    if (nuevaPassword && nuevaPassword !== confirmarPassword) {
      setErrorPassword("Las contraseñas no coinciden.");
      return;
    }
    const cambios = { nombre, correo, telefono };
    if (nuevaPassword) cambios.password = nuevaPassword;
    onSave(cambios);
    setNuevaPassword("");
    setConfirmarPassword("");
    setEditing(false);
  };

  const inicial = (usuarioActivo.nombre || "?").trim()[0]?.toUpperCase() || "?";

  if (editing) {
    return (
      <div className="card">
        <CardHeader title="✏️ Editar perfil" />
        <div style={{ padding: "16px 16px 0 16px", display: "flex", alignItems: "center", gap: 14 }}>
          <div
            onClick={abrirSelectorFoto}
            style={{
              width: 64, height: 64, borderRadius: "50%", flexShrink: 0, cursor: "pointer",
              background: fotoPerfil ? `url(${fotoPerfil}) center/cover` : "#4DA3D4",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, fontWeight: 700, color: "#fff", border: "2px solid #D6C9A8",
              position: "relative", overflow: "hidden",
            }}
            title="Cambiar foto de perfil"
          >
            {!fotoPerfil && inicial}
          </div>
          <div>
            <button type="button" className="btn btn-outline btn-sm" onClick={abrirSelectorFoto}>
              📷 Cambiar foto
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={manejarFoto}
              style={{ display: "none" }}
            />
            <div style={{ fontSize: 9, color: "#6B8FAD", marginTop: 6 }}>JPG o PNG, se guarda en este dispositivo.</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16 }}>
          <div style={{ gridColumn: "1/-1" }}>
            <label className="form-label">Nombre completo</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Correo electrónico</label>
            <input value={correo} onChange={(e) => setCorreo(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Teléfono</label>
            <input value={telefono} onChange={(e) => setTelefono(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="form-label">Nueva contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={nuevaPassword}
              onChange={(e) => setNuevaPassword(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Confirmar contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              className="form-input"
            />
          </div>
          {errorPassword && (
            <div style={{ gridColumn: "1/-1", color: "#8B1A1A", fontSize: 11 }}>{errorPassword}</div>
          )}
          <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-outline" onClick={() => setEditing(false)}>Cancelar</button>
            <button className="btn" onClick={guardar}>✓ Guardar cambios</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={{
        background: "linear-gradient(135deg,#0D2F52 0%,#1A4A7A 60%,#4DA3D4 100%)",
        borderRadius: 12, padding: 20, marginBottom: 14, color: "#fff",
        display: "flex", alignItems: "center", gap: 20,
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", border: "3px solid #7BBFEA",
          background: fotoPerfil ? `url(${fotoPerfil}) center/cover` : "#4DA3D4",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, fontWeight: 700, color: "#fff", flexShrink: 0,
        }}>{!fotoPerfil && inicial}</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 3 }}>
            {usuarioActivo.nombre}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
            <span className="badge badge-blue">Anfitrión</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{usuarioActivo.correo}</span>
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
            Evento activo: {usuarioActivo.tipoEvento || "—"}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <CardHeader title="👤 Datos personales" />
          <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Nombre completo", val: usuarioActivo.nombre },
              { label: "Correo electrónico", val: usuarioActivo.correo },
              { label: "Teléfono", val: usuarioActivo.telefono || "Sin registrar" },
              { label: "Rol en el evento", val: usuarioActivo.rol },
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize: 9, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>{f.label}</div>
                <div style={{ background: "#F5EFE0", border: "1px solid #D6C9A8", borderRadius: 7, padding: "7px 10px", fontSize: 11, color: "#0D2F52" }}>{f.val}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card" style={{ marginBottom: 0 }}>
            <CardHeader title="🔔 Notificaciones" />
            <div style={{ padding: "10px 14px" }}>
              {notifs.map((n, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < notifs.length - 1 ? "1px solid #E8DFC8" : "none" }}>
                  <span style={{ fontSize: 11, color: "#0D2F52", flex: 1 }}>{n.label}</span>
                  <Toggle on={n.on} onChange={() => toggleNotif(i)} />
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginBottom: 0 }}>
            <CardHeader title="🔐 Seguridad" />
            <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Contraseña</div>
              <input type="password" value="••••••••" disabled className="form-input" style={{ background: "#F5EFE0" }} />
              <button className="btn btn-outline" style={{ justifyContent: "center", fontSize: 11 }} onClick={() => setEditing(true)}>
                Cambiar contraseña
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "evento", icon: "🎉", label: "Mi evento", section: "Mi evento" },
  { id: "regalos", icon: "🎁", label: "Mesa de regalos" },
  { id: "productos", icon: "📦", label: "Agregar productos" },
  { id: "compras", icon: "🛒", label: "Quién compró", section: "Invitados" },
  { id: "confirmaciones", icon: "✅", label: "Confirmaciones" },
  { id: "perfil", icon: "👤", label: "Mi perfil", section: "Cuenta" },
];

const TITLES = { evento: "Mi evento", regalos: "Mesa de regalos", productos: "Agregar productos", compras: "Quién compró regalos", confirmaciones: "Confirmaciones de invitados", perfil: "Mi perfil" };
const PRIMARIES = { evento: "✏️ Editar evento", regalos: "+ Agregar producto", productos: "+ Nuevo producto", compras: "Exportar lista", confirmaciones: "+ Agregar invitado", perfil: "✏️ Editar perfil" };
const SECONDS = { evento: "Compartir enlace", regalos: "Ver mi mesa pública", productos: "Ver catálogo", compras: "Enviar gracias", confirmaciones: "Enviar recordatorio", perfil: "Cerrar sesión" };

export default function App() {
  const [usuarioActivo, setUsuarioActivo] = useState(
    () => JSON.parse(localStorage.getItem("usuarioActivo")) || {}
  );
  const [page, setPage] = useState("evento");
  const [editingEvento, setEditingEvento] = useState(false);
  const [editingPerfil, setEditingPerfil] = useState(false);
  const [sidebarAbierto, setSidebarAbierto] = useState(true);

  // Foto de perfil persistida en localStorage, separada por usuario.
  const fotoKey = `fotoPerfil:${usuarioActivo.usuario || "anon"}`;
  const [fotoPerfil, setFotoPerfil] = useState(
    () => localStorage.getItem(fotoKey) || null
  );

  useEffect(() => {
    setFotoPerfil(localStorage.getItem(fotoKey) || null);
  }, [fotoKey]);

  const cambiarFoto = (base64) => {
    setFotoPerfil(base64);
    localStorage.setItem(fotoKey, base64);
  };

  const guardarCambiosUsuario = (cambios) => {
    const actualizado = actualizarUsuario(usuarioActivo, cambios);
    setUsuarioActivo(actualizado);
  };

  const handlePrimary = () => {
    if (page === "evento") setEditingEvento(e => !e);
    if (page === "perfil") setEditingPerfil(e => !e);
  };

  const inicialesUsuario = (usuarioActivo.nombre || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join("") || "?";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Outfit',system-ui,sans-serif}
        .wrap{display:flex;min-height:600px;background:#F5EFE0;font-family:'Outfit',system-ui,sans-serif;color:#0D2F52}
        .card{background:#fff;border:1px solid #D6C9A8;border-radius:10px;overflow:hidden;margin-bottom:12px}
        .badge{display:inline-block;font-size:9px;padding:2px 8px;border-radius:20px;font-weight:500}
        .badge-blue{background:#E3F2FC;color:#1A4A7A}
        .badge-green{background:#E5F4EB;color:#1A5C35}
        .badge-amber{background:#FFF4E0;color:#8B5E00}
        .badge-red{background:#FDE8E8;color:#8B1A1A}
        .badge-gray{background:#F3F4F6;color:#6B7280}
        .ml-auto{margin-left:auto}
        .btn{background:#0D2F52;color:#fff;border:none;padding:6px 13px;border-radius:8px;font-size:11px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:5px;font-family:inherit}
        .btn-sm{padding:4px 10px;font-size:10px;border-radius:7px}
        .btn-outline{background:#F5EFE0;color:#6B8FAD;border:1px solid #D6C9A8}
        .form-label{display:block;font-size:10px;font-weight:600;color:#6B8FAD;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
        .form-input{background:#F5EFE0;border:1.5px solid #D6C9A8;border-radius:7px;padding:7px 10px;font-size:11px;color:#0D2F52;font-family:inherit;outline:none;width:100%}
        textarea.form-input{resize:vertical;min-height:60px}
      `}</style>

      <div className="wrap">
        {/* Sidebar */}
        <aside style={{
          width: sidebarAbierto ? 200 : 56,
          background: "#0D2F52", display: "flex", flexDirection: "column",
          flexShrink: 0, transition: "width .18s ease", overflow: "hidden",
        }}>
          <div style={{
            padding: sidebarAbierto ? "16px 14px 12px" : "14px 8px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex", alignItems: "center", gap: 8,
            justifyContent: sidebarAbierto ? "space-between" : "center",
          }}>
            {sidebarAbierto && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>AC Celebraciones</div>
                <div style={{ fontSize: 9, color: "#7BBFEA", marginTop: 2 }}>Portal del anfitrión</div>
              </div>
            )}
            <button
              onClick={() => setSidebarAbierto(o => !o)}
              title={sidebarAbierto ? "Colapsar menú" : "Expandir menú"}
              style={{
                background: "rgba(255,255,255,0.08)", border: "none", color: "#7BBFEA",
                width: 26, height: 26, borderRadius: 6, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, flexShrink: 0,
              }}
            >
              {sidebarAbierto ? "◂" : "▸"}
            </button>
          </div>
          <nav style={{ flex: 1, paddingTop: 4 }}>
            {NAV_ITEMS.map(item => (
              <div key={item.id}>
                {item.section && sidebarAbierto && (
                  <div style={{ padding: "10px 0 3px 14px", fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.28)", letterSpacing: ".08em", textTransform: "uppercase" }}>
                    {item.section}
                  </div>
                )}
                <button
                  onClick={() => { setPage(item.id); setEditingEvento(false); setEditingPerfil(false); }}
                  title={!sidebarAbierto ? item.label : undefined}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: sidebarAbierto ? "8px 14px" : "10px 0",
                    width: "100%", justifyContent: sidebarAbierto ? "flex-start" : "center",
                    background: page === item.id ? "rgba(123,191,234,0.18)" : "none",
                    border: "none", borderLeft: sidebarAbierto ? `3px solid ${page === item.id ? "#7BBFEA" : "transparent"}` : "none",
                    color: page === item.id ? "#7BBFEA" : "rgba(255,255,255,0.6)",
                    fontSize: 11, cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                  }}
                >
                  <span style={{ fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
                  {sidebarAbierto && item.label}
                </button>
              </div>
            ))}
          </nav>
          <div
            onClick={() => setPage("perfil")}
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              padding: sidebarAbierto ? "11px 14px" : "11px 0",
              display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
              justifyContent: sidebarAbierto ? "flex-start" : "center",
            }}
          >
            <div style={{
              width: 26, height: 26, borderRadius: "50%",
              background: fotoPerfil ? `url(${fotoPerfil}) center/cover` : "#4DA3D4",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 600, color: "#fff", flexShrink: 0,
            }}>{!fotoPerfil && inicialesUsuario}</div>
            {sidebarAbierto && (
              <div>
                <div style={{ fontSize: 11, color: "#fff", fontWeight: 500 }}>{usuarioActivo.nombre}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.38)" }}>{usuarioActivo.rol}</div>
              </div>
            )}
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Topbar */}
          <div style={{ background: "#fff", borderBottom: "1px solid #D6C9A8", padding: "0 18px", height: 48, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#0D2F52" }}>{TITLES[page]}</div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
              <button className="btn btn-outline">{SECONDS[page]}</button>
              <button className="btn" onClick={handlePrimary}>{PRIMARIES[page]}</button>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, padding: "16px 18px", overflowY: "auto" }}>
            {page === "evento" && (
              <PageEvento
                usuarioActivo={usuarioActivo}
                editing={editingEvento}
                setEditing={setEditingEvento}
                onSave={guardarCambiosUsuario}
              />
            )}

            {page === "regalos" && <PageRegalos />}
            {page === "productos" && <PageProductos />}
            {page === "compras" && <PageCompras />}
            {page === "confirmaciones" && <PageConfirmaciones />}
            {page === "perfil" && (
              <PagePerfil
                usuarioActivo={usuarioActivo}
                editing={editingPerfil}
                setEditing={setEditingPerfil}
                onSave={guardarCambiosUsuario}
                fotoPerfil={fotoPerfil}
                onChangeFoto={cambiarFoto}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
}