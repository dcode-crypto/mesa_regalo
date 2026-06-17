import { useState, useMemo } from "react";
import logo from "../assets/logo.png";
import Checkout from "./Checkout";
const CATEGORIES = [
  { id: "all",      label: "Todo",        icon: "✦",   color: "#7C3AED", bg: "#F5F3FF", accent: "#DDD6FE" },
  { id: "boda",     label: "Boda",        icon: "💍",  color: "#BE185D", bg: "#FDF2F8", accent: "#FBCFE8" },
  { id: "xv",       label: "XV Años",     icon: "👑",  color: "#7C3AED", bg: "#F5F3FF", accent: "#DDD6FE" },
  { id: "bautizo",  label: "Bautizos",    icon: "🕊️",  color: "#0369A1", bg: "#F0F9FF", accent: "#BAE6FD" },
  { id: "infantil", label: "Infantiles",  icon: "🌈",  color: "#15803D", bg: "#F0FDF4", accent: "#BBF7D0" },
  { id: "el",       label: "Para él",     icon: "🎯",  color: "#1D4ED8", bg: "#EFF6FF", accent: "#BFDBFE" },
  { id: "ella",     label: "Para ella",   icon: "🌸",  color: "#C2410C", bg: "#FFF7ED", accent: "#FED7AA" },
];

const STORES = ["Liverpool", "El Palacio", "Sephora", "Walmart", "Coppel", "Costco"];

const PRODUCTS = [
  { id:1,  cat:"boda",     name:"Vajilla de porcelana 12 piezas",    price:2490, store:"Liverpool",   emoji:"🍽️", tag:"popular" },
  { id:2,  cat:"boda",     name:"Set de copas de cristal Bohemia",    price:1290, old:1599, store:"El Palacio", emoji:"🥂", tag:"oferta"  },
  { id:3,  cat:"boda",     name:"Cafetera espresso automática",       price:3850, store:"Coppel",     emoji:"☕", tag:"nuevo"   },
  { id:4,  cat:"boda",     name:"Juego de sábanas king size",         price:980,  store:"Liverpool",  emoji:"🛏️"             },
  { id:5,  cat:"boda",     name:"Robot de cocina multifunción",       price:5200, store:"Liverpool",  emoji:"🤖", tag:"popular" },
  { id:6,  cat:"xv",       name:"Set de maquillaje profesional",      price:1750, store:"Sephora",    emoji:"💄", tag:"popular" },
  { id:7,  cat:"xv",       name:"Bolso de diseñador italiano",        price:4200, store:"El Palacio", emoji:"👜", tag:"nuevo"   },
  { id:8,  cat:"xv",       name:"Perfume edición especial",           price:890,  store:"Sephora",    emoji:"🌸"              },
  { id:9,  cat:"xv",       name:"Joyería artesanal de plata",         price:1350, old:1800, store:"Liverpool", emoji:"💍", tag:"oferta" },
  { id:10, cat:"bautizo",  name:"Manta de lana bordada",              price:650,  store:"Liverpool",  emoji:"🧸", tag:"popular" },
  { id:11, cat:"bautizo",  name:"Set de baño para bebé",              price:480,  store:"Coppel",     emoji:"🛁"              },
  { id:12, cat:"bautizo",  name:"Álbum de fotos personalizado",       price:390,  store:"Costco",     emoji:"📷", tag:"nuevo"   },
  { id:13, cat:"bautizo",  name:"Silla mecedora con música",          price:1890, store:"Liverpool",  emoji:"🪑", tag:"popular" },
  { id:14, cat:"infantil", name:"Lego Creator 1200 piezas",           price:1290, store:"Walmart",    emoji:"🧩", tag:"popular" },
  { id:15, cat:"infantil", name:"Bicicleta 16 pulgadas",              price:2100, store:"Coppel",     emoji:"🚲"              },
  { id:16, cat:"infantil", name:"Set de arte y manualidades",         price:590,  store:"Walmart",    emoji:"🎨", tag:"nuevo"   },
  { id:17, cat:"infantil", name:"Telescopio infantil",                price:780,  store:"Liverpool",  emoji:"🔭"              },
  { id:18, cat:"el",       name:"Reloj deportivo inteligente",        price:3200, store:"Liverpool",  emoji:"⌚", tag:"popular" },
  { id:19, cat:"el",       name:"Kit de asado profesional",           price:1850, store:"Costco",     emoji:"🔥"              },
  { id:20, cat:"el",       name:"Botella térmica acero inox",         price:480, old:620, store:"Walmart", emoji:"🧊", tag:"oferta" },
  { id:21, cat:"el",       name:"Auriculares inalámbricos premium",   price:2600, store:"Liverpool",  emoji:"🎧", tag:"nuevo"   },
  { id:22, cat:"ella",     name:"Spa kit de aromaterapia completo",   price:780,  store:"Sephora",    emoji:"🕯️", tag:"popular" },
  { id:23, cat:"ella",     name:"Pijama de seda premium",             price:1100, store:"El Palacio", emoji:"🌙", tag:"nuevo"   },
  { id:24, cat:"ella",     name:"Flores secas decorativas",           price:320,  store:"Liverpool",  emoji:"💐"              },
  { id:25, cat:"ella",     name:"Set de skincare coreano",            price:1450, old:1800, store:"Sephora", emoji:"✨", tag:"oferta" },
];

const TAG_STYLES = {
  popular: { bg: "#FEF3C7", color: "#92400E", label: "⭐ Popular" },
  nuevo:   { bg: "#DCFCE7", color: "#166534", label: "✦ Nuevo"   },
  oferta:  { bg: "#DBEAFE", color: "#1E40AF", label: "💰 Oferta"  },
};

const fmt = (n) => "$" + Number(n).toLocaleString("es-MX");

// ─── Product Card ───────────────────────────────────────────────────────────
function ProductCard({ product, inCart, saved, onToggleCart, onToggleSave, catColor, catBg }) {
  const tag = product.tag ? TAG_STYLES[product.tag] : null;
  return (
    <div style={{
      background: "#fff",
      border: inCart ? `2px solid ${catColor}` : "1px solid #E5E7EB",
      borderRadius: 16,
      overflow: "hidden",
      transition: "box-shadow 0.2s, transform 0.15s",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {/* Image area */}
      <div style={{
        background: catBg,
        height: 140,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 52, position: "relative",
      }}>
        {tag && (
          <div style={{
            position: "absolute", top: 8, left: 8,
            background: tag.bg, color: tag.color,
            fontSize: 10, fontWeight: 600, padding: "3px 9px",
            borderRadius: 999, letterSpacing: 0.3,
          }}>{tag.label}</div>
        )}
        {product.emoji}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleSave(product.id); }}
          style={{
            position: "absolute", top: 8, right: 8,
            width: 30, height: 30, borderRadius: "50%",
            border: saved ? `1.5px solid ${catColor}` : "1px solid #D1D5DB",
            background: saved ? catBg : "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", fontSize: 14,
            color: saved ? catColor : "#9CA3AF",
            transition: "all 0.15s",
          }}
          aria-label={saved ? "Quitar de favoritos" : "Guardar en favoritos"}
        >{saved ? "♥" : "♡"}</button>
      </div>

      {/* Body */}
      <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 10, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 3 }}>
          {product.store}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", lineHeight: 1.4, marginBottom: 8, flex: 1 }}>
          {product.name}
        </div>
        <div style={{ marginBottom: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: catColor }}>{fmt(product.price)}</span>
          {product.old && (
            <span style={{ fontSize: 12, color: "#9CA3AF", textDecoration: "line-through", marginLeft: 6 }}>
              {fmt(product.old)}
            </span>
          )}
        </div>
        <button
          onClick={() => onToggleCart(product.id)}
          style={{
            width: "100%", padding: "8px 0",
            borderRadius: 10,
            border: inCart ? "none" : `1.5px solid ${catColor}`,
            background: inCart ? catColor : "transparent",
            color: inCart ? "#fff" : catColor,
            fontSize: 12, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
            transition: "all 0.18s",
          }}
        >
          {inCart ? "✓ Agregado" : "+ Agregar a mi lista"}
        </button>
      </div>
    </div>
  );
}

// ─── Cart Item ───────────────────────────────────────────────────────────────
function CartItem({ product, onRemove }) {
  const cat = CATEGORIES.find(c => c.id === product.cat);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 0", borderBottom: "1px solid #F3F4F6",
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12, background: cat?.bg || "#F9FAFB",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24, flexShrink: 0,
      }}>{product.emoji}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{product.name}</div>
        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{product.store}</div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: cat?.color || "#7C3AED" }}>{fmt(product.price)}</div>
      <button onClick={() => onRemove(product.id)} style={{
        background: "none", border: "none", cursor: "pointer",
        color: "#9CA3AF", fontSize: 18, lineHeight: 1, padding: "2px 4px",
      }} aria-label="Quitar">×</button>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function MesaDeRegalos() {
  const [activeCat, setActiveCat] = useState("all");
  const [search, setSearch]       = useState("");
  const [storeFilter, setStore]   = useState("all");
  const [sort, setSort]           = useState("default");
  const [cart, setCart]           = useState([]);
  const [saved, setSaved]         = useState(new Set());
  const [view, setView]           = useState("catalog"); // catalog | cart

  const catObj = CATEGORIES.find(c => c.id === activeCat) || CATEGORIES[0];

  // Derived
  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p => {
      if (activeCat !== "all" && p.cat !== activeCat) return false;
      if (storeFilter !== "all" && p.store !== storeFilter) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    if (sort === "asc")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCat, storeFilter, search, sort]);

  const cartProducts = PRODUCTS.filter(p => cart.includes(p.id));
  const cartTotal    = cartProducts.reduce((s, p) => s + p.price, 0);
  const avgPrice     = filtered.length ? Math.round(filtered.reduce((s, p) => s + p.price, 0) / filtered.length) : 0;

  const toggleCart = (id) => setCart(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const toggleSave = (id) => setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const switchCat = (id) => { setActiveCat(id); setStore("all"); setView("catalog"); };

  // Styles
  const s = {
    app: { fontFamily: "'Outfit', 'Nunito', sans-serif", minHeight: "100vh", background: "#F8F7FF" },
    hero: {
      background: "linear-gradient(135deg, #00d9ff 0%, #6872ff 45%, #082bee 100%)",
      padding: "2rem 1.5rem 2.5rem",
      position: "relative",
    },
    heroInner: { maxWidth: 740, margin: "0 auto" },
    brand: { display: "flex", alignItems: "center", gap: 10, marginBottom: "0.75rem" },
    brandText: { fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: -0.5 },
    brandAccent: { color: "#fcb0da" },
    tagline: { fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: "1.25rem" },
    searchWrap: { position: "relative", maxWidth: 440 },
    searchInput: {
      width: "100%", padding: "11px 44px 11px 16px",
      borderRadius: 999, border: "none",
      fontSize: 13, background: "rgba(255,255,255,0.96)",
      color: "#111827", outline: "none",
    },
    searchIcon: {
      position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
      color: "#9CA3AF", fontSize: 16, pointerEvents: "none",
    },
    nav: {
      background: "#fff", borderBottom: "1px solid #F3F4F6",
      display: "flex", overflowX: "auto", padding: "0 1rem",
      maxWidth: "100%",
    },
    navInner: { display: "flex", maxWidth: 740, margin: "0 auto", width: "100%" },
    tab: (active, color) => ({
      display: "flex", alignItems: "center", gap: 6,
      padding: "13px 14px",
      fontSize: 12.5, fontWeight: 600,
      color: active ? color : "#6B7280",
      cursor: "pointer", whiteSpace: "nowrap",
      borderBottom: active ? `2.5px solid ${color}` : "2.5px solid transparent",
      background: "none", border: "none",
      borderBottomWidth: 2.5,
      borderBottomStyle: "solid",
      borderBottomColor: active ? color : "transparent",
      transition: "color 0.15s, border-color 0.15s",
    }),
    badge: (active, color, bg) => ({
      background: active ? color : "#F3F4F6",
      color: active ? "#fff" : "#6B7280",
      fontSize: 10, padding: "2px 7px", borderRadius: 999, fontWeight: 700,
    }),
    main: { maxWidth: 740, margin: "0 auto", padding: "1.25rem 1rem" },
    statsRow: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: "1.25rem" },
    statCard: { background: "#fff", borderRadius: 14, padding: "14px 16px", border: "1px solid #F3F4F6" },
    statVal: { fontSize: 22, fontWeight: 800, color: "#111827" },
    statLbl: { fontSize: 11, color: "#9CA3AF", marginTop: 2 },
    banner: {
      background: "linear-gradient(135deg, #7C3AED, #A855F7)",
      borderRadius: 14, padding: "14px 16px",
      display: "flex", alignItems: "center", gap: 12,
      marginBottom: "1.25rem", cursor: "pointer",
    },
    filterRow: { display: "flex", gap: 7, flexWrap: "wrap", marginBottom: "1.25rem" },
    chip: (active, color, bg) => ({
      padding: "5px 13px", borderRadius: 999,
      border: active ? `1.5px solid ${color}` : "1px solid #E5E7EB",
      background: active ? bg : "#fff",
      color: active ? color : "#6B7280",
      fontSize: 12, fontWeight: 600, cursor: "pointer",
      transition: "all 0.15s",
    }),
    toolbar: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" },
    sectionTitle: { fontSize: 16, fontWeight: 800, color: "#111827", display: "flex", alignItems: "center", gap: 7 },
    select: {
      fontSize: 12, padding: "6px 10px", borderRadius: 8,
      border: "1px solid #E5E7EB", background: "#fff", color: "#374151",
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 },
    cartCard: { background: "#fff", borderRadius: 16, padding: "1.25rem", border: "1px solid #F3F4F6" },
    cartHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" },
    totalRow: { display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, marginTop: 4 },
    checkoutBtn: {
      width: "100%", marginTop: 14, padding: 12,
      background: "linear-gradient(135deg, #66eef8, #1341d8)",
      color: "#fff", border: "none", borderRadius: 12,
      fontSize: 14, fontWeight: 700, cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    },
    empty: { textAlign: "center", padding: "3rem 1rem", color: "#9CA3AF" },
  };
if (view === "checkout") {
  console.log("Checkout:", Checkout);
  return <div>Prueba Checkout</div>;
}
  
  

  return (
    <div style={s.app}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet" />

      {/* HERO */}
      <div style={s.hero}>
        <div style={s.heroInner}>
          <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "10px",
  }}
>
  <img
    src={logo}
    alt="AC Celebraciones"
    style={{
      width: "200px",
      height: "90px",
      objectFit: "contain",
      borderRadius: "10px",
    }}
  />

  <div>
    <div
      style={{
        color: "#fff",
        fontSize: "32px",
        fontWeight: "800",
      }}
    >
      AC Celebraciones
    </div>

    <div
      style={{
        color: "#BFDBFE",
        fontSize: "15px",
      }}
    >
      Mesas de Regalos y Eventos
    </div>
  </div>
</div>
          <p style={s.tagline}>Regala momentos inolvidables — entrega directa al festejado</p>
          <div style={s.searchWrap}>
            <input
              style={s.searchInput}
              placeholder="Buscar en el catálogo..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span style={s.searchIcon}>🔍</span>
          </div>
        </div>
      </div>

      {/* NAV */}
      <div style={s.nav}>
        <div style={s.navInner}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => switchCat(cat.id)}
              style={s.tab(activeCat === cat.id && view === "catalog", cat.color)}
            >
              <span>{cat.icon}</span> {cat.label}
              <span style={s.badge(activeCat === cat.id && view === "catalog", cat.color, cat.bg)}>
                {cat.id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === cat.id).length}
              </span>
            </button>
          ))}
          <button
            onClick={() => setView("cart")}
            style={{
              ...s.tab(view === "cart", "#DB2777"),
              marginLeft: "auto",
            }}
          >
            🛒 Mi lista
            <span style={s.badge(view === "cart", "#DB2777", "#FDF2F8")}>{cart.length}</span>
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={s.main}>
        {view === "catalog" ? (
          <>
            {/* Delivery banner */}
            <div style={s.banner}>
              <span style={{ fontSize: 26 }}>🚚</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Entrega directa al domicilio del festejado</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>
                  Compramos y entregamos · Inventario actualizado cada 15 días
                </div>
              </div>
              <div style={{ marginLeft: "auto", color: "rgba(255,255,255,0.6)", fontSize: 18 }}>›</div>
            </div>

            {/* Stats */}
            <div style={s.statsRow}>
              <div style={s.statCard}>
                <div style={{ ...s.statVal, color: catObj.color }}>{filtered.length}</div>
                <div style={s.statLbl}>Regalos disponibles</div>
              </div>
              <div style={s.statCard}>
                <div style={{ ...s.statVal, color: "#DB2777" }}>{cart.length}</div>
                <div style={s.statLbl}>En mi lista</div>
              </div>
              <div style={s.statCard}>
                <div style={{ ...s.statVal, color: catObj.color }}>{fmt(avgPrice)}</div>
                <div style={s.statLbl}>Precio promedio</div>
              </div>
            </div>

            {/* Toolbar */}
            <div style={s.toolbar}>
              <div style={s.sectionTitle}>
                <span>{catObj.icon}</span>
                {catObj.id === "all" ? "Todos los regalos" : catObj.label}
              </div>
              <select style={s.select} value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Ordenar</option>
                <option value="asc">Menor precio</option>
                <option value="desc">Mayor precio</option>
                <option value="name">A–Z</option>
              </select>
            </div>

            {/* Store filters */}
            <div style={s.filterRow}>
              <button style={s.chip(storeFilter === "all", catObj.color, catObj.bg)} onClick={() => setStore("all")}>Todas las tiendas</button>
              {STORES.map(st => (
                <button key={st} style={s.chip(storeFilter === st, catObj.color, catObj.bg)} onClick={() => setStore(st)}>{st}</button>
              ))}
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div style={s.empty}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                <p>No encontramos regalos con esos filtros.</p>
              </div>
            ) : (
              <div style={s.grid}>
                {filtered.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    inCart={cart.includes(p.id)}
                    saved={saved.has(p.id)}
                    onToggleCart={toggleCart}
                    onToggleSave={toggleSave}
                    catColor={CATEGORIES.find(c => c.id === p.cat)?.color || catObj.color}
                    catBg={CATEGORIES.find(c => c.id === p.cat)?.bg || catObj.bg}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          /* CART VIEW */
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>🛒 Mi lista de regalos</div>
              <button
                onClick={() => setView("catalog")}
                style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer", color: "#374151", fontWeight: 600 }}
              >← Seguir viendo</button>
            </div>

            {cartProducts.length === 0 ? (
              <div style={s.empty}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🛍️</div>
                <p style={{ marginBottom: 16 }}>Tu lista está vacía. ¡Explora las categorías!</p>
                <button onClick={() => setView("catalog")} style={{ ...s.checkoutBtn, width: "auto", padding: "10px 24px" }}>
                  Ver catálogo
                </button>
              </div>
            ) : (
              <div style={s.cartCard}>
                <div style={s.cartHeader}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
                    {cartProducts.length} regalo{cartProducts.length > 1 ? "s" : ""} seleccionado{cartProducts.length > 1 ? "s" : ""}
                  </div>
                  <button
                    onClick={() => setCart([])}
                    style={{ background: "none", border: "none", fontSize: 12, color: "#9CA3AF", cursor: "pointer" }}
                  >Limpiar lista</button>
                </div>

                {cartProducts.map(p => (
                  <CartItem key={p.id} product={p} onRemove={toggleCart} />
                ))}

                <div style={s.totalRow}>
                  <div style={{ fontSize: 14, color: "#6B7280", fontWeight: 600 }}>Total estimado</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#7C3AED" }}>{fmt(cartTotal)}</div>
                </div>

                <button style={s.checkoutBtn} onClick={() => setView("checkout")}>
  🚚 Confirmar y solicitar entrega a domicilio
</button>

                <p style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center", marginTop: 10 }}>
                  Realizamos la compra y entregamos el día del evento
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}