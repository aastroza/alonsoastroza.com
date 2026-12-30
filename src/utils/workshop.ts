// From UDD Ingeniería's Spanish and English subtitles. Times refer to the complete recap.
export function getWorkshop(es: boolean) {
  const parts: [number, string, string, string][] = [
    [
      0,
      "Alonso Astroza",
      "Today we’re holding a workshop on ChatGPT Work, ChatGPT’s agentic tool. At the School of Engineering, we’re reaching out to professionals in general. Anyone who works on a phone or a computer can automate their daily tasks using these agentic tools.",
      "Hoy día estamos haciendo un taller de ChatGPT Work, la herramienta agéntica de ChatGPT. En la Facultad de Ingeniería estamos apuntando a profesionales en general. Cualquier persona que trabaja detrás de un teléfono, detrás de un computador, puede automatizar su día a día a través del uso de estas herramientas agénticas.",
    ],
    [
      23,
      "Pía Castro",
      "I’d done financial planning before, and it used to take me months, starting with assessing demand and projecting data, figures, customers, and sales. This time, it took me about a month. So it really is a shift in the way we think about building a company from scratch.",
      "Yo había hecho planificaciones financieras antes que me demoraba meses en primero hacer el levantamiento de demanda, en la proyección de datos, de números, de clientes, de venta. Es algo que hoy día me tomó aproximadamente un mes. Entonces es realmente un cambio del paradigma de cómo se genera una empresa desde cero.",
    ],
    [
      41.5,
      "Fernando Meza",
      "I feel these events help improve adoption. For everyday people like us, who may lack expert knowledge, they help us better understand the tools and use them in our daily lives.",
      "Siento que estas instancias permiten mejorar la adopción. Personas comunes y corrientes no tenemos quizá el acceso experto. Nos ayudan a comprender mejor las herramientas, a utilizarlas en nuestro día a día.",
    ],
    [
      53.5,
      "Ximena Sepúlveda",
      "I’ve found the workshop excellent, very hands-on, because as they teach us how to use ChatGPT Work, we can try it out with questions, each of us working toward our own goals. That way, we get to discover the benefits of the application.",
      "Mira, me ha parecido excelente el taller, muy práctico, porque en la medida que nos van enseñando la aplicación de ChatGPT Work podemos ir ensayando con preguntas, cada uno trabajando sobre sus distintos objetivos y por lo tanto uno va conociendo las ventajas de la aplicación.",
    ],
    [
      75,
      "Ximena Sepúlveda",
      "I want to invite more women to take part in these workshops, to be curious and get involved, because this is also a path for us. Using artificial intelligence to improve our quality of life and add value to our work.",
      "Quiero invitar a más mujeres a participar de estos talleres, a ser curiosas, a interesarnos, porque también es un camino para nosotras usar la inteligencia artificial para poder tener una mejor calidad de vida y darle un valor agregado a los trabajos.",
    ],
    [
      92.5,
      "Alonso Astroza",
      "Today’s workshop is supported by OpenAI’s Codex Ambassador Program. I’m part of that program. I’m the ambassador in Chile. You’re all very welcome to follow our activities and upcoming workshops. Follow the school’s social media so you can join us.",
      "El taller de hoy día es apoyado por el programa de embajadores de Codex de OpenAI. Yo soy parte de ese programa, soy el embajador en Chile y están todos muy invitados a seguir nuestras actividades, nuestros próximos talleres. Sigan las redes sociales de la facultad para que se puedan ir sumando.",
    ],
  ];
  return {
    title: es ? "Un taller desde mi celular" : "A workshop from my phone",
    description: es
      ? "Alonso Astroza dictó un taller de cuatro horas desde su celular en la UDD. Treinta personas crearon apps con ChatGPT Work. Tres participantes cuentan su experiencia."
      : "Alonso Astroza taught a four-hour ChatGPT Work workshop from his phone at UDD. Thirty people built apps on their phones. Hear from three participants.",
    intro: es
      ? "Dicté un taller de cuatro horas desde mi celular en la UDD. Treinta personas usaron ChatGPT Work y Sites para crear aplicaciones desde sus propios teléfonos."
      : "I taught a four-hour workshop from my phone at UDD in Santiago. Thirty people used ChatGPT Work and Sites to build apps on their own phones.",
    file: `/media/phone-workshop-${es ? "es" : "en"}.mp4`,
    poster: "/media/from-my-phone.webp",
    path: es ? "/es/workshop" : "/workshop",
    duration: 112.832,
    note: es
      ? "Transcripción editada a partir de los subtítulos de Ingeniería UDD."
      : "Lightly edited from the English subtitles provided by UDD’s School of Engineering.",
    chapters: parts.map(([start, speaker, english, spanish]) => ({
      start,
      speaker,
      title:
        start === 75
          ? es
            ? "Ximena Sepúlveda invita a más mujeres"
            : "Ximena Sepúlveda on participation"
          : start === 92.5
            ? "Alonso Astroza · Codex Ambassadors"
            : speaker,
      text: es ? spanish : english,
      label: new Date(start * 1000).toISOString().slice(14, 19),
    })),
  };
}
