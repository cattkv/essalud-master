// Atlas de Repaso Rápido para EsSalud Master: Miniesquemas, Cuadros Comparativos, Miniresúmenes y Nemotecnias
window.ESSALUD_ATLAS = {
  // ==================== MINIESQUEMAS / ALGORITMOS ====================
  schemes: [
    {
      id: "sch-rcp-neo",
      area: "Neonatología",
      title: "RCP Neonatal — Minuto Dorado",
      tag: "Muy alta",
      steps: [
        { label: "Al nacer", title: "Evaluación rápida", detail: "¿A término? ¿Tono muscular? ¿Respira o llora?", tone: "neutral" },
        { label: "Si NO (0–30 s)", title: "Pasos iniciales", detail: "Calentar, secar, estimular, posicionar (olfateo) y aspirar solo si obstrucción.", tone: "teal" },
        { label: "Al minuto", title: "Apnea, jadeo o FC <100", detail: "Iniciar VPP (FiO₂ 21% si ≥35 ss; 21–30% si <35 ss) + monitor SatO₂/ECG.", tone: "amber" },
        { label: "Si no expande", title: "MR. SOPA", detail: "Máscara, Reposicionar, Succión, boca abierta, Presión ↑, vía Aérea alternativa.", tone: "teal" },
        { label: "FC <60 lpm", title: "Compresiones 3:1", detail: "Tras 30 s de VPP efectiva: intubar + FiO₂ 100% + compresiones (3:1).", tone: "red" },
        { label: "Sigue <60 lpm", title: "Adrenalina IV", detail: "0.01–0.03 mg/kg (0.1–0.3 mL/kg de 1:10,000) por vena umbilical.", tone: "red" }
      ],
      pearl: "APGAR NO decide inicio de RCP. La clave del éxito en reanimación neonatal es una buena ventilación."
    },
    {
      id: "sch-hpp",
      area: "Obstetricia",
      title: "Código Rojo — Hemorragia Posparto (HPP)",
      tag: "Muy alta",
      steps: [
        { label: "Diagnóstico", title: "Pérdida ≥500 mL (vaginal) / ≥1000 mL (cesárea)", detail: "O cualquier sangrado que cause inestabilidad hemodinámica.", tone: "red" },
        { label: "Minuto 0", title: "Activar Código Rojo + 2 vías #16–18", detail: "Cristaloides tibios, O₂, sonda Foley, solicitar grupo/Rh y hemoderivados.", tone: "teal" },
        { label: "Buscar causa", title: "Las 4 T", detail: "Tono (atonía 70–80%) · Trauma (desgarros) · Tejido (restos) · Trombina (coagulopatía).", tone: "amber" },
        { label: "1.ª línea (Tono)", title: "Masaje uterino + Oxitocina IV", detail: "20–40 UI en 1 L de NaCl 0.9% en infusión continua + ácido tranexámico 1 g IV.", tone: "teal" },
        { label: "2.ª línea", title: "Ergometrina / Misoprostol", detail: "Ergometrina 0.2 mg IM (EVITAR si HTA/preeclampsia) o misoprostol 800–1000 µg SL/VR.", tone: "amber" },
        { label: "Refractaria", title: "Balón / Cirugía", detail: "Balón de Bakri → suturas de B-Lynch / ligaduras → histerectomía obstétrica.", tone: "red" }
      ],
      pearl: "Índice de shock (FC / PAS): normal <0.9; si ≥0.9–1.0 sospechar hipovolemia oculta y necesidad de transfusión."
    },
    {
      id: "sch-preeclampsia",
      area: "Obstetricia",
      title: "Preeclampsia con Criterios de Severidad",
      tag: "Muy alta",
      steps: [
        { label: "Tamizaje", title: "PA ≥140/90 luego de 20 ss", detail: "+ proteinuria ≥300 mg/24 h (o cociente P/C ≥0.3) o daño de órgano blanco.", tone: "neutral" },
        { label: "Severidad", title: "≥1 criterio grave", detail: "PA ≥160/110 · Plaq <100k · TGO/TGP ≥2× · Cr >1.1 · Edema pulmonar · Síntomas neurológicos.", tone: "red" },
        { label: "Neuroprotección", title: "Sulfato de Magnesio (Zuspan)", detail: "Carga 4 g IV en 20 min → Mantenimiento 1 g/h. Vigilar ROT, FR ≥16 y diuresis ≥30 mL/h.", tone: "teal" },
        { label: "Antihipertensivo", title: "Si PA ≥160/110", detail: "Nifedipino VO 10 mg (NO sublingual) o Labetalol IV / Hidralazina IV. Meta: <160/110.", tone: "amber" },
        { label: "Culminación", title: "Depende de EG y estabilidad", detail: "≥34 ss o inestabilidad/HELLP/eclampsia: terminar gestación (preferir vía vaginal si es posible).", tone: "teal" }
      ],
      pearl: "Antídoto de intoxicación por sulfato de magnesio (abolición de ROT, bradipnea): Gluconato de calcio 1 g IV lento."
    },
    {
      id: "sch-eda",
      area: "Pediatría",
      title: "Deshidratación por EDA — Planes A, B y C (MINSA)",
      tag: "Muy alta",
      steps: [
        { label: "Sin deshidratación", title: "Plan A (Ambulatorio)", detail: "SRO libre demanda tras cada deposición + lactancia/dieta habitual + Zinc 10–20 mg/d × 10 d.", tone: "green" },
        { label: "Leve–Moderada", title: "Plan B (Observación)", detail: "Irritable, ojos hundidos, bebe ávidamente, pliegue lento (<2 s): SRO 50–100 mL/kg en 4 h.", tone: "amber" },
        { label: "Reevaluar (4 h)", title: "¿Mejoró?", detail: "Sí → pasar a Plan A. Sigue igual → repetir Plan B (2 h) o SNG. Empeora → Plan C.", tone: "teal" },
        { label: "Grave / Shock", title: "Plan C (IV inmediato)", detail: "Letárgico/inconsciente, pliegue muy lento (>2 s), no bebe: NaCl 0.9% o LR 100 mL/kg IV.", tone: "red" },
        { label: "Reparto Plan C", title: "Según edad", detail: "<12 m: 30 mL/kg en 1 h + 70 mL/kg en 5 h · ≥12 m: 30 mL/kg en 30 min + 70 mL/kg en 2.5 h.", tone: "red" }
      ],
      pearl: "Los antibióticos NO son de rutina en EDA acuosa; solo si disentería (Shigella), cólera grave o inmunodeprimido. PROHIBIDA la loperamida."
    },
    {
      id: "sch-dengue",
      area: "Medicina Interna",
      title: "Clasificación y Manejo de Dengue (MINSA)",
      tag: "Muy alta",
      steps: [
        { label: "Grupo A", title: "Sin signos de alarma", detail: "Hidratación oral abundante, paracetamol (EVITAR AINEs/AAS), reposo y control diario.", tone: "green" },
        { label: "Grupo B1", title: "Sin alarma + comorbilidad/riesgo", detail: "Gestante, <1 a, >65 a, DM, ERC, riesgo social → hospitalización para vigilancia + VO/IV.", tone: "teal" },
        { label: "Grupo B2", title: "CON signos de alarma", detail: "Dolor abdominal intenso, vómitos persistentes, sangrado mucoso, letargia, ↑Hto + ↓plaquetas → Cristaloides IV (10 mL/kg/h).", tone: "amber" },
        { label: "Grupo C", title: "Dengue grave", detail: "Shock (PAM baja/pulso débil), sangrado grave o daño severo de órgano → UCI + bolos 20 mL/kg IV.", tone: "red" }
      ],
      pearl: "Los signos de alarma aparecen en la FASE CRÍTICA (días 4–6), justo cuando cae la fiebre."
    },
    {
      id: "sch-cad",
      area: "Medicina Interna",
      title: "Cetoacidosis Diabética (CAD) — Secuencia Segura",
      tag: "Muy alta",
      steps: [
        { label: "Criterios", title: "Tríada diagnóstica", detail: "Glucosa >250 mg/dL · pH <7.3 o HCO₃ <18 · Cetonas (+) / AG elevado.", tone: "neutral" },
        { label: "Paso 1", title: "Hidratación IV", detail: "NaCl 0.9% 1–1.5 L en la primera hora (corrección de déficit de volumen).", tone: "teal" },
        { label: "Paso 2", title: "Revisar Potasio (K⁺)", detail: "Si K <3.3 mEq/L: REPONER K⁺ PRIMERO (NO iniciar insulina). Si 3.3–5.2: añadir K⁺ + insulina.", tone: "red" },
        { label: "Paso 3", title: "Insulina regular IV", detail: "0.1 UI/kg/h en infusión continua (sin pasar si K <3.3). Meta descenso glucosa: 50–75 mg/dL/h.", tone: "amber" },
        { label: "Paso 4", title: "Cuando glucosa ≤200", detail: "Agregar dextrosa 5% al fluido y bajar insulina para cerrar el anión gap sin hipoglucemia.", tone: "green" }
      ],
      pearl: "Bicarbonato IV solo se considera con pH <6.9. Nunca dar de alta al normalizar la glucosa sin cerrar la brecha aniónica."
    },
    {
      id: "sch-ecv",
      area: "Medicina Interna",
      title: "ECV Agudo — Conducta en Emergencia",
      tag: "Muy alta",
      steps: [
        { label: "Sospecha", title: "Déficit neurológico súbito", detail: "Escala FAST / NIHSS + hora exacta de inicio (última vez visto normal) + glicemia capilar.", tone: "neutral" },
        { label: "Paso 1 obligatorio", title: "TEM cerebral SIN contraste", detail: "Única prueba inicial para descartar hemorragia antes de trombolizar.", tone: "teal" },
        { label: "Si hemorragia", title: "Control estricto de PA + Neurocirugía", detail: "NO antiagregantes ni trombólisis. Revertir anticoagulación si aplica.", tone: "red" },
        { label: "Si isquémico ≤4.5 h", title: "Trombólisis IV (Alteplasa)", detail: "Si no hay contraindicaciones y PA <185/110 mmHg antes del bolo.", tone: "green" },
        { label: "Secundario", title: "Sin ventana → AAS + estatina", detail: "No bajar bruscamente la PA salvo >220/120 mmHg.", tone: "amber" }
      ],
      pearl: "Arteria más afectada en ECV isquémico: Cerebral Media (hemiparesia faciobraquial contralateral + afasia si hemisferio dominante)."
    },
    {
      id: "sch-trauma",
      area: "Cirugía",
      title: "Trauma Abdominal Cerrado (ATLS)",
      tag: "Muy alta",
      steps: [
        { label: "ABCDE", title: "Estabilización inicial", detail: "Vía aérea, ventilación, circulación (2 vías, cristaloides/hemoderivados).", tone: "neutral" },
        { label: "Decisión clave", title: "¿Hemodinámicamente estable?", detail: "Inestable = PA <90/60 o shock sin respuesta transitoria.", tone: "amber" },
        { label: "Inestable + e-FAST (+)", title: "Laparotomía exploradora INMEDIATA", detail: "PROHIBIDO llevar a tomógrafo. Control de daños / foco hemorrágico.", tone: "red" },
        { label: "Estable", title: "TEM abdominal con contraste", detail: "Permite manejo no operatorio selectivo de lesiones esplénicas/hepáticas grado bajo.", tone: "green" }
      ],
      pearl: "Órgano más lesionado: Cerrado = BAZO · Penetrante arma blanca = HÍGADO · Proyectil (PAF) = INTESTINO DELGADO."
    },
    {
      id: "sch-tbc",
      area: "Medicina Interna",
      title: "Esquema TBC Sensible (NTS MINSA)",
      tag: "Muy alta",
      steps: [
        { label: "Sospecha", title: "Sintomático respiratorio", detail: "Tos y flema ≥15 días → 2 baciloscopías (BK) + cultivo/Xpert MTB/RIF.", tone: "neutral" },
        { label: "1.ª Fase (2 meses)", title: "HRZE diario (50 dosis)", detail: "Isoniacida + Rifampicina + Pirazinamida + Etambutol (L–S).", tone: "teal" },
        { label: "Control", title: "BK mensual", detail: "Si sigue BK (+) al final del 2.° mes: ampliar evaluación y descartar resistencia.", tone: "amber" },
        { label: "2.ª Fase (4 meses)", title: "HR (3 veces/sem o diario)", detail: "Isoniacida + Rifampicina (54 dosis en esquema intermitente 3×/sem).", tone: "green" }
      ],
      pearl: "En TB del SNC, osteoarticular o miliar el tratamiento total se prolonga a 12 meses (2 HRZE + 10 HR)."
    },
    {
      id: "sch-apendicitis",
      area: "Cirugía",
      title: "Apendicitis Aguda — Alvarado / MANTRELS",
      tag: "Muy alta",
      steps: [
        { label: "0–4 pts", title: "Baja probabilidad", detail: "Observar y buscar diagnósticos diferenciales (ITU, EPI, cólico renal).", tone: "green" },
        { label: "5–6 pts", title: "Probable / Dudoso", detail: "Ecografía abdominal (niños/gestantes) o TEM con contraste (adultos).", tone: "amber" },
        { label: "7–10 pts", title: "Alta probabilidad", detail: "Profilaxis antibiótica + hidratación + Apendicectomía (preferible laparoscópica).", tone: "red" }
      ],
      pearl: "En embarazo la apendicitis es la causa quirúrgica no obstétrica más frecuente: usar ecografía y luego RM si duda (no retrasar cirugía)."
    }
  ],

  // ==================== CUADROS COMPARATIVOS ====================
  tables: [
    {
      id: "tbl-h1m",
      area: "Obstetricia",
      title: "Hemorragias de la Primera Mitad del Embarazo",
      headers: ["Característica", "Aborto", "Embarazo Ectópico", "Mola Hidatiforme"],
      rows: [
        ["Clínica típica", "Sangrado + cólico hipogástrico; útero ≤ EG", "Amenorrea + dolor unilateral + sangrado escaso oscuro", "Sangrado + náuseas intensas; útero > EG"],
        ["β-hCG", "Acorde o en descenso", "↑ lento; >1,500–2,000 con útero vacío", "Extremadamente elevada (>100,000)"],
        ["Ecografía", "Saco intrauterino / restos / sin LCF", "Útero vacío + masa anexial + líquido libre", "‘Panal de abejas’ / ‘copos de nieve’ + quistes tecaluteínicos"],
        ["Dato clave / Riesgo", "Incompleto: AMEU/legrado si <12 ss", "Localización más común: ampolla tubárica", "Seguimiento: β-hCG seriado (descartar coriocarcinoma)"]
      ]
    },
    {
      id: "tbl-h2m",
      area: "Obstetricia",
      title: "Hemorragias de la Segunda Mitad del Embarazo",
      headers: ["Característica", "Placenta Previa (PP)", "DPPNI (Abruptio)", "Rotura Uterina"],
      rows: [
        ["Sangrado", "Rojo rutilante, abundante, indoloro", "Rojo oscuro, escaso o moderado", "Variable (puede ser interno/shock)"],
        ["Útero / Tono", "Blando, depresible, NO doloroso", "Hipertónico (‘útero leñoso’), muy doloroso", "Cese de contracciones; partes fetales palpables"],
        ["Bienestar fetal", "Generalmente conservado al inicio", "Sufrimiento fetal agudo (SFA) / óbito", "Frecuente SFA grave / muerte fetal"],
        ["Factor principal", "Cesáreas previas, multiparidad, edad", "Preeclampsia / HTA (más frecuente), trauma", "Cicatriz uterina previa + hiperdinamia"],
        ["Regla de oro", "PROHIBIDO tacto vaginal digital", "Principal causa de CID obstétrica", "Laparotomía de emergencia"]
      ]
    },
    {
      id: "tbl-vulvo",
      area: "Ginecología",
      title: "Vulvovaginitis — Diagnóstico Diferencial Rápido",
      headers: ["Criterio", "Vaginosis Bacteriana", "Candidiasis", "Tricomoniasis"],
      rows: [
        ["Agente", "Gardnerella vaginalis (anaerobios)", "Candida albicans", "Trichomonas vaginalis (ITS)"],
        ["Flujo", "Blanco-grisáceo, homogéneo, olor a pescado", "Blanco grumoso (‘requesón’), adherente", "Amarillo-verdoso, espumoso, fétido"],
        ["pH vaginal", "> 4.5", "≤ 4.5 (normal)", "> 4.5"],
        ["Microscopía / signo", "Células clave (‘clue cells’) + KOH (+)", "Hifas / pseudohifas", "Trofozoítos flagelados + cérvix en ‘fresa’"],
        ["Tratamiento", "Metronidazol 500 mg VO c/12 h × 7 d", "Fluconazol 150 mg DU o clotrimazol tópico", "Metronidazol 2 g DU + TRATAR PAREJA"]
      ]
    },
    {
      id: "tbl-biliar",
      area: "Cirugía",
      title: "Patología Biliar — Diferencial Esencial",
      headers: ["Entidad", "Duración dolor", "Fiebre / Ictericia", "Hallazgo clave", "Manejo"],
      rows: [
        ["Cólico biliar", "< 6 horas", "No / No", "Litiasis sin inflamación", "Analgesia + colecistectomía electiva"],
        ["Colecistitis aguda", "> 6 horas", "Sí (baja) / Rara", "Murphy (+), pared >3–4 mm", "ATB + colecistectomía laparoscópica temprana"],
        ["Coledocolitiasis", "Variable", "No / Sí (fluctuante)", "Dilatación colédoco (>6–7 mm)", "CPRE + colecistectomía"],
        ["Colangitis aguda", "Persistente", "Sí alta / Sí", "Tríada Charcot · Péntada Reynolds", "Reanimación + ATB + CPRE urgente"]
      ]
    },
    {
      id: "tbl-sdr",
      area: "Neonatología",
      title: "Dificultad Respiratoria Neonatal",
      headers: ["Entidad", "Edad / Factor típico", "Radiografía de tórax", "Fisiopatología / Manejo"],
      rows: [
        ["EMH / SDR", "Prematuro (<34 ss), sin corticoides", "Vidrio esmerilado + broncograma aéreo", "Déficit de surfactante → CPAP + surfactante"],
        ["TTRN", "A término, cesárea sin labor", "Líquido en cisuras, atrapamiento aéreo", "Retardo reabsorción líquido → O₂ soporte"],
        ["SAM", "Postérmino, líquido meconial", "Infiltrados gruesos algodonosos + hiperinsuflación", "Obstrucción / inactivación surfactante"],
        ["Hernia diafragmática", "RN con abdomen excavado", "Asas intestinales en hemitórax izq.", "NO bolsa-máscara; intubar + cirugía"]
      ]
    },
    {
      id: "tbl-ictericia",
      area: "Neonatología",
      title: "Ictericia Neonatal — Fisiológica vs Patológica",
      headers: ["Tipo", "Inicio", "Predominio", "Causa / Acción"],
      rows: [
        ["Fisiológica", "> 24 h (día 2–3)", "Indirecta (<12–15 mg/dL)", "Autolimitada; mantener lactancia"],
        ["Patológica precoz", "< 24 horas SIEMPRE", "Indirecta (↑ rápido >5 mg/dL/d)", "Incompatibilidad ABO/Rh, sepsis → Coombs + fototerapia"],
        ["Por lactancia (falta aporte)", "Día 2–5", "Indirecta", "Mejorar técnica de lactancia materna"],
        ["Por leche materna", "> 7 días (semanas)", "Indirecta", "Benigna; NO suspender lactancia"],
        ["Colestásica / Atresia biliar", "> 2 semanas", "Directa (>2 o >20% de BT)", "Acolia + coluria → Cirugía de Kasai <60 días"]
      ]
    },
    {
      id: "tbl-vacunas",
      area: "Pediatría",
      title: "Esquema Nacional de Vacunación MINSA (Resumen de Oro)",
      headers: ["Edad", "Vacunas clave"],
      rows: [
        ["Recién nacido (<24 h)", "BCG (intradérmica) + Hepatitis B (HvB)"],
        ["2 y 4 meses", "Pentavalente · IPV/APO · Rotavirus (solo 2 y 4 m) · Neumococo (1.ª y 2.ª)"],
        ["6 meses", "Pentavalente (3.ª) · APO · Influenza pediátrica (1.ª; 2.ª a los 7 m)"],
        ["12 meses (1 año)", "SPR (1.ª) · Neumococo (3.ª) · Varicela"],
        ["15 meses", "Antiamarílica (AMA)"],
        ["18 meses", "DPT (1.er refuerzo) · APO refuerzo · SPR (2.ª)"],
        ["4 años", "DPT (2.° refuerzo) · APO refuerzo"],
        ["Gestante", "Tdap (20–36 ss) · Influenza · HvB si no vacunada"]
      ]
    },
    {
      id: "tbl-tb",
      area: "Medicina Interna",
      title: "Antituberculosos de Primera Línea (MINSA)",
      headers: ["Fármaco", "Letra", "Efecto adverso clásico", "Tip de examen"],
      rows: [
        ["Isoniacida", "H", "Neuropatía periférica, hepatitis", "Prevenir/tratar neuropatía con piridoxina (Vit B6)"],
        ["Rifampicina", "R", "Orina naranja, hepatitis, inductor CYP450", "Reduce eficacia de ACO y antirretrovirales"],
        ["Pirazinamida", "Z", "Hiperuricemia (gota), hepatitis", "Evitar en gota aguda; activa en medio ácido intracelular"],
        ["Etambutol", "E", "Neuritis óptica retrobulbar", "Discromatopsia rojo-verde; bacteriostático"],
        ["Estreptomicina (ref.)", "S", "Ototoxicidad (VIII par) y nefrotoxicidad", "Contraindicada en embarazo (sordera fetal)"]
      ]
    },
    {
      id: "tbl-antidotos",
      area: "Salud Pública y Básicas",
      title: "Antídotos Clásicos de Examen",
      headers: ["Tóxico / Fármaco", "Antídoto de elección"],
      rows: [
        ["Paracetamol (acetaminofén)", "N-acetilcisteína"],
        ["Organofosforados / carbamatos", "Atropina (+ pralidoxima en organofosforados)"],
        ["Opioides (morfina, tramadol)", "Naloxona"],
        ["Benzodiazepinas", "Flumazenil"],
        ["Heparina no fraccionada", "Sulfato de protamina"],
        ["Warfarina", "Vitamina K (fitomenadiona) / CCP en sangrado grave"],
        ["Sulfato de magnesio", "Gluconato de calcio"],
        ["Betabloqueadores", "Glucagón IV"],
        ["Monóxido de carbono", "Oxígeno al 100% (normo/hiperbárico)"],
        ["Metanol / etilenglicol", "Fomepizol o etanol"]
      ]
    },
    {
      id: "tbl-estudios",
      area: "Salud Pública y Básicas",
      title: "Diseños de Estudios Epidemiológicos",
      headers: ["Diseño", "Temporalidad", "Medida", "Ideal para"],
      rows: [
        ["Transversal (prevalencia)", "Momento único", "Prevalencia / RP", "Describir carga de enfermedad (no causalidad)"],
        ["Casos y controles", "Retrospectivo (efecto → causa)", "Odds Ratio (OR)", "Enfermedades raras y latencia larga"],
        ["Cohortes", "Prospectivo/histórico (causa → efecto)", "Riesgo Relativo (RR) / Incidencia", "Exposiciones raras; mejor observacional"],
        ["Ensayo clínico (ECA)", "Experimental + aleatorizado", "RR, RRR, RRA, NNT (1/RRA)", "Evaluar eficacia de tratamientos / causalidad"]
      ]
    },
    {
      id: "tbl-bioest",
      area: "Salud Pública y Básicas",
      title: "Pruebas Estadísticas según Tipo de Variable",
      headers: ["Variables comparadas", "Distribución normal (Paramétrica)", "No normal (No paramétrica)"],
      rows: [
        ["2 medias independientes", "t de Student independiente", "U de Mann-Whitney"],
        ["2 medias pareadas (antes/después)", "t de Student pareada", "Wilcoxon"],
        ["≥ 3 medias independientes", "ANOVA", "Kruskal-Wallis"],
        ["Variables cualitativas (proporciones)", "Chi-cuadrado (χ²)", "Exacta de Fisher (si esperados <5)"]
      ]
    },
    {
      id: "tbl-anemia",
      area: "Pediatría",
      title: "Puntos de Corte de Anemia MINSA (a nivel del mar)",
      headers: ["Grupo poblacional", "Anemia si Hb <", "Esquema terapéutico MINSA"],
      rows: [
        ["Niños 6–59 meses", "11.0 g/dL", "3 mg/kg/día Fe elemental × 6 meses (control al mes)"],
        ["Niños 5–11 años", "11.5 g/dL", "3 mg/kg/día Fe elemental × 6 meses"],
        ["Gestante I y III trimestre", "11.0 g/dL", "120 mg/día Fe elemental + 800 µg ác. fólico"],
        ["Gestante II trimestre", "10.5 g/dL", "120 mg/día Fe elemental + 800 µg ác. fólico"],
        ["Puérpera", "12.0 g/dL", "60 mg Fe elemental + 400 µg ác. fólico × 30 d (prev.) / 120 mg (tto)"]
      ]
    }
  ],

  // ==================== MINIRESÚMENES DE BOLSILLO ====================
  summaries: [
    {
      id: "sum-obs",
      area: "Obstetricia",
      title: "Miniresumen Express — Obstetricia EsSalud",
      bullets: [
        "Fase latente prolongada: >20 h nulíparas, >14 h multíparas. (Pregunta recurrente EsSalud 2013).",
        "Contracciones del trabajo de parto: inician en el fondo uterino (triple gradiente descendente).",
        "Encajamiento: diámetro biparietal a nivel de las espinas ciáticas (estación 0 de De Lee).",
        "Presentación recíproca gemelar más frecuente: Cefálica / Cefálica (~40%).",
        "Endometritis puerperal: infección puerperal más frecuente; fiebre persistente + útero subinvolucionado y doloroso + loquios fétidos.",
        "Episiotomía mediolateral vs medial: la mediolateral TIENDE MENOS A EXTENDERSE al esfínter anal/recto (aunque sangra/duele más).",
        "Signos presuntivos de embarazo: Chadwick (mucosa violácea), Hegar (reblandecimiento del istmo), Noble-Budin (fondos laterales ocupados), Goodell (cuello blando).",
        "Punto de referencia en presentación de cara: MENTÓN (mentoanterior permite parto vaginal; mentoposterior → cesárea).",
        "Sinclitismo vs asinclitismo: relación de la sutura SAGITAL con el promontorio y sínfisis del pubis.",
        "Inmunoglobulina anti-D: profilaxis anteparto en gestante O Rh(-) no sensibilizada a las 28 semanas (y dentro de 72 h posparto si RN Rh+).",
        "Aspirina a dosis bajas (100–150 mg/d) para prevención de preeclampsia en alto riesgo: iniciar entre semana 12 y 16."
      ]
    },
    {
      id: "sum-gin",
      area: "Ginecología",
      title: "Miniresumen Express — Ginecología EsSalud",
      bullets: [
        "Tumores ováricos más frecuentes globalmente: epiteliales; en mujer joven: teratoma quístico maduro (quiste dermoide).",
        "Hemorragia uterina disfuncional (HUD): causa más frecuente = ciclos anovulatorios (extremos reproductivos).",
        "Cáncer de mama más frecuente: carcinoma ductal infiltrante. BI-RADS 4 y 5 → biopsia core/trucut.",
        "Hirsutismo e hiperandrogenismo: causa más frecuente = Síndrome de Ovario Poliquístico (Rotterdam 2/3).",
        "Sangrado posmenopáusico con endometrio >4 mm: SIEMPRE descartar cáncer de endometrio mediante biopsia.",
        "Cáncer de cérvix: VPH 16 y 18 (alto riesgo). Tamizaje MINSA: IVAA (30–49 a), PAP y prueba molecular VPH.",
        "EIP (criterios): dolor hipogástrico + movilización cervical + anexial; tto ambulatorio: ceftriaxona IM + doxiciclina 14 d ± metronidazol.",
        "Anticonceptivos combinados Categoría 4 OMS: migraña con aura, TVP/TEP previo, HTA ≥160/100, fumadora ≥15 cig/d y ≥35 años, cáncer de mama actual."
      ]
    },
    {
      id: "sum-neo",
      area: "Neonatología",
      title: "Miniresumen Express — Neonatología EsSalud",
      bullets: [
        "Frecuencia cardiaca normal del RN: 120–160 lpm. FR normal: 40–60 rpm.",
        "APGAR (5 ítems): Apariencia, Pulso, Gesto (irritabilidad), Actividad (tono), Respiración. NO incluye perímetro cefálico.",
        "Síndrome de Down: cariotipo más frecuente = trisomía 21 libre (~95%).",
        "Oftalmia neonatorum por Chlamydia: tratamiento sistémico = ERITROMICINA oral × 14 días (evita neumonía por Chlamydia).",
        "Hipoglucemia neonatal sintomática (<25–35 mg/dL): minibolo Dextrosa 10% a 2 mL/kg IV + VIG 4–6 mg/kg/min.",
        "Sepsis neonatal temprana (<72 h): GBS, E. coli, Listeria → Ampicilina + Gentamicina IV.",
        "Profilaxis RN: Vitamina K1 1 mg IM (0.5 mg si <1500 g), profilaxis ocular, vacunas BCG + HvB en primeras 24 h.",
        "Onfalitis leve local: limpieza con alcohol/clorhexidina; si eritema/extensión/signos sistémicos: hospitalizar + ATB IV (oxacilina/vancomicina + aminoglucósido)."
      ]
    },
    {
      id: "sum-ped",
      area: "Pediatría",
      title: "Miniresumen Express — Pediatría EsSalud",
      bullets: [
        "Taquipnea OMS: <2 m ≥60 rpm · 2–11 m ≥50 rpm · 1–5 años ≥40 rpm.",
        "NAC ambulatoria típica (3 m–5 a): amoxicilina dosis alta (80–90 mg/kg/día).",
        "Bronquiolitis (VSR): solo soporte (O₂, aspiración suave, hidratación). NO corticoides ni salbutamol de rutina.",
        "Crup viral (parainfluenza): estridor inspiratorio + tos perruna → dexametasona (y adrenalina nebulizada si moderado-grave).",
        "Kawasaki: fiebre ≥5 d + ≥4 criterios → IGIV (2 g/kg) + AAS antes del día 10 (previene aneurismas coronarios).",
        "Hitos: sostén cefálico 3–4 m · sedestación 6–8 m · pinza fina/marcha 12 m · frases 2 palabras 2 años.",
        "Desnutrición: aguda = peso/talla baja (Marasmo vs Kwashiorkor con edema); crónica = talla/edad baja."
      ]
    },
    {
      id: "sum-cir",
      area: "Cirugía",
      title: "Miniresumen Express — Cirugía EsSalud",
      bullets: [
        "Obstrucción ID: bridas/adherencias (1.ª causa); Rx en ‘pila de monedas’. Obstrucción IG: cáncer colon izq. / vólvulo sigmoides (‘grano de café’).",
        "Hernia inguinal indirecta: lateral a vasos epigástricos inferiores. Femoral/crural: mayor riesgo de estrangulación en mujeres.",
        "Úlcera péptica perforada: dolor súbito en puñalada + abdomen en tabla + neumoperitoneo (Jobert/Popper) → parche de Graham.",
        "Parkland (quemaduras 2.°–3.°): 4 mL × kg × %SCQ (½ en primeras 8 h desde el accidente, ½ en 16 h). Diuresis meta adulto ≥0.5 mL/kg/h.",
        "Triángulo de Calot: conducto cístico + hepático común + borde inferior hígado → contiene arteria cística.",
        "Fisura anal crónica (línea media posterior): tríada de Brodie (úlcera + papila hipertrófica + colgajo centinela).",
        "Cáncer gástrico: arteria de la curvatura menor = gástrica izquierda (coronaria estomáquica)."
      ]
    },
    {
      id: "sum-med",
      area: "Medicina Interna",
      title: "Miniresumen Express — Medicina Interna EsSalud",
      bullets: [
        "NAC CURB-65: Confusión, Urea (BUN >19), FR ≥30, PA <90/60, edad ≥65. 0–1 ambulatorio · 2 hospitalizar · ≥3 UCI.",
        "Pancreatitis aguda: litiasis biliar 1.ª causa en Perú; lipasa más específica; lactato Ringer temprano + nutrición oral precoz.",
        "Hiperkalemia grave con cambios ECG (T picudas): 1.° estabilizar membrana con Gluconato de calcio IV.",
        "IC con FEVI reducida (4 fantásticos): β-bloqueador + IECA/ARA-II/ARNI + espironolactona + iSGLT2.",
        "Sepsis-3: ΔSOFA ≥2. Shock séptico: vasopresor para PAM ≥65 + lactato >2. Primera línea: noradrenalina.",
        "Endocarditis/toxicidades: doxorrubicina → miocardiopatía dilatada; cisplatino → nefrotoxicidad; bleomicina → fibrosis pulmonar.",
        "Aminoglucósidos (gentamicina/amikacina): activos principalmente contra gramnegativos aerobios (nefrotóxicos y ototóxicos)."
      ]
    },
    {
      id: "sum-spb",
      area: "Salud Pública y Básicas",
      title: "Miniresumen Express — Salud Pública y Básicas",
      bullets: [
        "Sensibilidad = VP/(VP+FN) (descarta si negativa: SnNout). Especificidad = VN/(VN+FP) (confirma si positiva: SpPin).",
        "VPP y VPN dependen de la prevalencia (si ↑ prevalencia → ↑ VPP y ↓ VPN). Sensibilidad y especificidad NO cambian con prevalencia.",
        "Incidencia = casos nuevos; Prevalencia = nuevos + antiguos (P ≈ I × D).",
        "Error tipo I (α) = falso positivo; Error tipo II (β) = falso negativo; Poder estadístico = 1 − β.",
        "Factor intrínseco: secretado por células parietales del estómago (junto con HCl); déficit → anemia megaloblástica por malabsorción de B12 en íleon terminal.",
        "Nervio espinal (XI): lesiona al elevar el hombro (trapecio) y rotar la cabeza al lado contralateral (ECOM).",
        "Prostaciclinas (PGI₂): vasodilatación + inhibición de la agregación plaquetaria. (Opuesto al tromboxano A₂).",
        "pH vaginal normal en edad fértil: 3.5–4.5 (ácido por bacilos de Döderlein / Lactobacillus)."
      ]
    }
  ],

  // ==================== NEMOTECNIAS DE ORO ====================
  mnemonics: [
    {
      id: "mn-4t",
      area: "Obstetricia",
      acronym: "4 T (HPP)",
      expansion: [
        ["T", "Tono — Atonía uterina (70–80%, la más frecuente)"],
        ["T", "Trauma — Laceración cervical, vaginal o rotura uterina"],
        ["T", "Tejido — Retención de restos placentarios / acretismo"],
        ["T", "Trombina — Coagulopatías (CID, HELLP, Von Willebrand)"]
      ],
      hook: "Orden de descarte obligatorio ante toda hemorragia posparto."
    },
    {
      id: "mn-palm",
      area: "Ginecología",
      acronym: "PALM — COEIN",
      expansion: [
        ["P-A-L-M", "Estructurales: Pólipo · Adenomiosis · Leiomioma · Malignidad"],
        ["C-O-E-I-N", "No estructurales: Coagulopatía · Ovulatoria · Endometrial · Iatrogénica · No clasificada"]
      ],
      hook: "Clasificación FIGO de hemorragia uterina anormal (HUA)."
    },
    {
      id: "mn-apgar",
      area: "Neonatología",
      acronym: "APGAR",
      expansion: [
        ["A", "Apariencia (color de piel)"],
        ["P", "Pulso (frecuencia cardiaca)"],
        ["G", "Gesto (irritabilidad refleja)"],
        ["A", "Actividad (tono muscular)"],
        ["R", "Respiración (esfuerzo respiratorio)"]
      ],
      hook: "Al minuto y 5 min. Recuerda: ¡no incluye temperatura ni perímetro cefálico!"
    },
    {
      id: "mn-mrsopa",
      area: "Neonatología",
      acronym: "MR. SOPA",
      expansion: [
        ["M", "Ajustar Máscara facial"],
        ["R", "Reposicionar cabeza (olfateo)"],
        ["S", "Succionar boca luego nariz"],
        ["O", "Abrir la boca (Open mouth)"],
        ["P", "Aumentar Presión inspiratoria"],
        ["A", "Vía Aérea alternativa (TET o máscara laríngea)"]
      ],
      hook: "Pasos correctivos cuando el tórax NO se eleva durante la VPP."
    },
    {
      id: "mn-torch",
      area: "Neonatología",
      acronym: "Tríadas TORCH",
      expansion: [
        ["Toxo (SABIN)", "Coriorretinitis · Hidrocefalia · Calcificaciones difusas"],
        ["Rubéola (GREGG)", "Catarata · Sordera · Cardiopatía (PCA)"],
        ["CMV", "Calcificaciones PERIVENTRICULARES + hipoacusia neurosensorial"]
      ],
      hook: "Toxo = difusas; CMV = periventriculares."
    },
    {
      id: "mn-mantrels",
      area: "Cirugía",
      acronym: "MANTRELS (Alvarado)",
      expansion: [
        ["M", "Migración del dolor a FID (1 pt)"],
        ["A", "Anorexia (1 pt)"],
        ["N", "Náuseas / vómitos (1 pt)"],
        ["T", "Sensibilidad en FID / Tenderness (2 pts)"],
        ["R", "Rebote positivo / Blumberg (1 pt)"],
        ["E", "Elevación de temperatura ≥37.3 °C (1 pt)"],
        ["L", "Leucocitosis >10,000 (2 pts)"],
        ["S", "Desviación izquierda / Shift (1 pt)"]
      ],
      hook: "Total 10 pts: 7–10 = alta probabilidad de apendicitis aguda."
    },
    {
      id: "mn-charcot",
      area: "Cirugía",
      acronym: "Charcot → Reynolds",
      expansion: [
        ["Charcot (3)", "Fiebre + Ictericia + Dolor en HCD (= Colangitis aguda)"],
        ["Reynolds (5)", "Charcot + Hipotensión/Shock + Trastorno de conciencia (= Colangitis grave)"]
      ],
      hook: "Péntada de Reynolds = emergencia biliar → CPRE urgente."
    },
    {
      id: "mn-curb",
      area: "Medicina Interna",
      acronym: "CURB-65",
      expansion: [
        ["C", "Confusión mental (1 pt)"],
        ["U", "Urea >7 mmol/L o BUN >19 mg/dL (1 pt)"],
        ["R", "Frecuencia respiratoria ≥30 rpm (1 pt)"],
        ["B", "Blood pressure: PAS <90 o PAD ≤60 mmHg (1 pt)"],
        ["65", "Edad ≥65 años (1 pt)"]
      ],
      hook: "0–1 ambulatorio · 2 hospitalizar · 3–5 UCI."
    },
    {
      id: "mn-tbram",
      area: "Medicina Interna",
      acronym: "RAM TBC: H-R-Z-E",
      expansion: [
        ["H (Hilos nerviosos)", "Isoniacida → Neuropatía periférica (dar B6)"],
        ["R (Rojo)", "Rifampicina → Orina/fluidos naranjas + inductor CYP"],
        ["Z (Zapatilla / gota)", "Pirazinamida → Hiperuricemia / gota"],
        ["E (Eyes / ojos)", "Etambutol → Neuritis óptica (rojo-verde)"]
      ],
      hook: "Las 4 reacciones adversas más preguntadas en EsSalud y ENAM."
    },
    {
      id: "mn-mudpiles",
      area: "Medicina Interna",
      acronym: "MUDPILES (Acidosis AG ↑)",
      expansion: [
        ["M", "Metanol"],
        ["U", "Uremia (ERC/IRA)"],
        ["D", "Cetoacidosis Diabética"],
        ["P", "Propilenglicol / Paraldehído"],
        ["I", "Isoniacida / Hierro (Iron)"],
        ["L", "Acidosis Láctica (shock/sepsis)"],
        ["E", "Etilenglicol"],
        ["S", "Salicilatos (aspirina)"]
      ],
      hook: "Causas clásicas de acidosis metabólica con anión gap elevado."
    },
    {
      id: "mn-aeiou",
      area: "Medicina Interna",
      acronym: "AEIOU (Diálisis Urgente)",
      expansion: [
        ["A", "Acidosis metabólica refractaria (pH <7.1)"],
        ["E", "Electrolitos: Hiperkalemia grave refractaria"],
        ["I", "Intoxicaciones dializables (litio, metanol, salicilatos)"],
        ["O", "Overload: edema pulmonar/sobrecarga hídrica refractaria"],
        ["U", "Uremia sintomática (encefalopatía, pericarditis)"]
      ],
      hook: "Indicaciones clásicas de hemodiálisis de emergencia en IRA/ERC."
    },
    {
      id: "mn-kawasak",
      area: "Pediatría",
      acronym: "CALENTURA (Kawasaki)",
      expansion: [
        ["Fiebre", "≥ 5 días (obligatoria) + ≥ 4 de los 5:"],
        ["1. Ojos", "Conjuntivitis bilateral no exudativa"],
        ["2. Boca", "Lengua en fresa, labios fisurados/rojos"],
        ["3. Cuello", "Adenopatía cervical unilateral ≥1.5 cm"],
        ["4. Piel", "Exantema polimorfo"],
        ["5. Manos/Pies", "Edema, eritema y descamación periungueal"]
      ],
      hook: "Tratar con IGIV + AAS antes del día 10 para prevenir aneurisma coronario."
    },
    {
      id: "mn-snnout",
      area: "Salud Pública y Básicas",
      acronym: "SnNout / SpPin",
      expansion: [
        ["SnNout", "Sensibilidad alta → si sale Negativa, descarta (rule OUT) — ideal para tamizaje"],
        ["SpPin", "Especificidad alta → si sale Positiva, confirma (rule IN) — ideal para confirmación"]
      ],
      hook: "El clásico del tamizaje VIH (ELISA sensible → Western/prueba confirmatoria específica)."
    },
    {
      id: "mn-child",
      area: "Medicina Interna",
      acronym: "BATEA (Child-Pugh)",
      expansion: [
        ["B", "Bilirrubina"],
        ["A", "Albúmina"],
        ["T", "Tiempo de protrombina / INR"],
        ["E", "Encefalopatía hepática"],
        ["A", "Ascitis"]
      ],
      hook: "Clase A (5–6), B (7–9), C (10–15) para pronóstico en cirrosis hepática."
    },
    {
      id: "mn-abcd",
      area: "Medicina Interna",
      acronym: "ABCDE (Melanoma)",
      expansion: [
        ["A", "Asimetría"],
        ["B", "Bordes irregulares"],
        ["C", "Color variado"],
        ["D", "Diámetro > 6 mm"],
        ["E", "Evolución (cambios recientes)"]
      ],
      hook: "Signos de alarma clínica para sospechar melanoma cutáneo."
    },
    {
      id: "mn-5h5t",
      area: "Medicina Interna",
      acronym: "5H y 5T (Causas reversibles PCR)",
      expansion: [
        ["5H", "Hipovolemia · Hipoxia · Hidrogeniones (acidosis) · Hipo/Hiperkalemia · Hipotermia"],
        ["5T", "Tensión (neumotórax) · Taponamiento cardiaco · Tóxicos · Trombosis pulmonar · Trombosis coronaria"]
      ],
      hook: "Descartar siempre en actividad eléctrica sin pulso (AESP) y asistolia."
    },
    {
      id: "mn-obssignos",
      area: "Obstetricia",
      acronym: "Signos de Embarazo (C-H-G-N)",
      expansion: [
        ["C", "Chadwick: coloración violácea de mucosa vaginal y cérvix"],
        ["H", "Hegar: reblandecimiento del istmo uterino"],
        ["G", "Goodell: reblandecimiento del cuello uterino"],
        ["N", "Noble-Budin: ocupación de fondos de saco laterales"]
      ],
      hook: "Clásico de Obstetricia EsSalud: todos son signos de presunción/probabilidad."
    },
    {
      id: "mn-chads",
      area: "Medicina Interna",
      acronym: "CHA₂DS₂-VASc (FA)",
      expansion: [
        ["C", "IC / disfunción VI (1)"],
        ["H", "HTA (1)"],
        ["A₂", "Edad ≥75 años (2)"],
        ["D", "Diabetes (1)"],
        ["S₂", "Stroke / ACV / AIT previo (2)"],
        ["V", "Enfermedad vascular (1)"],
        ["A", "Edad 65–74 años (1)"],
        ["Sc", "Sexo femenino (1)"]
      ],
      hook: "Evalúa riesgo tromboembólico en fibrilación auricular para decidir anticoagulación."
    }
  ]
};
