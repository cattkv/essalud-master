// Catálogo inicial de temas de alta rentabilidad para el Internado Médico de EsSalud (7 áreas)
window.ESSALUD_AREAS = [
  "Cirugía",
  "Obstetricia",
  "Ginecología",
  "Pediatría",
  "Neonatología",
  "Medicina Interna",
  "Salud Pública y Básicas"
];

window.ESSALUD_DEFAULT_TOPICS = [
  // CIRUGÍA (8)
  {
    id: "cir-01",
    area: "Cirugía",
    title: "Apendicitis aguda",
    priority: "Muy alta",
    pearl: "Dolor periumbilical que migra a FID (cronología de Murphy), anorexia y fiebre baja. Alvarado ≥7 indica alta probabilidad; en gestantes o duda diagnóstica usar ecografía (luego RM en embarazo)."
  },
  {
    id: "cir-02",
    area: "Cirugía",
    title: "Obstrucción intestinal",
    priority: "Muy alta",
    pearl: "Primera causa de ID: bridas/adherencias posquirúrgicas (luego hernias). Primera causa de IG: neoplasia de colon izquierdo/sigma (y vólvulo de sigmoides en altura). Manejo inicial: NPO, SNG, hidratación y ATB si estrangulación."
  },
  {
    id: "cir-03",
    area: "Cirugía",
    title: "Patología biliar (colecistitis y colangitis)",
    priority: "Muy alta",
    pearl: "Murphy ecográfico (+) y pared >3-4 mm: colecistitis aguda (colecistectomía laparoscópica temprana). Tríada de Charcot (fiebre, ictericia, dolor HCD) = colangitis aguda; + shock + trastorno de conciencia = péntada de Reynolds (descompresión por CPRE)."
  },
  {
    id: "cir-04",
    area: "Cirugía",
    title: "Hernias abdominales y complicadas",
    priority: "Alta",
    pearl: "Hernia inguinal indirecta pasa lateral a los vasos epigástricos inferiores (persistencia del conducto peritoneo-vaginal). La femoral/crural es más frecuente en mujeres y tiene el mayor riesgo de estrangulación."
  },
  {
    id: "cir-05",
    area: "Cirugía",
    title: "Trauma abdominal y shock hemorrágico",
    priority: "Muy alta",
    pearl: "En trauma cerrado inestable: e-FAST (+)= laparotomía exploradora inmediata (no tomografía). En trauma cerrado el órgano más lesionado es el bazo; en penetrante por arma blanca es el hígado y por proyectil es el intestino delgado."
  },
  {
    id: "cir-06",
    area: "Cirugía",
    title: "Úlcera péptica perforada y hemorragia digestiva",
    priority: "Alta",
    pearl: "Dolor súbito en puñalada con abdomen en tabla y neumoperitoneo (signo de Popper/Jobert): úlcera perforada → estabilización + cirugía (parche de Graham). En HDA variceal: terlipresina/octreótido + ceftriaxona + ligadura endoscópica."
  },
  {
    id: "cir-07",
    area: "Cirugía",
    title: "Patología anorrectal (hemorroides, fisura, absceso)",
    priority: "Media",
    pearl: "Fisura anal crónica: tríada de Brodie (papila hipertrófica, úlcera, colgajo centinela) más frecuente en línea media posterior. Absceso perianal: drenaje quirúrgico urgente (regla de Goodsall para fístulas)."
  },
  {
    id: "cir-08",
    area: "Cirugía",
    title: "Quemaduras y reanimación inicial",
    priority: "Alta",
    pearl: "Fórmula de Parkland: 4 mL × kg × %SCQ (solo 2° y 3° grado) de lactato Ringer; mitad en primeras 8 h desde la quemadura y mitad en las 16 h siguientes. Meta de diuresis adulto: ≥0.5 mL/kg/h."
  },

  // OBSTETRICIA (8)
  {
    id: "obs-01",
    area: "Obstetricia",
    title: "Preeclampsia, eclampsia y síndrome HELLP",
    priority: "Muy alta",
    pearl: "PA ≥140/90 después de las 20 ss + proteinuria (≥300 mg/24 h) o criterios de severidad (PA ≥160/110, plaq <100 mil, TGO/TGP ≥2×, Cr >1.1, edema pulmonar, síntomas neurológicos). Prevención de convulsiones: sulfato de magnesio (Zuspan)."
  },
  {
    id: "obs-02",
    area: "Obstetricia",
    title: "Hemorragias de la I mitad (aborto, ectópico, mola)",
    priority: "Muy alta",
    pearl: "Embarazo ectópico: amenorrea + dolor pélvico + sangrado escaso + β-hCG positiva con útero vacío (localización más frecuente: ampolla tubárica). Mola hidatiforme: útero > EG, quistes tecaluteínicos, imagen en 'copos de nieve' o 'panal de abejas'."
  },
  {
    id: "obs-03",
    area: "Obstetricia",
    title: "Hemorragias de la II mitad (PP, DPPNI, rotura uterina)",
    priority: "Muy alta",
    pearl: "Placenta previa: sangrado rojo rutilante, indoloro, útero blando (PROHIBIDO tacto vaginal). DPPNI: sangrado oscuro, dolor intenso, hipertonía uterina y SFA (causa más común de CID obstétrica). Rotura uterina: antecedente de cesárea + pérdida de presentación."
  },
  {
    id: "obs-04",
    area: "Obstetricia",
    title: "Hemorragia posparto (HPP) y las 4 T",
    priority: "Muy alta",
    pearl: "Causa más frecuente: Atonía uterina (Tono, ~70-80%). Manejo inicial (Código Rojo MINSA): doble vía, cristaloides, masaje uterino + oxitocina IV (primera línea), luego ergometrina (si no HTA) o misoprostol; considerar ácido tranexámico temprano."
  },
  {
    id: "obs-05",
    area: "Obstetricia",
    title: "Sepsis materna y corioamnionitis",
    priority: "Alta",
    pearl: "Fiebre materna ≥38 °C + taquicardia materna/fetal, leucocitosis, útero doloroso o líquido fétido: corioamnionitis → antibioticoterapia (ampicilina + gentamicina; añadir clindamicina/metronidazol si cesárea) y culminación del embarazo."
  },
  {
    id: "obs-06",
    area: "Obstetricia",
    title: "Rotura prematura de membranas (RPM) y amenaza de parto pretérmino",
    priority: "Alta",
    pearl: "Confirmación: especuloscopía (salida de líquido), test de helecho o nitrazina. En RPM <34 ss: corticoides (betametasona o dexametasona) + antibiótico de latencia (ampicilina + eritromicina). Sulfato de Mg para neuroprotección <32 ss."
  },
  {
    id: "obs-07",
    area: "Obstetricia",
    title: "Anemia en el embarazo (Norma MINSA)",
    priority: "Alta",
    pearl: "Diagnóstico gestacional (a nivel del mar): Hb <11 g/dL (I y III trim) o <10.5 g/dL (II trim). Suplementación preventiva desde semana 14: 60 mg de hierro elemental + 400 µg de ácido fólico/día; tratamiento: 120 mg/día de hierro elemental."
  },
  {
    id: "obs-08",
    area: "Obstetricia",
    title: "Diabetes gestacional y control prenatal",
    priority: "Alta",
    pearl: "Tamizaje universal entre 24–28 ss (TTOG 75 g: ayunas ≥92, 1 h ≥180, 2 h ≥153 mg/dL). Primera línea de manejo: dieta + ejercicio; si no hay control, insulina. Mínimo 6 controles prenatales reenfocados según MINSA."
  },

  // GINECOLOGÍA (8)
  {
    id: "gin-01",
    area: "Ginecología",
    title: "Cáncer de cérvix y tamizaje MINSA",
    priority: "Muy alta",
    pearl: "Asociado a VPH de alto riesgo (16 y 18). Tamizaje MINSA: IVAA (30–49 años), Papanicolaou y prueba molecular de VPH según grupo etario. Estadiaje FIGO; en carcinoma microinvasor/IA–IIA valorar cirugía, en IIB+ quimiorradioterapia."
  },
  {
    id: "gin-02",
    area: "Ginecología",
    title: "Cáncer de mama y patología benigna",
    priority: "Muy alta",
    pearl: "Carcinoma ductal infiltrante es el tipo más frecuente. Tamizaje con mamografía (40–69 años según NTS MINSA/EsSalud). BI-RADS 4 y 5 requieren biopsia. Fibroadenoma: móvil, indoloro, en jóvenes; quiste: confirmado por ecografía."
  },
  {
    id: "gin-03",
    area: "Ginecología",
    title: "Hemorragia uterina anormal (PALM-COEIN)",
    priority: "Alta",
    pearl: "Estructurales (PALM): Pólipo, Adenomiosis, Leiomioma (mioma submucoso sangra más), Malignidad/hiperplasia. No estructurales (COEIN): Coagulopatía, Ovulatoria, Endometrial, Iatrogénica, No clasificada. En posmenopáusica con sangrado descartar cáncer de endometrio (grosor >4 mm)."
  },
  {
    id: "gin-04",
    area: "Ginecología",
    title: "Vulvovaginitis e ITS (manejo sindrómico MINSA)",
    priority: "Muy alta",
    pearl: "Vaginosis bacteriana (Gardnerella): pH >4.5, olor a pescado (KOH+), células clave → metronidazol. Tricomoniasis: flujo espumoso verdoso, cérvix en fresa → metronidazol (tratar pareja). Candidiasis: flujo grumoso blanco, prurito, pH <4.5 → fluconazol/clotrimazol."
  },
  {
    id: "gin-05",
    area: "Ginecología",
    title: "Enfermedad inflamatoria pélvica (EIP)",
    priority: "Alta",
    pearl: "Dolor hipogástrico + movilización cervical dolorosa + dolor anexial. Etiología: N. gonorrhoeae y C. trachomatis. Esquema ambulatorio: ceftriaxona IM dosis única + doxiciclina 14 días ± metronidazol."
  },
  {
    id: "gin-06",
    area: "Ginecología",
    title: "Síndrome de ovario poliquístico (SOP)",
    priority: "Alta",
    pearl: "Criterios de Rotterdam (2 de 3): oligo/anovulación, hiperandrogenismo clínico/bioquímico y ovarios poliquísticos en ecografía. Primera línea: cambios de estilo de vida; si no desea embarazo: ACO combinados; si anovulación e infertilidad: letrozol."
  },
  {
    id: "gin-07",
    area: "Ginecología",
    title: "Anticoncepción y criterios de elegibilidad OMS",
    priority: "Alta",
    pearl: "Categoría 4 (contraindicación absoluta) para ACO combinados: migraña con aura, antecedente de TVP/TEP, HTA ≥160/100, cáncer de mama actual, lactancia <6 ss posparto, tabaquismo ≥15 cig/día en ≥35 años."
  },
  {
    id: "gin-08",
    area: "Ginecología",
    title: "Prolapso de órganos pélvicos y torsión anexial",
    priority: "Media",
    pearl: "Dolor pélvico agudo unilateral súbito + náuseas + masa anexial: sospechar torsión ovárica (emergencia quirúrgica, ecografía Doppler; intentar detorsión en edad fértil)."
  },

  // PEDIATRÍA (8)
  {
    id: "ped-01",
    area: "Pediatría",
    title: "EDA y deshidratación (Planes A, B y C MINSA)",
    priority: "Muy alta",
    pearl: "Etiología viral más frecuente: rotavirus. Plan A (sin deshidratación): SRO + zinc (10–20 mg/día × 10 días) + alimentación. Plan B (deshidratación leve-moderada): SRO 50–100 mL/kg en 4 h. Plan C (grave/shock): NaCl 0.9% o lactato Ringer IV (100 mL/kg: 30+70 o según edad)."
  },
  {
    id: "ped-02",
    area: "Pediatría",
    title: "Inmunizaciones (Esquema Nacional MINSA)",
    priority: "Muy alta",
    pearl: "RN: BCG + HvB. 2, 4 y 6 m: Pentavalente + IPV/APO + Neumococo (2, 4 y 12 m) + Rotavirus (2 y 4 m). 12 m: SPR (1° dosis), Varicela, Neumococo (3°). 15 m: Antiamarílica (AMA). 18 m: DPT + SPR (2°) + APO refuerzo. 4 años: DPT + APO refuerzo."
  },
  {
    id: "ped-03",
    area: "Pediatría",
    title: "CRED e hitos del desarrollo psicomotor",
    priority: "Alta",
    pearl: "Sostén cefálico: 3 m. Sedestación sin apoyo: 6–8 m. Pinza fina y primeras palabras: 10–12 m. Marcha independiente: 12–15 m. Sube escaleras alternando pies y arma torres de 6 cubos: 2–3 años. Control de esfínter diurno: ~2–3 años."
  },
  {
    id: "ped-04",
    area: "Pediatría",
    title: "IRA: neumonía, bronquiolitis y crup",
    priority: "Muy alta",
    pearl: "Taquipnea OMS: <2 m ≥60 rpm; 2–11 m ≥50 rpm; 1–5 a ≥40 rpm. NAC ambulatoria típica en Perú: amoxicilina a dosis altas (80–90 mg/kg/día). Bronquiolitis (VSR): solo soporte (O2, hidratación). Crup (parainfluenza): dexametasona ± adrenalina nebulizada."
  },
  {
    id: "ped-05",
    area: "Pediatría",
    title: "Anemia infantil y desnutrición aguda/crónica",
    priority: "Muy alta",
    pearl: "Niños 6–59 m: anemia si Hb <11 g/dL (ajustar por altitud). Tratamiento MINSA: 3 mg/kg/día de hierro elemental (6 meses) + control de Hb al mes. Desnutrición aguda: peso/talla baja (Kwashiorkor con edema vs Marasmo emaciado). Desnutrición crónica: talla/edad baja."
  },
  {
    id: "ped-06",
    area: "Pediatría",
    title: "Crisis asmática y SOBA",
    priority: "Alta",
    pearl: "Primera línea en crisis leve-moderada: salbutamol inhalado con aerocámara + corticoide sistémico (prednisona/dexametasona) si moderada-severa. Agregar bromuro de ipratropio y O2 si SatO2 <92–94%; sulfato de Mg IV en crisis refractaria."
  },
  {
    id: "ped-07",
    area: "Pediatría",
    title: "Infección del tracto urinario (ITU) y síndrome nefrótico",
    priority: "Alta",
    pearl: "Síndrome nefrótico pediátrico (cambios mínimos): proteinuria masiva, hipoalbuminemia, edema e hiperlipidemia → prednisona. En lactante febril sin foco, siempre descartar ITU (urocultivo por sondaje o punción suprapúbica)."
  },
  {
    id: "ped-08",
    area: "Pediatría",
    title: "Enfermedades exantemáticas (sarampión, varicela, Kawasaki)",
    priority: "Alta",
    pearl: "Sarampión: manchas de Koplik + triple catarro + exantema cefalocaudal morbiliforme. Kawasaki: fiebre ≥5 días + ≥4 criterios (conjuntivitis bilateral no exudativa, lengua en fresa, adenopatía cervical, exantema, cambios en extremidades) → IGIV + AAS (prevenir aneurisma coronario)."
  },

  // NEONATOLOGÍA (8)
  {
    id: "neo-01",
    area: "Neonatología",
    title: "RCP neonatal (minutos dorados)",
    priority: "Muy alta",
    pearl: "Pasos iniciales (calentar, secar, estimular, posicionar/despejar). Si apnea/boqueo o FC <100 lpm al minuto → VPP (ventilación con presión positiva) con FiO2 21% en ≥35 ss. Si FC <60 lpm tras 30 s de VPP efectiva (MR. SOPA) → intubar + compresiones 3:1 + FiO2 100%."
  },
  {
    id: "neo-02",
    area: "Neonatología",
    title: "Sepsis neonatal temprana y tardía",
    priority: "Muy alta",
    pearl: "Temprana (<72 h): transmisión vertical (S. agalactiae/GBS, E. coli, L. monocytogenes) → esquema empírico: ampicilina + gentamicina. Tardía (>72 h): nosocomial (S. epidermidis, S. aureus, gramnegativos) → valorar vancomicina + amikacina/ceftazidima según unidad."
  },
  {
    id: "neo-03",
    area: "Neonatología",
    title: "Ictericia neonatal (hiperbilirrubinemia)",
    priority: "Muy alta",
    pearl: "Ictericia en las primeras 24 h SIEMPRE es patológica (incompatibilidad ABO/Rh, sepsis). Atresia de vías biliares: ictericia colestásica (BD >2 mg/dL o >20% de BT), acolia y coluria (cirugía de Kasai antes de los 60 días). Fototerapia o exanguinotransfusión según nomograma."
  },
  {
    id: "neo-04",
    area: "Neonatología",
    title: "SDR (membrana hialina) y taquipnea transitoria (TTRN)",
    priority: "Muy alta",
    pearl: "EMH/SDR: prematuro (<34 ss), déficit de surfactante, Rx en 'vidrio esmerilado' con broncograma aéreo → CPAP + surfactante endotraqueal. TTRN: RN a término o cesárea sin labor, líquido en cisuras (pulmón húmedo), curso autolimitado con O2."
  },
  {
    id: "neo-05",
    area: "Neonatología",
    title: "Atención inmediata del recién nacido",
    priority: "Alta",
    pearl: "Profilaxis ocular: eritromicina/tetraciclina/gentamicina (según norma). Profilaxis enfermedad hemorrágica: vitamina K1 IM (1 mg si ≥1500 g, 0.5 mg si <1500 g). Vacunas: BCG + HvB en primeras 12–24 h. Pinzamiento tardío de cordón (2–3 min en RN vigoroso)."
  },
  {
    id: "neo-06",
    area: "Neonatología",
    title: "Asfixia perinatal y APGAR",
    priority: "Alta",
    pearl: "APGAR evalúa respuesta al minuto y 5 min (no decide inicio de RCP). Criterios de asfixia perinatal: pH cordón <7.0 o EB ≤-12, APGAR ≤3 a los 5 min, alteración neurológica (Sarnat) y falla multiorgánica. Hipotermia terapéutica dentro de las primeras 6 h."
  },
  {
    id: "neo-07",
    area: "Neonatología",
    title: "Hipoglucemia neonatal",
    priority: "Alta",
    pearl: "Grupos de riesgo: hijo de madre diabética, PEG/RCIU, GEG, prematuro y sepsis. Sintomática o glucosa <25 mg/dL (<4 h) / <35 mg/dL (4–24 h): bolo de dextrosa 10% 2 mL/kg IV seguido de infusión continua (VIG 4–6 mg/kg/min)."
  },
  {
    id: "neo-08",
    area: "Neonatología",
    title: "Infecciones congénitas (TORCH y sífilis)",
    priority: "Media",
    pearl: "Toxoplasmosis: tríada de Sabin (coriorretinitis, hidrocefalia, calcificaciones difusas). CMV: calcificaciones periventriculares e hipoacusia neurosensorial. Rubéola congénita (Gregg): catarata, sordera y PCA. Sífilis congénita: penicilina G cristalina IV 10 días."
  },

  // MEDICINA INTERNA (8)
  {
    id: "med-01",
    area: "Medicina Interna",
    title: "Tuberculosis pulmonar y esquemas MINSA",
    priority: "Muy alta",
    pearl: "Esquema TBC sensible (NTS MINSA): 2 meses de fase intensiva diaria (HRZE: isoniacida, rifampicina, pirazinamida, etambutol) + 4 meses de fase de continuación 3 veces/sem o diaria (HR). Efectos adversos clásicos: H (neuropatía periférica → piridoxina), R (orina naranja/hepatitis), Z (hiperuricemia), E (neuritis óptica)."
  },
  {
    id: "med-02",
    area: "Medicina Interna",
    title: "Neumonía adquirida en la comunidad (NAC)",
    priority: "Muy alta",
    pearl: "Agente más frecuente: Streptococcus pneumoniae. Escala CURB-65 (Confusión, Urea >7 mmol/L [BUN >19], FR ≥30, PA <90/60, edad ≥65). 0–1: ambulatorio (amoxicilina o macrólido/doxiciclina); 2: hospitalizar; ≥3: UCI (β-lactámico + macrólido o fluoroquinolona respiratoria)."
  },
  {
    id: "med-03",
    area: "Medicina Interna",
    title: "Pancreatitis aguda",
    priority: "Muy alta",
    pearl: "Etiología más frecuente en Perú: litiasis biliar (luego alcohol). Diagnóstico (2 de 3 Atlanta): dolor epigástrico en cinturón, amilasa/lipasa ≥3× LSN (lipasa más específica), imagen compatible. Manejo: hidratación temprana con lactato Ringer, analgesia, nutrición oral/enteral temprana."
  },
  {
    id: "med-04",
    area: "Medicina Interna",
    title: "ECV isquémico y hemorrágico",
    priority: "Muy alta",
    pearl: "Primer estudio urgente: TEM cerebral sin contraste (descartar hemorragia). En ECV isquémico: trombólisis IV con alteplasa dentro de las 4.5 h si no hay contraindicaciones (mantener PA <185/110 antes de trombolizar). Arteria más afectada: cerebral media."
  },
  {
    id: "med-05",
    area: "Medicina Interna",
    title: "Diabetes mellitus y cetoacidosis diabética (CAD)",
    priority: "Muy alta",
    pearl: "CAD: glucosa >250 mg/dL, pH <7.3, HCO3 <18, cetonas (+), anión gap elevado. Manejo inicial: hidratación con NaCl 0.9%, revisar potasio (si K <3.3 reponer antes de insulina) y luego insulina regular IV en infusión continua."
  },
  {
    id: "med-06",
    area: "Medicina Interna",
    title: "Hipertensión arterial e insuficiencia cardiaca",
    priority: "Alta",
    pearl: "Primera línea en HTA con diabetes o ERC/proteinuria: IECA o ARA-II (nunca juntos). En IC con FEVI reducida, pilares que reducen mortalidad: β-bloqueadores (bisoprolol/carvedilol/metoprolol succinato), IECA/ARA-II/ARNI, antagonistas mineralocorticoides (espironolactona) e iSGLT2."
  },
  {
    id: "med-07",
    area: "Medicina Interna",
    title: "Dengue y malaria (guías MINSA)",
    priority: "Muy alta",
    pearl: "Dengue sin signos de alarma (Grupo A): hidratación oral + paracetamol (EVITAR AINEs/AAS). Con signos de alarma (dolor abdominal intenso, vómitos persistentes, sangrado mucoso, letargia, aumento de Hto con caída de plaquetas): Grupo B2, hidratación IV cristaloides. Malaria vivax: cloroquina 3 d + primaquina 7/14 d (descartar déficit G6PD)."
  },
  {
    id: "med-08",
    area: "Medicina Interna",
    title: "Sepsis, shock séptico e injuria renal aguda",
    priority: "Alta",
    pearl: "Sepsis-3: infección + ΔSOFA ≥2. Shock séptico: requiere vasopresores para PAM ≥65 mmHg + lactato >2 mmol/L pese a reanimación con volumen. Vasopresor de primera línea: noradrenalina. Hiperkalemia severa con cambios ECG (ondas T picudas): primero gluconato de calcio IV (estabiliza membrana)."
  },

  // SALUD PÚBLICA Y BÁSICAS (8)
  {
    id: "spb-01",
    area: "Salud Pública y Básicas",
    title: "Indicadores epidemiológicos y pruebas diagnósticas",
    priority: "Muy alta",
    pearl: "Sensibilidad = VP/(VP+FN) (descarta enfermedad si negativa: SnNout). Especificidad = VN/(VN+FP) (confirma si positiva: SpPin). VPP aumenta cuando aumenta la prevalencia. Incidencia mide casos nuevos; prevalencia mide casos nuevos + antiguos."
  },
  {
    id: "spb-02",
    area: "Salud Pública y Básicas",
    title: "Diseños de estudios epidemiológicos",
    priority: "Muy alta",
    pearl: "Casos y controles: retrospectivo, ideal para enfermedades raras, mide Odds Ratio (OR). Cohortes: parte de la exposición hacia el evento, mide Riesgo Relativo (RR) e incidencia. Ensayo clínico aleatorizado: mejor evidencia de causalidad/tratamiento (NNT = 1/RRA)."
  },
  {
    id: "spb-03",
    area: "Salud Pública y Básicas",
    title: "Bioestadística básica y pruebas de hipótesis",
    priority: "Alta",
    pearl: "Error tipo I (α): falso positivo (rechazar H0 siendo verdadera). Error tipo II (β): falso negativo (poder = 1−β). Dos medias independientes normales: t de Student; variables cualitativas independientes: Chi-cuadrado; ≥3 medias normales: ANOVA."
  },
  {
    id: "spb-04",
    area: "Salud Pública y Básicas",
    title: "Vigilancia epidemiológica y notificación obligatoria",
    priority: "Alta",
    pearl: "Enfermedades de notificación inmediata en Perú: peste, cólera, rabia humana, sarampión, fiebre amarilla, dengue grave, parálisis flácida aguda. Brote: aumento inusual de casos en tiempo y lugar. Tasa de letalidad = muertes por la enfermedad / casos de la enfermedad."
  },
  {
    id: "spb-05",
    area: "Salud Pública y Básicas",
    title: "MAIS/MCI, APS y niveles de prevención (Leavell y Clark)",
    priority: "Alta",
    pearl: "Prevención primaria: promoción y protección específica (vacunas). Secundaria: diagnóstico precoz y tratamiento oportuno (PAP, mamografía, baciloscopía). Terciaria: rehabilitación. Cuaternaria: evitar sobremedicalización/iatrogenia."
  },
  {
    id: "spb-06",
    area: "Salud Pública y Básicas",
    title: "Anatomía quirúrgica y obstétrica aplicada",
    priority: "Alta",
    pearl: "Triángulo de Calot: conducto cístico, conducto hepático común y borde inferior del hígado (contiene la arteria cística). Tríada portal: vena porta (posterior), arteria hepática propia (medial/izq) y colédoco (lateral/der). Estrecho superior pélvico: conjugado obstétrico ≥10 cm."
  },
  {
    id: "spb-07",
    area: "Salud Pública y Básicas",
    title: "Farmacología clínica de primera línea",
    priority: "Alta",
    pearl: "Antídoto paracetamol: N-acetilcisteína. Opioides: naloxona. Benzodiazepinas: flumazenil. Organofosforados/carbamatos: atropina (y pralidoxima en organofosforados). Heparina no fraccionada: sulfato de protamina. Warfarina: vitamina K (o plasma/CCP)."
  },
  {
    id: "spb-08",
    area: "Salud Pública y Básicas",
    title: "Gestión sanitaria, indicadores y bioética",
    priority: "Media",
    pearl: "Principios bioéticos: autonomía (consentimiento informado), beneficencia, no maleficencia y justicia. Rendimiento médico = atenciones / horas efectivas; concentración = atenciones / atendidos; extensión de uso = atendidos / población asignada."
  }
];
