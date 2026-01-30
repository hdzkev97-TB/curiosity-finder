// Curiosity Finder — full working multiplayer + leaderboard + anti-cheat + badge progress
const STORE_KEY = "curiosity_finder_v2";
const $ = (id) => document.getElementById(id);

const els = {
  topic: $("topic"),
  points: $("points"),
  badge: $("badge"),
  playerName: $("playerName"),

  // card display (prompt on top, fact below)
  fact: $("fact"),
  promptText: $("promptText"),
  cardTopic: $("cardTopic"),

  // actions
  newCard: $("newCard"),
  gotIt: $("gotIt"),
  more: $("more"),
  save: $("save"),

  // right side
  leaderboard: $("leaderboard"),
  clearFav: $("clearFav"),
  rewardPop: $("rewardPop"),

  // top bar
  playersBtn: $("players"),
  nextPlayerBtn: $("nextPlayer"),
  reset: $("reset"),

  // badge progress UI
  nextBadgeText: $("nextBadgeText"),
  badgeFill: $("badgeFill"),

  // modal
  playersModal: $("playersModal"),
  playersClose: $("playersClose"),
  playersCancel: $("playersCancel"),
  playersSave: $("playersSave"),
  playerCount: $("playerCount"),
  nameFields: $("nameFields"),
};

const BADGES = [
  { name: "Seed 🌱", min: 0 },
  { name: "Spark ✨", min: 101 },
  { name: "Explorer 🧭", min: 201 },
  { name: "Collector 📚", min: 301 },
  { name: "Curiosity Wizard 🧙‍♂️", min: 500 },
];

function cap(s){ return s ? s[0].toUpperCase() + s.slice(1) : s; }
function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

/* =====================
   FUN FACT CARDS (100)
===================== */
const PSYCH_FACTS = [
  "Your brain can create false memories that feel completely real.",
  "Multitasking is usually rapid task-switching, which costs attention and accuracy.",
  "Repeating a claim can make it feel more true (even when it isn’t).",
  "We tend to remember beginnings and endings better than middles.",
  "Decision fatigue can push people toward easier/default choices later in the day.",
  "Smells can trigger vivid memories because of close links to emotion systems.",
  "Sleep helps the brain strengthen and organize new memories.",
  "Confidence doesn’t always match correctness (you can be sure and wrong).",
  "The “spotlight effect”: we think others notice us more than they do.",
  "Our brains seek patterns—even in random noise.",
];
const PSYCH_PROMPTS = [
  "Have you ever been sure about a memory that later changed?",
  "Where do you notice multitasking hurting focus?",
  "Why might repetition feel convincing?",
  "What moment stands out most in your day—and why?",
  "When do you feel most mentally drained?",
  "What smell triggers a memory for you?",
  "What’s your best sleep-for-learning habit?",
  "When have you been confident and wrong (we all have 😅)?",
  "When do you feel the spotlight effect?",
  "What patterns do you see that might be coincidences?",
];

const SCI_FACTS = [
  "Bananas contain a tiny amount of radioactive potassium-40.",
  "Octopuses have three hearts and copper-based blood that can look blue.",
  "Honey can last a very long time because it’s low in water and acidic.",
  "Sharks existed long before trees evolved.",
  "A day on Venus is longer than a Venus year.",
  "Water can boil and freeze under special conditions (triple point).",
  "Deep-sea animals can produce their own light (bioluminescence).",
  "Antibiotics treat bacteria, not viruses.",
  "Vaccines train the immune system using safe exposure to parts of a pathogen.",
  "Correlation isn’t causation.",
];
const SCI_PROMPTS = [
  "Which part surprised you the most?",
  "Why might multiple hearts help an octopus survive?",
  "Why do you think honey resists spoiling?",
  "How does that change your sense of time?",
  "Why is Venus’s day/year weird?",
  "Why do extreme conditions matter in science?",
  "Why would making light be useful underwater?",
  "Why is antibiotic misuse a big deal?",
  "What does immune “training” mean in your words?",
  "What’s a funny correlation that isn’t causal?",
];

const HIST_FACTS = [
  "Cleopatra lived closer to the moon landing than to the building of the pyramids.",
  "Many people historically slept in two segments (“first sleep” and “second sleep”).",
  "Ketchup was once marketed as a medicine in the 1800s.",
  "Vikings sometimes kept cats on ships to control rodents.",
  "Oxford University is older than the Aztec Empire.",
  "Some medieval maps drew sea monsters to mark danger or uncertainty.",
  "Coffeehouses became hubs for news and debate in parts of history.",
  "Trade routes spread technology and language, not just goods.",
  "Books became more accessible after printing spread.",
  "Maps reflect what people valued and believed, not just geography.",
];
const HIST_PROMPTS = [
  "Does that timeline surprise you? Why?",
  "How would your life change with two sleeps?",
  "What modern thing might seem ‘medicinal’ later?",
  "How did animals shape human life historically?",
  "How does that change your sense of “old”?",
  "What’s the modern version of ‘sea monsters’ on maps?",
  "Where do people debate ideas today?",
  "What modern “trade route” spreads culture quickly?",
  "Who benefits most when books get cheaper?",
  "What can maps reveal besides location?",
];

const MATH_FACTS = [
  "There are infinitely many numbers between 0 and 1.",
  "Some infinities are larger than others.",
  "A shuffled deck of cards is almost certainly in a never-before-seen order.",
  "Fractals show repeating patterns at different scales.",
  "Prime numbers are building blocks of whole numbers.",
  "π is irrational (its digits never repeat in a pattern).",
  "Probability measures uncertainty from 0 to 1.",
  "Logarithms turn multiplication into addition.",
  "Small changes can cause big differences in chaotic systems.",
  "Graphs can reveal patterns in data that are hard to see otherwise.",
];
const MATH_PROMPTS = [
  "Which idea feels most mind-bending?",
  "Why does ‘bigger infinity’ feel weird?",
  "Does that make shuffling feel more magical?",
  "Where do you see repeating patterns?",
  "Where do primes show up in tech or life?",
  "Why do you think π is so famous?",
  "What feels uncertain today?",
  "Where do logs show up in real life?",
  "Have you seen small changes cause big outcomes?",
  "What data would you love to graph about your life?",
];

const PHYS_FACTS = [
  "Time runs slightly differently at different heights in Earth’s gravity.",
  "You don’t truly ‘touch’ objects—atoms repel each other electrically.",
  "Light has no rest mass but carries momentum.",
  "If the Sun vanished, Earth wouldn’t know for about 8 minutes.",
  "In space, objects keep moving unless acted on (inertia).",
  "Heat tends to flow from hot to cold unless energy is added.",
  "Nothing can move faster than light in a vacuum.",
  "Pressure changes boiling points (water boils at lower temps at high altitude).",
  "Satellites need relativistic corrections for accurate GPS timing.",
  "The universe expands; distant galaxies generally move away from us.",
];
const PHYS_PROMPTS = [
  "Does this change how you think about time?",
  "What does ‘touch’ actually mean, then?",
  "How can something massless push?",
  "Why does delay matter for space events?",
  "Where do you see inertia daily?",
  "Where do you see heat flowing today?",
  "Why do limits exist in physics?",
  "How does altitude affect cooking?",
  "Why is GPS a physics flex?",
  "How does expansion change our view of space?",
];

function makeTopicCards(prefix, topic, facts, prompts, count=20){
  return Array.from({length:count}, (_,i)=>({
    id:`${prefix}${i+1}`,
    topic,
    fact:facts[i % facts.length],
    prompt:prompts[i % prompts.length],
  }));
}

const CARDS = [
  ...makeTopicCards("p","psychology",PSYCH_FACTS,PSYCH_PROMPTS,20),
  ...makeTopicCards("s","science",SCI_FACTS,SCI_PROMPTS,20),
  ...makeTopicCards("h","history",HIST_FACTS,HIST_PROMPTS,20),
  ...makeTopicCards("m","mathematics",MATH_FACTS,MATH_PROMPTS,20),
  ...makeTopicCards("ph","physics",PHYS_FACTS,PHYS_PROMPTS,20),
];

/* =====================
   STATE
===================== */
let currentCard = null;

function freshState(){
  return {
    players: [
      { name:"Player 1", points:0, favorites:[], scored:[] },
      { name:"Player 2", points:0, favorites:[], scored:[] },
    ],
    currentPlayerIndex: 0
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    const st = raw ? JSON.parse(raw) : freshState();

    if (!Array.isArray(st.players) || st.players.length < 1) return freshState();
    st.players = st.players.map((p,i)=>({
      name: (p?.name || `Player ${i+1}`),
      points: Number.isFinite(p?.points) ? p.points : 0,
      favorites: Array.isArray(p?.favorites) ? p.favorites : [],
      scored: Array.isArray(p?.scored) ? p.scored : [],
    }));
    if (typeof st.currentPlayerIndex !== "number") st.currentPlayerIndex = 0;
    if (st.currentPlayerIndex < 0 || st.currentPlayerIndex >= st.players.length) st.currentPlayerIndex = 0;
    return st;
  }catch{
    return freshState();
  }
}

const state = loadState();

function saveState(){
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function getPlayer(){
  return state.players[state.currentPlayerIndex];
}

function badgeFor(points){
  return BADGES.reduce((a,b)=> points >= b.min ? b.name : a, BADGES[0].name);
}

/* =====================
   BADGE PROGRESS
===================== */
function updateBadgeProgress(){
  if (!els.nextBadgeText || !els.badgeFill) return;

  const pts = getPlayer().points;

  let current = BADGES[0];
  let next = null;

  for (let i=0;i<BADGES.length;i++){
    if (pts >= BADGES[i].min) current = BADGES[i];
    else { next = BADGES[i]; break; }
  }

  if (!next){
    els.nextBadgeText.textContent = "Max badge reached 🧙‍♂️";
    els.badgeFill.style.width = "100%";
    els.badgeFill.style.minWidth = "0px";
    return;
  }

  const span = next.min - current.min;
  const into = pts - current.min;
  const pct = Math.max(0, Math.min(100, (into / span) * 100));
  const remaining = next.min - pts;

  els.nextBadgeText.textContent = `${remaining} pts to ${next.name} (${Math.round(pct)}%)`;
  els.badgeFill.style.width = `${pct}%`;
  els.badgeFill.style.minWidth = (pts > current.min) ? "8px" : "0px";
}

/* =====================
   UI
===================== */
function syncActionButtons(){
  const enabled = !!currentCard;
  els.gotIt.disabled = !enabled;
  els.more.disabled = !enabled;
  els.save.disabled = !enabled;
}

function renderLeaderboard(){
  els.leaderboard.innerHTML = "";

  state.players.forEach((p,i)=>{
    const isCurrent = i === state.currentPlayerIndex;

    const li = document.createElement("li");
    li.className = "favitem" + (isCurrent ? " current-player" : "");

    const favFacts = (p.favorites || [])
      .map(id => CARDS.find(c=>c.id===id))
      .filter(Boolean)
      .map(c=>c.fact);

    const shown = favFacts.slice(0,3);
    const extra = favFacts.length - shown.length;

    li.innerHTML = `
      <div class="meta">
        <span class="lb-name" data-idx="${i}" style="cursor:pointer;text-decoration:underline;">
          ${escapeHtml(p.name)}
        </span>
        <span>${p.points}</span>
      </div>
      <div class="lb-favcount">Saved: ${(p.favorites||[]).length}</div>
      ${
        isCurrent
          ? `<div class="lb-favs">
               ${
                 shown.length
                  ? shown.map(t=>`• ${escapeHtml(t)}`).join("<br>")
                  : "<span style='opacity:.8'>No saved cards yet.</span>"
               }
               ${extra>0 ? `<div class="lb-more">+${extra} more…</div>` : ""}
             </div>`
          : ""
      }
    `;

    els.leaderboard.appendChild(li);
  });

  // click-to-rename on leaderboard
  els.leaderboard.querySelectorAll(".lb-name").forEach(el=>{
    el.onclick = ()=>{
      const idx = parseInt(el.dataset.idx, 10);
      const name = prompt("Rename player:", state.players[idx].name);
      if (name === null) return;
      state.players[idx].name = name.trim() || state.players[idx].name;
      saveState();
      updateUI();
    };
  });
}

function updateUI(){
  const p = getPlayer();
  els.playerName.textContent = p.name;
  els.points.textContent = p.points;
  els.badge.textContent = badgeFor(p.points);

  renderLeaderboard();
  syncActionButtons();
  updateBadgeProgress();
}

/* =====================
   GAME LOGIC
===================== */
function pickCard(){
  const selected = els.topic?.value || "mix";
  const pool = selected === "mix" ? CARDS : CARDS.filter(c=>c.topic===selected);
  if (pool.length === 0){
    els.rewardPop.textContent = "No cards found for that topic.";
    return;
  }

  let next = pool[Math.floor(Math.random()*pool.length)];
  if (currentCard && pool.length>1){
    while (next.id === currentCard.id){
      next = pool[Math.floor(Math.random()*pool.length)];
    }
  }

  currentCard = next;
  els.cardTopic.textContent = cap(currentCard.topic);

  // prompt on top, fact below
  els.fact.textContent = currentCard.prompt;
  els.promptText.textContent = currentCard.fact;

  els.rewardPop.textContent = "";
  updateUI();
}

function score(points){
  const p = getPlayer();

  if (!currentCard){
    els.rewardPop.textContent = "Draw a card first.";
    return;
  }

  // ✅ anti-cheat: only score a card ONCE per player (ever)
  if (p.scored.includes(currentCard.id)){
    els.rewardPop.textContent = "Already scored this card.";
    // also lock buttons so they can’t spam
    els.gotIt.disabled = true;
    els.more.disabled = true;
    return;
  }

  p.points += points;
  p.scored.push(currentCard.id);

  els.rewardPop.textContent = `+${points} points`;
  saveState();
  updateUI();

  // ✅ extra anti-spam: after scoring once, disable score buttons for this card instance
  els.gotIt.disabled = true;
  els.more.disabled = true;
}

/* =====================
   MODAL: PLAYERS (2–6)
===================== */
function openPlayersModal(){
  els.playerCount.value = String(state.players.length);
  renderNameInputs(parseInt(els.playerCount.value,10) || 2);
  els.playersModal.classList.remove("hidden");
}
function closePlayersModal(){
  els.playersModal.classList.add("hidden");
}
function renderNameInputs(count){
  const c = Math.max(2, Math.min(6, count));
  els.nameFields.innerHTML = "";

  for (let i=0;i<c;i++){
    const existing = state.players[i]?.name || `Player ${i+1}`;
    const row = document.createElement("div");
    row.className = "name-row";
    row.innerHTML = `
      <span>Player ${i+1}</span>
      <input class="modal-input" type="text" data-idx="${i}" value="${escapeHtml(existing)}" />
    `;
    els.nameFields.appendChild(row);
  }
}

/* =====================
   EVENTS
===================== */
els.newCard.onclick = pickCard;
els.gotIt.onclick = ()=>score(10);
els.more.onclick = ()=>score(15);

els.save.onclick = ()=>{
  const p = getPlayer();
  if (!currentCard) return;

  if (!p.favorites.includes(currentCard.id)){
    p.favorites.push(currentCard.id);
    els.rewardPop.textContent = "Saved ★";
    saveState();
    updateUI();
  } else {
    els.rewardPop.textContent = "Already saved ★";
  }
};

els.clearFav.onclick = ()=>{
  const p = getPlayer();
  p.favorites = [];
  els.rewardPop.textContent = "Cleared.";
  saveState();
  updateUI();
};

els.nextPlayerBtn.onclick = ()=>{
  state.currentPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;

  currentCard = null;
  els.cardTopic.textContent = "—";
  els.fact.textContent = "Next player — draw a card.";
  els.promptText.textContent = "";
  els.rewardPop.textContent = "";

  saveState();
  updateUI();
};

els.playersBtn.onclick = openPlayersModal;
els.playersClose.onclick = closePlayersModal;
els.playersCancel.onclick = closePlayersModal;

els.playerCount.addEventListener("input", ()=>{
  renderNameInputs(parseInt(els.playerCount.value,10) || 2);
});

els.playersModal.addEventListener("click", (e)=>{
  if (e.target === els.playersModal) closePlayersModal();
});

els.playersSave.onclick = ()=>{
  const count = Math.max(2, Math.min(6, parseInt(els.playerCount.value,10) || 2));
  const inputs = els.nameFields.querySelectorAll("input[data-idx]");

  const newPlayers = [];
  for (let i=0;i<count;i++){
    const name = (inputs[i]?.value || "").trim() || `Player ${i+1}`;
    newPlayers.push({
      name,
      points: state.players[i]?.points ?? 0,
      favorites: state.players[i]?.favorites ?? [],
      scored: state.players[i]?.scored ?? [],
    });
  }

  state.players = newPlayers;
  if (state.currentPlayerIndex >= state.players.length) state.currentPlayerIndex = 0;

  saveState();
  updateUI();
  closePlayersModal();
};

els.reset.onclick = ()=>{
  localStorage.removeItem(STORE_KEY);
  location.reload();
};

// init
updateUI();
