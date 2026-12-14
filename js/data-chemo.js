window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  // =========================================================================
  // PART II - MODULE 6: PK, PD, CLINICAL TRIALS & INTRA-CSF / VLP
  // =========================================================================
  {
    id: "chemo-1",
    part: "chemo",
    partLabel: "Part II · Chemotherapy",
    navTitle: "6. PK/PD, Trials & CSF/VLP",
    title: "Pharmacokinetics, Pharmacodynamics, Clinical Trials & Intra-CSF Therapy",
    subtitle: "ADME, Vd (polar vs. non-polar), bioavailability, AUC, molarity/mEq, cell-cycle specific vs. non-specific PK, Phase I–IV trials, and Ventriculo-Lumbar Perfusion (VLP) for LM.",
    source: "Chemo1.pdf (68 slides) · Summary pp. 12–15",
    takeHome: [
      "<strong>Pharmacokinetics (4 steps):</strong> <strong>Absorption → Drug distribution → Metabolism → Drug elimination</strong> (ADME).",
      "<strong>Core PK Metrics:</strong> <strong>Volume of distribution ($V_d$)</strong> (polar vs. non-polar), <strong>Bioavailability (%)</strong>, and <strong>AUC</strong> ($\\text{concentration} \\times \\text{time}$).",
      "<strong>Pharmacodynamics:</strong> Drug effect on the target defined by <strong>$EC_{50}$</strong> (Therapeutic window spans $EC_{50}/IC_{50}$ to $MTD$).",
      "<strong>Clinical Phase I/II Trials:</strong> Phase I determines <strong>MTD</strong> (via DLT) + PK/PD; Phase II evaluates <strong>efficacy</strong> (ORR, PFS, OS).",
      "<strong>Cell-Cycle Specific vs. Non-Specific PK:</strong> Cell-cycle specific drugs require <strong>longer exposure time</strong> (possibly less acutely toxic); cell-cycle non-specific drugs are <strong>less dependent on $t_{1/2}$</strong> but carry <strong>accumulative toxicity</strong>."
    ],
    mindmap: {
      label: "Chemo 1: PK, PD & Trials",
      children: [
        {
          label: "Pharmacokinetics (ADME)",
          children: [
            { label: "Absorption: Bioavailability (%) & Bioequivalence" },
            { label: "Distribution: Vd (non-polar/lipophilic ↑Vd; polar ↓Vd)" },
            { label: "Metabolism: Phase I (non-synthetic) & Phase II (conjugation)" },
            { label: "Elimination: Renal filtration/reabsorption, t½, CL, AUC" }
          ]
        },
        {
          label: "Cell-Cycle PK & Units",
          children: [
            { label: "Specific (MTX, Vinca): longer exposure, continuous infusion" },
            { label: "Non-specific (Alkylators): less t½-dependent, accumulative toxicity" },
            { label: "Units: 1 M/mM/µM/nM, 1 mEq, Avogadro 6.022×10²³" }
          ]
        },
        {
          label: "Pharmacodynamics (PD)",
          children: [
            { label: "4 Targets: Enzyme, Ion channel, Transporter, Receptor" },
            { label: "EC50 / Emax, LD50, LC50, NOAEL" },
            { label: "Tolerance: PK (↑metabolism) vs. PD (↓receptor response)" }
          ]
        },
        {
          label: "Trials & Intra-CSF / VLP",
          children: [
            { label: "Ph I (MTD/DLT) → Ph II (ORR/PFS/OS) → Ph III (RCT) → Ph IV (PMS)" },
            { label: "LM: CSF cytology ≥3×/wk; IV CSF bioavailability only 1–5%" },
            { label: "VLP (continuous MTX): doubles OS (182 vs. 90 d) & ↓ICP" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Pharmacokinetics (ADME) & Physical Chemistry Units",
        html: `
          <p><span class="term" data-term="Pharmacokinetics (PK)">Pharmacokinetics (PK)</span> describes drug movement through the body over time:</p>
          <ol>
            <li><strong>Absorption:</strong> Entry into systemic circulation. <span class="term" data-term="Bioavailability (%)">Bioavailability (%)</span> is the unchanged fraction reaching systemic blood; <em>bioequivalence</em> means equal bioavailability and absorption rate.</li>
            <li><strong>Distribution:</strong> Driven by concentration gradient, ionization, size, albumin binding, and blood flow. <span class="term" data-term="Volume of Distribution (Vd)">Volume of Distribution ($V_d$)</span> is <strong>HIGHER</strong> for <strong>non-polar (lipophilic)</strong>, low-ionization, low-protein-bound drugs (disperse widely into tissues) and <strong>LOWER</strong> for <strong>polar (hydrophilic)</strong>, highly protein-bound drugs (stay in plasma).</li>
            <li><strong>Metabolism (Biotransformation):</strong> Converts non-polar drugs into polar water-soluble metabolites to prevent renal tubular reabsorption (<span class="term" data-term="Phase I vs. Phase II Metabolism">Phase I</span>: oxidation/reduction/hydroxylation/dealkylation [active or inactive]; <strong>Phase II</strong>: synthetic conjugation [mostly inactive]).</li>
            <li><strong>Elimination:</strong> Renal two-stage filtration + reabsorption, bile, feces, lungs. Measured by <span class="term" data-term="Elimination Half-Life (t1/2)">$t_{1/2}$</span> (time for 50% drop), <strong>Clearance ($CL$)</strong>, and <span class="term" data-term="AUC (Area Under the Curve)">AUC</span> ($\\text{conc.} \\times \\text{time}$).</li>
          </ol>
          <div class="formula-box">
            $$1\\text{ mol} = 6.022 \\times 10^{23}\\text{ molecules} \\quad | \\quad 1\\text{ kDa} = 1,000\\text{ g/mol} \\quad | \\quad \\text{AUC} = \\int C(t)\\,dt$$
            <span class="formula-caption">Reference MWs from slides: <strong>MTX = 454 g/mol</strong> · <strong>Albumin = 66.5 kDa</strong> · <strong>IgG = 150 kDa</strong> · Pure water density = 1 g/mL (1 mol = 18 mL).</span>
          </div>
        `
      },
      {
        heading: "2. Cell-Cycle PK, Pharmacodynamics (PD) & Clinical Trials",
        html: `
          <ul>
            <li><strong>Cell-Cycle Specific</strong> (MTX [DHFR, S-phase], Vinca alkaloids [M-phase], Topoisomerase inhibitors): require <strong>longer exposure time</strong> (continuous infusion favored), lower acute peak toxicity. <strong>Cell-Cycle Non-Specific</strong> (Alkylating agents): bolus effective, <strong>less dependent on $t_{1/2}$</strong>, but cause <strong>accumulative toxicity</strong>.</li>
            <li><strong><span class="term" data-term="Pharmacodynamics (PD)">Pharmacodynamics</span>:</strong> 4 bio-macromolecular targets — <strong>Enzyme, Transmembrane ion channel, Membrane transporter, Receptor</strong>. <span class="term" data-term="EC50 / IC50">$EC_{50}$</span> = concentration for 50% of $E_{\\max}$ (does <em>not</em> indicate duration of effect). Distinguish <span class="term" data-term="PK vs. PD Tolerance">PK tolerance</span> (↑metabolism) vs. <strong>PD tolerance</strong> (reduced effect at same receptor concentration).</li>
            <li><strong>Clinical Trials:</strong> <strong>Phase I</strong> starts at <strong>1/10 of possible toxic dose</strong> (derived from <span class="term" data-term="NOAEL">NOAEL</span>/$LD_{50}$) and escalates to <span class="term" data-term="MTD & Therapeutic Window">MTD</span> via DLT; <strong>Phase II</strong> measures effectiveness (ORR, PFS, OS); <strong>Phase III</strong> confirms efficacy via RCT; <strong>Phase IV</strong> = Post-Marketing Surveillance (PMS).</li>
          </ul>
        `
      },
      {
        heading: "3. Blood-CSF Barrier & Intra-CSF Chemotherapy for Leptomeningeal Metastasis (LM)",
        html: `
          <ul>
            <li><strong>LM Diagnosis:</strong> Single CSF cytology has ~50% false-negative rate → requires <strong>$\\ge 3$ samples over 1 week</strong> to declare negative.</li>
            <li><strong>Blood-CSF Barrier:</strong> Formed by choroid plexus epithelial tight junctions; systemic IV infusion yields only <strong>1–5% CSF bioavailability</strong>.</li>
            <li><strong>Intra-CSF Principles:</strong> Intraventricular (Ommaya) is more uniform than lumbar puncture. Passive diffusion is negligible ($2\\text{ mm/h}$), and <strong>&gt;50% of LM patients have CSF flow disturbance</strong>. Trans-ependymal absorption into brain parenchyma causes leukoencephalopathy (especially post-WBRT).</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "Ventriculo-Lumbar Perfusion (VLP) Doubles Survival in LM",
        body: "Prof. Gwak's <span class=\"term\" data-term=\"Ventriculo-Lumbar Perfusion (VLP)\">VLP</span> continuously infuses warmed artificial CSF (37.5°C) + MTX (24 mg/d at 20 mL/h) into the ventricle with matched lumbar drainage. Because MTX is <strong>cell-cycle specific</strong>, continuous infusion avoids peak encephalopathy while sustaining therapeutic CSF levels—doubling median OS vs. conventional intraventricular chemo (<strong>182 days [6.0 mo] vs. 90 days [3.0 mo]</strong>) and lowering ICP (p &lt; 0.001)."
      },
      {
        title: "Temozolomide (TMZ) & Preclinical NOAEL Scaling (Pemetrexed)",
        body: "<strong>TMZ</strong> is an oral prodrug hydrolyzed at acidic pH (&lt;5) to active <strong>MTIC</strong>. For intraventricular <strong>Pemetrexed (Alimta)</strong> in rats, $3\\text{ mg/kg} = LD_{33}$ and $1\\text{ mg/kg} = \\text{NOAEL}$, which scaled to a safe human Phase I starting dose of 5–10 mg."
      }
    ],
    keyTerms: ["Pharmacokinetics (PK)", "Bioavailability (%)", "Volume of Distribution (Vd)", "AUC (Area Under the Curve)", "Elimination Half-Life (t1/2)", "Phase I vs. Phase II Metabolism", "Pharmacodynamics (PD)", "EC50 / IC50", "MTD & Therapeutic Window", "NOAEL", "PK vs. PD Tolerance", "Ventriculo-Lumbar Perfusion (VLP)"],
    quiz: [
      {
        q: "Which type of drug has the HIGHEST Volume of Distribution (Vd)?",
        opts: [
          "Polar (hydrophilic), highly ionized, and 99% bound to plasma albumin",
          "Non-polar (lipophilic), low ionization, and low plasma protein binding",
          "A 150 kDa monoclonal antibody restricted to the vascular space",
          "A water-soluble metabolite conjugated in Phase II metabolism"
        ],
        ans: 1,
        exp: "Non-polar/lipophilic drugs with low ionization and low plasma protein binding leave blood readily and disperse extensively into tissues (high Vd)."
      },
      {
        q: "Why is continuous infusion (as in VLP) superior to bolus dosing for Methotrexate (MTX)?",
        opts: [
          "MTX is a cell-cycle non-specific alkylating agent",
          "MTX is cell-cycle specific (S-phase DHFR inhibitor), requiring prolonged exposure time while minimizing peak neurotoxicity",
          "MTX has 100% oral CSF bioavailability",
          "Continuous infusion permanently closes the choroid plexus"
        ],
        ans: 1,
        exp: "Cell-cycle specific agents (like MTX) depend on duration of exposure above threshold; continuous VLP doubled LM median OS (182 vs. 90 days) with lower peak encephalopathy."
      },
      {
        q: "What is the primary goal of a Phase I clinical trial?",
        opts: [
          "Confirm survival superiority in a randomized controlled trial (RCT)",
          "Post-marketing surveillance (PMS) of rare side effects",
          "Determine Maximum Tolerated Dose (MTD) via DLT and obtain PK/PD data",
          "Measure only overall survival (OS) without toxicity assessment"
        ],
        ans: 2,
        exp: "Phase I scales from 1/10 possible toxic dose to MTD via DLT and characterizes PK/PD; Phase II evaluates efficacy (ORR/PFS/OS); Phase III is RCT."
      }
    ],
    flashcards: [
      { front: "What are the 4 steps of Pharmacokinetics (ADME)?", back: "Absorption → Distribution → Metabolism (Biotransformation) → Elimination (Excretion)." },
      { front: "Distinguish PK tolerance from PD tolerance.", back: "PK tolerance: increased drug metabolism lowers blood concentration. PD tolerance: the same concentration at the receptor site produces a reduced effect." },
      { front: "How many CSF cytology exams are needed to call Leptomeningeal Metastasis negative?", back: "At least 3 times over 1 week (single exam has ~50% false-negative rate)." },
      { front: "What does EC50 measure, and what does it NOT tell you?", back: "EC50 is the concentration producing 50% of maximal effect (Emax); it does NOT indicate duration of effect." }
    ]
  },

  // =========================================================================
  // PART II - MODULE 7: DRUG RESISTANCE, ENHANCED DELIVERY & BBB/CED
  // =========================================================================
  {
    id: "chemo-2",
    part: "chemo",
    partLabel: "Part II · Chemotherapy",
    navTitle: "7. Resistance, Delivery & BBB/CED",
    title: "Chemo-Resistance, Drug Interactions, BBB/BTB & Enhanced CNS Delivery",
    subtitle: "The 4 mechanisms of drug resistance (P-gp, MGMT, PARP), Pemetrexed vs. MTX, Chou-Talalay drug interactions, HDRA, BBB vs. BTB physiology, Osmotic/FUS opening, Gliadel vs. CED, and Microdialysis.",
    source: "Chemo2.pdf (83 slides) · Summary p. 16",
    takeHome: [
      "<strong>Increase effect, decrease SAE:</strong> Use <strong>biomarkers predicting response</strong> (e.g., <strong>MGMT promoter methylation</strong> for TMZ in GBM).",
      "<strong>4 Drug Resistance Mechanisms:</strong> (1) <strong>Deactivation</strong> (chemical modification / enzymatic degradation), (2) <strong>Alteration of target</strong>, (3) <strong>Alternate metabolic pathway</strong>, (4) <strong>Reduced drug accumulation</strong> (efflux pumps like P-gp/MDR1).",
      "<strong>Enhanced Delivery to the Target:</strong> <strong>Drug modification</strong> (Abraxane, liposomal), <strong>Enforced infusion</strong> (CED, IA, FUS), and <strong>Antibody-Drug Conjugates (ADCs)</strong>.",
      "<strong>Drug Interactions:</strong> <strong>Synergistic ($CI &lt; 1$)</strong> / <strong>Additive ($CI = 1$)</strong> / <strong>Antagonistic ($CI &gt; 1$)</strong>."
    ],
    mindmap: {
      label: "Chemo 2: Resistance & CNS Delivery",
      children: [
        {
          label: "4 Resistance Mechanisms",
          children: [
            { label: "1. Deactivation: enzymatic (β-lactamase) / acetylation" },
            { label: "2. Target Alteration: altered PBP in MRSA; DHFR amp" },
            { label: "3. Alternate Pathway: bypass folic/nucleic acid synthesis" },
            { label: "4. Reduced Accumulation: P-gp (ABCB1) ATP efflux pump" }
          ]
        },
        {
          label: "DNA Repair & Biomarkers",
          children: [
            { label: "MGMT removes O⁶-alkyl; Methylated MGMT → ↑TMZ OS" },
            { label: "PARP (BER of SSBs) → Synthetic lethality in BRCA/HR−" },
            { label: "Pemetrexed: inhibits TS + DHFR + GARFT (beats MTX-R)" }
          ]
        },
        {
          label: "Interactions & Chemo-Testing",
          children: [
            { label: "Chou-Talalay CI: <1 Synergy, =1 Additive, >1 Antagonism" },
            { label: "HDRA: fresh minced tumor on collagen sponge (no passaging)" }
          ]
        },
        {
          label: "BBB/BTB & CNS Delivery",
          children: [
            { label: "Intact BBB: <180 Da, lipophilic, unbound (high log P)" },
            { label: "BTB: leaky (Gd+) but high IFP (2→50 mmHg); edge intact!" },
            { label: "Osmotic mannitol (20–30 min) & MRI-guided FUS" },
            { label: "Gliadel (1–2 mm passive) vs. CED (active bulk flow, Vd/Vi)" },
            { label: "Microdialysis: measures true unbound brain ECF drug" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. The 4 Mechanisms of Drug Resistance & Predictive Biomarkers",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Mechanism</th><th>How It Works</th><th>Slide Example</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Deactivation</strong></td><td>Enzymatic degradation or chemical modification (acetylation/phosphorylation)</td><td>$\\beta$-lactamase cleaving penicillin</td></tr>
                <tr><td><strong>2. Target Alteration</strong></td><td>Mutated or amplified target reduces binding or overwhelms drug</td><td>Altered PBP in MRSA; <strong>DHFR gene amplification</strong> in MTX resistance</td></tr>
                <tr><td><strong>3. Alternate Pathway</strong></td><td>Cancer bypasses the inhibited biochemical step</td><td>Bypassing folate/nucleic acid synthesis (overcome by multi-targeted <span class="term" data-term="Pemetrexed (Alimta)">Pemetrexed</span>: TS + DHFR + GARFT)</td></tr>
                <tr><td><strong>4. Reduced Accumulation</strong></td><td>Decreased active uptake or ATP-driven drug efflux</td><td><span class="term" data-term="P-glycoprotein (P-gp / MDR1)">P-gp (MDR1 / ABCB1)</span> in BBB, gut, liver, kidney expelling topoisomerase, microtubule &amp; RTK inhibitors</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong><span class="term" data-term="MGMT (AGT)">MGMT</span> &amp; TMZ:</strong> MGMT repairs $O^6$-methylguanine. <strong>MGMT promoter methylation</strong> silences MGMT and is the classic predictive biomarker for TMZ survival benefit in GBM (Stupp et al., 2005 NEJM).</li>
            <li><strong><span class="term" data-term="PARP & Synthetic Lethality">PARP &amp; Synthetic Lethality</span>:</strong> PARP repairs SSBs via BER; PARP inhibition kills HR-deficient (BRCA-mutant) tumors selectively.</li>
            <li><strong><span class="term" data-term="Combination Index (CI)">Chou-Talalay Combination Index</span>:</strong> Synergistic ($3+2=6$, $CI &lt; 1$), Additive ($3+2=5$, $CI = 1$), Antagonistic ($3+2=4$, $CI &gt; 1$).</li>
            <li><strong><span class="term" data-term="HDRA">HDRA</span> Formula:</strong> $\\text{IR (\\%)} = \\left(1 - \\frac{\\text{test } OD_{540}}{\\text{control } OD_{540}}\\right) \\times 100$ using fresh minced tumor on collagen sponges (avoids culture-passaging bias).</li>
          </ul>
        `
      },
      {
        heading: "2. BBB vs. BTB & Strategies to Overcome CNS Drug Obstacles",
        html: `
          <p><strong>4 CNS Chemo Obstacles:</strong> (1) Glioma heterogeneity, (2) Limited agents, (3) Resistance (P-gp, PARP, MGMT), (4) <span class="term" data-term="BBB vs. BTB">BBB/BTB</span> &amp; high interstitial fluid pressure (<strong>IFP: 2 → 50 mmHg</strong>). Passive BBB entry requires <strong>MW &lt; 180 Da, lipophilic (high $\\log P$), unbound to plasma protein</strong>. Beware: <strong>Paclitaxel</strong> has high $\\log P$ (3.5) but fails BBB entry because it is 85–90% protein-bound and a P-gp substrate! Also, <strong>AEDs induce CYP450</strong>, accelerating chemo clearance.</p>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Strategy</th><th>Mechanism</th><th>Key Metrics &amp; Limitations</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Drug Modification</strong></td><td>Abraxane (albumin-paclitaxel), DepoCyte (liposomal Ara-C), <span class="term" data-term="Antibody-Drug Conjugate (ADC)">ADC</span></td><td>DepoCyte had 71% vs 14% cytology response early, but no OS/RR benefit in Phase III vs MTX</td></tr>
                <tr><td><strong>Osmotic BBB Disruption</strong></td><td>IA Mannitol shrinks endothelial cells for <strong>20–30 min</strong></td><td>10–100× delivery, but global (seizures 6%, intimal tear 5%); only useful in chemosensitive tumors (PCNSL, GCT)</td></tr>
                <tr><td><strong>Focused Ultrasound (FUS)</strong></td><td>MRI-guided FUS + IV microbubbles</td><td>Focal, reversible mechanical BBB opening</td></tr>
                <tr><td><strong>Gliadel (BCNU) Wafer</strong></td><td>Biodegradable polymer placed in resection cavity</td><td><strong>Passive diffusion penetrates only 1–2 mm</strong>; wound healing issues, marginal benefit</td></tr>
                <tr><td><strong><span class="term" data-term="Convection-Enhanced Delivery (CED)">CED</span></strong></td><td>Positive-pressure micro-infusion (active bulk flow)</td><td>Bypasses BBB up to 80 kDa; $V_d/V_i$ = <strong>4–5:1</strong> (brain) vs. <strong>9:1</strong> (brainstem/DIPG); tracer Gd-DTPA; limited by poroelasticity backflow (solved by stepped catheters)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong><span class="term" data-term="Microdialysis">In Vivo Microdialysis</span>:</strong> Measures true unbound <strong>brain ECF</strong> drug concentration rather than misleading whole-tumor homogenate.</p>
        `
      }
    ],
    examples: [
      {
        title: "Metastatic vs. Primary Brain Tumor Drug Gradients (Fine et al., 2006)",
        body: "Even though the BTB is leaky (Gd-enhancing), paclitaxel levels are <strong>2.5-fold higher in metastatic brain tumors than primary gliomas</strong>, and drug levels plummet in the non-enhancing infiltrative glioma margin where the BBB remains intact."
      },
      {
        title: "Why P-gp & MGMT Inhibitors Failed Clinically",
        body: "Systemic <strong>P-gp inhibitors</strong> (verapamil, cyclosporine) blocked toxin excretion in liver/kidney, causing severe systemic toxicity. Similarly, <strong>O⁶-benzylguanine (O⁶-BG)</strong> depleted MGMT in animals but failed in clinical trials due to myelosuppression."
      }
    ],
    keyTerms: ["P-glycoprotein (P-gp / MDR1)", "MGMT (AGT)", "PARP & Synthetic Lethality", "Pemetrexed (Alimta)", "Combination Index (CI)", "HDRA", "BBB vs. BTB", "Convection-Enhanced Delivery (CED)", "Microdialysis"],
    quiz: [
      {
        q: "How does Pemetrexed (Alimta) overcome Methotrexate (MTX) resistance?",
        opts: [
          "It is an irreversible alkylator that crosses the intact BBB at 100%",
          "It inhibits 3 enzymes in purine/pyrimidine synthesis: TS, DHFR, and GARFT",
          "It directly degrades P-glycoprotein (ABCB1)",
          "It silences the MGMT promoter"
        ],
        ans: 1,
        exp: "Whereas MTX inhibits only DHFR (leading to DHFR amplification resistance), Pemetrexed inhibits Thymidylate Synthase (TS), DHFR, and GARFT."
      },
      {
        q: "Why does Convection-Enhanced Delivery (CED) dramatically outperform Gliadel (BCNU) wafers in parenchymal distribution?",
        opts: [
          "Gliadel wafers rely on passive diffusion (only 1–2 mm), whereas CED uses continuous positive-pressure bulk-flow convection",
          "CED uses oral capsules with high log P",
          "Gliadel wafers are blocked by CYP450",
          "CED permanently destroys the blood-brain barrier"
        ],
        ans: 0,
        exp: "Gliadel passive diffusion reaches only 1–2 mm; CED drives active bulk-flow convection independent of MW (up to 80 kDa) with Vd/Vi of 4–5:1 in cortex and 9:1 in brainstem."
      },
      {
        q: "In Chou-Talalay drug interaction analysis, what does a Combination Index (CI) < 1 indicate?",
        opts: ["Antagonism", "Additivity", "Synergy", "Pharmacokinetic tolerance"],
        ans: 2,
        exp: "CI < 1 = Synergistic (3+2=6), CI = 1 = Additive (3+2=5), CI > 1 = Antagonistic (3+2=4)."
      }
    ],
    flashcards: [
      { front: "List the 4 major mechanisms of chemotherapy drug resistance.", back: "(1) Deactivation (enzymatic/chemical), (2) Target alteration, (3) Alternate metabolic pathway, (4) Reduced drug accumulation (e.g., P-gp efflux)." },
      { front: "Why does Paclitaxel fail to cross the intact BBB despite a high log P (3.5)?", back: "It has high MW (853 Da), is 85–90% plasma protein-bound, and is a substrate for the P-gp (MDR1) efflux pump." },
      { front: "What is the clinical predictive biomarker for Temozolomide (TMZ) in GBM?", back: "MGMT promoter methylation (silences O6-methylguanine-DNA methyltransferase, preventing repair of TMZ alkylation)." },
      { front: "What does in vivo microdialysis measure that tissue homogenate cannot?", back: "True unbound drug concentration in the brain extracellular fluid (ECF)." }
    ]
  },

  // =========================================================================
  // PART II - MODULE 8: TARGETED THERAPY (-nib vs -mab) & ANTI-ANGIOGENESIS
  // =========================================================================
  {
    id: "chemo-3",
    part: "chemo",
    partLabel: "Part II · Targeted Therapy",
    navTitle: "8. Targeted -nib/-mab & Bevacizumab",
    title: "Targeted Therapy: RTK Inhibitors (-nib), Monoclonal Antibodies (-mab) & Anti-Angiogenesis",
    subtitle: "Oncogene addiction, small-molecule TKIs (EGFR T790M/Osimertinib), 4 mAb MoAs (dimerization block, CDC, ADCC, internalization), resistance mechanisms, and Bevacizumab vascular normalization.",
    source: "Chemo3.pdf (66 slides) · Summary p. 17",
    takeHome: [
      "<strong>4 Monoclonal Antibody (mAb) Mechanisms of Action:</strong> (1) <strong>Inhibition of dimerization / activation</strong>, (2) <strong>CDC</strong> (Complement-Dependent Cytotoxicity), (3) <strong>ADCC</strong> (Antibody-Dependent Cellular Cytotoxicity), (4) <strong>Internalization &amp; apoptosis</strong> (including ADCs).",
      "<strong>3 Mechanisms of Resistance to <code>-nib</code> / <code>-mab</code> Therapy:</strong> (1) <strong>Genetic/epigenetic change</strong> (receptor density / affinity change), (2) <strong>Clonal selection / subclonal evolution</strong>, (3) <strong>Downstream signaling pathway activation</strong> (e.g., PI3K/AKT/mTOR)."
    ],
    mindmap: {
      label: "Chemo 3: Targeted Therapy",
      children: [
        {
          label: "Small-Molecule TKIs (-nib)",
          children: [
            { label: "Target ATP catalytic cleft (Imatinib, Gefitinib, Erlotinib)" },
            { label: "Erlotinib (93% bound) > Gefitinib (97%) in CSF" },
            { label: "EGFR T790M (↑ATP affinity) → 3rd-gen Osimertinib" }
          ]
        },
        {
          label: "Monoclonal Abs (-mab) — 4 MoAs",
          children: [
            { label: "1. Block dimerization / activation (Trastuzumab / HER2)" },
            { label: "2. CDC: C1q binds Fc → Complement → MAC lysis" },
            { label: "3. ADCC: NK cell binds Fc → Perforin/Granzymes (no C')" },
            { label: "4. Internalization / Apoptosis & ADCs (T-DM1)" }
          ]
        },
        {
          label: "Resistance to -nib / -mab",
          children: [
            { label: "Receptor density / affinity change (genetic/epigenetic)" },
            { label: "Darwinian clonal selection / subclonal evolution" },
            { label: "Downstream activation (PI3K/AKT/mTOR) & bypass (c-MET)" },
            { label: "Resistance to internalization (ADC failure)" }
          ]
        },
        {
          label: "Anti-Angiogenesis (Bevacizumab)",
          children: [
            { label: "Tumors >2 mm need angiogenic switch (VEGF)" },
            { label: "Vascular Normalization Window: ↓IFP → ↑Chemo & ↑RT!" },
            { label: "Recurrent GBM: ↑RR & PFS-6 (~50%), NO OS benefit; treats RN" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. Small-Molecule RTK Inhibitors (-nib) vs. Monoclonal Antibodies (-mab)",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>Feature</th><th>Small-Molecule TKI (<code>-nib</code>)</th><th>Monoclonal Antibody (<code>-mab</code>)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Size &amp; Route</strong></td><td>Small molecule (~400–600 Da); <strong>oral</strong></td><td>Large IgG (<strong>~150 kDa</strong>); <strong>cannot be given orally</strong> (IV/IT)</td></tr>
                <tr><td><strong>Target Site</strong></td><td>Intracellular <strong>ATP-binding catalytic cleft</strong></td><td>Extracellular receptor/ligand epitope (single epitope from hybridoma)</td></tr>
                <tr><td><strong>Half-Life &amp; CNS Entry</strong></td><td>Hours–days; variable BBB penetration (Erlotinib 34.7–186 nM &gt; Gefitinib 6.2 nM in CSF)</td><td>Long Fc-governed <strong>$t_{1/2} = 11\\text{–}30\\text{ days}$</strong>; CSF/serum = <strong>0.002</strong> (intact BBB) → <strong>0.013</strong> (post-WBRT) → <strong>0.020</strong> (LMC+)</td></tr>
                <tr><td><strong>Key Toxicities</strong></td><td>Off-target kinase toxicity, rash, diarrhea</td><td>Infusion reactions, CRS, immunogenicity (anti-drug Abs), on-target/off-tumor (rash/diarrhea)</td></tr>
              </tbody>
            </table>
          </div>
          <h3>The 4 Mechanisms of Action (MoA) of Monoclonal Antibodies</h3>
          <ol>
            <li><strong>Inhibition of Dimerization / Activation:</strong> e.g., <strong>Trastuzumab (Herceptin)</strong> binds HER2 (overexpressed in 20% breast, 5% gastric ca.) blocking signaling.</li>
            <li><strong><span class="term" data-term="CDC (Complement-Dependent Cytotoxicity)">CDC</span>:</strong> <strong>C1q</strong> binds the <strong>Fc portion</strong> of bound mAb $\\rightarrow$ classical complement cascade $\\rightarrow$ <strong>Membrane-Attack Complex (MAC)</strong> lysis.</li>
            <li><strong><span class="term" data-term="ADCC (Antibody-Dependent Cellular Cytotoxicity)">ADCC</span>:</strong> <strong>NK cells</strong> recognize Fc $\\rightarrow$ release <strong>perforin &amp; granzymes</strong> (<strong>independent of complement</strong>).</li>
            <li><strong>Internalization (Endocytosis) &amp; Apoptosis:</strong> Receptor downregulation or intracellular cytotoxic payload delivery via <span class="term" data-term="Antibody-Drug Conjugate (ADC)">ADC</span> (e.g., <strong>T-DM1 / Kadcyla</strong>).</li>
          </ol>
        `
      },
      {
        heading: "2. Resistance Mechanisms & Anti-Angiogenesis (Vascular Normalization)",
        html: `
          <ul>
            <li><strong>Resistance to <code>-nib</code> / <code>-mab</code>:</strong> Secondary kinase mutations (<span class="term" data-term="EGFR T790M">EGFR T790M</span> raises ATP affinity over 1st/2nd-gen TKIs → overcome by 3rd-gen <strong>Osimertinib</strong>, ORR 55%, PFS 11 mo), bypass signaling (c-MET), receptor density/affinity alterations, downstream <strong>PI3K/AKT/mTOR</strong> activation, internalization resistance, and Darwinian clonal selection.</li>
            <li><strong>Angiogenic Switch &amp; <span class="term" data-term="Vascular Normalization">Vascular Normalization Hypothesis</span> (Tong et al., 2004):</strong> Solid tumors &gt;2 mm require VEGF-driven angiogenesis. Blocking VEGF with <strong>Bevacizumab (Avastin)</strong> prunes abnormal leaky vessels within a <strong>Normalization Window</strong> $\\rightarrow$ lowers IFP (50 mmHg → normal) &amp; restores perfusion/oxygenation $\\rightarrow$ <strong>$\\uparrow\\uparrow$ chemo delivery &amp; $\\uparrow\\uparrow$ radiosensitivity</strong>. Excessive blockade causes ischemia!</li>
          </ul>
        `
      }
    ],
    examples: [
      {
        title: "Darwinian Selection & TMZ-Induced Hypermutation in GBM",
        body: "Therapy ablates sensitive clones and selects resistant subclones: <strong>17% (17/100)</strong> of TMZ-treated GBM patients relapsed with <strong>hypermutated tumors</strong>, compared to <strong>0% (0/14)</strong> of non-TMZ-treated GBM patients."
      },
      {
        title: "Bevacizumab in Recurrent GBM & Radiation Necrosis",
        body: "In recurrent malignant glioma, BEV + Irinotecan achieved ~50% response rate and ~50% PFS-6, <strong>but no RCT (e.g., AVAglio) proved prolonged OS</strong>. However, Bevacizumab is remarkably effective for <strong>symptomatic radiation necrosis</strong> (FLAIR PR 10/10, clinical KPS improvement 9/10)."
      },
      {
        title: "Intrathecal Trastuzumab (Herceptin) in HER2+ Breast Cancer LM",
        body: "Because intact-BBB CSF/serum ratio for IgG is only 0.002, direct intrathecal Herceptin (meta-analysis of 17 pts) achieved 69% clinical improvement, 67% CSF cytology response, and a median OS of <strong>13.5 months</strong>."
      }
    ],
    keyTerms: ["Oncogene Addiction", "EGFR T790M", "CDC (Complement-Dependent Cytotoxicity)", "ADCC (Antibody-Dependent Cellular Cytotoxicity)", "Antibody-Drug Conjugate (ADC)", "Vascular Normalization"],
    quiz: [
      {
        q: "How does ADCC differ mechanistically from CDC?",
        opts: [
          "ADCC requires C1q and forms the Membrane-Attack Complex (MAC)",
          "ADCC is complement-independent: NK cells bind the mAb Fc region and release perforin and granzymes",
          "CDC is mediated by NK cells without antibodies",
          "ADCC only occurs with oral small-molecule -nib inhibitors"
        ],
        ans: 1,
        exp: "CDC uses C1q binding to Fc → complement cascade → MAC; ADCC is complement-independent and mediated by NK cells releasing perforin/granzymes."
      },
      {
        q: "How does the secondary EGFR T790M mutation cause resistance to 1st/2nd-generation EGFR-TKIs?",
        opts: [
          "It deletes the extracellular HER2 dimerization domain",
          "It increases kinase affinity for ATP over 1st/2nd-gen inhibitors (overcome by 3rd-gen Osimertinib)",
          "It induces P-gp efflux in the kidney",
          "It activates C1q complement lysis"
        ],
        ans: 1,
        exp: "EGFR T790M increases ATP-binding affinity in the catalytic cleft, outcompeting gefitinib/erlotinib; 3rd-gen Osimertinib overcomes T790M."
      },
      {
        q: "According to the Vascular Normalization Hypothesis, how does properly timed Bevacizumab improve chemotherapy and radiotherapy?",
        opts: [
          "By completely shutting down all tumor blood flow to starve oxygen",
          "By pruning leaky vessels to reduce IFP and restore blood flow/oxygenation within a normalization window",
          "By increasing interstitial fluid pressure above 50 mmHg",
          "By converting monoclonal antibodies into small molecules"
        ],
        ans: 1,
        exp: "Within the normalization window, anti-VEGF lowers IFP and improves perfusion/oxygenation, boosting both chemo penetration and radiosensitivity."
      }
    ],
    flashcards: [
      { front: "Name the 4 Mechanisms of Action (MoA) of monoclonal antibodies (-mab).", back: "(1) Inhibition of dimerization/activation, (2) CDC (C1q → MAC), (3) ADCC (NK perforin/granzymes), (4) Internalization & apoptosis (including ADCs)." },
      { front: "Why does Erlotinib achieve higher CSF concentrations than Gefitinib?", back: "Erlotinib has lower plasma protein binding (93% vs. 97% for Gefitinib), leaving a larger unbound fraction to cross the BBB." },
      { front: "What is the CSF/serum ratio of monoclonal antibodies across intact BBB vs. post-WBRT vs. LMC?", back: "Intact BBB = 0.002 (0.2%) → post-WBRT = 0.013 → LMC(+) = 0.020." }
    ]
  },

  // =========================================================================
  // PART II - MODULE 9: microRNA & EXTRACELLULAR VESICLES (EVs)
  // =========================================================================
  {
    id: "chemo-4",
    part: "chemo",
    partLabel: "Part II · miRNA & EVs",
    navTitle: "9. microRNA & Extracellular Vesicles",
    title: "microRNA Biology, Extracellular Vesicles (EVs) & Chemo-Resistance Transfer",
    subtitle: "miRNA biogenesis (Drosha/Dicer/Ago2), seed region, lin-4 & let-7, CSF profiling & normalization challenges, 4 EV subtypes, EV uptake/CD47, and miR-21 EV transfer of MTX resistance.",
    source: "Chemo4.pdf (88 slides) · Summary pp. 18–20",
    takeHome: [
      "<strong>microRNA:</strong> Enough miRs exist for disease profiling, but <strong>normalization is problematic</strong>; each miR is <strong>multi-targeted</strong> (tens of genes) and can act in <strong>different directions according to cell condition</strong>.",
      "<strong>Extracellular Vesicles (EVs):</strong> Mediate <strong>cell-to-cell communication</strong> and <strong>phenotype change of recipient cells</strong>; exhibit <strong>vague dose-response relations</strong>, specific <strong>molecular sorting</strong>, and potential <strong>EV tropism</strong>.",
      "<strong>Key Visual Anchors:</strong> Cell division timing via <strong><code>lin-4</code> &amp; <code>let-7</code></strong> miRNAs; <strong>Extracellular vesicles in CSF</strong> as liquid biopsy &amp; functional resistance vectors."
    ],
    mindmap: {
      label: "Chemo 4: miRNA & EVs",
      children: [
        {
          label: "microRNA Biogenesis & Action",
          children: [
            { label: "2006 Nobel (Fire & Mello): RNAi; lin-4 & let-7 timing" },
            { label: "Pol II (pri-miR) → Drosha-DGCR8 (pre-miR) → Exportin-5" },
            { label: "Dicer-TRBP (mature) → Ago2-miRISC" },
            { label: "Seed Region (bases 2–8, 5' end): perfect=cleave, imperfect=repress" }
          ]
        },
        {
          label: "CSF Profiling & Normalization",
          children: [
            { label: "Problematic normalization (age/organ/no universal HK)" },
            { label: "cel-miR-39 (spike-in); miR-191-5p (proposed CSF HK)" },
            { label: "LM vs. BM: miR-200/141 (BM), miR-21 (glioma/PCNSL/LM)" }
          ]
        },
        {
          label: "4 Extracellular Vesicle Subtypes",
          children: [
            { label: "1. Exosomes: MVB/ESCRT, tetraspanins (CD9/63/81)" },
            { label: "2. Microvesicles: 20–2,000 nm, plasma membrane budding" },
            { label: "3. RLPs: 90–100 nm, HERV-K (gag/env/rec/pol)" },
            { label: "4. Apoptotic Bodies: 500–4,000 nm, PS/Annexin V+" }
          ]
        },
        {
          label: "EV Uptake, Resistance & Therapy",
          children: [
            { label: "3 Steps: Targeting (CD47 'don't eat me') → Entry → PS fusion" },
            { label: "miR-21 EVs (A549→H460): ↓PTEN / ↑p-Akt → MTX resistance!" },
            { label: "Tx: miRNA mimics, antagomirs/sponges, LNA/PNA, CRY2-CIBN" }
          ]
        }
      ]
    },
    sections: [
      {
        heading: "1. microRNA Biogenesis, Seed Region & Profiling Challenges",
        html: `
          <p><span class="term" data-term="microRNA (miRNA) & Seed Region">microRNAs</span> are short, single-stranded, endogenous non-coding RNAs (&gt;1,000 human genes). Classic developmental miRNAs <span class="term" data-term="lin-4 & let-7"><code>lin-4</code> and <code>let-7</code></span> control cell division timing (RNAi discovered by Fire &amp; Mello, 2006 Nobel Prize).</p>
          <ol>
            <li><strong>Biogenesis (<span class="term" data-term="Drosha–DGCR8 & Dicer–TRBP">Drosha–DGCR8 &amp; Dicer–TRBP</span>):</strong> RNA Pol II transcribes <strong>pri-miRNA</strong> $\\rightarrow$ nuclear <strong>Drosha–DGCR8</strong> crops to <strong>pre-miRNA</strong> $\\rightarrow$ <strong>Exportin-5</strong> exports to cytoplasm $\\rightarrow$ <strong>Dicer–TRBP</strong> dices to mature duplex $\\rightarrow$ loads into <strong>Ago2–miRISC</strong>.</li>
            <li><strong>Seed Region (Bases 2–8 from 5' end):</strong> <strong>Perfect complementarity</strong> $\\rightarrow$ mRNA cleavage (plants); <strong>Imperfect complementarity</strong> $\\rightarrow$ translational repression / deadenylation (animals/humans).</li>
            <li><strong>Normalization Problem:</strong> Biofluid miRNA levels vary by age (infants &lt;1 yr have highest CSF diversity, $n=507$), organ, and condition with no universal endogenous housekeeping miR (<code>cel-miR-39</code> is used as exogenous spike-in; <code>miR-191-5p</code> proposed for CSF). EV fraction + optimized adaptors are required for reliable small RNA-seq.</li>
          </ol>
        `
      },
      {
        heading: "2. The 4 Extracellular Vesicle (EV) Subtypes & Uptake",
        html: `
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th><span class="term" data-term="Extracellular Vesicles (EVs)">EV Subtype</span></th><th>Size</th><th>Origin / Biogenesis</th><th>Key Markers &amp; Notes</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Exosomes</strong></td><td>Small (~30–150 nm)</td><td>Endosomal / MVB ("reverse of endocytosis", Johnstone 1985); ESCRT or ESCRT-independent</td><td>4-TM tetraspanins (CD9, CD63, CD81) — <em>no single universal marker</em></td></tr>
                <tr><td><strong>Microvesicles</strong></td><td>20–2,000 nm</td><td>Direct outward budding &amp; fission of plasma membrane</td><td>Regulated by ARF6, PLD, ERK, MLCK</td></tr>
                <tr><td><strong>Retrovirus-Like Particles (RLPs)</strong></td><td>90–100 nm</td><td>Endogenous retrovirus <strong>HERV-K</strong> (complete ORFs: <em>gag, env, rec, pol</em>)</td><td>De-repressed by radiation, chemo, stress, oncogenesis; seen in GBM &amp; PCNSL</td></tr>
                <tr><td><strong>Apoptotic Bodies</strong></td><td>500–4,000 nm</td><td>Apoptotic membrane blebbing</td><td>Cleared via <strong>Phosphatidylserine (PS / Annexin V+)</strong>, thrombospondin, C3b</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Isolation &amp; Uptake:</strong> Isolated by stepwise centrifugation + <strong>ultracentrifugation (100,000 × g)</strong>, density gradient, or immunobeads (lipoproteins can confound isolation). Uptake has 3 steps: (1) <strong>Targeting</strong> (<span class="term" data-term="CD47">CD47</span> "don't eat me" protects EVs from phagocytosis), (2) <strong>Entry</strong> (integrins), (3) <strong>Cargo delivery</strong> (PS/cholesterol membrane fusion — blocked by Annexin V).</p>
        `
      }
    ],
    examples: [
      {
        title: "Functional Proof: miR-21 EVs Transfer MTX Resistance in NSCLC LM",
        body: "High pre-treatment CSF <strong><code>miR-21-5p</code></strong> predicts poor survival in MTX-treated NSCLC LM patients (<strong>HR = 2.573</strong>). EVs from MTX-resistant A549 cells (or LM patient CSF) transferred <code>miR-21</code> to MTX-sensitive H460 cells, <strong>downregulating PTEN and upregulating p-Akt</strong> to confer MTX resistance—and this phenotype was reversed by <code>miR-21-sponge</code> EVs."
      },
      {
        title: "CSF Liquid Biopsy Signatures & Astrocyte Protection",
        body: "Prof. Gwak's 6-group CSF profiling distinguished brain metastases (<strong><code>miR-200</code> &amp; <code>miR-141</code></strong>, absent in glioma), breast/lung ca. (<strong><code>miR-10b</code></strong>), glioma/PCNSL/LM (<strong><code>miR-21</code></strong>), and PCNSL (<strong><code>miR-19</code> &amp; <code>miR-92a</code></strong>). In brain metastasis (Lung 40% &gt; Breast 20% &gt; Melanoma), co-culture with astrocytes downregulates <code>miR-786-3p</code>, elevating K-ras."
      }
    ],
    keyTerms: ["microRNA (miRNA) & Seed Region", "Drosha–DGCR8 & Dicer–TRBP", "lin-4 & let-7", "Extracellular Vesicles (EVs)", "CD47"],
    quiz: [
      {
        q: "Which sequence correctly describes canonical microRNA biogenesis?",
        opts: [
          "Dicer–TRBP (nucleus) → Exportin-5 → Drosha–DGCR8 (cytoplasm) → Ago2-miRISC",
          "RNA Pol II (pri-miRNA) → Drosha–DGCR8 (pre-miRNA) → Exportin-5 → Dicer–TRBP (mature) → Ago2-miRISC",
          "Ago2 (nucleus) → HERV-K → Exosome → Dicer (extracellular)",
          "Reverse transcriptase → Drosha → Lysosome → miRISC"
        ],
        ans: 1,
        exp: "Drosha–DGCR8 crops pri-miRNA to pre-miRNA in the nucleus; Exportin-5 exports it; Dicer–TRBP dices it in the cytoplasm for Ago2-miRISC loading."
      },
      {
        q: "Which nucleotides of a mature miRNA form the 'seed region' critical for target mRNA recognition?",
        opts: ["Bases 1–4 from the 3' end", "Bases 2–8 from the 5' end", "Bases 15–22 from the 5' end", "The poly-A tail"],
        ans: 1,
        exp: "Bases 2–8 from the 5' end form the seed region. Imperfect pairing (typical in humans) causes translational repression/deadenylation."
      },
      {
        q: "How did EVs from MTX-resistant A549 cells or LM patient CSF induce MTX resistance in sensitive H460 cells?",
        opts: [
          "By transferring miR-21, which downregulated PTEN and upregulated p-Akt",
          "By cleaving MTX directly with β-lactamase",
          "By blocking Exportin-5",
          "By expressing MHC Class II"
        ],
        ans: 0,
        exp: "miR-21-5p EVs downregulated PTEN and activated p-Akt in recipient H460 cells, conferring MTX resistance (reversible by miR-21-sponge EVs)."
      }
    ],
    flashcards: [
      { front: "Why is miRNA normalization problematic in biofluids like CSF?", back: "Expression varies by organ, age, gender, and cell condition with no universal endogenous housekeeping miRNA (exogenous cel-miR-39 spike-in or EV-number normalization is used)." },
      { front: "What are the 4 subtypes of Extracellular Vesicles (EVs)?", back: "(1) Exosomes (MVB/endosomal), (2) Microvesicles (20–2,000 nm, plasma membrane budding), (3) RLPs (90–100 nm, HERV-K), (4) Apoptotic bodies (500–4,000 nm, PS+)." },
      { front: "What is the role of CD47 on extracellular vesicles?", back: "CD47 is an integrin-associated 'don't eat me' protein that protects EVs from macrophage phagocytosis and prolongs circulation time." }
    ]
  }
);
