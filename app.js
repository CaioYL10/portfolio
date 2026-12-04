// Caminhos relativos à pasta do portfólio. Use, por exemplo, "images/painel.webp".
const media = { portrait: "images/portrait.png", projects: { Calmind: "images/calmind.png", Liveable: "images/liveable.png" }, skills: {} };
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
    title: "Habilidades", fields: ["tecnologia","área"],
    rows: [
      {cells:["Python","Análise de dados"], mark:"Py",steps:[["Aplicação","Validar datas e identificar linhas repetidas antes da carga."]]},
      {cells:["TypeScript","Desenvolvimento"], mark:"TS",steps:[["Aplicação","Relacionar os filtros da interface às colunas disponíveis."]]},
      {cells:["SQL","Banco de dados"], mark:"SQL",steps:[["Aplicação","Agrupar os registros por mês e comparar os períodos."]]}
    ]
  },
  experiencia: {title:"Experiência",fields:["atividade","contexto"],rows:[{cells:["Modelagem de dados","Projeto ilustrativo"],steps:[["Atividade","Organizar dados de origem em tabelas relacionadas."],["Entrega","Modelo consultável em relatórios."]]}]},
  sobre: {title:"Sobre mim",fields:["assunto","descrição"],rows:[{cells:["Caio","Tecnologia e dados"],steps:[["Interesses","Python, TypeScript e design de interfaces."],["Neste portfólio","Explore as tabelas para conhecer projetos e habilidades."]]}]},
  contato: {
    title: "Contato", fields: ["canal", "finalidade"],
    rows: contacts.map(contact => ({ cells: [contact.name, contact.purpose], contact }))
  }
};
const get = id => document.getElementById(id);
const choice = get("choice");
for (const key of Object.keys(tables)) choice.add(new Option(key, key));
let current = "projetos";

function preview(row) {
  const source = (current === "habilidades" ? media.skills : media.projects)[row.cells[0]];
  if (source) {
    const image = new Image();
    image.src = source;
    image.className = "project-image";
    image.alt = row.cells[0];
    return image.outerHTML;
  }
  if (row.mark) return '<div class="badge">'+row.mark+'</div>';
  return "";
}
function selectRow(index) {
  const row = tables[current].rows[index];
  document.querySelectorAll("[data-row]").forEach((element,i)=>{
    element.classList.toggle("active",i===index);
    element.querySelector("button").setAttribute("aria-pressed",String(i===index));
  });
  const steps = row.steps ? '<ol class="flow">'+row.steps.map(([label,body])=>'<li><b>'+label+'</b>'+body+'</li>').join("")+'</ol>' : "";
  get("detail").innerHTML='<div class="enter"><small>REGISTRO '+String(index+1).padStart(2,"0")+'</small><h4>'+row.cells[0]+'</h4>'+preview(row)+steps+'</div>';
  if (row.repository || row.contact) {
    const link = document.createElement("a");
    link.href = row.contact?.href ?? row.repository;
    link.textContent = row.contact?.label ?? ("Ver " + row.cells[0] + " no GitHub");
    link.className = "repository-link";
    get("detail").firstElementChild.append(link);
  }
}
function execute() {
  current=choice.value;
  const data=tables[current];
  get("sampleData").hidden = current === "projetos" || current === "contato";
  get("resultTitle").textContent=data.title;
  get("count").textContent=data.rows.length+(data.rows.length===1?" registro":" registros");
  get("grid").innerHTML='<thead><tr><th>#</th>'+data.fields.map(field=>'<th scope="col">'+field+'</th>').join("")+'</tr></thead><tbody>'+data.rows.map((row,i)=>'<tr data-row="'+i+'"><td>'+String(i+1).padStart(2,"0")+'</td><td><button>'+row.cells[0]+'</button></td>'+row.cells.slice(1).map(value=>'<td>'+value+'</td>').join("")+'</tr>').join("")+'</tbody>';
  selectRow(0);
  syncSelection();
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
const portfolio = get("portfolio");
portfolio.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;
  const bounds = portfolio.getBoundingClientRect();
  portfolio.style.setProperty("--x", (event.clientX - bounds.left) + "px");
  portfolio.style.setProperty("--y", (event.clientY - bounds.top) + "px");
});
portfolio.addEventListener("pointerleave", () => {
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
function syncSelection(){
  for(const button of tableList.children){
    button.setAttribute("aria-pressed",String(button.dataset.key===choice.value));
  }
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
  get("queryStatus").textContent="Consulta concluída · "+tables[current].title;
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

