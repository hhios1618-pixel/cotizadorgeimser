"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type ServicioPersonalizado = {
  id: string;
  nombre: string;
  costo: number;
};

type ServicioCatalogo = {
  id: string;
  categoria: string;
  nombre: string;
  descripcion?: string;
  tipo: "unitario" | "paquete";
  unidad?: string;
  costo: number;
  precioSugerido: number;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `svc-${Math.random().toString(36).slice(2, 10)}`;
};

type AnimatedNumberProps = {
  value: number;
  formatter: (value: number) => string;
};

function AnimatedNumber({ value, formatter }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);

  useEffect(() => {
    const startValue = previousValueRef.current;
    const delta = value - startValue;
    const duration = 600;
    let animationFrame: number;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }

      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = easeOutCubic(progress);
      setDisplayValue(startValue + delta * eased);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        previousValueRef.current = value;
        setDisplayValue(value);
      }
    };

    animationFrame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return <span>{formatter(displayValue)}</span>;
}

const catalogoServicios: ServicioCatalogo[] = [
  {
    id: "cc-inbound-agent",
    categoria: "Contact Center",
    nombre: "Operación inbound por agente (mensual)",
    descripcion: "Agente dedicado omnicanal con KPI alineados a CX.",
    tipo: "unitario",
    unidad: "por agente",
    costo: 550_000,
    precioSugerido: 820_000,
  },
  {
    id: "cc-outbound-agent",
    categoria: "Contact Center",
    nombre: "Operación outbound por agente (mensual)",
    descripcion: "Gestión de campañas comerciales con reportes diarios.",
    tipo: "unitario",
    unidad: "por agente",
    costo: 580_000,
    precioSugerido: 860_000,
  },
  {
    id: "cc-supervisor",
    categoria: "Contact Center",
    nombre: "Supervisor dedicado (mensual)",
    descripcion: "Liderazgo operacional, control de turnos y coaching.",
    tipo: "unitario",
    unidad: "por supervisor",
    costo: 950_000,
    precioSugerido: 1_350_000,
  },
  {
    id: "cc-celula-10",
    categoria: "Contact Center",
    nombre: "Célula contact center 10 agentes",
    descripcion: "Paquete llave en mano con 10 agentes + supervisor.",
    tipo: "paquete",
    costo: 5_800_000,
    precioSugerido: 8_900_000,
  },
  {
    id: "bot-chat-ia",
    categoria: "Automatización & Bots",
    nombre: "Diseño y despliegue chatbot IA",
    descripcion: "Conversaciones entrenadas con NLU multicanal.",
    tipo: "paquete",
    costo: 1_200_000,
    precioSugerido: 1_950_000,
  },
  {
    id: "bot-whatsapp-campania",
    categoria: "Automatización & Bots",
    nombre: "Flujo automatizado WhatsApp",
    descripcion: "Campañas transaccionales con seguimiento de métricas.",
    tipo: "unitario",
    unidad: "por campaña",
    costo: 420_000,
    precioSugerido: 680_000,
  },
  {
    id: "tech-licencia-omnicanal",
    categoria: "Tecnología & Integraciones",
    nombre: "Licencia plataforma omnicanal",
    descripcion: "Suite voz, chat, redes y reporting enterprise.",
    tipo: "unitario",
    unidad: "por usuario",
    costo: 120_000,
    precioSugerido: 210_000,
  },
  {
    id: "tech-integracion-api",
    categoria: "Tecnología & Integraciones",
    nombre: "Integración CRM/API",
    descripcion: "Conexión con sistemas legados y orquestación de datos.",
    tipo: "paquete",
    costo: 1_800_000,
    precioSugerido: 2_750_000,
  },
  {
    id: "consultoria-cx-sprint",
    categoria: "Consultoría & Proyectos",
    nombre: "Consultoría experiencia de clientes",
    descripcion: "Sprint de 4 semanas con mapa de journey prioritario.",
    tipo: "paquete",
    costo: 900_000,
    precioSugerido: 1_450_000,
  },
  {
    id: "consultoria-pmo",
    categoria: "Consultoría & Proyectos",
    nombre: "Project management office (mensual)",
    descripcion: "PM dedicado para seguimiento táctico y estratégico.",
    tipo: "unitario",
    unidad: "por mes",
    costo: 1_050_000,
    precioSugerido: 1_600_000,
  },
  {
    id: "gestion-mesa-ayuda",
    categoria: "Servicios gestionados",
    nombre: "Mesa de ayuda 24/7",
    descripcion: "Soporte nivel 1 con escalamiento dirigido.",
    tipo: "unitario",
    unidad: "por operador",
    costo: 480_000,
    precioSugerido: 720_000,
  },
  {
    id: "gestion-qa-analytics",
    categoria: "Servicios gestionados",
    nombre: "Monitoreo QA & analytics",
    descripcion: "Evaluaciones de calidad y reporting ejecutivo.",
    tipo: "unitario",
    unidad: "por analista",
    costo: 350_000,
    precioSugerido: 560_000,
  },
];

export default function CotizadorEditable() {
  const [tipo, setTipo] = useState("Servicio");

  const [duracionMeses, setDuracionMeses] = useState(3);
  const [descuentoLargoPlazo, setDescuentoLargoPlazo] = useState(0);

  const [arriendo, setArriendo] = useState(2_000_000);
  const [ejecutivo, setEjecutivo] = useState(900_000);
  const [analista, setAnalista] = useState(1_200_000);
  const [supervisor, setSupervisor] = useState(1_500_000);
  const [posicion, setPosicion] = useState(350_000);

  const [siptel, setSiptel] = useState(500_000);
  const [vocalcom, setVocalcom] = useState(400_000);
  const [neotel, setNeotel] = useState(300_000);
  const [broker, setBroker] = useState(200_000);

  const [serviciosPersonalizados, setServiciosPersonalizados] = useState<ServicioPersonalizado[]>([]);
  const [nuevoServicio, setNuevoServicio] = useState("");
  const [costoServicio, setCostoServicio] = useState(0);

  const [margen, setMargen] = useState(30);
  const [usdRate, setUsdRate] = useState(950);
  const [ufRate, setUfRate] = useState(38_000);

  const [seleccionCatalogo, setSeleccionCatalogo] = useState<Record<string, { activo: boolean; cantidad: number }>>(() => {
    const inicial: Record<string, { activo: boolean; cantidad: number }> = {};
    catalogoServicios.forEach((servicio) => {
      inicial[servicio.id] = {
        activo: false,
        cantidad: servicio.tipo === "unitario" ? 1 : 1,
      };
    });
    return inicial;
  });

  const catalogoCategorias = useMemo(
    () => Array.from(new Set(catalogoServicios.map((servicio) => servicio.categoria))),
    []
  );

  const [categoriaActiva, setCategoriaActiva] = useState(() => catalogoServicios[0]?.categoria ?? "");

  useEffect(() => {
    if (!catalogoCategorias.length) {
      return;
    }
    if (!categoriaActiva || !catalogoCategorias.includes(categoriaActiva)) {
      setCategoriaActiva(catalogoCategorias[0]);
    }
  }, [catalogoCategorias, categoriaActiva]);

  const itemsCategoriaActiva = useMemo(() => {
    if (!categoriaActiva) {
      return catalogoServicios;
    }
    return catalogoServicios.filter((servicio) => servicio.categoria === categoriaActiva);
  }, [categoriaActiva]);

  const serviciosCatalogoActivos = useMemo(
    () => catalogoServicios.filter((servicio) => seleccionCatalogo[servicio.id]?.activo),
    [seleccionCatalogo]
  );

  const costosCatalogo = useMemo(() => {
    return serviciosCatalogoActivos.reduce((total, servicio) => {
      const seleccion = seleccionCatalogo[servicio.id];
      const cantidad = servicio.tipo === "unitario" ? Math.max(seleccion?.cantidad ?? 1, 1) : 1;
      return total + servicio.costo * cantidad;
    }, 0);
  }, [serviciosCatalogoActivos, seleccionCatalogo]);

  const precioCatalogoReferencial = useMemo(() => {
    return serviciosCatalogoActivos.reduce((total, servicio) => {
      const seleccion = seleccionCatalogo[servicio.id];
      const cantidad = servicio.tipo === "unitario" ? Math.max(seleccion?.cantidad ?? 1, 1) : 1;
      return total + servicio.precioSugerido * cantidad;
    }, 0);
  }, [serviciosCatalogoActivos, seleccionCatalogo]);

  const agregarServicioPersonalizado = () => {
    if (nuevoServicio.trim() && costoServicio > 0) {
      setServiciosPersonalizados((prev) => [
        ...prev,
        { id: createId(), nombre: nuevoServicio.trim(), costo: costoServicio },
      ]);
      setNuevoServicio("");
      setCostoServicio(0);
    }
  };

  const eliminarServicioPersonalizado = (id: string) => {
    setServiciosPersonalizados((prev) => prev.filter((servicio) => servicio.id !== id));
  };

  const costosPersonalizados = serviciosPersonalizados.reduce(
    (total, servicio) => total + servicio.costo,
    0
  );

  const costosDirectos = arriendo + ejecutivo + analista + supervisor + posicion;
  const costosPartners = siptel + vocalcom + neotel + broker;
  const costosPaquetes = costosCatalogo + costosPersonalizados;

  const subtotal = costosDirectos + costosPartners + costosPaquetes;
  const utilidad = (subtotal * margen) / 100;
  const precioVentaCLPBase = subtotal + utilidad;

  const aplicaDescuento = duracionMeses > 6 ? descuentoLargoPlazo : 0;
  const descuentoCLP = (precioVentaCLPBase * aplicaDescuento) / 100;
  const precioVentaCLP = precioVentaCLPBase - descuentoCLP;

  const precioVentaUSD = precioVentaCLP / usdRate;
  const precioVentaUF = precioVentaCLP / ufRate;
  const precioVentaUSDBase = precioVentaCLPBase / usdRate;
  const precioVentaUFBase = precioVentaCLPBase / ufRate;

  const formatCLP = (valor: number) => {
    const rounded = Math.round(valor);
    return `${rounded.toLocaleString("es-CL")} CLP`;
  };

  const formatUSD = (valor: number) =>
    `${valor.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;

  const formatUF = (valor: number) =>
    `${valor.toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} UF`;

  const toggleServicioCatalogo = (id: string) => {
    setSeleccionCatalogo((prev) => {
      const actual = prev[id];
      return {
        ...prev,
        [id]: {
          activo: !actual.activo,
          cantidad: actual.cantidad > 0 ? actual.cantidad : 1,
        },
      };
    });
  };

  const actualizarCantidadCatalogo = (id: string, cantidad: number) => {
    setSeleccionCatalogo((prev) => {
      const actual = prev[id];
      const nuevaCantidad = Number.isFinite(cantidad) && cantidad > 0 ? Math.round(cantidad) : 1;
      return {
        ...prev,
        [id]: {
          ...actual,
          cantidad: nuevaCantidad,
        },
      };
    });
  };

  const categoriaTitulo = categoriaActiva || "Catálogo Geimser";

  return (
    <div className="min-h-screen bg-transparent text-[#1A1A1A] px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <header className="space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[#9CA3AF]">
            Geimser
          </span>
          <h1 className="displayTitle leading-tight text-[#1A1A1A]">
            Cotizador corporativo Geimser
          </h1>
          <p className="max-w-3xl text-sm text-[#4B5563] md:text-base">
            Referencias estimadas: valida montos finales con el equipo comercial y considera ajustes
            contractuales, tributarios y de tipo de cambio antes de emitir una propuesta formal.
          </p>
        </header>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)]">
          <section className="space-y-6">
            <div className="card fadeIn">
              <div className="sectionHeader">
                <span className="bullet" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Configuración del proyecto</h2>
                  <p className="sectionSubtitle">
                    Selecciona el tipo de evaluación, duración estimada y descuentos habilitados.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="stackedLabel md:col-span-1">
                  <span>Tipo de evaluación</span>
                  <select
                    value={tipo}
                    onChange={(event) => setTipo(event.target.value)}
                    className="inputStyled text-base"
                  >
                    <option>Proyecto</option>
                    <option>Perfil</option>
                    <option>Servicio</option>
                  </select>
                </label>
                <label className="stackedLabel">
                  <span>Duración estimada (meses)</span>
                  <input
                    type="number"
                    min={1}
                    value={duracionMeses}
                    onChange={(event) => setDuracionMeses(Math.max(+event.target.value, 1))}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Descuento por compromiso (&gt; 6 meses)</span>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={descuentoLargoPlazo}
                    onChange={(event) => setDescuentoLargoPlazo(Math.max(Math.min(+event.target.value, 30), 0))}
                    className="inputStyled"
                    disabled={duracionMeses <= 6}
                  />
                </label>
              </div>
              {duracionMeses <= 6 && (
                <p className="mt-3 text-xs text-[#6B7280]">
                  Los descuentos se activan automáticamente cuando la duración supera los 6 meses.
                </p>
              )}
            </div>

            <div className="card fadeIn">
              <div className="sectionHeader">
                <span className="bullet" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Costos directos</h2>
                  <p className="sectionSubtitle">Infraestructura y talento operacional.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="stackedLabel">
                  <span>Arriendo mensual</span>
                  <input
                    type="number"
                    value={arriendo}
                    onChange={(event) => setArriendo(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Ejecutivo call center</span>
                  <input
                    type="number"
                    value={ejecutivo}
                    onChange={(event) => setEjecutivo(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Analista call center</span>
                  <input
                    type="number"
                    value={analista}
                    onChange={(event) => setAnalista(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Supervisor call center</span>
                  <input
                    type="number"
                    value={supervisor}
                    onChange={(event) => setSupervisor(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel md:col-span-2">
                  <span>Posición completa</span>
                  <input
                    type="number"
                    value={posicion}
                    onChange={(event) => setPosicion(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
              </div>
            </div>

            <div className="card fadeIn">
              <div className="sectionHeader">
                <span className="bullet" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Partners estratégicos</h2>
                  <p className="sectionSubtitle">Servicios complementarios de soporte.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="stackedLabel">
                  <span>Siptel</span>
                  <input
                    type="number"
                    value={siptel}
                    onChange={(event) => setSiptel(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Vocalcom</span>
                  <input
                    type="number"
                    value={vocalcom}
                    onChange={(event) => setVocalcom(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Neotel</span>
                  <input
                    type="number"
                    value={neotel}
                    onChange={(event) => setNeotel(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Broker</span>
                  <input
                    type="number"
                    value={broker}
                    onChange={(event) => setBroker(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
              </div>
            </div>

            <div className="card fadeIn">
              <div className="sectionHeader">
                <span className="bullet" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Servicios / paquetes</h2>
                  <p className="sectionSubtitle">
                    Selecciona módulos del catálogo Geimser o añade propuestas personalizadas.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="catalogLayout">
                  <div className="catalogTabs" role="tablist" aria-label="Servicios Geimser">
                    {catalogoCategorias.map((categoria) => {
                      const activo = categoria === categoriaActiva;
                      return (
                        <button
                          key={categoria}
                          role="tab"
                          aria-selected={activo}
                          className={`catalogTab ${activo ? "active" : ""}`}
                          onClick={() => setCategoriaActiva(categoria)}
                        >
                          {categoria}
                        </button>
                      );
                    })}
                  </div>

                  <div className="catalogPanel" role="tabpanel">
                    <div className="catalogPanelHeader">
                      <div>
                        <h3>{categoriaTitulo}</h3>
                        <p>Paquetes y unidades recomendadas para esta línea.</p>
                      </div>
                      <span>{itemsCategoriaActiva.length} opciones</span>
                    </div>

                    <div className="catalogScroller">
                      {itemsCategoriaActiva.map((servicio) => {
                        const seleccion = seleccionCatalogo[servicio.id];
                        const activo = seleccion?.activo ?? false;
                        const cantidad = servicio.tipo === "unitario" ? seleccion?.cantidad ?? 1 : 1;
                        return (
                          <div
                            key={servicio.id}
                            className={`catalogItem ${activo ? "active" : ""}`}
                          >
                            <div className="catalogItemHeader">
                              <h4>{servicio.nombre}</h4>
                              <span className="catalogBadge">
                                {servicio.tipo === "unitario" ? "Unitario" : "Paquete"}
                              </span>
                            </div>
                            {servicio.descripcion && (
                              <p className="catalogDescription">{servicio.descripcion}</p>
                            )}
                            <dl className="catalogMeta">
                              <div>
                                <dt>Costo interno</dt>
                                <dd>{formatCLP(servicio.costo)}</dd>
                              </div>
                              <div>
                                <dt>Precio sugerido</dt>
                                <dd>{formatCLP(servicio.precioSugerido)}</dd>
                              </div>
                              {servicio.unidad && (
                                <div>
                                  <dt>Unidad</dt>
                                  <dd>{servicio.unidad}</dd>
                                </div>
                              )}
                            </dl>
                            <div className="catalogActions">
                              {servicio.tipo === "unitario" && (
                                <input
                                  type="number"
                                  min={1}
                                  value={cantidad}
                                  onChange={(event) =>
                                    actualizarCantidadCatalogo(servicio.id, +event.target.value)
                                  }
                                  className="inputStyled quantityInput"
                                  disabled={!activo}
                                />
                              )}
                              <button
                                type="button"
                                onClick={() => toggleServicioCatalogo(servicio.id)}
                                className={`catalogToggle ${activo ? "active" : ""}`}
                              >
                                {activo ? "Quitar" : "Añadir"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                      {itemsCategoriaActiva.length === 0 && (
                        <div className="catalogEmpty">No hay servicios disponibles en esta categoría.</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="catalogSummary">
                  <div>
                    <span>Costos catálogo seleccionados</span>
                    <strong>{formatCLP(costosCatalogo)}</strong>
                  </div>
                  <div>
                    <span>Precio sugerido catálogo</span>
                    <strong>{formatCLP(precioCatalogoReferencial)}</strong>
                  </div>
                </div>

                <div className="catalogDivider" />

                <div className="space-y-3">
                  <h3 className="catalogCustomTitle">Servicios personalizados</h3>
                  <div className="flex flex-col gap-3 md:flex-row">
                    <input
                      placeholder="Nombre servicio (ej: HR outsourcing)"
                      value={nuevoServicio}
                      onChange={(event) => setNuevoServicio(event.target.value)}
                      className="inputStyled flex-1"
                    />
                    <input
                      type="number"
                      placeholder="Costo CLP"
                      value={costoServicio}
                      onChange={(event) => setCostoServicio(+event.target.value)}
                      className="inputStyled md:w-52"
                    />
                    <button onClick={agregarServicioPersonalizado} className="btn">
                      Añadir
                    </button>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {serviciosPersonalizados.length === 0 && (
                      <li className="placeholderRow">
                        Aún no agregas servicios personalizados. Usa este espacio para propuestas
                        específicas del cliente.
                      </li>
                    )}
                    {serviciosPersonalizados.map((servicio) => (
                      <li key={servicio.id} className="serviceRow">
                        <div>
                          <p className="serviceRowTitle">{servicio.nombre}</p>
                          <span className="serviceRowCaption">Costo interno</span>
                        </div>
                        <div className="serviceRowActions">
                          <span>{formatCLP(servicio.costo)}</span>
                          <button
                            type="button"
                            onClick={() => eliminarServicioPersonalizado(servicio.id)}
                            className="removeAction"
                            aria-label={`Eliminar ${servicio.nombre}`}
                          >
                            ×
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <div className="card fadeIn">
              <div className="sectionHeader">
                <span className="bullet" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Parámetros financieros</h2>
                  <p className="sectionSubtitle">Ajusta margen objetivo y referencias.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="stackedLabel">
                  <span>Margen (%)</span>
                  <input
                    type="number"
                    value={margen}
                    onChange={(event) => setMargen(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Tipo de cambio USD</span>
                  <input
                    type="number"
                    value={usdRate}
                    onChange={(event) => setUsdRate(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
                <label className="stackedLabel">
                  <span>Valor UF (CLP)</span>
                  <input
                    type="number"
                    value={ufRate}
                    onChange={(event) => setUfRate(+event.target.value)}
                    className="inputStyled"
                  />
                </label>
              </div>
            </div>

            <div className="card fadeIn resultsCard xl:sticky xl:bottom-10">
              <div className="sectionHeader">
                <span className="bullet accent" aria-hidden />
                <div>
                  <h2 className="sectionTitle text-[#1A1A1A]">Resultados en tiempo real</h2>
                  <p className="sectionSubtitle">Visibilidad permanente para decisiones ágiles.</p>
                </div>
              </div>
              <ul className="space-y-4 text-sm font-semibold text-[#111827]">
                <li className="resultItem">
                  <span>Costos directos</span>
                  <AnimatedNumber value={costosDirectos} formatter={formatCLP} />
                </li>
                <li className="resultItem">
                  <span>Partners</span>
                  <AnimatedNumber value={costosPartners} formatter={formatCLP} />
                </li>
                <li className="resultItem">
                  <span>Servicios catálogo</span>
                  <AnimatedNumber value={costosCatalogo} formatter={formatCLP} />
                </li>
                <li className="resultItem">
                  <span>Servicios personalizados</span>
                  <AnimatedNumber value={costosPersonalizados} formatter={formatCLP} />
                </li>
                <li className="resultItem">
                  <span>Subtotal</span>
                  <AnimatedNumber value={subtotal} formatter={formatCLP} />
                </li>
                <li className="resultItem accentGreen">
                  <span>Utilidad</span>
                  <AnimatedNumber value={utilidad} formatter={formatCLP} />
                </li>
                {aplicaDescuento > 0 && (
                  <li className="resultItem accentPurple subtle">
                    <span>Descuento {aplicaDescuento}% ({duracionMeses} meses)</span>
                    <AnimatedNumber value={-descuentoCLP} formatter={formatCLP} />
                  </li>
                )}
                <li className="resultItem accentBlue">
                  <div>
                    <p className="labelSmall">Precio base sin descuento</p>
                    <span>CLP</span>
                  </div>
                  <AnimatedNumber value={precioVentaCLPBase} formatter={formatCLP} />
                </li>
                <li className="resultItem accentGreen">
                  <div>
                    <p className="labelSmall">Precio final</p>
                    <span>CLP</span>
                  </div>
                  <AnimatedNumber value={precioVentaCLP} formatter={formatCLP} />
                </li>
                <li className="resultItem accentGreen subtle">
                  <span>USD</span>
                  <AnimatedNumber value={precioVentaUSD} formatter={formatUSD} />
                </li>
                <li className="resultItem accentPurple subtle">
                  <span>UF</span>
                  <AnimatedNumber value={precioVentaUF} formatter={formatUF} />
                </li>
                <li className="resultItem subtle">
                  <span>Precio base USD</span>
                  <AnimatedNumber value={precioVentaUSDBase} formatter={formatUSD} />
                </li>
                <li className="resultItem subtle">
                  <span>Precio base UF</span>
                  <AnimatedNumber value={precioVentaUFBase} formatter={formatUF} />
                </li>
                <li className="resultItem subtle">
                  <span>Referencia catálogo</span>
                  <AnimatedNumber value={precioCatalogoReferencial} formatter={formatCLP} />
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
