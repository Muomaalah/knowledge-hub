/* Data helpers — walk Subject → Resource → Section, flatten cards with stable ids.
   Cards keep topicId/topicName aliases so the SRS, quiz and analytics engines
   (which were written against the old "topic" model) keep working unchanged. */

// Global id for a section (stable across resources; section ids unique within a subject).
function sectionGid(subjectId, sectionId) { return subjectId + "." + sectionId; }

function sectionCards(subject, section) {
  return (section.cards || []).map((c, i) => ({
    id: sectionGid(subject.id, section.id) + "." + i,
    q: c.q, a: c.a,
    sectionId: section.id, sectionName: section.name,
    subjectId: subject.id,
    topicId: section.id, topicName: section.name   // aliases for legacy engines
  }));
}
// alias kept for review/quiz components that still say "topic"
const topicCards = sectionCards;

function resourceCards(subject, resource) {
  return (resource.sections || []).flatMap(s => sectionCards(subject, s));
}
function subjectCards(subject) {
  return (subject.resources || []).flatMap(r => resourceCards(subject, r));
}
function allCards() {
  return window.STUDY_DATA.subjects.flatMap(subjectCards);
}

// [{subject, resource, section}] across a subject — used by library/progress views.
function subjectSections(subject) {
  return (subject.resources || []).flatMap(r => (r.sections || []).map(s => ({ subject, resource: r, section: s })));
}

function sectionProgress(state, subject, section) {
  const cards = sectionCards(subject, section);
  if (!cards.length) return 0;
  let learned = 0;
  cards.forEach(c => { const r = SRS.get(state, c.id); if (!SRS.isNew(r) && r.reps >= 1) learned++; });
  return Math.round((learned / cards.length) * 100);
}
const topicProgress = (state, subject, section) => sectionProgress(state, subject, section);

function resourceProgress(state, subject, resource) {
  const cards = resourceCards(subject, resource);
  if (!cards.length) return 0;
  let learned = 0;
  cards.forEach(c => { const r = SRS.get(state, c.id); if (!SRS.isNew(r) && r.reps >= 1) learned++; });
  return Math.round((learned / cards.length) * 100);
}

// How many digest layers a section exposes, and how many are unlocked so far.
function sectionLayerInfo(subject, section) {
  const total = (section.digests || []).length;
  const stored = window.GAMIFY ? GAMIFY.unlockedCount(sectionGid(subject.id, section.id)) : 0;
  const unlocked = Math.min(total, Math.max(total > 0 ? 1 : 0, stored));
  return { total, unlocked };
}

Object.assign(window, {
  sectionGid, sectionCards, topicCards, resourceCards, subjectCards, allCards,
  subjectSections, sectionProgress, topicProgress, resourceProgress, sectionLayerInfo
});
