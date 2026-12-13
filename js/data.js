/* Blocks of the 21-minute session. budget = seconds. Edit names/order here. */
window.SECTIONS = [
  { id: 'intro',   short: 'START',    name: 'Opening',                 speaker: 'Team',                        budget: 0   },
  { id: 'context', short: 'CONTEXT',  name: 'Context (video)',         speaker: 'Rodrigo Morales',             budget: 240 },
  { id: 'entry',   short: 'ENTRY',    name: 'Entry mode',              speaker: 'Santi Sanchez',               budget: 204 },
  { id: 'oli',     short: 'OLI · JIS',name: 'OLI & Just-in-Sequence',  speaker: 'Sara Gamez',                  budget: 204 },
  { id: 'risk',    short: 'RISK',     name: 'Regulation & risk',       speaker: 'Maria Victoria Rui Sanchez',  budget: 204 },
  { id: 'plan',    short: 'PLAN',     name: 'Plan 2027–2030',          speaker: 'Lucia Camacho',               budget: 204 },
  { id: 'close',   short: 'VERDICT',  name: 'Capital & verdict',       speaker: 'Beltran Garcia San Miguel',   budget: 204 }
];
window.TOTAL_BUDGET = 21 * 60;

/* Chapters of Rodrigo's video (seconds). Must match GUION_VIDEO_RODRIGO.md */
window.CHAPTERS = [
  { t: 0,     label: 'The sequence' },
  { t: 37.1,  label: 'The company' },
  { t: 94.4,  label: 'Host market' },
  { t: 147.1, label: 'The plants' },
  { t: 196.3, label: 'Three questions' },
  { t: 223.4, label: 'The answer' }
];
window.VIDEO_LENGTH = 240.33;
window.VIDEO_SRC = 'assets/video/context.mp4';
