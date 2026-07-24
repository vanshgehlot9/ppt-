const pptxgen = require('pptxgenjs');

// 1. Create a new Presentation
let pres = new pptxgen();

// Set 16:9 layout
pres.layout = 'LAYOUT_16x9';

// Define standard colors
const PRIMARY = 'E53935';
const TEXT = '0F172A';
const MUTED = '475569';
const WHITE = 'FFFFFF';
const BG = 'F8FAFC';

// Master slide definition
pres.defineSlideMaster({
  title: 'MASTER_SLIDE',
  background: { color: BG },
  objects: [
    { rect: { x: 0, y: 7.0, w: '100%', h: 0.5, fill: { color: 'E2E8F0' } } },
    { text: { text: 'Aatomate AI - Healthcare SaaS', options: { x: 0.5, y: 7.1, w: 5, h: 0.3, color: MUTED, fontSize: 10 } } }
  ]
});

// Helper for title slides
function addTitleSlide(title, subtitle) {
  let slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
  slide.addText(title, { x: 1, y: 2.5, w: 8, h: 1.5, fontSize: 44, bold: true, color: PRIMARY, align: 'center' });
  slide.addText(subtitle, { x: 1, y: 4.0, w: 8, h: 1, fontSize: 24, color: TEXT, align: 'center' });
  return slide;
}

// Helper for standard content slides
function addContentSlide(title, items) {
  let slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
  slide.addText(title, { x: 0.5, y: 0.5, w: 9, h: 1, fontSize: 32, bold: true, color: PRIMARY });
  
  if (items && items.length > 0) {
      let bulletItems = items.map(item => ({ text: item, options: { bullet: true, color: TEXT, fontSize: 20 } }));
      slide.addText(bulletItems, { x: 1, y: 2, w: 8, h: 4, lineSpacing: 35 });
  }
  return slide;
}

// Helper for split content
function addSplitSlide(title, leftText, rightText) {
    let slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
    slide.addText(title, { x: 0.5, y: 0.5, w: 9, h: 1, fontSize: 32, bold: true, color: PRIMARY });
    slide.addText(leftText, { x: 0.5, y: 2, w: 4.5, h: 4, color: TEXT, fontSize: 20 });
    slide.addText(rightText, { x: 5.5, y: 2, w: 4.5, h: 4, color: TEXT, fontSize: 20 });
    return slide;
}

// --- Slide 1 ---
addTitleSlide('Aatomate AI', 'WhatsApp Hospital Operating System\\nEnd-to-End Patient Care');

// --- Slide 2 ---
addContentSlide('The Problem: Fragmented Operations', [
    'Reception -> Phone Call -> Appointment -> Paper RX -> Lab -> Follow-up',
    'Multiple disconnected applications',
    'Heavy staff workload',
    'Missed follow-ups & lost reports',
    'Abandoned patient journey'
]);

// --- Slide 3 ---
addSplitSlide('The Solution: Aatomate AI',
    'One Interface. Zero Apps to Download.\\n\\nEverything happens inside WhatsApp. Patients love it, hospitals thrive on it.',
    'Aatomate AI Platform:\\n- Booking Engine\\n- EMR System\\n- Billing System\\n- Pharmacy Module\\n- Lab Management'
);

// --- Slide 4 ---
addSplitSlide('Traditional vs Modern Journey',
    'TRADITIONAL HOSPITAL\\n- Wait in call queues\\n- Search for physical reports\\n- Confusing paper prescriptions\\n- Missed manual follow-ups',
    'AATOMATE HOSPITAL\\n- Instant WhatsApp booking\\n- Reports delivered as PDF on WA\\n- AI reads & logs prescriptions\\n- Automated AI health reminders'
);

// --- Slide 5 ---
addContentSlide('How It Works: Patient Journey', [
    '1. Discovery & Booking: Patient sends "Hi" on WhatsApp and books slot instantly.',
    '2. Consultation: Doctor prescribes on normal paper or EMR.',
    '3. AI Extraction: Aatomate converts prescription to digital data.',
    '4. Automated Follow-up: System sends medicine reminders and checks health status automatically.'
]);

// --- Slide 6 ---
addContentSlide('Key Feature: Smart WhatsApp Booking', [
    '24/7 AI Receptionist',
    'Multi-language support',
    'Instant doctor availability check',
    'Automated payment links',
    'Calendar integrations'
]);

// --- Slide 7 ---
addSplitSlide('AI Precision: Paper to Data',
    'Automatically converts handwritten or printed prescriptions into structured digital data instantly.',
    'Extracted Data:\\n- Medicine: Paracetamol\\n- Dosage: 1 Tablet\\n- Timing: Morning & Night\\n- Duration: 5 Days\\n\\n* Automatically generates medicine reminders.'
);

// --- Slide 8 ---
addContentSlide('Seamless Report Delivery', [
    'Lab reports generated in hospital systems are instantly sent to the patient\'s WhatsApp.',
    'No more returning to the hospital just to collect a piece of paper.',
    'Integrated with LIMS (Laboratory Information Management Systems).'
]);

// --- Slide 9 ---
addContentSlide('The Technology Stack', [
    'WhatsApp Business API - High throughput messaging',
    'Advanced NLP Engine - Understanding medical queries',
    'OCR & Vision AI - Reading prescriptions & reports',
    'HL7 / FHIR Compliant - Enterprise hospital integration'
]);

// --- Slide 10 ---
addSplitSlide('Hospital Benefits (ROI)',
    'Operational Efficiency:\\n- 40% reduction in front-desk workload\\n- Zero missed calls\\n- Centralized dashboard for staff',
    'Financial Growth:\\n- 25% increase in follow-up appointments\\n- Faster payment collections via WA\\n- Increased patient retention'
);

// --- Slide 11 ---
addContentSlide('Patient Benefits', [
    'No new apps to download or learn',
    'Zero wait time for appointments',
    'All medical history in one WhatsApp chat',
    'Friendly, conversational reminders'
]);

// --- Slide 12 ---
addContentSlide('Doctor & Staff Dashboard', [
    'Centralized Command Center',
    'View all WhatsApp appointments in one place',
    'Manage doctor schedules easily',
    'AI summarizes patient history before the patient walks in',
    'One-click integration with existing Hospital EMRs'
]);

// --- Slide 13 ---
addContentSlide('Security & Compliance', [
    'End-to-End Encryption on WhatsApp',
    'HIPAA Compliant Architecture',
    'Role-Based Access Control for Hospital Staff',
    'Secure Cloud Storage for Patient Records',
    'Regular Security Audits'
]);

// --- Slide 14 ---
addContentSlide('Future Roadmap', [
    'Q3 2026: AI Voice Calling & Teleconsultation',
    'Q4 2026: Advanced OCR for Handwritten Prescriptions',
    'Q1 2027: Smart Health Risk Detection AI',
    'Q2 2027: Deep Insurance Provider Integrations'
]);

// --- Slide 15 ---
addTitleSlide('Aatomate AI', 'The Future of Hospital Automation Starts with a WhatsApp Conversation.\\n\\nContact: www.aatomate.com | info@aatomate.com | +91 90002 72248');

// 4. Save the Presentation
pres.writeFile({ fileName: 'Aatomate_AI_Presentation.pptx' })
.then(fileName => {
    console.log(`Successfully created file: ${fileName}`);
})
.catch(err => {
    console.log('Error creating PPTX:', err);
});
