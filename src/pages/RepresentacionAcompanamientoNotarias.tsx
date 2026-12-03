import ServicioLanding from "@/components/ServicioLanding";

const RepresentacionAcompanamientoNotarias = () => (
  <ServicioLanding
    badge="Notarías y procedimiento judicial"
    h1="Representación y acompañamiento en notarías: qué puede hacer un procurador"
    heroSubtitulo="¿Busca a alguien que le represente o le acompañe en una notaría? Le explicamos con claridad qué puede hacer un procurador, qué se resuelve con un poder notarial y en qué trámites relacionados con un procedimiento judicial sí podemos ayudarle. Llame al 644 206 106."
    intro="La representación procesal del procurador se ejerce ante los juzgados y tribunales, no en la notaría. Pero notaría y procedimiento judicial se cruzan más de lo que parece: el poder para pleitos, las actas de requerimiento o los documentos que después se aportan al juzgado. Esta guía explica qué ocurre en cada caso."
    sections={[
      {
        h2: "¿Quién puede representarme en una notaría?",
        paragraphs: [
          "Si no puede acudir a una notaría, puede otorgar un poder notarial a una persona de su confianza para que firme en su nombre. Esa persona actúa como apoderado, dentro de las facultades que usted le haya dado en el poder. No hace falta que sea procurador ni abogado.",
          "Conviene que el poder describa con precisión el acto que se autoriza. El notario le orientará sobre su redacción."
        ],
      },
      {
        h2: "¿Y los expedientes que se tramitan ante notario?",
        paragraphs: [
          "Algunos expedientes de jurisdicción voluntaria se tramitan ante notario y están regulados en el Título VII de la Ley del Notariado. En general, en ellos no se exige procurador. Si va a iniciar uno, consulte con el notario si necesita la asistencia de abogado en su caso."
        ],
      },
      {
        h2: "Dónde sí interviene el procurador en relación con una notaría",
        paragraphs: [
          "Estos son los puntos en los que notaría y procedimiento judicial se encuentran y en los que podemos ayudarle:"
        ],
        bullets: [
          "El poder para pleitos otorgado ante notario, que habilita al procurador para representarle en el procedimiento (art. 24 LEC). Le indicamos qué poder necesita y presentamos la copia ante el Tribunal.",
          "El acta notarial de requerimiento de pago. En determinadas ejecuciones se puede acompañar a la demanda ejecutiva un acta notarial que acredite que se requirió de pago al deudor al menos diez días antes, y entonces no se practica el requerimiento judicial (art. 581.2 LEC). El acta la otorga el notario; nosotros presentamos después la demanda y la documentación.",
          "Los documentos notariales que se aportan al procedimiento, como escrituras, actas o poderes. Nos encargamos de su presentación electrónica junto con la demanda o el escrito que corresponda."
        ],
      },
      {
        h2: "¿Acompañan a los clientes a la notaría?",
        paragraphs: [
          "No. Atendemos por teléfono y correo electrónico y no acompañamos presencialmente a los clientes a la notaría. Si necesita que alguien le acompañe a firmar, lo habitual es acudir con su abogado o con la persona a la que haya dado poder.",
          "Lo que sí hacemos es indicarle qué documento necesita para el procedimiento y coordinar con su abogado su presentación ante el juzgado, en Alicante, Benidorm, Dénia, Gandía o en cualquier otro partido judicial de España."
        ],
      },
    ]}
    faqs={[
      { q: "¿Un procurador puede representarme en una notaría?", a: "La representación procesal del procurador se ejerce ante los juzgados y tribunales. En una notaría puede actuar en su nombre cualquier persona a la que usted otorgue un poder suficiente. Podemos orientarle sobre el poder que necesita para un procedimiento judicial." },
      { q: "¿Ofrecen servicio de acompañamiento a notarías?", a: "No. Atendemos por teléfono y correo electrónico y no acompañamos presencialmente a los clientes a la notaría." },
      { q: "¿Qué es un poder para pleitos?", a: "Es el documento por el que la parte confiere su representación al procurador. Puede otorgarse ante notario o apud acta ante el letrado de la Administración de Justicia (art. 24 LEC). Lo explicamos con detalle en nuestra página sobre el poder para pleitos." },
      { q: "¿Para qué sirve un acta notarial de requerimiento de pago?", a: "En determinadas ejecuciones se puede acompañar a la demanda ejecutiva un acta notarial que acredite que se requirió de pago al deudor al menos diez días antes. En ese caso no se practica el requerimiento judicial de pago (art. 581.2 LEC)." },
      { q: "¿Los expedientes ante notario requieren procurador?", a: "En general no. Los expedientes ante notario están regulados en el Título VII de la Ley del Notariado y no exigen procurador." },
      { q: "¿Puedo otorgar el poder para pleitos en cualquier notaría?", a: "Sí. El poder notarial puede otorgarse en la notaría que más le convenga. Después se presenta una copia ante el Tribunal con el primer escrito del procurador." },
    ]}
    faqClose="Si necesita un poder para pleitos o tiene dudas sobre la documentación notarial de su procedimiento, llame al 644 206 106 o escriba por WhatsApp."
    seoTitle="Representación y acompañamiento en notarías | Procurador"
    seoDescription="¿Un procurador puede representarle o acompañarle en una notaría? Qué es posible, qué no y qué sí hacemos: poder para pleitos y actas notariales."
    canonical="https://mascastellanoprocuradores.com/representacion-y-acompanamiento-en-notarias"
    schemaName="Representación y acompañamiento en notarías — Más Castellano"
    schemaDescription="Guía sobre la relación entre notaría y procedimiento judicial: poder para pleitos, actas notariales de requerimiento y documentos que se aportan al juzgado."
    related={[
      { label: "Poder para pleitos al procurador", path: "/poder-para-pleitos-procurador" },
      { label: "Ejecuciones judiciales", path: "/procurador-ejecuciones-judiciales" },
      { label: "Servicios de procurador", path: "/servicios" }
    ]}
  />
);

export default RepresentacionAcompanamientoNotarias;
