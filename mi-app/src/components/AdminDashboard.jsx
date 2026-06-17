import { useState, useRef, useCallback } from "react";

// ─── Paleta de colores AC Celebraciones ────────────────────────────────────
const C = {
  sky:    "#7BBFEA",
  skyL:   "#E3F2FC",
  skyM:   "#4DA3D4",
  navy:   "#1A4A7A",
  navyD:  "#0D2F52",
  beige:  "#F5EFE0",
  beigeD: "#E8DFC8",
  beigeB: "#D6C9A8",
  white:  "#FFFFFF",
  td:     "#0D2F52",
  tm:     "#2E5E8A",
  mu:     "#6B8FAD",
};

const fmt = (n) => "$" + Number(n).toLocaleString("es-MX");

// ─── Datos de ejemplo ──────────────────────────────────────────────────────
const INVITADOS = [
  { id:1, ini:"MR", cls:"av1", nombre:"María Rodríguez",  mesa:"Mesa 3",     acomp:2, menu:"Regular",   status:"Confirmado" },
  { id:2, ini:"JL", cls:"av2", nombre:"Jorge López",      mesa:"Mesa 7",     acomp:4, menu:"Vegano",    status:"Pendiente"  },
  { id:3, ini:"SG", cls:"av3", nombre:"Sofía García",     mesa:"Mesa 1",     acomp:1, menu:"Infantil",  status:"Confirmado" },
  { id:4, ini:"CF", cls:"av1", nombre:"Carlos Fuentes",   mesa:"Sin asignar",acomp:2, menu:"Regular",   status:"No asiste"  },
  { id:5, ini:"LM", cls:"av2", nombre:"Lupita Martínez",  mesa:"Mesa 5",     acomp:3, menu:"Sin gluten",status:"Confirmado" },
];

const MESAS = [
  { id:1,  tipo:"Redonda",      cap:10, ocu:10, status:"llena"   },
  { id:2,  tipo:"Redonda",      cap:8,  ocu:8,  status:"llena"   },
  { id:3,  tipo:"Rectangular",  cap:10, ocu:5,  status:"parcial" },
  { id:4,  tipo:"Redonda",      cap:6,  ocu:6,  status:"llena"   },
  { id:5,  tipo:"Rectangular",  cap:8,  ocu:4,  status:"parcial" },
  { id:6,  tipo:"Redonda",      cap:10, ocu:10, status:"llena"   },
  { id:7,  tipo:"Redonda",      cap:10, ocu:0,  status:"libre"   },
  { id:8,  tipo:"Rectangular",  cap:8,  ocu:3,  status:"parcial" },
  { id:9,  tipo:"Redonda",      cap:8,  ocu:8,  status:"llena"   },
  { id:10, tipo:"Redonda",      cap:10, ocu:0,  status:"libre"   },
  { id:11, tipo:"Redonda",      cap:10, ocu:10, status:"llena"   },
  { id:12, tipo:"Rectangular",  cap:10, ocu:6,  status:"parcial" },
  { id:13, tipo:"Redonda",      cap:6,  ocu:6,  status:"llena"   },
  { id:14, tipo:"Rectangular",  cap:8,  ocu:2,  status:"parcial" },
  { id:15, tipo:"Redonda",      cap:10, ocu:10, status:"llena"   },
  { id:16, tipo:"Rectangular",  cap:8,  ocu:0,  status:"libre"   },
  { id:17, tipo:"Redonda",      cap:8,  ocu:8,  status:"llena"   },
  { id:18, tipo:"Rectangular",  cap:10, ocu:4,  status:"parcial" },
];

const PEDIDOS = [
  { id:"#0087", ini:"MR", cls:"av1", cliente:"María R.",  producto:"Cafetera Nespresso",  fecha:"09 Jun", monto:3200, status:"Entregado"  },
  { id:"#0086", ini:"JL", cls:"av2", cliente:"Jorge L.",  producto:"Smart TV Samsung",    fecha:"08 Jun", monto:9499, status:"En camino"   },
  { id:"#0085", ini:"SG", cls:"av3", cliente:"Sofía G.",  producto:"Aretes de perla",     fecha:"07 Jun", monto:1850, status:"Procesando"  },
  { id:"#0084", ini:"LM", cls:"av1", cliente:"Lupita M.", producto:"Juego de sábanas",    fecha:"06 Jun", monto:1450, status:"Cancelado"   },
  { id:"#0083", ini:"RP", cls:"av2", cliente:"Raúl P.",   producto:"Lámpara decorativa",  fecha:"05 Jun", monto:890,  status:"Entregado"   },
];

const PRODUCTOS_CAT = [
  { icon:"💎", name:"Joyería y accesorios", count:47 },
  { icon:"🏠", name:"Hogar y decoración",   count:83 },
  { icon:"👗", name:"Ropa y moda",           count:62 },
  { icon:"📱", name:"Electrónica",           count:34 },
];

const PRODUCTOS = [
  { emoji:"💎", name:"Aretes de perla Liverpool",  cat:"Joyería · Liverpool",  price:1850, stock:"En stock"    },
  { emoji:"☕", name:"Cafetera Nespresso",          cat:"Hogar · El Palacio",   price:3200, stock:"En stock"    },
  { emoji:"💡", name:"Lámpara decorativa",          cat:"Hogar · Walmart",      price:890,  stock:"Pocas piezas"},
  { emoji:"👔", name:"Camisa formal Hugo Boss",     cat:"Ropa · Liverpool",     price:2100, stock:"En stock"    },
  { emoji:"📺", name:'Smart TV 43" Samsung',        cat:"Electrónica · Sam's",  price:9499, stock:"En stock"    },
  { emoji:"🛏️", name:"Juego de sábanas 400 hilos", cat:"Hogar · Liverpool",    price:1450, stock:"Agotado"     },
];

const USUARIOS_SISTEMA = [
  { ini:"AD", cls:"av2", nombre:"Admin Principal",  rol:"Administrador", online:true  },
  { ini:"MG", cls:"av1", nombre:"María García",     rol:"Operador",      online:false, tiempo:"Hoy 09:15" },
  { ini:"RP", cls:"av3", nombre:"Raúl Pérez",       rol:"Solo lectura",  online:false, tiempo:"Ayer" },
  { ini:"SL", cls:"av2", nombre:"Sofía Luna",       rol:"Operador",      online:true  },
];

const LOG_ACTIVIDAD = [
  { icon:"🔑", texto:"Inicio de sesión — Admin Principal", tiempo:"Hoy 10:24" },
  { icon:"📦", texto:"Producto agregado — Cafetera Nespresso", tiempo:"Hoy 09:50" },
  { icon:"👤", texto:"Invitado agregado — Ana Lechuga", tiempo:"Hoy 09:30" },
  { icon:"⚙️", texto:"Configuración actualizada", tiempo:"Ayer 16:10" },
];

// ─── Estilos compartidos ───────────────────────────────────────────────────
const avatarColors = {
  av1: { bg: C.skyL,   color: C.skyM  },
  av2: { bg: "#E1EBF5", color: C.navy  },
  av3: { bg: C.beigeD, color: "#6B5A2E" },
};

const statusBadge = (status) => {
  const map = {
    "Confirmado": { bg:"#E3F2FC", color:"#1A4A7A"  },
    "Pendiente":  { bg:"#FFF4E0", color:"#8B5E00"  },
    "No asiste":  { bg:"#FDE8E8", color:"#8B1A1A"  },
    "Entregado":  { bg:"#E5F4EB", color:"#1A5C35"  },
    "En camino":  { bg:"#FFF4E0", color:"#8B5E00"  },
    "Procesando": { bg:"#E3F2FC", color:"#1A4A7A"  },
    "Cancelado":  { bg:"#FDE8E8", color:"#8B1A1A"  },
    "En stock":   { bg:"#E5F4EB", color:"#1A5C35"  },
    "Pocas piezas":{ bg:"#FFF4E0",color:"#8B5E00"  },
    "Agotado":    { bg:"#FDE8E8", color:"#8B1A1A"  },
    "Llena":      { bg:"#E3F2FC", color:"#1A4A7A"  },
    "Parcial":    { bg:"#FFF4E0", color:"#8B5E00"  },
    "Libre":      { bg:"#FDE8E8", color:"#8B1A1A"  },
  };
  const s = map[status] || { bg:"#F3F4F6", color:"#6B7280" };
  return (
    <span style={{
      display:"inline-block", fontSize:9, padding:"2px 8px",
      borderRadius:20, fontWeight:500, background:s.bg, color:s.color,
    }}>{status}</span>
  );
};

const rolPill = (rol) => {
  const map = {
    "Administrador": { bg:"#E3F2FC", color:"#1A4A7A" },
    "Operador":      { bg:"#FFF4E0", color:"#8B5E00"  },
    "Solo lectura":  { bg:"#E5F4EB", color:"#1A5C35"  },
  };
  const s = map[rol] || { bg:"#F3F4F6", color:"#6B7280" };
  return (
    <span style={{
      padding:"2px 8px", borderRadius:20, fontSize:9,
      fontWeight:500, background:s.bg, color:s.color,
    }}>{rol}</span>
  );
};

// ─── Mini componentes ──────────────────────────────────────────────────────
function Avatar({ ini, cls, size = 28, fontSize = 10, src }) {
  const ac = avatarColors[cls] || avatarColors.av1;
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background: src ? "transparent" : ac.bg,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize, fontWeight:500, color:ac.color,
      flexShrink:0, overflow:"hidden",
    }}>
      {src
        ? <img src={src} alt={ini} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        : ini
      }
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{
      background: accent ? C.navyD : C.white,
      border:`1px solid ${accent ? C.navyD : C.beigeB}`,
      borderRadius:10, padding:"12px 14px",
    }}>
      <div style={{ fontSize:10, color: accent ? "rgba(255,255,255,0.5)" : C.mu, marginBottom:3 }}>{label}</div>
      <div style={{ fontSize:20, fontWeight:500, color: accent ? "#fff" : C.td }}>{value}</div>
      {sub && <div style={{ fontSize:9, color: accent ? C.sky : C.skyM, marginTop:2 }}>{sub}</div>}
    </div>
  );
}

function TableCard({ title, count, children, filters }) {
  return (
    <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden", marginBottom:14 }}>
      <div style={{ padding:"10px 14px", borderBottom:`1px solid ${C.beigeB}`, display:"flex", alignItems:"center", gap:7 }}>
        <span style={{ fontSize:12, fontWeight:500, color:C.td }}>{title}</span>
        {count && (
          <span style={{ fontSize:9, background:C.skyL, color:C.skyM, padding:"2px 7px", borderRadius:20, fontWeight:500 }}>{count}</span>
        )}
        {filters && (
          <div style={{ marginLeft:"auto", display:"flex", gap:5 }}>
            {filters.map((f, i) => (
              <span key={i} style={{
                fontSize:10, padding:"3px 9px", borderRadius:6,
                border:`1px solid ${C.beigeB}`,
                background: i === 0 ? C.navyD : C.beige,
                color: i === 0 ? "#fff" : C.mu,
                cursor:"pointer",
              }}>{f}</span>
            ))}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

function BarRow({ label, pct }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4 }}>
      <span style={{ fontSize:10, color:C.mu, width:75 }}>{label}</span>
      <div style={{ flex:1, height:5, background:C.beigeD, borderRadius:3, overflow:"hidden" }}>
        <div style={{ width:`${pct}%`, height:"100%", borderRadius:3, background:C.navy }} />
      </div>
      <span style={{ fontSize:10, color:C.td, fontWeight:500, minWidth:30, textAlign:"right" }}>{pct}%</span>
    </div>
  );
}

function Toggle({ on }) {
  return (
    <div style={{
      width:36, height:20, background: on ? C.navy : C.beigeB,
      borderRadius:10, display:"flex", alignItems:"center", padding:2, cursor:"pointer",
    }}>
      <div style={{
        width:16, height:16, background:"#fff", borderRadius:"50%",
        marginLeft: on ? "auto" : 0, transition:"margin 0.15s",
      }} />
    </div>
  );
}

// ─── MÓDULOS ────────────────────────────────────────────────────────────────

function ModuloInvitados() {
  return (
    <div>
      <div style={{ fontSize:10, fontWeight:500, color:C.mu, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:12 }}>
        Gestión de asistentes
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Total invitados" value="148" sub="15 mesas" accent />
        <StatCard label="Confirmados"     value="93"  sub="63%" />
        <StatCard label="Pendientes"      value="38"  sub="26%" />
        <StatCard label="No asisten"      value="17"  sub="11%" />
      </div>

      <TableCard title="Listado de invitados" count="148 invitados" filters={["Todos","Confirmado","Pendiente","No asiste"]}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.beige }}>
              {["Nombre","Mesa","Acompañantes","Menú","Estado","Acciones"].map(h => (
                <th key={h} style={{ fontSize:9, fontWeight:500, color:C.mu, textTransform:"uppercase", letterSpacing:"0.06em", textAlign:"left", padding:"8px 12px", borderBottom:`1px solid ${C.beigeB}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVITADOS.map(inv => (
              <tr key={inv.id} style={{ borderBottom:`1px solid ${C.beigeB}` }}>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <Avatar ini={inv.ini} cls={inv.cls} size={24} />
                    {inv.nombre}
                  </div>
                </td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{inv.mesa}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{inv.acomp}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{inv.menu}</td>
                <td style={{ padding:"9px 12px" }}>{statusBadge(inv.status)}</td>
                <td style={{ padding:"9px 12px" }}>
                  <div style={{ display:"flex", gap:2 }}>
                    {["✏️","👁️","🗑️"].map((ic, i) => (
                      <button key={i} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, padding:"2px 4px", borderRadius:5 }}>{ic}</button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>

      <div style={{ display:"flex", gap:10, marginBottom:14 }}>
        <div style={{ flex:"0 0 200px", background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"12px 14px" }}>
          <div style={{ fontSize:11, fontWeight:500, color:C.td, marginBottom:9 }}>Respuestas RSVP</div>
          <BarRow label="Confirmados" pct={63} />
          <BarRow label="Pendientes"  pct={26} />
          <BarRow label="No asisten"  pct={11} />
        </div>
        <div style={{ flex:1, background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"12px 14px" }}>
          <div style={{ fontSize:11, fontWeight:500, color:C.td, marginBottom:9 }}>Invitaciones recientes</div>
          {[
            { ini:"AL", cls:"av1", nombre:"Ana Lechuga",   mesa:"Mesa 2",     status:"Confirmado" },
            { ini:"RP", cls:"av2", nombre:"Raúl Ponce",    mesa:"Por asignar", status:"Pendiente"  },
            { ini:"MV", cls:"av3", nombre:"Miriam Vargas", mesa:"Mesa 9",     status:"Confirmado" },
            { ini:"HN", cls:"av1", nombre:"Hugo Nieto",    mesa:"Mesa 4",     status:"Pendiente"  },
          ].map((r, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:7, padding:"5px 0", borderBottom: i < 3 ? `1px solid ${C.beigeB}` : "none" }}>
              <Avatar ini={r.ini} cls={r.cls} size={22} />
              <span style={{ fontSize:11, color:C.td, flex:1 }}>{r.nombre}</span>
              <span style={{ fontSize:10, color:C.mu }}>{r.mesa}</span>
              {statusBadge(r.status)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModuloMesas() {
  const mesaStyle = (s) => ({
    background: s === "llena" ? C.navyD : s === "parcial" ? C.skyL : C.beige,
    border: `1px solid ${s === "llena" ? C.navy : s === "parcial" ? C.skyM : C.beigeB}`,
    borderRadius:10, padding:"10px 8px", textAlign:"center", cursor:"pointer",
  });
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Total mesas"  value="18"  sub="Capacidad: 200" accent />
        <StatCard label="Llenas"       value="9"   sub="50%" />
        <StatCard label="Parciales"    value="6"   sub="33%" />
        <StatCard label="Libres"       value="3"   sub="17%" />
      </div>

      <TableCard title="Mapa de mesas">
        <div style={{ padding:14 }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8, marginBottom:14 }}>
            {MESAS.map(m => (
              <div key={m.id} style={mesaStyle(m.status)}>
                <div style={{ fontSize:10, fontWeight:500, color: m.status === "llena" ? "#fff" : m.status === "parcial" ? C.navy : C.mu }}>
                  Mesa {m.id}
                </div>
                <div style={{ fontSize:9, marginTop:2, color: m.status === "llena" ? C.sky : m.status === "parcial" ? C.skyM : C.mu }}>
                  {m.ocu}/{m.cap}
                </div>
              </div>
            ))}
          </div>
        </div>
      </TableCard>

      <TableCard title="Detalle de mesas" count="18 mesas">
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.beige }}>
              {["Mesa","Tipo","Cap.","Ocupados","Estado","Acciones"].map(h => (
                <th key={h} style={{ fontSize:9, fontWeight:500, color:C.mu, textTransform:"uppercase", textAlign:"left", padding:"8px 12px", borderBottom:`1px solid ${C.beigeB}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MESAS.slice(0,5).map(m => (
              <tr key={m.id} style={{ borderBottom:`1px solid ${C.beigeB}` }}>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>Mesa {m.id}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{m.tipo}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{m.cap}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{m.ocu}</td>
                <td style={{ padding:"9px 12px" }}>{statusBadge(m.status === "llena" ? "Llena" : m.status === "parcial" ? "Parcial" : "Libre")}</td>
                <td style={{ padding:"9px 12px" }}>
                  <div style={{ display:"flex", gap:2 }}>
                    {["✏️","👁️"].map((ic, i) => (
                      <button key={i} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, padding:"2px 4px" }}>{ic}</button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
    </div>
  );
}

function ModuloCatalogo() {
  return (
    <div>
      <div style={{ fontSize:10, fontWeight:500, color:C.mu, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:12 }}>Categorías principales</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:14 }}>
        {PRODUCTOS_CAT.map((pc, i) => (
          <div key={i} style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:12, textAlign:"center" }}>
            <div style={{ fontSize:22, color:C.navy, marginBottom:6 }}>{pc.icon}</div>
            <div style={{ fontSize:11, fontWeight:500, color:C.td }}>{pc.name}</div>
            <div style={{ fontSize:10, color:C.mu, marginTop:2 }}>{pc.count} productos</div>
          </div>
        ))}
      </div>
      <TableCard title="Catálogo de productos" count="226 artículos" filters={["Todos","Disponible","Agotado"]}>
        <div style={{ padding:12 }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
            {PRODUCTOS.map((p, i) => (
              <div key={i} style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden" }}>
                <div style={{ width:"100%", height:80, background:C.beigeD, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>{p.emoji}</div>
                <div style={{ padding:"10px 12px" }}>
                  <div style={{ fontSize:11, fontWeight:500, color:C.td, marginBottom:3 }}>{p.name}</div>
                  <div style={{ fontSize:9, color:C.mu, marginBottom:5 }}>{p.cat}</div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ fontSize:13, fontWeight:500, color:C.navy }}>{fmt(p.price)}</div>
                    {statusBadge(p.stock)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </TableCard>
    </div>
  );
}

function ModuloPedidos() {
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Total pedidos"   value="87"       sub="↑ 12 nuevos" accent />
        <StatCard label="Completados"     value="61"       sub="70.1%" />
        <StatCard label="En proceso"      value="14"       sub="16.1%" />
        <StatCard label="Total recaudado" value="$142,380" sub="Este mes" />
      </div>
      <TableCard title="Pedidos recientes" count="87 pedidos" filters={["Todos","Pendiente","Enviado","Entregado"]}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.beige }}>
              {["# Pedido","Cliente","Producto","Fecha","Monto","Estado","Ver"].map(h => (
                <th key={h} style={{ fontSize:9, fontWeight:500, color:C.mu, textTransform:"uppercase", textAlign:"left", padding:"8px 12px", borderBottom:`1px solid ${C.beigeB}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PEDIDOS.map(p => (
              <tr key={p.id} style={{ borderBottom:`1px solid ${C.beigeB}` }}>
                <td style={{ padding:"9px 12px", fontSize:12, fontWeight:500, color:C.navy }}>{p.id}</td>
                <td style={{ padding:"9px 12px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <Avatar ini={p.ini} cls={p.cls} size={24} />
                    <span style={{ fontSize:11, color:C.td }}>{p.cliente}</span>
                  </div>
                </td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{p.producto}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.td }}>{p.fecha}</td>
                <td style={{ padding:"9px 12px", fontSize:11, fontWeight:500, color:C.td }}>{fmt(p.monto)}</td>
                <td style={{ padding:"9px 12px" }}>{statusBadge(p.status)}</td>
                <td style={{ padding:"9px 12px" }}>
                  <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:14 }}>👁️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <div style={{ display:"flex", gap:10 }}>
        <div style={{ flex:1, background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"12px 14px" }}>
          <div style={{ fontSize:11, fontWeight:500, color:C.td, marginBottom:9 }}>Métodos de pago</div>
          <BarRow label="Tarjeta"  pct={58} />
          <BarRow label="SPEI"     pct={28} />
          <BarRow label="OXXO Pay" pct={14} />
        </div>
        <div style={{ flex:1, background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"12px 14px" }}>
          <div style={{ fontSize:11, fontWeight:500, color:C.td, marginBottom:9 }}>Tiendas más populares</div>
          <BarRow label="Liverpool"  pct={44} />
          <BarRow label="El Palacio" pct={30} />
          <BarRow label="Walmart"    pct={26} />
        </div>
      </div>
    </div>
  );
}

function ModuloReportes() {
  const meses = [
    { m:"Ene", v:36, k:"$18k" }, { m:"Feb", v:48, k:"$24k" },
    { m:"Mar", v:38, k:"$19k" }, { m:"Abr", v:62, k:"$31k" },
    { m:"May", v:56, k:"$28k" }, { m:"Jun", v:44, k:"$22k" },
  ];
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Total recaudado"     value="$142,380" sub="↑ 8% vs. anterior" accent />
        <StatCard label="Regalos entregados"  value="61"       sub="70.1% completados" />
        <StatCard label="Visitas al link"     value="1,248"    sub="Esta semana" />
        <StatCard label="Tasa de conversión"  value="6.9%"     sub="Visitas → compra" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
        <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:14 }}>
          <div style={{ fontSize:12, fontWeight:500, color:C.td, marginBottom:12 }}>Ventas por mes (MXN)</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
            {meses.map((m, i) => (
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{ fontSize:9, fontWeight:500, color:C.td }}>{m.k}</div>
                <div style={{ width:"100%", background: i === 5 ? C.skyM : C.navyD, borderRadius:"4px 4px 0 0", height:m.v }} />
                <div style={{ fontSize:9, color:C.mu }}>{m.m}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:14 }}>
          <div style={{ fontSize:12, fontWeight:500, color:C.td, marginBottom:12 }}>Confirmaciones de asistencia</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
            {[
              { s:"Sem 1", v:44, n:22 }, { s:"Sem 2", v:60, n:30 },
              { s:"Sem 3", v:52, n:26 }, { s:"Sem 4", v:30, n:15 },
            ].map((s, i) => (
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{ fontSize:9, fontWeight:500, color:C.td }}>{s.n}</div>
                <div style={{ width:"100%", background: i === 3 ? C.skyM : C.navyD, borderRadius:"4px 4px 0 0", height:s.v }} />
                <div style={{ fontSize:9, color:C.mu }}>{s.s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuloConfig() {
  const opciones = [
    { icon:"📋", title:"Nombre del evento", sub:"XV Años de Valeria Morales", control:"input", val:"XV Años de Valeria Morales" },
    { icon:"📅", title:"Fecha del evento",  sub:"14 de septiembre de 2026",   control:"input", val:"2026-09-14" },
    { icon:"📍", title:"Lugar del evento",  sub:"Salón Versalles, CDMX",      control:"input", val:"Salón Versalles, CDMX" },
    { icon:"🔔", title:"Notificaciones push", sub:"Alertas de nuevas confirmaciones", control:"toggle", on:true  },
    { icon:"📧", title:"Resumen por email",   sub:"Reporte diario a las 8:00 AM",     control:"toggle", on:true  },
    { icon:"🔒", title:"Perfil público",       sub:"La mesa es visible para invitados", control:"toggle", on:false },
  ];
  return (
    <div>
      <div style={{ fontSize:10, fontWeight:500, color:C.mu, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:12 }}>Configuración del evento</div>
      <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden", marginBottom:14 }}>
        {opciones.map((op, i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", borderBottom: i < opciones.length - 1 ? `1px solid ${C.beigeB}` : "none" }}>
            <span style={{ fontSize:18, flexShrink:0 }}>{op.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight:500, color:C.td }}>{op.title}</div>
              <div style={{ fontSize:10, color:C.mu }}>{op.sub}</div>
            </div>
            <div style={{ marginLeft:"auto" }}>
              {op.control === "toggle"
                ? <Toggle on={op.on} />
                : <input defaultValue={op.val} style={{ background:C.beige, border:`1px solid ${C.beigeB}`, borderRadius:6, padding:"4px 9px", fontSize:11, color:C.td, width:130 }} />
              }
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize:10, fontWeight:500, color:C.mu, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:12 }}>Zona de peligro</div>
      <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px" }}>
          <span style={{ fontSize:18, color:"#C0392B" }}>🗑️</span>
          <div>
            <div style={{ fontSize:12, fontWeight:500, color:"#C0392B" }}>Eliminar evento</div>
            <div style={{ fontSize:10, color:C.mu }}>Esta acción no se puede deshacer</div>
          </div>
          <button style={{ marginLeft:"auto", background:"#C0392B", color:"#fff", border:"none", padding:"6px 14px", borderRadius:8, fontSize:11, fontWeight:500, cursor:"pointer" }}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}

function ModuloSeguridad() {
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Usuarios activos"   value="5"         sub="2 en línea ahora" accent />
        <StatCard label="Último acceso"      value="Hoy 10:24" sub="Admin principal" />
        <StatCard label="Intentos fallidos"  value="0"         sub="Últimas 24h" />
      </div>
      <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden", marginBottom:10 }}>
        <div style={{ padding:"12px 14px", borderBottom:`1px solid ${C.beigeB}`, display:"flex", alignItems:"center", gap:9 }}>
          <span style={{ fontSize:16, color:C.skyM }}>👥</span>
          <div>
            <div style={{ fontSize:12, fontWeight:500, color:C.td }}>Usuarios del sistema</div>
            <div style={{ fontSize:10, color:C.mu }}>5 cuentas registradas</div>
          </div>
          <button style={{ marginLeft:"auto", background:C.navyD, color:"#fff", border:"none", padding:"6px 14px", borderRadius:8, fontSize:11, fontWeight:500, cursor:"pointer", display:"flex", alignItems:"center", gap:5 }}>
            ➕ Nuevo usuario
          </button>
        </div>
        <div style={{ padding:"10px 14px" }}>
          {USUARIOS_SISTEMA.map((u, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom: i < USUARIOS_SISTEMA.length - 1 ? `1px solid ${C.beigeB}` : "none" }}>
              <Avatar ini={u.ini} cls={u.cls} size={26} fontSize={9} />
              <span style={{ fontSize:11, color:C.td, flex:1 }}>{u.nombre}</span>
              {rolPill(u.rol)}
              <span style={{ fontSize:10, color: u.online ? C.skyM : C.mu, marginLeft:"auto" }}>
                {u.online ? "● En línea" : u.tiempo}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden" }}>
        <div style={{ padding:"12px 14px", borderBottom:`1px solid ${C.beigeB}`, display:"flex", alignItems:"center", gap:9 }}>
          <span style={{ fontSize:16, color:C.skyM }}>🔐</span>
          <div>
            <div style={{ fontSize:12, fontWeight:500, color:C.td }}>Registro de actividad</div>
            <div style={{ fontSize:10, color:C.mu }}>Últimas acciones</div>
          </div>
        </div>
        <div style={{ padding:"10px 14px" }}>
          {LOG_ACTIVIDAD.map((l, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom: i < LOG_ACTIVIDAD.length - 1 ? `1px solid ${C.beigeB}` : "none" }}>
              <span style={{ fontSize:14 }}>{l.icon}</span>
              <span style={{ fontSize:11, color:C.td, flex:1 }}>{l.texto}</span>
              <span style={{ fontSize:10, color:C.mu, marginLeft:"auto" }}>{l.tiempo}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MÓDULO DE PERFIL ──────────────────────────────────────────────────────
function ModuloPerfil({ userProfile, onUpdateProfile }) {
  const fileInputRef = useRef(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ ...userProfile });
  const [preview, setPreview] = useState(userProfile.photo || null);

  const handlePhotoClick = () => fileInputRef.current?.click();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      setForm(prev => ({ ...prev, photo: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onUpdateProfile(form);
    setEditMode(false);
  };

  const handleCancel = () => {
    setForm({ ...userProfile });
    setPreview(userProfile.photo || null);
    setEditMode(false);
  };

  const inputStyle = (disabled) => ({
    width:"100%", padding:"9px 12px",
    border:`1.5px solid ${disabled ? C.beigeB : C.skyM}`,
    borderRadius:8, fontSize:12, color:C.td,
    background: disabled ? C.beige : C.white,
    outline:"none", boxSizing:"border-box",
    cursor: disabled ? "default" : "text",
  });

  const ROLES_COLOR = {
    "Administrador": { bg:"#E3F2FC", color:"#1A4A7A" },
    "Anfitrión":     { bg:"#E5F4EB", color:"#1A5C35" },
    "Invitado":      { bg:"#FFF4E0", color:"#8B5E00" },
  };
  const roleStyle = ROLES_COLOR[form.rol] || ROLES_COLOR["Administrador"];

  return (
    <div>
      {/* Hero de perfil */}
      <div style={{
        background:`linear-gradient(135deg, ${C.navyD} 0%, ${C.navy} 60%, ${C.skyM} 100%)`,
        borderRadius:14, padding:"28px 24px", marginBottom:16,
        display:"flex", alignItems:"center", gap:24, position:"relative",
      }}>
        {/* Foto de perfil */}
        <div style={{ position:"relative", flexShrink:0 }}>
          <div style={{
            width:88, height:88, borderRadius:"50%",
            border:`3px solid ${C.sky}`,
            overflow:"hidden",
            display:"flex", alignItems:"center", justifyContent:"center",
            background: preview ? "transparent" : C.skyM,
            fontSize:32, fontWeight:700, color:"#fff",
          }}>
            {preview
              ? <img src={preview} alt="Foto de perfil" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              : form.nombre.charAt(0).toUpperCase()
            }
          </div>
          <button
            onClick={handlePhotoClick}
            title="Cambiar foto"
            style={{
              position:"absolute", bottom:0, right:0,
              width:26, height:26, borderRadius:"50%",
              background:C.sky, border:`2px solid ${C.navyD}`,
              display:"flex", alignItems:"center", justifyContent:"center",
              cursor:"pointer", fontSize:12,
            }}
          >📷</button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display:"none" }}
            onChange={handlePhotoChange}
          />
        </div>

        {/* Info principal */}
        <div style={{ flex:1 }}>
          <div style={{ fontSize:22, fontWeight:700, color:"#fff", marginBottom:4 }}>{form.nombre}</div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
            <span style={{
              padding:"3px 10px", borderRadius:20, fontSize:10, fontWeight:600,
              background: roleStyle.bg, color: roleStyle.color,
            }}>{form.rol}</span>
            <span style={{ fontSize:11, color:"rgba(255,255,255,0.6)" }}>{form.email}</span>
          </div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)" }}>
            Miembro desde {form.desde} · Último acceso: Hoy 10:24
          </div>
        </div>

        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            style={{
              background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)",
              color:"#fff", padding:"8px 16px", borderRadius:8,
              fontSize:12, fontWeight:500, cursor:"pointer",
              backdropFilter:"blur(4px)",
            }}
          >✏️ Editar perfil</button>
        ) : (
          <div style={{ display:"flex", gap:8 }}>
            <button
              onClick={handleSave}
              style={{ background:C.sky, border:"none", color:C.navyD, padding:"8px 16px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }}
            >✓ Guardar</button>
            <button
              onClick={handleCancel}
              style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.25)", color:"#fff", padding:"8px 16px", borderRadius:8, fontSize:12, cursor:"pointer" }}
            >Cancelar</button>
          </div>
        )}
      </div>

      {/* Formulario */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        {/* Datos personales */}
        <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"16px 18px" }}>
          <div style={{ fontSize:12, fontWeight:600, color:C.td, marginBottom:14, paddingBottom:8, borderBottom:`1px solid ${C.beigeB}` }}>
            👤 Datos personales
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[
              { key:"nombre",    label:"Nombre completo"    },
              { key:"email",     label:"Correo electrónico" },
              { key:"telefono",  label:"Teléfono"           },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize:10, fontWeight:600, color:C.mu, textTransform:"uppercase", letterSpacing:"0.04em", display:"block", marginBottom:4 }}>{f.label}</label>
                <input
                  disabled={!editMode}
                  value={form[f.key]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  style={inputStyle(!editMode)}
                />
              </div>
            ))}
            <div>
              <label style={{ fontSize:10, fontWeight:600, color:C.mu, textTransform:"uppercase", letterSpacing:"0.04em", display:"block", marginBottom:4 }}>Rol en el evento</label>
              {editMode ? (
                <select
                  value={form.rol}
                  onChange={e => setForm(prev => ({ ...prev, rol: e.target.value }))}
                  style={{ ...inputStyle(false), cursor:"pointer" }}
                >
                  {["Administrador","Anfitrión","Invitado"].map(r => <option key={r}>{r}</option>)}
                </select>
              ) : (
                <input disabled value={form.rol} style={inputStyle(true)} />
              )}
            </div>
          </div>
        </div>

        {/* Seguridad y foto */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {/* Cambiar foto */}
          <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"16px 18px" }}>
            <div style={{ fontSize:12, fontWeight:600, color:C.td, marginBottom:14, paddingBottom:8, borderBottom:`1px solid ${C.beigeB}` }}>
              📷 Foto de perfil
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{
                width:60, height:60, borderRadius:"50%",
                border:`2px solid ${C.beigeB}`, overflow:"hidden",
                display:"flex", alignItems:"center", justifyContent:"center",
                background: preview ? "transparent" : C.skyL, fontSize:22, color:C.skyM,
              }}>
                {preview
                  ? <img src={preview} alt="preview" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  : form.nombre.charAt(0).toUpperCase()
                }
              </div>
              <div style={{ flex:1 }}>
                <button
                  onClick={handlePhotoClick}
                  style={{
                    display:"block", width:"100%", marginBottom:6,
                    background:C.navyD, color:"#fff", border:"none",
                    padding:"8px 0", borderRadius:8, fontSize:12, fontWeight:500, cursor:"pointer",
                  }}
                >📤 Subir nueva foto</button>
                {preview && (
                  <button
                    onClick={() => { setPreview(null); setForm(prev => ({ ...prev, photo: null })); }}
                    style={{
                      display:"block", width:"100%",
                      background:"#FDE8E8", color:"#8B1A1A", border:"none",
                      padding:"6px 0", borderRadius:8, fontSize:11, cursor:"pointer",
                    }}
                  >🗑️ Eliminar foto</button>
                )}
                <p style={{ fontSize:10, color:C.mu, marginTop:6 }}>JPG, PNG — máx. 5 MB</p>
              </div>
            </div>
          </div>

          {/* Contraseña */}
          <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, padding:"16px 18px" }}>
            <div style={{ fontSize:12, fontWeight:600, color:C.td, marginBottom:14, paddingBottom:8, borderBottom:`1px solid ${C.beigeB}` }}>
              🔐 Seguridad
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <div>
                <label style={{ fontSize:10, fontWeight:600, color:C.mu, textTransform:"uppercase", letterSpacing:"0.04em", display:"block", marginBottom:4 }}>Contraseña actual</label>
                <input type="password" placeholder="••••••••" disabled={!editMode} style={inputStyle(!editMode)} />
              </div>
              {editMode && (
                <>
                  <div>
                    <label style={{ fontSize:10, fontWeight:600, color:C.mu, textTransform:"uppercase", letterSpacing:"0.04em", display:"block", marginBottom:4 }}>Nueva contraseña</label>
                    <input type="password" placeholder="••••••••" style={inputStyle(false)} />
                  </div>
                  <div>
                    <label style={{ fontSize:10, fontWeight:600, color:C.mu, textTransform:"uppercase", letterSpacing:"0.04em", display:"block", marginBottom:4 }}>Confirmar contraseña</label>
                    <input type="password" placeholder="••••••••" style={inputStyle(false)} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Preferencias */}
      <div style={{ background:C.white, border:`1px solid ${C.beigeB}`, borderRadius:10, overflow:"hidden" }}>
        <div style={{ padding:"12px 14px", borderBottom:`1px solid ${C.beigeB}` }}>
          <div style={{ fontSize:12, fontWeight:600, color:C.td }}>🔔 Preferencias de notificaciones</div>
        </div>
        {[
          { label:"Nuevas confirmaciones de asistencia", sub:"Cuando un invitado responde al RSVP",    on:true  },
          { label:"Nuevas compras en la mesa de regalos", sub:"Cuando se realiza un pedido",           on:true  },
          { label:"Resumen diario por correo",            sub:"Reporte a las 8:00 AM",                 on:false },
          { label:"Alertas de seguridad",                 sub:"Intentos de acceso no autorizados",     on:true  },
        ].map((pref, i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", borderBottom: i < 3 ? `1px solid ${C.beigeB}` : "none" }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight:500, color:C.td }}>{pref.label}</div>
              <div style={{ fontSize:10, color:C.mu }}>{pref.sub}</div>
            </div>
            <Toggle on={pref.on} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Configuración de módulos del menú ─────────────────────────────────────
const MENU_ITEMS = [
  { id:"invitados", label:"Invitados",         icon:"👥", badge:148,  section:"Gestión"   },
  { id:"mesas",     label:"Mesas",             icon:"🪑", badge:null, section:"Gestión"   },
  { id:"catalogo",  label:"Catálogo",          icon:"📦", badge:null, section:"Gestión"   },
  { id:"pedidos",   label:"Compras y pedidos", icon:"🛒", badge:12,   section:"Comercial" },
  { id:"reportes",  label:"Reportes",          icon:"📊", badge:null, section:"Comercial" },
  { id:"config",    label:"Configuración",     icon:"⚙️", badge:null, section:"Sistema"   },
  { id:"seguridad", label:"Seguridad",         icon:"🛡️", badge:null, section:"Sistema"   },
  { id:"perfil",    label:"Mi perfil",         icon:"👤", badge:null, section:"Sistema"   },
];

const PAGE_TITLES = {
  invitados: "Gestión de invitados",
  mesas:     "Gestión de mesas",
  catalogo:  "Catálogo de productos",
  pedidos:   "Compras y pedidos",
  reportes:  "Reportes y estadísticas",
  config:    "Configuración del sistema",
  seguridad: "Seguridad y soporte",
  perfil:    "Mi perfil",
};

// ─── COMPONENTE PRINCIPAL ──────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("invitados");
  const [search, setSearch] = useState("");
  const [userProfile, setUserProfile] = useState({
    nombre:   "Admin Principal",
    email:    "admin@accelebraciones.mx",
    telefono: "55 1234 5678",
    rol:      "Administrador",
    desde:    "enero 2025",
    photo:    null,
  });

  const sidebarStyle = {
    width: 210, background: C.navyD,
    display:"flex", flexDirection:"column", flexShrink:0,
    fontFamily:"'Outfit', 'Nunito', sans-serif",
  };

  const sections = [...new Set(MENU_ITEMS.map(m => m.section))];

  return (
    <div style={{
      display:"flex", minHeight:"100vh",
      fontFamily:"'Outfit', 'Nunito', system-ui, sans-serif",
      background:C.beige, color:C.td,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* ── SIDEBAR ── */}
      <aside style={sidebarStyle}>
        {/* Logo */}
        <div style={{ padding:"18px 16px 14px", borderBottom:`1px solid rgba(255,255,255,0.08)` }}>
          <div style={{ fontSize:14, fontWeight:500, color:"#fff" }}>AC Celebraciones</div>
          <div style={{ fontSize:10, color:C.sky, marginTop:2 }}>Panel de administración</div>
        </div>

        {/* Navegación */}
        <nav style={{ flex:1, paddingTop:4 }}>
          {sections.map(sec => (
            <div key={sec}>
              <div style={{ padding:"10px 0 3px 16px", fontSize:9, fontWeight:500, color:"rgba(255,255,255,0.28)", letterSpacing:"0.08em", textTransform:"uppercase" }}>
                {sec}
              </div>
              {MENU_ITEMS.filter(m => m.section === sec).map(item => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  style={{
                    display:"flex", alignItems:"center", gap:9, padding:"8px 16px",
                    width:"100%", background:"none", border:"none",
                    borderLeft: activePage === item.id ? `3px solid ${C.sky}` : "3px solid transparent",
                    background: activePage === item.id ? `rgba(123,191,234,0.18)` : "none",
                    color: activePage === item.id ? C.sky : "rgba(255,255,255,0.6)",
                    fontSize:12, cursor:"pointer", textAlign:"left",
                    transition:"all 0.12s",
                  }}
                >
                  <span style={{ fontSize:14, flexShrink:0 }}>{item.icon}</span>
                  <span style={{ flex:1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      background:C.skyM, color:"#fff",
                      fontSize:9, padding:"1px 6px", borderRadius:20, fontWeight:500,
                    }}>{item.badge}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Usuario en sidebar */}
        <div
          onClick={() => setActivePage("perfil")}
          style={{
            borderTop:`1px solid rgba(255,255,255,0.08)`, padding:"12px 16px",
            display:"flex", alignItems:"center", gap:9, cursor:"pointer",
          }}
        >
          <div style={{
            width:28, height:28, borderRadius:"50%",
            background: userProfile.photo ? "transparent" : C.skyM,
            overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:10, fontWeight:500, color:"#fff", flexShrink:0,
          }}>
            {userProfile.photo
              ? <img src={userProfile.photo} alt="avatar" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              : userProfile.nombre.charAt(0)
            }
          </div>
          <div>
            <div style={{ fontSize:11, color:"#fff", fontWeight:500 }}>{userProfile.nombre}</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.38)" }}>{userProfile.rol}</div>
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        {/* Topbar */}
        <div style={{
          background:C.white, borderBottom:`1px solid ${C.beigeB}`,
          padding:"0 20px", height:50, display:"flex", alignItems:"center", gap:10, flexShrink:0,
        }}>
          <div style={{ fontSize:15, fontWeight:500, color:C.td }}>{PAGE_TITLES[activePage]}</div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:5, background:C.beige, border:`1px solid ${C.beigeB}`, borderRadius:8, padding:"5px 10px", fontSize:11, color:C.mu, width:160 }}>
              <span>🔍</span>
              <span>{search || "Buscar..."}</span>
            </div>
            <button style={{
              background:C.navyD, color:"#fff", border:"none",
              padding:"6px 14px", borderRadius:8, fontSize:11, fontWeight:500,
              cursor:"pointer", display:"flex", alignItems:"center", gap:5,
            }}>
              ➕ {activePage === "invitados" ? "Agregar invitado" :
                   activePage === "mesas" ? "Nueva mesa" :
                   activePage === "catalogo" ? "Agregar producto" :
                   activePage === "pedidos" ? "Nuevo pedido" :
                   activePage === "reportes" ? "Exportar reporte" :
                   activePage === "seguridad" ? "Nuevo usuario" :
                   activePage === "config" ? "Guardar cambios" : "Editar perfil"}
            </button>
          </div>
        </div>

        {/* Contenido */}
        <div style={{ flex:1, padding:"18px 20px", overflowY:"auto" }}>
          {activePage === "invitados" && <ModuloInvitados />}
          {activePage === "mesas"     && <ModuloMesas />}
          {activePage === "catalogo"  && <ModuloCatalogo />}
          {activePage === "pedidos"   && <ModuloPedidos />}
          {activePage === "reportes"  && <ModuloReportes />}
          {activePage === "config"    && <ModuloConfig />}
          {activePage === "seguridad" && <ModuloSeguridad />}
          {activePage === "perfil"    && (
            <ModuloPerfil
              userProfile={userProfile}
              onUpdateProfile={(updated) => setUserProfile(updated)}
            />
          )}
        </div>
      </main>
    </div>
  );
}