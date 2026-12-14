const physicsTopics = [
    {
        id: 1,
        category: "Mexanika",
        bgClass: "bg-mechanics",
        title: "Nyutonning harakat qonunlari",
        formula: "F = m · a",
        description: [
            "Klassik mexanikaning asosini tashkil etuvchi uchta qonun jismlarning harakati va ularga ta'sir etuvchi kuchlar o‘rtasidagi bog‘liqlikni tushuntiradi.",
            "Birinchi qonun (inersiya) tashqi kuch ta'sir etmasa jism o‘z tinch yoki tekis to‘g‘ri chiziqli harakat holatini saqlashini bildiradi. Ikkinchi qonun esa tezlanish kuchga to‘g‘ri, massaga teskari proporsional ekanligini ko‘rsatadi."
        ],
        points: [
            "F — jismga ta'sir etuvchi teng ta'sir etuvchi kuch (Nyuton, N).",
            "m — jismning inersiya o‘lchovi bo‘lgan massasi (kilogramm, kg).",
            "a — jismning olgan tezlanishi (m/s²).",
            "Uchinchi qonun: Har bir ta'sirga teng va qarama-qarshi aks ta'sir mavjud."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Nyuton+qonunlari+fizika+darsi"
    },
    {
        id: 2,
        category: "Mexanika",
        bgClass: "bg-mechanics",
        title: "Butun olam tortishish qonuni",
        formula: "F = G · (m₁ · m₂) / r²",
        description: [
            "Isaak Nyuton tomonidan kashf etilgan bu qonunga ko‘ra, koinotdagi har qanday ikki jism bir-birini massalari ko‘paytmasiga to‘g‘ri, orasidagi masofaning kvadratiga teskari proporsional kuch bilan tortadi.",
            "Aynan shu qonun sayyoralarning Quyosh atrofida aylanishi, Oyning Yer atrofida harakatlanishi va jismlarning Yerga tushishini tushuntirib beradi."
        ],
        points: [
            "G — gravitatsiya doimiysi (6.67 × 10⁻¹¹ N·m²/kg²).",
            "m₁ va m₂ — o‘zaro tortishayotgan jismlarning massalari.",
            "r — jismlarning massa markazlari orasidagi masofa."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Butun+olam+tortishish+qonuni+fizika"
    },
    {
        id: 3,
        category: "Termodinamika",
        bgClass: "bg-thermodynamics",
        title: "Termodinamikaning birinchi qonuni",
        formula: "Q = ΔU + A",
        description: [
            "Termodinamikaning birinchi qonuni issiqlik jarayonlari uchun energiyaning saqlanish va aylanish qonunidir.",
            "Sistemaga berilgan issiqlik miqdori uning ichki energiyasini o‘zgartirishga va sistemaning tashqi kuchlarga qarshi ish bajarishiga sarflanadi."
        ],
        points: [
            "Q — sistemaga uzatilgan issiqlik miqdori (Joul, J).",
            "ΔU — gaz yoki jism ichki energiyasining o‘zgarishi.",
            "A — sistemaning kengayishda bajargan mexanik ishi."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Termodinamika+birinchi+qonuni+fizika"
    },
    {
        id: 4,
        category: "Elektromagnetizm",
        bgClass: "bg-electromagnetism",
        title: "Om qonuni (Zanjirning bir qismi uchun)",
        formula: "I = U / R",
        description: [
            "Elektrotexnika va elektr zanjirlarini hisoblashning eng asosiy qonuni bo‘lib, o‘tkazgichdagi tok kuchi, kuchlanish va qarshilik orasidagi bog‘liqlikni belgilaydi.",
            "O‘tkazgichdan o‘tayotgan tok kuchi uning uchlaridagi kuchlanishga to‘g‘ri proporsional, o‘tkazgichning elektr qarshiligiga esa teskari proporsionaldir."
        ],
        points: [
            "I — elektr tok kuchi (Amper, A).",
            "U — o‘tkazgich uchlaridagi kuchlanish (Volt, V).",
            "R — o‘tkazgichning elektr qarshiligi (Om, Ω)."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Om+qonuni+fizika+darsi"
    },
    {
        id: 5,
        category: "Optika",
        bgClass: "bg-optics",
        title: "Yorug‘likning sinish qonuni (Snellius qonuni)",
        formula: "n₁ · sin(α) = n₂ · sin(β)",
        description: [
            "Yorug‘lik nuri bir shaffof muhitdan ikkinchi shaffof muhitga (masalan, havodan suvga) o‘tganda o‘z yo‘nalishini o‘zgartiradi. Bu hodisa yorug‘likning sinishi deyiladi.",
            "Sinish hodisasi linzalar, ko‘zoynaklar, mikroskop va teleskoplarning ishlash prinsipini belgilab beradi."
        ],
        points: [
            "n₁, n₂ — birinchi va ikkinchi muhitlarning sindirish ko‘rsatkichlari.",
            "α — yorug‘lik nurining tushish burchagi.",
            "β — yorug‘lik nurining sinish burchagi."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Yoruglikning+sinish+qonuni+optika"
    },
    {
        id: 6,
        category: "Kvant fizikasi",
        bgClass: "bg-quantum",
        title: "Fotoeffekt hodisasi va Eynshteyn tenglamasi",
        formula: "h · ν = A_chiq + (m · v²) / 2",
        description: [
            "Yorug‘lik nurlari ta'sirida moddadan (odatda metallardan) elektronlarning urib chiqarilishi tashqi fotoeffekt deyiladi.",
            "Albert Eynshteyn bu hodisani yorug‘likning kvant (foton) nazariyasi asosida tushuntirib, 1921-yilda Nobel mukofotiga sazovor bo‘lgan."
        ],
        points: [
            "h — Plank doimiysi (6.63 × 10⁻³⁴ J·s).",
            "ν — tushayotgan yorug‘lik chastotasi (Gerts, Hz).",
            "A_chiq — elektronning metalldan chiqish ishi."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Fotoeffekt+hodisasi+Eynshteyn+tenglamasi"
    },
    {
        id: 7,
        category: "Astrofizika",
        bgClass: "bg-astronomy",
        title: "Massa va energiya ekvivalentligi",
        formula: "E = m · c²",
        description: [
            "Maxsus nisbiylik nazariyasining eng mashhur formulasi bo‘lib, jismning tinchlikdagi energiyasi uning massasi va vakuumdagi yorug‘lik tezligi kvadratining ko‘paytmasiga tengligini ko‘rsatadi.",
            "Bu formula yulduzlar qa'ridagi termoyadro reaksiyalari hamda atom energetikasining nazariy poydevori hisoblanadi."
        ],
        points: [
            "E — jismning to‘liq tinchlik energiyasi (Joul, J).",
            "m — jism massasi (kg).",
            "c — vakuumdagi yorug‘lik tezligi (≈ 300 000 km/s)."
        ],
        youtubeUrl: "https://www.youtube.com/results?search_query=Eynshteyn+nisbiylik+nazariyasi+E%3Dmc2"
    }
];

const topicsTbody = document.getElementById("topics-tbody");
const searchInput = document.getElementById("search-input");
const topicsView = document.getElementById("topics-view");
const detailView = document.getElementById("detail-view");
const backBtn = document.getElementById("back-btn");

const detailCategory = document.getElementById("detail-category");
const detailTitle = document.getElementById("detail-title");
const detailFormula = document.getElementById("detail-formula");
const detailDescription = document.getElementById("detail-description");
const detailPoints = document.getElementById("detail-points");
const detailYoutube = document.getElementById("detail-youtube");
const youtubeUrlText = document.getElementById("youtube-url-text");

function renderTable(data) {
    topicsTbody.innerHTML = "";

    if (data.length === 0) {
        topicsTbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#94a3b8; padding:24px;">Mos mavzu topilmadi.</td></tr>`;
        return;
    }

    data.forEach((topic, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td><span class="category-tag">${topic.category}</span></td>
            <td class="topic-name-cell">${topic.title}</td>
            <td><span class="formula-pill">${topic.formula}</span></td>
            <td><button class="btn-open" type="button">Ochish →</button></td>
        `;
        tr.addEventListener("click", () => openTopicDetail(topic));
        topicsTbody.appendChild(tr);
    });
}

function openTopicDetail(topic) {
    document.body.className = topic.bgClass;

    detailCategory.textContent = topic.category;
    detailTitle.textContent = topic.title;
    detailFormula.textContent = topic.formula;

    detailDescription.innerHTML = topic.description
        .map(paragraph => `<p>${paragraph}</p>`)
        .join("");

    detailPoints.innerHTML = topic.points
        .map(point => `<li>${point}</li>`)
        .join("");

    detailYoutube.href = topic.youtubeUrl;
    youtubeUrlText.textContent = topic.youtubeUrl;

    topicsView.classList.add("hidden");
    detailView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

backBtn.addEventListener("click", () => {
    document.body.className = "bg-default";
    detailView.classList.add("hidden");
    topicsView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = physicsTopics.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        t.formula.toLowerCase().includes(query)
    );
    renderTable(filtered);
});

renderTable(physicsTopics);
