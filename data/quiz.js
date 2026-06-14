/* Quiz engine — auto-generates a large, varied question bank from the flashcard
   content, with plausible distractors. Also wraps window.claude.complete to
   generate fresh questions on demand. Pure data; no DOM. */
(function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sample(arr, n, exclude) {
    const pool = arr.filter(x => !exclude || !exclude.includes(x));
    return shuffle(pool).slice(0, n);
  }
  function firstSentence(t) {
    const m = t.match(/^[^.!?]*[.!?]/);
    return (m ? m[0] : t).trim();
  }

  // Pull candidate "key terms" from an answer for cloze deletions.
  function keyTerms(answer) {
    const terms = new Set();
    // numbers with optional unit (24 hours, 50mm, 110mm, 1.5D, 21)
    (answer.match(/\b\d+(?:\.\d+)?\s?(?:mm|hours?|hrs?|days?|D|%)?\b/g) || [])
      .forEach(t => { if (/\d/.test(t)) terms.add(t.trim()); });
    // Proper / domain nouns: capitalised words not at sentence start, or known acronyms
    (answer.match(/\b[A-Z]{2,}\b/g) || []).forEach(t => terms.add(t));
    // multi-word capitalised phrases
    (answer.match(/\b(?:[A-Z][a-z]+(?:\s|-)){1,2}[A-Z][a-z]+\b/g) || []).forEach(t => terms.add(t));
    return [...terms].filter(t => t.length >= 2 && t.length <= 24);
  }

  let _seq = 0;
  const uid = () => "q" + (++_seq);

  /* Build questions from one card given a distractor pool of OTHER cards. */
  function questionsForCard(card, pool) {
    const out = [];
    const otherAnswers = pool.filter(c => c.id !== card.id).map(c => c.a);

    // 1) Multiple choice — recall the correct answer
    if (otherAnswers.length >= 3) {
      const distract = sample(otherAnswers, 3).map(firstSentence);
      const correctText = firstSentence(card.a);
      const opts = shuffle([{ text: correctText, correct: true },
        ...distract.map(t => ({ text: t, correct: false }))])
        .map((o, i) => ({ id: i, text: o.text, correct: o.correct }));
      // guard against an accidental duplicate of the correct option
      if (new Set(opts.map(o => o.text)).size === opts.length) {
        out.push({ id: uid(), type: "mcq", subjectId: card.subjectId, topicId: card.topicId,
          topicName: card.topicName, prompt: card.q, options: opts,
          explanation: card.a, source: "bank" });
      }
    }

    // 2) Cloze — blank a key term from the answer
    const terms = keyTerms(card.a);
    if (terms.length) {
      const term = terms.sort((a, b) => b.length - a.length)[0];
      const blanked = card.a.replace(term, "‗‗‗‗");
      // distractor terms from other cards
      const otherTerms = [];
      pool.forEach(c => { if (c.id !== card.id) keyTerms(c.a).forEach(t => otherTerms.push(t)); });
      const distract = sample([...new Set(otherTerms)].filter(t => t !== term), 3);
      if (distract.length >= 2) {
        const opts = shuffle([{ text: term, correct: true },
          ...distract.map(t => ({ text: t, correct: false }))])
          .map((o, i) => ({ id: i, text: o.text, correct: o.correct }));
        out.push({ id: uid(), type: "cloze", subjectId: card.subjectId, topicId: card.topicId,
          topicName: card.topicName, prompt: blanked, promptLead: "Fill the blank:",
          options: opts, explanation: card.a, source: "bank" });
      }
    }

    // 3) True / False — sometimes pair the question with a wrong answer
    if (otherAnswers.length >= 1) {
      const makeFalse = Math.random() < 0.5;
      const shown = makeFalse ? firstSentence(sample(otherAnswers, 1)[0]) : firstSentence(card.a);
      const isTrue = !makeFalse;
      out.push({ id: uid(), type: "truefalse", subjectId: card.subjectId, topicId: card.topicId,
        topicName: card.topicName,
        prompt: card.q, claim: shown,
        options: [{ id: 0, text: "True", correct: isTrue }, { id: 1, text: "False", correct: !isTrue }],
        explanation: card.a, source: "bank" });
    }
    return out;
  }

  /* Questions adopted from NotebookLM (window.NLM_QUIZ, keyed "subject.section").
     Stored raw {prompt, options:[string], correctIndex, explanation}; converted to
     engine shape here with the option order reshuffled per attempt. */
  function nlmQuestionsFor(cards) {
    const map = window.NLM_QUIZ || {};
    const gids = [...new Set(cards.map(c => c.subjectId + "." + (c.sectionId || c.topicId)))];
    const out = [];
    gids.forEach(g => (map[g] || []).forEach(raw => out.push(raw)));
    return out;
  }
  function nlmToEngine(raw) {
    const opts = shuffle(raw.options.map((t, i) => ({ text: String(t), correct: i === raw.correctIndex })))
      .map((o, i) => ({ id: i, text: o.text, correct: o.correct }));
    return { id: uid(), type: "mcq", subjectId: raw.subjectId, topicId: raw.sectionId,
      topicName: raw.sectionName, prompt: raw.prompt, options: opts,
      explanation: raw.explanation || "", source: "nlm" };
  }

  /* Generate a bank for a set of cards. distractorScope = all cards to draw
     distractors from (e.g. whole subject) so wrong options stay on-topic.
     NotebookLM-adopted questions for the in-scope sections are mixed in. */
  function generateBank(cards, distractorScope, opts) {
    const pool = distractorScope && distractorScope.length ? distractorScope : cards;
    let bank = [];
    cards.forEach(c => { bank = bank.concat(questionsForCard(c, pool)); });
    bank = bank.concat(nlmQuestionsFor(cards).map(nlmToEngine));
    bank = shuffle(bank);
    if (opts && opts.limit) bank = bank.slice(0, opts.limit);
    return bank;
  }

  function countPossible(cards, scope) {
    // up to 3 generated per card + every adopted NotebookLM question
    return cards.length * 3 + nlmQuestionsFor(cards).length;
  }

  /* ---- AI generation via window.claude.complete ---- */
  async function aiGenerate(topic, subject, count) {
    if (!window.claude || !window.claude.complete) throw new Error("AI unavailable");
    const c = topic.concept;
    const context = [
      "Subject: " + subject.name,
      "Topic: " + topic.name,
      "Core principle: " + c.principle,
      "Why it matters: " + c.why,
      "Key points:",
      ...c.sections.flatMap(s => [s.heading + ": " + s.body, ...(s.points || [])])
    ].join("\n");

    const prompt =
      "You are writing exam questions for a learner studying the material below.\n\n" +
      context +
      "\n\nWrite " + count + " multiple-choice questions that test understanding (not trivia). " +
      "Each must have exactly 4 options with ONE correct. Vary difficulty. " +
      "Return ONLY a JSON array, no prose, each item: " +
      '{"prompt": string, "options": [string,string,string,string], "correctIndex": number, "explanation": string}.';

    const raw = await window.claude.complete({ messages: [{ role: "user", content: prompt }] });
    let txt = String(raw).trim();
    // strip code fences if present
    txt = txt.replace(/^```(?:json)?/i, "").replace(/```$/,"").trim();
    const start = txt.indexOf("["), end = txt.lastIndexOf("]");
    if (start === -1 || end === -1) throw new Error("Bad AI response");
    const arr = JSON.parse(txt.slice(start, end + 1));
    return arr.filter(q => q && Array.isArray(q.options) && q.options.length === 4
        && typeof q.correctIndex === "number")
      .map(q => ({
        id: uid(), type: "mcq", subjectId: subject.id, topicId: topic.id, topicName: topic.name,
        prompt: q.prompt,
        options: q.options.map((t, i) => ({ id: i, text: String(t), correct: i === q.correctIndex })),
        explanation: q.explanation || "", source: "ai"
      }));
  }

  window.QUIZ = { generateBank, aiGenerate, countPossible, shuffle };
})();