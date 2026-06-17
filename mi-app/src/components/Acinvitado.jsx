import { useState, useMemo } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const ALL_PRODUCTS = [
  { id: 1,  emoji: "💎", name: "Aretes de perla Liverpool",       cat: "Joyería",     tienda: "Liverpool",    price: 1850, stock: "En stock",     comprado: false },
  { id: 2,  emoji: "☕", name: "Cafetera Nespresso Vertuo",        cat: "Hogar",       tienda: "El Palacio",   price: 3200, stock: "En stock",     comprado: false },
  { id: 3,  emoji: "💡", name: "Lámpara decorativa Zara Home",    cat: "Hogar",       tienda: "Walmart",      price: 890,  stock: "Pocas piezas", comprado: false },
  { id: 4,  emoji: "👔", name: "Camisa formal Hugo Boss",         cat: "Ropa",        tienda: "Liverpool",    price: 2100, stock: "En stock",     comprado: false },
  { id: 5,  emoji: "📺", name: 'Smart TV 43" Samsung',            cat: "Electrónica", tienda: "Sam's Club",   price: 9499, stock: "En stock",     comprado: false },
  { id: 6,  emoji: "🛏️", name: "Juego de sábanas 400 hilos",      cat: "Hogar",       tienda: "Liverpool",    price: 1450, stock: "Agotado",      comprado: true  },
  { id: 7,  emoji: "🍳", name: "Batería de cocina Le Creuset",    cat: "Hogar",       tienda: "El Palacio",   price: 4800, stock: "En stock",     comprado: false },
  { id: 8,  emoji: "🎧", name: "AirPods Pro 3a generación",       cat: "Electrónica", tienda: "Apple Store",  price: 6999, stock: "En stock",     comprado: false },
  { id: 9,  emoji: "📷", name: "Cámara Fujifilm Instax Mini",     cat: "Electrónica", tienda: "Liverpool",    price: 2200, stock: "Pocas piezas", comprado: false },
  { id: 10, emoji: "🌸", name: "Perfume Dior Miss Dior 100ml",   cat: "Belleza",     tienda: "El Palacio",   price: 3800, stock: "En stock",     comprado: false },
  { id: 11, emoji: "🍷", name: "Set de copas Riedel x6",          cat: "Hogar",       tienda: "Liverpool",    price: 1650, stock: "En stock",     comprado: false },
  { id: 12, emoji: "👜", name: "Bolsa Coach Crossbody",           cat: "Moda",        tienda: "Liverpool",    price: 5500, stock: "Pocas piezas", comprado: false },
];

const CATS = ["Todos", "Joyería", "Hogar", "Ropa", "Electrónica", "Belleza", "Moda"];
const fmt = (n) => "$" + Number(n).toLocaleString("es-MX");

// ─── Helpers ─────────────────────────────────────────────────────────────────
function StockBadge({ stock, comprado }) {
  if (comprado) return <span className="badge badge-green">Ya comprado</span>;
  const cls = { "En stock": "badge-green", "Pocas piezas": "badge-amber", "Agotado": "badge-red" }[stock] || "badge-gray";
  return <span className={`badge ${cls}`}>{stock}</span>;
}

// ─── EventBanner ─────────────────────────────────────────────────────────────
// Recibe al anfitrión real (el que invitó a este invitado), no datos fijos.
function EventBanner({ anfitrion }) {
  const nombreAnfitrion = anfitrion?.nombre || "Tu anfitrión";
  const tipoEvento = anfitrion?.tipoEvento || "Evento";

  return (
    <div style={{
      background: "linear-gradient(135deg,#0D2F52 0%,#1A4A7A 60%,#4DA3D4 100%)",
      borderRadius: 10, padding: "14px 16px", marginBottom: 12,
      display: "flex", alignItems: "center", gap: 14, color: "#fff",
    }}>
      <div style={{ fontSize: 32 }}>🎉</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{tipoEvento} de {nombreAnfitrion}</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>
          📅 Fecha por confirmar &nbsp;·&nbsp; 📍 Lugar por confirmar
        </div>
      </div>
      <div style={{ textAlign: "center", background: "rgba(255,255,255,0.12)", borderRadius: 8, padding: "8px 12px", flexShrink: 0 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#7BBFEA" }}>—</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>días</div>
      </div>
    </div>
  );
}

// ─── PageRegalos ─────────────────────────────────────────────────────────────
function PageRegalos({ cart, onAdd, onChangeQty, anfitrion }) {
  const [activeCat, setActiveCat] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => ALL_PRODUCTS.filter(p => {
    const matchCat = activeCat === "Todos" || p.cat === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.tienda.toLowerCase().includes(q);
    return matchCat && matchSearch;
  }), [activeCat, search]);

  return (
    <>
      <EventBanner anfitrion={anfitrion} />
      <div className="card">
        {/* Search bar inside card header on mobile, but here at top */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "12px 14px", borderBottom: "1px solid #D6C9A8" }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setActiveCat(c)} style={{
              padding: "5px 12px", borderRadius: 20, fontSize: 10, fontWeight: 500,
              cursor: "pointer", border: "1px solid",
              background: activeCat === c ? "#0D2F52" : "#F5EFE0",
              color: activeCat === c ? "#fff" : "#6B8FAD",
              borderColor: activeCat === c ? "#0D2F52" : "#D6C9A8",
              whiteSpace: "nowrap", fontFamily: "inherit",
            }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, padding: 12 }}>
          {filtered.length ? filtered.map(p => {
            const inCart = cart[p.id]?.qty || 0;
            const disabled = p.comprado || p.stock === "Agotado";
            return (
              <div key={p.id} style={{
                background: "#fff", border: "1px solid #D6C9A8", borderRadius: 10,
                overflow: "hidden", position: "relative",
                opacity: p.comprado ? 0.65 : 1,
                transition: "box-shadow .12s",
              }}>
                <div style={{ width: "100%", height: 72, background: "#E8DFC8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, position: "relative" }}>
                  {p.emoji}
                  {p.comprado && (
                    <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "#1A5C35" }}>
                      ✓ Ya comprado
                    </div>
                  )}
                </div>
                <div style={{ padding: "9px 11px" }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "#0D2F52", marginBottom: 2 }}>{p.name}</div>
                  <div style={{ fontSize: 9, color: "#6B8FAD", marginBottom: 6 }}>{p.cat} · {p.tienda}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1A4A7A" }}>{fmt(p.price)}</span>
                    <StockBadge stock={p.stock} comprado={p.comprado} />
                  </div>
                  {!disabled ? (
                    inCart > 0 ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5 }}>
                        <button onClick={() => onChangeQty(p.id, -1)} style={{ width: 22, height: 22, borderRadius: 6, background: "#E3F2FC", color: "#1A4A7A", border: "none", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>−</button>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#0D2F52", minWidth: 16, textAlign: "center" }}>{inCart}</span>
                        <button onClick={() => onChangeQty(p.id, 1)} style={{ width: 22, height: 22, borderRadius: 6, background: "#E3F2FC", color: "#1A4A7A", border: "none", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>+</button>
                        <span style={{ fontSize: 9, color: "#4DA3D4", marginLeft: 4 }}>en carrito</span>
                      </div>
                    ) : (
                      <button onClick={() => onAdd(p.id)} style={{ background: "#0D2F52", color: "#fff", border: "none", padding: "5px 10px", borderRadius: 7, fontSize: 10, fontWeight: 500, cursor: "pointer", width: "100%", justifyContent: "center", marginTop: 5, fontFamily: "inherit" }}>
                        + Agregar al carrito
                      </button>
                    )
                  ) : (
                    <div style={{ fontSize: 9, color: "#6B8FAD", marginTop: 5, textAlign: "center" }}>
                      {p.comprado ? "Gracias a quien lo compró 🎉" : "No disponible"}
                    </div>
                  )}
                </div>
              </div>
            );
          }) : (
            <div style={{ gridColumn: "1/-1", padding: 30, textAlign: "center", color: "#6B8FAD", fontSize: 12 }}>
              No se encontraron regalos con ese filtro
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── PageEvento ───────────────────────────────────────────────────────────────
function PageEvento({ anfitrion }) {
  const nombreAnfitrion = anfitrion?.nombre || "Tu anfitrión";
  const tipoEvento = anfitrion?.tipoEvento || "Evento";

  // Nota: el registro del anfitrión todavía no guarda fecha/lugar/dress code.
  // Cuando se agreguen esos campos al registro, basta con leerlos de `anfitrion`
  // en lugar de estos valores de ejemplo.
  const details = [
    { icon: "📅", t: "Fecha y hora",   v: "Por confirmar", s: "" },
    { icon: "📍", t: "Lugar",          v: "Por confirmar", s: "" },
    { icon: "👗", t: "Dress code",     v: "Por confirmar", s: "" },
    { icon: "🍽️", t: "Cena",           v: "Por confirmar", s: "" },
  ];
  return (
    <>
      <div style={{
        background: "linear-gradient(135deg,#0D2F52 0%,#1A4A7A 60%,#4DA3D4 100%)",
        borderRadius: 10, padding: "14px 16px", marginBottom: 12,
        display: "flex", flexDirection: "column", gap: 10, color: "#fff",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 36 }}>🎉</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{tipoEvento} de {nombreAnfitrion}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Una noche que no olvidarás</div>
          </div>
          <div style={{ textAlign: "center", background: "rgba(255,255,255,0.12)", borderRadius: 8, padding: "8px 12px", flexShrink: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#7BBFEA" }}>—</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>días</div>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {details.map(d => (
          <div key={d.t} style={{ background: "#fff", border: "1px solid #D6C9A8", borderRadius: 10, padding: "14px 16px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ fontSize: 22 }}>{d.icon}</div>
            <div>
              <div style={{ fontSize: 10, color: "#6B8FAD", textTransform: "uppercase", fontWeight: 600, letterSpacing: ".04em", marginBottom: 3 }}>{d.t}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0D2F52" }}>{d.v}</div>
              <div style={{ fontSize: 10, color: "#6B8FAD", marginTop: 2 }}>{d.s}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── PageMisPedidos ───────────────────────────────────────────────────────────
function PageMisPedidos({ onNavRegalos }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #D6C9A8", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>📦 Mis pedidos</span>
      </div>
      <div style={{ padding: 20, textAlign: "center", color: "#6B8FAD" }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
        <div style={{ fontSize: 12 }}>Aún no tienes pedidos realizados.<br />¡Explora la mesa de regalos!</div>
        <button onClick={onNavRegalos} style={{ background: "#0D2F52", color: "#fff", border: "none", padding: "7px 14px", borderRadius: 8, fontSize: 11, fontWeight: 500, cursor: "pointer", margin: "14px auto 0", display: "flex", alignItems: "center", gap: 5, fontFamily: "inherit" }}>
          Ver mesa de regalos
        </button>
      </div>
    </div>
  );
}

// ─── Checkout ────────────────────────────────────────────────────────────────
const CK_STEPS = [
  { n: 1, label: "Resumen" },
  { n: 2, label: "Tu mensaje" },
  { n: 3, label: "Pago" },
  { n: 4, label: "Confirmación" },
];

function CheckoutSteps({ step }) {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {CK_STEPS.map((s, i) => {
        const state = step > s.n ? "done" : step === s.n ? "active" : "pending";
        const numBg = { done: "#1A4A7A", active: "#4DA3D4", pending: "#E8DFC8" }[state];
        const numColor = state === "pending" ? "#6B8FAD" : "#fff";
        const labelColor = { done: "#1A4A7A", active: "#0D2F52", pending: "#6B8FAD" }[state];
        return (
          <div key={s.n} style={{ display: "flex", alignItems: "center", flex: i < CK_STEPS.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: state === "active" ? 600 : 500 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: numBg, color: numColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                {state === "done" ? "✓" : s.n}
              </div>
              <span style={{ color: labelColor }}>{s.label}</span>
            </div>
            {i < CK_STEPS.length - 1 && <div style={{ flex: 1, height: 1, background: "#D6C9A8", margin: "0 8px" }} />}
          </div>
        );
      })}
    </div>
  );
}

function OrderSummaryItem({ item }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 0", borderBottom: "1px solid #E8DFC8" }}>
      <div style={{ fontSize: 16, width: 28, height: 28, background: "#F5EFE0", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.emoji}</div>
      <div style={{ fontSize: 11, color: "#0D2F52", flex: 1 }}>{item.name}</div>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#1A4A7A" }}>{fmt(item.price * item.qty)}</div>
    </div>
  );
}

function CkStep1({ cartItems, total, onNext, onBack, anfitrion }) {
  const nombreAnfitrion = anfitrion?.nombre || "tu anfitrión";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div className="card" style={{ marginBottom: 0 }}>
        <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>🎁 Regalos seleccionados</span>
        </div>
        <div style={{ padding: "10px 14px" }}>
          {cartItems.map(it => (
            <div key={it.id} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 0", borderBottom: "1px solid #E8DFC8" }}>
              <div style={{ fontSize: 16, width: 28, height: 28, background: "#F5EFE0", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{it.emoji}</div>
              <div style={{ fontSize: 11, color: "#0D2F52", flex: 1 }}>
                {it.name}<br /><span style={{ fontSize: 9, color: "#6B8FAD" }}>Cant. {it.qty}</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1A4A7A" }}>{fmt(it.price * it.qty)}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>💳 Resumen de pago</span>
          </div>
          <div style={{ padding: "12px 14px" }}>
            {[["Subtotal", fmt(total)], ["Envío", "Gratis"]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                <span style={{ fontSize: 11, color: "#6B8FAD" }}>{l}</span>
                <span style={{ fontSize: 11, color: l === "Envío" ? "#1A5C35" : "#0D2F52" }}>{v}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid #D6C9A8", margin: "8px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#0D2F52" }}>Total</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: "#1A4A7A" }}>{fmt(total)}</span>
            </div>
          </div>
        </div>
        <div className="card" style={{ marginBottom: 0, padding: "12px 14px" }}>
          <div style={{ fontSize: 10, color: "#6B8FAD", marginBottom: 6 }}>📍 Entrega</div>
          <div style={{ fontSize: 11, color: "#0D2F52", fontWeight: 500 }}>Directamente a {nombreAnfitrion}</div>
          <div style={{ fontSize: 10, color: "#6B8FAD", marginTop: 2 }}>El regalo llegará coordinado por AC Celebraciones</div>
        </div>
        <button onClick={onNext} className="btn" style={{ width: "100%", justifyContent: "center", padding: 10 }}>Continuar → Tu mensaje</button>
        <button onClick={onBack} className="btn btn-outline" style={{ width: "100%", justifyContent: "center", padding: 10 }}>← Seguir comprando</button>
      </div>
    </div>
  );
}

function CkStep2({ onNext, onBack, usuario, anfitrion }) {
  const nombreAnfitrion = anfitrion?.nombre || "tu anfitrión";

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>💌 Escribe un mensaje para {nombreAnfitrion}</span>
        </div>
        <div style={{ padding: 14 }}>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Tu nombre (como aparecerá en la tarjeta)</label>
<input
  defaultValue={usuario?.nombre || ""}
  style={{
    background: "#F5EFE0",
    border: "1.5px solid #D6C9A8",
    borderRadius: 7,
    padding: "7px 10px",
    fontSize: 11,
    color: "#0D2F52",
    fontFamily: "inherit",
    outline: "none",
    width: "100%",
    marginTop: 4
  }}
/>
          </div>
          <div>
            <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Mensaje de dedicatoria</label>
            <textarea defaultValue={`¡Feliz ${anfitrion?.tipoEvento || "evento"} ${nombreAnfitrion}! Que este día sea tan especial como tú. Con mucho cariño 🌸`} style={{ background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 8, padding: "9px 11px", fontSize: 11, color: "#0D2F52", fontFamily: "inherit", width: "100%", resize: "none", minHeight: 55, outline: "none", marginTop: 4, display: "block" }} />
          </div>
          <div style={{ fontSize: 9, color: "#6B8FAD", marginTop: 6 }}>Este mensaje se imprimirá en la tarjeta que acompañará tu regalo.</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onBack} className="btn btn-outline" style={{ flex: 1, justifyContent: "center" }}>← Regresar</button>
        <button onClick={onNext} className="btn" style={{ flex: 2, justifyContent: "center" }}>Continuar → Pago</button>
      </div>
    </div>
  );
}

function CkStep3({ total, onNext, onBack }) {
  const [payMethod, setPayMethod] = useState("tarjeta");
  const payOptions = [
    { id: "tarjeta", icon: "💳", label: "Tarjeta" },
    { id: "spei",    icon: "🏦", label: "SPEI / Transferencia" },
    { id: "oxxo",    icon: "🏪", label: "OXXO Pay" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div>
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>💳 Método de pago</span>
          </div>
          <div style={{ padding: "12px 14px" }}>
            <div style={{ display: "flex", gap: 7, marginBottom: 12 }}>
              {payOptions.map(m => (
                <div key={m.id} onClick={() => setPayMethod(m.id)} style={{
                  flex: 1, padding: "8px 6px", border: `1.5px solid ${payMethod === m.id ? "#1A4A7A" : "#D6C9A8"}`,
                  borderRadius: 8, textAlign: "center", cursor: "pointer", fontSize: 10,
                  color: payMethod === m.id ? "#1A4A7A" : "#6B8FAD",
                  background: payMethod === m.id ? "#E3F2FC" : "#F5EFE0",
                  fontWeight: payMethod === m.id ? 600 : 400,
                }}>
                  <div>{m.icon}</div>{m.label}
                </div>
              ))}
            </div>
            {payMethod === "tarjeta" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                <div>
                  <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Número de tarjeta</label>
                  <input placeholder="0000 0000 0000 0000" maxLength={19} style={{ background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 7, padding: "7px 10px", fontSize: 11, color: "#0D2F52", fontFamily: "inherit", outline: "none", width: "100%", marginTop: 4, letterSpacing: ".12em" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Vencimiento</label>
                    <input placeholder="MM/AA" style={{ background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 7, padding: "7px 10px", fontSize: 11, color: "#0D2F52", fontFamily: "inherit", outline: "none", width: "100%", marginTop: 4 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>CVV</label>
                    <input placeholder="•••" maxLength={4} style={{ background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 7, padding: "7px 10px", fontSize: 11, color: "#0D2F52", fontFamily: "inherit", outline: "none", width: "100%", marginTop: 4 }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 10, fontWeight: 600, color: "#6B8FAD", textTransform: "uppercase", letterSpacing: ".04em" }}>Nombre en la tarjeta</label>
                  <input placeholder="Como aparece en tu tarjeta" style={{ background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 7, padding: "7px 10px", fontSize: 11, color: "#0D2F52", fontFamily: "inherit", outline: "none", width: "100%", marginTop: 4 }} />
                </div>
              </div>
            )}
            {payMethod === "spei" && (
              <div style={{ background: "#F5EFE0", border: "1px solid #D6C9A8", borderRadius: 8, padding: 12, fontSize: 11, color: "#0D2F52" }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Datos para transferencia</div>
                <div style={{ color: "#6B8FAD", marginBottom: 3 }}>CLABE</div>
                <div style={{ fontFamily: "monospace", fontSize: 13, letterSpacing: ".08em", marginBottom: 8 }}>0460 8011 5678 0000 12</div>
                <div style={{ color: "#6B8FAD", marginBottom: 3 }}>Banco</div>
                <div>BBVA México</div>
                <div style={{ fontSize: 9, color: "#6B8FAD", marginTop: 8 }}>Recibirás confirmación por correo al completar la transferencia.</div>
              </div>
            )}
            {payMethod === "oxxo" && (
              <div style={{ background: "#F5EFE0", border: "1px solid #D6C9A8", borderRadius: 8, padding: 12, textAlign: "center", fontSize: 11, color: "#0D2F52" }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>████████</div>
                <div style={{ fontWeight: 600, marginBottom: 3 }}>Referencia OXXO: 1234-5678-9012</div>
                <div style={{ fontSize: 9, color: "#6B8FAD" }}>Presenta este código en cualquier OXXO. Válido 48 hrs.</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #D6C9A8" }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52" }}>📋 Resumen final</span>
          </div>
          <div style={{ padding: "10px 14px" }}>
            <div style={{ borderTop: "1px solid #D6C9A8", paddingTop: 8 }}>
              {[["Subtotal", fmt(total)], ["Envío", "Gratis"]].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                  <span style={{ fontSize: 11, color: "#6B8FAD" }}>{l}</span>
                  <span style={{ fontSize: 11, color: l === "Envío" ? "#1A5C35" : "#0D2F52" }}>{v}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #D6C9A8", margin: "6px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#0D2F52" }}>Total</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: "#1A4A7A" }}>{fmt(total)}</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onBack} className="btn btn-outline" style={{ flex: 1, justifyContent: "center" }}>← Regresar</button>
          <button onClick={onNext} className="btn btn-sky" style={{ flex: 2, justifyContent: "center" }}>✓ Confirmar pago</button>
        </div>
      </div>
    </div>
  );
}

function CkStep4({ cartItems, total, onBackToShop, anfitrion }) {
  const orderNum = useMemo(() => "#" + Math.floor(1000 + Math.random() * 9000), []);
  const nombreAnfitrion = anfitrion?.nombre || "tu anfitrión";
  return (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>
      <div className="card" style={{ textAlign: "center", padding: "30px 24px", marginBottom: 12 }}>
        <div style={{ fontSize: 52, marginBottom: 10 }}>🎉</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#0D2F52", marginBottom: 6 }}>¡Regalo enviado con éxito!</div>
        <div style={{ fontSize: 12, color: "#6B8FAD", marginBottom: 16 }}>
          Tu regalo llegará a {nombreAnfitrion} coordinado por AC Celebraciones.<br />Recibirás confirmación en tu correo.
        </div>
        <div style={{ background: "#E3F2FC", borderRadius: 8, padding: "10px 14px", display: "inline-block", marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: "#6B8FAD", marginBottom: 2 }}>Número de pedido</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1A4A7A" }}>{orderNum}</div>
        </div>
        <div style={{ borderTop: "1px solid #E8DFC8", paddingTop: 14, textAlign: "left" }}>
          {cartItems.map(it => <OrderSummaryItem key={it.id} item={it} />)}
          <div style={{ borderTop: "1px solid #D6C9A8", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#0D2F52" }}>Total pagado</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#1A4A7A" }}>{fmt(total)}</span>
          </div>
        </div>
      </div>
      <button onClick={onBackToShop} className="btn" style={{ width: "100%", justifyContent: "center", padding: 10 }}>← Seguir explorando regalos</button>
    </div>
  );
}

function PageCheckout({ cart, cartItems, cartTotal, onBackToShop, usuario, anfitrion }) {
  const [step, setStep] = useState(1);
  return (
    <div>
      <div className="card" style={{ padding: "14px 16px", marginBottom: 14 }}>
        <CheckoutSteps step={step} />
      </div>
      {step === 1 && <CkStep1 cartItems={cartItems} total={cartTotal} onNext={() => setStep(2)} onBack={onBackToShop} anfitrion={anfitrion} />}
      {step === 2 && <CkStep2 onNext={() => setStep(3)} onBack={() => setStep(1)} usuario={usuario} anfitrion={anfitrion} />}
      {step === 3 && <CkStep3 total={cartTotal} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
      {step === 4 && <CkStep4 cartItems={cartItems} total={cartTotal} onBackToShop={onBackToShop} anfitrion={anfitrion} />}
    </div>
  );
}

// ─── CartPanel ────────────────────────────────────────────────────────────────
function CartPanel({ cartItems, cartCount, cartTotal, onChangeQty, onRemove, onCheckout }) {
  return (
    <div style={{ width: 220, background: "#fff", borderLeft: "1px solid #D6C9A8", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "12px 14px", borderBottom: "1px solid #D6C9A8", display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{ fontSize: 15 }}>🛒</span>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#0D2F52", flex: 1 }}>Mi carrito</span>
        <span className="badge badge-blue">{cartCount} artículos</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 12px" }}>
        {cartItems.length === 0 ? (
          <div style={{ padding: "30px 14px", textAlign: "center", color: "#6B8FAD", fontSize: 11 }}>
            <div style={{ fontSize: 30, marginBottom: 8 }}>🎁</div>
            Aún no has agregado regalos
          </div>
        ) : cartItems.map(item => (
          <div key={item.id} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: "1px solid #E8DFC8" }}>
            <div style={{ fontSize: 18, width: 32, height: 32, background: "#F5EFE0", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, fontWeight: 500, color: "#0D2F52", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
              <div style={{ fontSize: 10, color: "#4DA3D4", fontWeight: 500 }}>{fmt(item.price)}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                <button onClick={() => onChangeQty(item.id, -1)} style={{ width: 18, height: 18, borderRadius: 5, background: "#E3F2FC", color: "#1A4A7A", border: "none", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>−</button>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#0D2F52", minWidth: 14, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => onChangeQty(item.id, 1)} style={{ width: 18, height: 18, borderRadius: 5, background: "#E3F2FC", color: "#1A4A7A", border: "none", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>+</button>
                <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, color: "#6B8FAD", marginLeft: "auto", padding: 2 }}>✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: "12px 14px", borderTop: "1px solid #D6C9A8" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 11, color: "#6B8FAD" }}>Total</span>
          <span style={{ fontSize: 15, fontWeight: 600, color: "#0D2F52" }}>{fmt(cartTotal)}</span>
        </div>
        <button onClick={onCheckout} style={{ background: "#4DA3D4", color: "#fff", border: "none", padding: 10, borderRadius: 8, fontSize: 11, fontWeight: 500, cursor: "pointer", width: "100%", justifyContent: "center", fontFamily: "inherit" }}>
          Ir a checkout →
        </button>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App({ usuario }) {

  const [page, setPage] = useState("regalos"); // regalos | evento | mispedidos | checkout
  const [cart, setCart] = useState({});

  // Buscamos al anfitrión real que invitó a este invitado.
  // `usuario.anfitrionUsuario` guarda el "usuario" (login) del anfitrión,
  // y con eso buscamos su registro completo en la lista de usuarios guardados.
  const anfitrion = useMemo(() => {
    if (!usuario?.anfitrionUsuario) return null;
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    return usuarios.find(u => u.usuario === usuario.anfitrionUsuario) || null;
  }, [usuario]);

  // Iniciales del invitado actual para el avatar del sidebar (en vez de "SG" fijo).
  const inicialesInvitado = useMemo(() => {
    const nombre = usuario?.nombre || "";
    return nombre
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0].toUpperCase())
      .join("") || "?";
  }, [usuario]);

  const cartItems = Object.values(cart).filter(c => c.qty > 0);
  const cartCount = cartItems.reduce((a, c) => a + c.qty, 0);
  const cartTotal = cartItems.reduce((a, c) => a + c.price * c.qty, 0);

  const addToCart = (id) => {
    const p = ALL_PRODUCTS.find(p => p.id === id);
    if (!p || p.comprado || p.stock === "Agotado") return;
    setCart(prev => ({
      ...prev,
      [id]: prev[id] ? { ...prev[id], qty: prev[id].qty + 1 } : { ...p, qty: 1 },
    }));
  };

  const changeQty = (id, delta) => {
    setCart(prev => {
      const item = prev[id];
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...item, qty: newQty } };
    });
  };

  const removeItem = (id) => setCart(prev => {
    const { [id]: _, ...rest } = prev;
    return rest;
  });

  const startCheckout = () => {
    if (!cartCount) return;
    setPage("checkout");
  };

  const backToShop = () => {
    setCart({});
    setPage("regalos");
  };

  const showCart = page === "regalos";
  const showSearch = page === "regalos";

  const NAV = [
    { id: "regalos",    icon: "🎁", label: "Mesa de regalos", section: "Evento" },
    { id: "evento",     icon: "🎉", label: "El evento" },
    { id: "mispedidos", icon: "📦", label: "Mis pedidos",      section: "Mi cuenta" },
  ];

  const TITLES = { regalos: "Mesa de regalos", evento: "El evento", mispedidos: "Mis pedidos", checkout: "Checkout" };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Outfit',system-ui,sans-serif}
        .card{background:#fff;border:1px solid #D6C9A8;border-radius:10px;overflow:hidden;margin-bottom:12px}
        .badge{display:inline-block;font-size:9px;padding:2px 8px;border-radius:20px;font-weight:500}
        .badge-blue{background:#E3F2FC;color:#1A4A7A}
        .badge-green{background:#E5F4EB;color:#1A5C35}
        .badge-amber{background:#FFF4E0;color:#8B5E00}
        .badge-red{background:#FDE8E8;color:#8B1A1A}
        .badge-gray{background:#F3F4F6;color:#6B7280}
        .ml-auto{margin-left:auto}
        .btn{background:#0D2F52;color:#fff;border:none;padding:7px 14px;border-radius:8px;font-size:11px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-family:inherit;transition:opacity .12s}
        .btn:hover{opacity:.88}
        .btn-sky{background:#4DA3D4}
        .btn-outline{background:#F5EFE0;color:#6B8FAD;border:1px solid #D6C9A8}
        .btn-sm{padding:5px 10px;font-size:10px;border-radius:7px}
      `}</style>

      <div style={{ display: "flex", minHeight: 620, background: "#F5EFE0", fontFamily: "'Outfit',system-ui,sans-serif", color: "#0D2F52" }}>

        {/* Sidebar */}
        <aside style={{ width: 200, background: "#0D2F52", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "16px 14px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>AC Celebraciones</div>
            <div style={{ fontSize: 9, color: "#7BBFEA", marginTop: 2 }}>Portal del invitado</div>
          </div>
          <nav style={{ flex: 1, paddingTop: 4 }}>
            {NAV.map(item => (
              <div key={item.id}>
                {item.section && (
                  <div style={{ padding: "10px 0 3px 14px", fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.28)", letterSpacing: ".08em", textTransform: "uppercase" }}>
                    {item.section}
                  </div>
                )}
                <button
                  onClick={() => setPage(item.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 14px",
                    width: "100%", background: page === item.id ? "rgba(123,191,234,0.18)" : "none",
                    border: "none", borderLeft: `3px solid ${page === item.id ? "#7BBFEA" : "transparent"}`,
                    color: page === item.id ? "#7BBFEA" : "rgba(255,255,255,0.6)",
                    fontSize: 11, cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                  }}
                >
                  <span style={{ fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
                  {item.label}
                  {item.id === "regalos" && cartCount > 0 && (
                    <span style={{ background: "#7BBFEA", color: "#0D2F52", fontSize: 9, padding: "1px 6px", borderRadius: 20, fontWeight: 600, marginLeft: "auto" }}>{cartCount}</span>
                  )}
                </button>
              </div>
            ))}
          </nav>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "11px 14px", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#E8DFC8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "#6B5A2E", flexShrink: 0 }}>{inicialesInvitado}</div>
            <div>
              <div style={{ fontSize: 11, color: "#fff", fontWeight: 500 }}>{usuario?.nombre || "Invitado"}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.38)" }}>Invitado</div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Topbar */}
          <div style={{ background: "#fff", borderBottom: "1px solid #D6C9A8", padding: "0 18px", height: 48, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#0D2F52" }}>{TITLES[page]}</div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 7, alignItems: "center" }}>
              {showSearch && (
                <div style={{ display: "flex", alignItems: "center", gap: 7, background: "#F5EFE0", border: "1.5px solid #D6C9A8", borderRadius: 8, padding: "7px 12px", width: 180 }}>
                  <span style={{ fontSize: 13, color: "#6B8FAD" }}>🔍</span>
                  <input placeholder="Buscar regalos..." style={{ background: "none", border: "none", outline: "none", flex: 1, fontSize: 12, color: "#0D2F52", fontFamily: "inherit" }} />
                </div>
              )}
              {page !== "checkout" && (
                <button onClick={startCheckout} className="btn" style={{ position: "relative" }}>
                  🛒 Carrito{" "}
                  <span style={{ background: "#7BBFEA", color: "#0D2F52", fontSize: 9, padding: "1px 6px", borderRadius: 20, fontWeight: 700, marginLeft: 2 }}>{cartCount}</span>
                </button>
              )}
            </div>
          </div>

          {/* Body */}
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <div style={{ flex: 1, padding: "16px 18px", overflowY: "auto" }}>
              {page === "regalos" && (
                <PageRegalos cart={cart} onAdd={addToCart} onChangeQty={changeQty} anfitrion={anfitrion} />
              )}
              {page === "evento" && <PageEvento anfitrion={anfitrion} />}
              {page === "mispedidos" && <PageMisPedidos onNavRegalos={() => setPage("regalos")} />}
              {page === "checkout" && (
                <PageCheckout
                  cart={cart}
                  cartItems={cartItems}
                  cartTotal={cartTotal}
                  onBackToShop={backToShop}
                  usuario={usuario}
                  anfitrion={anfitrion}
                />
              )}
            </div>
            {showCart && (
              <CartPanel
                cartItems={cartItems}
                cartCount={cartCount}
                cartTotal={cartTotal}
                onChangeQty={changeQty}
                onRemove={removeItem}
                onCheckout={startCheckout}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
}