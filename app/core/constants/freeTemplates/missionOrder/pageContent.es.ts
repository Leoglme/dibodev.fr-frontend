import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BUSINESS_TRAVEL_TIME_SOURCE,
  LONG_DISTANCE_TRAVEL_SOURCE,
  MISSION_ACCIDENT_SOURCE,
  MISSION_ORDER_TEMPLATE_DOCX_PATH,
  MISSION_ORDER_TEMPLATE_PDF_PATH,
  MISSION_ORDER_TEMPLATE_UPDATED_AT,
  MISSION_ORDER_TEMPLATE_XLSX_PATH,
  POSTED_EMPLOYEE_SOURCE,
  SYNTEC_MISSION_ORDER_SOURCE,
  TEMPORARY_ASSIGNMENT_SOURCE,
} from '~/core/constants/freeTemplates/missionOrder/pageShared'

export const MISSION_ORDER_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Orden de misión: plantilla gratis (Word, PDF, Excel)',
    description:
      'Orden de misión para el desplazamiento de un empleado en Francia: plantilla francesa gratis en Word, PDF y Excel, con orden permanente y ejemplo relleno.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla francesa de orden de misión para el desplazamiento profesional de un empleado, con orden permanente e informe de fin de misión',
  },
  breadcrumbLabel: 'Orden de misión',
  shareImage: {
    titleLines: ['Orden de misión', 'plantilla gratis'],
    highlight: 'Orden de misión',
    subtitle:
      'Orden de misión, orden permanente e informe de fin de misión en Word, PDF y Excel, con un registro que calcula las diferencias',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla francesa de orden de misión gratis: orden puntual, orden permanente e informe de fin de misión en Word, PDF y Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Orden de misión',
    titleAfter: ': plantilla francesa gratis, PDF, Word y Excel (+ orden permanente e informe de fin de misión)',
    reassurances: [
      'Orden puntual + orden permanente',
      'Registro con diferencias de coste calculadas',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Una orden de misión (ordre de mission), escrita en francés para los empleadores en Francia, dice antes de la salida quién se va, adónde, cuándo, para hacer qué, con qué transporte y quién paga qué. Esta plantilla está escrita para el empleador de una pequeña empresa privada que envía a un empleado a casa de un cliente, a una obra, a una feria o a una formación, no para un funcionario. La página 1 es la orden puntual, la página 2 la orden permanente y el informe de fin de misión que se entrega a la vuelta; el Excel añade el registro de órdenes y un resumen por empleado.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Antes de dibujar las casillas, leí en Légifrance y el Code du travail numérique lo que el derecho francés dice del tiempo de desplazamiento, del accidente durante una misión, del gran desplazamiento y del convenio Syntec, y en Service-Public lo que cambia fuera de Francia.',
    updatedAt: MISSION_ORDER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, empresas de servicios, oficinas técnicas y pymes en Francia cuyos empleados viajan a casa de un cliente, a una obra, a una feria o a una formación. Tres archivos en francés, sin formulario: el Word se modifica libremente, el PDF se imprime en blanco, el Excel calcula la duración, el total previsto y la diferencia entre coste previsto y coste real.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: MISSION_ORDER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: MISSION_ORDER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, diferencias calculadas, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: MISSION_ORDER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu empresa y a tu convenio colectivo. No es un consejo jurídico: para un caso concreto, pregunta a un jurista.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title:
      'Una orden de misión, una orden permanente, un informe de fin de misión y, en el Excel, el registro de órdenes',
    intro:
      'El PDF y el Word ocupan dos páginas A4: la orden puntual en el anverso, la orden permanente, el informe de fin de misión y un resumen de las normas en el reverso. El Excel recoge la orden con un ejemplo relleno y añade dos hojas que el papel no sabe hacer: el registro de todas las órdenes, con la diferencia entre coste previsto y coste real, y un resumen por empleado.',
    documents: [
      {
        title: 'Orden de misión',
        format: 'Página 1 del PDF y del Word, hoja «Ordre de mission» del Excel',
        items: [
          'Número de la orden, fecha, imputación (servicio, obra, cliente), empresa y número SIRET, nombre y cargo de quien ordena la misión',
          'El empleado: nombre, cargo, servicio, lugar de trabajo habitual y municipio de residencia, desde donde se mide la distancia',
          'La misión: objeto, cliente o centro, contacto en el lugar, dirección, compañeros del viaje, número donde localizar al empleado, y casillas para el extranjero (país, documento A1, pasaporte o visado)',
          'Fechas y horas previstas de salida, de inicio y fin de la misión en el lugar y de vuelta, desde la empresa o desde casa; duración en días y en noches',
          'Distancia y tiempo en transporte público, con una casilla «sin vuelta posible por la noche»; en el Excel, una línea dice si se presume el gran desplazamiento',
          'Transporte en siete casillas, del tren al vehículo personal, matrícula y potencia fiscal, certificado de seguro visto, noches, hotel y comidas',
          'Gastos cubiertos partida por partida, reales o a tanto alzado, importe previsto y total, anticipo pagado, tarjeta de empresa entregada, y las dos firmas',
        ],
      },
      {
        title: 'Orden permanente e informe de fin de misión',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Orden permanente: periodo de validez, zona cubierta (departamentos, toda Francia, países), desplazamientos cubiertos, transportes autorizados, anticipo permanente',
          'Los desplazamientos que siguen necesitando el visto bueno del responsable: noche fuera, extranjero, más allá de un número de días que tú fijas',
          'Informe de fin de misión: salida y vuelta reales, lo que se hizo, pasos siguientes, posible accidente y a quién se comunicó',
          'Gastos realizados, previsto, real y diferencia, con una remisión a la nota de gastos para el detalle línea por línea',
          'Un resumen de lo que la orden ayuda a probar: accidente durante la misión, tiempo de desplazamiento, gran desplazamiento, destino temporal, misión en Europa',
        ],
      },
      {
        title: 'Registro de órdenes y resumen por empleado',
        format: 'Hojas «Registre des ordres» y «Récap par salarié» del Excel, sin equivalente en el PDF',
        items: [
          '50 líneas de órdenes: número, fecha, empleado, destino, objeto, fechas de inicio y fin, transporte, coste previsto, coste real, anticipo pagado, informe de fin entregado o no',
          'Días de misión, diferencia en euros y en porcentaje calculadas, en rojo si se supera lo previsto, en verde si se ahorra',
          'Una columna de seguimiento que se rellena sola: próxima, en curso, informe pendiente, coste real por introducir, cerrada, o número duplicado',
          'Arriba del registro, el número de órdenes, de misiones en curso y próximas, de informes pendientes, y la diferencia total',
          'Resumen del año elegido en la casilla amarilla: órdenes, días, coste previsto y real, diferencia y anticipos por empleado, con un control de los nombres olvidados',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Rellenar una orden de misión en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word y el Excel en pantalla. Rellena la orden antes de la salida, con el empleado que se va: a menudo conoce mejor que tú los horarios del tren y el tiempo de carretera.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Decir quién se va, adónde y para qué',
        description:
          'Pon un número a la orden y anota a qué imputarla: un cliente, una obra, un servicio. Luego el empleado, su cargo, su municipio de residencia y el objeto de la misión en una frase concreta. Añade la dirección exacta y el contacto en el lugar: es lo que el empleado buscará al llegar.',
      },
      {
        label: 'Paso 2',
        title: 'Fijar las fechas, las horas y el transporte',
        description:
          'Anota la salida, el inicio y el fin de la misión en el lugar y la vuelta, con la hora y el lugar de cada uno. En Francia, el tiempo de viaje que supera el trayecto habitual da derecho a una compensación: las horas escritas aquí son su base. Marca el transporte y, para un vehículo personal, pide el certificado del seguro.',
      },
      {
        label: 'Paso 3',
        title: 'Prever el alojamiento, las comidas y el anticipo',
        description:
          'Di quién reserva el hotel, cómo se cubren las comidas y qué partidas paga la empresa, al coste real con justificantes o a tanto alzado. Los límites a tanto alzado cambian: lee los vigentes en la web de la Urssaf antes de elegir. Si pagas un anticipo, anota su importe y su fecha.',
      },
      {
        label: 'Paso 4',
        title: 'Firmar antes de la salida, hacer balance a la vuelta',
        description:
          'El empleador y el empleado firman la orden antes de la salida, y la empresa guarda una copia. A la vuelta, el empleado rellena el informe de fin de misión y la nota de gastos con sus justificantes; en el Excel, pasas el coste real al registro y la diferencia se calcula.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exige la norma',
    title: 'Lo que dice el derecho francés de una orden de misión y de un desplazamiento',
    intro:
      'En una empresa privada en Francia, la orden de misión no es un formulario oficial. Aun así la rodean seis normas, de la salida a la vuelta; resumen los textos leídos el día de la actualización y no sustituyen ni a tu convenio colectivo ni al consejo de un jurista.',
    facts: [
      {
        contextLabel: 'Convenio Syntec, art. 11.1',
        title: 'Exigida por algunos convenios, no por el Código de Trabajo',
        text: 'No he encontrado ningún artículo del Código de Trabajo francés que imponga una orden de misión en una empresa privada. Algunos convenios colectivos sí lo hacen. El de las oficinas técnicas y de consultoría, llamado Syntec, pide al empleador que informe al empleado, antes de la salida, de las condiciones de su misión mediante una orden de misión. Admite una orden permanente cuando el contrato lleva al empleado a varios centros en el mismo día. Lee el tuyo.',
        sourceName: SYNTEC_MISSION_ORDER_SOURCE.name,
        sourceUrl: SYNTEC_MISSION_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 3 de febrero de 2010',
        title: 'Un destino temporal, con tres condiciones',
        text: 'Destinar de forma ocasional a un empleado fuera del sector donde trabaja habitualmente, o más allá de su cláusula de movilidad, puede no modificar su contrato, pero solo con tres condiciones: el destino sirve al interés de la empresa, está justificado por circunstancias excepcionales, y el empleado es informado con antelación, en un plazo razonable, de su carácter temporal y de su duración previsible. Una orden fechada, entregada antes de la salida con sus fechas de inicio y fin, deja constancia de esa información.',
        sourceName: TEMPORARY_ASSIGNMENT_SOURCE.name,
        sourceUrl: TEMPORARY_ASSIGNMENT_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo, L3121-4',
        title: 'El tiempo de viaje de más se compensa',
        text: 'El tiempo de desplazamiento para llegar al lugar donde se ejecuta el contrato no es tiempo de trabajo efectivo. Cuando supera el tiempo normal de trayecto entre el domicilio y el lugar habitual de trabajo, da derecho a una compensación, en descanso o en dinero, y la parte que cae dentro del horario de trabajo no supone ninguna pérdida de salario. Un acuerdo colectivo fija esa compensación; a falta de acuerdo, la fija el empleador tras consultar al comité social y económico (artículos L3121-7 y L3121-8).',
        sourceName: BUSINESS_TRAVEL_TIME_SOURCE.name,
        sourceUrl: BUSINESS_TRAVEL_TIME_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 12 de octubre de 2017',
        title: 'Protegido durante toda la misión, vida cotidiana incluida',
        text: 'Como recuerda Service-Public, un accidente ocurrido durante una misión profesional, incluso fuera de la empresa, puede reconocerse como accidente de trabajo. La Cour de cassation precisa que el empleado en misión está protegido durante todo el tiempo de la misión, tanto en un acto profesional como en un acto de la vida cotidiana, salvo que el empleador o la caja demuestre que la había interrumpido por un motivo personal. En el caso juzgado, un empleado en misión en el extranjero se había herido bailando en una discoteca a las 3 de la madrugada: el empleador no demostró un motivo personal.',
        sourceName: MISSION_ACCIDENT_SOURCE.name,
        sourceUrl: MISSION_ACCIDENT_SOURCE.url,
      },
      {
        contextLabel: 'Orden ministerial del 4 de septiembre de 2025, art. 5',
        title: 'Gran desplazamiento: 50 km y 1 h 30',
        text: 'Para las cotizaciones sociales, el empleado en misión está en gran desplazamiento (grand déplacement) cuando no puede volver cada día a su residencia habitual. Se presume cuando el lugar de la misión está a 50 km o más de su residencia y el transporte público no permite hacer el trayecto en menos de 1 h 30, trayecto de ida o de vuelta; si no, las circunstancias de hecho pueden demostrarlo. Más allá de tres meses en un mismo lugar, la parte deducible de las indemnizaciones baja: 85 % hasta el mes 24, 70 % hasta el mes 60, nada después. Los importes cambian: lee los vigentes en la web de la Urssaf.',
        sourceName: LONG_DISTANCE_TRAVEL_SOURCE.name,
        sourceUrl: LONG_DISTANCE_TRAVEL_SOURCE.url,
      },
      {
        contextLabel: 'Unión Europea, EEE, Suiza',
        title: 'Una misión en Europa pasa por el documento A1',
        text: 'Un empleado enviado a trabajar temporalmente a otro país de la Unión Europea, del Espacio Económico Europeo o a Suiza sigue afiliado a la seguridad social francesa. El empleador pide un certificado de desplazamiento desde su cuenta en la web de la Urssaf, o a la MSA en el régimen agrícola, y luego entrega al empleado el documento A1. Según Service-Public, este desplazamiento no debe superar, en principio, 24 meses. La página no fija ningún plazo: lo más seguro es pedirlo en cuanto se decide la misión.',
        sourceName: POSTED_EMPLOYEE_SOURCE.name,
        sourceUrl: POSTED_EMPLOYEE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Orden de misión: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de orden de misión es realmente gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos tantas veces como quieras. Única contrapartida: una línea «modèle proposé par Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿La orden de misión es obligatoria en Francia?',
        answer:
          'No he encontrado ningún artículo del Código de Trabajo francés que la imponga a una empresa privada. Tu convenio colectivo puede pedirla: el de las oficinas técnicas y de consultoría, llamado Syntec, exige una orden de misión antes de la salida. Esta plantilla está hecha para el empleado de una empresa privada, no para un funcionario. Incluso sin obligación, la orden escrita es la prueba más sencilla de las fechas, de los horarios y de lo que paga la empresa.',
      },
      {
        question: '¿Qué debe contener una orden de misión?',
        answer:
          'No he encontrado ningún texto general que fije su contenido. En la práctica: quién ordena la misión y a quién, su objeto, el lugar, las fechas y horas de salida y de vuelta, el transporte, el alojamiento, las comidas, los gastos cubiertos y cómo se reembolsan, el anticipo si lo hay, y las dos firmas. Si tu convenio colectivo habla de ella, añade lo que pide.',
      },
      {
        question: '¿Tienes un ejemplo de orden de misión rellena?',
        answer:
          'Sí, en el Excel: la primera hoja está rellena para un técnico que se va tres días a instalar una máquina en casa de un cliente, en tren, con dos noches de hotel y un anticipo de gastos. La hoja calcula la duración, las noches, el total previsto y lo que queda por reembolsar, y dice si se presume el gran desplazamiento. El registro contiene tres órdenes de ejemplo. Sustitúyelas por las tuyas.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Ordre de mission»: rellenas las casillas blancas, unas listas proponen las opciones, y la duración, el total previsto y lo que queda tras el anticipo se calculan. «Registre des ordres»: una línea por orden, la diferencia entre coste previsto y coste real y el seguimiento se calculan según la fecha del día. «Récap par salarié»: escribes el año y los nombres, el resto se rellena. Para una segunda orden, duplica la primera hoja.',
      },
      {
        question: '¿Qué es una orden de misión permanente?',
        answer:
          'Una sola orden que cubre los desplazamientos repetidos de un empleado durante un periodo, en una zona y para unos motivos dados, en lugar de una orden por desplazamiento. El convenio Syntec la prevé cuando el contrato lleva al empleado a varios centros en el mismo día. La plantilla la pone en la página 2: periodo de validez, zona, motivos, transportes autorizados, anticipo permanente, y los casos que siguen necesitando el visto bueno del responsable.',
      },
      {
        question: 'Orden de misión, informe de fin de misión, nota de gastos: ¿qué diferencia hay?',
        answer:
          'La orden de misión se firma antes de la salida: dice lo que está previsto y lo que paga la empresa. El informe de fin de misión se rellena a la vuelta: horarios reales, trabajo hecho, pasos siguientes, gastos realizados comparados con lo previsto. La nota de gastos detalla después cada gasto con su justificante, descuenta el anticipo y sirve para el reembolso. Las tres se archivan juntas, con el número de la orden.',
      },
      {
        question: '¿Se paga el tiempo de viaje de una misión?',
        answer:
          'En Francia no es tiempo de trabajo efectivo, pero la parte que supera el tiempo normal de trayecto entre el domicilio y el lugar habitual de trabajo da derecho a una compensación, en descanso o en dinero (artículo L3121-4 del Código de Trabajo), y la parte que cae dentro del horario de trabajo no supone pérdida de salario. La compensación la fija un acuerdo colectivo o, a falta de acuerdo, el empleador tras consultar al comité social y económico. Anota las horas reales en el informe de fin de misión.',
      },
      {
        question: '¿Y cuando los desplazamientos se multiplican?',
        answer:
          'Para unas pocas misiones al mes, el Excel basta: una orden por desplazamiento, una línea en el registro. Cuando tus técnicos salen cada día hacia clientes distintos, con rutas, partes de intervención que hacer firmar y facturas que seguir, las órdenes en papel ya no dan abasto. El test «¿Qué software de gestión de intervenciones?» de la página de herramientas te dice cuál elegir.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las órdenes salen por e-mail, los billetes, los hoteles y los anticipos viven en tres archivos distintos y las notas de gastos llegan un mes después de la vuelta, una herramienta que une la orden, las reservas, el informe de fin de misión y el reembolso te evita cotejarlo todo a mano. Cuéntame tus desplazamientos: te respondo en 24 horas, y si basta con un programa del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas de gestión de intervenciones',
  },
}
