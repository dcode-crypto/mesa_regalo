import { useState } from "react";

// ─── Helpers ────────────────────────────────────────────────────────────────
const fmt = (n) => "$" + Number(n).toLocaleString("es-MX");

const ESTADOS = [
  "Ciudad de México", "Estado de México", "Jalisco", "Nuevo León",
  "Puebla", "Querétaro", "Guanajuato", "Otro",
];

const PAY_LABELS = {
  card: "Tarjeta de crédito/débito",
  transfer: "Transferencia SPEI",
  oxxo: "OXXO Pay",
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function StepBar({ step }) {
  const steps = ["Entrega", "Pago", "Confirmar"];
  return (
    <div style={styles.stepsBar}>
      {steps.map((label, i) => {
        const n = i + 1;
        const state = n < step ? "done" : n === step ? "active" : "pending";
        return (
          <div key={n} style={styles.stepItem(state)}>
            <div style={styles.stepCircle(state)}>
              {state === "done" ? "✓" : n}
            </div>
            <div style={styles.stepLabel(state)}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}

function FormField({ label, error, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <div style={styles.errMsg}>{error}</div>}
    </div>
  );
}

function OrderSummary({ cartProducts, shipping }) {
  const subtotal = cartProducts.reduce((s, p) => s + p.price, 0);
  const total = subtotal + shipping;
  return (
    <div style={styles.card}>
      <div style={styles.cardTitle}>🛒 Tu lista de regalos</div>
      {cartProducts.map((p) => (
        <div key={p.id} style={styles.orderItem}>
          <div style={styles.itemEmoji}>{p.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={styles.itemName}>{p.name}</div>
            <div style={styles.itemStore}>{p.store}</div>
          </div>
          <div style={styles.itemPrice}>{fmt(p.price)}</div>
        </div>
      ))}
      <div style={styles.totalRow}>
        <div style={styles.totalLabel}>Subtotal</div>
        <div style={styles.totalVal}>{fmt(subtotal)}</div>
      </div>
      <div style={styles.totalRow}>
        <div style={styles.totalLabel}>Envío estimado</div>
        <div style={styles.totalVal}>{shipping === 0 ? "Gratis" : fmt(shipping)}</div>
      </div>
      <div style={{ ...styles.totalRow, ...styles.totalRowMain }}>
        <div style={styles.totalLabel}>Total a pagar</div>
        <div style={{ ...styles.totalVal, fontSize: 20, fontWeight: 800, color: "#6872ff" }}>
          {fmt(total)}
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Entrega ─────────────────────────────────────────────────────────
function StepEntrega({ form, errors, deliveryMode, setDeliveryMode, onChange, cartProducts, onNext, onBack }) {
  const shipping = deliveryMode === "dom" ? 120 : 0;
  return (
    <>
      {/* Tipo de entrega */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>🚚 Tipo de entrega</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 4 }}>
          {[
            { id: "dom", icon: "🏠", name: "A domicilio", desc: "Entrega al lugar del evento", price: "+ $120 envío" },
            { id: "suc", icon: "🏪", name: "Recoger en sucursal", desc: "Cdad. de México · CDMX", price: "Sin costo" },
          ].map((opt) => (
            <div
              key={opt.id}
              onClick={() => setDeliveryMode(opt.id)}
              style={styles.deliveryOpt(deliveryMode === opt.id)}
            >
              {deliveryMode === opt.id && (
                <div style={styles.doptCheck}>✓</div>
              )}
              <div style={{ fontSize: 22, marginBottom: 4 }}>{opt.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#111827" }}>{opt.name}</div>
              <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{opt.desc}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6872ff", marginTop: 4 }}>{opt.price}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Formulario dirección */}
      {deliveryMode === "dom" && (
        <div style={styles.card}>
          <div style={styles.cardTitle}>📍 Dirección de entrega</div>
          <div style={{ display: "grid", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormField label="Nombre del festejado" error={errors.nombre}>
                <input style={styles.input(!!errors.nombre)} value={form.nombre}
                  onChange={e => onChange("nombre", e.target.value)} placeholder="Ej. Ana García" />
              </FormField>
              <FormField label="Teléfono de contacto" error={errors.tel}>
                <input style={styles.input(!!errors.tel)} value={form.tel}
                  onChange={e => onChange("tel", e.target.value)} placeholder="55 0000 0000" />
              </FormField>
            </div>
            <FormField label="Calle y número" error={errors.calle}>
              <input style={styles.input(!!errors.calle)} value={form.calle}
                onChange={e => onChange("calle", e.target.value)} placeholder="Ej. Av. Insurgentes Sur 123 Depto. 4B" />
            </FormField>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormField label="Colonia" error={errors.colonia}>
                <input style={styles.input(!!errors.colonia)} value={form.colonia}
                  onChange={e => onChange("colonia", e.target.value)} placeholder="Ej. Del Valle" />
              </FormField>
              <FormField label="Código postal" error={errors.cp}>
                <input style={styles.input(!!errors.cp)} value={form.cp}
                  onChange={e => onChange("cp", e.target.value.replace(/\D/g, "").slice(0, 5))}
                  placeholder="00000" maxLength={5} />
              </FormField>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormField label="Alcaldía / Municipio">
                <input style={styles.input(false)} value={form.alcaldia}
                  onChange={e => onChange("alcaldia", e.target.value)} placeholder="Ej. Benito Juárez" />
              </FormField>
              <FormField label="Estado">
                <select style={styles.input(false)} value={form.estado}
                  onChange={e => onChange("estado", e.target.value)}>
                  <option value="">Seleccionar...</option>
                  {ESTADOS.map(s => <option key={s}>{s}</option>)}
                </select>
              </FormField>
            </div>
            <FormField label="Referencia / indicaciones adicionales">
              <input style={styles.input(false)} value={form.referencia}
                onChange={e => onChange("referencia", e.target.value)}
                placeholder="Ej. Casa color azul, frente al parque" />
            </FormField>
            <FormField label="Fecha del evento / entrega deseada" error={errors.fecha}>
              <input type="date" style={styles.input(!!errors.fecha)} value={form.fecha}
                onChange={e => onChange("fecha", e.target.value)} />
            </FormField>
          </div>
        </div>
      )}

      {deliveryMode === "suc" && (
        <div style={styles.card}>
          <div style={styles.cardTitle}>👤 Datos del festejado</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FormField label="Nombre del festejado" error={errors.nombre}>
              <input style={styles.input(!!errors.nombre)} value={form.nombre}
                onChange={e => onChange("nombre", e.target.value)} placeholder="Ej. Ana García" />
            </FormField>
            <FormField label="Teléfono de contacto" error={errors.tel}>
              <input style={styles.input(!!errors.tel)} value={form.tel}
                onChange={e => onChange("tel", e.target.value)} placeholder="55 0000 0000" />
            </FormField>
          </div>
        </div>
      )}

      <OrderSummary cartProducts={cartProducts} shipping={shipping} />

      <button style={styles.btnMain} onClick={onNext}>Continuar al pago →</button>
      <button style={styles.btnSec} onClick={onBack}>← Regresar a mi lista</button>
    </>
  );
}

// ─── Step 2: Pago ────────────────────────────────────────────────────────────
function StepPago({ payForm, payErrors, payMode, setPayMode, onPayChange, cartProducts, deliveryMode, onNext, onBack }) {
  const shipping = deliveryMode === "dom" ? 120 : 0;
  const subtotal = cartProducts.reduce((s, p) => s + p.price, 0);

  const formatCardNum = (val) => {
    const v = val.replace(/\D/g, "").slice(0, 16);
    return v.replace(/(.{4})/g, "$1 ").trim();
  };
  const formatExp = (val) => {
    let v = val.replace(/\D/g, "");
    if (v.length >= 2) v = v.slice(0, 2) + "/" + v.slice(2, 4);
    return v;
  };

  return (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>💳 Método de pago</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 14 }}>
          {[
            { id: "card", icon: "💳", name: "Tarjeta" },
            { id: "transfer", icon: "🏦", name: "Transferencia" },
            { id: "oxxo", icon: "🏪", name: "OXXO Pay" },
          ].map((pm) => (
            <div key={pm.id} onClick={() => setPayMode(pm.id)} style={styles.payMethod(payMode === pm.id)}>
              <div style={{ fontSize: 20 }}>{pm.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: payMode === pm.id ? "#6872ff" : "#374151", marginTop: 3 }}>{pm.name}</div>
            </div>
          ))}
        </div>

        {payMode === "card" && (
          <div style={{ display: "grid", gap: 12 }}>
            <FormField label="Nombre en la tarjeta" error={payErrors.titular}>
              <input style={styles.input(!!payErrors.titular)} value={payForm.titular}
                onChange={e => onPayChange("titular", e.target.value.toUpperCase())}
                placeholder="Ej. JUAN GARCIA LOPEZ" />
            </FormField>
            <FormField label="Número de tarjeta" error={payErrors.numcard}>
              <input style={styles.input(!!payErrors.numcard)} value={payForm.numcard}
                onChange={e => onPayChange("numcard", formatCardNum(e.target.value))}
                placeholder="0000 0000 0000 0000" maxLength={19} />
            </FormField>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormField label="Vencimiento" error={payErrors.exp}>
                <input style={styles.input(!!payErrors.exp)} value={payForm.exp}
                  onChange={e => onPayChange("exp", formatExp(e.target.value))}
                  placeholder="MM/AA" maxLength={5} />
              </FormField>
              <FormField label="CVV" error={payErrors.cvv}>
                <input style={styles.input(!!payErrors.cvv)} value={payForm.cvv}
                  onChange={e => onPayChange("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="•••" maxLength={4} />
              </FormField>
            </div>
          </div>
        )}

        {payMode === "transfer" && (
          <div style={{ background: "#F0F9FF", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0369A1", marginBottom: 8 }}>Datos para transferencia SPEI</div>
            <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.8 }}>
              <b>Banco:</b> BBVA México<br />
              <b>CLABE:</b> 012 180 00123456789 0<br />
              <b>Beneficiario:</b> AC Celebraciones S.A. de C.V.<br />
              <b>Concepto:</b> TU-NÚMERO-DE-ORDEN
            </div>
            <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 8 }}>Envía tu comprobante por WhatsApp al confirmar.</div>
          </div>
        )}

        {payMode === "oxxo" && (
          <div style={{ background: "#FFF7ED", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#C2410C", marginBottom: 6 }}>Pago en OXXO</div>
            <div style={{ fontSize: 12, color: "#374151" }}>
              Se generará una ficha de pago al confirmar tu pedido. Tienes 48 horas para pagar en cualquier tienda OXXO.
            </div>
          </div>
        )}
      </div>

      <div style={styles.card}>
        <div style={styles.cardTitle}>📦 Resumen del pedido</div>
        <div style={styles.totalRow}>
          <div style={styles.totalLabel}>Productos ({cartProducts.length})</div>
          <div style={styles.totalVal}>{fmt(subtotal)}</div>
        </div>
        <div style={styles.totalRow}>
          <div style={styles.totalLabel}>Envío</div>
          <div style={styles.totalVal}>{shipping === 0 ? "Gratis" : fmt(shipping)}</div>
        </div>
        <div style={{ ...styles.totalRow, ...styles.totalRowMain }}>
          <div style={styles.totalLabel}>Total</div>
          <div style={{ ...styles.totalVal, fontSize: 20, fontWeight: 800, color: "#6872ff" }}>{fmt(subtotal + shipping)}</div>
        </div>
      </div>

      <button style={styles.btnMain} onClick={onNext}>Revisar y confirmar →</button>
      <button style={styles.btnSec} onClick={onBack}>← Regresar</button>
      <div style={styles.securityRow}>🔒 Pago protegido con cifrado SSL · Datos no almacenados</div>
    </>
  );
}

// ─── Step 3: Confirmar ───────────────────────────────────────────────────────
function StepConfirmar({ form, payForm, payMode, deliveryMode, cartProducts, onConfirm, onBack, loading }) {
  const shipping = deliveryMode === "dom" ? 120 : 0;
  const subtotal = cartProducts.reduce((s, p) => s + p.price, 0);

  const addressLines = deliveryMode === "dom"
    ? [form.nombre, form.calle, `${form.colonia}, CP ${form.cp}`, `${form.alcaldia}, ${form.estado}`, `Tel: ${form.tel}`, form.referencia && `Ref: ${form.referencia}`].filter(Boolean)
    : [form.nombre, "Recoger en sucursal · CDMX", `Tel: ${form.tel}`];

  return (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>✅ Confirmar pedido</div>

        <div style={{ background: "#F9FAFB", borderRadius: 12, padding: 14, marginBottom: 14 }}>
          <div style={styles.confirmSectionTitle}>Datos de entrega</div>
          {addressLines.map((line, i) => (
            <div key={i} style={{ fontSize: i === 0 ? 13 : 12, fontWeight: i === 0 ? 700 : 400, color: "#111827", lineHeight: 1.7 }}>{line}</div>
          ))}
        </div>

        <div style={{ background: "#F9FAFB", borderRadius: 12, padding: 14, marginBottom: 14 }}>
          <div style={styles.confirmSectionTitle}>Método de pago</div>
          <div style={{ fontSize: 13, color: "#111827" }}>
            {PAY_LABELS[payMode]}
            {payMode === "card" && payForm.numcard && ` •••• ${payForm.numcard.replace(/\s/g, "").slice(-4)}`}
          </div>
        </div>

        <div style={{ background: "#F9FAFB", borderRadius: 12, padding: 14 }}>
          <div style={styles.confirmSectionTitle}>Artículos</div>
          {cartProducts.map((p) => (
            <div key={p.id} style={{ ...styles.orderItem, padding: "6px 0" }}>
              <div style={styles.itemEmoji}>{p.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={styles.itemName}>{p.name}</div>
                <div style={styles.itemStore}>{p.store}</div>
              </div>
              <div style={styles.itemPrice}>{fmt(p.price)}</div>
            </div>
          ))}
          <div style={{ ...styles.totalRow, ...styles.totalRowMain }}>
            <div style={styles.totalLabel}>Total</div>
            <div style={{ ...styles.totalVal, fontSize: 20, fontWeight: 800, color: "#6872ff" }}>{fmt(subtotal + shipping)}</div>
          </div>
        </div>
      </div>

      <button style={{ ...styles.btnMain, opacity: loading ? 0.7 : 1 }} onClick={onConfirm} disabled={loading}>
        {loading ? "Procesando..." : `🎉 Confirmar y pagar ${fmt(subtotal + shipping)}`}
      </button>
      <button style={styles.btnSec} onClick={onBack} disabled={loading}>← Regresar</button>
      <div style={styles.securityRow}>🔒 Al confirmar aceptas los términos y condiciones de AC Celebraciones</div>
    </>
  );
}

// ─── Success ─────────────────────────────────────────────────────────────────
function Success({ form, payMode, cartProducts, deliveryMode, onBack }) {
  const shipping = deliveryMode === "dom" ? 120 : 0;
  const subtotal = cartProducts.reduce((s, p) => s + p.price, 0);
  const fecha = form.fecha
    ? new Date(form.fecha + "T12:00:00").toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    : "Por confirmar";

  return (
    <div style={{ textAlign: "center", padding: "32px 0" }}>
      <div style={{ fontSize: 64, marginBottom: 12 }}>🎊</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 6 }}>¡Pedido confirmado!</div>
      <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 20, lineHeight: 1.5 }}>
        Tu orden ha sido recibida. Nos pondremos en contacto para coordinar la entrega al evento.
      </div>

      <div style={{
        background: "linear-gradient(135deg,#00d9ff,#6872ff)",
        borderRadius: 12, padding: "14px 16px", color: "#fff",
        marginBottom: 14, display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 11, opacity: 0.8 }}>Número de seguimiento</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 1 }}>AC-2026-08741</div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 24 }}>📦</div>
      </div>

      <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 14, padding: 16, textAlign: "left", marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#166534", marginBottom: 8 }}>Resumen de tu pedido</div>
        {[
          ["Artículos", `${cartProducts.length} regalos`],
          ["Total pagado", `${fmt(subtotal + shipping)} MXN`],
          ["Entrega estimada", fecha],
          ["Método", PAY_LABELS[payMode]],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
            <span style={{ color: "#6B7280" }}>{k}</span>
            <span style={{ fontWeight: 600, color: "#111827" }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, color: "#6B7280", background: "#F3F4F6", borderRadius: 10, padding: 12, lineHeight: 1.7, textAlign: "left", marginBottom: 16 }}>
        📱 Recibirás un mensaje de WhatsApp con actualizaciones de tu pedido.<br />
        📧 Se envió confirmación a tu correo electrónico.
      </div>

      <button style={styles.btnMain} onClick={onBack}>🎁 Explorar más regalos</button>
    </div>
  );
}

// ─── Main Checkout ────────────────────────────────────────────────────────────
export default function Checkout({ cartProducts = [], onBack }) {
  const [step, setStep] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState("dom");
  const [payMode, setPayMode] = useState("card");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nombre: "", tel: "", calle: "", colonia: "", cp: "",
    alcaldia: "", estado: "", referencia: "", fecha: "",
  });
  const [errors, setErrors] = useState({});

  const [payForm, setPayForm] = useState({ titular: "", numcard: "", exp: "", cvv: "" });
  const [payErrors, setPayErrors] = useState({});

  const changeForm = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: "" }));
  };
  const changePayForm = (key, val) => {
    setPayForm(prev => ({ ...prev, [key]: val }));
    if (payErrors[key]) setPayErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validateStep1 = () => {
    const errs = {};
    if (!form.nombre.trim()) errs.nombre = "Ingresa el nombre del festejado";
    if (!form.tel.trim()) errs.tel = "Ingresa el teléfono de contacto";
    if (deliveryMode === "dom") {
      if (!form.calle.trim()) errs.calle = "Ingresa la calle y número";
      if (!form.colonia.trim()) errs.colonia = "Ingresa la colonia";
      if (!/^\d{5}$/.test(form.cp)) errs.cp = "Código postal inválido (5 dígitos)";
      if (!form.fecha) errs.fecha = "Selecciona la fecha del evento";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    if (payMode !== "card") return true;
    const errs = {};
    if (!payForm.titular.trim()) errs.titular = "Ingresa el nombre del titular";
    if (payForm.numcard.replace(/\s/g, "").length < 16) errs.numcard = "Número de tarjeta inválido";
    if (!/^\d{2}\/\d{2}$/.test(payForm.exp)) errs.exp = "Formato MM/AA";
    if (payForm.cvv.length < 3) errs.cvv = "CVV inválido";
    setPayErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext1 = () => { if (validateStep1()) setStep(2); };
  const handleNext2 = () => { if (validateStep2()) setStep(3); };
  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1800);
  };

  return (
    <div style={styles.app}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Hero */}
      <div style={styles.hero}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <div style={styles.heroLogo}>🎁</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>AC Celebraciones</div>
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginLeft: 48 }}>
          Mesas de Regalos y Eventos
        </div>
        <div style={styles.heroBadge}>🔒 Pago seguro · Entrega garantizada al evento</div>
      </div>

      {!success && <StepBar step={step} />}

      <div style={styles.main}>
        {success ? (
          <Success
            form={form} payMode={payMode} cartProducts={cartProducts}
            deliveryMode={deliveryMode} onBack={onBack}
          />
        ) : step === 1 ? (
          <StepEntrega
            form={form} errors={errors} deliveryMode={deliveryMode}
            setDeliveryMode={setDeliveryMode} onChange={changeForm}
            cartProducts={cartProducts} onNext={handleNext1} onBack={onBack}
          />
        ) : step === 2 ? (
          <StepPago
            payForm={payForm} payErrors={payErrors} payMode={payMode}
            setPayMode={setPayMode} onPayChange={changePayForm}
            cartProducts={cartProducts} deliveryMode={deliveryMode}
            onNext={handleNext2} onBack={() => setStep(1)}
          />
        ) : (
          <StepConfirmar
            form={form} payForm={payForm} payMode={payMode}
            deliveryMode={deliveryMode} cartProducts={cartProducts}
            onConfirm={handleConfirm} onBack={() => setStep(2)} loading={loading}
          />
        )}
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  app: { fontFamily: "'Outfit', 'Nunito', sans-serif", minHeight: "100vh", background: "#F8F7FF", color: "#111827" },
  hero: { background: "linear-gradient(135deg,#00d9ff 0%,#6872ff 45%,#082bee 100%)", padding: "20px 20px 28px" },
  heroLogo: { width: 38, height: 38, background: "rgba(255,255,255,0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
  heroBadge: { display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 999, padding: "4px 12px", fontSize: 11, color: "#fff", marginTop: 10 },
  stepsBar: { display: "flex", background: "#fff", borderBottom: "1px solid #F3F4F6", padding: "0 16px" },
  stepItem: (state) => ({
    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
    padding: "12px 4px", gap: 4,
    borderBottom: `2.5px solid ${state === "active" ? "#6872ff" : state === "done" ? "#10B981" : "transparent"}`,
  }),
  stepCircle: (state) => ({
    width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 11, fontWeight: 700,
    background: state === "active" ? "#6872ff" : state === "done" ? "#10B981" : "#F3F4F6",
    color: state === "pending" ? "#9CA3AF" : "#fff",
  }),
  stepLabel: (state) => ({
    fontSize: 10, fontWeight: 600,
    color: state === "active" ? "#6872ff" : state === "done" ? "#10B981" : "#9CA3AF",
  }),
  main: { maxWidth: 680, margin: "0 auto", padding: 16 },
  card: { background: "#fff", border: "1px solid #F3F4F6", borderRadius: 16, padding: 18, marginBottom: 14 },
  cardTitle: { fontSize: 14, fontWeight: 700, color: "#111827", display: "flex", alignItems: "center", gap: 8, marginBottom: 14 },
  label: { fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.4px" },
  input: (err) => ({
    width: "100%", padding: "10px 12px", border: `1.5px solid ${err ? "#EF4444" : "#E5E7EB"}`,
    borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "#111827",
    background: "#fff", outline: "none", boxSizing: "border-box",
  }),
  errMsg: { fontSize: 10, color: "#EF4444" },
  deliveryOpt: (sel) => ({
    border: `1.5px solid ${sel ? "#6872ff" : "#E5E7EB"}`,
    background: sel ? "#F5F3FF" : "#fff",
    borderRadius: 12, padding: 12, cursor: "pointer", position: "relative",
  }),
  doptCheck: {
    position: "absolute", top: 8, right: 8, width: 18, height: 18, borderRadius: "50%",
    background: "#6872ff", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 10, color: "#fff",
  },
  orderItem: { display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid #F3F4F6" },
  itemEmoji: { width: 40, height: 40, borderRadius: 10, background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 },
  itemName: { fontSize: 12, fontWeight: 600, color: "#111827" },
  itemStore: { fontSize: 10, color: "#9CA3AF" },
  itemPrice: { fontSize: 13, fontWeight: 700, color: "#7C3AED" },
  totalRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" },
  totalRowMain: { borderTop: "1.5px solid #F3F4F6", marginTop: 4, paddingTop: 12 },
  totalLabel: { fontSize: 12, color: "#6B7280" },
  totalVal: { fontSize: 13, fontWeight: 600, color: "#111827" },
  payMethod: (sel) => ({
    border: `1.5px solid ${sel ? "#6872ff" : "#E5E7EB"}`,
    background: sel ? "#F5F3FF" : "#fff",
    borderRadius: 10, padding: "10px 6px", cursor: "pointer", textAlign: "center",
  }),
  btnMain: {
    width: "100%", padding: 14,
    background: "linear-gradient(135deg,#66eef8,#1341d8)",
    color: "#fff", border: "none", borderRadius: 12,
    fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700,
    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    marginBottom: 0,
  },
  btnSec: {
    width: "100%", padding: 10, background: "#fff", color: "#6B7280",
    border: "1px solid #E5E7EB", borderRadius: 10,
    fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600,
    cursor: "pointer", marginTop: 8,
  },
  securityRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 10, fontSize: 10, color: "#9CA3AF" },
  confirmSectionTitle: { fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 },
};