import { Scale, FileText, Building, BookOpen, RefreshCw, Clock, MapPin, ArrowRight, ShieldCheck, Bell } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ScrollReveal from "@/components/ScrollReveal";
import SeoHead from "@/components/SeoHead";

const zones = [
              {
                ciudad: "Alicante",
                path: "/procurador-alicante",
                partido: "Partido Judicial de Alicante",
                desc: "Representación procesal en los Juzgados de Alicante capital. Civil, mercantil, penal y contencioso-administrativo, con presentación telemática y diligenciamiento presencial diario.",
              },
              {
                ciudad: "Benidorm",
                path: "/procurador-benidorm",
                partido: "Partido Judicial de Benidorm",
                desc: "Tramitación ágil ante el Tribunal de Instancia de Benidorm, con experiencia en procedimientos vinculados al sector turístico, arrendamientos urbanos y ejecuciones hipotecarias en la Marina Baixa.",
              },
              {
                ciudad: "Dénia",
                path: "/procurador-denia",
                partido: "Partido Judicial de Dénia",
                desc: "Procura especializada en el Tribunal de Instancia de Dénia. Gestión de asuntos civiles, sucesorios y de familia en la comarca de la Marina Alta, con coordinación directa con el letrado director.",
              },
              {
                ciudad: "Gandía",
                path: "/procurador-gandia",
                partido: "Partido Judicial de Gandía",
                desc: "Impulso de ejecuciones, embargos, lanzamientos y subastas judiciales electrónicas ante el Tribunal de Instancia de Gandía, con coordinación directa con el Registro de la Propiedad.",
              }
];

const compromisos = [
  { icon: ShieldCheck, title: "Seguimiento continuo de plazos", desc: "Vigilancia continua de vencimientos procesales para evitar cualquier preclusión." },
              { icon: FileText, title: "Gestión Integral LexNet", desc: "Presentación telemática y trazabilidad inmediata de cada notificación recibida." },
              { icon: Bell, title: "Reporte de Estado Inmediato", desc: "Traslado en el día al letrado de toda resolución y vicisitud procesal relevante." },
];

const services = [
  {
    icon: MapPin,
    title: "Acompañamiento a notarías en Dénia",
    summary: "El procurador le acompaña en la firma, en lugar de ir con un abogado o un representante.",
    details: "Servicio independiente de la representación procesal: le acompañamos a la notaría de Dénia durante la firma y, si el documento afecta a un procedimiento judicial, nos ocupamos después de presentarlo.",
  },
  {
    icon: Scale,
    title: "Representación Procesal",
    summary: "Representación técnica ante Juzgados y Tribunales de todos los órdenes jurisdiccionales.",
    details: "Comparecemos en nombre y representación de las partes ante Juzgados y Tribunales de todos los órdenes jurisdiccionales, asegurando su personación conforme a Derecho y la correcta constitución de la relación jurídico-procesal.",
  },
  {
    icon: FileText,
    title: "Gestión Integral de Expedientes",
    summary: "Seguimiento completo de cada procedimiento hasta su conclusión.",
    details: "Asumimos el seguimiento de cada procedimiento desde la admisión a trámite hasta su conclusión por sentencia firme o resolución equivalente, verificando el estado de las actuaciones y el impulso procesal de oficio o a instancia de parte.",
  },
  {
    icon: Clock,
    title: "Control de Plazos y Señalamientos",
    summary: "Control riguroso de plazos procesales perentorios e improrrogables.",
    details: "Llevamos un control riguroso de los plazos procesales —perentorios e improrrogables— y de los señalamientos de vistas, audiencias previas, comparecencias y demás actuaciones sujetas a término, previniendo cualquier situación de preclusión o indefensión.",
  },
  {
    icon: Building,
    title: "Presentación y Diligenciamiento de Escritos",
    summary: "Presentación telemática vía LexNET y presencial de escritos y demandas.",
    details: "Efectuamos la presentación de escritos, demandas, recursos y documentos tanto por vía telemática —a través de LexNET— como de forma presencial cuando la naturaleza del trámite lo requiera, acreditando su recepción en tiempo y forma.",
  },
  {
    icon: BookOpen,
    title: "Coordinación con los Letrados",
    summary: "Comunicación directa y fluida con el abogado director de cada asunto.",
    details: "Mantenemos comunicación directa y fluida con el abogado director de cada asunto, dando traslado inmediato de las resoluciones judiciales notificadas y de cualquier circunstancia relevante para el ejercicio del derecho de defensa.",
  },
];

const Servicios = () => {
  return (
    <>
      <SeoHead
        title="Servicios de Procurador | Más Castellano"
        description="Servicios profesionales de procurador: representación procesal, gestión LexNET, control de plazos, presentación de escritos y sustituciones en toda España."
        canonical="https://mascastellanoprocuradores.com/servicios"
      />
      {/* Hero */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="w-12 h-px bg-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Soluciones procesales integrales con la máxima profesionalidad y dedicación.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-primary font-semibold">
              <MapPin className="h-5 w-5" />
              <span>Cobertura en todos los partidos judiciales de España</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sustituciones highlight */}
      <section className="py-16 bg-primary/5 border-y border-primary/20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal>
            <RefreshCw className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              Sustituciones Procesales
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Realizamos sustituciones de otros procuradores en vistas, comparecencias, audiencias y demás actuaciones que requieran presencia profesional, garantizando el previo estudio del asunto y la debida coordinación con el compañero sustituido y con el letrado interviniente.
            </p>
            <div className="inline-flex items-center gap-2 text-primary font-semibold">
              <MapPin className="h-4 w-4" />
              Disponibilidad en todos los partidos judiciales de España
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.06}>
                <AccordionItem
                  value={`service-${i}`}
                  className={`border rounded-lg px-6 ${
                    s.highlighted
                      ? "bg-primary/5 border-primary/50"
                      : "bg-card border-border data-[state=open]:border-primary/50"
                  }`}
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      <s.icon className="h-8 w-8 text-primary shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                          {s.highlighted && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-sans">
                              Destacado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{s.summary}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6 pl-12">
                    {s.details}
                  </AccordionContent>
                </AccordionItem>
              </ScrollReveal>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      {/* Cobertura territorial (movido desde la portada) */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Cobertura territorial</h2>
              <div className="w-12 h-px bg-gold mx-auto mt-6" />
              <p className="text-muted-foreground font-light leading-relaxed mt-6">
                Actuamos en todos los partidos judiciales de España: de forma directa y diaria en Alicante, Benidorm, Dénia y Gandía, y con una red de colaboradores en el resto. Un único interlocutor y una factura unificada para sus expedientes.
              </p>
              <Link to="/procurador-nacional-espana" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold hover:underline">
                <ArrowRight className="h-3.5 w-3.5" />
                Ver procura nacional
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {zones.map((z, i) => (
              <ScrollReveal key={z.ciudad} delay={i * 0.06}>
                <Link to={z.path} className="group block h-full bg-background hover:bg-muted/50 transition-colors p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="h-5 w-5 text-gold" strokeWidth={1.5} />
                    <span className="text-[11px] font-sans font-semibold tracking-[0.35em] uppercase text-muted-foreground">{z.partido}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3 leading-tight">Procurador en {z.ciudad}</h3>
                  <p className="text-sm leading-relaxed font-light text-muted-foreground mb-6">{z.desc}</p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-foreground group-hover:text-gold transition-colors">
                    Ver página de {z.ciudad}
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compromiso (movido desde la portada) */}
      <section className="py-20 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Compromiso en cada expediente</h2>
              <div className="w-12 h-px bg-gold mx-auto mt-6" />
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {compromisos.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.07}>
                <div className="bg-background p-10 h-full text-center">
                  <b.icon className="h-9 w-9 text-gold mx-auto mb-6" strokeWidth={1.5} />
                  <h3 className="font-serif text-lg font-semibold mb-3 text-foreground">{b.title}</h3>
                  <p className="text-sm leading-relaxed font-light text-muted-foreground">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <ScrollReveal>
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
              ¿Necesita alguno de nuestros servicios?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              No dude en contactarnos. Le atenderemos de forma personalizada y sin compromiso.
            </p>
            <a
              href="/contacto"
              className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Solicitar Información
            </a>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
};

export default Servicios;
