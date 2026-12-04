// Preencha os endereços quando os canais reais estiverem disponíveis.
// Caminhos relativos à pasta do portfólio. Use, por exemplo, "images/painel.webp".
const media = { portrait: "", projects: {}, skills: {} };
const contacts = { "E-mail": "", LinkedIn: "", GitHub: "" };
const tables = {
  projetos: {
    title: "Projetos", fields: ["nome", "tipo", "ano"],
    rows: [
      { cells: ["Painel de indicadores", "Dashboard", "2026"], view: "chart", steps: [["Problema","Os indicadores estavam distribuídos em planilhas diferentes."],["Solução","Uma consulta SQL reúne os dados por mês. O painel compara os períodos."],["Resultado","A equipe consegue localizar mudanças de volume na mesma tela."]] },
      { cells: ["Explorador de dados", "Aplicação", "2025"], view: "filter", steps: [["Pergunta","Quais registros correspondem aos filtros escolhidos?"],["Interface","Uma lista de campos permite explorar os dados sem escrever SQL."],["Resultado","Cada seleção traz uma amostra dos registros encontrados."]] },
      { cells: ["Pipeline de dados", "Engenharia", "2025"], view: "pipeline", steps: [["Entrada","Arquivos CSV recebidos em lotes."],["Tratamento","Python verifica tipos, remove duplicatas e registra falhas."],["Saída","Uma tabela pronta para alimentar relatórios."]] }
    ]
  },
  habilidades: {
    title: "Habilidades", fields: ["tecnologia","área"],
    rows: [
      {cells:["Python","Análise de dados"], mark:"Py",steps:[["Onde usei","Pipeline de dados"],["Aplicação","Validar datas e identificar linhas repetidas antes da carga."]]},
      {cells:["TypeScript","Desenvolvimento"], mark:"TS",steps:[["Onde usei","Explorador de dados"],["Aplicação","Relacionar os filtros da interface às colunas disponíveis."]]},
      {cells:["SQL","Banco de dados"], mark:"SQL",steps:[["Onde usei","Painel de indicadores"],["Aplicação","Agrupar os registros por mês e comparar os períodos."]]}
    ]
  },
  experiencia: {title:"Experiência",fields:["atividade","contexto"],rows:[{cells:["Modelagem de dados","Projeto ilustrativo"],steps:[["Atividade","Organizar dados de origem em tabelas relacionadas."],["Entrega","Modelo consultável pelo painel de indicadores."]]}]},
  sobre: {title:"Sobre mim",fields:["assunto","descrição"],rows:[{cells:["Caio","Tecnologia e dados"],steps:[["Interesses","Python, TypeScript e design de interfaces."],["Neste portfólio","Explore as tabelas para conhecer projetos e habilidades."]]}]},
  contato: {title:"Contato",fields:["canal","finalidade"],rows:Object.keys(contacts).map((name,index)=>({cells:[name,["Conversa direta","Rede profissional","Código e projetos"][index]],steps:[["Contato",contacts[name] || "Endereço a definir."]]}))}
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
  if (!row.view) return "";
  const views = {
    chart: '<b>Volume por mês</b><div class="bars">'+[36,52,43,62,73,90].map(height=>'<i style="height:'+height+'%"></i>').join("")+'</div><small>JAN — JUN</small>',
    filter: '<b>Explorador de dados</b><p>Filtro · região = Sul</p><table><tr><th>cidade</th><th>registros</th></tr><tr><td>Curitiba</td><td>126</td></tr><tr><td>Florianópolis</td><td>94</td></tr></table>',
    pipeline: '<b>Fluxo de carga</b><p>CSV → Validação → PostgreSQL</p><small>3 etapas concluídas</small>'
  };
  return '<div class="visual"><div class="screen">'+views[row.view]+'</div></div>';
}
function selectRow(index) {
  const row = tables[current].rows[index];
  document.querySelectorAll("[data-row]").forEach((element,i)=>{
    element.classList.toggle("active",i===index);
    element.querySelector("button").setAttribute("aria-pressed",String(i===index));
  });
  get("detail").innerHTML='<div class="enter"><small>REGISTRO '+String(index+1).padStart(2,"0")+'</small><h4>'+row.cells[0]+'</h4>'+preview(row)+'<ol class="flow">'+row.steps.map(([label,body])=>'<li><b>'+label+'</b>'+body+'</li>').join("")+'</ol></div>';
}
function execute() {
  current=choice.value;
  const data=tables[current];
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
for(const [name,url] of Object.entries(contacts)){
  const channel=document.createElement(url?"a":"div");
  if(url) channel.href=url;
  const label=document.createElement("b");
  label.textContent=name;
  channel.append(label,url?"Abrir ↗":"A definir");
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
  image.alt="Retrato de Caio";
  image.onload=()=>portrait.replaceChildren(image);
  image.src=url;
}
if(media.portrait) displayPortrait(media.portrait);
let portraitUrl;
get("portraitFile").addEventListener("change", event=>{
  const file=event.target.files[0];
  if(!file || !file.type.startsWith("image/")) return;
  if(portraitUrl) URL.revokeObjectURL(portraitUrl);
  portraitUrl=URL.createObjectURL(file);
  displayPortrait(portraitUrl);
});
Array.from(get("channels").children).forEach((channel,index)=>{
  channel.prepend(phosphor(["envelope-simple","linkedin-logo","github-logo"][index]));
});
execute();

