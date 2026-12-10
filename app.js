// Caminhos relativos à pasta do portfólio. Use, por exemplo, "images/painel.webp".
const media = { portrait: "images/portrait.png", projects: { Calmind: "images/calmind.png", Liveable: "images/liveable.png", Decky: "images/decky.png" } };
const contacts = [
  { name: "E-mail", purpose: "Conversa direta", label: "caio.yuri.lm@gmail.com", href: "mailto:caio.yuri.lm@gmail.com" },
  { name: "LinkedIn", purpose: "Rede profissional", label: "linkedin.com/in/caioyl", href: "https://www.linkedin.com/in/caioyl/" },
  { name: "GitHub", purpose: "Código e projetos", label: "github.com/CaioYL10", href: "https://github.com/CaioYL10" }
];
const tables = {
  projetos: {
    title: "Projetos", fields: ["nome", "plataforma", "tema"],
    rows: [
      {
        cells: ["Calmind", "Mobile e web", "Saúde mental"],
        repository: "https://github.com/rbrecci/Calmind",
        steps: [
          ["Projeto", "TCC do SENAI sobre o acompanhamento entre sessões de terapia. O paciente pode registrar como se sente e consultar tarefas combinadas com o psicólogo."],
          ["Minha participação", "Atuei como Scrum Master e no desenvolvimento do aplicativo."],
          ["Tecnologias", "React Native com Expo no aplicativo e Laravel com MySQL no servidor."]
        ]
      },
      {
        cells: ["Liveable", "Web", "Aluguel de imóveis"],
        repository: "https://github.com/CaioYL10/liveable-app",
        steps: [
          ["Projeto", "Plataforma de locação que reúne quem anuncia um imóvel e quem procura hospedagem."],
          ["Como funciona", "O anunciante cadastra fotos e detalhes do imóvel. Quem procura pode pesquisar propriedades, salvar favoritos e avaliar a experiência."],
          ["Tecnologias", "Vue 3 e TypeScript na interface, com uma API em Laravel e banco MySQL."]
        ]
      },
      {
        cells: ["Decky", "Mobile", "Truco Paulista"],
        repository: "https://github.com/MarianaRibeiro07/decky",
        steps: [
          ["Projeto", "Quatro pessoas jogam Truco Paulista na mesma mesa usando os celulares como baralho. Cada uma vê a própria mão e acompanha o placar da dupla."],
          ["Minha participação", "Trabalhei nas salas de jogo, nas posições e duplas e na sincronização dos participantes."],
          ["Tecnologias", "React Native, Expo e TypeScript, com Supabase para as partidas em tempo real."]
        ]
      }
    ]
  },
  habilidades: {
    title: "Habilidades", fields: ["tecnologia", "área"],
    rows: [
      { cells: ["Vue.js", "Front-end"], logo: "vuejs", description: "Usei Vue.js no front-end do Liveable." },
      { cells: ["Laravel", "Back-end"], logo: "laravel", description: "Usei Laravel no back-end do Liveable e do Calmind." },
      { cells: ["PHP", "Linguagem"], logo: "php", description: "Linguagem usada pelo Laravel." },
      { cells: ["TypeScript", "Linguagem"], logo: "typescript", description: "Usei TypeScript no Liveable e no Decky." },
      { cells: ["Node.js", "Back-end"], logo: "nodejs", description: "Criei APIs em sala de aula com Node.js." },
      { cells: ["Flet", "Interfaces"], logo: "flet", description: "Pratiquei Flet na criação de projetos em sala de aula." },
      { cells: ["React", "Front-end"], logo: "react", description: "Biblioteca para criar interfaces web." },
      { cells: ["React Native", "Mobile"], logo: "react", description: "Usei React Native no front-end do Calmind." },
      { cells: ["SQL", "Banco de dados"], description: "Usei SQL em todos os projetos." },
      { cells: ["Python", "Linguagem"], logo: "python", description: "Linguagem que usei nos projetos com Flet." }
    ]
  },
  sobre: {
    title: "Sobre mim", fields: ["assunto", "descrição"],
    rows: [{
      cells: ["Caio", "Tecnologia e dados"],
      paragraphs: [
        "Profissional em formação com foco no desenvolvimento de soluções tecnológicas para problemas reais e na melhoria da eficiência de processos.",
        "Atualmente, curso Técnico em Desenvolvimento de Sistemas no SENAI de Santo André, onde adquiri experiência prática em diversos projetos, incluindo soluções voltadas a demandas reais da indústria. Ao longo dessa trajetória, desempenhei diferentes papéis, tanto no desenvolvimento de software quanto na liderança e gestão de equipes, utilizando diferentes linguagens de programação, frameworks e metodologias ágeis.",
        "Meu objetivo atual é aprofundar meus conhecimentos em Engenharia e Ciência de Dados, ampliar meu repertório tecnológico e ingressar no mercado de trabalho nessa área, contribuindo da melhor forma possível."
      ]
    }]
  },
  contato: {
    title: "Contato", fields: ["canal", "finalidade"],
    rows: contacts.map(contact => ({ cells: [contact.name, contact.purpose], contact }))
  }
};
const get = id => document.getElementById(id);
const choice = get("choice");
for (const key of Object.keys(tables)) choice.add(new Option(key, key));
let current = "projetos";
const skillsPageSize = 5;
let skillsPage = 0;
const skillsPagination = get("skillsPagination");
const previousSkills = get("previousSkills");
const nextSkills = get("nextSkills");

function preview(row) {
  const source = row.logo ? "images/" + row.logo + ".svg" : media.projects[row.cells[0]];
  if (source) {
    const image = new Image();
    image.src = source;
    image.className = row.logo ? "skill-logo" : "project-image";
    if (row.logo === "php") image.classList.add("skill-logo--php");
    image.alt = row.cells[0];
    return image.outerHTML;
  }
  if (row.cells[0] === "SQL") {
    const icon = phosphor("database");
    icon.classList.add("skill-logo--sql");
    icon.setAttribute("aria-hidden", "true");
    return icon.outerHTML;
  }
  return "";
}
function selectRow(index) {
  const row = tables[current].rows[index];
  document.querySelectorAll("[data-row]").forEach(element=>{
    const selected = Number(element.dataset.row) === index;
    element.classList.toggle("active", selected);
    element.querySelector("button").setAttribute("aria-pressed", String(selected));
  });
  const steps = row.steps ? '<ol class="flow">'+row.steps.map(([label,body])=>'<li><b>'+label+'</b>'+body+'</li>').join("")+'</ol>' : "";
  const paragraphs = row.paragraphs ?? (row.description ? [row.description] : []);
  const copy = paragraphs.map(paragraph => '<p class="detail-copy">' + paragraph + '</p>').join("");
  get("detail").innerHTML='<div class="enter"><h4>'+row.cells[0]+'</h4>'+preview(row)+steps+copy+'</div>';
  if (row.repository || row.contact) {
    const link = document.createElement("a");
    link.href = row.contact?.href ?? row.repository;
    link.textContent = row.contact?.label ?? ("Ver " + row.cells[0] + " no GitHub");
    link.className = "repository-link";
    get("detail").firstElementChild.append(link);
  }
}
function renderResults() {
  const data = tables[current];
  const paginated = current === "habilidades";
  const start = paginated ? skillsPage * skillsPageSize : 0;
  const rows = paginated ? data.rows.slice(start, start + skillsPageSize) : data.rows;
  get("resultTitle").textContent = data.title;
  get("grid").innerHTML = '<thead><tr><th>#</th>' + data.fields.map(field => '<th scope="col">' + field + '</th>').join("") +
    '</tr></thead><tbody>' + rows.map((row, index) => {
      const rowIndex = start + index;
      return '<tr data-row="' + rowIndex + '"><td>' + String(rowIndex + 1).padStart(2, "0") +
        '</td><td><button>' + row.cells[0] + '</button></td>' +
        row.cells.slice(1).map(value => '<td>' + value + '</td>').join("") + '</tr>';
    }).join("") + '</tbody>';
  skillsPagination.hidden = !paginated;
  if (paginated) {
    const totalPages = Math.ceil(data.rows.length / skillsPageSize);
    get("skillsPageLabel").textContent = "Página " + (skillsPage + 1) + " de " + totalPages;
    previousSkills.setAttribute("aria-disabled", String(skillsPage === 0));
    nextSkills.setAttribute("aria-disabled", String(skillsPage === totalPages - 1));
  }
  selectRow(start);
}
function execute() {
  current = choice.value;
  skillsPage = 0;
  renderResults();
  syncSelection();
}
for (const [button, step] of [[previousSkills, -1], [nextSkills, 1]]) {
  button.addEventListener("click", () => {
    if (current !== "habilidades" || button.getAttribute("aria-disabled") === "true") return;
    skillsPage += step;
    renderResults();
  });
}
document.querySelector("form").addEventListener("submit",event=>{event.preventDefault();execute();});
get("grid").addEventListener("click",event=>{
  const row=event.target.closest("[data-row]");
  if(row) selectRow(Number(row.dataset.row));
});
for(const contact of contacts){
  const channel=document.createElement("a");
  channel.href=contact.href;
  const label=document.createElement("b");
  label.textContent=contact.name;
  channel.append(label,contact.label);
  get("channels").append(channel);
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const steamCanvas = get("coffeeSteam");
const steamContext = steamCanvas.getContext("2d");

if (steamContext) {
  let steamFrame = 0;
  let steamVisible = false;
  let lastSteamTime = 0;
  let steamTime = Math.random() * 100;
  steamContext.scale(2, 2);

  // Cada altura recebe o movimento que passou pela borda alguns instantes antes.
  function drawRibbon(origin, phase, height, intensity) {
    const bottom = 156;
    const mist = steamContext.createLinearGradient(0, bottom, 0, bottom - height);
    mist.addColorStop(0, "rgba(255, 253, 247, 0)");
    mist.addColorStop(0.09, "rgba(255, 253, 247, .92)");
    mist.addColorStop(0.36, "rgba(255, 253, 247, .84)");
    mist.addColorStop(0.72, "rgba(244, 239, 233, .45)");
    mist.addColorStop(1, "rgba(244, 239, 233, 0)");
    const edge = [];
    steamContext.beginPath();
    for (let step = 0; step <= 48; step++) {
      const rise = step / 48;
      const flow = steamTime - rise * 3.7;
      const curl = Math.sin(flow * 1.55 + phase) + 0.48 * Math.sin(flow * 2.63 - phase);
      const fold = Math.sin(flow * 2.12 + phase + rise * 3);
      const x = origin + rise * (curl * 19 + 8 * Math.sin(flow * .53));
      const y = bottom - rise * height + rise * 4 * Math.cos(flow * 2);
      const width = 1.3 + rise * (3 + 6 * fold * fold);
      if (step === 0) steamContext.moveTo(x - width, y);
      else steamContext.lineTo(x - width, y);
      edge.push([x + width, y]);
    }
    for (const [x, y] of edge.reverse()) steamContext.lineTo(x, y);
    steamContext.closePath();
    steamContext.fillStyle = mist;
    steamContext.globalAlpha = intensity;
    steamContext.fill();
  }

  function animateSteam(time) {
    if (lastSteamTime) steamTime += Math.min(time - lastSteamTime, 50) / 1000;
    lastSteamTime = time;
    steamContext.clearRect(0, 0, 180, 170);
    drawRibbon(69, 0, 46 + 5 * Math.sin(steamTime * .64), .68);
    drawRibbon(90, 1.8, 54 + 6 * Math.sin(steamTime * .79), .78);
    drawRibbon(112, 3.5, 42 + 5 * Math.sin(steamTime * .57), .6);
    steamFrame = requestAnimationFrame(animateSteam);
  }
  function syncSteam() {
    if (steamVisible && !reducedMotion.matches) {
      if (!steamFrame) steamFrame = requestAnimationFrame(animateSteam);
      return;
    }
    cancelAnimationFrame(steamFrame);
    steamFrame = 0;
    lastSteamTime = 0;
    steamContext.clearRect(0, 0, 180, 170);
  }

  new IntersectionObserver(([entry]) => {
    steamVisible = entry.isIntersecting;
    syncSteam();
  }).observe(steamCanvas);
  reducedMotion.addEventListener("change", syncSteam);
}

const galleryViewport = get("galleryViewport");
const gallerySlides = Array.from(galleryViewport.querySelectorAll("figure"));
let galleryIndex = -1;

function centerOffset(slide) {
  return slide.offsetLeft + (slide.offsetWidth - galleryViewport.clientWidth) / 2;
}

function highlightGallery() {
  const position = galleryViewport.scrollLeft;
  let nearest = 0;
  gallerySlides.forEach((slide, index) => {
    if (Math.abs(centerOffset(slide) - position) < Math.abs(centerOffset(gallerySlides[nearest]) - position)) nearest = index;
  });
  if (galleryIndex === nearest) return;
  gallerySlides[galleryIndex]?.classList.remove("is-current");
  gallerySlides[nearest].classList.add("is-current");
  galleryIndex = nearest;
}

const gallerySection = get("memorias");
const galleryStage = get("galleryStage");
let galleryIntroRange = 0;
let galleryRange = 0;
let galleryInset = 0;
let galleryPadding = 0;
let galleryTravel = 0;

function syncGallery() {
  if (reducedMotion.matches) return;
  const distance = galleryInset - galleryPadding - gallerySection.getBoundingClientRect().top;
  const introProgress = Math.max(0, Math.min(1, distance / Math.max(1, galleryIntroRange)));
  const reveal = Math.max(0, Math.min(1, (introProgress - 0.18) / 0.12));
  const dismiss = Math.max(0, 1 - (1 - introProgress) / 0.24);
  galleryStage.style.setProperty("--intro-reveal", reveal);
  galleryStage.style.setProperty("--intro-dismiss", dismiss);
  const progress = Math.max(0, Math.min(1, (distance - galleryIntroRange) / Math.max(1, galleryRange)));
  galleryViewport.scrollLeft = progress * galleryTravel;
  highlightGallery();
}

function alignGallery() {
  const last = gallerySlides[gallerySlides.length - 1];
  galleryViewport.style.paddingLeft = (galleryViewport.clientWidth - gallerySlides[0].offsetWidth) / 2 + "px";
  galleryViewport.style.paddingRight = (galleryViewport.clientWidth - last.offsetWidth) / 2 + "px";
  galleryTravel = centerOffset(last);
  galleryRange = Math.ceil(galleryTravel / 1.3);
  galleryPadding = parseFloat(getComputedStyle(gallerySection).paddingTop);
  galleryInset = Math.max(galleryPadding, (window.innerHeight - galleryViewport.offsetHeight) / 2);
  galleryIntroRange = Math.round(Math.min(1760, window.innerHeight * 2));
  gallerySection.style.setProperty("--gallery-range", (galleryRange + galleryIntroRange) + "px");
  galleryStage.style.top = galleryInset + "px";
  syncGallery();
  highlightGallery();
}

window.addEventListener("scroll", syncGallery, { passive: true });
galleryViewport.addEventListener("scroll", highlightGallery, { passive: true });
galleryViewport.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const step = event.key === "ArrowRight" ? 1 : -1;
  const next = Math.max(0, Math.min(gallerySlides.length - 1, galleryIndex + step));
  const offset = centerOffset(gallerySlides[next]);
  if (reducedMotion.matches) {
    galleryViewport.scrollLeft = offset;
    return;
  }
  const start = window.scrollY + gallerySection.getBoundingClientRect().top + galleryPadding - galleryInset;
  window.scrollTo({ top: start + galleryIntroRange + galleryRange * offset / galleryTravel, behavior: "instant" });
});
new ResizeObserver(alignGallery).observe(galleryViewport);
window.addEventListener("resize", alignGallery);
reducedMotion.addEventListener("change", alignGallery);
alignGallery();

const galleryDots = get("galleryDots");
const dotContext = galleryDots.getContext("2d");
if (dotContext) {
  let pointer = null;
  let strength = 0;
  let dotFrame = 0;
  const spacing = 15;
  const radius = 105;
  const dotRadius = 1.55;

  function drawDots() {
    dotFrame = 0;
    const bounds = galleryDots.getBoundingClientRect();
    if (reducedMotion.matches || !bounds.width || !bounds.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(bounds.width * ratio);
    const height = Math.round(bounds.height * ratio);
    if (galleryDots.width !== width) galleryDots.width = width;
    if (galleryDots.height !== height) galleryDots.height = height;

    const x = pointer ? pointer.x - bounds.left : -radius;
    const y = pointer ? pointer.y - bounds.top : -radius;
    const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
    const target = pointer?.active && inside && galleryStage.style.getPropertyValue("--intro-dismiss") !== "1" ? 1 : 0;
    strength += (target - strength) * 0.2;
    if (Math.abs(target - strength) < 0.01) strength = target;

    dotContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    dotContext.clearRect(0, 0, bounds.width, bounds.height);
    dotContext.fillStyle = "#a13e238c";
    dotContext.beginPath();
    for (let row = (bounds.height % spacing) / 2; row < bounds.height; row += spacing) {
      for (let column = (bounds.width % spacing) / 2; column < bounds.width; column += spacing) {
        const dx = column - x;
        const dy = row - y;
        const distance = Math.hypot(dx, dy);
        const push = Math.max(0, 1 - distance / radius) ** 2 * 30 * strength / Math.max(12, distance);
        const dotX = column + dx * push;
        const dotY = row + dy * push;
        dotContext.moveTo(dotX + dotRadius, dotY);
        dotContext.arc(dotX, dotY, dotRadius, 0, Math.PI * 2);
      }
    }
    dotContext.fill();
    if (!target && !strength) pointer = null;
    if (strength !== target) queueDots();
  }

  function queueDots() {
    if (!reducedMotion.matches && !dotFrame) dotFrame = requestAnimationFrame(drawDots);
  }

  galleryStage.classList.add("has-interactive-dots");
  new ResizeObserver(queueDots).observe(galleryDots);
  galleryStage.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    if (galleryStage.style.getPropertyValue("--intro-dismiss") === "1") return;
    pointer = { x: event.clientX, y: event.clientY, active: true };
    queueDots();
  });
  galleryStage.addEventListener("pointerleave", () => {
    if (pointer) pointer.active = false;
    queueDots();
  });
  window.addEventListener("scroll", () => {
    if (pointer) queueDots();
  }, { passive: true });
}

const portfolio = get("portfolio");
let pointerPosition = null;
function updateGlow() {
  if (!pointerPosition || reducedMotion.matches) return;
  const bounds = portfolio.getBoundingClientRect();
  portfolio.style.setProperty("--x", (pointerPosition.x - bounds.left) + "px");
  portfolio.style.setProperty("--y", (pointerPosition.y - bounds.top) + "px");
}
portfolio.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;
  pointerPosition = { x: event.clientX, y: event.clientY };
  updateGlow();
});
window.addEventListener("scroll", updateGlow, { passive: true });
portfolio.addEventListener("pointerleave", () => {
  pointerPosition = null;
  portfolio.style.removeProperty("--x");
  portfolio.style.removeProperty("--y");
});
const tableList = get("tableList");
function phosphor(name) {
  const ns="http://www.w3.org/2000/svg";
  const icon = document.createElementNS(ns,"svg");
  icon.setAttribute("class","icon");
  icon.dataset.icon = name;
  const use=document.createElementNS(ns,"use");
  use.setAttribute("href","#ph-"+name);
  icon.append(use);
  icon.setAttribute("aria-hidden","true");
  return icon;
}
for (const icon of document.querySelectorAll("[data-icon]")) {
  icon.replaceWith(phosphor(icon.dataset.icon));
}
for (const [key, table] of Object.entries(tables)) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.key = key;
  button.append(phosphor("table"),table.title);
  button.addEventListener("click",()=>{
    choice.value = key;
    syncSelection();
  });
  tableList.append(button);
}
function positionSelection() {
  const selected = tableList.querySelector('[aria-pressed="true"]');
  if (!selected || !selected.offsetHeight) return;
  tableList.style.setProperty("--selection-top", selected.offsetTop + "px");
  tableList.style.setProperty("--selection-height", selected.offsetHeight + "px");
}
new ResizeObserver(positionSelection).observe(tableList);
function syncSelection(){
  for(const button of tableList.children){
    button.setAttribute("aria-pressed",String(button.dataset.key===choice.value));
  }
  positionSelection();
  get("hint").textContent = current===choice.value ? "Escolha uma tabela para consultar." : "Execute para consultar " + tables[choice.value].title + ".";
}
choice.addEventListener("change",syncSelection);
const form=document.querySelector("form");
const apple=/Mac|iPhone|iPad/.test(navigator.platform);
get("modifier").textContent=apple?"⌘":"Ctrl";
document.addEventListener("keydown",event=>{
  if ((event.ctrlKey||event.metaKey) && event.key==="Enter" && !event.repeat){
    event.preventDefault();
    form.requestSubmit();
  }
});
let feedbackTimer;
form.addEventListener("submit",()=>{
  clearTimeout(feedbackTimer);
  form.classList.add("executed");
  feedbackTimer=setTimeout(()=>form.classList.remove("executed"),450);
});
const portrait = document.querySelector(".photo-inner");

function displayPortrait(url) {
  const image = new Image();
  image.alt = "Retrato de Caio";
  portrait.setAttribute("aria-busy", "true");

  function finishLoading(event) {
    if (event.type === "load") portrait.replaceChildren(image);
    portrait.removeAttribute("aria-busy");
  }

  image.onload = finishLoading;
  image.onerror = finishLoading;
  image.src = url;
}
if(media.portrait) displayPortrait(media.portrait);
Array.from(get("channels").children).forEach((channel,index)=>{
  channel.prepend(phosphor(["envelope-simple","linkedin-logo","github-logo"][index]));
});
execute();


async function revealPage() {
  const images = Array.from(document.images);
  for (const image of images) image.loading = "eager";
  const sources = new Set([
    media.portrait, ...Object.values(media.projects),
    ...tables.habilidades.rows.filter(row => row.logo).map(row => "images/" + row.logo + ".svg")
  ]);
  for (const source of sources) {
    const image = new Image();
    image.src = source;
    images.push(image);
  }
  const loaded = document.readyState === "complete" ? Promise.resolve() :
    new Promise(resolve => window.addEventListener("load", resolve, { once: true }));
  const barAnimations = document.querySelector(".loader-track").getAnimations({ subtree: true });
  await Promise.allSettled([loaded, document.fonts.ready, ...images.map(image => image.decode()),
    ...barAnimations.map(animation => animation.finished)]);
  await new Promise(resolve => setTimeout(resolve, 220));
  clearTimeout(window.loadingFallback);
  if (document.documentElement.classList.contains("is-loading")) {
    document.documentElement.classList.add("page-ready");
    document.documentElement.classList.remove("is-loading");
  }
}
revealPage();
