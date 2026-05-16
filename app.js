// Speisekarte — German menu learning app
// Vanilla JS. No build step. Uses Web Speech API for pronunciation,
// localStorage for spaced-repetition-style flashcard progress.

(() => {
  // ---------- SPEECH SYNTHESIS ----------
  let germanVoice = null;
  function loadVoice() {
    const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    // Prefer a native German voice; fall back to anything starting with "de"
    germanVoice =
      voices.find(v => /^de(-|_)?DE/i.test(v.lang)) ||
      voices.find(v => /^de(-|_)?AT/i.test(v.lang)) ||
      voices.find(v => /^de/i.test(v.lang)) ||
      null;
  }
  if (window.speechSynthesis) {
    loadVoice();
    speechSynthesis.onvoiceschanged = loadVoice;
  }

  function speak(text, rate = 0.9) {
    if (!window.speechSynthesis || !text) return;
    speechSynthesis.cancel();
    // Strip the article-in-the-noun-display ("die Speisekarte" → "Speisekarte" reads more naturally,
    // but keeping the article is also fine — leave as-is so learners hear it).
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    if (germanVoice) u.voice = germanVoice;
    u.rate = rate;
    u.pitch = 1;
    speechSynthesis.speak(u);
  }

  function speakSlow(text) { speak(text, 0.7); }

  // ---------- TAB SWITCHING ----------
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");
  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      t.classList.add("active");
      document.getElementById(t.dataset.tab).classList.add("active");
    });
  });

  // ---------- HELPERS ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function categoryById(id) { return CATEGORIES.find(c => c.id === id); }

  function escapeHtml(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- BROWSE TAB ----------
  const categoryGrid = $("#categoryGrid");
  const vocabList = $("#vocabList");
  const searchInput = $("#search");
  const categoryFilter = $("#categoryFilter");

  let activeCategory = "all";

  function buildCategoryUI() {
    // Populate category dropdown
    CATEGORIES.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.emoji}  ${c.label}`;
      categoryFilter.appendChild(opt);
    });
    // Build category tiles
    const allTile = makeCategoryTile({ id: "all", label: "All", emoji: "✨" });
    categoryGrid.appendChild(allTile);
    CATEGORIES.forEach(c => categoryGrid.appendChild(makeCategoryTile(c)));
    updateActiveTile();
  }

  function makeCategoryTile(c) {
    const div = document.createElement("button");
    div.className = "cat-tile";
    div.dataset.cat = c.id;
    const subtitle = c.de ? `<span class="cat-de">${escapeHtml(c.de)}</span>` : "";
    div.innerHTML = `<span class="cat-emoji">${c.emoji}</span><span class="cat-label">${escapeHtml(c.label)}</span>${subtitle}`;
    div.addEventListener("click", () => {
      activeCategory = c.id;
      categoryFilter.value = c.id;
      updateActiveTile();
      renderVocab();
      vocabList.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return div;
  }

  function updateActiveTile() {
    $$(".cat-tile").forEach(t => {
      t.classList.toggle("active", t.dataset.cat === activeCategory);
    });
  }

  function filteredVocab() {
    const q = searchInput.value.trim().toLowerCase();
    return VOCAB.filter(v => {
      if (activeCategory !== "all" && v.cat !== activeCategory) return false;
      if (!q) return true;
      return (
        v.de.toLowerCase().includes(q) ||
        v.en.toLowerCase().includes(q) ||
        (v.desc && v.desc.toLowerCase().includes(q))
      );
    });
  }

  function renderVocab() {
    const items = filteredVocab();
    vocabList.innerHTML = "";
    if (items.length === 0) {
      vocabList.innerHTML = `<p style="color:var(--ink-soft);text-align:center;padding:2rem;">No matches. Try a different word or category.</p>`;
      return;
    }
    items.forEach(v => {
      const row = document.createElement("div");
      row.className = "vocab-row";
      const article = v.article ? `<span class="article">${v.article}</span>` : "";
      const baseName = v.article ? v.de.replace(/^(der|die|das)\s+/, "") : v.de;
      const desc = v.desc
        ? `<div class="note">${escapeHtml(v.desc)}</div>`
        : "";
      row.innerHTML = `
        <div>
          <div class="german">${article}${escapeHtml(baseName)}</div>
          <div class="english">${escapeHtml(v.en)}</div>
          <div class="pronunciation">[${escapeHtml(v.pron || "")}]</div>
          ${desc}
        </div>
        <button class="speak-btn" aria-label="Hear pronunciation">🔊</button>
      `;
      row.querySelector(".speak-btn").addEventListener("click", () => speak(v.de));
      vocabList.appendChild(row);
    });
  }

  searchInput.addEventListener("input", renderVocab);
  categoryFilter.addEventListener("change", () => {
    activeCategory = categoryFilter.value;
    updateActiveTile();
    renderVocab();
  });

  // ---------- PHRASES TAB ----------
  const phraseSceneSelect = $("#phraseScene");
  const phraseList = $("#phraseList");

  function buildPhraseUI() {
    PHRASES.forEach((s, i) => {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = s.scene;
      phraseSceneSelect.appendChild(opt);
    });
    phraseSceneSelect.addEventListener("change", renderPhrases);
    renderPhrases();
  }

  function renderPhrases() {
    const sel = phraseSceneSelect.value;
    const scenes = sel === "all" ? PHRASES : [PHRASES[Number(sel)]];
    phraseList.innerHTML = "";
    scenes.forEach(scene => {
      const block = document.createElement("div");
      block.className = "phrase-scene";
      block.innerHTML = `<h2>${escapeHtml(scene.scene)}</h2>`;
      scene.lines.forEach(line => {
        const row = document.createElement("div");
        row.className = "phrase-row";
        const noteHtml = line.note
          ? `<div class="note">💡 ${escapeHtml(line.note)}</div>`
          : "";
        row.innerHTML = `
          <div>
            <div class="de">${escapeHtml(line.de)}</div>
            <div class="en">${escapeHtml(line.en)}</div>
            <div class="ipa">[${escapeHtml(line.pron || "")}]</div>
            ${noteHtml}
          </div>
          <button class="speak-btn" aria-label="Hear pronunciation">🔊</button>
        `;
        row.querySelector(".speak-btn").addEventListener("click", () => speak(line.de));
        block.appendChild(row);
      });
      phraseList.appendChild(block);
    });
  }

  // ---------- FLASHCARDS ----------
  const STORAGE_KEY = "speisekarte_progress_v1";
  let progress = loadProgress();

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
  }

  const deckSelect = $("#deckSelect");
  const onlyDifficult = $("#onlyDifficult");
  const resetProgress = $("#resetProgress");
  const flashcard = $("#flashcard");
  const cardCategoryEl = $("#cardCategory");
  const cardCategoryBackEl = $("#cardCategoryBack");
  const cardGerman = $("#cardGerman");
  const cardArticle = $("#cardArticle");
  const cardEnglish = $("#cardEnglish");
  const cardPronunciation = $("#cardPronunciation");
  const cardExample = $("#cardExample");
  const cardSpeak = $("#cardSpeak");
  const cardFlip = $("#cardFlip");
  const cardAgain = $("#cardAgain");
  const cardHard = $("#cardHard");
  const cardGood = $("#cardGood");
  const cardEasy = $("#cardEasy");
  const progressText = $("#progressText");
  const progressFill = $("#progressFill");

  let deck = [];
  let currentIdx = 0;
  let showingBack = false;

  function buildFlashcardUI() {
    CATEGORIES.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.emoji}  ${c.label}`;
      deckSelect.appendChild(opt);
    });
    deckSelect.addEventListener("change", reshuffleDeck);
    onlyDifficult.addEventListener("change", reshuffleDeck);
    resetProgress.addEventListener("click", () => {
      if (!confirm("Reset all flashcard progress?")) return;
      progress = {};
      saveProgress();
      reshuffleDeck();
    });
    cardFlip.addEventListener("click", flipCard);
    flashcard.addEventListener("click", flipCard);
    cardSpeak.addEventListener("click", e => {
      e.stopPropagation();
      if (deck[currentIdx]) speak(deck[currentIdx].de);
    });
    cardAgain.addEventListener("click", () => rate(0));
    cardHard.addEventListener("click", () => rate(1));
    cardGood.addEventListener("click", () => rate(2));
    cardEasy.addEventListener("click", () => rate(3));
    reshuffleDeck();
  }

  function deckKey(v) { return v.de; }

  function reshuffleDeck() {
    const cat = deckSelect.value;
    let pool = cat === "all" ? VOCAB.slice() : VOCAB.filter(v => v.cat === cat);
    if (onlyDifficult.checked) {
      pool = pool.filter(v => {
        const p = progress[deckKey(v)];
        return p && p.score < 0;
      });
      if (pool.length === 0) {
        deck = [];
        renderCard();
        return;
      }
    }
    // Weight selection: words with lower scores appear more often.
    // Simple weighted shuffle: assign a sort key with random + bias.
    pool.forEach(v => {
      const p = progress[deckKey(v)] || { score: 0 };
      v._sortKey = Math.random() - p.score * 0.15;
    });
    pool.sort((a, b) => a._sortKey - b._sortKey);
    deck = pool;
    currentIdx = 0;
    renderCard();
  }

  function renderCard() {
    if (deck.length === 0) {
      cardGerman.textContent = "No cards";
      cardEnglish.textContent = "(no words in this deck)";
      cardCategoryEl.textContent = "";
      cardCategoryBackEl.textContent = "";
      cardArticle.textContent = "";
      cardPronunciation.textContent = "";
      cardExample.textContent = "";
      progressText.textContent = "0 / 0";
      progressFill.style.width = "0%";
      return;
    }
    const v = deck[currentIdx];
    const cat = categoryById(v.cat);
    showingBack = false;
    $(".card-face.front", flashcard).classList.remove("hidden");
    $(".card-face.back", flashcard).classList.add("hidden");
    cardCategoryEl.textContent = cat ? `${cat.emoji} ${cat.label}` : "";
    cardCategoryBackEl.textContent = cat ? `${cat.emoji} ${cat.label}` : "";
    const baseName = v.article ? v.de.replace(/^(der|die|das)\s+/, "") : v.de;
    cardGerman.textContent = baseName;
    cardArticle.textContent = v.article ? `(${v.article})` : "";
    cardEnglish.textContent = v.en;
    cardPronunciation.textContent = v.pron ? `[${v.pron}]` : "";
    cardExample.textContent = v.desc || "";
    progressText.textContent = `${currentIdx + 1} / ${deck.length}`;
    progressFill.style.width = `${((currentIdx) / deck.length) * 100}%`;
  }

  function flipCard() {
    if (deck.length === 0) return;
    showingBack = !showingBack;
    $(".card-face.front", flashcard).classList.toggle("hidden", showingBack);
    $(".card-face.back", flashcard).classList.toggle("hidden", !showingBack);
  }

  function rate(score) {
    if (deck.length === 0) return;
    const v = deck[currentIdx];
    const key = deckKey(v);
    const prev = progress[key] || { score: 0, seen: 0 };
    // Score: -2 (again) to +2 (easy); simple SR-ish accumulator
    const deltas = [-2, -1, 1, 2];
    prev.score = Math.max(-5, Math.min(10, (prev.score || 0) + deltas[score]));
    prev.seen = (prev.seen || 0) + 1;
    progress[key] = prev;
    saveProgress();
    currentIdx = (currentIdx + 1) % deck.length;
    renderCard();
  }

  // ---------- QUIZ ----------
  const quizCategory = $("#quizCategory");
  const quizMode = $("#quizMode");
  const newQuiz = $("#newQuiz");
  const quizPrompt = $("#quizPrompt");
  const quizChoices = $("#quizChoices");
  const quizInput = $("#quizInput");
  const quizSubmit = $("#quizSubmit");
  const quizFeedback = $("#quizFeedback");
  const quizScore = $("#quizScore");
  const resetQuizScore = $("#resetQuizScore");

  let sessionRight = 0;
  let sessionTotal = 0;
  let currentQ = null;

  function buildQuizUI() {
    CATEGORIES.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.emoji}  ${c.label}`;
      quizCategory.appendChild(opt);
    });
    newQuiz.addEventListener("click", nextQuestion);
    quizSubmit.addEventListener("click", checkTypedAnswer);
    quizInput.addEventListener("keydown", e => {
      if (e.key === "Enter") checkTypedAnswer();
    });
    resetQuizScore.addEventListener("click", () => {
      sessionRight = 0; sessionTotal = 0;
      quizScore.textContent = "0 / 0";
    });
  }

  function quizPool() {
    const cat = quizCategory.value;
    let pool = cat === "all" ? VOCAB.slice() : VOCAB.filter(v => v.cat === cat);
    if (quizMode.value === "article") {
      pool = pool.filter(v => v.article);
    }
    return pool;
  }

  function pickRandom(arr, n) {
    const pool = arr.slice();
    const out = [];
    while (out.length < n && pool.length) {
      out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    return out;
  }

  function nextQuestion() {
    const pool = quizPool();
    if (pool.length < 4) {
      quizPrompt.textContent = "Not enough words in this category for a quiz.";
      quizChoices.innerHTML = "";
      quizInput.classList.add("hidden");
      quizSubmit.classList.add("hidden");
      quizFeedback.textContent = "";
      return;
    }
    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";
    const mode = quizMode.value;
    const correct = pool[Math.floor(Math.random() * pool.length)];
    currentQ = { correct, mode };

    if (mode === "de-en" || mode === "en-de") {
      const distractors = pickRandom(pool.filter(v => v !== correct), 3);
      const all = pickRandom([correct, ...distractors], 4);
      currentQ.choices = all;
      renderMC();
    } else if (mode === "listen") {
      renderListen();
    } else if (mode === "article") {
      renderArticle();
    }
  }

  function renderMC() {
    const { correct, mode, choices } = currentQ;
    quizInput.classList.add("hidden");
    quizSubmit.classList.add("hidden");
    if (mode === "de-en") {
      const baseName = correct.article ? correct.de.replace(/^(der|die|das)\s+/, "") : correct.de;
      quizPrompt.innerHTML = `${correct.article ? `<span style="color:var(--gold);">${correct.article}</span> ` : ""}${escapeHtml(baseName)}<button class="speak-btn" style="margin-left:0.6rem;vertical-align:middle;">🔊</button>`;
      quizPrompt.querySelector(".speak-btn").addEventListener("click", () => speak(correct.de));
    } else {
      quizPrompt.textContent = correct.en;
    }
    quizChoices.innerHTML = "";
    choices.forEach(c => {
      const btn = document.createElement("button");
      const label = mode === "de-en" ? c.en : (c.article ? `${c.article} ${c.de.replace(/^(der|die|das)\s+/, "")}` : c.de);
      btn.textContent = label;
      btn.addEventListener("click", () => handleMCAnswer(btn, c === correct));
      quizChoices.appendChild(btn);
    });
  }

  function renderListen() {
    const { correct } = currentQ;
    quizPrompt.innerHTML = `🔊 Listen carefully <button class="speak-btn" style="margin-left:0.6rem;vertical-align:middle;">▶</button> <button class="speak-btn" id="slowBtn" style="margin-left:0.3rem;vertical-align:middle;" title="Slower">🐢</button>`;
    quizPrompt.querySelectorAll(".speak-btn")[0].addEventListener("click", () => speak(correct.de));
    quizPrompt.querySelector("#slowBtn").addEventListener("click", () => speakSlow(correct.de));
    quizChoices.innerHTML = "";
    quizInput.classList.remove("hidden");
    quizInput.value = "";
    quizSubmit.classList.remove("hidden");
    quizInput.focus();
    // Auto-play on question load
    setTimeout(() => speak(correct.de), 200);
  }

  function renderArticle() {
    const { correct } = currentQ;
    const baseName = correct.de.replace(/^(der|die|das)\s+/, "");
    quizPrompt.innerHTML = `___ ${escapeHtml(baseName)}<br><span style="font-size:0.9rem;font-style:italic;color:var(--ink-soft);">(${escapeHtml(correct.en)})</span>`;
    quizInput.classList.add("hidden");
    quizSubmit.classList.add("hidden");
    quizChoices.innerHTML = "";
    ["der", "die", "das"].forEach(art => {
      const btn = document.createElement("button");
      btn.textContent = art;
      btn.addEventListener("click", () => handleMCAnswer(btn, art === correct.article));
      quizChoices.appendChild(btn);
    });
  }

  function handleMCAnswer(btn, isRight) {
    const buttons = Array.from(quizChoices.querySelectorAll("button"));
    buttons.forEach(b => b.disabled = true);
    sessionTotal++;
    if (isRight) {
      btn.classList.add("correct");
      quizFeedback.textContent = "✓ Correct!";
      quizFeedback.classList.add("correct");
      sessionRight++;
    } else {
      btn.classList.add("wrong");
      // Show correct
      const correct = currentQ.correct;
      const correctLabel = currentQ.mode === "de-en"
        ? correct.en
        : currentQ.mode === "en-de"
          ? (correct.article ? `${correct.article} ${correct.de.replace(/^(der|die|das)\s+/, "")}` : correct.de)
          : correct.article;
      buttons.forEach(b => {
        if (b.textContent === correctLabel || b.textContent.trim() === correctLabel) b.classList.add("correct");
      });
      quizFeedback.textContent = `✗ Correct: ${correctLabel}`;
      quizFeedback.classList.add("wrong");
    }
    quizScore.textContent = `${sessionRight} / ${sessionTotal}`;
  }

  function normalize(s) {
    return s.toLowerCase().trim()
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss")
      .replace(/[.,!?]/g, "");
  }

  function checkTypedAnswer() {
    if (!currentQ || currentQ.mode !== "listen") return;
    sessionTotal++;
    const correct = currentQ.correct;
    const baseName = correct.article ? correct.de.replace(/^(der|die|das)\s+/, "") : correct.de;
    const acceptable = [
      normalize(correct.de),
      normalize(baseName)
    ];
    const input = normalize(quizInput.value);
    if (acceptable.includes(input)) {
      quizFeedback.textContent = `✓ Correct! ${correct.article ? correct.article + " " : ""}${baseName}`;
      quizFeedback.className = "quiz-feedback correct";
      sessionRight++;
    } else {
      quizFeedback.textContent = `✗ The answer was: ${correct.article ? correct.article + " " : ""}${baseName}`;
      quizFeedback.className = "quiz-feedback wrong";
    }
    quizScore.textContent = `${sessionRight} / ${sessionTotal}`;
    quizInput.classList.add("hidden");
    quizSubmit.classList.add("hidden");
  }

  // ---------- DIALOGUES ----------
  const dialogueSelect = $("#dialogueSelect");
  const dialogueScene = $("#dialogueScene");
  const playDialogue = $("#playDialogue");

  function buildDialogueUI() {
    DIALOGUES.forEach((d, i) => {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = d.title;
      dialogueSelect.appendChild(opt);
    });
    dialogueSelect.addEventListener("change", renderDialogue);
    playDialogue.addEventListener("click", playFullDialogue);
    renderDialogue();
  }

  let dialoguePlaying = false;

  function renderDialogue() {
    const d = DIALOGUES[Number(dialogueSelect.value)];
    if (!d) return;
    dialogueScene.innerHTML = `
      <h2>${escapeHtml(d.title)}</h2>
      <div class="dialogue-context">${escapeHtml(d.context)}</div>
    `;
    d.lines.forEach(line => {
      const div = document.createElement("div");
      div.className = "dialogue-line";
      div.innerHTML = `
        <div class="who ${line.role === "guest" ? "guest" : ""}">${escapeHtml(line.who)}</div>
        <div class="text">
          <div class="de">${escapeHtml(line.de)}</div>
          <div class="en">${escapeHtml(line.en)}</div>
        </div>
        <button class="speak-btn" aria-label="Hear pronunciation">🔊</button>
      `;
      div.querySelector(".speak-btn").addEventListener("click", () => speak(line.de));
      dialogueScene.appendChild(div);
    });
  }

  async function playFullDialogue() {
    if (dialoguePlaying) {
      speechSynthesis.cancel();
      dialoguePlaying = false;
      playDialogue.textContent = "▶ Play full dialogue";
      return;
    }
    const d = DIALOGUES[Number(dialogueSelect.value)];
    if (!d) return;
    dialoguePlaying = true;
    playDialogue.textContent = "■ Stop";
    for (const line of d.lines) {
      if (!dialoguePlaying) break;
      await new Promise(resolve => {
        const u = new SpeechSynthesisUtterance(line.de);
        u.lang = "de-DE";
        if (germanVoice) u.voice = germanVoice;
        u.rate = 0.9;
        u.onend = resolve;
        u.onerror = resolve;
        speechSynthesis.speak(u);
      });
      // Tiny pause between lines
      await new Promise(r => setTimeout(r, 250));
    }
    dialoguePlaying = false;
    playDialogue.textContent = "▶ Play full dialogue";
  }

  // ---------- PLACES ----------
  const placeList = $("#placeList");
  function buildPlacesUI() {
    PLACES.forEach(p => {
      const card = document.createElement("div");
      card.className = "place-card";
      const tips = p.tips
        ? `<ul>${p.tips.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
        : "";
      card.innerHTML = `
        <h3>${escapeHtml(p.en)}</h3>
        <div class="place-de">${escapeHtml(p.de)} <span style="color:var(--ink-soft);font-family:monospace;font-size:0.85rem;">[${escapeHtml(p.pron)}]</span> <button class="speak-btn" aria-label="Hear pronunciation" style="margin-left:0.3rem;">🔊</button></div>
        <p>${escapeHtml(p.desc)}</p>
        ${tips}
      `;
      card.querySelector(".speak-btn").addEventListener("click", () => speak(p.de));
      placeList.appendChild(card);
    });
  }

  // ---------- INIT ----------
  buildCategoryUI();
  renderVocab();
  buildPhraseUI();
  buildFlashcardUI();
  buildQuizUI();
  buildDialogueUI();
  buildPlacesUI();
})();
