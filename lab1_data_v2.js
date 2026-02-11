/* Lab 1 Data — THE GENOME PROTOCOL (Full / Deep)
   121 steps across 10 Acts.
   Loaded by index_lab1.html runtime.
*/
window.LAB1 = [
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `NUCLEOTIDE PARTS`,
  txt: `A nucleotide = sugar + phosphate + nitrogenous base. DNA uses deoxyribose (2′ H); RNA uses ribose (2′ OH).`,
  q: `Which component distinguishes DNA from RNA at the sugar level?`,
  opts: ["Phosphate group", "Deoxyribose vs ribose", "Nitrogenous base", "Hydrogen bond"],
  ans: 1,
  why: `DNA has deoxyribose; RNA has ribose (2′ OH).`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `PURINES VS PYRIMIDINES`,
  txt: `Purines (A,G) are double‑ring; pyrimidines (C,T,U) are single‑ring. Structure influences pairing width.`,
  q: `Which bases are purines?`,
  opts: ["A and G", "C and T", "A and C", "G and T"],
  ans: 0,
  why: `A and G are purines; C,T,U are pyrimidines.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `BASE PAIRING RULES`,
  txt: `Complementary pairing: A–T (2 H‑bonds) and C–G (3 H‑bonds). This stabilizes the helix and guides copying.`,
  q: `Which pairing has THREE hydrogen bonds?`,
  opts: ["A–T", "C–G", "A–U", "T–U"],
  ans: 1,
  why: `C–G uses three hydrogen bonds; A–T uses two.`,
  mission: {"type": "match", "prompt": "Mission: Match each base pair to its H‑bond count.", "pairs": [["A–T", "2"], ["C–G", "3"]]},
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `POLARITY 5′→3′`,
  txt: `Nucleic acids have directionality. Phosphodiester bonds link the 3′ OH of one nucleotide to the 5′ phosphate of the next.`,
  q: `DNA polymerases add nucleotides to which end?`,
  opts: ["5′ end", "3′ end", "Either end", "Only to RNA primers"],
  ans: 1,
  why: `Polymerases extend the 3′ end by adding to the 3′ OH.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `COMPLEMENTARITY AS INFORMATION`,
  txt: `The sequence of bases is the information; complementarity provides a rule-set to reliably copy that information.`,
  q: `What is the primary reason base pairing is biologically powerful?`,
  opts: ["It makes DNA heavier", "It encodes information", "It enables accurate copying", "It prevents mutation"],
  ans: 2,
  why: `Complementary pairing enables accurate templated copying of information.`,
  anim: ()=>VIZ.gene()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `DNA VS RNA BASE SET`,
  txt: `DNA uses thymine (T) while RNA uses uracil (U). This helps cells distinguish long-term storage from transient messages.`,
  q: `Which base is found in RNA but NOT DNA?`,
  opts: ["Thymine", "Uracil", "Cytosine", "Guanine"],
  ans: 1,
  why: `Uracil is in RNA; thymine is in DNA.`,
  mission: {"type": "order", "prompt": "Mission: Put these in the correct order for a DNA nucleotide.", "items": ["Base", "Sugar", "Phosphate"], "answer": [1, 2, 0]},
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `CHARGES AND BACKBONE`,
  txt: `The sugar‑phosphate backbone is negatively charged. This affects DNA–protein interactions and requires ions for stabilization.`,
  q: `Which part of DNA carries most of the negative charge?`,
  opts: ["Bases", "Hydrogen bonds", "Phosphate groups", "Deoxyribose sugars"],
  ans: 2,
  why: `Phosphate groups carry negative charges along the backbone.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `HYDROGEN VS COVALENT`,
  txt: `Hydrogen bonds hold base pairs together; covalent phosphodiester bonds hold each strand together.`,
  q: `Which bond type forms the DNA backbone?`,
  opts: ["Hydrogen bonds", "Ionic bonds", "Phosphodiester covalent bonds", "Peptide bonds"],
  ans: 2,
  why: `The backbone is covalently linked by phosphodiester bonds.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `ANTIPARALLEL STRANDS`,
  txt: `One strand runs 5′→3′ while the other runs 3′→5′. This antiparallel orientation is essential for replication mechanics.`,
  q: `Antiparallel means:`,
  opts: ["Both strands run 5′→3′", "Both strands run 3′→5′", "Strands run in opposite directions", "Bases pair randomly"],
  ans: 2,
  why: `Strands run in opposite directions (5′→3′ vs 3′→5′).`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `SEQUENCE DEFINES FUNCTION`,
  txt: `Even a single base change can alter a codon, a regulatory site, or protein structure—depending on context.`,
  q: `A single-base substitution is best described as:`,
  opts: ["A chromosomal translocation", "A point mutation", "Polyploidy", "A frameshift"],
  ans: 1,
  why: `A single-base change is a point mutation.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `GENE AS A FUNCTIONAL UNIT`,
  txt: `A gene is a DNA sequence that is transcribed to produce a functional RNA (often encoding a protein).`,
  q: `Which statement is most accurate?`,
  opts: ["Genes are always proteins", "Genes are DNA sequences transcribed into RNA", "Genes are organelles", "Genes are only in bacteria"],
  ans: 1,
  why: `Genes are DNA sequences that are transcribed into RNA.`,
  anim: ()=>VIZ.gene()
}
,
{
  act: `ACT I — MOLECULAR PRIMITIVES`,
  event: `GENOME DEFINITION`,
  txt: `The genome = all genetic material in a cell/organism (nuclear + mitochondrial DNA in humans).`,
  q: `The genome refers to:`,
  opts: ["Only coding genes", "Only nuclear DNA", "All genetic material", "Only chromosomes 1–22"],
  ans: 2,
  why: `The genome includes all genetic material.`,
  anim: ()=>VIZ.gene()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `DOUBLE HELIX PURPOSE`,
  txt: `The double helix protects bases inside while exposing the backbone for protein interactions; grooves allow sequence reading.`,
  q: `Why are the bases positioned toward the interior of the helix?`,
  opts: ["To increase charge", "To protect and stack bases", "To bind water", "To prevent transcription"],
  ans: 1,
  why: `Base stacking and interior positioning stabilize and protect the sequence.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `MAJOR VS MINOR GROOVE`,
  txt: `Grooves create distinct chemical patterns that proteins recognize without unzipping the helix.`,
  q: `Proteins often read DNA sequence by recognizing:`,
  opts: ["Only the backbone", "Groove chemical patterns", "Hydrogen bonds directly", "RNA primers"],
  ans: 1,
  why: `Proteins commonly recognize patterns in the major/minor grooves.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `MELTING AND ANNEALING`,
  txt: `Heating disrupts H-bonds → strands separate (melting). Cooling allows re‑pairing (annealing).`,
  q: `Which process best describes strands re‑pairing after cooling?`,
  opts: ["Denaturation", "Annealing", "Translation", "Ligating"],
  ans: 1,
  why: `Annealing is strands re‑pairing by complementarity.`,
  mission: {"type": "order", "prompt": "Mission: Put the PCR-like events in order at a high level.", "items": ["Denature strands", "Anneal primers/strands", "Extend new DNA"], "answer": [0, 1, 2]},
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `GC CONTENT`,
  txt: `GC-rich DNA melts at higher temperatures because C–G base pairs have more H-bonds and stronger stacking.`,
  q: `All else equal, higher GC content makes DNA:`,
  opts: ["Melt at lower temperature", "Melt at higher temperature", "Uncharged", "Unable to replicate"],
  ans: 1,
  why: `GC-rich regions require more energy to separate.`,
  anim: ()=>VIZ.dna()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `SUPERCOILING CONCEPT`,
  txt: `DNA can be overwound/underwound. Cells manage torsional stress during replication/transcription.`,
  q: `Which enzyme relieves torsional strain by cutting/rejoining DNA?`,
  opts: ["Helicase", "Ligase", "Topoisomerase", "Primase"],
  ans: 2,
  why: `Topoisomerases manage supercoiling by transient breaks.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `PACKAGING PROBLEM`,
  txt: `~2 meters of DNA must fit in a nucleus ~10 µm wide. Packaging is hierarchical and regulated.`,
  q: `DNA packaging primarily solves which problem?`,
  opts: ["Protein synthesis", "Space and organization", "ATP production", "Membrane transport"],
  ans: 1,
  why: `Packaging compacts DNA and organizes access.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `COVALENT CONTINUITY`,
  txt: `Each strand is covalently continuous along its backbone; this is why fragments must be ligated on lagging strand.`,
  q: `Which enzyme seals nicks in the sugar‑phosphate backbone?`,
  opts: ["DNA ligase", "Helicase", "RNA polymerase", "Spindle fibers"],
  ans: 0,
  why: `DNA ligase seals backbone nicks by forming phosphodiester bonds.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `TEMPLATE LOGIC`,
  txt: `Because pairing is rule-based, one strand can serve as the template to rebuild its complement.`,
  q: `A template strand is best described as:`,
  opts: ["A protein that copies DNA", "A strand used to determine complementary sequence", "A histone tail", "A ribosome subunit"],
  ans: 1,
  why: `A template strand guides complementary nucleotide addition.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `SEMICONSERVATIVE REPLICATION`,
  txt: `Each daughter DNA molecule retains one parental strand and synthesizes one new strand.`,
  q: `Semiconservative replication means:`,
  opts: ["Both strands are new", "Both strands are old", "One old + one new strand per daughter helix", "DNA is copied without enzymes"],
  ans: 2,
  why: `Each new helix has one old and one newly synthesized strand.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `URACIL IN DNA IS A PROBLEM`,
  txt: `Uracil in DNA often signals damage/deamination; repair systems recognize it.`,
  q: `Finding uracil in DNA is most consistent with:`,
  opts: ["Normal base composition", "DNA damage or misincorporation", "Telomere shortening", "Crossing over"],
  ans: 1,
  why: `Uracil in DNA usually indicates damage/misincorporation and triggers repair.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `CHARGED BACKBONE IMPLICATION`,
  txt: `Negative backbone means DNA binds positively charged proteins (histones) and requires counterions (Mg2+, Na+).`,
  q: `Histones bind DNA largely because histones are:`,
  opts: ["Negatively charged", "Positively charged", "Hydrophobic only", "Enzymes that synthesize DNA"],
  ans: 1,
  why: `Histones are positively charged (basic), binding the negative backbone.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT II — DNA ARCHITECTURE`,
  event: `INFORMATION ACCESS VS STORAGE`,
  txt: `Cells balance compaction with accessibility: tight packing reduces transcription; open chromatin increases access.`,
  q: `More transcriptionally active DNA is generally:`,
  opts: ["More condensed heterochromatin", "More open euchromatin", "Absent from nucleus", "Only mitochondrial"],
  ans: 1,
  why: `Euchromatin is relatively open and transcriptionally active.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `NUCLEOSOME CORE`,
  txt: `Nucleosomes are DNA wrapped around histone proteins; they are the fundamental repeating unit of chromatin.`,
  q: `A nucleosome is best described as:`,
  opts: ["DNA wrapped around histones", "RNA wrapped around proteins", "Two sister chromatids", "A spindle microtubule"],
  ans: 0,
  why: `A nucleosome is DNA wrapped around histones.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `HISTONE TAILS`,
  txt: `Histone tails can be modified (acetylation, methylation) to influence chromatin openness and gene expression.`,
  q: `Histone acetylation generally makes chromatin:`,
  opts: ["More condensed", "More open", "Unable to replicate", "Converted to RNA"],
  ans: 1,
  why: `Acetylation reduces positive charge interactions → more open chromatin.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `EUCHROMATIN VS HETEROCHROMATIN`,
  txt: `Euchromatin = open/active; heterochromatin = condensed/silent (often structural regions).`,
  q: `Which is more transcriptionally active?`,
  opts: ["Heterochromatin", "Euchromatin", "Centromere only", "Telomere only"],
  ans: 1,
  why: `Euchromatin is generally more active.`,
  mission: {"type": "match", "prompt": "Mission: Match chromatin type to its typical state.", "pairs": [["Euchromatin", "Open/active"], ["Heterochromatin", "Condensed/silent"]]},
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `CHROMOSOME COMPONENTS`,
  txt: `A replicated chromosome has two sister chromatids joined at a centromere; telomeres cap the ends.`,
  q: `Sister chromatids are:`,
  opts: ["Homologous chromosomes", "Identical copies joined after S phase", "Randomly paired chromosomes", "Only found in gametes"],
  ans: 1,
  why: `Sister chromatids are identical copies made in S phase.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `CENTROMERE FUNCTION`,
  txt: `The centromere is a specialized region where kinetochore forms for spindle attachment.`,
  q: `The centromere is important because it:`,
  opts: ["Synthesizes ATP", "Provides spindle attachment site", "Creates RNA primers", "Forms nuclear pores"],
  ans: 1,
  why: `Centromeres (kinetochores) attach to spindle microtubules.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `TELOMERE ROLE`,
  txt: `Telomeres protect chromosome ends from being recognized as breaks and reduce end‑replication loss.`,
  q: `Telomeres primarily:`,
  opts: ["Encode enzymes", "Protect chromosome ends", "Attach chromosomes to ribosomes", "Cause crossing over"],
  ans: 1,
  why: `Telomeres protect ends and help solve end replication issues.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `PLOIDY TERMS`,
  txt: `Humans are diploid (2n) in somatic cells; gametes are haploid (n). Ploidy refers to sets of chromosomes.`,
  q: `A haploid cell has:`,
  opts: ["Two sets of chromosomes", "One set of chromosomes", "No DNA", "Twice the DNA content of diploid"],
  ans: 1,
  why: `Haploid means one set of chromosomes.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `HOMOLOGS VS SISTERS`,
  txt: `Homologous chromosomes are similar pairs (one from each parent). Sister chromatids are identical copies of one chromosome.`,
  q: `Crossing over occurs between:`,
  opts: ["Sister chromatids in mitosis", "Homologous chromosomes in meiosis I", "Random chromosomes in G1", "RNA and DNA"],
  ans: 1,
  why: `Crossing over is between homologs during meiosis I.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `KARYOTYPE CONCEPT`,
  txt: `A karyotype is an ordered display of chromosomes (size, banding, centromere position).`,
  q: `A karyotype is mainly used to detect:`,
  opts: ["Protein mutations", "Chromosomal abnormalities", "Blood type", "RNA splicing errors"],
  ans: 1,
  why: `Karyotypes detect chromosomal number/structure abnormalities.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `DNA CONTENT VS CHROMOSOME NUMBER`,
  txt: `After S phase: DNA content doubles, but chromosome number (counted by centromeres) stays the same until chromatids separate.`,
  q: `After S phase in a diploid cell, chromosome number is:`,
  opts: ["Doubled", "Halved", "Unchanged", "Zero"],
  ans: 2,
  why: `Chromosome number stays the same; DNA content doubles.`,
  anim: ()=>VIZ.timeline("S")
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `CONDENSATION DURING M PHASE`,
  txt: `Chromosomes condense during prophase so they can be accurately segregated.`,
  q: `Condensed chromosomes are most visible during:`,
  opts: ["Interphase", "Metaphase", "G1", "Cytokinesis only"],
  ans: 1,
  why: `Chromosomes are maximally condensed at metaphase.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT III — CHROMATIN & CHROMOSOMES`,
  event: `CHROMATIN AS REGULATED ACCESS`,
  txt: `Chromatin isn’t just packaging—it’s regulation: the same DNA can be accessible or hidden depending on cell needs.`,
  q: `Which concept best explains tissue-specific gene expression?`,
  opts: ["Different genomes in tissues", "Regulated chromatin accessibility", "Random transcription always", "DNA only exists in neurons"],
  ans: 1,
  why: `Tissue-specific expression depends heavily on regulated accessibility.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `CELL CYCLE OVERVIEW`,
  txt: `Interphase = G1 + S + G2; M phase = mitosis + cytokinesis.`,
  q: `DNA replication occurs in which phase?`,
  opts: ["G1", "S", "G2", "M"],
  ans: 1,
  why: `Replication occurs during S phase.`,
  anim: ()=>VIZ.timeline("S")
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `G1 CHECKPOINT`,
  txt: `G1 checkpoint asks: is DNA intact and environment favorable before committing to S phase?`,
  q: `The G1 checkpoint primarily checks for:`,
  opts: ["Proper spindle attachment", "DNA damage and growth signals", "tRNA availability", "Crossing over"],
  ans: 1,
  why: `G1 checkpoint checks damage and readiness before S.`,
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `G2 CHECKPOINT`,
  txt: `G2 checkpoint verifies replication completion and repairs before mitosis begins.`,
  q: `The G2 checkpoint mainly verifies:`,
  opts: ["Chromosome condensation", "Replication completion and DNA integrity", "Telomere length", "Ribosome assembly"],
  ans: 1,
  why: `G2 checks replication completion/integrity.`,
  mission: {"type": "match", "prompt": "Mission: Match checkpoint to its main focus.", "pairs": [["G1", "Damage + growth readiness"], ["G2", "Replication complete"], ["M", "Spindle attachment"]]},
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `M CHECKPOINT`,
  txt: `M (spindle) checkpoint ensures all kinetochores are attached before anaphase.`,
  q: `Which checkpoint prevents anaphase until all chromosomes attach?`,
  opts: ["G1", "S", "M", "G2"],
  ans: 2,
  why: `The spindle checkpoint (M) blocks anaphase until attachment.`,
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `CYCLINS/CDKs IDEA`,
  txt: `Cyclins activate CDKs to push the cell forward; levels rise/fall to control timing.`,
  q: `Cyclins are best described as:`,
  opts: ["DNA enzymes", "Regulatory proteins that activate CDKs", "Membrane lipids", "Chromosome ends"],
  ans: 1,
  why: `Cyclins regulate CDKs to time cell cycle transitions.`,
  anim: ()=>VIZ.timeline("G1")
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `DNA CONTENT TRACKING`,
  txt: `Track: diploid somatic cell starts 2n; DNA content doubles in S; segregation happens in M.`,
  q: `Right after S phase, sister chromatids are:`,
  opts: ["Absent", "Formed and identical", "Separated into daughter cells", "Only in gametes"],
  ans: 1,
  why: `S phase creates sister chromatids (identical copies).`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `MITOSIS PURPOSE`,
  txt: `Mitosis produces two genetically identical daughter cells for growth and repair.`,
  q: `Mitosis is most directly used for:`,
  opts: ["Producing gametes", "Producing identical somatic cells", "Generating genetic diversity", "Making RNA"],
  ans: 1,
  why: `Mitosis makes identical somatic daughter cells.`,
  anim: ()=>VIZ.mitosis()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `MEIOSIS PURPOSE`,
  txt: `Meiosis produces haploid gametes and introduces variation via recombination and assortment.`,
  q: `Meiosis differs from mitosis because meiosis:`,
  opts: ["Has one division", "Produces identical cells", "Produces haploid cells and variation", "Occurs in all tissues"],
  ans: 2,
  why: `Meiosis produces haploid gametes and variation.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `APOPTOSIS VS ARREST`,
  txt: `If damage is severe, cells may arrest for repair or undergo apoptosis to protect the organism.`,
  q: `A major purpose of checkpoints is to:`,
  opts: ["Speed division", "Prevent propagation of damaged DNA", "Increase mutation rate", "Stop transcription permanently"],
  ans: 1,
  why: `Checkpoints prevent damaged DNA from being passed on.`,
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `CANCER CONNECTION`,
  txt: `Loss of checkpoint control can allow uncontrolled proliferation and accumulation of mutations.`,
  q: `Checkpoint failure most directly increases risk of:`,
  opts: ["Dehydration", "Cancer", "Anemia", "Hypertension"],
  ans: 1,
  why: `Checkpoint failure increases cancer risk.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `CELL CYCLE MISSION: PHASE ORDER`,
  txt: `Cells follow a consistent order: G1 → S → G2 → M.`,
  q: `What is the correct order of phases?`,
  opts: ["S → G2 → G1 → M", "G1 → S → G2 → M", "G2 → S → G1 → M", "M → G1 → G2 → S"],
  ans: 1,
  why: `Correct order is G1 → S → G2 → M.`,
  mission: {"type": "order", "prompt": "Mission: Put the cell cycle phases in order.", "items": ["G1", "S", "G2", "M"], "answer": [0, 1, 2, 3]},
  anim: ()=>VIZ.timeline("M")
}
,
{
  act: `ACT IV — CELL CYCLE CONTROL`,
  event: `MITOTIC INDEX`,
  txt: `Mitotic index = proportion of cells in mitosis; high in rapidly dividing tissues.`,
  q: `A high mitotic index indicates:`,
  opts: ["Many cells in G0", "Many cells in M phase", "No DNA replication", "Low proliferation"],
  ans: 1,
  why: `High mitotic index means many cells are in mitosis.`,
  anim: ()=>VIZ.timeline("M")
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `REPLICATION FORK`,
  txt: `Replication creates forks where helicase unwinds DNA and polymerases synthesize new strands.`,
  q: `Which enzyme unwinds the double helix?`,
  opts: ["Ligase", "Helicase", "Primase", "Ribosome"],
  ans: 1,
  why: `Helicase unwinds DNA at the fork.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `PRIMER REQUIREMENT`,
  txt: `DNA polymerase needs a free 3′ OH; primase lays down short RNA primers to start synthesis.`,
  q: `Why is a primer required?`,
  opts: ["To add hydrogen bonds", "To provide a 3′ OH start point", "To stop replication", "To form chromosomes"],
  ans: 1,
  why: `Polymerase needs a 3′ OH provided by a primer.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `LEADING VS LAGGING`,
  txt: `Leading strand is synthesized continuously; lagging strand is synthesized in Okazaki fragments.`,
  q: `Okazaki fragments occur on the:`,
  opts: ["Leading strand", "Lagging strand", "Template strand only", "RNA strand only"],
  ans: 1,
  why: `Okazaki fragments form on lagging strand.`,
  mission: {"type": "match", "prompt": "Mission: Match strand type to synthesis pattern.", "pairs": [["Leading", "Continuous"], ["Lagging", "Fragments (Okazaki)"]]},
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `DNA POL DIRECTION`,
  txt: `Polymerases synthesize 5′→3′ while reading template 3′→5′.`,
  q: `DNA polymerase reads the template strand:`,
  opts: ["5′→3′", "3′→5′", "Either direction", "Only in G2"],
  ans: 1,
  why: `Polymerase reads 3′→5′ to synthesize 5′→3′.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `PROOFREADING`,
  txt: `Many polymerases proofread via 3′→5′ exonuclease activity, lowering mutation rate.`,
  q: `Proofreading primarily reduces:`,
  opts: ["Spindle errors", "Point mutations from mispairing", "Crossing over", "Chromosome number"],
  ans: 1,
  why: `Proofreading corrects misincorporated bases.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `LIGASE ROLE`,
  txt: `Ligase seals nicks between fragments to make a continuous strand.`,
  q: `Ligase forms which bond?`,
  opts: ["Hydrogen bond", "Phosphodiester bond", "Peptide bond", "Glycosidic bond"],
  ans: 1,
  why: `Ligase forms phosphodiester bonds in backbone.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `TOPOISOMERASE`,
  txt: `Topoisomerases relieve supercoiling ahead of forks; inhibitors can cause DNA damage.`,
  q: `Topoisomerase inhibition tends to cause:`,
  opts: ["Less torsion", "More torsional stress and breaks", "Faster transcription", "Less replication"],
  ans: 1,
  why: `Without topo activity, torsion accumulates and strands can break.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `ORIGINS OF REPLICATION`,
  txt: `Eukaryotes use many origins to replicate large genomes efficiently.`,
  q: `Multiple origins are needed because:`,
  opts: ["DNA is unstable", "Genomes are large", "Cells lack helicase", "Chromosomes are circular"],
  ans: 1,
  why: `Large genomes require many origins for timely replication.`,
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `TELomere REPLICATION PROBLEM`,
  txt: `Linear chromosomes have an end-replication problem; telomerase extends ends in certain cells.`,
  q: `Telomerase is:`,
  opts: ["A DNA ligase", "A reverse transcriptase", "A helicase", "A histone"],
  ans: 1,
  why: `Telomerase uses an RNA template to extend DNA ends (reverse transcriptase).`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `S PHASE CONTEXT`,
  txt: `Replication occurs once per cell cycle in S phase to prevent over-replication.`,
  q: `Replication occurs during:`,
  opts: ["G1", "S", "G2", "M"],
  ans: 1,
  why: `DNA replication occurs in S phase.`,
  anim: ()=>VIZ.timeline("S")
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `REPLICATION MISSION: FORK LABELS`,
  txt: `Fork logic: helicase opens; primase primes; polymerase extends; ligase seals.`,
  q: `Which enzyme lays RNA primers?`,
  opts: ["Helicase", "Primase", "Ligase", "Topoisomerase"],
  ans: 1,
  why: `Primase lays RNA primers.`,
  mission: {"type": "order", "prompt": "Mission: Order the main events at a replication fork.", "items": ["Unwind (helicase)", "Prime (primase)", "Extend (DNA pol)", "Seal (ligase)"], "answer": [0, 1, 2, 3]},
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT V — REPLICATION MECHANICS`,
  event: `MUTATION SOURCE`,
  txt: `Replication errors that escape proofreading become mutations.`,
  q: `A replication error that becomes permanent is fixed by:`,
  opts: ["Transcription", "Replication in next cycle", "Nondisjunction", "Mitosis alone"],
  ans: 1,
  why: `A mismatch becomes permanent after the next replication round if not repaired.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `PROPHASE`,
  txt: `Chromatin condenses; spindle begins forming; centrosomes migrate.`,
  q: `A key event of prophase is:`,
  opts: ["Homolog pairing", "Chromosome condensation", "Cytokinesis", "Crossing over"],
  ans: 1,
  why: `Prophase features condensation and spindle formation.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `PROMETAPHASE`,
  txt: `Nuclear envelope breaks down; microtubules attach to kinetochores.`,
  q: `Kinetochore attachment begins in:`,
  opts: ["G1", "Prometaphase", "Telophase", "S phase"],
  ans: 1,
  why: `Prometaphase enables spindle access to kinetochores.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `METAPHASE`,
  txt: `Chromosomes align at metaphase plate; tension indicates proper attachment.`,
  q: `Chromosomes line up at the:`,
  opts: ["Nucleolus", "Metaphase plate", "Centrosome", "Golgi"],
  ans: 1,
  why: `Alignment occurs at metaphase plate.`,
  mission: {"type": "order", "prompt": "Mission: Put mitosis phases in order.", "items": ["Prophase", "Metaphase", "Anaphase", "Telophase"], "answer": [0, 1, 2, 3]},
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `ANAPHASE`,
  txt: `Sister chromatids separate and move to opposite poles.`,
  q: `What separates at anaphase of mitosis?`,
  opts: ["Homologs", "Sister chromatids", "DNA strands", "Centrioles"],
  ans: 1,
  why: `Sister chromatids separate in mitosis anaphase.`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `TELOPHASE`,
  txt: `Nuclear envelopes reform; chromosomes decondense.`,
  q: `A hallmark of telophase is:`,
  opts: ["Chromosome alignment", "Nuclear reformation", "Crossing over", "DNA replication"],
  ans: 1,
  why: `Telophase reforms nuclei and decondenses chromosomes.`,
  anim: ()=>VIZ.mitosis()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `CYTOKINESIS`,
  txt: `Cytoplasm divides (cleavage furrow in animals; cell plate in plants).`,
  q: `Cytokinesis is:`,
  opts: ["DNA replication", "Division of cytoplasm", "Spindle attachment", "Crossing over"],
  ans: 1,
  why: `Cytokinesis divides cytoplasm to form two cells.`,
  anim: ()=>VIZ.mitosis()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `MITOSIS OUTCOME`,
  txt: `Mitosis yields two genetically identical diploid daughter cells (from a diploid parent).`,
  q: `Mitosis in a diploid somatic cell produces:`,
  opts: ["Two haploid cells", "Two diploid identical cells", "Four haploid cells", "One diploid cell"],
  ans: 1,
  why: `Two identical diploid cells.`,
  anim: ()=>VIZ.mitosis()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `CHROMOSOME NUMBER`,
  txt: `Chromosome number is conserved in mitosis.`,
  q: `Mitosis primarily maintains:`,
  opts: ["Ploidy", "Mutation rate", "Crossing over", "Gamete formation"],
  ans: 0,
  why: `Mitosis maintains ploidy (chromosome set number).`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `SPINDLE CHECKPOINT ROLE`,
  txt: `Spindle checkpoint prevents anaphase until all kinetochores are properly attached.`,
  q: `The spindle checkpoint prevents:`,
  opts: ["DNA replication", "Premature chromatid separation", "Transcription", "Telomerase activity"],
  ans: 1,
  why: `It prevents premature anaphase/chromatid separation.`,
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `MITOSIS ERROR: NONDISJUNCTION`,
  txt: `If sister chromatids fail to separate, nondisjunction can create aneuploid daughter cells.`,
  q: `Mitosis nondisjunction most directly causes:`,
  opts: ["Frameshift mutation", "Aneuploidy in daughter cells", "Crossing over", "Less DNA synthesis"],
  ans: 1,
  why: `Nondisjunction causes aneuploid daughter cells.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `MITOSIS MISSION: WHAT SEPARATES?`,
  txt: `In mitosis anaphase, sister chromatids separate (not homologs).`,
  q: `During mitotic anaphase, what separates?`,
  opts: ["Homologous chromosomes", "Sister chromatids", "RNA strands", "Nucleosomes"],
  ans: 1,
  why: `Sister chromatids separate in mitotic anaphase.`,
  mission: {"type": "match", "prompt": "Mission: Match division type to what separates.", "pairs": [["Mitosis", "Sister chromatids"], ["Meiosis I", "Homologs"], ["Meiosis II", "Sister chromatids"]]},
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VI — MITOSIS: ACCURATE SEGREGATION`,
  event: `GENETIC IDENTITY`,
  txt: `Because there is no homolog pairing/crossing over, mitosis preserves genotype (barring mutations).`,
  q: `Mitosis produces genetically identical cells because:`,
  opts: ["DNA is destroyed", "No recombination between homologs occurs", "Cells are haploid", "Centromeres disappear"],
  ans: 1,
  why: `No homolog recombination is part of mitosis.`,
  anim: ()=>VIZ.mitosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `MEIOSIS OVERVIEW`,
  txt: `Meiosis has two divisions after one S phase, producing four haploid cells.`,
  q: `Meiosis produces:`,
  opts: ["Two diploid cells", "Four haploid cells", "Two haploid cells", "Four diploid cells"],
  ans: 1,
  why: `Meiosis yields four haploid products (in idealized case).`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `PROPHASE I: SYNAPSIS`,
  txt: `Homologs pair (synapsis) forming tetrads; crossing over occurs.`,
  q: `Crossing over occurs primarily during:`,
  opts: ["Prophase I", "Metaphase II", "Anaphase II", "G1"],
  ans: 0,
  why: `Crossing over occurs in prophase I.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `CROSSING OVER PURPOSE`,
  txt: `Crossing over swaps segments between homologs, increasing genetic variation.`,
  q: `Crossing over directly increases:`,
  opts: ["DNA mass", "Genetic variation", "Chromosome number", "ATP production"],
  ans: 1,
  why: `It increases variation by recombination.`,
  mission: {"type": "order", "prompt": "Mission: Order the key Meiosis I events.", "items": ["Synapsis/tetrads", "Align homolog pairs", "Separate homologs"], "answer": [0, 1, 2]},
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `INDEPENDENT ASSORTMENT`,
  txt: `Homolog pairs align independently in metaphase I, generating many combinations.`,
  q: `Independent assortment occurs at:`,
  opts: ["Metaphase I", "Anaphase I", "Metaphase II", "Telophase II"],
  ans: 0,
  why: `Independent assortment is set by metaphase I alignment.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `ANAPHASE I`,
  txt: `Homologous chromosomes separate; sister chromatids stay together.`,
  q: `In anaphase I, what separates?`,
  opts: ["Sister chromatids", "Homologous chromosomes", "DNA strands", "Centromeres split"],
  ans: 1,
  why: `Homologs separate in anaphase I.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `MEIOSIS I REDUCTION`,
  txt: `Meiosis I reduces ploidy: 2n → n (chromosome sets).`,
  q: `Meiosis I is called reductional division because:`,
  opts: ["DNA doubles", "Chromosome sets are reduced", "Sister chromatids split", "Cells die"],
  ans: 1,
  why: `Homolog separation reduces sets from 2n to n.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `MEIOSIS II`,
  txt: `Meiosis II resembles mitosis: sister chromatids separate in anaphase II.`,
  q: `Meiosis II separates:`,
  opts: ["Homologs", "Sister chromatids", "Centromeres only", "Nuclear membranes"],
  ans: 1,
  why: `Meiosis II separates sister chromatids.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `GAMETE DIVERSITY`,
  txt: `Crossing over + assortment make each gamete genetically unique.`,
  q: `Which pair of processes generates most gamete variation?`,
  opts: ["Mitosis + cytokinesis", "Crossing over + independent assortment", "Translation + transcription", "Replication + repair"],
  ans: 1,
  why: `Crossing over and independent assortment generate variation.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `NONDISJUNCTION`,
  txt: `Failure of homologs (I) or chromatids (II) to separate creates aneuploid gametes.`,
  q: `Nondisjunction in meiosis II affects:`,
  opts: ["Homolog separation", "Sister chromatid separation", "Crossing over frequency", "DNA replication"],
  ans: 1,
  why: `Meiosis II nondisjunction affects sister chromatid separation.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `ANEUPLOIDY EXAMPLE`,
  txt: `Trisomy results from an extra chromosome due to nondisjunction.`,
  q: `Trisomy means:`,
  opts: ["Three sets of chromosomes", "An extra copy of a chromosome", "Loss of one chromosome", "A point mutation"],
  ans: 1,
  why: `Trisomy is an extra chromosome copy (2n+1).`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `MEIOSIS MISSION: WHO SEPARATES WHEN?`,
  txt: `Track separation: homologs (I) then sisters (II).`,
  q: `Homologous chromosomes separate in:`,
  opts: ["Mitosis anaphase", "Meiosis I anaphase", "Meiosis II anaphase", "S phase"],
  ans: 1,
  why: `Homologs separate in anaphase I.`,
  mission: {"type": "match", "prompt": "Mission: Match phase to what separates.", "pairs": [["Anaphase I", "Homologs"], ["Anaphase II", "Sister chromatids"]]},
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VII — MEIOSIS: VARIATION & REDUCTION`,
  event: `FINAL PRODUCTS`,
  txt: `Ideal meiosis yields four haploid cells with recombined chromosomes.`,
  q: `Compared with the original diploid cell, each gamete has:`,
  opts: ["Same chromosome sets", "Half the chromosome sets", "Double the chromosome sets", "No DNA"],
  ans: 1,
  why: `Gametes are haploid: half the sets.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `CENTRAL DOGMA`,
  txt: `Information flows DNA → RNA → protein (with exceptions like reverse transcription).`,
  q: `Central dogma describes:`,
  opts: ["Protein → RNA → DNA", "DNA → RNA → protein", "DNA → protein directly", "RNA → DNA only"],
  ans: 1,
  why: `DNA is transcribed to RNA; RNA translated to protein.`,
  anim: ()=>VIZ.transcription()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `TRANSCRIPTION BASICS`,
  txt: `RNA polymerase synthesizes RNA 5′→3′ using a DNA template strand.`,
  q: `Transcription produces:`,
  opts: ["DNA", "RNA", "Protein", "Lipid"],
  ans: 1,
  why: `Transcription produces RNA.`,
  anim: ()=>VIZ.transcription()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `TEMPLATE VS CODING STRAND`,
  txt: `Template strand is read 3′→5′; coding strand matches RNA (U for T).`,
  q: `mRNA sequence matches which strand (with U for T)?`,
  opts: ["Template strand", "Coding strand", "Neither", "Histone tails"],
  ans: 1,
  why: `mRNA matches coding strand (U replaces T).`,
  mission: {"type": "match", "prompt": "Mission: Match strand role to description.", "pairs": [["Template", "Read by RNA pol"], ["Coding", "Matches mRNA (U for T)"]]},
  anim: ()=>VIZ.transcription()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `RNA PROCESSING`,
  txt: `Eukaryotic pre‑mRNA is capped, poly‑adenylated, and spliced to remove introns.`,
  q: `Which is NOT a typical eukaryotic mRNA processing step?`,
  opts: ["5′ cap", "Poly‑A tail", "Splicing", "Ribosome assembly"],
  ans: 3,
  why: `Ribosome assembly is not mRNA processing.`,
  anim: ()=>VIZ.transcription()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `INTRONS/EXONS`,
  txt: `Introns are removed; exons are joined to form mature mRNA.`,
  q: `Exons are:`,
  opts: ["Removed segments", "Kept/expressed segments", "Only in bacteria", "Only in mitochondria"],
  ans: 1,
  why: `Exons are retained in mature mRNA.`,
  anim: ()=>VIZ.transcription()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `TRANSLATION LOCATION`,
  txt: `In eukaryotes translation occurs on ribosomes in cytosol/rough ER; transcription occurs in nucleus.`,
  q: `Where does translation occur?`,
  opts: ["Nucleus", "Ribosome", "Golgi", "Centromere"],
  ans: 1,
  why: `Translation occurs on ribosomes.`,
  anim: ()=>VIZ.translation()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `CODONS`,
  txt: `mRNA is read in triplets (codons); each codon specifies an amino acid or stop signal.`,
  q: `A codon is:`,
  opts: ["A DNA repair enzyme", "A 3‑base mRNA unit", "A protein domain", "A chromosome end"],
  ans: 1,
  why: `A codon is a 3-base mRNA unit.`,
  anim: ()=>VIZ.translation()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `START/STOP`,
  txt: `Start codon is usually AUG; stop codons terminate translation.`,
  q: `Which codon is a common START codon?`,
  opts: ["UAA", "AUG", "UGA", "UAG"],
  ans: 1,
  why: `AUG commonly serves as start codon.`,
  anim: ()=>VIZ.translation()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `tRNA ROLE`,
  txt: `tRNA brings amino acids and pairs its anticodon with mRNA codons.`,
  q: `tRNA interacts with mRNA via:`,
  opts: ["Phosphodiester bonds", "Anticodon–codon pairing", "Spindle fibers", "Histone acetylation"],
  ans: 1,
  why: `tRNA anticodon pairs with mRNA codon.`,
  anim: ()=>VIZ.translation()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `READING FRAME`,
  txt: `Shifts in reading frame change all downstream codons (frameshift).`,
  q: `A frameshift mutation is commonly caused by:`,
  opts: ["Silent substitution", "Insertion/deletion not multiple of 3", "Crossing over", "Telomerase"],
  ans: 1,
  why: `Indels not multiples of 3 shift the frame.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `EXPRESSION CONTROL`,
  txt: `Chromatin accessibility + transcription factors regulate which genes are expressed in a given cell type.`,
  q: `A major regulator of gene expression is:`,
  opts: ["Only DNA mass", "Transcription factor binding", "Centromere size", "ATP level only"],
  ans: 1,
  why: `Transcription factors and chromatin regulate expression.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT VIII — GENE EXPRESSION OVERVIEW`,
  event: `EXPRESSION MISSION: ORDER THE FLOW`,
  txt: `DNA → RNA → protein is the core flow.`,
  q: `Which is the correct order?`,
  opts: ["RNA → DNA → protein", "DNA → RNA → protein", "Protein → DNA → RNA", "DNA → protein → RNA"],
  ans: 1,
  why: `Correct order is DNA → RNA → protein.`,
  mission: {"type": "order", "prompt": "Mission: Put the steps of information flow in order.", "items": ["Transcription", "Translation"], "answer": [0, 1]},
  anim: ()=>VIZ.info()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `PCR PURPOSE`,
  txt: `PCR amplifies a DNA region exponentially using primers and thermal cycling.`,
  q: `PCR is used to:`,
  opts: ["Translate proteins", "Amplify DNA", "Make lipids", "Condense chromosomes"],
  ans: 1,
  why: `PCR amplifies DNA.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `PCR INGREDIENTS`,
  txt: `Template DNA, primers, dNTPs, polymerase (Taq), buffer/Mg2+.`,
  q: `Which is NOT required for PCR?`,
  opts: ["Primers", "DNA polymerase", "Ribosomes", "dNTPs"],
  ans: 2,
  why: `Ribosomes are not used in PCR.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `DENATURATION`,
  txt: `High heat separates strands (breaks H-bonds).`,
  q: `Denaturation step does what?`,
  opts: ["Extends primers", "Separates DNA strands", "Ligates fragments", "Splices introns"],
  ans: 1,
  why: `Denaturation separates DNA strands.`,
  mission: {"type": "match", "prompt": "Mission: Match PCR step to its purpose.", "pairs": [["Denature", "Separate strands"], ["Anneal", "Primers bind"], ["Extend", "Polymerase synthesizes"]]},
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `ANNEALING`,
  txt: `Cooling allows primers to base-pair to target sequences.`,
  q: `Annealing is when:`,
  opts: ["Primers bind to template", "Polymerase stops", "DNA melts", "Proteins fold"],
  ans: 0,
  why: `Annealing is primer binding to template.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `EXTENSION`,
  txt: `At ~72°C, Taq extends from primers 5′→3′.`,
  q: `During extension, polymerase:`,
  opts: ["Adds nucleotides to 3′ end", "Cuts DNA", "Adds amino acids", "Removes introns"],
  ans: 0,
  why: `Polymerase extends from primer 3′ OH.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `PRIMER DESIGN`,
  txt: `Primers define what region is amplified and must provide 3′ OH.`,
  q: `PCR product boundaries are defined by:`,
  opts: ["Histones", "Primers", "Ribosomes", "Centromeres"],
  ans: 1,
  why: `Primers define the amplified region.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `EXPONENTIAL AMPLIFICATION`,
  txt: `Each cycle roughly doubles target copies → exponential growth (ideal case).`,
  q: `PCR amplification is described as:`,
  opts: ["Linear", "Exponential", "Random", "Impossible"],
  ans: 1,
  why: `PCR ideally doubles each cycle → exponential.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `CONTAMINATION RISK`,
  txt: `PCR is sensitive; contamination can cause false positives.`,
  q: `A false positive PCR result is most often due to:`,
  opts: ["No primers", "Contaminating DNA", "Too much buffer", "No dNTPs"],
  ans: 1,
  why: `Contaminating DNA can be amplified.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `THERMOCYCLER CONTROL`,
  txt: `Temperature/time control drives the three repeating steps.`,
  q: `PCR cycles primarily alternate:`,
  opts: ["pH", "Temperature", "Oxygen", "Light"],
  ans: 1,
  why: `Thermal cycling drives denature/anneal/extend.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `TAQ ADVANTAGE`,
  txt: `Taq polymerase is heat-stable, surviving repeated denaturation steps.`,
  q: `Taq is useful because it is:`,
  opts: ["Cold-adapted", "Heat-stable", "RNA-only", "Mitochondrial"],
  ans: 1,
  why: `Taq is thermostable.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `PCR MISSION: CYCLE ORDER`,
  txt: `PCR cycles repeat: denature → anneal → extend.`,
  q: `Correct cycle order is:`,
  opts: ["Anneal → extend → denature", "Denature → anneal → extend", "Extend → anneal → denature", "Denature → extend → anneal"],
  ans: 1,
  why: `Denature → anneal → extend.`,
  mission: {"type": "order", "prompt": "Mission: Arrange PCR steps in order.", "items": ["Denature", "Anneal", "Extend"], "answer": [0, 1, 2]},
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT IX — PCR FOUNDATIONS`,
  event: `READOUT CONCEPT`,
  txt: `PCR products are often visualized by gel electrophoresis based on size.`,
  q: `Gels separate DNA fragments primarily by:`,
  opts: ["Charge only", "Size", "Color", "Base identity"],
  ans: 1,
  why: `Gel electrophoresis separates mainly by size.`,
  anim: ()=>VIZ.info()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `COUNTING RULES`,
  txt: `Chromosome number is counted by centromeres; DNA content changes with replication.`,
  q: `Chromosome number doubles when:`,
  opts: ["DNA replicates", "Sister chromatids separate", "Cell grows", "Transcription occurs"],
  ans: 1,
  why: `Chromosome number doubles when chromatids separate (each becomes a chromosome).`,
  anim: ()=>VIZ.chromosome()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `S PHASE SCENARIO`,
  txt: `A human somatic cell in S phase has replicated DNA but homolog sets unchanged.`,
  q: `During S phase, DNA content:`,
  opts: ["Halves", "Doubles", "Stays constant", "Disappears"],
  ans: 1,
  why: `DNA content doubles during/after S phase.`,
  anim: ()=>VIZ.timeline("S")
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `MITOSIS VS MEIOSIS QUICK`,
  txt: `Mitosis: identical; meiosis: variation + haploid.`,
  q: `Which process creates gametes?`,
  opts: ["Mitosis", "Meiosis", "PCR", "Transcription"],
  ans: 1,
  why: `Meiosis creates gametes.`,
  anim: ()=>VIZ.meiosis()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `REPLICATION VS TRANSCRIPTION`,
  txt: `Replication copies entire genome; transcription makes RNA from selected genes.`,
  q: `Replication differs from transcription because replication:`,
  opts: ["Uses RNA polymerase", "Copies all DNA", "Produces protein", "Occurs in ribosome"],
  ans: 1,
  why: `Replication copies the genome; transcription makes RNA from genes.`,
  mission: {"type": "match", "prompt": "Mission: Match process to product.", "pairs": [["Replication", "DNA"], ["Transcription", "RNA"], ["Translation", "Protein"]]},
  anim: ()=>VIZ.replication()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `CHECKPOINT LOGIC`,
  txt: `Checkpoints block progression when conditions are unsafe.`,
  q: `If DNA is heavily damaged in G1, the cell should:`,
  opts: ["Enter S immediately", "Arrest/repair or undergo apoptosis", "Skip to M", "Translate more proteins"],
  ans: 1,
  why: `G1 damage triggers arrest/repair; severe damage can trigger apoptosis.`,
  anim: ()=>VIZ.checkpoint()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `MEIOSIS I ERROR`,
  txt: `Nondisjunction in meiosis I affects homolog separation.`,
  q: `Nondisjunction in meiosis I produces gametes that are:`,
  opts: ["All normal", "All aneuploid (n+1 or n-1)", "All diploid", "All identical"],
  ans: 1,
  why: `Meiosis I nondisjunction makes all four gametes abnormal (two n+1, two n-1).`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `PCR DIAGNOSTIC SCENARIO`,
  txt: `If primers bind nonspecifically, spurious bands can appear.`,
  q: `A way to reduce nonspecific PCR products is to:`,
  opts: ["Lower annealing temperature", "Increase annealing temperature", "Remove primers", "Use ribosomes"],
  ans: 1,
  why: `Higher annealing temperature can improve specificity.`,
  anim: ()=>VIZ.pcr()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `GENE EXPRESSION SCENARIO`,
  txt: `A frameshift early in coding region often yields a nonfunctional protein.`,
  q: `A frameshift early in a gene usually causes:`,
  opts: ["No change", "Major amino acid changes downstream", "Only silent changes", "Chromosome loss"],
  ans: 1,
  why: `Frameshifts alter downstream codons extensively.`,
  anim: ()=>VIZ.mutation()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `CHROMATIN SCENARIO`,
  txt: `Acetylation tends to open chromatin and increase transcription.`,
  q: `Histone acetylation generally:`,
  opts: ["Decreases transcription", "Increases transcription", "Stops replication", "Causes nondisjunction"],
  ans: 1,
  why: `Acetylation opens chromatin and increases transcription.`,
  anim: ()=>VIZ.histone()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `FINAL MISSION: MULTI-STEP`,
  txt: `You’ll run a mini-pipeline: replication concept → cell cycle → expression → PCR.`,
  q: `Which sequence is most logical for a gene-based PCR test?`,
  opts: ["PCR → transcription → replication", "Replication → transcription → translation", "DNA extraction → PCR amplification → gel readout", "Translation → PCR → mitosis"],
  ans: 2,
  why: `For a PCR test: extract DNA, amplify by PCR, read by gel/analysis.`,
  mission: {"type": "order", "prompt": "Mission: Arrange the workflow for a simple PCR-based DNA test.", "items": ["Extract DNA", "PCR amplify target", "Analyze product (gel/readout)"], "answer": [0, 1, 2]},
  anim: ()=>VIZ.info()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `GRADE LOCK`,
  txt: `Once answers are submitted, they are locked to preserve grading integrity.`,
  q: `In this lab, after you select an answer you should:`,
  opts: ["Be able to change it anytime", "Be locked and review feedback", "Delete the question", "Skip feedback"],
  ans: 1,
  why: `Graded mode locks answers but allows review feedback.`,
  anim: ()=>VIZ.info()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `CERTIFICATION`,
  txt: `At the end, you receive a printable record with score and a transcript of your attempts.`,
  q: `The report is generated when:`,
  opts: ["You start the lab", "You finish all steps", "You miss a question", "Audio ends"],
  ans: 1,
  why: `The report is generated after all steps are completed.`,
  anim: ()=>VIZ.info()
}
,
{
  act: `ACT X — INTEGRATION CHALLENGES`,
  event: `EXIT`,
  txt: `Complete the final step to unlock your performance record.`,
  q: `To finish the lab you must:`,
  opts: ["Close the browser", "Complete all steps and questions", "Skip missions", "Mute audio"],
  ans: 1,
  why: `Complete all steps/questions to finish and generate the report.`,
  anim: ()=>VIZ.info()
}
];
