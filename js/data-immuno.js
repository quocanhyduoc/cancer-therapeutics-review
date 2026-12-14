window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  // =========================================================================
  // PART III - MODULE 10: CANCER IMMUNOLOGY, CHECKPOINTS & CAR-T
  // =========================================================================
  {
    id: "immuno-1",
    part: "immuno",
    partLabel: "Part III · Immunotherapy",
    navTitle: "10. Immunology, ICIs & CAR-T",
    title: "Cancer Immunology, Checkpoint Inhibitors & CAR-T Cell Therapy",
    subtitle: "Innate vs. adaptive & humoral vs. cellular immunity, TAA vs. TSA, MHC/TCR & co-stimulation, Cancer-Immunity Cycle, PD-L1 paradox & exosomal PD-L1, DC vaccines, and CAR-T in Malignant Glioma.",
    source: "Chemo5.pdf (Immunotherapy I/II, 68 slides) · Summary pp. 21–24",
    takeHome: [
      "<strong>1. Immunology in Cancer Patients:</strong> <strong>MHC Class I &amp; II vs. TCR</strong>; <strong>Co-stimulation vs. Co-inhibition</strong>; <strong>Central &amp; Peripheral Immune Tolerance</strong>; <strong>Cancer-Immunity Cycle vs. Immune Escape</strong>.",
      "<strong>2. Immunotherapy for Cancer:</strong> <strong>Checkpoint inhibitors</strong> have fairly good response rates, <em>but no strict correlation between PD-1/PD-L1 expression and response rate</em>; <strong>DC vaccination</strong> has doubtful overall effect; <strong>Adoptive cell therapy</strong> succeeds in hematopoietic cancers but has <em>limited response in solid tumors</em>.",
      "<strong>3. CAR-T Cell Therapy for Malignant Glioma (MG):</strong> Relatively small tumor burden $\\rightarrow$ <strong>low risk for CRS</strong>; <strong>ICANS</strong> is transient (requires neuro-oncology expertise); relapse driven by <strong>Antigen (Ag) depletion</strong>.",
      "<strong>4. CAR Design Advantage:</strong> Chimeric receptor (<strong>Antigen recognition domain + Signaling domain</strong>, lenti-/retrovirally transduced) <strong>obviates the need for MHC presentation</strong>, directly overcoming MHC downregulation."
    ],
    mindmap: {
      label: "Immuno 1: Immunology & CAR-T",
      children: [
        {
          label: "Core Immunology Glossary",
          children: [
            { label: "Innate (immediate, Ag-indep: NK, MØ, PMN) vs. Adaptive (>96h, T/B)" },
            { label: "Humoral (B-cell Abs) vs. Cellular (CD4+ Th, CD8+ CTL, MØ)" },
            { label: "TAA (Differentiation, CT Ag) vs. TSA (Neoantigen, EGFRvIII)" },
            { label: "Signal 1 (TCR–MHC I/II) + Signal 2 (CD28–B7) vs. Anergy" },
            { label: "Tolerance: Central (thymus) & Peripheral (Tregs, checkpoints)" }
          ]
        },
        {
          label: "Cancer-Immunity Cycle (Mellman 2013)",
          children: [
            { label: "1. Ag release → 2. DC presentation → 3. T priming" },
            { label: "4. Trafficking → 5. Infiltration → 6. Recognition → 7. Killing" },
            { label: "Killing releases more TAAs → Slow but complete response" }
          ]
        },
        {
          label: "ICIs, Vaccines & ACT",
          children: [
            { label: "PD-1/PD-L1: predictive in only 28.9% FDA approvals; ↑TMB helps" },
            { label: "Exosomal PD-L1: suppresses LN T cells, resists anti-PD-L1 mAb" },
            { label: "Vaccines: Rindopepimut (EGFRvIII), DCVax (doubtful monotherapy)" },
            { label: "ACT: Lymphodepletion (Cy/Flu) removes cytokine sinks & Tregs" }
          ]
        },
        {
          label: "CAR-T in Malignant Glioma",
          children: [
            { label: "scFv + Signaling (CD3ζ ± CD28/4-1BB) → MHC-independent!" },
            { label: "Small tumor burden → Low CRS risk; Transient ICANS" },
            { label: "YYB-103 (IL13Rα2) Ph I: safe, low CSF copies, SD best" },
            { label: "Relapse: Ag depletion → Multi-Ag & CARv3-TEAM-E (BiTE)" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Core Immunology Glossary & T-Cell Activation",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Axis</th><th>Arm A</th><th>Arm B</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><span class="term" data-term="Innate vs. Adaptive Immunity">Innate vs. Adaptive</span></strong></td><td>Immediate (0–96 h), antigen-independent: <strong>NK cells, MØ, PMN, mast cells, eosinophils</strong></td><td>Late (<strong>&gt;96 h</strong>), long-term memory, antigen-dependent: <strong>T &amp; B cells</strong></td></tr>
                <tr><td><strong><span class="term" data-term="Humoral vs. Cellular Immunity">Humoral vs. Cellular</span></strong></td><td>B-cell driven antigen-specific <strong>antibodies</strong></td><td><strong>CD4+ T helper</strong> (cytokines activating MØ/B/CTLs), <strong>CD8+ CTLs</strong> (direct killing), &amp; MØ</td></tr>
                <tr><td><strong><span class="term" data-term="MHC Class I vs. Class II">MHC I vs. MHC II</span></strong></td><td><strong>MHC Class I</strong> (all nucleated cells) $\\rightarrow$ endogenous peptides to <strong>CD8+ CTLs</strong></td><td><strong>MHC Class II</strong> (APCs: DCs, MØ, B cells) $\\rightarrow$ exogenous peptides to <strong>CD4+ Th cells</strong></td></tr>
                <tr><td><strong><span class="term" data-term="TAA vs. TSA">TAA vs. TSA</span></strong></td><td><strong>TAA</strong> (shared with normal tissue: Differentiation Ag, Cancer-Testis Ag; risk of on-target/off-tumor toxicity)</td><td><strong>TSA</strong> (tumor-exclusive: <strong>Neoantigens</strong> from somatic mutations, EGFRvIII, viral Ag)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Activation vs. Tolerance:</strong> Full activation needs <strong>Signal 1 (TCR–pMHC)</strong> + <strong>Signal 2 (<span class="term" data-term="Co-stimulation & Anergy">Co-stimulation</span>: CD28–CD80/86)</strong>. Signal 1 alone causes <strong>Anergy</strong>. <span class="term" data-term="Central vs. Peripheral Tolerance">Central tolerance</span> (thymic negative selection) and <strong>peripheral tolerance</strong> (anergy, Tregs, checkpoints) prevent autoimmunity—but tumors hijack them.</p>
        `
      },
      {
        heading: "2. Cancer-Immunity Cycle, Checkpoints & Exosomal PD-L1",
        html: `
          <p>The 7-step <span class="term" data-term="Cancer-Immunity Cycle">Cancer-Immunity Cycle (Chen &amp; Mellman, 2013)</span>—(1) Antigen release → (2) DC presentation → (3) T-cell priming → (4) Trafficking → (5) Infiltration → (6) Recognition → (7) Killing—is self-amplifying because <strong>killing cancer cells releases additional tumor antigens</strong>, explaining immunotherapy's <strong>slow but complete/durable response</strong>.</p>
          <ul>
            <li><strong>PD-L1 Biomarker Paradox:</strong> Across FDA approvals, PD-L1 was predictive in only <strong>28.9%</strong> (not predictive in 53.3%) due to dynamic IFN-$\\gamma$/TNF-$\\alpha$/IL-6 induction, assay cutoffs, and spatial/temporal heterogeneity. High <strong>Tumor Mutational Burden (TMB)</strong> / MSI-H predicts strong ICI response.</li>
            <li><strong><span class="term" data-term="Exosomal PD-L1">Exosomal PD-L1</span>:</strong> Tumor EVs carry PD-L1 to draining lymph nodes, suppressing T cells and <strong>resisting anti-PD-L1 antibody blockade</strong>.</li>
            <li><strong>Vaccines &amp; ACT:</strong> GBM vaccines (<strong>Rindopepimut</strong> targeting EGFRvIII; <strong>DCVax</strong> autologous lysate-pulsed DCs) have doubtful standalone efficacy. Adoptive cell therapy uses <strong>lymphodepletion</strong> (Cyclophosphamide + Fludarabine) to remove <strong>"cytokine sinks"</strong> and Tregs.</li>
          </ul>
        `
      },
      {
        heading: "3. CAR-T Cell Design & Application to Malignant Glioma (MG)",
        html: `
          <p>A <span class="term" data-term="CAR-T Cell">CAR-T cell</span> fuses an extracellular <strong>Antigen recognition domain (scFv)</strong> to an intracellular <strong>Signaling/activation domain (CD3$\\zeta$ + CD28/4-1BB)</strong> via lenti-/retroviral transduction. Crucially, this <strong>obviates MHC presentation</strong>, bypassing MHC-I downregulation.</p>
          <ul>
            <li><strong>MG Clinical Profile:</strong> (1) Small tumor burden $\\rightarrow$ <strong>low risk of <span class="term" data-term="CRS (Cytokine Release Syndrome)">CRS</span></strong>; (2) <strong><span class="term" data-term="ICANS">ICANS</span></strong> is transient but requires neuro-oncology management; (3) Relapse occurs via <strong><span class="term" data-term="Antigen Depletion">Antigen depletion</span></strong> + influx of Tregs/PD-L1/IDO1/IL-10.</li>
            <li><strong>Delivery Routes:</strong> IV (limited CNS conc.) vs. Intracavitary (high local conc., distant relapse risk) vs. Intraventricular (multifocal access, hydrocephalus risk).</li>
            <li><strong>Next-Gen Solutions:</strong> Multi-antigen CARs (OR/AND logic) and armored <strong>CARv3-TEAM-E</strong> (anti-EGFRvIII CAR-T secreting anti-EGFR BiTE/TEAM).</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "Prof. Gwak's Phase I Trial: YYB-103 (IL13Rα2 CAR-T) in Recurrent MG",
        body: "3+3 IV dose escalation ($1\\times 10^7 \\rightarrow 1\\times 10^8$ cells/kg, no lymphodepletion; 10 treated, 55% IL13Rα2 IHC+). <strong>Safety:</strong> Zero DLT, zero on-target/off-tumor toxicity, <strong>zero ICANS</strong>, Grade 3 CRS pyrexia at top dose. <strong>Outcome:</strong> Best response SD, mPFS 2.63 mo, mOS 10.8 mo; high serum vs. <strong>low CSF copies</strong> showed CNS trafficking/PD limitations."
      },
      {
        title: "WT1-iNT Adoptive T-Cell Therapy & Pseudoprogression",
        body: "Following Cy/Flu lymphodepletion, an anaplastic oligodendroglioma patient (IDH1+, 1p/19q co-deleted) experienced transient <strong>pseudoprogression at Day 28</strong> (immune infiltration) before achieving a durable <strong>Complete Response (CR) at Day 420</strong>."
      }
    ],
    keyTerms: ["Innate vs. Adaptive Immunity", "Humoral vs. Cellular Immunity", "TAA vs. TSA", "MHC Class I vs. Class II", "Co-stimulation & Anergy", "Central vs. Peripheral Tolerance", "Cancer-Immunity Cycle", "Exosomal PD-L1", "CAR-T Cell", "CRS (Cytokine Release Syndrome)", "ICANS", "Antigen Depletion"],
    quiz: [
      {
        q: "What is the primary mechanistic advantage of a CAR-T cell's chimeric receptor over an endogenous TCR?",
        opts: [
          "It requires both MHC Class I and MHC Class II simultaneously",
          "It obviates the need for MHC presentation, overcoming tumor immune escape via MHC downregulation",
          "It only targets intracellular nuclear proteins",
          "It eliminates the risk of antigen depletion"
        ],
        ans: 1,
        exp: "Summary p. 24: Chimeric design (scFv + activation domain) obviates MHC presentation, bypassing MHC-I downregulation."
      },
      {
        q: "Which combination accurately characterizes CAR-T cell therapy for Malignant Glioma (MG)?",
        opts: [
          "High fatal CRS risk, permanent ICANS, and zero antigen escape",
          "Low CRS risk (small tumor burden), transient ICANS needing neurological expertise, and relapse via antigen depletion",
          "Higher cure rate than CD19+ leukemia due to uniform antigen expression",
          "No need for viral vector transduction"
        ],
        ans: 1,
        exp: "Directly from Summary p. 21: small tumor burden → low CRS risk; transient ICANS; relapse via Ag depletion."
      },
      {
        q: "Why does immunotherapy often show a 'slow but complete response' in the Cancer-Immunity Cycle?",
        opts: [
          "Antibodies directly digest DNA in 10 minutes",
          "Killing of cancer cells releases additional tumor antigens, feeding back to amplify subsequent cycles of T-cell priming and killing",
          "Tregs immediately convert into B cells",
          "Exosomal PD-L1 accelerates T-cell division"
        ],
        ans: 1,
        exp: "Step 7 (killing) releases additional TAAs/neoantigens back into Step 1 (epitope spreading), driving a progressive self-amplifying eradication."
      },
      {
        q: "Why is lymphodepletion (Cyclophosphamide + Fludarabine) administered before adoptive T-cell transfer?",
        opts: [
          "To upregulate PD-L1 on tumor cells",
          "To eliminate competing 'cytokine sinks' and immunosuppressive Tregs",
          "To prevent CAR-T cells from crossing the BBB",
          "To induce anergy in infused T cells"
        ],
        ans: 1,
        exp: "Lymphodepletion clears endogenous lymphocytes acting as cytokine sinks and depletes Tregs, creating space and homeostatic cytokines for transferred T cells."
      }
    ],
    flashcards: [
      { front: "Innate vs. Adaptive immunity (timing, antigen dependence, key cells)?", back: "Innate: immediate (0–96 h), Ag-independent (NK, MØ, PMN, mast, eosinophils). Adaptive: late (>96 h), memory, Ag-dependent (T & B cells)." },
      { front: "Why is PD-L1 expression predictive in only ~28.9% of FDA ICI approvals?", back: "Dynamic induction (IFN-γ/hypoxia), spatial/temporal tumor heterogeneity, assay/cutoff variability, and other checkpoints (TIM-3, LAG-3, IDO1) + exosomal PD-L1." },
      { front: "What are the 3 key clinical takeaways for CAR-T therapy in Malignant Glioma?", back: "(1) Small tumor burden → low CRS risk; (2) Transient ICANS needing neuro-oncology expertise; (3) Relapse via antigen depletion." },
      { front: "What happens when a T cell receives Signal 1 (TCR–MHC) without Signal 2 (co-stimulation)?", back: "Anergy (prolonged state of functional unresponsiveness)." }
    ]
  },

  // =========================================================================
  // PART III - MODULE 11: TUMOR MICROENVIRONMENT (TME) & BRAIN METASTASIS
  // =========================================================================
  {
    id: "immuno-2",
    part: "immuno",
    partLabel: "Part III · TME & Metastasis",
    navTitle: "11. TME, Brain Met & Hypoxia",
    title: "Tumor Microenvironment (TME), Brain Metastasis Organotropism & Hypoxia",
    subtitle: "3 TME components, 'Seed and Soil' pre-metastatic niche, exosomal integrins & miR-105/ZO-1, dormancy (SOX2/SOX9), astrocyte PTEN loss, brain immune landscape, Warburg/HIF-1/MSI-H, MB-MAFs, glioma NLGN3, and RT–TME DAMPs.",
    source: "Immuno1-2.pdf (Immunotherapy II/II, 64 slides) · Summary p. 64",
    takeHome: [
      "<strong>TME Major Components:</strong> <strong>Cancer cells</strong>, <strong>stromal cells</strong> (vessels, immune cells, fibroblasts), and <strong>ECM</strong>; drives organotropism of metastasis (<strong>'Seed and Soil'</strong>).",
      "<strong>3 Steps to Establish Metastasis:</strong> <strong>Pre-conditioning ⇒ Pre-metastatic niche ⇒ Tumor formation</strong>.",
      "<strong>Hypoxia in Solid Tumors:</strong> Drives the <strong>Warburg effect</strong> (2 ATP vs. 36 ATP, acidification), <strong>genomic instability</strong> (downregulates DNA repair), VEGF angiogenesis, and PD-L1 upregulation.",
      "<strong>TIL Heterogeneity:</strong> Tumor-infiltrating lymphocytes (TILs) are composed of <strong>both cytotoxic</strong> (CD8+ CTL) and <strong>immunosuppressive</strong> (Treg) cells."
    ],
    mindmap: {
      label: "Immuno 2: TME & Brain Metastasis",
      children: [
        {
          label: "Seed & Soil (3 Metastasis Steps)",
          children: [
            { label: "Pre-conditioning ⇒ Pre-metastatic niche ⇒ Tumor formation" },
            { label: "831-BrT exosome integrins bind CD31+ brain endothelium" },
            { label: "Exosomal miR-105 degrades ZO-1 → breaches BBB" },
            { label: "Branched evolution: 53% BMs have unique actionable mutations" }
          ]
        },
        {
          label: "Brain Crosstalk & Adaptation",
          children: [
            { label: "Dormancy ('Stop-and-Go'): SOX2 / SOX9" },
            { label: "Astrocyte exosomes → reversible PTEN loss → CCL2 → IBA1+ myeloid" },
            { label: "Reactive astrogliosis (9× melanoma growth); CSF-1R depletes microglia" },
            { label: "Metabolism: ↑mito glycolysis, FA β-ox, PPP; BTICs co-opt GLUT3" }
          ]
        },
        {
          label: "Brain Immune Landscape & Hypoxia",
          children: [
            { label: "CNS lymphatics (2015) → cervical LN; Microglia (CD45low) vs BMDM (CD45high)" },
            { label: "Escape: Treg, MDSC, M2 TAM; PD-1, TIM-3/Gal-9, LAG-3, IDO1, CTLA-4" },
            { label: "HIF-1 binds HRE (5'-RCGTG-3') → VEGF, ↓DNA repair, ↑PD-L1" },
            { label: "MSI-H tumors (MMR-deficient) → high neoantigens → strong ICI response" }
          ]
        },
        {
          label: "LM, Glioma TME & RT–TME",
          children: [
            { label: "Medulloblastoma LM: PDGFA → MB-MAFs → BMP4/7 ('folie à deux')" },
            { label: "Glioma: Neurons release NLGN3 (→PI3K) + AMPA excitatory PSCs" },
            { label: "RT–TME: Dying cells release DAMPs + Gasdermin D pyroptosis" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Organotropism ('Seed and Soil'), BBB Breach & Dormancy",
        html: `
          <p><span class="term" data-term="Organotropism (Seed & Soil)">Stephen Paget's 'Seed and Soil'</span> explains why metastasis is non-random: liver has fenestrated sinusoidal endothelium, whereas the brain has a tight BBB (proportional BM incidence: <strong>Melanoma</strong> [neuroepithelial origin] $\\gg$ <strong>NSCLC</strong> [30% cardiac output] &amp; <strong>Breast cancer</strong> [TN $\\gg$ HER2+]).</p>
          <ul>
            <li><strong>3 Metastasis Steps:</strong> <strong>Pre-conditioning ⇒ Pre-metastatic niche ⇒ Tumor formation</strong>. Brain-tropic <code>831-BrT</code> exosomes display organ-specific integrins that bind <code>CD31+</code> brain endothelial cells.</li>
            <li><strong>BBB Disruption:</strong> Pericytes in the <strong>Virchow-Robin space</strong> regulate solute transport (BMs localize to gray–white junction). Metastatic MDA-MB-231 cells secrete exosomal <span class="term" data-term="miR-105 / ZO-1">miR-105 targeting ZO-1</span> (tight junction protein-1), breaching the BBB.</li>
            <li><strong>Branched Evolution &amp; Dormancy:</strong> WES showed <strong>53% of BMs</strong> harbor actionable alterations absent in paired primary tumors. Disseminated cells can enter slow-cycling <strong>"Stop-and-Go" dormancy via SOX2 and SOX9</strong> before later awakening.</li>
            <li><strong>Astrocyte &amp; Metabolic Hijacking:</strong> Astrocyte exosomes transfer PTEN-targeting miRNAs causing reversible <span class="term" data-term="Adaptive PTEN Loss">Adaptive PTEN Loss</span> $\\rightarrow$ p-Akt + <strong>CCL2</strong> secretion $\\rightarrow$ recruits <strong><code>IBA1+</code> myeloid cells</strong>. Unlike classic Warburg effect, brain metastases upregulate mitochondrial aerobic glycolysis, fatty acid $\\beta$-oxidation, and PPP, while BTICs co-opt neuronal <strong>GLUT3</strong>.</li>
          </ul>
        `
      },
      {
        heading: "2. Brain Immune Landscape, Hypoxia (HRE) & Immune Escape",
        html: `
          <ul>
            <li><strong>Not Truly Immune-Privileged:</strong> CNS lymphatics (discovered 2015) drain brain antigens to <strong>cervical lymph nodes</strong>. Distinguish <span class="term" data-term="Microglia vs. BMDMs">Microglia (CD45<sup>low</sup>, embryonic, not postnatally replenished) vs. BMDMs (CD45<sup>high</sup>, monocyte-derived)</span>. Brain TAMs lack co-stimulatory CD40, CD80, and CD86.</li>
            <li><strong>Immune Escape Checkpoints:</strong> Immunosuppressive cells (Treg, MDSC, tolerogenic DC, M2 TAM) + checkpoints: <strong>PD-L1/PD-1, Galectin-9/TIM-3, IDO1, LAG-3, CTLA-4</strong>. High peripheral <strong>NLR</strong> predicts poor prognosis in BM/GBM; high pre-treatment neutrophils correlate with Bevacizumab response; anti-CD25 Treg depletion rejects murine gliomas.</li>
            <li><strong>Hypoxia &amp; <span class="term" data-term="MSI-H">MSI-H</span>:</strong> Warburg glycolysis yields <strong>2 ATP vs. 36 ATP</strong> (oxidative phosphorylation) $\\rightarrow$ lactate acidification. Hypoxia stabilizes <strong>HIF-1</strong>, binding the <span class="term" data-term="HRE (Hypoxia Responsive Element)">HRE (<code>5'-RCGTG-3'</code>)</span> to induce <strong>VEGF</strong>, <strong>downregulate DNA repair (genomic instability)</strong>, and <strong>upregulate PD-L1</strong>. Conversely, <strong>MSI-H</strong> tumors accumulate abundant neoantigens and respond robustly to ICIs.</li>
          </ul>
        `
      },
      {
        heading: "3. Leptomeningeal TME, Glioma Neuronal Crosstalk & RT–TME",
        html: `
          <ul>
            <li><strong>Medulloblastoma Leptomeningeal Metastasis ("Folie à Deux"):</strong> Tumor-secreted <strong>PDGFA</strong> recruits <code>Col1a1+</code> meningeal fibroblasts $\\rightarrow$ reprogrammed into <span class="term" data-term="MB-MAFs">MB-MAFs</span> $\\rightarrow$ secrete <strong>BMP4/7</strong> driving colonization (plus switch to amino acid metabolism). Anti-PDGFR-$\\alpha$ mAb prolongs PDX survival.</li>
            <li><strong>Glioma TME:</strong> Active neurons cleave and release soluble <span class="term" data-term="Neuroligin-3 (NLGN3)">Neuroligin-3 (NLGN3)</span> $\\rightarrow$ activates <strong>PI3K</strong> in glioma; <strong>AMPA-mediated excitatory PSCs</strong> depolarize glioma membranes to drive growth. Brain ECM (HSPGs, hyaluronic acid) acts as a reservoir for FGF and VEGF.</li>
            <li><strong>Radiotherapy–TME Interface:</strong> Irradiated dying tumor cells release <span class="term" data-term="DAMPs & Gasdermin D">DAMPs</span> and undergo <strong>Gasdermin D-mediated pyroptosis</strong>, stimulating innate anti-tumor immunity.</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "Astrocyte Co-Injection (9-Fold Growth) & Microglia Depletion (CSF-1R)",
        body: "Intracranial co-injection of melanoma cells with astrocytes produced a <strong>9-fold growth advantage</strong> via reactive astrogliosis. Conversely, depleting recruited microglia with a <strong>CSF-1R inhibitor</strong> reduced both the size and number of melanoma brain metastases."
      },
      {
        title: "DCvax + Tetanus Toxoid Pre-Conditioning in Glioblastoma",
        body: "Because microglia (not DCs) predominate in the brain, pre-conditioning the vaccination site with <strong>tetanus toxoid</strong> boosted DC homing to draining lymph nodes and significantly prolonged <strong>PFS and OS</strong> in newly diagnosed and recurrent GBM patients."
      },
      {
        title: "SRS Radiation Necrosis Resolved by Bevacizumab",
        body: "A 38-year-old female with breast cancer BM received 5 SRS/SRT series (total 7,800 cGy over 4 years) and developed severe radiation necrosis; <strong>Bevacizumab (7 mg/kg, 11 cycles)</strong> achieved dramatic radiographic resolution."
      }
    ],
    keyTerms: ["Organotropism (Seed & Soil)", "miR-105 / ZO-1", "Adaptive PTEN Loss", "Microglia vs. BMDMs", "HRE (Hypoxia Responsive Element)", "MSI-H", "MB-MAFs", "Neuroligin-3 (NLGN3)", "DAMPs & Gasdermin D"],
    quiz: [
      {
        q: "How do metastatic breast cancer cells (MDA-MB-231) disrupt the blood-brain barrier (BBB)?",
        opts: [
          "By secreting soluble NLGN3 to open AMPA channels",
          "By transferring exosomal miR-105 to endothelial cells, degrading tight junction protein ZO-1",
          "By expressing CD45 on pericytes",
          "By secreting BMP4/7"
        ],
        ans: 1,
        exp: "MDA-MB-231 EVs enriched in miR-105 target ZO-1 (tight junction protein-1), destroying endothelial tight junctions and increasing BBB permeability."
      },
      {
        q: "What causes 'adaptive PTEN loss' specifically in brain metastases (which reverses when cells grow outside the brain)?",
        opts: [
          "Permanent homozygous deletion of PTEN in the primary tumor",
          "Astrocyte-derived exosomes transferring PTEN-targeting miRNAs → p-Akt & CCL2 secretion → IBA1+ myeloid recruitment",
          "HIF-1 binding to the HRE of the PTEN promoter",
          "Neutrophil cleavage of PTEN"
        ],
        ans: 1,
        exp: "Astrocyte-derived exosomal miRNAs reversibly suppress PTEN in brain metastases, triggering p-Akt and CCL2-driven IBA1+ myeloid recruitment."
      },
      {
        q: "How are resident brain microglia distinguished from bone marrow-derived macrophages (BMDMs)?",
        opts: [
          "Microglia are CD45^high; BMDMs are CD45^low",
          "Microglia are CD45^low (embryonic origin, not postnatally replenished); BMDMs are CD45^high (recruited from circulating monocytes)",
          "Microglia express high CD40/CD80/CD86; BMDMs lack MHC",
          "Both are absent from brain tumors"
        ],
        ans: 1,
        exp: "Microglia are CD45^low (embryonic, not replenished from peripheral hematopoiesis); BMDMs are CD45^high (recruited from blood monocytes)."
      },
      {
        q: "In medulloblastoma leptomeningeal metastasis and glioma TME, which signaling pair is CORRECT?",
        opts: [
          "Medulloblastoma PDGFA → MB-MAFs → BMP4/7; Neuronal soluble NLGN3 → glioma PI3K (+ AMPA PSCs)",
          "Medulloblastoma NLGN3 → astrocytes; Neuronal BMP4/7 → glioma SOX2",
          "MB-MAFs secrete miR-105 → ZO-1",
          "Glioma secretes CSF-1R → Gasdermin D"
        ],
        ans: 0,
        exp: "Medulloblastoma secretes PDGFA to recruit Col1a1+ MB-MAFs that secrete BMP4/7; active neurons release NLGN3 activating glioma PI3K signaling alongside AMPA-mediated PSCs."
      }
    ],
    flashcards: [
      { front: "What are the 3 TME major components and the 3 steps to establish metastasis?", back: "TME: Cancer cells, stromal cells, ECM. Metastasis: Pre-conditioning ⇒ Pre-metastatic niche ⇒ Tumor formation." },
      { front: "Core DNA sequence of the Hypoxia Responsive Element (HRE) and 3 effects of HIF-1?", back: "5'-RCGTG-3'. Drives (1) VEGF angiogenesis, (2) DNA repair downregulation (genomic instability), (3) PD-L1 upregulation." },
      { front: "Which transcription factors mediate 'Stop-and-Go' dormancy in brain-disseminated cancer cells?", back: "SOX2 and SOX9 (Malladi et al., 2016)." },
      { front: "How does radiotherapy stimulate innate immunity in the TME?", back: "Dying tumor cells release DAMPs and activate Gasdermin D-mediated pyroptosis." }
    ]
  }
);
