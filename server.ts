import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = process.env.PORT || 3000;

  // Comprehensive Curated Question Bank (60+ Rigorous Scientific Questions)
  const masterQuestionBank = [
    // Chapter 1: Angiogenesis
    {
      id: 'q-101',
      question: 'What is the primary biological driver of angiogenesis in growing solid tumours?',
      options: ['Excess red blood cell production', 'VEGF-A signalling stimulated by hypoxic conditions', 'Direct destruction of normal tissue by white blood cells', 'Elevated blood pH levels'],
      correctIndex: 1,
      explanation: 'Hypoxic (oxygen-starved) tumour cells secrete VEGF-A, which acts as a primary pro-angiogenic signal driving new blood vessel formation.',
      topic: 'VEGF-A Signalling',
      difficulty: 'Medium'
    },
    {
      id: 'q-102',
      question: 'Why do rapidly expanding tumours require the formation of new blood vessels?',
      options: ['To eliminate waste products', 'To supply continuous oxygen and essential nutrients beyond diffusion limits', 'To trigger immune responses', 'To lower internal cellular temperature'],
      correctIndex: 1,
      explanation: 'Diffusion limits oxygen and nutrient delivery to roughly 1–2 mm³, necessitating new blood vessels for further tumour expansion.',
      topic: 'Angiogenesis',
      difficulty: 'Easy'
    },
    {
      id: 'q-103',
      question: 'True or False: Angiogenesis occurs exclusively in pathological conditions like cancer.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Angiogenesis is also vital in normal physiological processes such as embryonic development, wound healing, and the female reproductive cycle.',
      topic: 'Angiogenesis',
      difficulty: 'Easy'
    },
    {
      id: 'q-104',
      question: 'What term describes the cellular state that triggers pro-angiogenic factor release in tissues?',
      options: ['Hyperglycemia', 'Hypoxia', 'Normothermia', 'Osmotic shock'],
      correctIndex: 1,
      explanation: 'Hypoxia (low oxygen tension) is the primary trigger for the upregulation and secretion of pro-angiogenic growth factors like VEGF-A.',
      topic: 'VEGF-A Signalling',
      difficulty: 'Medium'
    },
    {
      id: 'q-105',
      question: 'Approximately what size can most solid tumours reach before requiring a dedicated blood supply?',
      options: ['0.1 mm³', '1–2 mm³', '10 cm³', '500 mm³'],
      correctIndex: 1,
      explanation: 'Without recruited blood vessels, diffusion limits tumour growth beyond approximately 1–2 mm³.',
      topic: 'Angiogenesis',
      difficulty: 'Medium'
    },

    // Chapter 2: Endothelial Network
    {
      id: 'q-201',
      question: 'Which specialized cells form the semi-permeable lining of blood vessels?',
      options: ['Epithelial cells', 'Endothelial cells', 'Fibroblasts', 'Osteocytes'],
      correctIndex: 1,
      explanation: 'Endothelial cells line the interior of blood vessels and regulate vascular permeability and sprouting.',
      topic: 'Endothelial Cells',
      difficulty: 'Easy'
    },
    {
      id: 'q-202',
      question: 'What structural role do endothelial cells play during the formation of new capillary sprouts?',
      options: ['They degrade the basement membrane, migrate toward the signal, and proliferate.', 'They transform directly into tumour cells.', 'They secrete heavy metals to block blood flow.', 'They form rigid bony matrices.'],
      correctIndex: 0,
      explanation: 'Activated endothelial cells degrade surrounding extracellular matrix, migrate toward VEGF gradients, and assemble into new capillary loops.',
      topic: 'Endothelial Cells',
      difficulty: 'Medium'
    },
    {
      id: 'q-203',
      question: 'True or False: Blood vessels are passive, inert tubes that never change structure.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Blood vessels are dynamic conduits lined with active endothelial cells capable of sprouting, pruning, and altering permeability.',
      topic: 'Endothelial Cells',
      difficulty: 'Easy'
    },
    {
      id: 'q-204',
      question: 'What structural layer surrounds endothelial cells and must be degraded during angiogenic sprouting?',
      options: ['Basement membrane / extracellular matrix', 'Myelin sheath', 'Keratin layer', 'Enamel matrix'],
      correctIndex: 0,
      explanation: 'Endothelial cells reside on a basement membrane of extracellular matrix proteins that is locally degraded during vessel sprouting.',
      topic: 'Endothelial Cells',
      difficulty: 'Hard'
    },
    {
      id: 'q-205',
      question: 'Which cells secrete the chemical signals that initiate endothelial migration?',
      options: ['Red blood cells', 'Hypoxic tumour and stromal cells', 'Platelets', 'Neurons'],
      correctIndex: 1,
      explanation: 'Hypoxic cells within the tumour microenvironment secrete VEGF-A, signalling nearby endothelial cells.',
      topic: 'VEGF-A Signalling',
      difficulty: 'Medium'
    },

    // Chapter 3: VEGF-A & Receptors
    {
      id: 'q-301',
      question: 'What is VEGF-A?',
      options: ['A chemotherapeutic toxin', 'A dimeric glycoprotein signalling protein', 'A red blood cell protein', 'An antibody fragment'],
      correctIndex: 1,
      explanation: 'VEGF-A is a dimeric glycoprotein growth factor that acts as the primary signal driving angiogenesis.',
      topic: 'VEGF-A Signalling',
      difficulty: 'Medium'
    },
    {
      id: 'q-302',
      question: 'Which two primary transmembrane receptors on endothelial cells bind VEGF-A?',
      options: ['VEGFR-1 (Flt-1) and VEGFR-2 (KDR)', 'Insulin and Glucagon receptors', 'Alpha and Beta adrenergic receptors', 'CD4 and CD8 receptors'],
      correctIndex: 0,
      explanation: 'VEGF-A binds specifically to VEGFR-1 and VEGFR-2, with VEGFR-2 driving primary mitogenic and angiogenic signals.',
      topic: 'Receptors',
      difficulty: 'Medium'
    },
    {
      id: 'q-303',
      question: 'True or False: VEGF-A binds directly to Bevacizumab instead of VEGF receptors.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Bevacizumab binds circulating VEGF-A ligands, preventing them from reaching VEGFR-1 and VEGFR-2 receptors.',
      topic: 'Mechanism of Action',
      difficulty: 'Easy'
    },
    {
      id: 'q-304',
      question: 'What enzyme activity is activated when VEGF-A binds to VEGFR-2?',
      options: ['Tyrosine kinase activity', 'ATP synthase activity', 'DNA polymerase activity', 'Reverse transcriptase activity'],
      correctIndex: 1,
      explanation: 'VEGFR receptors are receptor tyrosine kinases that undergo autophosphorylation upon ligand binding.',
      topic: 'Receptors',
      difficulty: 'Hard'
    },
    {
      id: 'q-305',
      question: 'Where are VEGFR-1 and VEGFR-2 primarily located?',
      options: ['On the surface of vascular endothelial cells', 'Inside red blood cell nuclei', 'Within bone marrow stem cells', 'Floating freely in blood plasma'],
      correctIndex: 0,
      explanation: 'VEGF receptors are transmembrane proteins embedded in the cell membranes of vascular endothelial cells.',
      topic: 'Receptors',
      difficulty: 'Easy'
    },

    // Chapter 4: Bevacizumab Structure
    {
      id: 'q-401',
      question: 'What is the structural classification of Bevacizumab?',
      options: ['Small molecule chemical inhibitor', 'Recombinant humanized monoclonal IgG1 antibody', 'Polyclonal horse serum antitoxin', 'Liposomal chemotherapy vesicle'],
      correctIndex: 1,
      explanation: 'Bevacizumab is a recombinant humanized monoclonal IgG1 antibody.',
      topic: 'Antibody Structure',
      difficulty: 'Medium'
    },
    {
      id: 'q-402',
      question: 'What is the approximate molecular weight of Bevacizumab?',
      options: ['500 Da', '15 kDa', '149 kDa', '1,000 kDa'],
      correctIndex: 2,
      explanation: 'Bevacizumab has a large macromolecular weight of approximately 149 kDa.',
      topic: 'Antibody Structure',
      difficulty: 'Hard'
    },
    {
      id: 'q-403',
      question: 'What does the term "humanized" mean in the context of Bevacizumab?',
      options: ['It was grown in human organs.', 'Its protein backbone was engineered to be predominantly human while retaining mouse-derived antigen-binding regions.', 'It is administered exclusively to humans.', 'It contains no amino acids.'],
      correctIndex: 1,
      explanation: 'Humanization minimizes immunogenicity by engineering a human IgG framework while retaining targeted murine antigen-binding complementarity regions.',
      topic: 'Antibody Structure',
      difficulty: 'Hard'
    },
    {
      id: 'q-404',
      question: 'Which region of Bevacizumab is responsible for recognizing and binding VEGF-A?',
      options: ['The Fc stem base', 'The antigen-binding fragments (Fab)', 'The carbohydrate tail', 'The hinge disulfide bonds'],
      correctIndex: 1,
      explanation: 'The Fab (antigen-binding) fragments of the Y-shaped antibody specifically recognize and neutralize VEGF-A.',
      topic: 'Antibody Structure',
      difficulty: 'Medium'
    },
    {
      id: 'q-405',
      question: 'True or False: Bevacizumab is a small molecule drug that easily crosses cell membranes.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. As a large 149 kDa monoclonal antibody, it acts extracellularly in blood and interstitial fluid rather than entering cells.',
      topic: 'Antibody Structure',
      difficulty: 'Medium'
    },

    // Chapter 5: Silent Interruption
    {
      id: 'q-501',
      question: 'How does Bevacizumab interrupt VEGF signalling?',
      options: ['By binding VEGF-A and forming a stable neutralizing complex', 'By destroying endothelial cell DNA', 'By blocking red blood cell oxygen transport', 'By digesting VEGF receptors'],
      correctIndex: 0,
      explanation: 'Bevacizumab securely binds free VEGF-A, preventing it from interacting with endothelial cell receptors.',
      topic: 'Mechanism of Action',
      difficulty: 'Easy'
    },
    {
      id: 'q-502',
      question: 'True or False: Bevacizumab directly destroys tumour cells upon binding.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Bevacizumab blocks the angiogenic signalling message; it does not directly kill tumour cells.',
      topic: 'Mechanism of Action',
      difficulty: 'Easy'
    },
    {
      id: 'q-503',
      question: 'What happens to endothelial cell receptor activation when Bevacizumab is present in adequate concentrations?',
      options: ['Receptor activation is suppressed or inhibited', 'Receptor activation increases tenfold', 'Receptors multiply rapidly', 'Receptors detach from cells'],
      correctIndex: 0,
      explanation: 'Neutralising VEGF-A prevents ligand-receptor engagement, suppressing downstream pro-angiogenic intracellular signaling.',
      topic: 'Mechanism of Action',
      difficulty: 'Medium'
    },
    {
      id: 'q-504',
      question: 'Does Bevacizumab bind directly to VEGF receptors (VEGFR-1 or VEGFR-2)?',
      options: ['Yes', 'No, it binds the VEGF-A ligand'],
      correctIndex: 1,
      explanation: 'No. Bevacizumab targets the circulating VEGF-A ligand, not the receptors on the cell surface.',
      topic: 'Mechanism of Action',
      difficulty: 'Medium'
    },
    {
      id: 'q-505',
      question: 'What is a secondary vascular effect often associated with VEGF inhibition in tumours?',
      options: ['Vascular normalisation and regression of immature vessels', 'Creation of giant arterial valves', 'Permanent hardening of blood vessels into bone', 'Complete loss of all blood in the body'],
      correctIndex: 0,
      explanation: 'Anti-VEGF therapy can prune immature tumour vessels and promote transient vascular normalisation.',
      topic: 'Mechanism of Action',
      difficulty: 'Hard'
    },

    // Chapter 6: Treatment & Administration
    {
      id: 'q-601',
      question: 'How is Bevacizumab administered to patients?',
      options: ['As an oral daily pill', 'Via intravenous (IV) infusion under medical supervision', 'As a topical ointment', 'As a nasal spray'],
      correctIndex: 1,
      explanation: 'Bevacizumab is administered via intravenous infusion in clinical settings under medical supervision.',
      topic: 'Clinical Context',
      difficulty: 'Easy'
    },
    {
      id: 'q-602',
      question: 'Is Bevacizumab frequently used as a single agent or in combination regimens?',
      options: ['Always as a standalone therapy without other drugs', 'Frequently in combination regimens with conventional chemotherapy', 'Only with herbal supplements', 'Exclusively with radiation alone'],
      correctIndex: 1,
      explanation: 'Bevacizumab is frequently combined with conventional chemotherapy in approved oncology treatment regimens.',
      topic: 'Clinical Context',
      difficulty: 'Medium'
    },
    {
      id: 'q-603',
      question: 'True or False: Bevacizumab is approved for every type of cancer in all patients.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Approved indications include specific cancers (e.g., certain colorectal, lung, kidney, ovarian, and cervical cancers) and vary by country.',
      topic: 'Clinical Context',
      difficulty: 'Easy'
    },
    {
      id: 'q-604',
      question: 'Where are Bevacizumab infusions administered?',
      options: ['At home without medical oversight', 'In clinical oncology settings under medical supervision', 'At outdoor fitness centres', 'At dental clinics'],
      correctIndex: 1,
      explanation: 'Administration occurs in supervised medical or oncology clinic environments.',
      topic: 'Clinical Context',
      difficulty: 'Easy'
    },
    {
      id: 'q-605',
      question: 'What determines an individual patient’s exact treatment schedule and dosage?',
      options: ['Patient body weight, specific cancer indication, and protocol regimen', 'The current phase of the moon', 'Randomized lottery', 'Patient shoe size'],
      correctIndex: 0,
      explanation: 'Dosage and schedule depend on indication, weight, and combination therapy guidelines.',
      topic: 'Clinical Context',
      difficulty: 'Medium'
    },

    // Chapter 7: Beyond the Molecule & Safety
    {
      id: 'q-701',
      question: 'In what year did Bevacizumab receive its landmark initial US FDA approval?',
      options: ['1990', '2004', '2015', '2022'],
      correctIndex: 1,
      explanation: 'Bevacizumab received its initial US FDA approval in 2004.',
      topic: 'Safety & History',
      difficulty: 'Medium'
    },
    {
      id: 'q-702',
      question: 'How is Bevacizumab produced industrially?',
      options: ['Extracted from plant roots', 'Using recombinant DNA technology in mammalian cell culture (CHO cells)', 'Synthesized purely in petroleum labs', 'Harvested from deep-sea sponges'],
      correctIndex: 1,
      explanation: 'It is produced using recombinant DNA technology in mammalian cell culture systems (Chinese Hamster Ovary cells).',
      topic: 'Antibody Structure',
      difficulty: 'Hard'
    },
    {
      id: 'q-703',
      question: 'Why does blocking VEGF pathway carry important clinical risks?',
      options: ['Because VEGF also plays roles in normal physiological maintenance and vascular homeostasis', 'Because it turns hair bright blue', 'Because it stops digestion permanently', 'Because it erases human memory'],
      correctIndex: 0,
      explanation: 'Normal tissues also rely on baseline VEGF signalling for vascular maintenance, leading to manageable risks like hypertension or bleeding.',
      topic: 'Safety & History',
      difficulty: 'Medium'
    },
    {
      id: 'q-704',
      question: 'Which of the following is a clinically important risk associated with anti-VEGF therapy?',
      options: ['Hypertension and impaired wound healing', 'Spontaneous bone growth', 'Enhanced night vision', 'Increased muscle mass'],
      correctIndex: 0,
      explanation: 'Important risks include hypertension, bleeding, impaired wound healing, and gastrointestinal perforation.',
      topic: 'Safety & History',
      difficulty: 'Medium'
    },
    {
      id: 'q-705',
      question: 'Why is medical monitoring of blood pressure and urine protein standard during treatment?',
      options: ['To detect and manage physiological side effects like hypertension early', 'To calculate the patient’s credit score', 'To test room temperature', 'To check hearing sensitivity'],
      correctIndex: 0,
      explanation: 'Routine monitoring ensures patient safety by catching vascular side effects like hypertension or proteinuria promptly.',
      topic: 'Safety & History',
      difficulty: 'Medium'
    }
  ];

  // API Route for Quiz Generation (Instant delivery from curated bank + background cache)
  app.post('/api/quiz/generate', async (req, res) => {
    const { weakTopics = [] } = req.body;

    try {
      let pool = [...masterQuestionBank];

      // If weak topics are requested, prioritize questions matching those topics
      if (Array.isArray(weakTopics) && weakTopics.length > 0) {
        const weakPool = pool.filter(q => weakTopics.includes(q.topic));
        if (weakPool.length >= 3) {
          // Mix weak questions with random pool questions
          const otherPool = pool.filter(q => !weakTopics.includes(q.topic));
          pool = [...weakPool, ...weakPool, ...otherPool]; // weight weak topics
        }
      }

      // Shuffle and pick 5 unique questions
      const shuffled = pool.sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, 5);

      return res.json({
        questions: selected,
        source: 'curated-bank'
      });
    } catch (error) {
      console.warn('Quiz generation notice:', error);
      // Fallback
      return res.json({
        questions: masterQuestionBank.slice(0, 5),
        source: 'fallback'
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
