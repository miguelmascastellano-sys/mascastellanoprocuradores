import ServicioLanding from "@/components/ServicioLanding";

const PoderParaPleitosProcurador = () => (
  <ServicioLanding
    badge="Poder para pleitos"
    h1="Poder para pleitos al procurador: notaría o apud acta"
    heroSubtitulo="¿Su abogado le ha pedido un poder para pleitos y no sabe dónde ni cómo otorgarlo? Le explicamos las dos vías, notaría o apud acta, y coordinamos con su abogado y con el Tribunal para que el procurador pueda personarse sin retrasos. Llame al 644 206 106."
    intro="Para que un procurador le represente en un procedimiento hace falta un poder. Es un trámite sencillo, pero un poder mal otorgado o presentado tarde puede frenar la personación. En esta página le explicamos cómo funciona y qué hacemos nosotros en cada caso."
    sections={[
      {
        h2: "Qué es el poder para pleitos y para qué sirve",
        paragraphs: [
          "Es el documento por el que la parte confiere su representación al procurador. El poder general para pleitos faculta al procurador para realizar, en nombre de su poderdante, los actos procesales comprendidos de ordinario en la tramitación del proceso (art. 25 LEC). Algunos actos exigen un poder especial, por lo que conviene revisar su alcance con el abogado antes de otorgarlo."
        ],
      },
      {
        h2: "Las vías para otorgarlo: notaría o apud acta",
        paragraphs: [
          "El artículo 24 de la Ley de Enjuiciamiento Civil regula cómo se confiere el poder al procurador. En la práctica hay tres formas:"
        ],
        bullets: [
          "Ante notario, mediante escritura pública. Puede otorgarse en la notaría que más le convenga, no hace falta que sea la del lugar del procedimiento.",
          "Apud acta, por comparecencia personal ante el letrado de la Administración de Justicia de una oficina judicial.",
          "Apud acta electrónica, por comparecencia electrónica en la sede judicial correspondiente."
        ],
      },
      {
        h2: "Cuándo hay que presentarlo",
        paragraphs: [
          "La copia del poder notarial se acompaña al primer escrito que presenta el procurador (art. 24.2 LEC). Si se opta por el apud acta, el otorgamiento debe hacerse al mismo tiempo que ese primer escrito, o acreditarse que ya consta inscrito en el archivo electrónico de apoderamientos apud acta de las oficinas judiciales.",
          "Por eso conviene decidir la vía antes de que el abogado prepare la demanda o la contestación: un defecto en la representación se evita mucho mejor que se corrige."
        ],
      },
      {
        h2: "Qué hacemos nosotros",
        paragraphs: [
          "Le indicamos qué tipo de poder necesita para su procedimiento, le facilitamos el texto para que lo lleve a su notaría y, cuando nos llega la copia, la presentamos con el primer escrito. Si prefiere el apud acta, lo coordinamos con su abogado y con el Tribunal.",
          "Atendemos por teléfono y correo electrónico, de modo que puede resolverlo todo sin desplazarse hasta nuestro despacho."
        ],
      },
      {
        h2: "¿Y la representación en una notaría?",
        paragraphs: [
          "La representación procesal del procurador se ejerce ante los juzgados y tribunales. Los expedientes que se tramitan ante notario, regulados en el Título VII de la Ley del Notariado, no exigen procurador. Si necesita que otra persona firme por usted en una notaría, eso se hace con un poder notarial a favor de quien usted elija. Podemos orientarle sobre el poder que necesita para un procedimiento judicial, que es lo que sí corresponde a un procurador. Si prefiere ir acompañado a la notaría, ofrecemos un servicio de acompañamiento a notarías en Dénia."
        ],
      },
      {
        h2: "Honorarios",
        paragraphs: [
          "Los derechos del procurador se rigen por el arancel vigente. Antes de aceptar el encargo le damos un presupuesto por escrito. El coste del poder notarial lo fija la notaría, que le informará al solicitarlo."
        ],
      },
    ]}
    faqs={[
      { q: "¿Puedo dar el poder en la notaría de mi ciudad si el procedimiento es en otra provincia?", a: "Sí. El poder notarial puede otorgarse en la notaría que más le convenga. Después se presenta una copia ante el Tribunal con el primer escrito del procurador." },
      { q: "¿Qué es el apud acta?", a: "Es el otorgamiento del poder mediante comparecencia ante el letrado de la Administración de Justicia de una oficina judicial, en persona o por vía electrónica en la sede judicial. No requiere escritura notarial." },
      { q: "¿Qué diferencia hay entre poder general y poder especial?", a: "El poder general para pleitos cubre los actos procesales habituales del procedimiento (art. 25 LEC). Algunos actos requieren un poder especial. Su abogado y nosotros revisamos qué necesita en su caso." },
      { q: "¿Existe la representación procesal en una notaría?", a: "La representación procesal del procurador se ejerce ante los juzgados y tribunales. Los expedientes ante notario no exigen procurador. Para firmar por usted en una notaría se utiliza un poder notarial a favor de la persona que usted elija." },
      { q: "¿Pueden acompañarme a la notaría?", a: "Sí, en las notarías de Dénia: ofrecemos un servicio de acompañamiento a notarías. Para otras localidades, le indicamos qué poder necesita, le facilitamos el texto y coordinamos con su abogado la presentación de la copia ante el Tribunal." },
      { q: "¿Cuánto cuesta otorgar el poder?", a: "El coste del poder notarial lo fija la notaría ante la que se otorga, que le informará al solicitarlo. Nosotros le damos antes de empezar un presupuesto por escrito de nuestros derechos." },
    ]}
    faqClose="Si su abogado le ha pedido un poder para pleitos y quiere resolverlo sin errores, llame al 644 206 106 o escriba por WhatsApp y le decimos qué necesita."
    seoTitle="Poder para pleitos a procurador | Notaría y apud acta"
    seoDescription="Cómo dar poder para pleitos a su procurador: escritura notarial o apud acta, cuándo presentarlo y qué necesita. Llame al 644 206 106."
    canonical="https://mascastellanoprocuradores.com/poder-para-pleitos-procurador"
    schemaName="Poder para pleitos al procurador — Más Castellano"
    schemaDescription="Información y coordinación del poder para pleitos otorgado al procurador, ante notario o apud acta, para procedimientos judiciales."
    related={[
      { label: "Servicios de procurador", path: "/servicios" },
      { label: "Procurador en Alicante", path: "/procurador-alicante" },
      { label: "Acompañamiento a notarías en Dénia", path: "/representacion-y-acompanamiento-en-notarias" },
      { label: "Procurador nacional", path: "/procurador-nacional-espana" }
    ]}
  />
);

export default PoderParaPleitosProcurador;
