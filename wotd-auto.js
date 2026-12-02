const STOP_WORDS = new Set([
  "the", "and", "for", "are", "but", "not", "you", "all", "can", "her",
  "was", "one", "our", "out", "day", "get", "has", "him", "his", "how",
  "man", "new", "now", "old", "see", "two", "way", "who", "boy", "did",
  "its", "let", "put", "say", "she", "too", "use", "with", "have", "this",
  "that", "from", "they", "been", "were", "said", "each", "which", "their",
  "there", "will", "would", "could", "should", "into", "than", "then"
]);

function extractCandidatesFromLessons(lessons = []) {
  const candidates = [];

  for (const lesson of lessons) {
    const sentences = Array.isArray(lesson.sentences)
      ? lesson.sentences
      : String(lesson.text || "").split(/(?<=[.!?])\s+/);

    for (const rawSentence of sentences) {
      const sentence = String(rawSentence || "").trim();
      if (!sentence) continue;

      const tokens = sentence.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || [];
      tokens.forEach((rawToken, idx) => {
        const clean = rawToken.replace(/^[-']+|[-']+$/g, "").toLowerCase();
        const isSentenceStart = idx === 0;

        if (clean.length < 5 || clean.length > 15) return;
        if (STOP_WORDS.has(clean)) return;
        if (!isSentenceStart && /^[A-Z]/.test(rawToken)) return;

        candidates.push({
          w: clean,
          ex: sentence,
          lessonId: lesson.id || "",
          lv: lesson.lv || 1
        });
      });
    }
  }

  return candidates;
}

function scoreCandidate(item, usedSet) {
  if (!item || usedSet.has(item.w)) return -999;

  let score = 0;
  if (item.w.length >= 6 && item.w.length <= 12) score += 15;
  else score += 5;

  score += Number(item.lv || 1) * 5;

  const wordCount = item.ex.split(/\s+/).length;
  if (wordCount >= 6 && wordCount <= 24) score += 10;

  return score;
}

function pickAutoWotd(lessons, existingWotd = [], historyWords = []) {
  const usedSet = new Set([
    ...existingWotd.map((x) => String(x.w || "").toLowerCase()),
    ...historyWords.map((x) => String(x || "").toLowerCase())
  ]);

  const mapByWord = new Map();
  for (const cand of extractCandidatesFromLessons(lessons)) {
    const currentScore = scoreCandidate(cand, usedSet);
    if (currentScore < 0) continue;

    const prev = mapByWord.get(cand.w);
    if (!prev || currentScore > prev.score) {
      mapByWord.set(cand.w, { ...cand, score: currentScore });
    }
  }

  return Array.from(mapByWord.values()).sort((a, b) => b.score - a.score);
}

function getDailyAutoWotd(lessons, existingWotd = [], historyWords = [], dateKey = "") {
  const day = dateKey || new Date().toISOString().slice(0, 10);
  const storageKey = `rb_auto_wotd_${day}`;

  try {
    const cached = localStorage.getItem(storageKey);
    if (cached) return JSON.parse(cached);
  } catch (_) {}

  const ranked = pickAutoWotd(lessons, existingWotd, historyWords);
  const pool = ranked.slice(0, 15);
  if (!pool.length) return null;

  let hash = 0;
  for (let i = 0; i < day.length; i++) {
    hash = (hash * 31 + day.charCodeAt(i)) >>> 0;
  }

  const chosen = pool[hash % pool.length];
  try {
    localStorage.setItem(storageKey, JSON.stringify(chosen));
  } catch (_) {}

  return chosen;
}
