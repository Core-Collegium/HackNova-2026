/* HackNova 2026 - Kickoff & Participant Briefing
 * Generates HackNova-2026.pptx using pptxgenjs.
 * Run: node build_deck.js
 */

const pptxgen = require('pptxgenjs');
const pres = new pptxgen();

pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 inches
pres.author = 'Core Collegium';
pres.company = 'Core Collegium';
pres.title = 'HackNova 2026 - Kickoff and Participant Briefing';
pres.subject = 'Hackathon overview, tracks, participation, judging and submission';
pres.lang = 'en-US';

const THEME = {
  name: 'HackNova 2026',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '0B1026', dk2: '1B2444', lt1: 'FFFFFF', lt2: 'EEF2FF',
    accent1: '00C2A8', accent2: '4C6FFF', accent3: 'FFB020',
    accent4: 'FF5D8F', accent5: '8B5CF6', accent6: 'DCE6FF',
    hlink: '4C6FFF', folHlink: '00C2A8',
  },
};
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------- Shared helpers (fresh option objects on every call) ----------

function textbox(slide, text, x, y, w, h, opts) {
  slide.addText(text, Object.assign(
    { x, y, w, h, margin: 0, isTextBox: true, valign: 'mid' },
    opts || {}
  ));
}

function card(slide, x, y, w, h, fill) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.12,
    fill: { color: fill }, line: { color: fill },
  });
}

function circleNum(slide, x, y, d, fill, label, labelColor, fontSize) {
  slide.addShape(pres.ShapeType.ellipse, {
    x, y, w: d, h: d, fill: { color: fill }, line: { color: fill },
  });
  textbox(slide, label, x, y, d, d, {
    align: 'center', fontSize: fontSize || 16, bold: true, color: labelColor,
  });
}

function bullets(slide, items, x, y, w, h, opts) {
  const o = opts || {};
  const runs = items.map((it, i) => ({
    text: it,
    options: {
      bullet: true,
      breakLine: i < items.length - 1,
      paraSpaceAfter: o.spaceAfter === undefined ? 9 : o.spaceAfter,
    },
  }));
  slide.addText(runs, Object.assign(
    { x, y, w, h, margin: 0, isTextBox: true, valign: 'top', fontSize: o.fontSize || 14, color: o.color || C.text1 },
    o.boxOpts || {}
  ));
}

function label(slide, text, x, y, w, color) {
  textbox(slide, text, x, y, w, 0.34, {
    fontSize: 11, bold: true, color: color || C.accent2, charSpacing: 1.5,
  });
}

function note(slide, text, y, color, fontSize) {
  textbox(slide, text, 0.72, y, 11.9, 0.42, {
    fontSize: fontSize || 12, color: color || C.text2, italic: true,
  });
}

// ---------- Layouts (slide frames) ----------

pres.defineSlideMaster({
  title: 'Cover',
  background: { color: C.text1 },
  objects: [
    { text: { text: 'CORE COLLEGIUM  |  CSE ALLIED BRANCHES, SIRT', options: {
      x: 0.9, y: 0.75, w: 9.5, h: 0.4, fontSize: 12, bold: true,
      color: C.accent1, charSpacing: 2, margin: 0, isTextBox: true,
    } } },
    { placeholder: { options: {
      name: 'title', type: 'title', x: 0.9, y: 2.05, w: 8.8, h: 1.35,
      fontSize: 46, bold: true, color: C.background1, valign: 'mid', margin: 0,
    } } },
    { placeholder: { options: {
      name: 'body', type: 'body', x: 0.92, y: 3.4, w: 8.6, h: 0.7,
      fontSize: 24, color: C.accent1, valign: 'mid', margin: 0,
    } } },
    { text: { text: 'Three real business problems. One day. Build something that runs.', options: {
      x: 0.92, y: 4.35, w: 8.4, h: 0.6, fontSize: 15, color: C.background1,
      margin: 0, isTextBox: true,
    } } },
    { text: { text: '12 December 2026     ·     SIRT, Bhopal', options: {
      x: 0.9, y: 6.3, w: 8.5, h: 0.4, fontSize: 14, color: C.accent6,
      margin: 0, isTextBox: true,
    } } },
  ],
});

pres.defineSlideMaster({
  title: 'Content',
  background: { color: C.background2 },
  objects: [
    { placeholder: { options: {
      name: 'title', type: 'title', x: 0.7, y: 0.42, w: 11.9, h: 0.7,
      fontSize: 32, bold: true, color: C.text1, valign: 'mid', margin: 0,
    } } },
    { placeholder: { options: {
      name: 'body', type: 'body', x: 0.72, y: 1.16, w: 11.8, h: 0.5,
      fontSize: 16, color: C.text2, valign: 'mid', margin: 0,
    } } },
    { text: { text: 'HackNova 2026   ·   Core Collegium', options: {
      x: 0.7, y: 7.02, w: 6, h: 0.3, fontSize: 10, color: C.text2,
      margin: 0, isTextBox: true,
    } } },
  ],
  slideNumber: { x: 12.05, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: C.text2, align: 'right' },
});

pres.defineSlideMaster({
  title: 'Closing',
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: {
      name: 'title', type: 'title', x: 0.9, y: 2.35, w: 11.5, h: 1.1,
      fontSize: 44, bold: true, color: C.background1, align: 'center', valign: 'mid', margin: 0,
    } } },
    { placeholder: { options: {
      name: 'body', type: 'body', x: 1.2, y: 3.55, w: 10.9, h: 0.6,
      fontSize: 20, color: C.accent1, align: 'center', valign: 'mid', margin: 0,
    } } },
    { text: { text: 'github.com/Core-Collegium/HackNova-2026', options: {
      x: 1.2, y: 4.55, w: 10.9, h: 0.5, fontSize: 18, color: C.background1,
      align: 'center', margin: 0, isTextBox: true,
    } } },
    { text: { text: '12 December 2026   ·   SIRT, Bhopal', options: {
      x: 1.2, y: 6.1, w: 10.9, h: 0.4, fontSize: 13, color: C.accent6,
      align: 'center', margin: 0, isTextBox: true,
    } } },
  ],
});

// ---------- Sections ----------

let sec = 'Opening';
pres.addSection({ title: sec });

// ---------- 1. Cover ----------
{
  const s = pres.addSlide({ masterName: 'Cover', sectionTitle: sec });
  s.addText('HackNova 2026', { placeholder: 'title' });
  s.addText('Innovation Meets Technology', { placeholder: 'body' });
  circleNum(s, 10.25, 1.5, 1.7, C.accent1, '1', C.text1, 22);
  circleNum(s, 10.25, 3.0, 1.7, C.accent2, '2', C.text1, 22);
  circleNum(s, 10.25, 4.5, 1.7, C.accent3, '3', C.text1, 22);
  textbox(s, '3 tracks', 10.1, 6.3, 2.0, 0.4, {
    align: 'center', fontSize: 13, bold: true, color: C.accent6,
  });
  s.addNotes('Welcome. HackNova 2026 is a one-day student hackathon at SIRT, Bhopal on 12 December 2026. It is hosted by Core Collegium with Knowvy Technologies and Code Crate, and organised by the CSE Allied Branches of SIRT.');
}

// ---------- 2. What is HackNova ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('What is HackNova?', { placeholder: 'title' });
  s.addText('A student hackathon built around real business problems, not toy examples.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 5.6, 4.45, C.background1);
  label(s, 'THE IDEA', 1.0, 2.12, 3, C.accent2);
  textbox(s, 'Innovation, creativity and hands-on problem-solving.', 1.0, 2.5, 5.0, 1.3, {
    fontSize: 20, bold: true, color: C.text1, valign: 'top',
  });
  textbox(s, 'Teams pick one of three tracks, use synthetic starter data, and build a working product. Every recommendation must be explained and measured.', 1.0, 3.9, 5.0, 2.1, {
    fontSize: 14, color: C.text2, valign: 'top',
  });

  card(s, 6.55, 1.85, 6.05, 4.45, C.background1);
  const rows = [
    ['1', 'A working demo beats a slide deck', C.accent1],
    ['2', 'Explain every match, skill or price', C.accent2],
    ['3', 'Measure one thing and show the number', C.accent3],
  ];
  rows.forEach((r, i) => {
    const y = 2.25 + i * 1.3;
    circleNum(s, 6.85, y, 0.62, r[2], r[0], C.text1, 15);
    textbox(s, r[1], 7.65, y - 0.02, 4.6, 0.75, { fontSize: 15, bold: true, color: C.text1 });
  });
  note(s, 'Any language, framework or AI model is allowed unless the event rules say otherwise.', 6.5);
  s.addNotes('Frame the event: the output is a running product. The repo contains three business problems with synthetic data, judging criteria and a submission template.');
}

// ---------- 3. At a glance ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Event at a glance', { placeholder: 'title' });
  s.addText('The facts every participant needs.', { placeholder: 'body' });

  const stats = [
    ['12 DEC', 'Event date', '2026  ·  one-day hackathon', C.accent1],
    ['SIRT', 'Venue', 'Bhopal, Madhya Pradesh', C.accent2],
    ['3', 'Tracks', 'DealFlow · HCE · Price Pulse', C.accent3],
    ['4', 'Organisations', 'Host, collaborator, co-host, organisers', C.accent5],
  ];
  stats.forEach((st, i) => {
    const x = 0.7 + i * 3.04;
    card(s, x, 2.0, 2.79, 3.9, C.background1);
    textbox(s, st[0], x + 0.25, 2.45, 2.3, 1.0, { fontSize: 38, bold: true, color: st[3], valign: 'mid' });
    textbox(s, st[1], x + 0.25, 3.65, 2.3, 0.5, { fontSize: 17, bold: true, color: C.text1 });
    textbox(s, st[2], x + 0.25, 4.3, 2.3, 1.2, { fontSize: 13, color: C.text2, valign: 'top' });
  });
  note(s, 'One day. Three problems. Build something that runs.', 6.35, C.text1, 14);
  s.addNotes('Confirm the date and venue with the organisers if they change; these come from the official Core Collegium announcement.');
}

// ---------- 4. Who is behind it ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText("Who's behind HackNova", { placeholder: 'title' });
  s.addText('Four groups made this event possible.', { placeholder: 'body' });

  const groups = [
    ['01', 'Organisers', 'CSE Allied Branches, SIRT', 'The student community behind the event.', C.accent1],
    ['02', 'Host', 'Core Collegium', 'Hosts HackNova 2026 and the repo.', C.accent2],
    ['03', 'Collaborator', 'Knowvy Technologies', 'Collaborating on the event.', C.accent3],
    ['04', 'Co-host', 'Code Crate', 'Co-hosting the hackathon.', C.accent5],
  ];
  groups.forEach((g, i) => {
    const x = i % 2 === 0 ? 0.7 : 6.78;
    const y = i < 2 ? 1.9 : 4.2;
    card(s, x, y, 5.8, 2.05, C.background1);
    circleNum(s, x + 0.28, y + 0.42, 0.62, g[4], g[0], C.text1, 13);
    label(s, g[1].toUpperCase(), x + 1.08, y + 0.32, 3.5, g[4]);
    textbox(s, g[2], x + 1.08, y + 0.72, 4.4, 0.6, { fontSize: 17, bold: true, color: C.text1 });
    textbox(s, g[3], x + 1.08, y + 1.35, 4.4, 0.45, { fontSize: 13, color: C.text2 });
  });
  s.addNotes('Core Collegium is the host, Knowvy Technologies the collaborator, Code Crate the co-host, and the CSE Allied Branches of SIRT the organisers.');
}

// ---------- 5. Tracks preview ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Three problems. One repo.', { placeholder: 'title' });
  s.addText('Pick one track, clone the repo, build a working product.', { placeholder: 'body' });

  const tracks = [
    ['1', 'DealFlow', 'Match businesses by what they need and what they offer.', C.accent1],
    ['2', 'Human Capital Exchange', 'Find hidden skills inside a company before it hires outside.', C.accent2],
    ['3', 'Price Pulse', 'Give small businesses pricing intelligence they can afford.', C.accent3],
  ];
  tracks.forEach((t, i) => {
    const x = 0.7 + i * 4.07;
    card(s, x, 2.0, 3.77, 4.2, C.background1);
    circleNum(s, x + 0.3, 2.35, 0.7, t[3], t[0], C.text1, 18);
    textbox(s, t[1], x + 0.3, 3.25, 3.2, 0.8, { fontSize: 19, bold: true, color: C.text1, valign: 'top' });
    textbox(s, t[2], x + 0.3, 4.15, 3.18, 1.5, { fontSize: 14, color: C.text2, valign: 'top' });
    textbox(s, 'See the full statement →', x + 0.3, 5.62, 3.2, 0.4, { fontSize: 12, bold: true, color: t[3] });
  });
  note(s, 'Detailed statements and starter data are in the repository.', 6.4);
  s.addNotes('Each track has the same structure: background, users, problem, what to build, demo scenario, data, constraints, metrics, business model and common traps.');
}

// ---------- Section: three tracks ----------
sec = 'The three tracks';
pres.addSection({ title: sec });

// ---------- 6. DealFlow problem ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Track 1 · DealFlow', { placeholder: 'title' });
  s.addText('Turn business connections into actual opportunities.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.5, 4.4, C.background1);
  label(s, "WHAT'S BROKEN", 1.0, 2.12, 3, C.accent1);
  bullets(s, [
    'Discovery stops at the existing network',
    'Search uses keywords, not fit',
    'Needs and capabilities use different words',
    'Trust is unknown and hard to verify',
    'A good match rarely becomes a conversation',
  ], 1.0, 2.55, 5.9, 3.5, { fontSize: 14, spaceAfter: 11 });

  card(s, 7.45, 1.85, 5.15, 4.4, C.background1);
  label(s, 'WHO FEELS IT', 7.75, 2.12, 3, C.accent1);
  const roles = [
    ['Buyer', 'Needs a short list of suppliers that meet the spec'],
    ['Seller', 'Wants qualified leads, not irrelevant enquiries'],
    ['Collaborator', 'Wants a partner with complementary capability'],
  ];
  roles.forEach((r, i) => {
    const y = 2.55 + i * 0.95;
    textbox(s, r[0], 7.75, y, 4.5, 0.35, { fontSize: 15, bold: true, color: C.text1 });
    textbox(s, r[1], 7.75, y + 0.36, 4.5, 0.45, { fontSize: 13, color: C.text2 });
  });
  textbox(s, 'One company is often all three at once.', 7.75, 5.55, 4.5, 0.5, {
    fontSize: 13, bold: true, color: C.accent1,
  });
  note(s, 'A directory with a search box is the problem, not the solution.', 6.45);
  s.addNotes('The data model must allow one company to be buyer, seller and collaborator at the same time.');
}

// ---------- 7. DealFlow build ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('DealFlow · what to build', { placeholder: 'title' });
  s.addText('A platform that returns ranked, explained, two-sided matches.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.0, 4.45, C.background1);
  label(s, 'MVP', 1.0, 2.12, 2, C.accent1);
  bullets(s, [
    'Company profile: capabilities, needs, commercial terms',
    'Structured intake from free text',
    'Two-sided matching, not just same-industry matching',
    'Match explanation with concrete reasons',
    'Filters: location, industry, size, budget, certification',
    'Connection request with a generated introduction',
  ], 1.0, 2.55, 5.45, 3.55, { fontSize: 14, spaceAfter: 8 });

  card(s, 6.95, 1.85, 5.65, 4.45, C.background1);
  label(s, 'DEMO · SHARMA FOODS', 7.25, 2.12, 4, C.accent1);
  const steps = [
    'Enters the need in plain language',
    'System builds a structured profile',
    'Top matches with score and reasons',
    'A match for spare capacity too',
    'Sends request with generated intro',
    'Other side sees why it matched',
  ];
  steps.forEach((st, i) => {
    const y = 2.52 + i * 0.57;
    circleNum(s, 7.25, y, 0.4, C.accent6, String(i + 1), C.text1, 11);
    textbox(s, st, 7.78, y - 0.02, 4.55, 0.42, { fontSize: 13.5, color: C.text1 });
  });
  note(s, 'Stretch: trust score · opportunity feed · multi-party matches · deal pipeline.', 6.5);
  s.addNotes('Hard constraints such as region, FSSAI certification and minimum order quantity must exclude a match, not merely lower its score.');
}

// ---------- 8. HCE problem ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Track 2 · Human Capital Exchange', { placeholder: 'title' });
  s.addText('What if companies could find hidden talent already on the payroll?', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.5, 4.4, C.background1);
  label(s, "WHAT'S BROKEN", 1.0, 2.12, 3, C.accent2);
  bullets(s, [
    'Skill data is stale — collected at hiring',
    'Self-reported and unstructured',
    'Evidence scattered across projects, tickets and code',
    'Staffing depends on who the manager knows',
    'Hire-versus-train decisions have no numbers',
  ], 1.0, 2.55, 5.9, 3.5, { fontSize: 14, spaceAfter: 11 });

  card(s, 7.45, 1.85, 5.15, 4.4, C.background1);
  label(s, 'WHO FEELS IT', 7.75, 2.12, 3, C.accent2);
  const roles = [
    ['Project lead', 'Needs the right people quickly'],
    ['HR / L&D lead', 'Needs a true view of skills and gaps'],
    ['Employee', 'Wants projects that use their skills'],
    ['Leadership', 'Must decide: train, move or hire'],
  ];
  roles.forEach((r, i) => {
    const y = 2.5 + i * 0.75;
    textbox(s, r[0], 7.75, y, 4.5, 0.35, { fontSize: 14, bold: true, color: C.text1 });
    textbox(s, r[1], 7.75, y + 0.34, 4.5, 0.35, { fontSize: 12.5, color: C.text2 });
  });
  textbox(s, 'The best person may have a job title that hides the skill.', 7.75, 5.6, 4.5, 0.5, {
    fontSize: 12.5, bold: true, color: C.accent2,
  });
  note(s, 'Skills change faster than HR records.', 6.45);
  s.addNotes('Emphasise evidence over self-report. The non-obvious match is the heart of this track.');
}

// ---------- 9. HCE build ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('HCE · what to build', { placeholder: 'title' });
  s.addText('A skills platform that maps skills, recommends people and shows gaps.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.0, 4.45, C.background1);
  label(s, 'MVP', 1.0, 2.12, 2, C.accent2);
  bullets(s, [
    'Skill profile per employee, with evidence',
    'Skill extraction from CVs and work summaries',
    'Skill normalisation (React = ReactJS = React.js)',
    'Project requirement intake in plain language',
    'Internal match with reasons and availability',
    'Gap view for a team or the whole company',
  ], 1.0, 2.55, 5.45, 3.55, { fontSize: 14, spaceAfter: 8 });

  card(s, 6.95, 1.85, 5.65, 4.45, C.background1);
  label(s, 'DEMO · NIMBUS RETAIL', 7.25, 2.12, 4, C.accent2);
  const steps = [
    'Project lead describes the project',
    'Required skills and levels extracted',
    'Internal candidates with evidence',
    'At least one non-obvious match',
    'Remaining gap: train / move / hire',
    'Roles filled vs external hires',
  ];
  steps.forEach((st, i) => {
    const y = 2.52 + i * 0.57;
    circleNum(s, 7.25, y, 0.4, C.accent6, String(i + 1), C.text1, 11);
    textbox(s, st, 7.78, y - 0.02, 4.55, 0.42, { fontSize: 13.5, color: C.text1 });
  });
  note(s, 'Rules: evidence for every skill · no protected attributes · recommend, do not decide · no surveillance.', 6.5);
  s.addNotes('This track handles data about people. A human approves every assignment; the system only suggests.');
}

// ---------- 10. Price Pulse problem ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Track 3 · Price Pulse', { placeholder: 'title' });
  s.addText('Every business has a pricing blind spot.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.5, 4.4, C.background1);
  label(s, "WHAT'S BROKEN", 1.0, 2.12, 3, C.accent3);
  bullets(s, [
    'Competitor checks are manual and soon stale',
    'Same product, different names and pack sizes',
    'Demand signals stay invisible',
    'Market data is not linked to own costs and sales',
    'Charts do not tell an owner what to do Monday',
    'Existing tools cost too much for a small shop',
  ], 1.0, 2.55, 5.9, 3.5, { fontSize: 14, spaceAfter: 7 });

  card(s, 7.45, 1.85, 5.15, 4.4, C.background1);
  label(s, 'WHO FEELS IT', 7.75, 2.12, 3, C.accent3);
  const roles = [
    ['Small retailer / D2C owner', 'Is each product priced right?'],
    ['Marketplace seller', 'Stay competitive without a price war'],
    ['Local service business', 'No view of the local price range'],
  ];
  roles.forEach((r, i) => {
    const y = 2.55 + i * 1.0;
    textbox(s, r[0], 7.75, y, 4.5, 0.4, { fontSize: 14.5, bold: true, color: C.text1 });
    textbox(s, r[1], 7.75, y + 0.42, 4.5, 0.45, { fontSize: 13, color: C.text2 });
  });
  textbox(s, 'The user has ten minutes and no analyst.', 7.75, 5.6, 4.5, 0.5, {
    fontSize: 13, bold: true, color: C.accent3,
  });
  note(s, 'Give an answer, not a dashboard to study.', 6.45);
  s.addNotes('The user has little time, no analyst and a small budget. The product must give a clear answer.');
}

// ---------- 11. Price Pulse build ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Price Pulse · what to build', { placeholder: 'title' });
  s.addText('Combine legal market data with the owner\'s numbers, then recommend a price.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 6.0, 4.45, C.background1);
  label(s, 'MVP', 1.0, 2.12, 2, C.accent3);
  bullets(s, [
    'Business data import from CSV',
    'Competitor prices from legal sources',
    'Product matching by unit price',
    'Price position: lowest, median, highest',
    'Price recommendation with reasons',
    'Guardrail: never below cost + minimum margin',
  ], 1.0, 2.55, 5.45, 3.55, { fontSize: 14, spaceAfter: 8 });

  card(s, 6.95, 1.85, 5.65, 4.45, C.background1);
  label(s, 'DEMO · GREENLEAF ORGANICS', 7.25, 2.12, 4.6, C.accent3);
  const steps = [
    'Upload catalogue and three months of sales',
    'Collect competitor prices and match products',
    'Show price position for every product',
    'Flag one overpriced, one underpriced item',
    'Recommend a new price with margin effect',
    'Run a what-if; accept or reject',
  ];
  steps.forEach((st, i) => {
    const y = 2.52 + i * 0.57;
    circleNum(s, 7.25, y, 0.4, C.accent6, String(i + 1), C.text1, 11);
    textbox(s, st, 7.78, y - 0.02, 4.55, 0.42, { fontSize: 13.5, color: C.text1 });
  });
  note(s, 'Legal data only: synthetic, open licences, official APIs, allowed public pages. No login scraping, no rate-limit bypass, no personal data.', 6.5, C.text2, 11.5);
  s.addNotes('Legal data collection is part of the score. Label every data point with its source and date, and label projected margin gains as simulations.');
}

// ---------- Section: participation ----------
sec = 'How to participate';
pres.addSection({ title: sec });

// ---------- 12. Pick your track ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Pick your track', { placeholder: 'title' });
  s.addText('You only need one. Choose where you can show a clear, explained result.', { placeholder: 'body' });

  const hdr = () => ({ bold: true, color: C.text1, fontSize: 13, fill: { color: C.accent6 }, valign: 'ctr' });
  const cell = (bold) => ({ color: C.text1, fontSize: 14, fill: { color: C.background1 }, valign: 'ctr', bold: !!bold });
  const rows = [
    [
      { text: 'Track', options: hdr() },
      { text: 'Good fit if you like', options: hdr() },
      { text: 'Core logic', options: hdr() },
      { text: 'Starter data', options: hdr() },
    ],
    [
      { text: 'DealFlow', options: cell(true) },
      { text: 'Marketplaces, matching, NLP intake', options: cell(false) },
      { text: 'Two-sided scoring + hard constraints', options: cell(false) },
      { text: 'companies.json', options: cell(false) },
    ],
    [
      { text: 'Human Capital Exchange', options: cell(true) },
      { text: 'HR tech, graphs, people analytics', options: cell(false) },
      { text: 'Skill extraction + gap analysis', options: cell(false) },
      { text: 'employees.json + projects.json', options: cell(false) },
    ],
    [
      { text: 'Price Pulse', options: cell(true) },
      { text: 'Pricing, data pipelines, recommenders', options: cell(false) },
      { text: 'Unit-price matching + guardrails', options: cell(false) },
      { text: '3 CSV files', options: cell(false) },
    ],
  ];
  s.addTable(rows, {
    x: 0.7, y: 2.0, w: 11.93, h: 4.05,
    colW: [2.55, 3.4, 3.55, 2.43],
    rowH: [0.6, 1.15, 1.15, 1.15],
    border: { type: 'solid', color: C.accent6, pt: 1 },
    margin: 0.12,
  });
  note(s, 'Full statements are in problem-statements/. Starter data is synthetic — extend it.', 6.35);
  s.addNotes('Teams should choose one track. A focused solution that runs end to end scores better than three shallow ones.');
}

// ---------- 13. Five steps ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('How to join · five steps', { placeholder: 'title' });
  s.addText('From zero to a running demo in five moves.', { placeholder: 'body' });

  const steps = ['Clone the repo', 'Read your track', 'Explore starter data', 'Create your team folder', 'Copy template, build'];
  steps.forEach((st, i) => {
    const cx = 1.85 + i * 2.38;
    circleNum(s, cx - 0.48, 2.15, 0.96, [C.accent1, C.accent2, C.accent3, C.accent5, C.accent4][i], String(i + 1), C.text1, 20);
    textbox(s, st, cx - 1.12, 3.35, 2.24, 1.0, {
      align: 'center', fontSize: 14, bold: true, color: C.text1, valign: 'top',
    });
  });

  card(s, 0.7, 4.95, 11.93, 0.95, C.text1);
  textbox(s, 'git clone https://github.com/Core-Collegium/HackNova-2026.git', 1.0, 5.07, 11.4, 0.7, {
    fontSize: 16, color: C.background1,
  });
  note(s, 'Any language, framework or AI model. Seed the data and build the core logic first.', 6.3);
  s.addNotes('Step 4: create teams/<your-team-name>/. Step 5: copy SUBMISSION_TEMPLATE.md into that folder as README.md.');
}

// ---------- 14. Repo / team folder ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Your repo, your folder', { placeholder: 'title' });
  s.addText('Everything you submit lives in one team folder.', { placeholder: 'body' });

  card(s, 0.7, 1.85, 5.6, 4.45, C.text1);
  label(s, 'REPO LAYOUT', 1.0, 2.1, 3, C.accent1);
  textbox(s,
    '.\n'
    + '├── README.md\n'
    + '├── problem-statements/\n'
    + '├── sample-data/\n'
    + '├── SUBMISSION_TEMPLATE.md\n'
    + '├── JUDGING.md\n'
    + '└── teams/\n'
    + '    └── <your-team-name>/',
    1.0, 2.6, 5.0, 3.4, { fontSize: 14, color: C.background1, valign: 'top' }
  );

  const rules = [
    ['1', 'One folder per team', 'teams/<your-team-name>/', C.accent1],
    ['2', 'Copy the template', 'SUBMISSION_TEMPLATE.md → README.md', C.accent2],
    ['3', 'Never commit secrets', 'Use .env (git-ignored); list variable names only', C.accent3],
  ];
  rules.forEach((r, i) => {
    const y = 1.85 + i * 1.5;
    card(s, 6.55, y, 6.05, 1.35, C.background1);
    circleNum(s, 6.85, y + 0.37, 0.6, r[3], r[0], C.text1, 14);
    textbox(s, r[1], 7.65, y + 0.22, 4.7, 0.42, { fontSize: 15, bold: true, color: C.text1 });
    textbox(s, r[2], 7.65, y + 0.68, 4.7, 0.5, { fontSize: 12.5, color: C.text2 });
  });
  note(s, 'Keep all code and your README inside your team folder.', 6.5);
  s.addNotes('The .gitignore already excludes .env, secrets, dependencies and build output.');
}

// ---------- Section: judging and submission ----------
sec = 'Judging and submission';
pres.addSection({ title: sec });

// ---------- 15. Judging weights ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText("How you'll be judged", { placeholder: 'title' });
  s.addText('Half the score is problem fit plus a product that actually runs.', { placeholder: 'body' });

  const crit = [
    ['Problem fit', 25, C.accent1],
    ['Working product', 25, C.accent2],
    ['Core logic quality', 20, C.accent5],
    ['Business viability', 15, C.accent3],
    ['Responsible data use', 10, C.accent4],
    ['Presentation', 5, C.text2],
  ];
  crit.forEach((c, i) => {
    const y = 1.95 + i * 0.72;
    textbox(s, c[0], 0.8, y, 3.0, 0.55, { fontSize: 15, bold: true, color: C.text1 });
    card(s, 3.9, y + 0.13, 6.5, 0.3, C.accent6);
    card(s, 3.9, y + 0.13, 6.5 * (c[1] / 25), 0.3, c[2]);
    textbox(s, c[1] + '%', 10.65, y, 1.0, 0.55, { fontSize: 15, bold: true, color: C.text1 });
  });
  note(s, 'Criteria are proposed; organisers confirm the weights before the event.', 6.45);
  s.addNotes('Judges score what runs. Explain recommendations and label simulations honestly to avoid losing marks.');
}

// ---------- 16. Must show / score lowers ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('What every team must show', { placeholder: 'title' });
  s.addText('Four things, or the demo does not count.', { placeholder: 'body' });

  const must = [
    ['1', 'The demo scenario, live', 'Run it end to end — not a video.', C.accent1],
    ['2', 'One metric with a number', 'Name it, measure it, show the method.', C.accent2],
    ['3', 'What is mocked', 'Mark simulated parts in the README and demo.', C.accent3],
    ['4', 'Your data sources', 'Legal sources, with the source and date.', C.accent5],
  ];
  must.forEach((m, i) => {
    const x = i % 2 === 0 ? 0.7 : 6.78;
    const y = i < 2 ? 1.9 : 4.15;
    card(s, x, y, 5.8, 2.0, C.background1);
    circleNum(s, x + 0.28, y + 0.42, 0.6, m[3], m[0], C.text1, 14);
    textbox(s, m[1], x + 1.05, y + 0.3, 4.4, 0.5, { fontSize: 16, bold: true, color: C.text1 });
    textbox(s, m[2], x + 1.05, y + 0.92, 4.4, 0.75, { fontSize: 13.5, color: C.text2, valign: 'top' });
  });
  note(s, 'Lower scores: slides-only demos · unexplained recommendations · simulations shown as results · data used against its terms.', 6.45, C.text2, 11.5);
  s.addNotes('A metric with a number and the method is required. Do not present a simulated result as a measured one.');
}

// ---------- 17. Submission README ----------
{
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: sec });
  s.addText('Your submission README', { placeholder: 'title' });
  s.addText('Copy the template into your team folder and fill every section.', { placeholder: 'body' });

  const blocks = [
    ['1', 'What & who', ['Project name', 'Track, team, members', 'What it does'], C.accent1],
    ['2', 'Demo & run', ['Live link', 'Exact commands from a clean clone', 'Env variable names'], C.accent2],
    ['3', 'How & proof', ['Architecture + core logic', 'Demo scenario coverage', 'Metric + method', 'Real vs mocked'], C.accent3],
    ['4', 'Business & next', ['Data sources', 'Business model', 'Next steps'], C.accent5],
  ];
  blocks.forEach((b, i) => {
    const x = 0.7 + i * 3.04;
    card(s, x, 1.9, 2.79, 3.85, C.background1);
    circleNum(s, x + 0.25, 2.2, 0.58, b[3], b[0], C.text1, 13);
    textbox(s, b[1], x + 0.25, 2.95, 2.3, 0.5, { fontSize: 15, bold: true, color: C.text1 });
    bullets(s, b[2], x + 0.25, 3.55, 2.32, 2.0, { fontSize: 13, spaceAfter: 7 });
  });
  card(s, 0.7, 5.95, 11.93, 0.7, C.accent6);
  textbox(s, 'A judge should be able to run and verify your product using only your README.', 1.0, 6.02, 11.4, 0.56, {
    fontSize: 14, bold: true, color: C.text1,
  });
  s.addNotes('The template is SUBMISSION_TEMPLATE.md in the repo root. Copy it as teams/<your-team-name>/README.md.');
}

// ---------- Section: close ----------
sec = 'Close';
pres.addSection({ title: sec });

// ---------- 18. Closing ----------
{
  const s = pres.addSlide({ masterName: 'Closing', sectionTitle: sec });
  s.addText('Get building.', { placeholder: 'title' });
  s.addText('Pick a track. Clone the repo. Show a working demo.', { placeholder: 'body' });
  circleNum(s, 5.75, 1.25, 0.46, C.accent1, '', C.text1, 10);
  circleNum(s, 6.43, 1.25, 0.46, C.accent2, '', C.text1, 10);
  circleNum(s, 7.11, 1.25, 0.46, C.accent3, '', C.text1, 10);
  textbox(s,
    '#HackNova2026   #SIRT   #CSEAlliedBranches   #Bhopal   #CoreCollegium   #KnowvyTechnologies   #CodeCrate',
    1.2, 6.7, 10.9, 0.4, { align: 'center', fontSize: 11, color: C.accent6 }
  );
  s.addNotes('Repo: github.com/Core-Collegium/HackNova-2026. Contact details are still TBD in the README — ask an organiser.');
}

// ---------- Write ----------
(async () => {
  const out = 'HackNova-2026.pptx';
  await pres.writeFile({ fileName: out });
  console.log('Wrote ' + out + ' with ' + pres.slides.length + ' slides');
  console.log('Next: apply theme.json with scripts/apply_theme.js (see README.md).');
})();
