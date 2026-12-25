const fallbackSvg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1200" viewBox="0 0 800 1200">
  <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#7EC8E3"/><stop offset="1" stop-color="#FFB7C5"/></linearGradient></defs>
  <rect width="800" height="1200" fill="url(#g)"/>
  <circle cx="400" cy="430" r="230" fill="#fff" opacity=".25"/>
  <path d="M220 920 Q400 620 580 920Z" fill="#fff" opacity=".7"/>
</svg>`);

function imageError(img) {
  img.onerror = null;
  img.src = fallbackSvg;
}

const anime = [
  {
    id: "meteor",
    title: "أفق الشفق",
    category: "شريحة من الحياة",
    rating: "8.9",
    episodes: "12 حلقة",
    cover: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=85",
    synopsis: "تسعى يونا إلى هزيمة الخوف الذي يسكن قريتها الصغيرة، حيث تبدأ علاقة غامضة بين سقوط النجوم وعودة ذكريات ضائعة.",
    characters: "يونا: شابة فضولية تحب استكشاف الجبال; رين: صديق طفولتها الهادئ; هارو: رحّالة يحمل مفاتيح سر البلدة.",
    trailer: "https://www.youtube.com/embed/Kmoq7YfwX8"
  },
  {
    id: "shadow",
    title: "ظل المحارب",
    category: "أكشن",
    rating: "9.2",
    episodes: "24 حلقة",
    cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=85",
    synopsis: "يعيش كايتو في عالمٍ ينهشه الصراع، ويكتشف أنه الوريث الأخير لسلاح قديم يحمي العابرين من الظلال.",
    characters: "كايتو: محارب صامت; أماي: راقصة سيوف؛ شو: قائد الفرقة الصابرة.",
    trailer: "https://www.youtube.com/embed/VQGCKyvzIM4"
  },
  {
    id: "spirit",
    title: "أصحاب الأرواح",
    category: "خيال",
    rating: "8.7",
    episodes: "16 حلقة",
    cover: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=85",
    synopsis: "في مدينة تتعايش فيها الأرواح مع البشر، تنضم مينا إلى فريق يحقق في أسرار بوابة غامضة ظهرت في مترو الأنفاق.",
    characters: "مينا: حارسة أرواح؛ تورو: روح مرح؛ السيدة ساكورا: عالمة أرواح حكيمة.",
    trailer: "https://www.youtube.com/embed/pkKu2tSz0i4"
  },
  {
    id: "spring",
    title: "رسائل الربيع",
    category: "رومانسي",
    rating: "8.5",
    episodes: "12 حلقة",
    cover: "https://images.unsplash.com/photo-1523590564318-4913b5c4b2e9?auto=format&fit=crop&w=800&q=85",
    synopsis: "تبدأ صداقة نادرة عندما يكتب تلميذان رسائل مجهولة لأشجار الساكورا، دون أن يدرك كل منهما هوية الآخر.",
    characters: "آيكو: رسامة طموحة؛ ناوتو: شاب هادئ؛ هانا: صديقتهما المساندة.",
    trailer: "https://www.youtube.com/embed/SfPZXaHqib4"
  },
  {
    id: "city",
    title: "نجوم طوكيو",
    category: "شريحة من الحياة",
    rating: "8.8",
    episodes: "13 حلقة",
    cover: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=85",
    synopsis: "تدور قصص خمس زميلات حول الأحلام الصغيرة والأعاصير الصاخبة في عاصمة لا تنام، باحثات عن طريقهن الخاص.",
    characters: "ميكو: طالبة موسيقى؛ سومي: مصممة أزياء؛ رينا: متحدثة طموحة.",
    trailer: "https://www.youtube.com/embed/Bd7fJ6f4jzY"
  },
  {
    id: "blade",
    title: "نصل القمر",
    category: "أكشن",
    rating: "9.0",
    episodes: "26 حلقة",
    cover: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=85",
    synopsis: "يحمل شين نصلًا يضيء ليلًا ويواجه تنظيمًا يهدد المدن بمفاتيح زمنية خارقة.",
    characters: "شين: حارس نصل القمر؛ كاغومي: مخترعة؛ دايكي: صياد جائزة سابق.",
    trailer: "https://www.youtube.com/embed/1QwUeOFiCqA"
  },
  {
    id: "village",
    title: "قرية الضباب",
    category: "خيال",
    rating: "8.6",
    episodes: "18 حلقة",
    cover: "https://images.unsplash.com/photo-1492571350019-380c8adb0d3a?auto=format&fit=crop&w=800&q=85",
    synopsis: "قرية مخفية بين الجبال تقيم مهرجانها السنوي حين يظهر ضباب يصنع مسارات إلى عوالم خيالية.",
    characters: "سانا: راعية ضباب؛ إيتشي: فتى المنزل؛ القمر القديم: كيان غامض.",
    trailer: "https://www.youtube.com/embed/R4ABeYZzZQ8"
  },
  {
    id: "promise",
    title: "الوعد الأزرق",
    category: "رومانسي",
    rating: "8.4",
    episodes: "11 حلقة",
    cover: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=85",
    synopsis: "تعيد سائحة عربية في حديقة بحرية اكتشاف وعد قديم جمعها بطالب زائر في يوم اعتلاء جبل فوجي.",
    characters: "نوري: طالبة فنون؛ عمر: مصور متجول؛ ماري: قريبة نوري.",
    trailer: "https://www.youtube.com/embed/2H7ZdH3eWvM"
  }
];

const cultureArticles = [
  {
    title: "مهرجان أزهار الساكورا",
    category: "التراث الموسمي",
    image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=1200&q=85",
    text: "مع بداية الربيع، تتلون الحدائق والأنهار بالوردي، ويخرج اليابانيون للاحتفاء بزمن زهر الكرز تحت أشجار الساكورا. تجمع هذه اللحظات القصيرة الأسرة والأصدقاء على سائدات النزهة، في تذكير جميل بأن الجمال يزداد قيمة مع مرور الزمن.",
    featured: true
  },
  {
    title: "جولة في حي أكيهابارا",
    category: "ثقافة المدينة",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    text: "يشتهر حي أكيهابارا بمحال الألعاب والإلكترونيات والأعمال الفنية، وهو مقصد لأتباع ثقافة الأنمي من مختلف أنحاء العالم."
  },
  {
    title: "المطبخ الياباني التقليدي",
    category: "الذوق الياباني",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85",
    text: "تتألّف رحلة التذوق اليابانية من الرامن الساخن، والشاي الأخضر المخمر بعناية، والأطباق الموسمية التي تعكس التوازن والبساطة."
  },
  {
    title: "أماكن حقيقية ظهرت في الأنمي",
    category: "تجول في الخيال",
    image: "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&w=1200&q=85",
    text: "ألهمت الشوارع الهادئة والمرتفعات الساحلية والبوابات الحمراء مئات المشاهد؛ وزيارة هذه المعالم تمنح محبي الأنمي تجربة أقرب إلى القصص."
  }
];

const videos = [
  {
    title: "أجواء طوكيو الممطرة - أنمي",
    duration: "مشهد هادئ",
    category: "مشاهد الحضر",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=85",
    embed: "https://www.youtube.com/embed/Zv11L-ZfrSg",
    description: "انطلق في جولة بصرية هادئة بين أضواء طوكيو، والأمطار اللامعة، والشوارع التي تحمل روح المشاهد اليابانية."
  },
  {
    title: "مهرجان الساكورا الربيعي",
    duration: "جمال موسمي",
    category: "طبيعة اليابان",
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=85",
    embed: "https://www.youtube.com/embed/8vZiI7N1I4g",
    description: "شاهد زهر الكرز يكسو حدائق اليابان باللون الوردي، بينما تتطاير بتلاته مع النسيم في مشهد مميز للربيع."
  },
  {
    title: "مغامرات في عالم الخيال",
    duration: "عرض سينمائي",
    category: "عالم الخيال",
    image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&w=800&q=85",
    embed: "https://www.youtube.com/embed/4Lz4jKkNnJY",
    description: "مقاطع مذهلة تجمع بين السحر والمغامرة والحكايات التي تنقلنا إلى عوالم لا حدود لها."
  },
  {
    title: "لحظات هادئة في الريف الياباني",
    duration: "هدوء وسكينة",
    category: "الطبيعة والريف",
    image: "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&w=800&q=85",
    embed: "https://www.youtube.com/embed/wDchsz8nmbo",
    description: "استرخ في قرى ريفية وحقول خضراء تغمرها نسمات لا حصر لها، واكتشف السكينة في تفاصيل الحياة اليومية."
  }
];

function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem("animeWatchlist")) || [];
  } catch {
    return [];
  }
}

function saveWatchlist(list) {
  localStorage.setItem("animeWatchlist", JSON.stringify(list));
  updateWatchlistCount();
}

function updateWatchlistCount() {
  const count = getWatchlist().length;
  document.getElementById("watchlistCount").textContent = count;
  document.getElementById("watchlistLabel").textContent = `${count} ${count === 1 ? "عمل محفوظ" : "أعمال محفوظة"}`;
}

function toggleWatchlist(id) {
  const list = getWatchlist();
  const item = anime.find(a => a.id === id);
  const exists = list.includes(id);
  saveWatchlist(exists ? list.filter(value => value !== id) : [...list, id]);
  showToast(exists ? `تمت إزالة «${item.title}» من قائمتك` : `تمت إضافة «${item.title}» إلى قائمتك`);
  renderAnimeGrid();
  renderWatchlist();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function coverCard(item, compact = false) {
  const saved = getWatchlist().includes(item.id);
  return `
    <article class="anime-card">
      <div class="anime-cover">
        <img src="${item.cover}" alt="${item.title}" loading="lazy" onerror="imageError(this)">
        <span class="rating">★ ${item.rating}</span>
        <button class="heart-button ${saved ? "saved" : ""}" type="button" data-heart="${item.id}" aria-label="${saved ? "إزالة من قائمتي" : "أضف إلى قائمتي"}">${saved ? "♥" : "♡"}</button>
      </div>
      <div class="anime-body">
        <span class="anime-category">${item.category}</span>
        <h3>${item.title}</h3>
        <span class="episode-count">${item.episodes}</span>
        ${compact ? "" : `<button class="details-button" type="button" data-details="${item.id}">التفاصيل والمشاهدة</button>`}
      </div>
    </article>`;
}

function renderAnimeGrid() {
  const grid = document.getElementById("animeGrid");
  const search = document.getElementById("animeSearch").value.trim();
  const activeCategory = document.querySelector(".filter-tab.active")?.dataset.category || "الكل";
  const filtered = anime.filter(item =>
    (activeCategory === "الكل" || item.category === activeCategory) &&
    item.title.includes(search)
  );
  grid.innerHTML = filtered.map(item => coverCard(item)).join("");
  document.getElementById("resultsCount").textContent = `${filtered.length} ${filtered.length === 1 ? "عمل" : "أعمال"}`;
  document.getElementById("noResults").hidden = filtered.length !== 0;
}

function renderTrending() {
  document.getElementById("trendingGrid").innerHTML = anime.slice(0, 4).map(item => coverCard(item, true)).join("");
}

function renderFeaturedTrailers() {
  const titles = [
    ["رحلة إلى قلب الأنمي", "عرض مميز", "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=85", "shadow"],
    ["ليالي طوكيو المضيئة", "مشاهد مدينة", "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=85", "spirit"],
    ["سحر الربيع الياباني", "حكاية موسمية", "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=900&q=85", "spring"]
  ];
  document.getElementById("featuredTrailers").innerHTML = titles.map((title, index) => `
    <button class="trailer-card" type="button" data-featured-anime="${title[3]}">
      <img src="${title[2]}" alt="${title[0]}" loading="lazy" onerror="imageError(this)">
      <span class="trailer-play">▶</span>
      <span class="trailer-info"><strong>${title[0]}</strong><span>${title[1]}</span></span>
    </button>
  `).join("");
}

function renderCulture() {
  document.getElementById("cultureGrid").innerHTML = cultureArticles.map((item, index) => `
    <article class="culture-card ${item.featured ? "featured" : ""}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="imageError(this)">
      <div class="culture-copy">
        <span class="culture-number">0${index + 1}</span>
        <span class="section-kicker"> — ${item.category}</span>
        <h2>${item.title}</h2>
        <p>${item.text}</p>
      </div>
    </article>
  `).join("");
}

function renderPlaylist() {
  document.getElementById("videoPlaylist").innerHTML = videos.map((video, index) => `
    <button class="playlist-card ${index === 0 ? "active" : ""}" type="button" data-video="${index}">
      <img src="${video.image}" alt="${video.title}" loading="lazy" onerror="imageError(this)">
      <span><strong>${video.title}</strong><span>${video.duration}</span></span>
    </button>
  `).join("");
}

function loadVideo(index) {
  const video = videos[index];
  if (!video) return;
  document.getElementById("mainVideoFrame").innerHTML = `<iframe src="${video.embed}?rel=0&playsinline=1&autoplay=1" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  document.getElementById("mainVideoCategory").textContent = video.category;
  document.getElementById("mainVideoTitle").textContent = video.title;
  document.getElementById("mainVideoDescription").textContent = video.description;
  document.querySelectorAll(".playlist-card").forEach(card => card.classList.toggle("active", Number(card.dataset.video) === index));
}

function openModal(id) {
  const item = anime.find(a => a.id === id);
  if (!item) return;
  document.getElementById("modalContent").innerHTML = `
    <div class="modal-hero">
      <img src="${item.cover}" alt="${item.title}" onerror="imageError(this)">
      <div class="modal-copy">
        <span class="section-kicker">${item.category}</span>
        <h2 id="modalTitle">${item.title}</h2>
        <div class="modal-meta">
          <span>★ ${item.rating}</span>
          <span>${item.episodes}</span>
        </div>
        <h3>القصة</h3>
        <p>${item.synopsis}</p>
        <h3>الشخصيات</h3>
        <p>${item.characters}</p>
        <button class="btn btn-primary" type="button" data-heart="${item.id}">
          ${getWatchlist().includes(item.id) ? "إزالة من قائمتي" : "أضف إلى قائمتي"}
        </button>
      </div>
    </div>
    <div class="modal-trailer">
      <h3>عرض تشويقي</h3>
      <iframe src="${item.trailer}?rel=0" title="عرض تشويقي لـ ${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>`;
  document.getElementById("animeModal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("animeModal").hidden = true;
  document.getElementById("modalContent").innerHTML = "";
  document.body.style.overflow = "";
}

function renderWatchlist() {
  const ids = getWatchlist();
  const items = ids.map(id => anime.find(item => item.id === id)).filter(Boolean);
  const grid = document.getElementById("watchlistGrid");
  grid.innerHTML = items.map(item => `
    <article class="anime-card">
      <div class="anime-cover">
        <img src="${item.cover}" alt="${item.title}" loading="lazy" onerror="imageError(this)">
        <span class="rating">★ ${item.rating}</span>
      </div>
      <div class="anime-body">
        <span class="anime-category">${item.category}</span>
        <h3>${item.title}</h3>
        <span class="episode-count">${item.episodes}</span>
        <button class="details-button remove-button" type="button" data-remove="${item.id}">إزالة من القائمة</button>
      </div>
    </article>
  `).join("");
  grid.hidden = items.length === 0;
  document.getElementById("emptyWatchlist").hidden = items.length !== 0;
  updateWatchlistCount();
}

function navigate(page) {
  const target = document.getElementById(page);
  if (!target) page = "home";
  document.querySelectorAll(".page").forEach(section => section.classList.toggle("active", section.id === page));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.page === page));
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (page === "watchlist") renderWatchlist();
}

document.addEventListener("click", event => {
  const go = event.target.closest("[data-go]");
  if (go) {
    const page = go.dataset.go;
    location.hash = page;
    navigate(page);
  }

  const heart = event.target.closest("[data-heart]");
  if (heart) toggleWatchlist(heart.dataset.heart);

  const remove = event.target.closest("[data-remove]");
  if (remove) toggleWatchlist(remove.dataset.remove);

  const details = event.target.closest("[data-details]");
  if (details) openModal(details.dataset.details);

  const tab = event.target.closest(".filter-tab");
  if (tab) {
    document.querySelectorAll(".filter-tab").forEach(button => button.classList.remove("active"));
    tab.classList.add("active");
    renderAnimeGrid();
  }

  const playlistCard = event.target.closest("[data-video]");
  if (playlistCard) loadVideo(Number(playlistCard.dataset.video));

  const featured = event.target.closest("[data-featured-anime]");
  if (featured) {
    openModal(featured.dataset.featuredAnime);
  }
});

document.getElementById("animeSearch").addEventListener("input", renderAnimeGrid);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("animeModal").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const page = link.dataset.page;
    location.hash = page;
    navigate(page);
  });
});
document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  location.hash = "home";
  navigate("home");
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
});

function createPetals() {
  const container = document.getElementById("petals");
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.right = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${7 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    container.appendChild(petal);
  }
}

renderFeaturedTrailers();
renderTrending();
renderAnimeGrid();
renderCulture();
renderPlaylist();
loadVideo(0);
renderWatchlist();
createPetals();

const initialPage = location.hash.replace("#", "") || "home";
navigate(initialPage);

window.addEventListener("hashchange", () => {
  const page = location.hash.replace("#", "") || "home";
  navigate(page);
});
