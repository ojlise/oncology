/* OncoAtlas Learning Center — additive module
   Add <script src="./learning.js"></script> immediately before </body> in index.html.
   This module adds #learn and #learn-<topic> routes without replacing existing atlas pages.
*/
(() => {
  "use strict";
  const topics = [
    {
      id:"biology", area:"Foundations", title:"How cancer develops", level:"Start here",
      intro:"Cancer is not one disease. It is a family of diseases in which cells acquire changes that let them grow, survive, evade normal controls and sometimes spread.",
      takeaways:["Cancer usually develops through several acquired molecular changes rather than one event.","A tumor contains cancer cells plus blood vessels, immune cells, connective tissue and signaling molecules.","Different cells within one tumor can carry different mutations, which helps explain resistance and relapse."],
      sections:[
        ["From normal cell to cancer","Normal tissues balance cell division, DNA repair, cell death and immune surveillance. Cancer can emerge when changes accumulate in genes that regulate these processes. Some changes are inherited; most arise during life through copying errors, exposures or aging."],
        ["Driver and passenger alterations","Driver alterations give a cell a growth or survival advantage. Passenger alterations accompany tumor evolution but do not necessarily cause it. A tumor's molecular profile can reveal drivers that are potential treatment targets."],
        ["Hallmarks of cancer","Common capabilities include sustained growth signaling, resistance to growth suppressors, avoiding cell death, replicative immortality, inducing blood vessels, invasion and metastasis, altered metabolism, immune evasion and genome instability."],
        ["Tumor microenvironment","Cancer cells interact with fibroblasts, blood vessels, extracellular matrix, macrophages, T cells, B cells and other immune cells. These neighbors can restrain a tumor or help it grow, invade and resist treatment."]
      ],
      diagram:"cell"
    },
    {
      id:"genetics", area:"Foundations", title:"Cancer genetics and epigenetics", level:"Core concepts",
      intro:"Genes encode proteins and regulatory instructions. Cancer can result when DNA sequence changes or epigenetic changes disrupt the systems controlling cell behavior.",
      takeaways:["Inherited (germline) variants are present in most cells; acquired (somatic) variants arise in a tissue or tumor.","A pathogenic variant does not always mean a person will develop cancer.","Tumor sequencing can identify actionable alterations, but not every detected mutation has an effective drug."],
      sections:[
        ["Oncogenes and tumor suppressors","Oncogenes are genes that can drive growth when activated, such as EGFR, KRAS or BRAF in selected cancers. Tumor suppressors such as TP53, RB1 and BRCA1/2 normally help control growth, repair DNA or maintain genomic stability."],
        ["Germline versus somatic testing","Germline testing uses a non-tumor sample to assess inherited risk and may have implications for relatives. Somatic testing examines tumor DNA or RNA to guide treatment. A tumor finding sometimes suggests confirmatory germline testing."],
        ["Epigenetics","DNA methylation, histone modifications and chromatin organization influence which genes are active without changing the underlying DNA sequence. Some blood cancers and solid tumors have characteristic epigenetic changes."],
        ["Variants are not all equal","Reports may classify variants as pathogenic, likely pathogenic, uncertain significance, likely benign or benign. A variant of uncertain significance should not ordinarily be used alone to make treatment or family-testing decisions."]
      ],
      diagram:"gene"
    },
    {
      id:"types", area:"Disease library", title:"Cancer types and classification", level:"Browse",
      intro:"Cancers are named by the tissue or cell where they begin. The site of origin, microscopic appearance, molecular features and extent of disease all shape treatment.",
      takeaways:["Carcinomas arise from epithelial cells and include many breast, lung, colorectal and prostate cancers.","Sarcomas arise from connective or supporting tissues; melanomas arise from pigment-producing cells.","Leukemias, lymphomas and myeloma are blood and immune-system cancers with distinct staging and response systems."],
      sections:[
        ["Solid tumors","Solid tumors often form a mass in an organ. Examples include breast, lung, colorectal, prostate, pancreatic, liver, kidney, bladder, ovarian and brain tumors. A single organ can contain several biologically distinct cancer subtypes."],
        ["Hematologic cancers","Leukemia affects blood-forming tissues and often involves marrow and blood. Lymphomas arise in lymphocytes and lymphatic tissues. Multiple myeloma is a plasma-cell cancer. Their classification and risk systems differ from common solid-tumor TNM staging."],
        ["Histology and molecular subtype","Pathologists assess tissue architecture, cell appearance, immunohistochemical markers and sometimes chromosome or gene alterations. Two tumors in the same organ may behave differently and respond to different therapies."],
        ["Rare cancers and pediatric cancers","Rare tumors and childhood cancers often have different biology, treatment protocols and evidence bases. Care at a specialist center can be important, particularly for sarcomas, brain tumors and uncommon molecular subtypes."]
      ],
      diagram:"taxonomy"
    },
    {
      id:"diagnosis", area:"Diagnosis", title:"Diagnosis, pathology and imaging", level:"Clinical pathway",
      intro:"Cancer diagnosis combines clinical assessment, imaging, tissue or blood testing and pathology. No single scan or blood marker can diagnose every cancer.",
      takeaways:["A biopsy often provides the tissue needed to establish cancer type and subtype.","Imaging helps locate disease and assess extent, but suspicious imaging usually needs clinical interpretation and sometimes tissue confirmation.","Pathology and molecular testing can change the diagnosis and treatment plan."],
      sections:[
        ["Biopsy and pathology","A core, excisional, endoscopic or image-guided biopsy may be used depending on the suspected cancer. A pathologist examines tissue and may use immunohistochemistry, special stains, flow cytometry or molecular tests."],
        ["Imaging","CT, MRI, ultrasound, mammography, PET/CT and nuclear medicine studies answer different questions. The appropriate test depends on the cancer, symptoms and clinical situation."],
        ["Blood tests and tumor markers","CBC, chemistry panels and selected tumor markers can support diagnosis, assess organ function or monitor response. Many tumor markers are not suitable as stand-alone screening tests."],
        ["Liquid biopsy","Circulating tumor DNA and other blood-based tests can sometimes identify tumor alterations or track molecular response. A negative result does not always exclude a mutation; tissue testing may still be needed."]
      ],
      diagram:"diagnostic"
    },
    {
      id:"staging", area:"Diagnosis", title:"Cancer staging and prognosis", level:"Interactive guide",
      intro:"Staging describes how much cancer is present and where it has spread. It helps guide treatment and communicate prognosis, but stage alone does not determine an individual's outcome.",
      takeaways:["TNM describes primary tumor (T), regional lymph nodes (N) and distant metastasis (M) for many solid tumors.","Stage groupings differ by cancer and may include biomarkers, grade or other risk factors.","Leukemia, lymphoma, myeloma and brain tumors use disease-specific systems rather than one universal stage I–IV framework."],
      sections:[
        ["TNM in plain language","T describes the primary tumor's size or local extent. N describes regional lymph-node involvement. M describes distant spread. The exact definitions and stage groupings vary by cancer type."],
        ["Grade is not stage","Grade describes how abnormal cells look and may estimate how aggressively a tumor behaves. Stage describes the extent of disease. Both can matter, but they answer different questions."],
        ["Understanding survival statistics","Overall survival measures time until death from any cause. Cancer-specific survival focuses on death attributed to cancer. Relative survival compares observed survival with expected survival in a similar general population. Progression-free survival measures time without progression or death under a trial's definition."],
        ["Population data are not a personal forecast","A five-year statistic describes a group diagnosed in a particular period. It may lag behind new treatments and cannot account fully for an individual's age, health, tumor biology, treatment response or preferences."]
      ],
      diagram:"tnm"
    },
    {
      id:"treatments", area:"Treatment", title:"How cancer treatments work", level:"Treatment guide",
      intro:"Cancer treatment may use one approach or a sequence of therapies. The plan depends on cancer type, stage, molecular findings, treatment intent, health and patient priorities.",
      takeaways:["Surgery and radiation are often local treatments; systemic therapies can reach cancer cells throughout the body.","Chemotherapy, targeted therapy, immunotherapy and hormone therapy work in different ways and have different toxicity patterns.","Treatment can be curative, adjuvant, neoadjuvant, disease-controlling or symptom-focused."],
      sections:[
        ["Surgery and radiation","Surgery removes tumor tissue when feasible. Radiation damages DNA in a defined treatment area. Modern approaches include intensity-modulated radiation, stereotactic radiation and proton therapy for selected situations."],
        ["Chemotherapy","Many chemotherapy drugs damage DNA or disrupt cell division. They can affect healthy rapidly dividing cells, causing effects such as low blood counts, nausea, hair loss or mucosal injury. Toxicities vary substantially by drug."],
        ["Targeted and hormone therapies","Targeted drugs act on specific proteins or pathways, such as EGFR, ALK, HER2, BRAF or PARP-related DNA repair. Hormone therapies reduce hormone signaling in cancers that depend on estrogen, progesterone or androgen pathways."],
        ["Immunotherapy","Checkpoint inhibitors can release inhibitory signals on immune cells, allowing T cells to attack some tumors. Other immune approaches include bispecific antibodies, therapeutic vaccines, cytokines and cell therapies."]
      ],
      diagram:"treatment"
    },
    {
      id:"immunology", area:"Advanced science", title:"Cancer immunology", level:"Research deep dive",
      intro:"The immune system can recognize and destroy abnormal cells, but tumors evolve ways to avoid immune attack. Immunotherapies aim to restore, redirect or strengthen anti-tumor immunity.",
      takeaways:["CD8 T cells can kill tumor cells when they recognize suitable antigens and receive the right activation signals.","PD-1/PD-L1 and CTLA-4 are immune checkpoints that can limit T-cell activity.","Tumors may exclude immune cells, suppress them or lose the antigens that therapies recognize."],
      sections:[
        ["Antigen presentation","Tumor proteins can be broken into peptides and displayed on MHC molecules. T cells scan these displays through their T-cell receptors. Tumors can disrupt antigen presentation and become less visible."],
        ["Checkpoint blockade","PD-1 on T cells interacting with PD-L1 can reduce immune activity. Anti-PD-1 or anti-PD-L1 medicines block this pathway in selected cancers. CTLA-4 blockade acts at a different stage of T-cell activation."],
        ["The immune neighborhood","Regulatory T cells, suppressive myeloid cells, tumor-associated macrophages, cytokines and metabolic conditions can create an immunosuppressive environment. The balance differs across tumor types and even within one tumor."],
        ["Why immunotherapy does not work for everyone","Response can depend on tumor antigens, mismatch-repair status, PD-L1, T-cell infiltration, immune suppression, prior therapy and other factors. Biomarkers enrich for benefit but rarely guarantee response."]
      ],
      diagram:"immune"
    },
    {
      id:"celltherapy", area:"Advanced science", title:"CAR-T, TIL and next-generation cell therapies", level:"Research deep dive",
      intro:"Cell therapies use living immune cells as medicines. CAR-T has transformed care for several blood cancers, while TIL and engineered T-cell approaches are being studied across additional settings.",
      takeaways:["Autologous CAR-T is manufactured from a patient's T cells, engineered, expanded and infused after preparative treatment.","Cytokine release syndrome and immune effector cell-associated neurotoxicity are important CAR-T risks requiring specialist monitoring.","Solid tumors present additional barriers, including antigen heterogeneity, trafficking and an immunosuppressive microenvironment."],
      sections:[
        ["CAR-T workflow","T cells are collected, engineered to express a chimeric antigen receptor, expanded and returned to the patient. The receptor recognizes a target such as CD19 or BCMA on cancer cells."],
        ["TIL therapy","Tumor-infiltrating lymphocytes are collected from tumor tissue, selected or expanded and reinfused. TIL therapy can recognize multiple tumor antigens, but requires specialized manufacturing and patient selection."],
        ["Bispecific antibodies and in-vivo engineering","Bispecific antibodies can bring T cells close to cancer cells by binding two targets. In-vivo cell engineering aims to modify immune cells inside the body rather than manufacturing them outside it; this remains an evolving research area."],
        ["Key safety issues","CAR-T may cause cytokine release syndrome, neurologic toxicity, prolonged low blood counts, infections and low levels of normal B cells or immunoglobulins depending on the target. Eligibility and monitoring are determined by specialist teams."]
      ],
      diagram:"cart"
    },
    {
      id:"metastasis", area:"Advanced science", title:"Metastasis, recurrence and resistance", level:"Research deep dive",
      intro:"Metastasis is a multi-step process in which cancer cells leave the original tumor, travel through blood or lymphatic pathways and establish growth elsewhere.",
      takeaways:["Metastatic spread is biologically complex; many circulating tumor cells do not successfully establish a new tumor.","Treatment resistance can be present from the start or emerge through selection and new adaptations.","A progressing cancer may need repeat biopsy or molecular testing because its biology can change over time."],
      sections:[
        ["The metastatic cascade","Cancer cells invade surrounding tissue, enter vessels, survive in circulation, exit into another tissue and adapt to a new environment. The steps are inefficient, but successful metastatic clones can be clinically important."],
        ["Dormancy and recurrence","Some cancer cells may remain dormant for months or years before growing again. The biology of dormancy and reactivation is an active research area."],
        ["How resistance develops","Resistance may result from target mutations, bypass signaling, altered drug transport, lineage changes, immune escape or selection of pre-existing resistant subclones."],
        ["Overcoming resistance","Strategies include combining therapies, changing treatment targets, using antibody-drug conjugates or bispecifics, and using repeat molecular profiling or circulating tumor DNA in selected contexts."]
      ],
      diagram:"metastasis"
    },
    {
      id:"microbiome", area:"Advanced science", title:"Cancer, metabolism and the microbiome", level:"Research deep dive",
      intro:"Tumors alter how they use nutrients and interact with microbes and host metabolism. These relationships may influence cancer biology and treatment response, but many findings remain investigational.",
      takeaways:["Tumor cells can reprogram glucose, amino-acid and lipid metabolism to support growth in challenging environments.","Gut microbes can influence immune tone and responses to some cancer therapies, especially checkpoint blockade in research studies.","Microbiome associations do not establish that a supplement, diet or microbiome intervention treats cancer."],
      sections:[
        ["Tumor metabolism","Some tumors show high glucose uptake and lactate production, but cancer metabolism is diverse. Tumors may use glutamine, fatty acids and other substrates depending on their environment and mutations."],
        ["Hypoxia and nutrient competition","Rapid growth can outstrip blood supply, producing low-oxygen regions. Tumor and immune cells compete for nutrients, and this can suppress effective immune responses."],
        ["Microbiome research","Gut and tumor-associated microbes may affect inflammation, drug metabolism and immune responses. Findings vary by cancer, treatment, geography, diet and study methods."],
        ["What this means clinically","Do not use restrictive diets, probiotics, supplements or microbiome products as substitutes for proven treatment. Discuss supplements and major dietary changes with the oncology team because interactions and malnutrition risks matter."]
      ],
      diagram:"microbiome"
    },
    {
      id:"living", area:"Living well", title:"Supportive care and survivorship", level:"Practical guide",
      intro:"Supportive care is part of cancer care from diagnosis onward. It aims to prevent and relieve symptoms, preserve function and help people live as well as possible during and after treatment.",
      takeaways:["Palliative care can be provided alongside disease-directed treatment; it is not limited to end-of-life care.","Nutrition, physical activity, sleep, pain control and emotional support should be tailored to symptoms and treatment.","Survivorship plans can address late effects, screening, fertility, cardiovascular health and return to daily activities."],
      sections:[
        ["Symptoms and side effects","Fatigue, pain, nausea, neuropathy, sleep problems, appetite changes and emotional distress deserve proactive assessment. Some symptoms require urgent evaluation, particularly fever during treatment, new neurologic symptoms or uncontrolled breathlessness."],
        ["Nutrition and movement","The goal is usually adequate nutrition, hydration and preservation of muscle and function. A registered oncology dietitian and rehabilitation team can adapt plans to treatment effects and medical needs."],
        ["Palliative care","Palliative care specialists help manage symptoms, clarify goals and support families at any stage of serious illness. It can be integrated with chemotherapy, immunotherapy or other cancer-directed treatment."],
        ["After treatment","Follow-up may include recurrence surveillance, management of late effects, vaccination, psychosocial care, rehabilitation and age-appropriate preventive care. The plan depends on the original cancer and treatment exposures."]
      ],
      diagram:"survivorship"
    }
  ];

  const resources = [
    ["National Cancer Institute — Cancer topics","https://www.cancer.gov/about-cancer"],
    ["NCI — Cancer treatment types","https://www.cancer.gov/about-cancer/treatment/types"],
    ["NCI — Biomarker testing for cancer treatment","https://www.cancer.gov/about-cancer/treatment/types/biomarker-testing-cancer-treatment"],
    ["NCI — Cancer staging","https://www.cancer.gov/about-cancer/diagnosis-staging/staging"],
    ["American Cancer Society — Understanding cancer","https://www.cancer.org/cancer/understanding-cancer.html"],
    ["ClinicalTrials.gov — Find clinical studies","https://clinicaltrials.gov/"],
    ["SEER — Cancer statistics","https://seer.cancer.gov/statistics/"]
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const icon = (name) => ({
    biology:"◉", genetics:"⌘", types:"▦", diagnosis:"⌕", staging:"◷", treatments:"✚",
    immunology:"✧", celltherapy:"◎", metastasis:"⇢", microbiome:"❋", living:"♡"
  }[name] || "•");

  const diagrams = {
    cell: `<svg viewBox="0 0 760 230" role="img" aria-label="Normal cell changes, tumor growth and spread">
      <defs><marker id="la" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="currentColor"/></marker></defs>
      <g fill="none" stroke="currentColor" stroke-opacity=".65" stroke-width="2">
        <path d="M165 105 H270 M405 105 H510" marker-end="url(#la)"/>
        <circle cx="92" cy="105" r="43" fill="#dbeafe" stroke="#2563eb"/><circle cx="92" cy="105" r="13" fill="#2563eb" stroke="none"/>
        <circle cx="340" cy="105" r="55" fill="#fee2e2" stroke="#dc2626"/><circle cx="322" cy="90" r="12" fill="#dc2626" stroke="none"/><circle cx="356" cy="117" r="10" fill="#dc2626" stroke="none"/><circle cx="337" cy="130" r="7" fill="#dc2626" stroke="none"/>
        <path d="M570 70 C600 45 640 50 654 82 C681 87 690 125 665 142 C652 173 607 167 595 144 C563 143 548 104 570 70Z" fill="#fef3c7" stroke="#d97706"/>
        <circle cx="614" cy="105" r="9" fill="#d97706" stroke="none"/><circle cx="642" cy="126" r="7" fill="#d97706" stroke="none"/>
      </g>
      <g fill="currentColor" font-family="system-ui" font-size="16" text-anchor="middle"><text x="92" y="190">Normal cell</text><text x="340" y="190">Growing tumor</text><text x="620" y="190">Invasion / spread</text></g>
      <g fill="currentColor" font-family="system-ui" font-size="12" text-anchor="middle" opacity=".75"><text x="92" y="27">Balanced growth</text><text x="340" y="27">Accumulated changes</text><text x="620" y="27">Selected cell clones</text></g>
    </svg>`,
    gene: `<svg viewBox="0 0 760 220" role="img" aria-label="DNA, gene alteration and altered cell signaling">
      <g fill="none" stroke-width="4" stroke-linecap="round"><path d="M70 40 C160 70 70 150 160 180 M160 40 C70 70 160 150 70 180" stroke="#2563eb"/><path d="M85 53 L145 53 M77 82 L153 82 M77 112 L153 112 M85 145 L145 145 M100 170 L130 170" stroke="#7c3aed" stroke-width="3"/></g>
      <path d="M230 110 H330 M430 110 H530" stroke="currentColor" stroke-width="2" stroke-opacity=".6"/>
      <g><rect x="335" y="65" width="95" height="90" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="382" y="102" text-anchor="middle" fill="#92400e" font-size="15">Variant</text><text x="382" y="124" text-anchor="middle" fill="#92400e" font-size="12">DNA change</text></g>
      <g><rect x="535" y="65" width="160" height="90" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="615" y="100" text-anchor="middle" fill="#166534" font-size="15">Cell signaling</text><text x="615" y="123" text-anchor="middle" fill="#166534" font-size="12">may change</text></g>
      <g fill="currentColor" font-size="15"><text x="115" y="208" text-anchor="middle">DNA</text><text x="382" y="45" text-anchor="middle">Gene alteration</text><text x="615" y="45" text-anchor="middle">Cell behavior</text></g>
    </svg>`,
    taxonomy: `<svg viewBox="0 0 760 220" role="img" aria-label="Major cancer families">
      <rect x="285" y="12" width="190" height="42" rx="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="380" y="38" text-anchor="middle" fill="#312e81" font-size="16">Cancer</text>
      <path d="M380 54 V82 M125 82 H635 M125 82 V106 M295 82 V106 M465 82 V106 M635 82 V106" stroke="currentColor" stroke-opacity=".55" fill="none" stroke-width="2"/>
      <g font-size="15" text-anchor="middle"><rect x="40" y="106" width="170" height="62" rx="10" fill="#dbeafe" stroke="#2563eb"/><text x="125" y="132" fill="#1e40af">Carcinoma</text><text x="125" y="151" fill="#1e40af" font-size="11">epithelial cells</text>
      <rect x="210" y="106" width="170" height="62" rx="10" fill="#fce7f3" stroke="#db2777"/><text x="295" y="132" fill="#9d174d">Sarcoma</text><text x="295" y="151" fill="#9d174d" font-size="11">connective tissue</text>
      <rect x="380" y="106" width="170" height="62" rx="10" fill="#dcfce7" stroke="#16a34a"/><text x="465" y="132" fill="#166534">Melanoma</text><text x="465" y="151" fill="#166534" font-size="11">melanocytes</text>
      <rect x="550" y="106" width="170" height="62" rx="10" fill="#fef3c7" stroke="#d97706"/><text x="635" y="132" fill="#92400e">Blood cancers</text><text x="635" y="151" fill="#92400e" font-size="11">marrow / lymphocytes</text></g>
    </svg>`,
    diagnostic: `<svg viewBox="0 0 760 210" role="img" aria-label="Diagnostic pathway">
      <g font-family="system-ui" text-anchor="middle"><rect x="15" y="65" width="155" height="76" rx="12" fill="#dbeafe" stroke="#2563eb"/><text x="92" y="96" fill="#1e40af" font-size="15">Clinical concern</text><text x="92" y="117" fill="#1e40af" font-size="11">history / exam</text>
      <rect x="205" y="65" width="155" height="76" rx="12" fill="#ede9fe" stroke="#7c3aed"/><text x="282" y="96" fill="#5b21b6" font-size="15">Imaging</text><text x="282" y="117" fill="#5b21b6" font-size="11">locate / map disease</text>
      <rect x="395" y="65" width="155" height="76" rx="12" fill="#fee2e2" stroke="#dc2626"/><text x="472" y="96" fill="#991b1b" font-size="15">Biopsy</text><text x="472" y="117" fill="#991b1b" font-size="11">tissue diagnosis</text>
      <rect x="585" y="65" width="160" height="76" rx="12" fill="#dcfce7" stroke="#16a34a"/><text x="665" y="96" fill="#166534" font-size="15">Classification</text><text x="665" y="117" fill="#166534" font-size="11">stage / biomarkers</text></g>
      <path d="M170 103 H205 M360 103 H395 M550 103 H585" stroke="currentColor" stroke-width="2"/>
    </svg>`,
    tnm: `<svg viewBox="0 0 760 210" role="img" aria-label="TNM staging components">
      <g text-anchor="middle" font-family="system-ui"><circle cx="135" cy="95" r="55" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="135" cy="95" r="25" fill="#2563eb"/><text x="135" y="174" fill="currentColor" font-size="15">T · Primary tumor</text><text x="135" y="98" fill="white" font-size="19" font-weight="700">T</text>
      <circle cx="380" cy="95" r="55" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><circle cx="355" cy="85" r="10" fill="#16a34a"/><circle cx="405" cy="85" r="10" fill="#16a34a"/><circle cx="380" cy="112" r="10" fill="#16a34a"/><text x="380" y="174" fill="currentColor" font-size="15">N · Regional nodes</text>
      <circle cx="625" cy="95" r="55" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><path d="M595 95 Q625 55 655 95 Q625 135 595 95Z" fill="#dc2626"/><text x="625" y="174" fill="currentColor" font-size="15">M · Distant spread</text></g>
    </svg>`,
    treatment: `<svg viewBox="0 0 760 220" role="img" aria-label="Local and systemic cancer treatment categories">
      <rect x="18" y="40" width="330" height="145" rx="16" fill="#dbeafe" stroke="#2563eb"/><rect x="412" y="40" width="330" height="145" rx="16" fill="#f3e8ff" stroke="#9333ea"/>
      <g font-family="system-ui" text-anchor="middle"><text x="183" y="72" fill="#1e40af" font-size="17" font-weight="700">Local treatment</text><text x="183" y="108" fill="#1e40af" font-size="15">Surgery</text><text x="183" y="135" fill="#1e40af" font-size="15">Radiation</text><text x="577" y="72" fill="#6b21a8" font-size="17" font-weight="700">Systemic treatment</text><text x="577" y="108" fill="#6b21a8" font-size="15">Chemotherapy · targeted therapy</text><text x="577" y="135" fill="#6b21a8" font-size="15">Immunotherapy · hormone therapy</text></g>
      <path d="M348 112 H412" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/>
    </svg>`,
    immune: `<svg viewBox="0 0 760 230" role="img" aria-label="T cell interaction with tumor cell and checkpoint signal">
      <circle cx="185" cy="110" r="72" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="185" y="115" fill="#1e40af" text-anchor="middle" font-size="18">T cell</text>
      <circle cx="570" cy="110" r="72" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="570" y="115" fill="#991b1b" text-anchor="middle" font-size="18">Tumor cell</text>
      <path d="M257 80 H498" stroke="#16a34a" stroke-width="5"/><text x="380" y="66" fill="#16a34a" text-anchor="middle" font-size="14">Antigen recognition</text>
      <path d="M257 145 H498" stroke="#d97706" stroke-width="5" stroke-dasharray="8 6"/><text x="380" y="174" fill="#d97706" text-anchor="middle" font-size="13">PD-1 / PD-L1 checkpoint can dampen activity</text>
    </svg>`,
    cart: `<svg viewBox="0 0 760 210" role="img" aria-label="CAR T-cell therapy manufacturing workflow">
      <g font-family="system-ui" text-anchor="middle"><rect x="10" y="60" width="130" height="80" rx="12" fill="#dbeafe" stroke="#2563eb"/><text x="75" y="93" fill="#1e40af" font-size="14">Collect</text><text x="75" y="113" fill="#1e40af" font-size="11">T cells</text>
      <rect x="165" y="60" width="130" height="80" rx="12" fill="#ede9fe" stroke="#7c3aed"/><text x="230" y="93" fill="#5b21b6" font-size="14">Engineer</text><text x="230" y="113" fill="#5b21b6" font-size="11">add CAR</text>
      <rect x="320" y="60" width="130" height="80" rx="12" fill="#fef3c7" stroke="#d97706"/><text x="385" y="93" fill="#92400e" font-size="14">Expand</text><text x="385" y="113" fill="#92400e" font-size="11">grow cells</text>
      <rect x="475" y="60" width="130" height="80" rx="12" fill="#dcfce7" stroke="#16a34a"/><text x="540" y="93" fill="#166534" font-size="14">Infuse</text><text x="540" y="113" fill="#166534" font-size="11">after conditioning</text>
      <rect x="630" y="60" width="120" height="80" rx="12" fill="#fee2e2" stroke="#dc2626"/><text x="690" y="93" fill="#991b1b" font-size="14">Monitor</text><text x="690" y="113" fill="#991b1b" font-size="11">response / toxicity</text></g>
      <path d="M140 100 H165 M295 100 H320 M450 100 H475 M605 100 H630" stroke="currentColor" stroke-width="2"/>
    </svg>`,
    metastasis: `<svg viewBox="0 0 760 200" role="img" aria-label="Metastatic cascade">
      <g font-family="system-ui" text-anchor="middle"><rect x="10" y="55" width="135" height="80" rx="12" fill="#fee2e2" stroke="#dc2626"/><text x="77" y="88" fill="#991b1b" font-size="14">Primary tumor</text><text x="77" y="108" fill="#991b1b" font-size="11">local growth</text>
      <rect x="165" y="55" width="135" height="80" rx="12" fill="#fef3c7" stroke="#d97706"/><text x="232" y="88" fill="#92400e" font-size="14">Invasion</text><text x="232" y="108" fill="#92400e" font-size="11">tissue barrier</text>
      <rect x="320" y="55" width="135" height="80" rx="12" fill="#dbeafe" stroke="#2563eb"/><text x="387" y="88" fill="#1e40af" font-size="14">Circulation</text><text x="387" y="108" fill="#1e40af" font-size="11">blood / lymph</text>
      <rect x="475" y="55" width="135" height="80" rx="12" fill="#ede9fe" stroke="#7c3aed"/><text x="542" y="88" fill="#5b21b6" font-size="14">Seeding</text><text x="542" y="108" fill="#5b21b6" font-size="11">distant tissue</text>
      <rect x="630" y="55" width="120" height="80" rx="12" fill="#dcfce7" stroke="#16a34a"/><text x="690" y="88" fill="#166534" font-size="14">Outgrowth</text><text x="690" y="108" fill="#166534" font-size="11">metastasis</text></g>
      <path d="M145 95 H165 M300 95 H320 M455 95 H475 M610 95 H630" stroke="currentColor" stroke-width="2"/>
    </svg>`,
    microbiome: `<svg viewBox="0 0 760 210" role="img" aria-label="Host, gut microbiome and tumor ecosystem">
      <circle cx="150" cy="100" r="60" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="150" y="105" fill="#166534" text-anchor="middle" font-size="16">Microbes</text>
      <circle cx="380" cy="100" r="60" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="380" y="105" fill="#1e40af" text-anchor="middle" font-size="16">Host immunity</text>
      <circle cx="610" cy="100" r="60" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="610" y="105" fill="#991b1b" text-anchor="middle" font-size="16">Tumor</text>
      <path d="M210 100 H320 M440 100 H550" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/><text x="265" y="80" fill="currentColor" text-anchor="middle" font-size="11">signals</text><text x="495" y="80" fill="currentColor" text-anchor="middle" font-size="11">response</text>
    </svg>`,
    survivorship: `<svg viewBox="0 0 760 190" role="img" aria-label="Supportive care across the cancer journey">
      <path d="M70 95 H690" stroke="currentColor" stroke-width="3" stroke-opacity=".35"/>
      <g font-family="system-ui" text-anchor="middle"><circle cx="100" cy="95" r="30" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="100" y="100" fill="#1e40af" font-size="13">Dx</text><text x="100" y="150" fill="currentColor" font-size="13">Diagnosis</text>
      <circle cx="285" cy="95" r="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><text x="285" y="100" fill="#5b21b6" font-size="13">Tx</text><text x="285" y="150" fill="currentColor" font-size="13">Treatment</text>
      <circle cx="475" cy="95" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="475" y="100" fill="#166534" font-size="13">F/U</text><text x="475" y="150" fill="currentColor" font-size="13">Follow-up</text>
      <circle cx="660" cy="95" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="660" y="100" fill="#92400e" font-size="13">Life</text><text x="660" y="150" fill="currentColor" font-size="13">Survivorship</text></g>
      <text x="380" y="25" text-anchor="middle" fill="currentColor" font-size="13">Supportive and palliative care can help at every stage</text>
    </svg>`
  };

  const style = `
  #learn-root{--learn-accent:#087f8c;--learn-purple:#7056b3;color:var(--ink,var(--text,#20242a));}
  #learn-root .learn-hero{padding:clamp(22px,4vw,42px);border-radius:22px;background:linear-gradient(125deg,#e7f5f5,#f1edfb 68%,#fff7e9);color:#172a35;border:1px solid #d9e6e8;position:relative;overflow:hidden}
  #learn-root .learn-kicker{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;color:#087f8c}
  #learn-root h1,#learn-root h2,#learn-root h3{font-family:var(--serif,Georgia,serif);letter-spacing:-.02em}
  #learn-root .learn-hero h1{font-size:clamp(34px,5vw,52px);line-height:1.05;margin:10px 0}
  #learn-root .learn-hero p{max-width:780px;font-size:17px;color:#41545d}
  #learn-root .learn-paths{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0}
  #learn-root .learn-path{border:1px solid var(--line);background:var(--panel);border-radius:14px;padding:17px;text-align:left;cursor:pointer;color:inherit}
  #learn-root .learn-path:hover,#learn-root .learn-card:hover{border-color:var(--learn-accent);transform:translateY(-2px)}
  #learn-root .learn-path b{display:block;font-size:16px;margin-bottom:4px}
  #learn-root .learn-path span{font-size:13px;color:var(--muted)}
  #learn-root .learn-toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:20px 0}
  #learn-root .learn-search{flex:1;min-width:210px;padding:11px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);font:inherit}
  #learn-root .learn-filter{border:1px solid var(--line);border-radius:999px;padding:8px 12px;background:var(--panel);color:var(--ink);cursor:pointer;font-size:13px}
  #learn-root .learn-filter.active{background:var(--learn-accent);border-color:var(--learn-accent);color:white}
  #learn-root .learn-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
  #learn-root .learn-card{border:1px solid var(--line);background:var(--panel);border-radius:15px;padding:17px;min-height:175px;display:flex;flex-direction:column;text-decoration:none;color:inherit;transition:.15s;cursor:pointer}
  #learn-root .learn-card .glyph{font-size:24px;color:var(--learn-accent);margin-bottom:12px}
  #learn-root .learn-card small{color:var(--learn-accent);font-weight:700;text-transform:uppercase;letter-spacing:.07em;font-size:10px}
  #learn-root .learn-card b{font-size:17px;margin:5px 0}
  #learn-root .learn-card p{font-size:13px;color:var(--muted);margin:0 0 12px}
  #learn-root .learn-card em{font-style:normal;font-size:12px;font-weight:700;margin-top:auto;color:var(--learn-accent)}
  #learn-root .learn-feature{margin:24px 0;border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:18px}
  #learn-root .learn-diagram{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;margin:18px 0;overflow:hidden}
  #learn-root .learn-diagram svg{width:100%;height:auto;display:block;max-height:280px}
  #learn-root .learn-takeaways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}
  #learn-root .learn-takeaway{border-left:3px solid var(--learn-accent);background:var(--soft);padding:12px 14px;border-radius:0 10px 10px 0;font-size:13px}
  #learn-root .learn-section{border-bottom:1px solid var(--line);padding:17px 0}
  #learn-root .learn-section h3{font-size:20px;margin:0 0 6px}
  #learn-root .learn-section p{margin:0;color:var(--muted);max-width:850px}
  #learn-root .learn-evidence{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #learn-root .evidence-level{border:1px solid var(--line);border-radius:12px;padding:13px;background:var(--panel)}
  #learn-root .evidence-level b{display:block;margin-bottom:4px}
  #learn-root .learn-note{padding:14px 16px;border-radius:12px;background:var(--soft);font-size:13px;color:var(--muted);margin:18px 0}
  #learn-root .learn-links{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0}
  #learn-root .learn-links a{font-size:13px;color:var(--learn-accent);font-weight:600}
  #learn-root .learn-back{display:inline-block;margin-bottom:15px;color:var(--learn-accent);font-weight:700;text-decoration:none}
  #learn-root .learn-empty{padding:24px;border:1px dashed var(--line);border-radius:12px;color:var(--muted)}
  @media(max-width:900px){#learn-root .learn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#learn-root .learn-takeaways{grid-template-columns:1fr}}
  @media(max-width:560px){#learn-root .learn-grid,#learn-root .learn-paths,#learn-root .learn-evidence{grid-template-columns:1fr}#learn-root .learn-hero{padding:22px}#learn-root .learn-hero p{font-size:15px}}
  @media(prefers-color-scheme:dark){#learn-root .learn-hero{background:linear-gradient(125deg,#15343a,#28223e 68%,#382d1d);color:#f3f5f6;border-color:#34474b}#learn-root .learn-hero p{color:#c5d2d6}}
  html.theme-dark #learn-root .learn-hero{background:linear-gradient(125deg,#15343a,#28223e 68%,#382d1d);color:#f3f5f6;border-color:#34474b}
  html.theme-dark #learn-root .learn-hero p{color:#c5d2d6}
  `;

  const root = document.getElementById("view");
  if (!root) return;
  if (!document.getElementById("learn-style")) {
    const st = document.createElement("style"); st.id = "learn-style"; st.textContent = style; document.head.appendChild(st);
  }

  let activeFilter = "All";
  let searchTerm = "";
  let audience = "both";

  function topicCard(t) {
    return `<a class="learn-card" href="#learn-${t.id}" data-topic="${t.id}">
      <span class="glyph">${icon(t.id)}</span><small>${esc(t.area)} · ${esc(t.level)}</small>
      <b>${esc(t.title)}</b><p>${esc(t.intro)}</p><em>Explore topic →</em>
    </a>`;
  }

  function renderHub() {
    const areas = ["All", ...new Set(topics.map(t => t.area))];
    const visible = topics.filter(t => (activeFilter === "All" || t.area === activeFilter) &&
      (audience === "both" || (audience === "public" ? !["immunology","celltherapy","microbiome","genetics"].includes(t.id) : !["living"].includes(t.id))) &&
      (t.title + " " + t.intro + " " + t.area + " " + t.sections.map(x=>x.join(" ")).join(" ")).toLowerCase().includes(searchTerm.toLowerCase()));
    root.innerHTML = `<div id="learn-root">
      <div class="crumbs"><a href="#home">Home</a> › Learning center</div>
      <section class="learn-hero">
        <div class="learn-kicker">OncoAtlas · Learning center</div>
        <h1>Understand cancer, from cell biology to patient care.</h1>
        <p>A structured guide to how cancer develops, how it is diagnosed and staged, how treatments work, and what researchers are discovering. Start with the essentials or explore the science in depth.</p>
        <div class="learn-links"><a href="#learn-biology">Start with cancer biology →</a><a href="#learn-treatments">Explore treatments →</a><a href="#learn-celltherapy">Cell therapy deep dive →</a></div>
      </section>
      <h2>Choose a learning pathway</h2>
      <div class="learn-paths">
        <button class="learn-path" data-audience="public"><b>Patient & public pathway</b><span>Plain-language explanations, diagnosis, staging, treatment basics, supportive care and questions to discuss with a care team.</span></button>
        <button class="learn-path" data-audience="science"><b>Science & research pathway</b><span>Molecular biology, genetics, immunology, tumor evolution, clinical evidence and emerging therapies.</span></button>
      </div>
      <div class="learn-feature"><b>One connected learning journey</b><p style="margin:5px 0 0;color:var(--muted)">Cancer biology → diagnosis → staging → treatment selection → response and resistance → outcomes and survivorship.</p></div>
      <div class="learn-toolbar">
        <input class="learn-search" id="learn-search" type="search" placeholder="Search learning topics…" value="${esc(searchTerm)}" aria-label="Search learning topics">
        ${areas.map(a=>`<button class="learn-filter ${activeFilter===a?'active':''}" data-filter="${esc(a)}">${esc(a)}</button>`).join("")}
      </div>
      <div class="learn-grid" id="learn-grid">${visible.length ? visible.map(topicCard).join("") : `<div class="learn-empty">No topics match. Try a broader search or choose All.</div>`}</div>
      <h2>How to read the evidence</h2>
      <div class="learn-evidence">
        <div class="evidence-level"><b>Established clinical practice</b><span>Supported by guidelines and substantial clinical evidence; standard use depends on cancer type and setting.</span></div>
        <div class="evidence-level"><b>Strong clinical evidence</b><span>Supported by important clinical trials, though approval and availability may differ by indication and country.</span></div>
        <div class="evidence-level"><b>Emerging clinical research</b><span>Early-phase or limited clinical evidence. Benefit and long-term risks are not yet settled.</span></div>
        <div class="evidence-level"><b>Preclinical / experimental</b><span>Laboratory or animal research. This is not proof of benefit in people.</span></div>
      </div>
      <div class="learn-note"><b>Important:</b> Evidence level is not the same as regulatory approval. An approved treatment can have evidence that applies only to a specific cancer, biomarker, stage or treatment line. Always check the current label and local guidelines.</div>
      <h2>Trusted starting points</h2>
      <div class="learn-links">${resources.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>
      <div class="learn-note">Educational resource only; not a diagnostic tool or a substitute for advice from an oncology professional. Research and approvals change frequently. Pages should be reviewed by qualified clinical experts before being used for clinical decisions.</div>
    </div>`;
    root.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderHub();}));
    root.querySelectorAll("[data-audience]").forEach(b=>b.addEventListener("click",()=>{audience=b.dataset.audience==="public"?"public":"science";renderHub();}));
    const inp=root.querySelector("#learn-search");
    inp.addEventListener("input",()=>{searchTerm=inp.value;const pos=inp.selectionStart;renderHub();const next=root.querySelector("#learn-search");next.focus();next.setSelectionRange(pos,pos);});
  }

  function renderTopic(t) {
    root.innerHTML = `<div id="learn-root">
      <div class="crumbs"><a href="#home">Home</a> › <a href="#learn">Learning center</a> › ${esc(t.area)}</div>
      <a class="learn-back" href="#learn">← Back to learning center</a>
      <div class="learn-kicker">${esc(t.area)} · ${esc(t.level)}</div>
      <h1>${esc(t.title)}</h1>
      <p class="lede">${esc(t.intro)}</p>
      <div class="learn-diagram">${diagrams[t.diagram] || ""}<div style="font-size:11px;color:var(--muted);text-align:center;margin-top:5px">Conceptual teaching illustration — not to scale.</div></div>
      <h2>Key ideas</h2>
      <div class="learn-takeaways">${t.takeaways.map(x=>`<div class="learn-takeaway">${esc(x)}</div>`).join("")}</div>
      <h2>Explore the science</h2>
      ${t.sections.map(([h,p])=>`<section class="learn-section"><h3>${esc(h)}</h3><p>${esc(p)}</p></section>`).join("")}
      <h2>Continue learning</h2>
      <div class="learn-grid">${topics.filter(x=>x.id!==t.id && (x.area===t.area || ["treatments","staging","diagnosis"].includes(x.id))).slice(0,3).map(topicCard).join("")}</div>
      <div class="learn-note"><b>Clinical context:</b> This page explains general concepts. Testing, staging and treatment decisions are specific to the cancer subtype, clinical setting, country and individual patient.</div>
      <div class="learn-links">${resources.slice(0,5).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>
      <a class="learn-back" href="#learn">← Return to all learning topics</a>
    </div>`;
  }

  function route() {
    // The original Atlas router rebuilds the sidebar on every hash change.
    // Re-add the Learning Center navigation after that render has completed.
    addNav();
    const hash = location.hash.slice(1) || "home";
    if (hash === "learn") renderHub();
    else if (hash.startsWith("learn-")) {
      const t = topics.find(x=>x.id===hash.slice(6));
      if (t) renderTopic(t); else renderHub();
    } else return;
    const primary = document.querySelector('.toplinks a[data-learn-nav]');
    if (primary) primary.classList.add("on");
    if (window.matchMedia("(max-width:900px)").matches) document.body.classList.remove("nav");
    window.scrollTo({top:0,behavior:"instant"});
  }

  function addNav() {
    const top = document.querySelector(".toplinks");
    if (top && !top.querySelector('[data-learn-nav]')) {
      const a=document.createElement("a");a.href="#learn";a.textContent="Learn";a.dataset.learnNav="1";a.className="opt";top.insertBefore(a,top.querySelector('[data-v="updates"]'));
    }
    const side=document.getElementById("side");
    if(side && !side.querySelector('[data-learn-side]')){
      const wrap=document.createElement("div");wrap.className="tlinks";wrap.innerHTML='<h4 style="margin-top:18px">Education</h4><a href="#learn" data-learn-side="1">Learning center</a>';
      side.appendChild(wrap);
    }
  }

  addNav();
  window.addEventListener("hashchange", route);
  // Initial route runs after the original inline atlas script has rendered.
  route();
})();