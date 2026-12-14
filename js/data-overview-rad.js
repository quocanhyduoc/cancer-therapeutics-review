window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  // =========================================================================
  // 0. COURSE OVERVIEW (Summary Backbone Page 1)
  // =========================================================================
  {
    id: "overview",
    part: "overview",
    partLabel: "Course Backbone",
    navTitle: "Course Overview & Roadmap",
    title: "Biology for Cancer Therapeutics — Master Review",
    subtitle: "Structured strictly around Prof. Ho-Shin Gwak's 2026 Summary Backbone, integrating all 11 lectures across Radiation Biology, Chemotherapy, Targeted Therapy, miRNA/EVs, Immunotherapy, and the Tumor Microenvironment.",
    source: "Summary PDF (pp. 1–24) · All 11 Lectures",
    takeHome: [
      "<strong>Surgery</strong> is the 1st step for Cancer Tx — diagnosis, staging, debulking, and radical operation.",
      "<strong>Radiation</strong> is a local treatment modality — shaped beam (LINAC/FSRT) and particle beam (proton/Bragg peak).",
      "<strong>Chemotherapy</strong> is systemic treatment — guided by chemo-sensitivity, target inhibitors, CTCs, and combined with immunotherapy.",
      "<strong>Targeted therapy</strong> exploits cancer cells' oncogene dependency and is frequently cytostatic; NGS can find actionable mutations, <em>but tumor heterogeneity</em> drives resistance.",
      "<strong>Immunotherapy</strong> pits complex host immune mechanisms against the self-amplifying <em>Cancer-Immunity Cycle</em> and tumor immune escape."
    ],
    mindmap: {
      label: "Biology for Cancer Therapeutics",
      children: [
        {
          label: "5 Therapeutic Pillars",
          children: [
            { label: "Surgery (1st step: dx, staging, debulking, radical)" },
            { label: "Radiation (local: shaped beam / particle beam)" },
            { label: "Chemotherapy (systemic: PK/PD, resistance, delivery)" },
            { label: "Targeted Therapy (-nib / -mab; dependency vs. heterogeneity)" },
            { label: "Immunotherapy (Cancer-Immunity Cycle vs. TME escape)" }
          ]
        },
        {
          label: "Part I: Radiation Biology (5 Lectures)",
          children: [
            { label: "Physics, ROS & DNA Damage Assays" },
            { label: "DNA Repair (BER/NER vs. HR/NHEJ) & Dosimetry" },
            { label: "Cell Death: Necrosis vs. Apoptosis vs. Autophagy" },
            { label: "Dose/Tumor-Type PCD & Glioma Autophagy" },
            { label: "LQ Model, α/β, BED, 4 R's, OER & CCRT" }
          ]
        },
        {
          label: "Part II: Chemo, Targeted & EVs (4 Lectures)",
          children: [
            { label: "PK (ADME, Vd, AUC) & PD (EC50, MTD, VLP)" },
            { label: "4 Resistance Mechanisms, BBB/BTB & CED" },
            { label: "Targeted -nib/-mab, CDC/ADCC & Bevacizumab" },
            { label: "microRNA (lin-4/let-7) & Extracellular Vesicles" }
          ]
        },
        {
          label: "Part III: Immunology & TME (2 Lectures)",
          children: [
            { label: "MHC/TCR, Checkpoints, Cycle & CAR-T in MG" },
            { label: "TME, Brain Metastasis (Seed & Soil), Hypoxia & RT" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "How to Use This Study Portal",
        html: `
          <p>Every module in this guide is anchored by the exact <strong>Take-Home Messages</strong> from <em>(2026) Summary Biology for Cancer Therapeutics.pdf</em> and each individual lecture slide deck. Hover over any <span class="term" data-term="Ionizing Radiation">highlighted key term</span> for an instant exam definition, click nodes on any <strong>Interactive Mindmap</strong> to test your recall branch-by-branch, and use the <strong>Mini-Quiz &amp; Flashcards</strong> at the bottom of every module.</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Modality</th><th>Scope</th><th>Core Mechanism / Tools</th><th>Key Clinical Limitation</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Surgery</strong></td><td>Local (1st step)</td><td>Diagnosis, staging, debulking, radical resection</td><td>Cannot eradicate microscopic distant metastases</td></tr>
                <tr><td><strong>Radiotherapy</strong></td><td>Local</td><td>Shaped photon beams (LINAC) or particle beams; lethal DSBs &amp; ROS</td><td>Normal tissue tolerance (late effects, radiation necrosis)</td></tr>
                <tr><td><strong>Chemotherapy</strong></td><td>Systemic</td><td>Cytotoxic cell-cycle specific &amp; non-specific agents</td><td>Drug resistance (P-gp, MGMT), BBB, systemic toxicity (SAE)</td></tr>
                <tr><td><strong>Targeted Therapy</strong></td><td>Systemic / Molecular</td><td>Small-molecule <code>-nib</code> &amp; monoclonal <code>-mab</code> exploiting <span class="term" data-term="Oncogene Addiction">oncogene addiction</span></td><td>Frequently cytostatic; NGS finds mutations, but <strong>tumor heterogeneity</strong> &amp; clonal selection cause relapse</td></tr>
                <tr><td><strong>Immunotherapy</strong></td><td>Systemic / Immune</td><td>Checkpoints (PD-1/CTLA-4), DC vaccines, ACT / <span class="term" data-term="CAR-T Cell">CAR-T</span></td><td>Immunosuppressive TME, antigen depletion, limited solid-tumor ACT</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    examples: [
      {
        title: "Multimodal Oncology in Glioblastoma (GBM)",
        body: "GBM illustrates all pillars in sequence: (1) Maximal safe <strong>Surgery</strong> for diagnosis & debulking → (2) Local <strong>Radiotherapy</strong> + concurrent systemic <strong>Temozolomide</strong> (Stupp protocol) → (3) Anti-VEGF <strong>Bevacizumab</strong> at recurrence/radiation necrosis → (4) Investigational <strong>CAR-T</strong> (IL13Rα2 / EGFRvIII) to overcome immune escape."
      },
      {
        title: "NGS vs. Tumor Heterogeneity Paradox",
        body: "Whole-exome sequencing of paired primary lung adenocarcinomas and brain metastases revealed that <strong>53% of brain metastases</strong> carry actionable mutations absent in the primary tumor—explaining why single-biopsy NGS cannot always predict durable targeted-therapy response."
      }
    ],
    keyTerms: ["Ionizing Radiation", "Pharmacokinetics (PK)", "Oncogene Addiction", "Cancer-Immunity Cycle", "CAR-T Cell"],
    quiz: [
      {
        q: "According to the course backbone take-home message, what is the primary limitation of using NGS to guide targeted therapy?",
        opts: [
          "NGS cannot sequence double-stranded DNA",
          "Tumor heterogeneity and subclonal evolution undermine single-target durability",
          "Targeted therapy only works as a local modality like surgery",
          "NGS only detects viral antigens"
        ],
        ans: 1,
        exp: "Summary p. 1 explicitly notes: 'NGS could find actionable mutation, but… tumor heterogeneity'—and targeted therapy is frequently cytostatic."
      }
    ],
    flashcards: [
      { front: "What are the 4 surgical roles listed as the 1st step of cancer treatment?", back: "Diagnosis, staging, debulking, and radical operation." },
      { front: "Why is targeted therapy often limited despite NGS identifying an actionable mutation?", back: "Targeted therapy exploits cancer cell dependency and is frequently cytostatic; tumor heterogeneity and clonal evolution drive resistance." }
    ]
  },

  // =========================================================================
  // PART I - MODULE 1: RADIATION PHYSICS, DNA DAMAGE & VISUALIZATION
  // =========================================================================
  {
    id: "rad-1",
    part: "rad",
    partLabel: "Part I · Radiation Biology",
    navTitle: "1. Physics, ROS & DNA Assays",
    title: "Radiation Physics, DNA Damage & Visualization Assays",
    subtitle: "Electromagnetic waves, ionizing photon radiation (X-ray vs. γ-ray), direct vs. indirect water radiolysis, cell-cycle FACS, and the 4 core assays to visualize DNA damage.",
    source: "Radiation1.pdf (69 slides) · Summary pp. 3–4",
    takeHome: [
      "<strong>Ionizing Radiation:</strong> Photon radiation is used for tissue penetration; know <strong>X-ray (LINAC, artificial)</strong> vs. <strong>γ-ray (radioisotope decay, e.g., ⁶⁰Co)</strong>.",
      "<strong>Cell Damage after Radiation:</strong> Direct <strong>DNA damage (DSB = lethal)</strong> vs. indirect <strong>ROS / water radiolysis (SSB = sublethal)</strong>; triggers DNA repair mechanisms.",
      "<strong>Radiosensitivity:</strong> Varies according to <strong>cell cycle</strong> and is <strong>in proportion to cell division rate</strong>.",
      "<strong>4 Ways to Visualize DNA Damage:</strong> (1) <strong>Comet assay</strong>, (2) <strong>DNA staining &amp; gel running</strong>, (3) <strong>Cell cycle analysis (FACS/PI)</strong>, and (4) <strong>γH2AX (DNA repair foci) Western blot / IF</strong>."
    ],
    mindmap: {
      label: "Radiation 1: Physics & DNA Damage",
      children: [
        {
          label: "Ionizing Photon Radiation",
          children: [
            { label: "E = hν; shorter λ → higher E → deeper penetration" },
            { label: "Ionization: ejects e⁻ (charge 0 → +1)" },
            { label: "X-ray: artificial via LINAC (4–6 MV)" },
            { label: "γ-ray: isotope decay (⁶⁰Co, t½ = 5.3 yr)" }
          ]
        },
        {
          label: "Direct vs. Indirect Action",
          children: [
            { label: "Direct: hits DNA backbone → DSB (Lethal)" },
            { label: "Indirect: H₂O radiolysis → OH•, H•, H₂O₂" },
            { label: "Indirect → SSB (Sublethal), transcription block" }
          ]
        },
        {
          label: "DNA & Epigenetic Basics",
          children: [
            { label: "3×10⁹ bp in 23 chr (1.8 m → 0.09 mm)" },
            { label: "H3K27me3 (PRC2) vs. H3K27M mutation" },
            { label: "SNPs: Synonymous vs. Missense / Nonsense" }
          ]
        },
        {
          label: "Visualize DNA Damage (4 Assays)",
          children: [
            { label: "Comet Assay → SSBs (relaxed supercoils)" },
            { label: "DNA Gel Staining → EtBr, SYBR Green I, PI" },
            { label: "Cell Cycle FACS (PI) → sub-G1, G1(2n), G2/M(4n)" },
            { label: "γH2AX Foci (WB/IF) → 1:1 DSB marker" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Radiation Physics & Ionizing Photons",
        html: `
          <p><strong>Radiation Biology</strong> studies the biological effects of <span class="term" data-term="Ionizing Radiation">ionizing radiation</span> on living systems (dose-response, radiosensitivity vs. radioresistance), whereas <em>radiation physics</em> deals with energy propagation through space and matter.</p>
          <div class="formula-box">
            $$\\lambda \\cdot \\nu = c \\qquad \\text{and} \\qquad E = h\\nu$$
            <span class="formula-caption">Shorter wavelength ($\\lambda$) $\\rightarrow$ higher frequency ($\\nu$) $\\rightarrow$ higher photon energy ($E$) $\\rightarrow$ deeper tissue penetration.</span>
          </div>
          <ul>
            <li><strong>Non-ionizing vs. Ionizing:</strong> Non-ionizing radiation (e.g., microwave dielectric heating) cannot eject orbital electrons. Ionizing radiation removes/adds an electron from an atom (charge $0 \\rightarrow +1$).</li>
            <li><strong>X-ray vs. $\\gamma$-ray:</strong> X-rays (discovered by Röntgen) are artificially generated by a <span class="term" data-term="LINAC">LINAC</span> (4–6 MV). $\\gamma$-rays are emitted naturally from radioactive isotope decay (e.g., $^{60}\\text{Co}$, $t_{1/2} = 5.3\\text{ years}$).</li>
            <li><strong>DNA Compaction &amp; Epigenetics:</strong> Human DNA ($3 \\times 10^9\\text{ bp}$ across 23 chromosomes; 1.8 m compacted 1/20,000 into 0.09 mm) is regulated epigenetically—e.g., <strong>H3K27me3</strong> deposited by <strong>PRC2</strong> represses promoters, whereas the <strong>H3K27M</strong> mutation inhibits PRC2 and causes global H3K27me3 loss.</li>
          </ul>
        `
      },
      {
        heading: "2. Direct vs. Indirect Radiation-Induced DNA Damage",
        html: `
          <p>Ionizing radiation damages cells via two complementary pathways (<span class="term" data-term="Direct vs. Indirect Action">Direct vs. Indirect Action</span>):</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Feature</th><th>Direct Interaction</th><th>Indirect Interaction (Water Radiolysis)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Target</strong></td><td>Directly hits DNA backbone / hydrogen bonds</td><td>Ionizes intracellular water ($\\text{H}_2\\text{O}$) into reactive free radicals (ROS)</td></tr>
                <tr><td><strong>Key Chemistry</strong></td><td>Direct bond rupture</td><td>$\\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{O}^+ + e^-$; $\\text{H}_2\\text{O} + \\text{H}_2\\text{O}^+ \\rightarrow \\text{H}_3\\text{O}^+ + \\text{OH}^\\bullet$; $2\\text{OH}^\\bullet \\rightarrow \\text{H}_2\\text{O}_2$</td></tr>
                <tr><td><strong>Primary Lesion</strong></td><td><strong>DSB</strong> (<span class="term" data-term="SSB vs. DSB">Double-Strand Break</span>)</td><td><strong>SSB</strong> (Single-Strand Break), base oxidation, TF misfolding</td></tr>
                <tr><td><strong>Biological Fate</strong></td><td><strong>Lethal damage</strong> — hard to repair; direct cell kill or mutation</td><td><strong>Sublethal damage</strong> — easily repaired; transient transcription block</td></tr>
              </tbody>
            </table>
          </div>
          <p>The <span class="term" data-term="Hydroxyl Radical (OH•)">hydroxyl radical ($\\text{OH}^\\bullet$)</span> carries an unpaired valence electron and non-selectively abstracts electrons from organic molecules/DNA ($\\text{RH} + \\text{OH}^\\bullet \\rightarrow \\text{R}^\\bullet + \\text{H}_2\\text{O}$).</p>
        `
      },
      {
        heading: "3. Visualizing DNA Damage & Flow Cytometry",
        html: `
          <p>Flow cytometry uses <strong>Fluidics</strong> (single-cell stream), <strong>Optics</strong> (lasers, dichroic mirrors, PMTs), and <strong>Electronics</strong>. <strong>FSC (Forward Scatter)</strong> measures cell size, while <strong>SSC (Side Scatter)</strong> measures internal granularity/structure.</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Assay</th><th>What It Detects</th><th>Core Principle &amp; Readout</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><span class="term" data-term="Comet Assay">Comet Assay</span></strong></td><td>Mainly <strong>SSBs</strong></td><td>Single-cell gel electrophoresis + fluorescence microscopy; SSBs relax DNA supercoils so negatively charged broken ends migrate toward the anode, forming a "comet tail".</td></tr>
                <tr><td><strong>DNA Staining &amp; Gel</strong></td><td>Fragmented DNA</td><td>UV-fluorescent intercalating dyes (EtBr, SYBR Green I, PI) separate intact vs. cleaved DNA fragments on agarose gel.</td></tr>
                <tr><td><strong>Cell Cycle Analysis (<span class="term" data-term="Propidium Iodide (PI)">PI</span> FACS)</strong></td><td>DNA content ($2n/4n$) &amp; apoptosis</td><td>Ethanol-fixed cells stained with PI: G1 ($2n$), S ($2n\\rightarrow 4n$), G2/M ($4n$), and <strong>sub-G1 (&lt;$2n$)</strong> representing apoptotic DNA fragmentation. Checkpoints: G1 arrest ("wait for synthesis"), G2/M arrest ("wait to divide").</td></tr>
                <tr><td><strong><span class="term" data-term="γH2AX Foci">γH2AX Foci</span> (IF / WB)</strong></td><td><strong>DSBs (1:1 ratio)</strong></td><td>Histone H2AX is rapidly phosphorylated at DSB sites in a <strong>1:1 manner</strong>, making it the most specific quantitative DSB marker.</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    examples: [
      {
        title: "Annexin V-FITC + PI Dual Staining (Early vs. Late Death)",
        body: "Because PI cannot cross intact membranes, live cells are Annexin V−/PI−. During <strong>early apoptosis</strong>, phosphatidylserine (PS, 'eat-me' signal) flips to the outer leaflet while the membrane stays intact (<strong>Annexin V+/PI−</strong>). In <strong>late apoptosis or necrosis</strong>, the membrane ruptures and PI enters (<strong>Annexin V+/PI+</strong>)."
      },
      {
        title: "Synonymous vs. Non-Synonymous SNP (Sickle Cell Anemia)",
        body: "A single non-synonymous missense SNP at chromosome <code>11p15.5</code> alters one amino acid in β-globin, causing hemoglobin polymerization and vaso-occlusive crisis—illustrating how permanent base-sequence mutations alter 4D protein function."
      }
    ],
    keyTerms: ["Ionizing Radiation", "LINAC", "Direct vs. Indirect Action", "Hydroxyl Radical (OH•)", "SSB vs. DSB", "Comet Assay", "Propidium Iodide (PI)", "Annexin V-FITC", "γH2AX Foci"],
    quiz: [
      {
        q: "Which statement correctly distinguishes direct vs. indirect radiation-induced cellular damage?",
        opts: [
          "Direct action generates hydroxyl radicals (OH•) from water radiolysis",
          "Indirect action primarily produces irreparable double-strand breaks (DSBs)",
          "Direct action hits DNA directly causing lethal DSBs, whereas indirect action ionizes water into ROS causing mostly sublethal SSBs",
          "Both direct and indirect actions are caused by non-ionizing microwaves"
        ],
        ans: 2,
        exp: "Direct hits rupture DNA strands (DSBs, lethal); indirect water radiolysis creates OH•/H•/H2O2 causing chemical damage and mostly sublethal SSBs."
      },
      {
        q: "Which DNA damage assay quantifies double-strand breaks (DSBs) in a 1:1 manner?",
        opts: [
          "Comet assay",
          "γH2AX foci immunofluorescence / Western blot",
          "FSC/SSC gating on flow cytometry",
          "Annexin V-FITC staining"
        ],
        ans: 1,
        exp: "Phosphorylated γH2AX forms rapidly at DSB sites in a 1:1 ratio. The Comet assay primarily detects SSBs that relax supercoils."
      },
      {
        q: "In flow cytometry cell-cycle analysis with Propidium Iodide (PI), what does the 'sub-G1' peak represent?",
        opts: [
          "Cells actively replicating DNA in S phase",
          "Mitotic cells with 4n DNA content",
          "Apoptotic cells with fragmented DNA (<2n)",
          "Quiescent cells with intact 2n DNA"
        ],
        ans: 2,
        exp: "PI fluorescence is proportional to DNA content; fragmented apoptotic DNA (<2n) appears to the left of the 2n G1 peak as the sub-G1 fraction."
      }
    ],
    flashcards: [
      { front: "How does photon wavelength relate to energy and penetration?", back: "E = hν (λν = c). Shorter wavelength → higher photon energy → deeper penetration." },
      { front: "X-ray vs. γ-ray sources in clinical radiotherapy?", back: "X-rays are artificially generated by a LINAC (4–6 MV); γ-rays come from radioactive isotope decay (e.g., ⁶⁰Co, t½ = 5.3 yrs)." },
      { front: "Key chemical reaction generating the hydroxyl radical (OH•) during water radiolysis?", back: "H₂O → H₂O⁺ + e⁻, followed by H₂O + H₂O⁺ → H₃O⁺ + OH•." },
      { front: "In flow cytometry, what do FSC and SSC measure?", back: "FSC (Forward Scatter, low angle) = cell size; SSC (Side Scatter, high angle) = cell granularity / internal structure." }
    ]
  },

  // =========================================================================
  // PART I - MODULE 2: DNA REPAIR, RADIOSENSITIVITY & DOSIMETRY
  // =========================================================================
  {
    id: "rad-2",
    part: "rad",
    partLabel: "Part I · Radiation Biology",
    navTitle: "2. DNA Repair, Cell Cycle & Dose",
    title: "DNA Repair Pathways, Cell-Cycle Radiosensitivity & Dosimetry",
    subtitle: "DNA damage vs. mutation, BER/NER vs. HR/NHEJ, cell-cycle radiosensitivity (M > G2 > G1 > S), stochastic vs. deterministic effects, Gray vs. Sievert, and 166Ho-Chico.",
    source: "Radiation2.pdf (49 slides) · Summary p. 5",
    takeHome: [
      "<strong>Rapidly dividing cells</strong> are the most susceptible to radiation damage; <strong>non-dividing cells</strong> are radioresistant.",
      "<strong>Cell-Cycle Radiosensitivity Order:</strong> <strong>M &gt; G2 &gt; G1 &gt; S</strong> (<em>'radio-resistant while checkin'-it-up and radio-sensitive on action'</em>).",
      "<strong>SSB vs. DSB Repair:</strong> <strong>BER / NER</strong> (easy to repair) vs. <strong>HR / NHEJ</strong> (error-free with sister chromatid vs. <em>'risky business'</em> without template).",
      "<strong>Stochastic vs. Deterministic Effects:</strong> <strong>Cancer / genetic mutations</strong> (no threshold, random) vs. <strong>Skin damage / ARS</strong> (threshold-dependent, cumulative)."
    ],
    mindmap: {
      label: "Radiation 2: Repair & Dosimetry",
      children: [
        {
          label: "DNA Repair Pathways",
          children: [
            { label: "Direct Reversal: Photolyase, Alkyl transferase" },
            { label: "BER: Glycosylase removes single altered base" },
            { label: "NER: Excises 27–29 nt around bulky lesion" },
            { label: "ATM Kinase: senses DSB → p53 & BASC" },
            { label: "HR: BRCA2 + RAD51 + sister chromatid (error-free)" },
            { label: "NHEJ: no template ('risky business', error-prone)" }
          ]
        },
        {
          label: "Radiosensitivity",
          children: [
            { label: "Dividing cells = sensitive; non-dividing = resistant" },
            { label: "Cell Cycle: M > G2 > G1 > S (Late S most resistant)" }
          ]
        },
        {
          label: "Stochastic vs. Deterministic",
          children: [
            { label: "Stochastic: No threshold, chance (Cancer)" },
            { label: "Deterministic: Threshold (+), dose severity (Skin/ARS)" }
          ]
        },
        {
          label: "Dosimetry & Isotopes",
          children: [
            { label: "Gy = 1 J/kg = 100 rad (Physical)" },
            { label: "Sv = Gy × Q × N (Biological)" },
            { label: "¹⁶⁶Ho-Chico: β-emitter for cystic brain tumors" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. DNA Damage vs. Mutation & Repair Pathways",
        html: `
          <p>Always distinguish <span class="term" data-term="DNA Damage vs. Mutation">DNA Damage vs. Mutation</span>: <strong>DNA damage</strong> is a physical abnormality recognizable and repairable by enzymes (blocks transcription if left unrepaired). A <strong>mutation</strong> is a permanent base-sequence change in both strands that escapes repair and is copied during division.</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Pathway</th><th>Target Lesion</th><th>Key Enzymes &amp; Mechanism</th><th>Accuracy</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Direct Reversal</strong></td><td>Pyrimidine dimers, base alkylation</td><td>Photolyase; Alkyl transferase (no excision needed)</td><td>High</td></tr>
                <tr><td><strong><span class="term" data-term="BER (Base Excision Repair)">BER</span></strong></td><td>Single-base alteration / SSB (e.g., C→U deamination)</td><td>Uracil DNA glycosylase → endonuclease → DNA pol → ligase</td><td>High (easy to repair)</td></tr>
                <tr><td><strong><span class="term" data-term="NER (Nucleotide Excision Repair)">NER</span></strong></td><td>Bulky two-base lesions (UV thymine dimers)</td><td>Cuts 3–5th bond 3' &amp; 21–25th bond 5' → excises <strong>27–29 nt</strong> → pol + ligase</td><td>High</td></tr>
                <tr><td><strong><span class="term" data-term="HR (Homologous Recombination)">HR</span></strong></td><td><strong>DSB</strong> (when sister chromatid is present, S/G2)</td><td><span class="term" data-term="ATM Kinase">ATM</span> autophosphorylation → <strong>BRCA2</strong> mobilizes <strong>RAD51</strong> → Holliday junction</td><td><strong>Error-free</strong></td></tr>
                <tr><td><strong><span class="term" data-term="NHEJ (Non-Homologous End Joining)">NHEJ</span></strong></td><td><strong>DSB</strong> (no sister chromatid template)</td><td>Direct ligation of broken ends without homologous template</td><td><strong>Error-prone</strong> ("risky business")</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Stochastic vs. Deterministic Effects & Radiation Dosimetry",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Property</th><th><span class="term" data-term="Stochastic vs. Deterministic">Stochastic Effect</span></th><th>Deterministic Effect</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Threshold Dose</strong></td><td><strong>NO threshold</strong></td><td><strong>Threshold present (+)</strong></td></tr>
                <tr><td><strong>Occurrence</strong></td><td>By chance (all-or-none 有/無); coincidental</td><td>Necessary, cumulative consequence of dose (量)</td></tr>
                <tr><td><strong>Dose Relationship</strong></td><td>Probability increases with dose (severity does not)</td><td>Severity of tissue damage increases with dose</td></tr>
                <tr><td><strong>Classic Examples</strong></td><td>Radiation carcinogenesis, genetic mutations</td><td>Skin erythema/desquamation, Acute Radiation Sickness (ARS)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">
            $$1\\text{ Gy} = 1\\text{ J/kg} = 100\\text{ cGy} = 100\\text{ rad} \\qquad | \\qquad 1\\text{ Sv} = 1\\text{ J/kg} \\times Q \\times N$$
            <span class="formula-caption"><span class="term" data-term="Gray (Gy) vs. Sievert (Sv)">Gray vs. Sievert</span> · Radiation weighting $Q$: <strong>Photon = 1, Proton = 5, Alpha = 20</strong> · Tissue weighting $N$: <strong>Gonad = 0.2, Bone marrow = 0.12, Skin = 0.01</strong>.</span>
          </div>
          <p><strong>ARS &amp; Contamination Note:</strong> Externally irradiated patients (waves/photons) are <strong>NOT radioactive</strong> to bystanders, unlike patients contaminated with radioactive particles/isotopes (detectable by Geiger counter).</p>
        `
      }
    ],
    examples: [
      {
        title: "Clinical Isotope Therapy: ¹⁶⁶Ho-Chitosan Complex (¹⁶⁶Ho-Chico) for Cystic Brain Tumors",
        body: "<strong><span class=\"term\" data-term=\"166Ho-Chico\">¹⁶⁶Ho-Chico</span></strong> (HANARO reactor; β-emitter with only 6% γ, t½ = 26.9 h, max penetration 8 mm) binds 92% to the cyst wall when injected via Ommaya reservoir (≥1 wk post-op, 4–20 mCi). Dose drops steeply from <strong>50 Gy at 1 mm → 15 Gy at 2 mm → 6 Gy at 3 mm → 2 Gy at 4 mm</strong>, sparing surrounding normal brain. Evident >25% shrinkage was achieved in cystic lung/breast metastases and pediatric craniopharyngioma."
      },
      {
        title: "Everyday Dosimetry Benchmarks",
        body: "A routine <strong>Chest X-ray</strong> delivers ~<strong>0.7 mGy</strong>; a diagnostic <strong>CT scan</strong> delivers ~<strong>10 mGy</strong>. Whole-body exposure of <strong>1 mSv</strong> corresponds to an average of 1 ionizing ray passing through every cell nucleus in the body."
      }
    ],
    keyTerms: ["DNA Damage vs. Mutation", "BER (Base Excision Repair)", "NER (Nucleotide Excision Repair)", "HR (Homologous Recombination)", "NHEJ (Non-Homologous End Joining)", "ATM Kinase", "Stochastic vs. Deterministic", "Gray (Gy) vs. Sievert (Sv)", "166Ho-Chico"],
    quiz: [
      {
        q: "Which pairing of DNA break type and repair pathway is CORRECT?",
        opts: [
          "SSB — Non-homologous end joining (NHEJ)",
          "DSB — Base excision repair (BER)",
          "DSB (error-free, using sister chromatid) — Homologous recombination (HR)",
          "DSB (error-free, no template) — Nucleotide excision repair (NER)"
        ],
        ans: 2,
        exp: "HR uses the sister chromatid via BRCA2/RAD51 for error-free DSB repair. NHEJ repairs DSBs without a template ('risky business'); BER/NER handle SSBs/base lesions."
      },
      {
        q: "If bone marrow (N = 0.12) absorbs 1 Gy of alpha particles (Q = 20), what is the biological effective dose contribution in Sieverts (Sv)?",
        opts: ["0.12 Sv", "1.0 Sv", "2.4 Sv", "20 Sv"],
        ans: 2,
        exp: "Sv = Gy × Q × N = 1 × 20 × 0.12 = 2.4 Sv."
      },
      {
        q: "Which of the following is a STOCHASTIC effect of ionizing radiation?",
        opts: ["Skin desquamation", "Acute radiation sickness", "Radiation-induced cancer", "Brain radiation necrosis"],
        ans: 2,
        exp: "Stochastic effects (cancer, genetic effects) have NO threshold and occur by chance; skin damage, ARS, and necrosis are deterministic (threshold-dependent)."
      }
    ],
    flashcards: [
      { front: "Cell-cycle radiosensitivity order (most sensitive → most resistant)?", back: "M > G2 > G1 > S (specifically: G2/M > Late G1 > Early G1 > Early S > Late S)." },
      { front: "How many nucleotides does NER excise around a bulky lesion?", back: "27–29 nucleotides (cutting 3–5th bond 3' and 21–25th bond 5')." },
      { front: "Radiation weighting factors (Q) for Photon, Proton, and Alpha particles?", back: "Photon = 1, Proton = 5, Alpha particle = 20." },
      { front: "Why does ¹⁶⁶Ho-Chico spare normal brain parenchyma around a cystic tumor?", back: "92% binds the cyst wall and β-particle dose falls steeply: 50 Gy (1 mm) → 15 Gy (2 mm) → 6 Gy (3 mm) → 2 Gy (4 mm)." }
    ]
  },

  // =========================================================================
  // PART I - MODULE 3: PROGRAMMED CELL DEATH
  // =========================================================================
  {
    id: "rad-3",
    part: "rad",
    partLabel: "Part I · Radiation Biology",
    navTitle: "3. Necrosis, Apoptosis, Autophagy",
    title: "Cell Survival Assays & Programmed Cell Death (PCD)",
    subtitle: "Clonogenic survival, Necrosis vs. Apoptosis (PCD I) vs. Autophagy (PCD II), intrinsic/extrinsic apoptotic pathways, cancer evasion, and therapeutic manipulation of autophagy.",
    source: "Radiation3.pdf (60 slides) · Summary p. 6",
    takeHome: [
      "<strong>Necrosis:</strong> Hours; ischemia/osmotic/mechanical/toxic; chromatin clumping, membrane lysis, mitochondrial rupture; <strong>irreversible</strong>; <strong>causes inflammation</strong>.",
      "<strong>Apoptosis (PCD Type I):</strong> Day; ligand binding or chemo/radiation; <strong>DNA ladder (180 bp)</strong>, membrane blebbing, mitochondrial cytochrome c release; <strong>irreversible</strong>; non-inflammatory.",
      "<strong>Autophagy (PCD Type II):</strong> Week; starvation or chemo/radiation; autophagic vesicle, <strong>membrane intact</strong>, <strong>LC3 relocalization</strong>; <strong>reversible</strong> (initially)."
    ],
    mindmap: {
      label: "Radiation 3: Programmed Cell Death",
      children: [
        {
          label: "Survival Assays",
          children: [
            { label: "Primary vs. Secondary culture (HeLa)" },
            { label: "Clonogenic Assay: colony = >50 cells" }
          ]
        },
        {
          label: "Necrosis (Accidental)",
          children: [
            { label: "Hours · ATP depleted · Swelling & lysis" },
            { label: "Random DNA smear · Causes inflammation" }
          ]
        },
        {
          label: "Apoptosis (PCD Type I)",
          children: [
            { label: "Day · ATP required · Blebbing · No inflammation" },
            { label: "Intrinsic: ROS → Bax/Bak → Cyt-c → APAF-1 → Caspases" },
            { label: "Extrinsic: Fas/TRAIL/TNF-α → FADD → DISC → Caspase-8" },
            { label: "Assays: Annexin V, 180 bp Ladder (CAD), TUNEL, Cleaved PARP" }
          ]
        },
        {
          label: "Autophagy (PCD Type II)",
          children: [
            { label: "Week · Reversible · Intact membrane · LC3-I → LC3-II" },
            { label: "4 Assays: LC3 WB, GFP-LC3 puncta, AVO, TEM" },
            { label: "Tx Strategy: Inhibit AFTER autophagosome formation!" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Master Comparison: Necrosis vs. Apoptosis vs. Autophagy",
        html: `
          <p>In radiation survival studies, the <span class="term" data-term="Clonogenic Assay">clonogenic (colony-forming) assay</span> is the gold standard, defining a surviving reproductive colony as a cluster of <strong>&gt;50 cells</strong>. Downstream cell death proceeds via three major pathways:</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Feature</th><th><span class="term" data-term="Necrosis">Necrosis</span></th><th><span class="term" data-term="Apoptosis (PCD Type I)">Apoptosis (PCD I)</span></th><th><span class="term" data-term="Autophagy (PCD Type II)">Autophagy (PCD II)</span></th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Timeframe</strong></td><td>Hours</td><td>Day</td><td>Week</td></tr>
                <tr><td><strong>Triggers</strong></td><td>Ischemia, osmotic, mechanical, toxic</td><td>Ligand binding, chemo-/radiation</td><td>Starvation, chemo-/radiation</td></tr>
                <tr><td><strong>Morphology &amp; Membrane</strong></td><td>Cell swelling, <strong>membrane lysis</strong>, chromatin clumping, mitochondrial rupture</td><td>Cell shrinkage, <strong>membrane blebbing</strong> (intact), apoptotic bodies</td><td><strong>Intact membrane</strong>, double-membrane autophagic vesicles, LC3 relocalization</td></tr>
                <tr><td><strong>Energy &amp; DNA</strong></td><td>ATP depleted; random DNA smear</td><td><strong>ATP required</strong>; <strong>180 bp DNA ladder</strong> (CAD)</td><td>Lysosomal recycling (autolysosome)</td></tr>
                <tr><td><strong>Reversibility</strong></td><td>Irreversible</td><td>Irreversible</td><td><strong>Reversible</strong> (initially)</td></tr>
                <tr><td><strong>Inflammation</strong></td><td><strong>Yes (causes inflammation)</strong></td><td>No (clean phagocytosis)</td><td>No</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Apoptotic Pathways, Cancer Evasion & Detection",
        html: `
          <ul>
            <li><strong>Intrinsic (Mitochondrial) Pathway:</strong> High ROS &amp; drop in mitochondrial membrane potential ($\\Psi$) $\\rightarrow$ Bcl-2 family balance shifts (anti-apoptotic Bcl-2/Bcl-xL vs. pro-apoptotic Bax/Bak) $\\rightarrow$ <strong>Cytochrome c</strong> release $\\rightarrow$ binds <strong>APAF-1</strong> $\\rightarrow$ activates <strong>Caspase cascade</strong> (amplifies death signal).</li>
            <li><strong>Extrinsic (Death Receptor) Pathway:</strong> Ligands <strong>TRAIL (CD253)</strong>, <strong>Fas (CD95)</strong>, or <strong>TNF-$\\alpha$ (CD120)</strong> bind trimeric receptors $\\rightarrow$ recruit <strong>FADD</strong> $\\rightarrow$ assemble <strong>DISC</strong> $\\rightarrow$ activate initiator Caspase-8.</li>
            <li><strong>How Cancers Evade Apoptosis:</strong> Sarcoma ($\\uparrow$ Mdm2), Melanoma ($\\downarrow$ APAF-1), Colon cancer ($\\downarrow$ Bax), Neuroblastoma ($\\downarrow$ Caspase-8).</li>
            <li><strong>Detection Assays:</strong> <span class="term" data-term="Annexin V-FITC">Annexin V</span> (PS eversion), 180 bp DNA laddering (note: CSF cf-DNA separated via differential centrifugation 1,000–2,000×g then 10,000×g), <span class="term" data-term="TUNEL Assay">TUNEL</span> (TdT adds labeled dUTP to 3'-OH DSB ends), and Cleaved PARP.</li>
          </ul>
        `
      },
      {
        heading: "3. Autophagy Pathway, 4 Assays & Therapeutic Strategy",
        html: `
          <p><strong>Steps:</strong> Phagophore $\\rightarrow$ Elongation &amp; sequestration $\\rightarrow$ Autophagosome $\\rightarrow$ Fusion with lysosome $\\rightarrow$ Autolysosome $\\rightarrow$ Degradation. <strong>DRAM</strong> links p53 to autophagy modulation.</p>
          <ul>
            <li><strong>4 Measurement Methods:</strong> (1) Western blot for <strong>LC3-I → LC3-II</strong> conversion, (2) <strong>GFP-LC3 punctate pattern</strong>, (3) <strong>Acidic Vesicular Organelles (AVO)</strong> via acridine orange, (4) <strong>TEM</strong> for double-membrane autophagosomes.</li>
            <li><strong>Key Therapeutic Rule:</strong> Because autophagy can be either cytoprotective or cytotoxic, optimal therapeutic manipulation is to <strong>inhibit autophagy AFTER autophagosome formation</strong> (blocking lysosomal degradation causes toxic autophagosome accumulation and cell death).</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "Why Physiological Apoptosis Matters (Homeostasis Scale)",
        body: "Apoptosis sculpts embryonic finger webs and regresses the Müllerian duct. Without daily physiological apoptosis, an 80-year-old human would accumulate <strong>2 tons of bone marrow/lymph nodes</strong> and a <strong>16-kilometer-long intestine</strong>."
      },
      {
        title: "Tumor-Specific Apoptosis Evasion Signatures",
        body: "Different cancers break different nodes of the apoptotic cascade: <strong>Sarcoma</strong> upregulates Mdm2 (degrading p53), <strong>Melanoma</strong> silences APAF-1, <strong>Colon cancer</strong> loses pro-apoptotic Bax, and <strong>Neuroblastoma</strong> downregulates Caspase-8."
      }
    ],
    keyTerms: ["Clonogenic Assay", "Necrosis", "Apoptosis (PCD Type I)", "Autophagy (PCD Type II)", "Annexin V-FITC", "TUNEL Assay"],
    quiz: [
      {
        q: "Which combination of features distinguishes apoptosis from necrosis?",
        opts: [
          "ATP depletion, membrane lysis, and tissue inflammation",
          "ATP requirement, intact membrane with blebbing, and 180 bp DNA laddering",
          "Random DNA smear, cellular swelling, and mitochondrial rupture",
          "Occurrence over weeks with LC3-II conversion and reversibility"
        ],
        ans: 1,
        exp: "Apoptosis requires ATP, keeps membranes intact (blebbing), creates 180 bp CAD-mediated DNA ladders, and avoids inflammation."
      },
      {
        q: "According to Lecture 3, how should autophagy be manipulated therapeutically in cancer?",
        opts: [
          "Activate autophagy before irradiation to protect tumor cells",
          "Inhibit autophagy AFTER autophagosome formation",
          "Block Caspase-8 to prevent AVO formation",
          "Induce necrosis instead of apoptosis"
        ],
        ans: 1,
        exp: "Inhibiting autophagy after autophagosome formation (blocking lysosomal fusion/degradation) causes lethal accumulation of autophagosomes."
      }
    ],
    flashcards: [
      { front: "What defines a surviving colony in a Clonogenic Assay?", back: "A cluster of >50 cells arising from a single irradiated cell." },
      { front: "Name the 4 methods used to measure autophagy.", back: "(1) LC3-I/II Western blot, (2) GFP-LC3 punctate pattern, (3) Acidic Vesicular Organelles (AVO) staining, (4) TEM." },
      { front: "Which enzyme generates the 180 bp DNA ladder in apoptosis, and which assay labels 3'-OH DNA breaks?", back: "CAD (Caspase-Activated DNase) generates the 180 bp ladder; TUNEL (using TdT + labeled dUTP) labels free 3'-OH ends." }
    ]
  },

  // =========================================================================
  // PART I - MODULE 4: RADIATION-INDUCED PCD & CARCINOGENESIS RISK
  // =========================================================================
  {
    id: "rad-4",
    part: "rad",
    partLabel: "Part I · Radiation Biology",
    navTitle: "4. Dose/Tumor PCD & ¹³¹I Risk",
    title: "Radiation-Induced PCD: Dose & Tumor-Type Dependence",
    subtitle: "Hematopoietic vs. solid tumor radiation responses, 5 Gy vs. 20 Gy kinetics, post-mitotic catastrophe, glioma autophagy (ATG5/PTEN/mTOR), ¹³¹I therapy, and A-bomb cancer risk.",
    source: "Radiation4.pdf (54 slides) · Summary pp. 7–8",
    takeHome: [
      "<strong>Apoptosis:</strong> Predominates in <strong>hematopoietic cancer cells</strong>, occurs <strong>early (hours to day)</strong>, with <strong>G1 arrest</strong> followed by a <strong>sub-G1 fraction</strong> on cell-cycle analysis.",
      "<strong>Autophagy:</strong> Predominates in <strong>solid tumors</strong>, occurs <strong>late (days to week)</strong>, with <strong>G2/M arrest</strong> on cell-cycle analysis (<strong>post-mitotic catastrophe, multi-nucleated cells</strong>).",
      "<strong>Radiation Dose-Dependence:</strong> Preferentially <strong>high dose (e.g., 20 Gy) induces early apoptosis (4–6 h)</strong> vs. <strong>low dose (e.g., 5 Gy) results in delayed death / autophagy</strong>.",
      "<strong>Tumor-Specific Machinery:</strong> Apoptotic machinery is expressed differently according to the primary cancer type."
    ],
    mindmap: {
      label: "Radiation 4: Dose & Tumor PCD",
      children: [
        {
          label: "Hematopoietic vs. Solid Tumors",
          children: [
            { label: "Hematopoietic (U937): Early Apoptosis (hrs–day), G1 → sub-G1" },
            { label: "Solid (Glioma, MCF-7): Late Autophagy (days–wk), G2/M arrest" },
            { label: "Post-Mitotic Catastrophe: multi-nucleated cells" }
          ]
        },
        {
          label: "Dose Dependence",
          children: [
            { label: "High dose (20 Gy) → Early apoptosis (4–6 h)" },
            { label: "Low dose (5 Gy) → Delayed apoptosis / Autophagy" }
          ]
        },
        {
          label: "Glioma Autophagy Evidence",
          children: [
            { label: "U87 (p53wt/PTENmt), U373 (mt/mt), LN229 (mt/wt)" },
            { label: "Caspase-independent; ATG5 KD → Radioresistance!" },
            { label: "PI3K/Akt/mTOR: Rapamycin, LY294002, wt-PTEN" }
          ]
        },
        {
          label: "¹³¹I & Carcinogenesis Risk",
          children: [
            { label: "¹³¹I: β-emitter, t½ = 8.02 d; >30 mCi → 2–3 d isolation" },
            { label: "Lifetime Fatal Cancer Risk = Dose (rad) × 0.0008" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Hematopoietic vs. Solid Tumor Radiation Death & Dose Kinetics",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Dimension</th><th>Hematopoietic Cancers (e.g., U937)</th><th>Solid Tumors (e.g., Glioma, MCF-7)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Dominant PCD</strong></td><td><strong>Apoptosis</strong></td><td><strong>Autophagy</strong> &amp; <span class="term" data-term="Post-Mitotic Catastrophe">Post-Mitotic Catastrophe</span></td></tr>
                <tr><td><strong>Kinetics</strong></td><td><strong>Early</strong> (hours to day; 4–6 h at 20 Gy, delayed at 5 Gy)</td><td><strong>Late</strong> (days to week)</td></tr>
                <tr><td><strong>Cell-Cycle Signature</strong></td><td><strong>G1 arrest</strong> $\\rightarrow$ rapid <strong>sub-G1</strong> peak</td><td><strong>G2/M arrest</strong> $\\rightarrow$ multi-nucleated giant cells</td></tr>
                <tr><td><strong>Radiosensitivity</strong></td><td>High (low $ED_{50}$)</td><td>Lower (higher $ED_{50}$; often apoptosis-defective)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Key Concept:</strong> <em>"Autophagy is induced as an alternative form of cell death in irradiated cells that are unable to undergo apoptosis."</em> In irradiated MCF-7 (10 Gy) and glioma (30 Gy), AVO/autophagy is strongly positive with <strong>no TUNEL-positive apoptotic cells</strong>, and pan-caspase inhibitors do not block AVO formation.</p>
        `
      },
      {
        heading: "2. Glioma Autophagy Research & ¹³¹I / Carcinogenesis Risk",
        html: `
          <ul>
            <li><strong>Glioma Cell Lines (U87, U373, LN229):</strong> Irradiation triggers dose- and time-dependent LC3-II upregulation (2–20 Gy, 3–5 days) and caspase-independent death. Crucially, <strong>ATG5 knockdown</strong> (blocking autophagy) <strong>reduces apoptosis and causes radioresistance</strong>, proving autophagy is a pathway to cell death after irradiation. Restoring wild-type <strong>PTEN</strong> or adding <strong>Rapamycin</strong> (mTOR inhibitor) / <strong>LY294002</strong> (PI3K/Akt inhibitor) modulates radiation-induced autophagy.</li>
            <li><strong>Radioactive Iodine ($^{131}\\text{I}$):</strong> Oral $\\beta$-emitter selectively concentrated by thyroid follicular cells ($t_{1/2} = 8.02\\text{ days}$). Doses <strong>$&gt;30\\text{ mCi}$</strong> require <strong>2–3 days inpatient isolation</strong> ($1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$).</li>
          </ul>
          <div class="formula-box">
            $$\\text{Excess Lifetime Fatal Cancer Risk} = \\text{Dose (rad)} \\times 0.0008$$
            <span class="formula-caption">Derived from Hiroshima/Nagasaki A-bomb survivor cohort (linear no-threshold stochastic model).</span>
          </div>
        `
      }
    ],
    examples: [
      {
        title: "Hiroshima/Nagasaki Risk Calculation (Exam Favorite)",
        body: "If a person receives <strong>25 rad</strong> of ionizing radiation, their excess lifetime risk of fatal cancer is $25 \\times 0.0008 = 0.02$ (<strong>2% excess risk</strong> on top of the ~25% baseline fatal cancer rate)."
      },
      {
        title: "ATG5 Knockdown Paradox in Glioma",
        body: "Students often assume blocking autophagy sensitizes all tumors. In Prof. Gwak's glioma experiments (U87/U373/LN229), silencing <strong>ATG5</strong> actually <strong>conferred radioresistance</strong> and decreased cell death—demonstrating that in apoptosis-defective solid tumors, radiation relies on autophagy to kill cells."
      }
    ],
    keyTerms: ["Post-Mitotic Catastrophe", "Apoptosis (PCD Type I)", "Autophagy (PCD Type II)", "Stochastic vs. Deterministic"],
    quiz: [
      {
        q: "How do solid tumors (e.g., glioma) typically respond to irradiation compared to hematopoietic cancers (e.g., U937)?",
        opts: [
          "Early apoptosis (4–6 h) with G1 arrest and rapid sub-G1 accumulation",
          "Delayed death (days–weeks) via G2/M arrest, post-mitotic catastrophe (multi-nucleated cells), and autophagy",
          "Immediate necrotic lysis within 30 minutes",
          "Pure caspase-8-dependent extrinsic apoptosis"
        ],
        ans: 1,
        exp: "Solid tumors show late death (days–week) with G2/M arrest, multi-nucleated cells (post-mitotic catastrophe), and autophagy."
      },
      {
        q: "According to Hiroshima/Nagasaki data, what is the excess lifetime fatal cancer risk from a 25 rad radiation exposure?",
        opts: ["0.2%", "2%", "5%", "20%"],
        ans: 1,
        exp: "Risk = 25 rad × 0.0008 = 0.02 = 2%."
      },
      {
        q: "In Prof. Gwak's glioma irradiation experiments, what was the effect of knocking down ATG5?",
        opts: [
          "Massive increase in TUNEL-positive apoptosis",
          "Reduced apoptosis and increased radioresistance",
          "Immediate G1 arrest at 4 hours",
          "Complete radiosensitization via caspase-8"
        ],
        ans: 1,
        exp: "ATG5 knockdown inhibited autophagy, reduced apoptosis, and caused radioresistance—proving autophagy is a route to radiation cell death in glioma."
      }
    ],
    flashcards: [
      { front: "5 Gy vs. 20 Gy radiation-induced apoptosis kinetics in hematopoietic cells?", back: "High dose (20 Gy) induces early apoptosis (4–6 h); low dose (5 Gy) causes delayed apoptosis (> days) or autophagy." },
      { front: "When does ¹³¹I thyroid therapy require inpatient isolation, and what is its half-life?", back: "t½ = 8.02 days (β-emitter); doses >30 mCi require 2–3 days of hospital isolation." },
      { front: "Formula for excess lifetime fatal cancer risk from Hiroshima/Nagasaki data?", back: "Excess Lifetime Fatal Cancer Risk = Dose (rad) × 0.0008 (e.g., 25 rad → 2%)." }
    ]
  },

  // =========================================================================
  // PART I - MODULE 5: CLINICAL RADIOBIOLOGY (LQ, BED, 4 R's, OER, CCRT)
  // =========================================================================
  {
    id: "rad-5",
    part: "rad",
    partLabel: "Part I · Radiation Biology",
    navTitle: "5. LQ Model, BED, 4 R's & CCRT",
    title: "Cellular Radiobiology to Clinical Radiation Oncology",
    subtitle: "Linear-Quadratic (LQ) model, α/β ratio, early vs. late responding tissues, BED, 4 R's of radiobiology, OER, SRS vs. WBRT, Glioma RT (Stupp protocol), and Therapeutic Ratio.",
    source: "Radiation5.pdf (52 slides) · Summary pp. 9–11",
    takeHome: [
      "<strong>Radiosensitivity:</strong> Determined by tissue characteristics — <strong>turnover rate</strong> and <strong>α/β ratio</strong>.",
      "<strong>BED (Biological Equivalent Dose):</strong> Depends on the tissue's <strong>α/β ratio</strong> and <strong>single vs. multiple fractionation</strong>.",
      "<strong>4 R's of Radiobiology:</strong> <strong>Repair</strong> / <strong>Redistribution</strong> / <strong>Re-oxygenation</strong> / <strong>Repopulation</strong>.",
      "<strong>Fractionation:</strong> Exploits the difference between <strong>early-responding</strong> (high α/β) and <strong>late-responding</strong> (low α/β) tissues.",
      "<strong>Therapeutic Ratio (TR):</strong> Widened by (1) <strong>Hyperfractionation</strong>, (2) <strong>Radiosensitizers</strong>, and (3) <strong>Concurrent chemoradiation (CCRT)</strong>."
    ],
    mindmap: {
      label: "Radiation 5: Clinical Radiobiology",
      children: [
        {
          label: "LQ Model & α/β Ratio",
          children: [
            { label: "SF = exp(−[αD + βD²]); D = α/β when αD = βD²" },
            { label: "1 Gy → >100 base, ~1,000 SSB, ~40 DSB" },
            { label: "High α/β (~10 Gy): Early tissue & tumors" },
            { label: "Low α/β (~2–3 Gy): Late tissue (cord, kidney, lung)" }
          ]
        },
        {
          label: "BED & Fractionation",
          children: [
            { label: "BED = n·d·(1 + d/[α/β])" },
            { label: "Single 20 Gy BED >> 30 Gy / 10 fx BED" },
            { label: "Standard: 2 Gy/fx, 5 fx/wk (66–70 Gy gross)" }
          ]
        },
        {
          label: "4 R's & Oxygen Effect",
          children: [
            { label: "Repair (normal tissue between fractions)" },
            { label: "Redistribution (Late S → G2/M after >6 h)" },
            { label: "Reoxygenation (Photon OER = 2.5–3.0; S > G1 > G2)" },
            { label: "Repopulation (overcome by CCRT!)" }
          ]
        },
        {
          label: "Clinical RT & Therapeutic Ratio",
          children: [
            { label: "WBRT (6 mo control, atrophy) vs. SRS (18 mo)" },
            { label: "Glioma: 78% recur ≤2 cm; Stupp TMZ CCRT" },
            { label: "↑ TR: Hyperfractionation, Radiosensitizer, CCRT" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Tissue Radiosensitivity, LQ Model & α/β Ratio",
        html: `
          <p><strong>DNA Damage Yield per 1 Gy:</strong> 1 Gy produces <strong>&gt;100 base damages, ~1,000 SSBs, and ~40 DSBs</strong>. Tissues with shorter turnover times are most radiosensitive: <strong>High</strong> (lymphoid, bone marrow, GI epithelium, gonads, embryo) &gt; <strong>Moderate</strong> (skin, endothelium, lung, kidney, liver, lens) &gt; <strong>Least</strong> (CNS, muscle, bone/cartilage, connective tissue).</p>
          <div class="formula-box">
            <div class="formula-row">
              <span>$$SF = e^{-(\\alpha D + \\beta D^2)}$$</span>
              <span>$$\\alpha D = \\beta D^2 \\implies D = \\frac{\\alpha}{\\beta}$$</span>
              <span>$$\\text{BED} = n d \\left(1 + \\frac{d}{\\alpha/\\beta}\\right)$$</span>
            </div>
            <span class="formula-caption"><span class="term" data-term="Linear-Quadratic (LQ) Model">LQ Model</span> ($\\alpha$ = single-hit lethal; $\\beta$ = double-hit sublethal) &amp; <span class="term" data-term="BED (Biological Equivalent Dose)">BED Formula</span> ($n$ = fractions, $d$ = dose/fraction).</span>
          </div>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Feature</th><th>Early-Responding Tissues &amp; Most Tumors</th><th>Late-Responding Normal Tissues</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><span class="term" data-term="α/β Ratio">α/β Ratio</span></strong></td><td><strong>High (~8–14 Gy, typically ~10 Gy)</strong></td><td><strong>Low (~1–5 Gy, typically ~2–3 Gy)</strong></td></tr>
                <tr><td><strong>Examples</strong></td><td>Skin desquamation, jejunum/colon, testis, most tumors</td><td>Spinal cord (1–4.9), kidney (1–3.5), lung (2–6.3), bladder (3.5–7)</td></tr>
                <tr><td><strong>Survival Curve</strong></td><td>More linear; less sublethal repair</td><td>Broader shoulder (curvier); high repair capacity</td></tr>
                <tr><td><strong>Effect of Fractionation</strong></td><td>Less sensitive to fraction size</td><td><strong>Strongly spared by small fractions</strong> (SF late $\\gg$ SF early at low $d$)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. The 4 R's of Radiobiology & Oxygen Enhancement Ratio (OER)",
        html: `
          <p>Conventional fractionation (<strong>2 Gy/fx, 1 fx/day, 5 fx/week</strong>; 66–70 Gy gross tumor, 50–60 Gy microscopic) is governed by the <span class="term" data-term="4 R's of Radiobiology">4 R's of Radiobiology</span>:</p>
          <ol>
            <li><strong>Repair:</strong> Normal tissues (especially late-responding) repair sublethal damage between fractions, preserving <span class="term" data-term="Tissue Rescue Unit (TRU)">Tissue Rescue Units (TRUs)</span>.</li>
            <li><strong>Redistribution (Reassortment):</strong> Surviving cells right after RT sit in radioresistant <strong>late S phase</strong>; after <strong>&gt;6 hours</strong> they progress into sensitive <strong>G2/M phase</strong>. Exact sensitivity order: <strong>G2/M &gt; Late G1 &gt; Early G1 &gt; Early S &gt; Late S</strong>. (Synchronizers: CDK4/6i → G1; vincristine → M; hydroxyurea/MTX → kill S &amp; block late G1.)</li>
            <li><strong>Reoxygenation:</strong> Dying aerobic outer tumor cells shrink the tumor and re-oxygenate hypoxic cores. Photon <span class="term" data-term="OER (Oxygen Enhancement Ratio)">OER</span> $= \\text{Dose}_{\\text{hypoxic}} / \\text{Dose}_{\\text{aerated}} = \\mathbf{2.5\\text{–}3.0}$ (highest in <strong>S phase [2.8–2.9] &gt; G1 &gt; G2 [2.3–2.4]</strong>).</li>
            <li><strong>Repopulation:</strong> Surviving clonogens accelerate proliferation during prolonged RT—the primary rationale for adding <strong>Concurrent Chemoradiotherapy (CCRT)</strong>!</li>
          </ol>
        `
      },
      {
        heading: "3. Delivery Modalities, Clinical Roles & Therapeutic Ratio",
        html: `
          <ul>
            <li><strong>Teletherapy (EBRT) vs. Brachytherapy:</strong> EBRT (LINAC/cyclotron) is non-invasive and wide-area; Brachytherapy places $\\gamma$-emitting isotopes intracavitarily (cervix) or interstitially (prostate).</li>
            <li><strong>4 Clinical RT Purposes:</strong> <strong>Definitive</strong> (curative/organ preservation: NPC, HPV+ oropharynx, lip/larynx), <strong>Adjuvant</strong> (post-op microscopic residual: T3/T4, +margin, ENE, PNI), <strong>Neoadjuvant</strong> (pre-op downstaging: rectal, esophageal, lung), <strong>Palliative</strong> (symptoms).</li>
            <li><strong><span class="term" data-term="Therapeutic Ratio (TR)">Therapeutic Ratio</span> ($TR = TD_{50}/ED_{50}$):</strong> Widened by (1) <strong>Hyperfractionation</strong>, (2) <strong>Radiosensitizers</strong>, and (3) <strong>CCRT</strong> (spatial cooperation, toxicity independence, preventing radioresistant clones, eradicating micrometastases).</li>
            <li><strong>Apoptosis–Autophagy Switch:</strong> Ceramide + $p21^{-/-}$ $\\rightarrow$ autophagy; Ceramide + $p21^{+/+}$ $\\rightarrow$ apoptosis (silencing Beclin-1/ATG5 favors apoptosis).</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "WBRT vs. SRS in Brain Metastases (BED in Action)",
        body: "<strong>WBRT</strong> (30 Gy / 10 fx) covers microscopic disease easily, but its lower biological dose gives only <strong>~6 months</strong> control (>70% CNS death) and causes <strong>brain atrophy &amp; cognitive decline (MMSE ≤26)</strong> after 1 year. <strong>SRS</strong> (single 20 Gy) delivers a far higher BED (Single 20 Gy ≫ 30 Gy / 10 fx), achieving <strong>~18 months</strong> control and <50% CNS death."
      },
      {
        title: "Glioblastoma (GBM) & The Stupp Protocol (TMZ CCRT)",
        body: "GBM median OS: Untreated <strong>4 mo</strong> → Surgery alone <strong>6 mo</strong> → Surgery + RT <strong>10 mo</strong>. Because <strong>78% of recurrences</strong> happen within 2 cm of the primary tumor (Wallner, 1987) and normal brain dose limits prevent re-irradiation (risk of radiation necrosis), the landmark <strong>Stupp Trial (573 pts)</strong> added <strong>daily concurrent Temozolomide (CCRT) + 6 cycles adjuvant TMZ</strong>, significantly prolonging OS."
      },
      {
        title: "Organ Preservation — Lower Lip SCC",
        body: "A 70-year-old female with lower lip squamous cell carcinoma received progressive definitive RT (18.0 → 30.6 → 70.2 Gy), achieving complete tumor eradication while preserving oral function and cosmesis."
      }
    ],
    keyTerms: ["Linear-Quadratic (LQ) Model", "α/β Ratio", "BED (Biological Equivalent Dose)", "4 R's of Radiobiology", "OER (Oxygen Enhancement Ratio)", "Tissue Rescue Unit (TRU)", "Therapeutic Ratio (TR)"],
    quiz: [
      {
        q: "Approximately how many DNA lesions are generated per 1 Gy of absorbed ionizing radiation?",
        opts: [
          ">10 base damages, 100 SSBs, 4 DSBs",
          ">100 base damages, ~1,000 SSBs, ~40 DSBs",
          ">1,000 base damages, 100 SSBs, 400 DSBs",
          "40 base damages, 40 SSBs, 1,000 DSBs"
        ],
        ans: 1,
        exp: "1 Gy produces >100 base damages, ~1,000 SSBs, and ~40 DSBs."
      },
      {
        q: "Which tissue has a LOW α/β ratio (late-responding) and is therefore best spared by fractionated radiotherapy?",
        opts: ["Jejunal epithelium", "Skin (desquamation)", "Spinal cord", "Testicular germ cells"],
        ans: 2,
        exp: "Spinal cord (α/β = 1–4.9 Gy), kidney, lung, and bladder are late-responding tissues with low α/β ratios."
      },
      {
        q: "Which of the 4 R's of radiobiology is the primary theoretical rationale for adding Concurrent Chemoradiotherapy (CCRT)?",
        opts: ["Repair", "Redistribution", "Reoxygenation", "Repopulation"],
        ans: 3,
        exp: "Lecture 5 explicitly states: CCRT's theoretical rationale is to overcome accelerated tumor repopulation."
      },
      {
        q: "What is the typical photon Oxygen Enhancement Ratio (OER), and in which cell-cycle phase is OER greatest?",
        opts: [
          "OER = 1.0–1.5; greatest in M phase",
          "OER = 2.5–3.0; greatest in S phase",
          "OER = 5.0–6.0; greatest in G2 phase",
          "OER = 2.5–3.0; greatest in G2 phase"
        ],
        ans: 1,
        exp: "Photon OER is 2.5–3.0 (aerated RT is 2.5–3× more effective) and is highest in S phase (2.8–2.9) > G1 > G2 (2.3–2.4)."
      }
    ],
    flashcards: [
      { front: "What does α/β represent in the Linear-Quadratic model?", back: "The radiation dose D where single-hit lethal killing (αD) equals double-hit sublethal killing (βD²)." },
      { front: "Write the BED formula and compare Single 20 Gy vs. 30 Gy / 10 fractions.", back: "BED = n·d·(1 + d/[α/β]). Single 20 Gy delivers a much higher BED (greater lethal effect) than 30 Gy in 10 fractions." },
      { front: "What are the 3 factors that increase the Therapeutic Ratio (TR = TD50/ED50)?", back: "(1) Hyperfractionation, (2) Use of radiosensitizers, (3) Concurrent chemoradiation (CCRT)." },
      { front: "Exact cell-cycle radiosensitivity order from Lecture 5?", back: "G2/M > Late G1 > Early G1 > Early S > Late S." }
    ]
  }
);
