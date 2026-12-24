// ── Cafhop Application Logic ─────────────────────────────
const STORAGE_KEY = "cafhop_saved_cafes_v1";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3ece3"/>
          <stop offset="100%" stop-color="#e3cbb8"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="#b85d32">☕</text>
      <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="600" fill="#655750">Photo not available</text>
    </svg>
  `);

const state = {
  view: "quiz",
  currentStep: 0,
  answers: {},
  lastResults: [],
  liveResultsActive: false,
  liveCafesCache: new Map(),
  usingLiveExplore: false,
  liveExploreCafes: [],
  exploreNextPageToken: null,
  exploreLastQuery: "",
  exploreLastCityId: "mumbai",
  savedIds: loadSavedIds(),
  toastTimer: null,
};

// ── DOM References ───────────────────────────────────────
const el = {
  navTabs: document.querySelectorAll(".nav-tab"),
  views: document.querySelectorAll(".view"),
  brandHome: document.getElementById("brandHome"),
  savedCount: document.getElementById("savedCount"),
  heroSection: document.getElementById("heroSection"),
  heroCityPills: document.getElementById("heroCityPills"),
  startQuizBtn: document.getElementById("startQuizBtn"),
  jumpExploreBtn: document.getElementById("jumpExploreBtn"),
  quizSection: document.getElementById("quizSection"),
  stepLabel: document.getElementById("stepLabel"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  quizQuestion: document.getElementById("quizQuestion"),
  quizSubtitle: document.getElementById("quizSubtitle"),
  optionsGrid: document.getElementById("optionsGrid"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  resetToHomeBtn: document.getElementById("resetToHomeBtn"),
  resultsSection: document.getElementById("resultsSection"),
  resultsEyebrow: document.getElementById("resultsEyebrow"),
  resultsTitle: document.getElementById("resultsTitle"),
  answerChips: document.getElementById("answerChips"),
  resultsGrid: document.getElementById("resultsGrid"),
  editAnswersBtn: document.getElementById("editAnswersBtn"),
  retakeQuizBtn: document.getElementById("retakeQuizBtn"),
  searchInput: document.getElementById("searchInput"),
  cityFilter: document.getElementById("cityFilter"),
  budgetFilter: document.getElementById("budgetFilter"),
  specialtyFilter: document.getElementById("specialtyFilter"),
  exploreCount: document.getElementById("exploreCount"),
  exploreGrid: document.getElementById("exploreGrid"),
  exploreEmpty: document.getElementById("exploreEmpty"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  savedMeta: document.getElementById("savedMeta"),
  savedGrid: document.getElementById("savedGrid"),
  savedEmpty: document.getElementById("savedEmpty"),
  savedStartQuizBtn: document.getElementById("savedStartQuizBtn"),
  cafeModal: document.getElementById("cafeModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalContent: document.getElementById("modalContent"),
  openApiModalBtn: document.getElementById("openApiModalBtn"),
  apiStatusDot: document.getElementById("apiStatusDot"),
  apiStatusLabel: document.getElementById("apiStatusLabel"),
  apiModal: document.getElementById("apiModal"),
  apiModalCloseBtn: document.getElementById("apiModalCloseBtn"),
  apiKeyForm: document.getElementById("apiKeyForm"),
  googleApiKeyInput: document.getElementById("googleApiKeyInput"),
  disconnectApiBtn: document.getElementById("disconnectApiBtn"),
  apiFeedback: document.getElementById("apiFeedback"),
  resultsLiveBanner: document.getElementById("resultsLiveBanner"),
  resultsLiveStatus: document.getElementById("resultsLiveStatus"),
  fetchLiveResultsBtn: document.getElementById("fetchLiveResultsBtn"),
  exploreLiveStatus: document.getElementById("exploreLiveStatus"),
  fetchExploreGoogleBtn: document.getElementById("fetchExploreGoogleBtn"),
  switchExploreCuratedBtn: document.getElementById("switchExploreCuratedBtn"),
  loadMoreWrap: document.getElementById("loadMoreWrap"),
  loadMoreGoogleBtn: document.getElementById("loadMoreGoogleBtn"),
  toast: document.getElementById("toast"),
};

function findCafeById(cafeId) {
  return CAFES.find((c) => c.id === cafeId) || state.liveCafesCache.get(cafeId) || null;
}

function registerLiveCafes(cafes) {
  cafes.forEach((cafe) => state.liveCafesCache.set(cafe.id, cafe));
}

// ── Real Photos for Curated Cafes ────────────────────────
const photoLookups = new Set();

async function loadRealPhotos(cafes) {
  if (!GooglePlacesService.hasApiKey()) return;
  const pending = cafes.filter(
    (c) => c.source !== "google" && !photoLookups.has(c.id)
  );
  if (pending.length === 0) return;
  pending.forEach((c) => photoLookups.add(c.id));

  await Promise.all(
    pending.map(async (cafe) => {
      try {
        cafe.images = await GooglePlacesService.findCafePhotos(cafe);
      } catch {
        photoLookups.delete(cafe.id); // allow a retry on the next render
        return;
      }
    })
  );

  if (pending.some((c) => c.images.length)) refreshVisibleCards();
}

// ── Label Lookup Helpers ─────────────────────────────────
const OPTION_LABELS = {
  vibe: {
    work: "Deep Work",
    aesthetic: "Aesthetic",
    hangout: "Hangout",
    date: "Cozy Date",
  },
  budget: {
    budget: "Pocket-Friendly (₹)",
    mid: "Casual (₹₹)",
    premium: "Treat Yourself (₹₹₹)",
  },
  specialty: {
    coffee: "Specialty Coffee",
    tea: "Tea & Chai",
    bakery: "Bakery & Desserts",
    brunch: "Meals & Brunch",
  },
  seating: {
    indoor: "Indoor AC",
    outdoor: "Garden / Outdoor",
    rooftop: "Rooftop / View",
    any: "Any Seating",
  },
};

const BUDGET_ORDER = ["budget", "mid", "premium"];

function getCityName(cityId) {
  const city = CITIES.find((c) => c.id === cityId);
  return city ? city.name : cityId;
}

// ── Saved Favorites (localStorage) ───────────────────────
function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function isSaved(cafeId) {
  return state.savedIds.includes(cafeId);
}

function toggleSave(cafeId) {
  const cafe = findCafeById(cafeId);
  if (!cafe) return;

  if (isSaved(cafeId)) {
    state.savedIds = state.savedIds.filter((id) => id !== cafeId);
    showToast(`Removed ${cafe.name} from Saved`);
  } else {
    state.savedIds = [...state.savedIds, cafeId];
    showToast(`Saved ${cafe.name} to your shortlist`);
  }

  persistSavedIds();
  updateSavedCounter();
  refreshVisibleCards();
}

function updateSavedCounter() {
  el.savedCount.textContent = String(state.savedIds.length);
  el.savedMeta.textContent = `${state.savedIds.length} cafe${state.savedIds.length === 1 ? "" : "s"} saved`;
}

function refreshVisibleCards() {
  if (!el.resultsSection.classList.contains("hidden") && state.lastResults.length) {
    renderResults();
  }
  if (state.view === "explore") {
    renderExplore();
  }
  if (state.view === "saved") {
    renderSaved();
  }
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  el.toast.textContent = message;
  el.toast.classList.remove("hidden");
  state.toastTimer = setTimeout(() => {
    el.toast.classList.add("hidden");
  }, 2400);
}

// ── Navigation / View Switching ──────────────────────────
function switchView(viewName) {
  if (viewName === "explore") viewName = "quiz";
  state.view = viewName;
  el.navTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });
  el.views.forEach((section) => {
    section.classList.toggle("active", section.id === `view-${viewName}`);
  });

  if (viewName === "explore") renderExplore();
  if (viewName === "saved") renderSaved();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showQuizHero() {
  el.heroSection.classList.remove("hidden");
  el.quizSection.classList.add("hidden");
  el.resultsSection.classList.add("hidden");
  switchView("quiz");
}

function startQuiz(preselectedCity = null) {
  state.answers = preselectedCity ? { city: preselectedCity } : {};
  state.currentStep = preselectedCity ? 1 : 0;
  el.heroSection.classList.add("hidden");
  el.resultsSection.classList.add("hidden");
  el.quizSection.classList.remove("hidden");
  renderQuizStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Quiz Rendering ───────────────────────────────────────
function renderQuizStep() {
  const question = QUIZ_QUESTIONS[state.currentStep];
  const progressPct = ((state.currentStep + 1) / QUIZ_QUESTIONS.length) * 100;
  const selectedVal = state.answers[question.id];

  el.stepLabel.textContent = question.stepLabel;
  el.progressFill.style.width = `${progressPct}%`;
  el.progressBar.setAttribute("aria-valuenow", String(Math.round(progressPct)));
  el.quizQuestion.textContent = question.title;
  el.quizSubtitle.textContent = question.subtitle;

  el.optionsGrid.innerHTML = question.options
    .map(
      (opt) => `
      <button
        type="button"
        class="option-card ${selectedVal === opt.value ? "selected" : ""}"
        data-value="${opt.value}"
        aria-pressed="${selectedVal === opt.value}"
      >
        <span class="option-icon" aria-hidden="true">${opt.icon}</span>
        <span>
          <span class="option-label">${opt.label}</span>
          <span class="option-desc">${opt.description}</span>
        </span>
      </button>
    `
    )
    .join("");

  el.optionsGrid.querySelectorAll(".option-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.answers[question.id] = btn.dataset.value;
      el.optionsGrid.querySelectorAll(".option-card").forEach((card) => {
        const isSelected = card === btn;
        card.classList.toggle("selected", isSelected);
        card.setAttribute("aria-pressed", String(isSelected));
      });
      el.nextBtn.disabled = false;
    });
  });

  el.prevBtn.disabled = state.currentStep === 0;
  el.nextBtn.disabled = !selectedVal;
  el.nextBtn.textContent =
    state.currentStep === QUIZ_QUESTIONS.length - 1
      ? "View Recommendations →"
      : "Continue →";
}

// ── Matching Engine ──────────────────────────────────────
function scoreCafe(cafe, answers) {
  let score = 0;
  const reasons = [];

  // 1. Vibe (35 pts)
  if (cafe.vibes.includes(answers.vibe)) {
    score += 35;
    reasons.push(`✓ ${OPTION_LABELS.vibe[answers.vibe]}`);
  }

  // 2. Budget (25 pts exact, 10 pts adjacent)
  const desiredIdx = BUDGET_ORDER.indexOf(answers.budget);
  const actualIdx = BUDGET_ORDER.indexOf(cafe.budget);
  if (desiredIdx === actualIdx) {
    score += 25;
    reasons.push(`✓ ${OPTION_LABELS.budget[answers.budget]}`);
  } else if (Math.abs(desiredIdx - actualIdx) === 1) {
    score += 10;
  }

  // 3. Specialty / Craving (25 pts)
  if (cafe.specialties.includes(answers.specialty)) {
    score += 25;
    reasons.push(`✓ ${OPTION_LABELS.specialty[answers.specialty]}`);
  }

  // 4. Seating (15 pts)
  if (answers.seating === "any") {
    score += 15;
    reasons.push("✓ Flexible Seating");
  } else if (cafe.seatings.includes(answers.seating)) {
    score += 15;
    reasons.push(`✓ ${OPTION_LABELS.seating[answers.seating]}`);
  }

  return {
    cafe,
    score,
    percentage: Math.min(100, Math.max(40, score)),
    reasons,
  };
}

function runMatching() {
  state.liveResultsActive = false;
  const cityCafes = CAFES.filter((c) => c.city === state.answers.city);
  const ranked = cityCafes
    .map((cafe) => scoreCafe(cafe, state.answers))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.cafe.rating - a.cafe.rating;
    });

  state.lastResults = ranked;
  el.quizSection.classList.add("hidden");
  el.resultsSection.classList.remove("hidden");
  el.resultsLiveBanner.classList.remove("hidden");
  updateLiveResultsBanner();
  renderResults();
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Automatically upgrade to live Google Places when a key is connected
  if (GooglePlacesService.hasApiKey()) {
    fetchLiveQuizResults();
  }
}

function updateLiveResultsBanner() {
  const cityName = getCityName(state.answers.city);
  if (state.liveResultsActive) {
    el.resultsLiveBanner.classList.remove("hidden");
    el.resultsLiveStatus.textContent = `Showing ${state.lastResults.length} recommendations in ${cityName}`;
    el.fetchLiveResultsBtn.textContent = "↻ Refresh";
  } else if (GooglePlacesService.hasApiKey()) {
    el.resultsLiveBanner.classList.remove("hidden");
    el.resultsLiveStatus.textContent = `Curated selections in ${cityName}`;
    el.fetchLiveResultsBtn.textContent = "↻ Refresh";
  } else {
    el.resultsLiveBanner.classList.add("hidden");
  }
}

async function fetchLiveQuizResults() {
  if (!GooglePlacesService.hasApiKey()) {
    return;
  }

  const cityName = getCityName(state.answers.city);
  const query = GooglePlacesService.buildQuizQuery(state.answers);
  el.fetchLiveResultsBtn.disabled = true;
  el.resultsLiveStatus.textContent = `Finding cafes in ${cityName}...`;

  try {
    const response = await GooglePlacesService.searchCafes({
      cityId: state.answers.city,
      query,
      maxResults: 20,
    });
    const liveCafes = Array.isArray(response) ? response : response.cafes || [];

    if (liveCafes.length === 0) {
      el.resultsLiveStatus.textContent = `No extra live results found — keeping curated cafes in ${cityName}.`;
      return;
    }

    registerLiveCafes(liveCafes);
    state.lastResults = liveCafes
      .map((cafe) => scoreCafe(cafe, state.answers))
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.cafe.rating - a.cafe.rating;
      });
    state.liveResultsActive = true;
    renderResults();
    updateLiveResultsBanner();
    showToast(`Loaded ${liveCafes.length} cafes!`);
  } catch (err) {
    el.resultsLiveStatus.textContent = err.message || "Could not refresh recommendations right now.";
    showToast("Unable to refresh cafes right now");
  } finally {
    el.fetchLiveResultsBtn.disabled = false;
  }
}

function renderResults() {
  const cityName = getCityName(state.answers.city);
  el.resultsEyebrow.textContent = `Curated selections in ${cityName}`;
  el.resultsTitle.textContent = `Recommended Cafes in ${cityName}`;

  const chips = [
    `📍 ${cityName}`,
    OPTION_LABELS.vibe[state.answers.vibe],
    OPTION_LABELS.budget[state.answers.budget],
    OPTION_LABELS.specialty[state.answers.specialty],
    OPTION_LABELS.seating[state.answers.seating],
  ];
  el.answerChips.innerHTML = chips
    .map((chip) => `<span class="answer-chip">${chip}</span>`)
    .join("");

  el.resultsGrid.innerHTML = state.lastResults
    .map((match, idx) => createCafeCardHTML(match.cafe, { match, rank: idx + 1 }))
    .join("");

  bindCardEvents(el.resultsGrid);
  loadRealPhotos(state.lastResults.map((m) => m.cafe));
}

// ── Shared Card Builder ──────────────────────────────────
function createCafeCardHTML(cafe, options = {}) {
  const { match = null, rank = null } = options;
  const saved = isSaved(cafe.id);
  const rankLabels = {
    1: "🏆 #1 Best Match",
    2: "🥈 #2 Great Pick",
    3: "🥉 #3 Runner-Up",
  };

  const tagsHTML = match
    ? match.reasons
        .slice(0, 3)
        .map((r) => `<span class="match-tag">${r}</span>`)
        .join("")
    : cafe.vibes
        .slice(0, 3)
        .map((v) => `<span class="neutral-tag">${OPTION_LABELS.vibe[v]}</span>`)
        .join("");

  const previewImages = Array.isArray(cafe.images) && cafe.images.length
    ? cafe.images
    : [FALLBACK_IMAGE];

  const thumbStripHTML =
    previewImages.length > 1
      ? `<div class="card-thumb-strip" aria-label="Cafe photo previews">
          ${previewImages
            .slice(0, 4)
            .map(
              (img, idx) => `
              <img
                src="${img}"
                alt="${cafe.name} preview ${idx + 1}"
                class="card-thumb ${idx === 0 ? "active" : ""}"
                loading="lazy"
                data-card-thumb
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
              />
            `
            )
            .join("")}
        </div>`
      : "";

  return `
    <article class="cafe-card ${rank === 1 ? "top-pick" : ""}">
      <div class="card-media">
        <img
          src="${previewImages[0]}"
          alt="${cafe.name} in ${cafe.cityName}"
          loading="lazy"
          data-card-main
          onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
        />
        ${rank && rankLabels[rank] ? `<span class="rank-badge">${rankLabels[rank]}</span>` : ""}
        ${match ? `<span class="match-badge">${match.percentage}% Match</span>` : ""}
        ${previewImages.length > 1 ? `<span class="photo-count-pill">${previewImages.length} photos</span>` : ""}
        <button
          type="button"
          class="fav-btn"
          data-fav="${cafe.id}"
          aria-label="${saved ? "Remove from saved" : "Save cafe"}"
          title="${saved ? "Remove from saved" : "Save cafe"}"
        >
          ${saved ? "❤️" : "🤍"}
        </button>
      </div>
      ${thumbStripHTML}

      <div class="card-body">
        <div class="card-meta-top">
          <span>${cafe.neighborhood}, ${cafe.cityName}</span>
          <span class="rating-pill">★ ${cafe.rating.toFixed(1)}</span>
        </div>

        <h3 class="card-title">${cafe.name}</h3>
        <p class="card-price">${cafe.priceLabel}</p>
        <p class="card-brief">${cafe.briefReview}</p>

        <div class="match-tags">${tagsHTML}</div>

        <div class="card-actions">
          <button type="button" class="btn btn-dark btn-sm" data-open="${cafe.id}">
            Full Review
          </button>
          <a
            href="${cafe.mapsUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-ghost btn-sm"
          >
            📍 Maps
          </a>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cafeId = btn.dataset.open;
      const matchObj = state.lastResults.find((m) => m.cafe.id === cafeId) || null;
      openCafeModal(cafeId, matchObj);
    });
  });

  container.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSave(btn.dataset.fav);
    });
  });

  // Live thumbnail switcher right on each cafe preview card
  container.querySelectorAll(".cafe-card").forEach((card) => {
    const mainImg = card.querySelector("[data-card-main]");
    const thumbs = card.querySelectorAll("[data-card-thumb]");
    if (!mainImg || thumbs.length === 0) return;
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", (e) => {
        e.stopPropagation();
        mainImg.src = thumb.src;
        thumbs.forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
      });
    });
  });
}

// ── Explore All View ─────────────────────────────────────
function populateExploreCityOptions() {
  CITIES.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city.id;
    opt.textContent = city.name;
    el.cityFilter.appendChild(opt);
  });
}

function renderExplore() {
  const query = el.searchInput.value.trim().toLowerCase();
  const cityVal = el.cityFilter.value;
  const budgetVal = el.budgetFilter.value;
  const specialtyVal = el.specialtyFilter.value;

  const sourceList = state.usingLiveExplore ? state.liveExploreCafes : CAFES;

  const filtered = sourceList.filter((cafe) => {
    if (!state.usingLiveExplore && cityVal !== "all" && cafe.city !== cityVal) return false;
    if (budgetVal !== "all" && cafe.budget !== budgetVal) return false;
    if (specialtyVal !== "all" && !cafe.specialties.includes(specialtyVal)) return false;

    if (query) {
      const haystack = [
        cafe.name,
        cafe.cityName,
        cafe.neighborhood,
        cafe.briefReview,
        cafe.highlights.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  el.exploreCount.textContent = `Showing ${filtered.length} cafe${filtered.length === 1 ? "" : "s"}${state.usingLiveExplore ? " (Google Live)" : ""}`;
  el.switchExploreCuratedBtn.classList.toggle("hidden", !state.usingLiveExplore);

  if (filtered.length === 0) {
    el.exploreGrid.innerHTML = "";
    el.exploreEmpty.classList.remove("hidden");
    return;
  }

  el.exploreEmpty.classList.add("hidden");
  el.exploreGrid.innerHTML = filtered.map((cafe) => createCafeCardHTML(cafe)).join("");
  el.loadMoreWrap.classList.toggle(
    "hidden",
    !(state.usingLiveExplore && state.exploreNextPageToken)
  );
  bindCardEvents(el.exploreGrid);
}

async function fetchLiveExploreCafes(isLoadMore = false) {
  if (!GooglePlacesService.hasApiKey()) {
    openApiModal();
    return;
  }

  const cityVal = el.cityFilter.value;
  const targetCityId = isLoadMore
    ? state.exploreLastCityId
    : cityVal === "all"
      ? "mumbai"
      : cityVal;
  const cityName = isLoadMore
    ? getCityName(targetCityId)
    : cityVal === "all"
      ? "India"
      : getCityName(cityVal);
  const customQuery = el.searchInput.value.trim();
  const query = isLoadMore
    ? state.exploreLastQuery
    : customQuery
      ? `${customQuery} cafe in ${cityName}`
      : `best cafes in ${cityName}, India`;

  const triggerBtn = isLoadMore ? el.loadMoreGoogleBtn : el.fetchExploreGoogleBtn;
  triggerBtn.disabled = true;
  el.exploreLiveStatus.textContent = isLoadMore
    ? `Loading more Google cafes in ${cityName}...`
    : `Loading live cafes from Google for ${cityName}...`;

  try {
    const response = await GooglePlacesService.searchCafes({
      cityId: targetCityId,
      query,
      maxResults: 20,
      pageToken: isLoadMore ? state.exploreNextPageToken : null,
    });

    const newCafes = Array.isArray(response) ? response : response.cafes || [];
    const nextToken = Array.isArray(response) ? null : response.nextPageToken || null;

    registerLiveCafes(newCafes);
    if (isLoadMore) {
      const existingIds = new Set(state.liveExploreCafes.map((c) => c.id));
      const uniqueNew = newCafes.filter((c) => !existingIds.has(c.id));
      state.liveExploreCafes = [...state.liveExploreCafes, ...uniqueNew];
    } else {
      state.liveExploreCafes = newCafes;
    }

    state.exploreLastQuery = query;
    state.exploreLastCityId = targetCityId;
    state.exploreNextPageToken = nextToken;
    state.usingLiveExplore = true;
    el.exploreLiveStatus.textContent = `Showing ${state.liveExploreCafes.length} live Google cafes for "${query}".`;
    renderExplore();
    showToast(
      isLoadMore
        ? `Loaded ${state.liveExploreCafes.length} total Google cafes!`
        : `Loaded ${newCafes.length} live Google cafes!`
    );
  } catch (err) {
    el.exploreLiveStatus.textContent = err.message || "Failed to load Google cafes.";
    showToast("Could not load Google cafes — check your API key");
  } finally {
    triggerBtn.disabled = false;
  }
}

// ── Saved View ───────────────────────────────────────────
function renderSaved() {
  const savedCafes = state.savedIds
    .map((id) => findCafeById(id))
    .filter(Boolean);
  updateSavedCounter();

  if (savedCafes.length === 0) {
    el.savedGrid.innerHTML = "";
    el.savedEmpty.classList.remove("hidden");
    return;
  }

  el.savedEmpty.classList.add("hidden");
  el.savedGrid.innerHTML = savedCafes.map((cafe) => createCafeCardHTML(cafe)).join("");
  bindCardEvents(el.savedGrid);
  loadRealPhotos(savedCafes);
}

// ── Cafe Detail Modal ────────────────────────────────────
function openCafeModal(cafeId, matchObj = null) {
  const cafe = findCafeById(cafeId);
  if (!cafe) return;

  const saved = isSaved(cafe.id);

  el.modalContent.innerHTML = `
    <div class="modal-gallery">
      <img
        id="modalMainImg"
        class="gallery-main"
        src="${cafe.images[0] || FALLBACK_IMAGE}"
        alt="${cafe.name}"
        onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
      />
      <div class="gallery-thumbs">
        ${cafe.images
          .map(
            (img, idx) => `
            <img
              src="${img}"
              alt="${cafe.name} photo ${idx + 1}"
              class="gallery-thumb ${idx === 0 ? "active" : ""}"
              data-thumb-idx="${idx}"
              onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            />
          `
          )
          .join("")}
      </div>
    </div>

    <div class="modal-body">
      <div class="modal-header-row">
        <div>
          <h2 class="modal-title" id="modalTitle">${cafe.name}</h2>
          <p class="modal-location">📍 ${cafe.address}</p>
        </div>
        ${
          matchObj
            ? `<span class="match-tag" style="font-size:0.85rem;padding:0.35rem 0.75rem;">${matchObj.percentage}% Match</span>`
            : ""
        }
      </div>

      <div class="modal-stats">
        <div class="stat-box">
          <span class="stat-label">Rating</span>
          <span class="stat-value">★ ${cafe.rating.toFixed(1)} / 5</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">Budget</span>
          <span class="stat-value">${cafe.priceLabel.split("·")[0].trim()} · ${cafe.priceLabel.split("·")[1]?.trim() || ""}</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">Timings</span>
          <span class="stat-value">${cafe.timings}</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">Work Setup</span>
          <span class="stat-value">${cafe.wifi ? "Wi-Fi" : "No Wi-Fi"} · ${cafe.plugPoints ? "Outlets" : "Limited plugs"}</span>
        </div>
      </div>

      ${
        matchObj && matchObj.reasons.length
          ? `
          <div class="review-block">
            <h4>Why It Fits Your Preferences</h4>
            <div class="match-tags" style="margin-bottom:0;">
              ${matchObj.reasons.map((r) => `<span class="match-tag">${r}</span>`).join("")}
            </div>
          </div>
        `
          : ""
      }

      <div class="review-block">
        <h4>Brief Review</h4>
        <p class="brief-callout">${cafe.briefReview}</p>
      </div>

      <div class="review-block">
        <h4>Detailed Review</h4>
        <div class="detailed-text">
          ${cafe.detailedReview.map((para) => `<p>${para}</p>`).join("")}
        </div>
      </div>

      <div class="review-block">
        <h4>Highlights</h4>
        <div class="modal-highlights">
          ${cafe.highlights.map((h) => `<span class="neutral-tag">✦ ${h}</span>`).join("")}
        </div>
      </div>

      <div class="modal-cta-row">
        <a
          href="${cafe.mapsUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          📍 Open in Maps
        </a>
        <a
          href="${cafe.googlePhotosUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-ghost"
        >
          🖼️ More Photos
        </a>
        <button type="button" class="btn btn-ghost" id="modalFavBtn">
          ${saved ? "❤️ Saved" : "🤍 Save Cafe"}
        </button>
      </div>
    </div>
  `;

  // Thumbnail switcher
  const mainImg = el.modalContent.querySelector("#modalMainImg");
  const thumbs = el.modalContent.querySelectorAll(".gallery-thumb");
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
      thumbs.forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  // Modal save button
  el.modalContent.querySelector("#modalFavBtn").addEventListener("click", (e) => {
    toggleSave(cafe.id);
    e.currentTarget.textContent = isSaved(cafe.id) ? "❤️ Saved" : "🤍 Save Cafe";
  });

  el.cafeModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCafeModal() {
  el.cafeModal.classList.add("hidden");
  document.body.style.overflow = "";
}

// ── Google API Status (server-managed via Vercel) ───────
function updateApiStatusUI() {
  const connected = GooglePlacesService.hasApiKey();
  const proxyActive = GooglePlacesService.isProxyActive();
  if (el.apiStatusDot) el.apiStatusDot.classList.toggle("connected", connected);
  if (el.apiStatusLabel) el.apiStatusLabel.textContent = proxyActive || connected ? "Google Live" : "Google API";
  if (el.disconnectApiBtn) el.disconnectApiBtn.classList.toggle("hidden", !GooglePlacesService.getApiKey());
  if (!state.usingLiveExplore && el.exploreLiveStatus) {
    el.exploreLiveStatus.textContent = proxyActive
      ? "Live Google Places active."
      : "Showing curated Indian cafes.";
  }
}

function openApiModal() {
  // Removed for end users; API key is configured server-side in Vercel.
}

function closeApiModal() {
  if (el.apiModal) el.apiModal.classList.add("hidden");
  document.body.style.overflow = "";
}

async function handleApiKeySubmit(e) {
  e.preventDefault();
  const key = el.googleApiKeyInput.value.trim();
  if (!key) {
    el.apiFeedback.textContent = "Please paste your Google Maps JavaScript API key.";
    el.apiFeedback.className = "api-feedback err";
    return;
  }

  GooglePlacesService.setApiKey(key);
  el.apiFeedback.textContent = "Connecting to Google Maps Places API...";
  el.apiFeedback.className = "api-feedback ok";

  try {
    await GooglePlacesService.loadGoogleMapsSdk();
    updateApiStatusUI();
    el.apiFeedback.textContent = "✓ Connected! You can now fetch live Google cafes, photos & reviews.";
    el.apiFeedback.className = "api-feedback ok";
    showToast("Google Places API connected");
    if (!el.resultsSection.classList.contains("hidden")) {
      updateLiveResultsBanner();
    }
  } catch (err) {
    el.apiFeedback.textContent = err.message;
    el.apiFeedback.className = "api-feedback err";
  }
}

function handleDisconnectApi() {
  GooglePlacesService.clearApiKey();
  state.liveResultsActive = false;
  state.usingLiveExplore = false;
  el.googleApiKeyInput.value = "";
  updateApiStatusUI();
  if (!el.resultsSection.classList.contains("hidden")) {
    updateLiveResultsBanner();
  }
  el.apiFeedback.textContent = "Disconnected. Switched back to curated cafes.";
  el.apiFeedback.className = "api-feedback ok";
  showToast("Google API disconnected");
}

// ── Event Wiring & Initialization ────────────────────────
function initHeroCityPills() {
  el.heroCityPills.innerHTML = CITIES.map(
    (city) => `<button type="button" class="city-pill" data-city="${city.id}">${city.name}</button>`
  ).join("");

  el.heroCityPills.querySelectorAll(".city-pill").forEach((pill) => {
    pill.addEventListener("click", () => startQuiz(pill.dataset.city));
  });
}

function bindEvents() {
  el.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    showQuizHero();
  });

  el.navTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  el.startQuizBtn.addEventListener("click", () => startQuiz());
  if (el.jumpExploreBtn) {
    el.jumpExploreBtn.addEventListener("click", () => startQuiz());
  }
  el.resetToHomeBtn.addEventListener("click", showQuizHero);

  el.prevBtn.addEventListener("click", () => {
    if (state.currentStep > 0) {
      state.currentStep -= 1;
      renderQuizStep();
    }
  });

  el.nextBtn.addEventListener("click", () => {
    if (state.currentStep < QUIZ_QUESTIONS.length - 1) {
      state.currentStep += 1;
      renderQuizStep();
    } else {
      runMatching();
    }
  });

  el.editAnswersBtn.addEventListener("click", () => {
    el.resultsSection.classList.add("hidden");
    el.quizSection.classList.remove("hidden");
    state.currentStep = 0;
    renderQuizStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.retakeQuizBtn.addEventListener("click", () => startQuiz());

  [el.searchInput, el.cityFilter, el.budgetFilter, el.specialtyFilter].forEach((control) => {
    control.addEventListener("input", renderExplore);
    control.addEventListener("change", renderExplore);
  });

  el.clearFiltersBtn.addEventListener("click", () => {
    el.searchInput.value = "";
    el.cityFilter.value = "all";
    el.budgetFilter.value = "all";
    el.specialtyFilter.value = "all";
    renderExplore();
  });

  el.savedStartQuizBtn.addEventListener("click", () => {
    switchView("quiz");
    startQuiz();
  });

  el.modalCloseBtn.addEventListener("click", closeCafeModal);
  el.cafeModal.addEventListener("click", (e) => {
    if (e.target === el.cafeModal) closeCafeModal();
  });

  if (el.openApiModalBtn) el.openApiModalBtn.addEventListener("click", openApiModal);
  if (el.apiModalCloseBtn) el.apiModalCloseBtn.addEventListener("click", closeApiModal);
  if (el.apiModal) {
    el.apiModal.addEventListener("click", (e) => {
      if (e.target === el.apiModal) closeApiModal();
    });
  }
  if (el.apiKeyForm) el.apiKeyForm.addEventListener("submit", handleApiKeySubmit);
  if (el.disconnectApiBtn) el.disconnectApiBtn.addEventListener("click", handleDisconnectApi);

  el.fetchLiveResultsBtn.addEventListener("click", fetchLiveQuizResults);
  if (el.fetchExploreGoogleBtn) el.fetchExploreGoogleBtn.addEventListener("click", () => fetchLiveExploreCafes(false));
  if (el.loadMoreGoogleBtn) el.loadMoreGoogleBtn.addEventListener("click", () => fetchLiveExploreCafes(true));
  if (el.switchExploreCuratedBtn) {
    el.switchExploreCuratedBtn.addEventListener("click", () => {
      state.usingLiveExplore = false;
      state.exploreNextPageToken = null;
      el.loadMoreWrap.classList.add("hidden");
      updateApiStatusUI();
      renderExplore();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.cafeModal.classList.contains("hidden")) closeCafeModal();
      if (el.apiModal && !el.apiModal.classList.contains("hidden")) closeApiModal();
    }
  });
}

async function init() {
  initHeroCityPills();
  populateExploreCityOptions();
  updateSavedCounter();
  updateApiStatusUI();
  bindEvents();

  // Auto-detect Vercel serverless Google Places proxy for all visitors
  await GooglePlacesService.checkProxyStatus();
  updateApiStatusUI();
  refreshVisibleCards();
}

init();
