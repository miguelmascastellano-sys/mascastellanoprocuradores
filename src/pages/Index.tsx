import { Link } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet";
import { Scale, FileText, MapPin, ArrowRight, RefreshCw, Clock, ChevronDown, Phone, CalendarCheck, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import FAQSection from "@/components/FAQSection";
import ActualidadSection from "@/components/ActualidadSection";
import SeoHead from "@/components/SeoHead";
import HomeQuickContact from "@/components/HomeQuickContact";
import { professional } from "@/data/professional";
import { coverageAreas } from "@/data/coverage";
import heroBg from "@/assets/hero-bg.jpg";

const HOME_FAQS = [
  {
    q: "¿Qué hace un procurador en Alicante y por qué lo necesito?",
    a: "El procurador es el profesional habilitado por el ICOPAL (Ilustre Colegio de Procuradores de Alicante) para representarle ante Juzgados y Tribunales de Alicante, Benidorm, Dénia y Gandía. Recibe las notificaciones por LexNET, presenta escritos, controla los plazos procesales y coordina la actuación con su abogado, evitando preclusiones e indefensión en cualquier procedimiento civil, mercantil, penal, contencioso o de familia.",
  },
  {
    q: "¿Lleva desahucios, ejecuciones hipotecarias y subastas judiciales?",
    a: "Sí. El despacho está especializado en desahucios por falta de pago y precario, ejecuciones judiciales —dinerarias e hipotecarias—, lanzamientos, embargos y subastas judiciales electrónicas en el portal del BOE. Se impulsa el procedimiento desde la demanda hasta la entrega de la posesión o adjudicación del bien, con coordinación directa con el Registro de la Propiedad.",
  },
  {
    q: "¿Ofrece cobertura nacional para despachos de fuera de Alicante?",
    a: "Sí. Se centraliza la procura de despachos con expedientes en toda España: un único interlocutor, facturación unificada y criterios procesales homogéneos en cualquier partido judicial, operando de forma nativa en LexNet, Avantius, e-Justícia y Adriano.",
  },
  {
    q: "¿Cómo se gestionan los plazos y las notificaciones por LexNET?",
    a: "Las notificaciones se reciben en tiempo real por LexNET, se trasladan al letrado director en el día y se cargan en un sistema interno de control de vencimientos con aviso preventivo 24 h antes, para evitar cualquier situación de preclusión procesal.",
  },
  {
    q: "¿Cuándo es obligatorio contratar un procurador?",
    a: "En muchos procedimientos judiciales la ley exige actuar mediante procurador, aunque hay excepciones según la jurisdicción, el tipo de asunto y la cuantía. Consulte su caso concreto con su abogado para saber si necesita representación procesal.",
  },
  {
    q: "¿Cuánto cuesta contratar un procurador?",
    a: "Depende del procedimiento y de las actuaciones necesarias. Solicite un presupuesto para su expediente antes de contratar; los honorarios se explicarán de forma clara y adaptada al asunto.",
  },
  {
    q: "¿Cómo se contrata a un procurador?",
    a: "Llame, escriba por WhatsApp o envíe el formulario con los datos básicos del procedimiento. Tras revisar el asunto, se concretarán presupuesto y pasos para conferir la representación procesal cuando sea necesaria.",
  },
];


const services = [
  {
    icon: Scale,
    title: "Desahucios",
    desc: "Desahucios por impago, precario y fin de contrato, hasta el lanzamiento y la entrega de la posesión.",
    links: [{ label: "Ver servicio", path: "/desahucios-alicante" }],
  },
  {
    icon: FileText,
    title: "Ejecuciones y embargos",
    desc: "Ejecuciones dinerarias e hipotecarias, requerimientos de pago y embargos.",
    links: [{ label: "Ver servicio", path: "/procurador-ejecuciones-judiciales" }, { label: "Gestión de carteras", path: "/gestionar-ejecuciones-con-procurador" }],
  },
  {
    icon: Scale,
    title: "Derecho bancario",
    desc: "Ejecuciones hipotecarias, monitorios y sucesión procesal tras cesión de crédito.",
    links: [{ label: "Ver servicio", path: "/procurador-derecho-bancario" }],
  },
  {
    icon: Clock,
    title: "Subastas judiciales",
    desc: "Subastas electrónicas del portal del BOE, desde la convocatoria hasta la adjudicación.",
    links: [{ label: "Ver servicio", path: "/subastas-judiciales-alicante" }],
  },
  {
    icon: Scale,
    title: "Ley de Segunda Oportunidad",
    desc: "Representación del deudor o del acreedor en el concurso de persona física.",
    links: [{ label: "Ver servicio", path: "/procurador-ley-segunda-oportunidad" }],
  },
  {
    icon: RefreshCw,
    title: "Procurador con cobertura nacional",
    desc: "Un único interlocutor para sus expedientes en toda España, con LexNet, Avantius, e-Justícia y Adriano.",
    links: [{ label: "Ver servicio", path: "/procurador-nacional-espana" }],
    highlighted: true,
  },
];

const Index = () => {
  return (
    <>
      <SeoHead
        title="Procurador de los Tribunales | Alicante, Benidorm y Dénia"
        description="Usted lleva el caso, nosotros el juzgado. Procurador de los Tribunales para abogados y despachos en la Comunidad Valenciana y toda España. ☎ 644 206 106."
        canonical="https://mascastellanoprocuradores.com/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Más Castellano Procurador",
          "alternateName": ["Mas Castellano Procurador", "Mas Castellano Procuradores"],
          "founder": { "@type": "Person", "name": "Miguel Mas Castellano" },
          "description": "Procurador especializado en gestión digital centralizada e impulso procesal masivo en LexNet, Avantius, e-Justícia y Adriano.",
          "url": "https://mascastellanoprocuradores.com/",
          "telephone": professional.phoneLink,
          "email": professional.email,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Plaça Jaume I, 23",
            "addressLocality": "Dénia",
            "addressRegion": "Alicante",
            "postalCode": "03700",
            "addressCountry": "ES"
          },
          "areaServed": coverageAreas,
          "knowsAbout": ["LexNet", "Avantius", "e-Justícia", "Adriano", "Procura Nacional", "Gestión de Carteras Masivas", "Preclusión Procesal"]
        })}</script>
      </Helmet>
      {/* Hero */}
      <section className="relative min-h-[72vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/85 via-foreground/70 to-foreground/90" />
        
        <div className="relative z-10 container mx-auto px-4 flex items-center justify-center text-center min-h-[72vh] py-24">
          <div className="max-w-[760px]">
            <ScrollReveal>
              <span className="inline-block text-[11px] font-sans font-semibold tracking-[0.35em] uppercase text-gold mb-8 border border-gold/30 px-5 py-2">
                Procurador de los Tribunales · ICOPAL
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.6rem] font-serif font-bold text-white mb-7 leading-[1.12] tracking-tight">
                Procurador de los Tribunales para abogados y despachos
              </h1>
              <p className="text-base md:text-lg text-white/70 mb-12 leading-relaxed max-w-[640px] mx-auto font-light">
                Usted lleva el caso; nosotros, el juzgado. Plazos y notificaciones bajo control, con sede en Dénia, presencia diaria en Alicante y Benidorm, actuación en toda la Comunidad Valenciana y cobertura nacional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-gold text-foreground hover:bg-gold/90 rounded-none">
                  <a href="tel:+34644206106">Llamar 644 206 106</a>
                </Button>
                <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-white text-foreground hover:bg-white/90 rounded-none">
                  <a href="https://wa.me/34644206106" target="_blank" rel="noopener noreferrer">WhatsApp Directo</a>
                </Button>
                <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-transparent border-2 border-white text-white hover:bg-white hover:text-foreground transition-all rounded-none">
                  <Link to="/contacto">Solicitar Consulta</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <ChevronDown className="h-5 w-5 text-white/40" />
        </div>
      </section>

      {/* Por qué trabajar con nosotros */}
      <section className="py-20 md:py-24 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Un procurador que le quita trabajo
              </h2>
              <div className="w-12 h-px bg-gold mx-auto mt-6" />
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border max-w-5xl mx-auto">
            {[
              {
                icon: Network,
                title: "Un solo procurador para toda España",
                desc: "Sede en Dénia y actuación directa en Alicante, Benidorm, Dénia y Gandía. En el resto de la Comunidad Valenciana y de España, a través de una red de colaboradores. Un interlocutor y una factura.",
                path: "/procurador-nacional-espana",
              },
              {
                icon: CalendarCheck,
                title: "Plazos y notificaciones al día",
                desc: "Recibimos las notificaciones por LexNET, se las trasladamos en el día y controlamos cada vencimiento.",
              },
              {
                icon: MapPin,
                title: "Presencia en los juzgados de Levante",
                desc: "Presencia diaria en los juzgados de Alicante, Benidorm, Dénia y Gandía.",
              },
            ].map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.07}>
                <div className="bg-background p-10 h-full">
                  <b.icon className="h-8 w-8 text-gold mb-6" strokeWidth={1.5} />
                  <h3 className="font-serif text-lg font-semibold mb-3 text-foreground">{b.title}</h3>
                  <p className="text-sm leading-relaxed font-light text-muted-foreground">{b.desc}</p>
                  {"path" in b && b.path && (
                    <Link to={b.path} className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-gold tracking-wider uppercase hover:underline">
                      <ArrowRight className="h-3.5 w-3.5" />
                      Ver cobertura nacional
                    </Link>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Servicios de procurador
              </h2>
              <div className="w-12 h-px bg-gold mx-auto mt-6" />
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.06}>
                <div
                  className={`p-10 transition-all group h-full ${
                    s.highlighted
                      ? "bg-foreground text-white"
                      : "bg-background hover:bg-muted/50"
                  }`}
                >
                  <s.icon className={`h-8 w-8 mb-6 ${s.highlighted ? "text-gold" : "text-foreground"}`} strokeWidth={1.5} />
                  <h3 className={`font-serif text-lg font-semibold mb-3 ${s.highlighted ? "text-white" : "text-foreground"}`}>{s.title}</h3>
                  <p className={`text-sm leading-relaxed font-light ${s.highlighted ? "text-white/60" : "text-muted-foreground"}`}>{s.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    {s.links.map((l) => (
                      <Link key={l.path} to={l.path} className="inline-flex items-center gap-2 text-xs font-semibold text-gold tracking-wider uppercase hover:underline">
                        <ArrowRight className="h-3.5 w-3.5" />
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/representacion-y-acompanamiento-en-notarias" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold hover:underline">
              Acompañamiento a notarías en Dénia
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/servicios" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-foreground hover:text-gold transition-colors">
              Ver todos los servicios y la cobertura territorial
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30 border-y border-border" aria-label="Datos profesionales">
        <div className="container mx-auto px-4 max-w-5xl grid gap-6 md:grid-cols-3 text-center md:text-left">
          <div><p className="text-xs uppercase font-semibold text-muted-foreground">Colegiación</p><p className="mt-2 font-serif font-semibold text-foreground">Nº {professional.collegeNumber} · ICOPAL</p><p className="text-sm text-muted-foreground">{professional.college}</p></div>
          <div><p className="text-xs uppercase font-semibold text-muted-foreground">Partidos judiciales</p><p className="mt-2 font-serif font-semibold text-foreground">{professional.judicialDistricts.join(" · ")}</p></div>
          {professional.experienceYears !== null && <div><p className="text-xs uppercase font-semibold text-muted-foreground">Trayectoria</p><p className="mt-2 font-serif font-semibold text-foreground">{professional.experienceYears} años de experiencia</p></div>}
        </div>
      </section>

      {/* Zonas */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Dónde actuamos a diario
              </h2>
              <div className="w-12 h-px bg-gold mx-auto mt-6" />
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border max-w-5xl mx-auto">
            {[
              { ciudad: "Alicante", path: "/procurador-alicante", desc: "Juzgados de Benalúa y Audiencia Provincial" },
              { ciudad: "Benidorm", path: "/procurador-benidorm", desc: "Tribunal de Instancia de Benidorm" },
              { ciudad: "Dénia", path: "/procurador-denia", desc: "Tribunal de Instancia de Dénia" },
              { ciudad: "Gandía", path: "/procurador-gandia", desc: "Tribunal de Instancia de Gandía" },
            ].map((z, i) => (
              <ScrollReveal key={z.ciudad} delay={i * 0.05}>
                <Link to={z.path} className="group block h-full bg-background hover:bg-muted/50 transition-colors p-8">
                  <MapPin className="h-5 w-5 text-gold mb-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">Procurador en {z.ciudad}</h3>
                  <p className="text-sm font-light text-muted-foreground mb-4">{z.desc}</p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-foreground group-hover:text-gold transition-colors">
                    Ver página
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground">
        <ScrollReveal>
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Hable hoy con el procurador
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mb-8" />
            <p className="text-white/60 mb-10 font-light leading-relaxed">
              Consulta inicial sin compromiso. Si se trata de un escrito urgente, llame directamente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-gold text-foreground hover:bg-gold/90 rounded-none">
                <a href="tel:+34644206106">Llamar 644 206 106</a>
              </Button>
              <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-white text-foreground hover:bg-white/90 rounded-none">
                <a href="https://wa.me/34644206106" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </Button>
              <Button asChild size="lg" className="text-sm font-semibold tracking-wide uppercase px-10 h-13 bg-transparent border-2 border-white text-white hover:bg-white hover:text-foreground transition-all rounded-none">
                <Link to="/contacto">Formulario</Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <FAQSection faqs={HOME_FAQS} />

      <HomeQuickContact />
      <ActualidadSection />
    </>

  );
};

export default Index;
