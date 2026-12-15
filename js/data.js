/* Blocks of the 21-minute session. budget = seconds. Edit names/order here. */
window.SECTIONS = [
  { id: 'intro',   short: 'START',    name: 'Opening',                 speaker: 'Team',                        budget: 0   },
  { id: 'context', short: 'CONTEXT',  name: 'Context (video)',         speaker: 'Rodrigo Morales',             budget: 218 },
  { id: 'entry',   short: 'ENTRY',    name: 'Entry mode',              speaker: 'Santiago Sánchez Ruíz',               budget: 204 },
  { id: 'oli',     short: 'OLI · JIS',name: 'OLI & Just-in-Sequence',  speaker: 'Sara Gámez',                  budget: 204 },
  { id: 'risk',    short: 'RISK',     name: 'Regulation & risk',       speaker: 'María Victoria Ruisanchez',  budget: 204 },
  { id: 'plan',    short: 'PLAN',     name: 'Plan 2027–2030',          speaker: 'Lucía Camacho',               budget: 204 },
  { id: 'close',   short: 'VERDICT',  name: 'Capital & verdict',       speaker: 'Beltrán García San Miguel',   budget: 204 }
];
window.TOTAL_BUDGET = 21 * 60;

/* Chapters of Rodrigo's video (seconds). Must match GUION_VIDEO_RODRIGO.md */
window.CHAPTERS = [
  { t: 0, label: 'The sequence' },
  { t: 34.3, label: 'The company' },
  { t: 84.5, label: 'Host market' },
  { t: 135.2, label: 'The plants' },
  { t: 177.4, label: 'Three questions' },
  { t: 201.7, label: 'The answer' }
];
window.VIDEO_LENGTH = 217.77;
window.VIDEO_SRC = 'assets/video/context.mp4';
