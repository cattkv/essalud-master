// Banco inicial de 35 preguntas clínicas estilo EsSalud (5 por cada una de las 7 áreas)
window.ESSALUD_DEFAULT_QUESTIONS = [
  // ===================== CIRUGÍA (5) =====================
  {
    id: "q-cir-01",
    area: "Cirugía",
    topic: "Apendicitis aguda",
    question: "Varón de 22 años acude por dolor abdominal que inició en región periumbilical hace 18 horas y migró hace 6 horas a fosa ilíaca derecha, asociado a anorexia y náuseas. Al examen: T 37.9 °C, dolor a la palpación y rebote positivo en punto de McBurney. Leucocitos: 14,200/µL con 82% de neutrófilos. Según la escala de Alvarado y la conducta en EsSalud, ¿cuál es el manejo más adecuado?",
    options: [
      "Alta domiciliaria con analgésicos y reevaluación en 48 horas",
      "Colonoscopía diagnóstica de urgencia para descartar colitis",
      "Apendicectomía (de preferencia laparoscópica) previa profilaxis antibiótica",
      "Observación hospitalaria con antibioticoterapia sola por 14 días sin evaluación quirúrgica",
      "Radiografía simple de abdomen como único examen definitivo antes de decidir"
    ],
    correct: 2,
    explanation: "El paciente presenta la cronología clásica de Murphy con un puntaje de Alvarado ≥9 (migración 1, anorexia 1, náuseas 1, dolor FID 2, rebote 1, fiebre 1, leucocitosis 2 ± desviación izquierda 1), lo que indica altísima probabilidad de apendicitis aguda. La conducta estándar es hidratación, profilaxis antibiótica y apendicectomía temprana.",
    distractors: [
      "A) El alta domiciliaria retrasaría la cirugía y aumentaría el riesgo de perforación y peritonitis.",
      "B) La colonoscopía está contraindicada en sospecha de apendicitis aguda por riesgo de perforación.",
      "D) El manejo conservador exclusivo no es primera línea en un varón joven con cuadro típico y rebote positivo.",
      "E) La radiografía simple tiene muy baja sensibilidad y especificidad para apendicitis aguda."
    ],
    source: "Guía de Práctica Clínica — EsSalud / Alvarado"
  },
  {
    id: "q-cir-02",
    area: "Cirugía",
    topic: "Patología biliar",
    question: "Mujer de 58 años ingresa con dolor en hipocondrio derecho, fiebre de 39.2 °C con escalofríos, ictericia, hipotensión (PA 78/48 mmHg) y confusión mental. Ecografía muestra dilatación de la vía biliar intra y extrahepática con cálculo en colédoco distal. ¿Cuál es el diagnóstico y la intervención descompresiva de elección una vez iniciada la reanimación?",
    options: [
      "Colecistitis aguda alitiásica; colecistectomía laparoscópica electiva en 6 semanas",
      "Colangitis aguda grave (péntada de Reynolds); drenaje biliar urgente por CPRE",
      "Pancreatitis biliar leve; colocación exclusiva de sonda nasogástrica",
      "Hepatitis viral aguda fulminante; biopsia hepática percutánea inmediata",
      "Síndrome de Mirizzi tipo I; litotricia extracorpórea ambulatoria"
    ],
    correct: 1,
    explanation: "La tríada de Charcot (dolor en HCD, fiebre e ictericia) sumada a hipotensión/shock y alteración del sensorio constituye la péntada de Reynolds, característica de colangitis aguda grave (grado III de Tokio). Tras estabilización hemodinámica y antibióticos IV de amplio espectro, el tratamiento definitivo de emergencia es la descompresión biliar mediante CPRE.",
    distractors: [
      "A) Una colecistitis aguda simple no cursa con péntada de Reynolds ni dilatación coledociana obstructiva con shock.",
      "C) La SNG no resuelve la obstrucción séptica de la vía biliar.",
      "D) No es hepatitis viral; la ecografía confirma causa obstructiva litiásica.",
      "E) La litotricia ambulatoria está contraindicada en una emergencia séptica biliar."
    ],
    source: "Guías de Tokio / EsSalud"
  },
  {
    id: "q-cir-03",
    area: "Cirugía",
    topic: "Obstrucción intestinal",
    question: "Mujer de 52 años, antecedente de histerectomía abdominal hace 4 años, consulta por dolor abdominal tipo cólico difuso, distensión, vómitos biliosos y ausencia de eliminación de flatos y heces desde hace 24 horas. La radiografía de abdomen de pie muestra múltiples niveles hidroaéreos centrales y signo de 'pila de monedas'. ¿Cuál es la causa más probable y el manejo inicial?",
    options: [
      "Vólvulo de sigmoides; resección de urgencia sin reanimación",
      "Bridas y adherencias; NPO, sonda nasogástrica, hidratación IV y reposición electrolítica",
      "Íleo paralítico por hipokalemia; laxantes osmóticos vía oral",
      "Cáncer de colon izquierdo; enema baritado terapéutico",
      "Hernia de Spiegel estrangulada; antibióticos orales y alta"
    ],
    correct: 1,
    explanation: "El patrón en 'pila de monedas' (válvulas conniventes) y niveles centrales indica obstrucción de intestino delgado. La primera causa en pacientes con antecedente quirúrgico son las bridas/adherencias. Sin signos de estrangulación ni peritonitis, el manejo inicial es conservador: NPO, descompresión con SNG, hidratación IV y corrección hidroelectrolítica.",
    distractors: [
      "A) El vólvulo de sigmoides muestra signo del 'grano de café' en intestino grueso y suele darse en adultos mayores de altura.",
      "C) En un cuadro obstructivo mecánico no se indican laxantes orales.",
      "D) El cáncer de colon afecta el intestino grueso (haustras periféricas) y el bario está contraindicado si se sospecha perforación.",
      "E) Toda hernia estrangulada es emergencia quirúrgica, nunca manejo ambulatorio."
    ],
    source: "EsSalud — Cirugía General"
  },
  {
    id: "q-cir-04",
    area: "Cirugía",
    topic: "Trauma abdominal",
    question: "Varón de 29 años llega a Emergencia tras colisión vehicular de alta energía. Presenta PA 80/50 mmHg, FC 128 lpm, palidez marcada y dolor abdominal difuso. La ecografía e-FAST evidencia abundante líquido libre en espacio de Morrison y fondo de saco de Douglas. ¿Cuál es la conducta inmediata más adecuada?",
    options: [
      "Solicitar tomografía abdominal con contraste IV para clasificar la lesión",
      "Mantener en observación por 6 horas y repetir hemoglobina",
      "Laparotomía exploradora de emergencia",
      "Realizar colonoscopía y endoscopía alta diagnósticas",
      "Administrar solo analgésicos opioides y esperar respuesta a 4 L de cristaloides"
    ],
    correct: 2,
    explanation: "En trauma abdominal cerrado con inestabilidad hemodinámica (shock) y e-FAST positivo, la indicación absoluta e inmediata es laparotomía exploradora de emergencia para control de hemorragia. Llevar al paciente inestable al tomógrafo incrementa la mortalidad.",
    distractors: [
      "A) La TEM solo se realiza en pacientes hemodinámicamente estables o respondedores.",
      "B) La observación expectante está contraindicada en shock hipovolémico con líquido libre.",
      "D) Los estudios endoscópicos no evalúan ni controlan hemoperitoneo por trauma cerrado.",
      "E) El exceso de cristaloides diluye factores de coagulación; se requiere control quirúrgico del foco sangrante."
    ],
    source: "ATLS / EsSalud Emergencias"
  },
  {
    id: "q-cir-05",
    area: "Cirugía",
    topic: "Quemaduras",
    question: "Paciente varón de 70 kg sufre quemadura por fuego directo hace 1 hora, comprometiendo el 30% de la superficie corporal total (todas de segundo y tercer grado). Usando la fórmula de Parkland con lactato de Ringer, ¿qué volumen debe recibir durante las primeras 7 horas restantes para completar las primeras 8 horas postquemadura?",
    options: [
      "2,100 mL",
      "4,200 mL",
      "6,300 mL",
      "8,400 mL",
      "1,400 mL"
    ],
    correct: 1,
    explanation: "Fórmula de Parkland: 4 mL × peso (kg) × %SCQ = 4 × 70 × 30 = 8,400 mL en las primeras 24 horas. La mitad (4,200 mL) se administra en las primeras 8 horas contadas desde el momento de la quemadura (como ya transcurrió 1 h, se reparte en las 7 h restantes), y los otros 4,200 mL en las siguientes 16 horas.",
    distractors: [
      "A) 2,100 mL corresponde solo al 25% del total de 24 horas.",
      "C) 6,300 mL sobrestima el volumen requerido en las primeras 8 horas.",
      "D) 8,400 mL es el volumen total para las 24 horas, no para las primeras 8 horas.",
      "E) 1,400 mL es insuficiente y provocaría hipoperfusión e injuria renal."
    ],
    source: "ATLS / Guía de Quemados EsSalud"
  },

  // ===================== OBSTETRICIA (5) =====================
  {
    id: "q-obs-01",
    area: "Obstetricia",
    topic: "Preeclampsia",
    question: "Primigesta de 32 semanas acude por cefalea intensa holocraneana, escotomas centelleantes y epigastralgia. Al examen: PA 168/112 mmHg en dos tomas, reflejos osteotendinosos exaltados (+++). Laboratorio: plaquetas 82,000/µL, TGO 145 U/L. ¿Cuál es el medicamento de elección para prevenir convulsiones eclámpticas?",
    options: [
      "Diazepam IV en bolo continuo",
      "Fenitoína sódica vía oral",
      "Sulfato de magnesio IV (esquema de Zuspan)",
      "Metildopa en infusión intravenosa",
      "Nifedipino sublingual cada 10 minutos"
    ],
    correct: 2,
    explanation: "Se trata de una preeclampsia con criterios de severidad (PA ≥160/110, síntomas neurológicos, epigastralgia, trombocitopenia <100,000 y elevación de transaminasas). El fármaco de primera línea para profilaxis y tratamiento de la eclampsia es el sulfato de magnesio IV (dosis de carga 4–6 g IV en 20 min, seguida de mantenimiento 1–2 g/h).",
    distractors: [
      "A) Las benzodiazepinas son inferiores al sulfato de magnesio y aumentan la depresión neonatal.",
      "B) La fenitoína no es primera línea frente al sulfato de magnesio en eclampsia.",
      "D) La metildopa se usa como antihipertensivo oral en mantenimiento, no como anticonvulsivante.",
      "E) El nifedipino oral se emplea para bajar la PA aguda (no sublingual por hipotensión brusca) y no previene convulsiones."
    ],
    source: "NTS / Guía de Emergencias Obstétricas MINSA"
  },
  {
    id: "q-obs-02",
    area: "Obstetricia",
    topic: "Hemorragias II mitad",
    question: "Gestante de 34 semanas, con antecedente de dos cesáreas previas, acude por sangrado vaginal rojo rutilante de inicio súbito, indoloro y sin contracciones uterinas. Al examen: útero blando, no doloroso, LCF 144 lpm. ¿Qué procedimiento está formalmente CONTRAINDICADO en este momento?",
    options: [
      "Canalización de dos vías periféricas de grueso calibre",
      "Ecografía obstétrica transabdominal o transvaginal cuidadosa",
      "Tacto vaginal digital",
      "Monitoreo electrónico fetal no estresante",
      "Solicitud de grupo sanguíneo, Rh y hemograma"
    ],
    correct: 2,
    explanation: "El cuadro (sangrado rojo rutilante, indoloro, útero blando, bienestar fetal conservado y antecedente de cesáreas) es altamente sugestivo de placenta previa. El tacto vaginal digital está estrictamente contraindicado antes de descartar placenta previa por ecografía, pues puede desencadenar una hemorragia catastrófica.",
    distractors: [
      "A) Asegurar acceso venoso es fundamental en toda hemorragia obstétrica.",
      "B) La ecografía es el método diagnóstico de elección para localizar la placenta.",
      "D) El monitoreo fetal ayuda a evaluar el bienestar del feto.",
      "E) Solicitar grupo, Rh y hemograma prepara a la paciente ante una eventual transfusión."
    ],
    source: "Guía de Práctica Clínica MINSA — Hemorragias del III trimestre"
  },
  {
    id: "q-obs-03",
    area: "Obstetricia",
    topic: "Hemorragia posparto",
    question: "Puérpera inmediata tras parto vaginal de feto macrosómico (4,300 g) presenta sangrado vaginal abundante (>700 mL) a los 15 minutos del alumbramiento. Al examen se palpa un útero blando, aumentado de tamaño y por encima de la cicatriz umbilical; PA 90/60 mmHg, FC 118 lpm. ¿Cuál es la primera causa más probable y el uterotónico inicial de elección?",
    options: [
      "Laceración cervical; ácido tranexámico solo sin masaje uterino",
      "Atonía uterina; masaje uterino bimanual más oxitocina IV",
      "Inversión uterina; metilergonovina IM inmediata",
      "Acretismo placentario; carboprost oral",
      "Coagulopatía congénita; heparina de bajo peso molecular"
    ],
    correct: 1,
    explanation: "Útero blando y subinvolucionado tras parto de feto macrosómico con sangrado abundante corresponde a atonía uterina (la 'T' de Tono, responsable del 70–80% de las HPP). Según el Código Rojo MINSA, se inicia reanimación con cristaloides, masaje uterino y oxitocina IV como uterotónico de primera línea.",
    distractors: [
      "A) En una laceración del canal del parto el útero suele estar bien contraído y duro.",
      "C) La inversión uterina cursa con ausencia de fondo uterino en abdomen y masa en vagina.",
      "D) El acretismo impide la separación de la placenta en el alumbramiento.",
      "E) La heparina agravaría catastróficamente el sangrado."
    ],
    source: "Código Rojo Obstétrico — MINSA / EsSalud"
  },
  {
    id: "q-obs-04",
    area: "Obstetricia",
    topic: "Hemorragias I mitad",
    question: "Mujer de 27 años con retraso menstrual de 6 semanas acude por dolor intenso en fosa ilíaca derecha y escaso sangrado vaginal oscuro. Al examen: PA 96/62 mmHg, FC 106 lpm, dolor a la movilización cervical. Prueba de embarazo (β-hCG) positiva en 2,400 mUI/mL y ecografía transvaginal con útero vacío y masa anexial derecha con líquido libre en fondo de saco. ¿Cuál es el diagnóstico más probable?",
    options: [
      "Amenaza de aborto intrauterino",
      "Embarazo ectópico tubárico",
      "Mola hidatiforme completa",
      "Aborto diferido (frustro)",
      "Placenta previa marginal"
    ],
    correct: 1,
    explanation: "Una β-hCG por encima de la zona discriminatoria (~1,500–2,000 mUI/mL) sin saco gestacional intrauterino, asociada a masa anexial, dolor a la movilización cervical y líquido libre, confirma alta sospecha de embarazo ectópico (más frecuente en la ampolla de la trompa de Falopio).",
    distractors: [
      "A) En la amenaza de aborto el embarazo es intrauterino y el dolor suele ser leve.",
      "C) La mola muestra útero aumentado con imagen ecográfica en 'panal de abejas' y β-hCG muy elevada.",
      "D) En el aborto diferido se visualiza embrión intrauterino sin latido.",
      "E) La placenta previa se presenta después de las 20 semanas."
    ],
    source: "Guía de Práctica Clínica — EsSalud Obstetricia"
  },
  {
    id: "q-obs-05",
    area: "Obstetricia",
    topic: "Anemia en el embarazo",
    question: "En un establecimiento de salud a nivel del mar en Perú, acude una gestante de 18 semanas (II trimestre) con hemoglobina de 10.1 g/dL sin síntomas. Según la Norma Técnica de Salud del MINSA para el manejo de la anemia en gestantes, ¿cuál es el diagnóstico y la dosis diaria recomendada de hierro elemental?",
    options: [
      "Hemoglobina normal para el II trimestre; no requiere hierro",
      "Anemia leve; tratamiento con 120 mg/día de hierro elemental más ácido fólico",
      "Anemia severa; transfusión inmediata de 2 paquetes globulares",
      "Anemia moderada; 30 mg/día de hierro elemental una vez por semana",
      "Falsa anemia por poliglobulia; indicar solo vitamina C"
    ],
    correct: 1,
    explanation: "Según MINSA, el punto de corte de anemia en el II trimestre a nivel del mar es Hb <10.5 g/dL (en I y III trimestre es <11 g/dL). Con 10.1 g/dL se diagnostica anemia leve y el tratamiento es 120 mg/día de hierro elemental (más 800 µg de ácido fólico según esquema terapéutico vigente en la guía peruana) durante 6 meses.",
    distractors: [
      "A) Aunque en el II trimestre hay hemodilución fisiológica, el límite normal baja solo hasta 10.5 g/dL.",
      "C) La anemia severa es Hb <7.0 g/dL.",
      "D) El tratamiento diario con hierro elemental es 120 mg/día, no 30 mg semanal.",
      "E) No se trata de poliglobulia sino de anemia ferropénica gestacional."
    ],
    source: "NTS MINSA — Manejo de Anemia en Gestantes"
  },

  // ===================== GINECOLOGÍA (5) =====================
  {
    id: "q-gin-01",
    area: "Ginecología",
    topic: "Cáncer de cérvix",
    question: "Mujer de 38 años acude a consulta ginecológica para control preventivo. Niega síntomas. ¿Cuál de los siguientes agentes etiológicos tiene relación causal directa con la gran mayoría de casos de cáncer de cuello uterino, y qué subtipos son los más oncogénicos?",
    options: [
      "Virus del herpes simple tipo 2; subtipos 1 y 2",
      "Virus del papiloma humano (VPH); subtipos 16 y 18",
      "Chlamydia trachomatis; serotipos D–K",
      "Virus de Epstein-Barr; genotipos A y B",
      "Gardnerella vaginalis; cepas anaerobias beta-hemolíticas"
    ],
    correct: 1,
    explanation: "El VPH de alto riesgo es la causa necesaria del cáncer de cérvix en >99% de los casos; los genotipos 16 y 18 explican aproximadamente el 70% de los carcinomas cervicales (especialmente escamoso y adenocarcinoma).",
    distractors: [
      "A) El VHS-2 se asocia a úlceras genitales, no es el agente causal principal del cáncer cervical.",
      "C) Chlamydia causa cervicitis y EIP, pudiendo ser cofactor pero no agente causal primario.",
      "D) VEB se vincula a linfoma de Burkitt y carcinoma nasofaríngeo.",
      "E) Gardnerella produce vaginosis bacteriana benigna."
    ],
    source: "NTS MINSA — Prevención de Cáncer de Cuello Uterino"
  },
  {
    id: "q-gin-02",
    area: "Ginecología",
    topic: "Vulvovaginitis",
    question: "Paciente de 24 años acude por flujo vaginal blanco-grisáceo homogéneo con olor a 'pescado' que empeora tras las relaciones sexuales, sin prurito intenso. Al examen: pH vaginal de 5.2, prueba de aminas (KOH 10%) positiva y microscopía con 'células clave' (clue cells). ¿Cuál es el diagnóstico y el tratamiento de primera línea?",
    options: [
      "Candidiasis vulvovaginal; fluconazol dosis única",
      "Vaginosis bacteriana; metronidazol oral 500 mg cada 12 h por 7 días",
      "Tricomoniasis vaginal; penicilina benzatínica IM",
      "Gonorrea cervical; aciclovir oral por 10 días",
      "Vaginitis atrófica; estrógenos tópicos"
    ],
    correct: 1,
    explanation: "Cumple los criterios de Amsel (3 de 4): flujo grisáceo homogéneo, pH >4.5, test de aminas positivo y presencia de clue cells (>20%). Corresponde a vaginosis bacteriana, cuyo tratamiento de elección es metronidazol 500 mg VO c/12 h por 7 días (no requiere tratar rutinariamente a la pareja masculina).",
    distractors: [
      "A) La candidiasis presenta flujo grumoso blanco, prurito intenso y pH vaginal normal (<4.5).",
      "C) La tricomoniasis causa flujo espumoso amarillo-verdoso con protozoos flagelados; no se trata con penicilina.",
      "D) El aciclovir es antiviral, útil para herpes simple.",
      "E) La vaginitis atrófica ocurre en posmenopáusicas con hipoestrogenismo."
    ],
    source: "Guía de Manejo de ITS — MINSA"
  },
  {
    id: "q-gin-03",
    area: "Ginecología",
    topic: "Cáncer de mama",
    question: "Mujer de 56 años presenta en mamografía de tamizaje un nódulo espiculado de 1.8 cm en cuadrante superoexterno de mama derecha con microcalcificaciones pleomórficas agrupadas, clasificado como BI-RADS 5. ¿Cuál es el paso siguiente más adecuado?",
    options: [
      "Repetir la mamografía en 12 meses",
      "Tranquilizar a la paciente e indicar analgésicos",
      "Realizar biopsia (de preferencia biopsia con aguja gruesa / trucut) para confirmación histológica",
      "Indicar quimioterapia neoadyuvante sin biopsia previa",
      "Solicitar solo ecografía mamaria y dar de alta si no duele"
    ],
    correct: 2,
    explanation: "La categoría BI-RADS 5 indica hallazgos altamente sugestivos de malignidad (>95% de probabilidad). El siguiente paso obligatorio es la confirmación anatomopatológica mediante biopsia (biopsia core/trucut guiada por imagen) antes de definir tratamiento quirúrgico o sistémico.",
    distractors: [
      "A) El control anual aplica solo a BI-RADS 1 y 2.",
      "B) Jamás se descarta malignidad con un reporte BI-RADS 5.",
      "D) No se inicia quimioterapia ni cirugía radical sin diagnóstico histológico e inmunohistoquímica.",
      "E) El cáncer de mama suele ser indoloro; la ausencia de dolor no tranquiliza."
    ],
    source: "Guía de Cáncer de Mama — EsSalud / INEN"
  },
  {
    id: "q-gin-04",
    area: "Ginecología",
    topic: "Hemorragia uterina anormal",
    question: "Mujer de 62 años, menopáusica desde hace 11 años, sin terapia hormonal de reemplazo, consulta por sangrado vaginal escaso de 3 días de evolución. La ecografía transvaginal reporta un endometrio de 9 mm. ¿Cuál es el diagnóstico prioritario a descartar y la conducta más indicada?",
    options: [
      "Mioma subseroso; observación con AINEs",
      "Cáncer de endometrio; realizar biopsia de endometrio",
      "Endometriosis profunda; prescribir anticonceptivos combinados",
      "Síndrome de ovario poliquístico; indicar metformina",
      "Pólipo cervical asintomático; control en 2 años"
    ],
    correct: 1,
    explanation: "Todo sangrado uterino posmenopáusico con grosor endometrial >4 mm (en ausencia de THR) obliga a descartar hiperplasia endometrial o carcinoma de endometrio mediante biopsia endometrial (aspirado con cánula de Pipelle o histeroscopía con biopsia).",
    distractors: [
      "A) Los miomas subserosos raramente causan sangrado y en la posmenopausia no se asume causa benigna.",
      "C) La endometriosis regresa tras la menopausia.",
      "D) El SOP es un trastorno endocrino de mujeres en edad reproductiva.",
      "E) Diferir 2 años el estudio retrasaría peligrosamente un diagnóstico oncológico."
    ],
    source: "ACOG / EsSalud Ginecología"
  },
  {
    id: "q-gin-05",
    area: "Ginecología",
    topic: "Anticoncepción",
    question: "Mujer de 37 años, fumadora de 20 cigarrillos al día, acude solicitando anticonceptivos orales combinados (AOC). Según los criterios médicos de elegibilidad de la OMS y la Norma de Planificación Familiar del MINSA, ¿qué categoría corresponde a los AOC en esta paciente y cuál sería una alternativa más segura?",
    options: [
      "Categoría 1 (sin restricción); iniciar AOC inmediatamente",
      "Categoría 2 (beneficios superan riesgos); mantener AOC y reducir café",
      "Categoría 4 (riesgo inaceptable/contraindicación absoluta); ofrecer DIU o método solo con progestágeno",
      "Categoría 3 con indicación estricta de estrógenos transdérmicos",
      "No requiere anticoncepción por su edad"
    ],
    correct: 2,
    explanation: "En mujeres ≥35 años que fuman ≥15 cigarrillos/día, los anticonceptivos combinados con estrógenos son Categoría 4 de la OMS por elevado riesgo de infarto agudo de miocardio, ECV y tromboembolismo. Se debe optar por métodos libres de estrógenos como DIU de cobre, implante de etonogestrel o solo progestágeno.",
    distractors: [
      "A) y B) Subestiman el riesgo trombótico/cardiovascular severo de estrógenos en fumadoras ≥35 años.",
      "D) Los estrógenos transdérmicos combinados también comparten la contraindicación.",
      "E) A los 37 años la mujer sigue siendo fértil y requiere anticoncepción segura."
    ],
    source: "NTS Planificación Familiar MINSA / OMS"
  },

  // ===================== PEDIATRÍA (5) =====================
  {
    id: "q-ped-01",
    area: "Pediatría",
    topic: "EDA y deshidratación",
    question: "Niño de 14 meses (peso 10 kg) acude por diarrea acuosa de 2 días de evolución (7 cámaras/día). Al examen: irritable, ojos hundidos, bebe avidamente las soluciones ofrecidas, y el signo del pliegue desaparece lentamente (<2 s). Según la guía MINSA de EDA, ¿qué plan de hidratación corresponde y qué suplemento adicional debe indicarse?",
    options: [
      "Plan A; SRO libre demanda y antibiótico empírico con ciprofloxacino",
      "Plan B; SRO 50–100 mL/kg en 4 horas por vía oral más zinc por 10 días",
      "Plan C; bolo inmediato de dextrosa 5% IV sin sodio",
      "Plan B; suspender completamente la lactancia materna por 48 horas",
      "Plan A; loperamida en gotas cada 8 horas"
    ],
    correct: 1,
    explanation: "Irritable, ojos hundidos, sed aumentada y pliegue que desaparece lentamente definen deshidratación leve-moderada ('algún grado de deshidratación'), que se maneja con Plan B: Sales de Rehidratación Oral (SRO) 50–100 mL/kg en 4 horas, reevaluando constantemente, más suplemento de zinc (20 mg/día en ≥6 meses por 10 días) y continuar alimentación/lactancia.",
    distractors: [
      "A) El Plan A es para niños sin deshidratación; además los antibióticos no se indican de rutina en EDA acuosa viral.",
      "C) El Plan C es para deshidratación grave/shock y usa cristaloides isotónicos (NaCl 0.9% o lactato Ringer), no dextrosa sola.",
      "D) La lactancia materna nunca se suspende durante la EDA.",
      "E) Los antidiarreicos (loperamida) están contraindicados en pediatría por riesgo de íleo y complicaciones."
    ],
    source: "Guía Técnica EDA — MINSA"
  },
  {
    id: "q-ped-02",
    area: "Pediatría",
    topic: "Inmunizaciones",
    question: "Madre acude con su lactante sano de 12 meses al centro de salud para su control CRED e inmunizaciones correspondientes al Esquema Nacional de Vacunación del MINSA. ¿Cuál de las siguientes vacunas NO corresponde aplicar a los 12 meses?",
    options: [
      "Primera dosis de SPR (Sarampión, Paperas y Rubéola)",
      "Tercera dosis de vacuna contra Neumococo",
      "Vacuna contra Varicela",
      "Vacuna contra Rotavirus (primera dosis)",
      "Primera dosis de Influenza pediátrica (si corresponde según calendario)"
    ],
    correct: 3,
    explanation: "En el Esquema Nacional de Vacunación del MINSA, la vacuna contra Rotavirus se aplica a los 2 y 4 meses (primera y segunda dosis respectivamente). No se inicia ni aplica a los 12 meses por el riesgo de invaginación intestinal en niños mayores.",
    distractors: [
      "A) La 1° dosis de SPR sí corresponde a los 12 meses (la 2° a los 18 meses).",
      "B) La 3° dosis de Neumococo corresponde a los 12 meses (esquema 2, 4 y 12 m).",
      "C) La vacuna contra Varicela se administra a los 12 meses.",
      "E) La vacuna contra Influenza puede aplicarse desde los 6 meses y en el primer año si aún no la recibió."
    ],
    source: "Esquema Nacional de Vacunación — MINSA"
  },
  {
    id: "q-ped-03",
    area: "Pediatría",
    topic: "Neumonía pediátrica",
    question: "Preescolar de 3 años acude por fiebre de 38.8 °C y tos productiva desde hace 3 días. Al examen: luce en buen estado general, tolera vía oral, FR 46 rpm (taquipnea para su edad), SatO2 96% al aire ambiente, sin tirajes ni sibilancias. Se diagnostica neumonía adquirida en la comunidad no grave. ¿Cuál es el tratamiento antibiótico empírico de primera línea?",
    options: [
      "Amoxicilina vía oral a dosis altas (80–90 mg/kg/día)",
      "Vancomicina endovenosa por 14 días",
      "Azitromicina más ciprofloxacino vía oral",
      "Solo nebulizaciones con salbutamol sin antibiótico",
      "Cloranfenicol oral cada 6 horas"
    ],
    correct: 0,
    explanation: "En niños de 3 meses a 5 años con NAC típica no grave y manejo ambulatorio (FR ≥40 rpm en 1–5 años sin signos de alarma), el patógeno bacteriano principal es S. pneumoniae. El antibiótico de primera línea es amoxicilina oral a dosis altas (80–90 mg/kg/día) para vencer resistencia intermedia del neumococo.",
    distractors: [
      "B) Vancomicina IV se reserva para casos hospitalizados graves o sospecha de SARM.",
      "C) Las fluoroquinolonas (ciprofloxacino) no son primera línea en NAC pediátrica.",
      "D) Al ser sospecha de neumonía bacteriana, requiere antibiótico; no es un cuadro obstructivo aislado.",
      "E) El cloranfenicol ya no es fármaco de primera elección por su perfil de toxicidad."
    ],
    source: "Guía de Práctica Clínica NAC Pediátrica — MINSA / EsSalud"
  },
  {
    id: "q-ped-04",
    area: "Pediatría",
    topic: "CRED e hitos",
    question: "Durante el control de Crecimiento y Desarrollo (CRED) de un lactante sano, el médico observa que ya mantiene la sedestación sin apoyo, se pasa objetos de una mano a otra, balbucea sílabas ('ba-ba', 'ma-ma' inespecífico) y desconoce a personas extrañas. ¿Qué edad cronológica aproximada corresponde a estos hitos del desarrollo?",
    options: [
      "2 meses",
      "4 meses",
      "7 a 8 meses",
      "18 meses",
      "24 meses"
    ],
    correct: 2,
    explanation: "Entre los 6 y 8 meses el lactante logra sentarse sin apoyo, realiza transferencia de objetos entre ambas manos, emite balbuceo bisilábico y suele aparecer la ansiedad ante extraños.",
    distractors: [
      "A) A los 2 meses recién levanta la cabeza en prono y sonríe socialmente.",
      "B) A los 4 meses logra sostén cefálico firme y lleva objetos a la boca, pero aún no se sienta sin apoyo.",
      "D) A los 18 meses camina solo, corre rígido y dice 10–15 palabras con intención.",
      "E) A los 24 meses arma frases de 2 palabras y patea una pelota."
    ],
    source: "NTS CRED — MINSA"
  },
  {
    id: "q-ped-05",
    area: "Pediatría",
    topic: "Enfermedad de Kawasaki",
    question: "Niño de 3 años presenta fiebre alta persistente durante 6 días que no cede a antibióticos. Al examen: inyección conjuntival bilateral sin secreción, labios fisurados y lengua en fresa, exantema polimorfo en tronco, edema eritematoso en dorso de manos y adenopatía cervical derecha de 2 cm. ¿Cuál es el tratamiento de elección para prevenir aneurismas coronarios?",
    options: [
      "Penicilina benzatínica intramuscular dosis única",
      "Inmunoglobulina intravenosa (IGIV) en dosis única más ácido acetilsalicílico",
      "Aciclovir intravenoso por 10 días",
      "Dexametasona nebulizada cada 12 horas",
      "Solo paracetamol y observación domiciliaria"
    ],
    correct: 1,
    explanation: "Cumple criterios diagnósticos de enfermedad de Kawasaki (fiebre ≥5 días + ≥4 de 5 criterios clínicos). La complicación más grave son los aneurismas de las arterias coronarias, cuya incidencia disminuye drásticamente con IGIV (2 g/kg) más AAS iniciados preferentemente antes del día 10 de enfermedad.",
    distractors: [
      "A) La penicilina trata la escarlatina (estreptococo), no el síndrome de Kawasaki.",
      "C) El aciclovir se indica en infecciones herpéticas.",
      "D) Los corticoides nebulizados no tratan vasculitis sistémica.",
      "E) Dejar sin tratamiento específico conlleva hasta 20–25% de riesgo de aneurismas coronarios."
    ],
    source: "Pediatría EsSalud / AHA"
  },

  // ===================== NEONATOLOGÍA (5) =====================
  {
    id: "q-neo-01",
    area: "Neonatología",
    topic: "RCP neonatal",
    question: "Recién nacido a término por cesárea nace flácido y en apnea. Tras realizar los pasos iniciales (calentar, secar, estimular y posicionar la vía aérea) durante los primeros 30 segundos, el neonato continúa en apnea y su frecuencia cardiaca es de 76 lpm. Según el algoritmo actual de RCP neonatal, ¿cuál es el paso inmediato siguiente?",
    options: [
      "Iniciar inmediatamente compresiones torácicas 3:1",
      "Iniciar ventilación a presión positiva (VPP) con aire ambiente (FiO2 21%) y monitorear SatO2/ECG",
      "Administrar adrenalina endovenosa por vena umbilical",
      "Asignar puntaje de APGAR y esperar 5 minutos para decidir",
      "Administrar bicarbonato de sodio en bolo rápido"
    ],
    correct: 1,
    explanation: "Si tras los pasos iniciales (en el primer 'minuto dorado') el neonato presenta apnea, jadeo o FC <100 lpm, la intervención prioritaria es iniciar Ventilación a Presión Positiva (VPP) con FiO2 21% en ≥35 semanas. Las compresiones torácicas se indican recién cuando la FC permanece <60 lpm pese a 30 segundos de VPP efectiva.",
    distractors: [
      "A) Las compresiones no se inician antes de asegurar una VPP efectiva y solo si FC <60 lpm.",
      "C) La adrenalina se indica si la FC sigue <60 lpm tras VPP y compresiones coordinadas.",
      "D) Nunca se espera el APGAR para iniciar o continuar la reanimación.",
      "E) El bicarbonato no es parte del algoritmo estándar inicial de RCP neonatal."
    ],
    source: "AAP/AHA — RCP Neonatal / MINSA"
  },
  {
    id: "q-neo-02",
    area: "Neonatología",
    topic: "Sepsis neonatal",
    question: "Recién nacido de 18 horas de vida (antecedente de RPM de 22 horas y fiebre materna intraparto) inicia letargia, pobre succión, hipothermia (35.8 °C) y dificultad respiratoria. Se sospecha sepsis neonatal temprana. ¿Cuáles son los agentes más frecuentes y el esquema antibiótico empírico inicial?",
    options: [
      "Staphylococcus epidermidis y Candida; vancomicina más fluconazol",
      "Streptococcus agalactiae (GBS), E. coli y Listeria monocytogenes; ampicilina más gentamicina",
      "Pseudomonas aeruginosa; ceftazidima más meropenem",
      "Mycoplasma pneumoniae; azitromicina oral",
      "Haemophilus influenzae tipo b; amoxicilina-clavulánico oral"
    ],
    correct: 1,
    explanation: "La sepsis neonatal temprana (<72 horas) ocurre por transmisión vertical y los gérmenes clásicos son S. agalactiae (EGB), E. coli y Listeria monocytogenes. El tratamiento empírico de primera línea en guías MINSA y EsSalud es ampicilina (cubre EGB y Listeria) más gentamicina (cubre gramnegativos).",
    distractors: [
      "A) y C) Corresponden a etiología y cobertura de sepsis neonatal tardía (>72 h) nosocomial.",
      "D) Mycoplasma no es causa típica de sepsis neonatal temprana.",
      "E) En sepsis neonatal el tratamiento siempre es parenteral IV, nunca oral."
    ],
    source: "Guía de Neonatología — MINSA / EsSalud"
  },
  {
    id: "q-neo-03",
    area: "Neonatología",
    topic: "Ictericia neonatal",
    question: "Recién nacido a término de 16 horas de vida presenta ictericia visible en cara, tórax y abdomen. Madre grupo O Rh(+), bebé grupo A Rh(+). Bilirrubina total: 13.5 mg/dL (a predominio indirecto). ¿Cuál es la afirmación correcta respecto a este caso?",
    options: [
      "Es una ictericia fisiológica normal que solo requiere baños de sol",
      "Toda ictericia en las primeras 24 horas es patológica; sospechar incompatibilidad ABO y solicitar Coombs directo",
      "Corresponde a atresia de vías biliares porque la bilirrubina indirecta predomina",
      "Indica lactancia materna insuficiente (ictericia por leche materna) que aparece al nacer",
      "Requiere suspensión definitiva de la lactancia materna"
    ],
    correct: 1,
    explanation: "La aparición de ictericia en las primeras 24 horas de vida siempre es patológica. El binomio madre O / hijo A sugiere hemólisis por incompatibilidad ABO (confirmar con Coombs directo, hemograma y reticulocitos) e iniciar fototerapia según curvas horarias de Bhutani/AAP.",
    distractors: [
      "A) La ictericia fisiológica aparece después de las 24 h (habitualmente día 2–3).",
      "C) La atresia de vías biliares produce ictericia colestásica (bilirrubina directa elevada), acolia y coluria.",
      "D) La ictericia por leche materna es tardía (suele aparecer después de la primera semana).",
      "E) No se suspende la lactancia materna en la incompatibilidad ABO."
    ],
    source: "Guía de Ictericia Neonatal — EsSalud"
  },
  {
    id: "q-neo-04",
    area: "Neonatología",
    topic: "SDR neonatal",
    question: "Prematuro de 30 semanas nacido por parto vaginal sin corticoides prenatales presenta aleteo nasal, quejido espiratorio, retracciones intercostales y cianosis progresiva desde la primera hora de vida. La radiografía de tórax muestra infiltrado reticulogranular difuso ('vidrio esmerilado') y broncograma aéreo. ¿Cuál es el diagnóstico y fisiopatología?",
    options: [
      "Taquipnea transitoria del RN; retraso en la reabsorción de líquido pulmonar",
      "Enfermedad de membrana hialina (SDR); déficit de surfactante pulmonar",
      "Síndrome de aspiración meconial; obstrucción mecánica de vía aérea",
      "Hernia diafragmática congénita; hipoplasia pulmonar unilateral",
      "Neumonía intrauterina por hongos; fibrosis alveolar"
    ],
    correct: 1,
    explanation: "La clínica en un prematuro <34 semanas sin maduración pulmonar más el patrón radiográfico en 'vidrio esmerilado' con broncograma aéreo son clásicos de la enfermedad de membrana hialina (SDR del prematuro), debida a inmadurez de neumocitos tipo II y déficit de surfactante. Manejo: CPAP nasal precoz y surfactante endotraqueal.",
    distractors: [
      "A) La TTRN ocurre en RN a término o cesárea electiva y muestra líquido en cisuras con curso leve.",
      "C) El SAM ocurre en RN postérmino con líquido amniótico meconial.",
      "D) La hernia diafragmática presenta asas intestinales en tórax y abdomen excavado.",
      "E) La etiología típica del SDR del prematuro es deficiencia de surfactante, no infección fúngica."
    ],
    source: "Neonatología MINSA / EsSalud"
  },
  {
    id: "q-neo-05",
    area: "Neonatología",
    topic: "Atención inmediata RN",
    question: "En la sala de atención inmediata, nace un recién nacido a término vigoroso con peso de 3,200 g. Para la profilaxis de la enfermedad hemorrágica del recién nacido, ¿qué dosis y vía de administración de vitamina K1 (fitomenadiona) corresponde según la Norma Técnica del MINSA?",
    options: [
      "1 mg vía intramuscular (muslo anterolateral) en dosis única",
      "10 mg vía endovenosa cada 24 horas por 3 días",
      "0.5 mg vía subcutánea a las 72 horas",
      "5 mg vía oral al mes de vida",
      "No requiere vitamina K si nació con peso adecuado"
    ],
    correct: 0,
    explanation: "Todos los recién nacidos deben recibir profilaxis para enfermedad hemorrágica del RN con vitamina K1 (fitomenadiona) IM en el tercio medio del muslo: 1 mg IM si el peso es ≥1,500 g (y 0.5 mg IM si es <1,500 g).",
    distractors: [
      "B) 10 mg IV es una sobredosis innecesaria para profilaxis.",
      "C) La dosis de 0.5 mg corresponde a RN <1,500 g, y la vía es IM inmediata.",
      "D) La vía IM inmediata es mucho más eficaz para prevenir la forma tardía.",
      "E) La profilaxis es universal independientemente del peso."
    ],
    source: "NTS Atención Neonatal — MINSA"
  },

  // ===================== MEDICINA INTERNA (5) =====================
  {
    id: "q-med-01",
    area: "Medicina Interna",
    topic: "Tuberculosis pulmonar",
    question: "Varón de 31 años con tos productiva de 3 semanas, baja de peso y sudoración nocturna. Baciloscopía de esputo: BK (++) sin factores de riesgo para TB-MDR ni resistencia a rifampicina en Xpert MTB/RIF. Según la NTS de Tuberculosis del MINSA, ¿cuál es el esquema de primera línea para TB sensible?",
    options: [
      "2 meses de HRZE (diario) + 4 meses de HR (segunda fase)",
      "6 meses de monoterapia con isoniacida sola",
      "1 mes de HRZE + 11 meses de etambutol y pirazinamida",
      "2 meses de ciprofloxacino + 4 meses de rifampicina",
      "9 meses de amikacina intramuscular diaria"
    ],
    correct: 0,
    explanation: "El esquema para tuberculosis pulmonar sensible en la NTS del MINSA consta de 2 fases (6 meses totales): primera fase intensiva diaria de 2 meses con Isoniacida (H), Rifampicina (R), Pirazinamida (Z) y Etambutol (E), seguida de segunda fase de continuación de 4 meses con H + R.",
    distractors: [
      "B) La monoterapia genera resistencia farmacológica rápidamente.",
      "C) El etambutol y la pirazinamida no conforman la segunda fase de 11 meses.",
      "D) y E) Corresponden a fármacos de segunda línea/esquemas resistentes, no a TB sensible."
    ],
    source: "NTS Control de la Tuberculosis — MINSA"
  },
  {
    id: "q-med-02",
    area: "Medicina Interna",
    topic: "Neumonía (CURB-65)",
    question: "Varón de 72 años acude por fiebre, tos con expectoración herrumbrosa y desorientación leve. Examen físico: FR 32 rpm, PA 84/54 mmHg, FC 116 lpm. Laboratorio: urea sérica elevada (BUN 26 mg/dL). ¿Cuál es su puntaje CURB-65 y la conducta adecuada?",
    options: [
      "CURB-65 de 1 punto; tratamiento ambulatorio con amoxicilina oral",
      "CURB-65 de 2 puntos; observación en domicilio con visita médica",
      "CURB-65 de 5 puntos; manejo en UCI con antibioticoterapia IV combinada (β-lactámico + macrólido o fluoroquinolona)",
      "CURB-65 de 0 puntos; solo antipiréticos",
      "CURB-65 de 3 puntos; alta con azitromicina oral"
    ],
    correct: 2,
    explanation: "Suma 1 punto por cada criterio de CURB-65: Confusión (1), Urea/BUN >19 mg/dL (1), FR ≥30 (1), PA <90/60 (1) y edad ≥65 años (1) → Total: 5 puntos (altísima mortalidad). Requiere ingreso a UCI y cobertura parenteral combinada (ceftriaxona + azitromicina o fluoroquinolona respiratoria).",
    distractors: [
      "A), B) y D) Subestiman gravemente la escala y la mortalidad del paciente.",
      "E) Incluso un puntaje de 3 exige hospitalización/evaluación UCI, jamás alta oral."
    ],
    source: "Guía NAC — EsSalud / IDSA"
  },
  {
    id: "q-med-03",
    area: "Medicina Interna",
    topic: "ECV isquémico",
    question: "Mujer de 68 años hipertensa presenta bruscamente hemiparesia derecha y afasia de expresión hace 90 minutos. Al examen: PA 176/98 mmHg, glicemia capilar 128 mg/dL. ¿Cuál es el primer estudio de imagen obligatorio que debe realizarse en Emergencia antes de decidir cualquier terapia de reperfusión?",
    options: [
      "Angiografía cerebral convencional invasiva",
      "Tomografía (TEM) cerebral sin contraste",
      "Electroencefalograma de 24 horas",
      "Ecografía Doppler de miembros inferiores",
      "Radiografía de cráneo anteroposterior y lateral"
    ],
    correct: 1,
    explanation: "En todo paciente con sospecha de ECV agudo, la TEM cerebral sin contraste es el primer estudio urgente para diferenciar rápidamente ECV isquémico de hemorrágico. Al estar en ventana terapéutica (<4.5 h), sin hemorragia y con PA <185/110 mmHg, será candidata a trombólisis IV con alteplasa.",
    distractors: [
      "A) La angiografía invasiva retrasa el diagnóstico inicial y no es el primer paso.",
      "C) El EEG se usa para crisis epilépticas, no para descartar hemorragia cerebral aguda.",
      "D) El Doppler de MMII evalúa TVP.",
      "E) La radiografía de cráneo no visualiza parénquima cerebral ni sangrado."
    ],
    source: "Guía de ECV Agudo — EsSalud / AHA"
  },
  {
    id: "q-med-04",
    area: "Medicina Interna",
    topic: "Cetoacidosis diabética",
    question: "Joven de 19 años con diabetes mellitus tipo 1 acude por vómitos, dolor abdominal y respiración de Kussmaul. Laboratorio: glucosa 430 mg/dL, pH 7.14, HCO3 9 mEq/L, cetonuria (+++), potasio sérico 2.9 mEq/L. ¿Cuál es la secuencia terapéutica correcta en este momento?",
    options: [
      "Iniciar insulina regular en bolo e infusión inmediatamente antes de medir potasio",
      "Administrar hidratación con NaCl 0.9% y reponer potasio IV ANTES de iniciar insulina",
      "Administrar solo bicarbonato de sodio y dar de alta al normalizar la glucosa",
      "Administrar metformina oral 850 mg con agua",
      "Restringir líquidos para evitar edema cerebral"
    ],
    correct: 1,
    explanation: "El paciente cursa con cetoacidosis diabética severa e hipokalemia grave (K <3.3 mEq/L). La insulina desplaza potasio hacia el intracelular pudiendo provocar arritmias letales; por ello, primero se inicia hidratación con NaCl 0.9% y reposición de potasio IV, retrasando la insulina hasta lograr K ≥3.3 mEq/L.",
    distractors: [
      "A) Iniciar insulina con K de 2.9 mEq/L puede desencadenar paro cardiaco por hipokalemia.",
      "C) El bicarbonato solo se valora con pH <6.9 y jamás se da de alta en CAD.",
      "D) La metformina no trata una cetoacidosis diabética.",
      "E) La deshidratación es grave y la fluidoterapia es pilar fundamental."
    ],
    source: "ADA / Guía de Emergencias Endocrinológicas EsSalud"
  },
  {
    id: "q-med-05",
    area: "Medicina Interna",
    topic: "Dengue MINSA",
    question: "Varón de 26 años procedente de Piura acude al 5.° día de fiebre con dolor abdominal intenso y continuo, vómitos persistentes (4 episodios en 2 h) y sangrado gingival espontáneo. Hemograma: plaquetas 42,000/µL y aumento del hematocrito en 22%. Según la guía MINSA de dengue, ¿cómo se clasifica y qué conducta corresponde?",
    options: [
      "Dengue sin signos de alarma (Grupo A); alta con paracetamol y AINEs",
      "Dengue con signos de alarma (Grupo B2); hospitalización e hidratación IV con cristaloides isotónicos",
      "Dengue descartado por estar en el 5.° día",
      "Indicar ácido acetilsalicílico (aspirina) para bajar la fiebre",
      "Transfusión inmediata de plaquetas de rutina aunque no haya sangrado grave"
    ],
    correct: 1,
    explanation: "Dolor abdominal intenso, vómitos persistentes, sangrado de mucosas y hemoconcentración con plaquetopenia definen dengue con signos de alarma (Grupo B2 según MINSA). Requiere observación hospitalaria, monitoreo estricto e hidratación parenteral con cristaloides (NaCl 0.9% o lactato Ringer).",
    distractors: [
      "A) y D) Los AINEs y el AAS están estrictamente contraindicados en dengue por riesgo hemorrágico.",
      "C) Los signos de alarma aparecen precisamente en la fase crítica (alrededor del día 4–6, cuando cae la fiebre).",
      "E) No se transfunden plaquetas profilácticamente solo por el recuento; solo ante sangrado grave/masivo."
    ],
    source: "NTS Atención Clínica de Dengue — MINSA"
  },

  // ===================== SALUD PÚBLICA Y BÁSICAS (5) =====================
  {
    id: "q-spb-01",
    area: "Salud Pública y Básicas",
    topic: "Pruebas diagnósticas",
    question: "Un test rápido para detección de VIH aplicado en una campaña obtuvo: 90 verdaderos positivos, 10 falsos negativos, 180 verdaderos negativos y 20 falsos positivos. ¿Cuál es la sensibilidad de esta prueba diagnóstica?",
    options: [
      "80%",
      "81.8%",
      "90%",
      "94.7%",
      "50%"
    ],
    correct: 2,
    explanation: "Sensibilidad = VP / (VP + FN) = 90 / (90 + 10) = 90 / 100 = 90%. (Nota: la especificidad sería VN / (VN + FP) = 180 / 200 = 90%, y el VPP sería 90 / 110 = 81.8%).",
    distractors: [
      "A) 80% no corresponde a ningún parámetro de la tabla 2×2 planteada.",
      "B) 81.8% (90/110) corresponde al Valor Predictivo Positivo (VPP), no a la sensibilidad.",
      "D) 94.7% (180/190) corresponde al Valor Predictivo Negativo (VPN).",
      "E) 50% resulta de un cálculo erróneo."
    ],
    source: "Epidemiología y Bioestadística — EsSalud"
  },
  {
    id: "q-spb-02",
    area: "Salud Pública y Básicas",
    topic: "Diseños epidemiológicos",
    question: "Un equipo de investigadores desea estudiar los factores de riesgo asociados a una enfermedad muy rara (incidencia 2 por 100,000 habitantes) con largo periodo de latencia, disponiendo de presupuesto y tiempo limitados. ¿Cuál es el diseño epidemiológico más eficiente y qué medida de asociación calcula?",
    options: [
      "Estudio de cohortes prospectivo; Riesgo Relativo (RR)",
      "Estudio de casos y controles; Odds Ratio (OR)",
      "Ensayo clínico aleatorizado; Número Necesario a Tratar (NNT)",
      "Estudio transversal descriptivo; tasa de letalidad",
      "Serie de casos; riesgo atribuible poblacional"
    ],
    correct: 1,
    explanation: "El estudio de casos y controles parte del efecto (enfermedad) hacia la exposición pasada. Es el diseño analítico más rápido, económico y adecuado para enfermedades raras o con largo periodo de latencia; estima la asociación mediante el Odds Ratio (OR).",
    distractors: [
      "A) Una cohorte prospectiva sería sumamente costosa y lenta para una enfermedad muy rara.",
      "C) Los ensayos clínicos no se emplean para exponer éticamente a factores de riesgo.",
      "D) El estudio transversal mide prevalencia simultánea sin temporalidad clara.",
      "E) La serie de casos no tiene grupo comparador y no estima asociación causal."
    ],
    source: "Epidemiología Analítica — EsSalud"
  },
  {
    id: "q-spb-03",
    area: "Salud Pública y Básicas",
    topic: "Niveles de prevención",
    question: "En el marco de la historia natural de la enfermedad de Leavell y Clark, ¿a qué nivel de prevención corresponde la realización periódica de pruebas de Papanicolaou / detección de VPH en mujeres asintomáticas para detectar lesiones precancerosas de cuello uterino?",
    options: [
      "Prevención primaria — promoción de la salud",
      "Prevención primaria — protección específica",
      "Prevención secundaria — diagnóstico precoz y tratamiento oportuno",
      "Prevención terciaria — rehabilitación",
      "Prevención cuaternaria — evitar yatrogenia"
    ],
    correct: 2,
    explanation: "Los programas de tamizaje (cribado) como PAP, prueba de VPH, mamografía o baciloscopía en sintomáticos buscan identificar la enfermedad en estadio subclínico o precoz para tratarla oportunamente; pertenecen a la prevención secundaria.",
    distractors: [
      "A) Promoción de la salud incluye educación sanitaria y estilos de vida saludables.",
      "B) Protección específica incluye la vacunación contra VPH (prevención primaria).",
      "D) La rehabilitación actúa cuando ya existen secuelas establecidas.",
      "E) La prevención cuaternaria protege frente a sobremedicalización."
    ],
    source: "Salud Pública — MINSA / Leavell y Clark"
  },
  {
    id: "q-spb-04",
    area: "Salud Pública y Básicas",
    topic: "Anatomía quirúrgica",
    question: "Durante una colecistectomía laparoscópica se diseca cuidadosamente el triángulo hepatocístico (de Calot) para lograr la visión crítica de seguridad. ¿Qué estructura vascular se busca identificar y ligar habitualmente en su interior, y cuáles son los límites clásicos de este triángulo?",
    options: [
      "Arteria hepática izquierda; vena cava, colédoco y duodeno",
      "Arteria cística; conducto cístico, conducto hepático común y borde inferior del hígado",
      "Vena porta; arteria mesentérica superior y páncreas",
      "Arteria esplénica; ligamento redondo y estómago",
      "Arteria gastroduodenal; conducto pancreático y bazo"
    ],
    correct: 1,
    explanation: "El triángulo de Calot (hepatocístico) está delimitado por el conducto cístico (inferior/lateral), el conducto hepático común (medial) y el borde inferior del hígado (superior). Su contenido clave es la arteria cística, que debe identificarse claramente para evitar lesiones de la vía biliar principal.",
    distractors: [
      "A), C), D) y E) Corresponden a estructuras y regiones anatómicas distintas al pedículo vesicular."
    ],
    source: "Anatomía Quirúrgica Aplicada — EsSalud"
  },
  {
    id: "q-spb-05",
    area: "Salud Pública y Básicas",
    topic: "Farmacología / Toxicología",
    question: "Un agricultor es traído a Emergencia desde una zona rural presentando miosis puntiforme, sialorrea profusa, broncorrea, lagrimeo, bradicardia y fasciculaciones musculares tras exposición a un insecticida. ¿Cuál es el síndrome probable y el antídoto inicial prioritario?",
    options: [
      "Intoxicación por paracetamol; N-acetilcisteína IV",
      "Intoxicación por benzodiazepinas; flumazenil IV",
      "Síndrome colinérgico por organofosforados/carbamatos; atropina IV",
      "Intoxicación por opioides; naloxona IV",
      "Intoxicación por warfarina; vitamina K1 IV"
    ],
    correct: 2,
    explanation: "Los síntomas muscarínicos (miosis, sialorrea, broncorrea, lagrimeo, diarrea, bradicardia) y nicotínicos (fasciculaciones) son característicos de inhibidores de la acetilcolinesterasa (organofosforados o carbamatos). El antídoto prioritario para salvar la vida (secar secreciones bronquiales) es la atropina IV.",
    distractors: [
      "A) N-acetilcisteína revierte la toxicidad hepática por paracetamol.",
      "B) Flumazenil es antagonista de benzodiazepinas.",
      "D) Naloxona revierte depresión respiratoria por opioides.",
      "E) Vitamina K1 revierte anticoagulación por warfarina."
    ],
    source: "Farmacología Clínica y Toxicología — EsSalud"
  }
];
