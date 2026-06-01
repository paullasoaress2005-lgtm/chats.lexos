const cases = [
  {
    id: "LEX-2026-041",
    name: "Rescisão contratual Oliveira",
    client: "Oliveira & Ramos Ltda.",
    area: "Contratual",
    owner: "Mariana Castro",
    status: "Em andamento",
    statusClass: "is-progress",
    priority: "Alta",
    priorityClass: "is-high",
    deadline: "03 jun",
    summary: "Análise de descumprimento contratual e organização da documentação para reunião estratégica com a diretoria.",
  },
  {
    id: "LEX-2026-040",
    name: "Reclamação trabalhista Santos",
    client: "Grupo Santos",
    area: "Trabalhista",
    owner: "Lucas Almeida",
    status: "Prazo crítico",
    statusClass: "is-critical",
    priority: "Crítica",
    priorityClass: "is-critical",
    deadline: "02 jun",
    summary: "Elaboração de defesa e validação final dos documentos recebidos pelo cliente.",
  },
  {
    id: "LEX-2026-039",
    name: "Revisão societária Vega",
    client: "Vega Participações",
    area: "Empresarial",
    owner: "Carolina Reis",
    status: "Revisão humana",
    statusClass: "is-warning",
    priority: "Normal",
    priorityClass: "",
    deadline: "07 jun",
    summary: "Revisão do acordo de quotistas e consolidação dos pontos levantados durante a triagem.",
  },
  {
    id: "LEX-2026-038",
    name: "Ação indenizatória Martins",
    client: "Helena Martins",
    area: "Cível",
    owner: "Mariana Castro",
    status: "Aguardando cliente",
    statusClass: "is-warning",
    priority: "Normal",
    priorityClass: "",
    deadline: "10 jun",
    summary: "Aguardando documentos complementares para finalizar a análise inicial do caso.",
  },
  {
    id: "LEX-2026-037",
    name: "Regularização tributária Atlas",
    client: "Atlas Serviços",
    area: "Tributário",
    owner: "Paulo Soares",
    status: "Em andamento",
    statusClass: "is-progress",
    priority: "Alta",
    priorityClass: "is-high",
    deadline: "11 jun",
    summary: "Mapeamento de pendências e preparação da estratégia de regularização.",
  },
];

const tasks = [
  { id: 1, title: "Revisar defesa trabalhista", meta: "LEX-2026-040 · vence hoje às 17h", priority: "Crítica", done: false },
  { id: 2, title: "Validar documentos societários", meta: "LEX-2026-039 · vence amanhã", priority: "Alta", done: false },
  { id: 3, title: "Confirmar reunião com cliente", meta: "LEX-2026-041 · hoje às 15h", priority: "Normal", done: false },
  { id: 4, title: "Solicitar comprovantes pendentes", meta: "LEX-2026-038 · vence em 2 dias", priority: "Normal", done: false },
  { id: 5, title: "Registrar análise tributária inicial", meta: "LEX-2026-037 · vence em 4 dias", priority: "Alta", done: true },
];

const contacts = [
  ["Oliveira & Ramos Ltda.", "Pessoa jurídica", "Fernanda Oliveira", "(85) 98888-1201", "Cliente ativo", "is-ok"],
  ["Grupo Santos", "Pessoa jurídica", "Ricardo Santos", "(85) 98777-4510", "Cliente ativo", "is-ok"],
  ["Helena Martins", "Pessoa física", "Helena Martins", "(85) 99128-9044", "Triagem", "is-progress"],
  ["Vega Participações", "Pessoa jurídica", "Clara Vega", "(85) 98665-1142", "Cliente ativo", "is-ok"],
  ["Atlas Serviços", "Pessoa jurídica", "Gustavo Nunes", "(85) 99932-2285", "Cliente ativo", "is-ok"],
  ["Renato Paiva", "Pessoa física", "Renato Paiva", "(85) 98743-3311", "Novo contato", "is-warning"],
];

const messages = [
  ["FO", "Fernanda Oliveira", "Enviamos a última versão do contrato para análise.", "10:42", "2 novas"],
  ["HS", "Helena Martins", "Consegui separar os comprovantes que vocês pediram.", "09:18", "1 nova"],
  ["RS", "Ricardo Santos", "Podemos confirmar a reunião de amanhã pela manhã?", "Ontem", ""],
  ["GN", "Gustavo Nunes", "Agradeço o retorno. Aguardo os próximos passos.", "Ontem", ""],
  ["RP", "Renato Paiva", "Gostaria de entender como funciona a primeira conversa.", "31 mai", ""],
];

const documents = [
  ["Contrato social consolidado.pdf", "LEX-2026-039 · Vega Participações", "PDF · 2,4 MB", "Sigiloso"],
  ["Notificação extrajudicial.docx", "LEX-2026-041 · Oliveira & Ramos", "DOCX · 184 KB", "Equipe do caso"],
  ["Comprovantes recebidos.zip", "LEX-2026-038 · Helena Martins", "ZIP · 8,7 MB", "Equipe do caso"],
  ["Defesa preliminar v3.docx", "LEX-2026-040 · Grupo Santos", "DOCX · 362 KB", "Restrito"],
  ["Memória de cálculo.xlsx", "LEX-2026-037 · Atlas Serviços", "XLSX · 96 KB", "Sigiloso"],
];

const auditEntries = [
  ["Paulo Soares", "consultou o histórico do caso", "LEX-2026-037 · Regularização tributária Atlas", "Hoje, 11:07"],
  ["Mariana Castro", "incluiu documento", "Notificação extrajudicial.docx · LEX-2026-041", "Hoje, 10:31"],
  ["Lucas Almeida", "alterou responsável pela tarefa", "Revisar defesa trabalhista · LEX-2026-040", "Hoje, 09:54"],
  ["Carolina Reis", "aprovou ação assistida por IA", "Resumo documental · LEX-2026-039", "Ontem, 17:46"],
  ["Mariana Castro", "consultou nota interna sigilosa", "LEX-2026-038 · Ação indenizatória Martins", "Ontem, 15:22"],
];

const viewMeta = {
  dashboard: ["CENTRAL OPERACIONAL", "Visão geral"],
  casos: ["GESTÃO JURÍDICA", "Casos"],
  contatos: ["RELACIONAMENTO", "Contatos"],
  agenda: ["ORGANIZAÇÃO", "Agenda jurídica"],
  tarefas: ["EXECUÇÃO", "Tarefas"],
  atendimento: ["ATENDIMENTO ASSISTIDO", "Conversas"],
  documentos: ["ARQUIVOS SIGILOSOS", "Documentos"],
  auditoria: ["SEGURANÇA E GOVERNANÇA", "Auditoria"],
};

let activeView = "dashboard";

function icon(name, className = "") {
  return `<i data-lucide="${name}"${className ? ` class="${className}"` : ""}></i>`;
}

function refreshIcons() {
  window.lucide?.createIcons();
}

function metricCard(label, value, detail, iconName) {
  return `
    <article class="metric-card">
      <span class="metric-label">${icon(iconName)} ${label}</span>
      <strong class="metric-value">${value}</strong>
      <span class="metric-detail">${detail}</span>
    </article>
  `;
}

function taskItem(task) {
  const state = task.done ? " is-done" : "";
  const priorityClass = task.priority === "Crítica" ? "is-critical" : task.priority === "Alta" ? "is-high" : "";
  return `
    <li class="task-item${state}">
      <button class="check-button${state}" type="button" data-task-id="${task.id}" aria-label="${task.done ? "Reabrir" : "Concluir"} tarefa">
        ${icon("check")}
      </button>
      <span class="task-copy">
        <strong>${task.title}</strong>
        <small>${task.meta}</small>
      </span>
      <span class="priority ${priorityClass}">${task.priority}</span>
    </li>
  `;
}

function dashboardView() {
  return `
    <section class="welcome-row">
      <h2>Bom dia, Paulo. A operação jurídica está <em>sob controle.</em></h2>
      <span class="today-tag">SEG · 01 JUN 2026</span>
    </section>
    <section class="metric-grid" aria-label="Indicadores principais">
      ${metricCard("CASOS ATIVOS", "42", "<strong>+6%</strong> nos últimos 30 dias", "briefcase-business")}
      ${metricCard("PRAZOS DA SEMANA", "18", "<strong>14</strong> com responsável definido", "timer")}
      ${metricCard("REVISÃO HUMANA", "07", "Ações assistidas aguardando validação", "user-check")}
      ${metricCard("NOVOS CONTATOS", "12", "<strong>+4</strong> desde a última semana", "contact-round")}
    </section>
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-heading">
          <div>
            <h3>Próximos compromissos</h3>
            <small>Agenda jurídica consolidada</small>
          </div>
          <button class="quiet-button" type="button" data-view="agenda">Abrir agenda</button>
        </div>
        <ul class="timeline">
          <li class="timeline-item">
            <span class="date-tile"><strong>01</strong> JUN</span>
            <span class="timeline-copy"><strong>Reunião estratégica · Oliveira & Ramos</strong><small>15:00 · Videoconferência · Mariana Castro</small></span>
            <span class="tag">Reunião</span>
          </li>
          <li class="timeline-item">
            <span class="date-tile"><strong>02</strong> JUN</span>
            <span class="timeline-copy"><strong>Prazo para defesa · Grupo Santos</strong><small>17:00 · LEX-2026-040 · Lucas Almeida</small></span>
            <span class="status is-critical">Crítico</span>
          </li>
          <li class="timeline-item">
            <span class="date-tile"><strong>03</strong> JUN</span>
            <span class="timeline-copy"><strong>Audiência inicial · Helena Martins</strong><small>09:30 · Fórum Central · Mariana Castro</small></span>
            <span class="tag">Audiência</span>
          </li>
          <li class="timeline-item">
            <span class="date-tile"><strong>05</strong> JUN</span>
            <span class="timeline-copy"><strong>Revisão societária · Vega Participações</strong><small>11:00 · Escritório · Carolina Reis</small></span>
            <span class="tag">Revisão</span>
          </li>
        </ul>
      </article>
      <aside class="panel">
        <div class="panel-heading">
          <div>
            <h3>Pontos de atenção</h3>
            <small>Priorização automática e humana</small>
          </div>
        </div>
        <div class="priority-stack">
          <article class="priority-card is-critical"><span>Prazo vence amanhã</span><small>Defesa trabalhista · Grupo Santos</small></article>
          <article class="priority-card"><span>Revisão humana pendente</span><small>Acordo de quotistas · Vega Participações</small></article>
          <article class="priority-card"><span>Documentos incompletos</span><small>Ação indenizatória · Helena Martins</small></article>
        </div>
      </aside>
    </section>
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-heading">
          <div>
            <h3>Tarefas prioritárias</h3>
            <small>Execução organizada por vencimento</small>
          </div>
          <button class="quiet-button" type="button" data-view="tarefas">Ver tarefas</button>
        </div>
        <ul class="task-list">${tasks.slice(0, 4).map(taskItem).join("")}</ul>
      </article>
      <aside class="panel">
        <div class="panel-heading">
          <div>
            <h3>Atendimento vivo</h3>
            <small>Conversas que merecem atenção</small>
          </div>
        </div>
        <ul class="message-list">
          ${messages.slice(0, 3).map(([initials, name, text, time, unread]) => `
            <li class="message-item">
              <span class="message-avatar">${initials}</span>
              <span class="message-copy"><strong>${name}</strong><small>${text}</small></span>
              <span class="message-meta"><span>${time}</span><small>${unread}</small></span>
            </li>`).join("")}
        </ul>
      </aside>
    </section>
  `;
}

function casesView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">CARTEIRA JURÍDICA</p>
        <h2>Casos e processos</h2>
        <p>Organize demandas judiciais e extrajudiciais com responsáveis, prioridade, prazos e histórico auditável.</p>
      </div>
      <button class="primary-button" type="button" data-open-modal="case">${icon("plus")}<span>Novo caso</span></button>
    </section>
    <div class="toolbar">
      <input id="case-search" type="search" placeholder="Buscar por caso, cliente ou responsável" aria-label="Buscar casos" />
      <select id="case-area" aria-label="Filtrar por área">
        <option value="">Todas as áreas</option><option>Cível</option><option>Contratual</option><option>Trabalhista</option><option>Empresarial</option><option>Tributário</option>
      </select>
      <select id="case-priority" aria-label="Filtrar por prioridade">
        <option value="">Todas as prioridades</option><option>Normal</option><option>Alta</option><option>Crítica</option>
      </select>
    </div>
    <div class="table-shell">
      <table class="data-table">
        <thead><tr><th>CASO</th><th>ÁREA</th><th>RESPONSÁVEL</th><th>STATUS</th><th>PRIORIDADE</th><th>PRÓXIMO PRAZO</th><th></th></tr></thead>
        <tbody id="cases-table-body">${renderCaseRows(cases)}</tbody>
      </table>
    </div>
  `;
}

function renderCaseRows(entries) {
  return entries.map((caseItem) => `
    <tr>
      <td><span class="row-title">${caseItem.name}</span><span class="row-subtitle">${caseItem.id} · ${caseItem.client}</span></td>
      <td><span class="tag">${caseItem.area}</span></td>
      <td>${caseItem.owner}</td>
      <td><span class="status ${caseItem.statusClass}">${caseItem.status}</span></td>
      <td><span class="priority ${caseItem.priorityClass}">${caseItem.priority}</span></td>
      <td>${caseItem.deadline}</td>
      <td><button class="table-button" type="button" data-case-id="${caseItem.id}" aria-label="Ver detalhes de ${caseItem.name}">${icon("arrow-up-right")}</button></td>
    </tr>
  `).join("");
}

function contactsView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">BASE DE RELACIONAMENTO</p>
        <h2>Contatos</h2>
        <p>Clientes, empresas, partes e contatos de triagem em uma base organizada para o atendimento jurídico.</p>
      </div>
      <button class="primary-button" type="button">${icon("user-plus")}<span>Novo contato</span></button>
    </section>
    <div class="toolbar">
      <input type="search" placeholder="Buscar nome, telefone ou empresa" aria-label="Buscar contatos" />
      <select aria-label="Filtrar por tipo"><option>Todos os tipos</option><option>Pessoa física</option><option>Pessoa jurídica</option></select>
    </div>
    <div class="table-shell">
      <table class="data-table">
        <thead><tr><th>NOME</th><th>TIPO</th><th>CONTATO PRINCIPAL</th><th>TELEFONE</th><th>SITUAÇÃO</th><th></th></tr></thead>
        <tbody>
          ${contacts.map(([name, type, owner, phone, status, statusClass]) => `
            <tr><td><span class="row-title">${name}</span></td><td>${type}</td><td>${owner}</td><td>${phone}</td><td><span class="status ${statusClass}">${status}</span></td><td><button class="table-button" type="button" aria-label="Ver contato ${name}">${icon("arrow-up-right")}</button></td></tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function agendaView() {
  const calendarDays = Array.from({ length: 35 }, (_, index) => index < 1 ? "" : index);
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">AGENDA JURÍDICA</p>
        <h2>Junho de 2026</h2>
        <p>Compromissos, audiências, diligências e prazos reunidos em um calendário operacional.</p>
      </div>
      <button class="primary-button" type="button">${icon("calendar-plus")}<span>Novo compromisso</span></button>
    </section>
    <section class="agenda-layout">
      <div>
        <div class="calendar">
          ${["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"].map((day) => `<div class="calendar-head">${day}</div>`).join("")}
          ${calendarDays.map((day) => {
            const event = day === 1 ? '<span class="calendar-event">Reunião · 15h</span>' :
              day === 2 ? '<span class="calendar-event is-gold">Prazo crítico · 17h</span>' :
              day === 3 ? '<span class="calendar-event">Audiência · 09h30</span>' :
              day === 5 ? '<span class="calendar-event">Revisão · 11h</span>' :
              day === 11 ? '<span class="calendar-event is-gold">Prazo · Atlas</span>' : "";
            return `<div class="calendar-day${day === 1 ? " is-today" : ""}">${day || ""}${event}</div>`;
          }).join("")}
        </div>
      </div>
      <aside class="panel list-panel">
        <div class="panel-heading"><div><h3>Próximos eventos</h3><small>Ordenados por vencimento</small></div></div>
        <ul class="event-list">
          <li class="event-item"><span class="date-tile"><strong>01</strong> JUN</span><span class="event-copy"><strong>Reunião estratégica</strong><small>Oliveira & Ramos · 15h</small></span></li>
          <li class="event-item"><span class="date-tile"><strong>02</strong> JUN</span><span class="event-copy"><strong>Prazo para defesa</strong><small>Grupo Santos · 17h</small></span></li>
          <li class="event-item"><span class="date-tile"><strong>03</strong> JUN</span><span class="event-copy"><strong>Audiência inicial</strong><small>Helena Martins · 09h30</small></span></li>
        </ul>
      </aside>
    </section>
  `;
}

function tasksView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">CENTRAL DE EXECUÇÃO</p>
        <h2>Tarefas</h2>
        <p>Providências internas organizadas por prioridade, vencimento e responsável.</p>
      </div>
      <button class="primary-button" type="button">${icon("list-plus")}<span>Nova tarefa</span></button>
    </section>
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-heading"><div><h3>Suas tarefas</h3><small>Conclua uma tarefa para atualizar a operação</small></div></div>
        <ul class="task-list">${tasks.map(taskItem).join("")}</ul>
      </article>
      <aside class="panel">
        <div class="panel-heading"><div><h3>Resumo</h3><small>Distribuição da execução</small></div></div>
        <div class="priority-stack">
          <article class="priority-card is-critical"><span>1 crítica</span><small>Exige atenção ainda hoje.</small></article>
          <article class="priority-card"><span>2 de prioridade alta</span><small>Acompanhe antes dos próximos vencimentos.</small></article>
          <article class="priority-card"><span>1 concluída</span><small>Registrada no histórico de auditoria.</small></article>
        </div>
      </aside>
    </section>
  `;
}

function serviceView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">WHATSAPP E TRIAGEM</p>
        <h2>Atendimento vivo</h2>
        <p>Acompanhe as conversas em andamento e encaminhe qualquer orientação jurídica para revisão humana.</p>
      </div>
      <button class="secondary-button" type="button">${icon("sliders-horizontal")}<span>Regras de atendimento</span></button>
    </section>
    <div class="security-banner">${icon("shield-check")}<span>A IA pode classificar e resumir conversas. Respostas com orientação jurídica permanecem bloqueadas até aprovação humana.</span></div>
    <section class="inbox-layout">
      <article class="panel">
        <div class="panel-heading"><div><h3>Conversas recentes</h3><small>Caixa de entrada consolidada</small></div></div>
        <ul class="message-list">
          ${messages.map(([initials, name, text, time, unread]) => `
            <li class="message-item">
              <span class="message-avatar">${initials}</span>
              <span class="message-copy"><strong>${name}</strong><small>${text}</small></span>
              <span class="message-meta"><span>${time}</span><small>${unread}</small></span>
            </li>`).join("")}
        </ul>
      </article>
      <aside class="panel">
        <div class="panel-heading"><div><h3>Estados vivos</h3><small>Triagem jurídica automatizada</small></div></div>
        <div class="priority-stack">
          <article class="priority-card"><span>4 aguardando documentos</span><small>Contatos que precisam complementar a triagem.</small></article>
          <article class="priority-card is-critical"><span>2 exigem revisão humana</span><small>Orientações jurídicas bloqueadas para validação.</small></article>
          <article class="priority-card"><span>3 retornos pendentes</span><small>Atendimentos sem resposta nas últimas horas.</small></article>
        </div>
      </aside>
    </section>
  `;
}

function documentsView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">REPOSITÓRIO CONTROLADO</p>
        <h2>Documentos</h2>
        <p>Arquivos vinculados aos casos com acesso restrito, níveis de confidencialidade e versões auditáveis.</p>
      </div>
      <button class="primary-button" type="button">${icon("upload")}<span>Enviar arquivo</span></button>
    </section>
    <div class="security-banner">${icon("folder-lock")}<span>O CRM registra consultas, alterações e novos envios. Documentos sigilosos não são encaminhados automaticamente para canais externos.</span></div>
    <article class="panel">
      <ul class="document-list">
        ${documents.map(([name, parent, size, access]) => `
          <li class="document-item">
            <span class="document-icon">${icon("file-text")}</span>
            <span class="document-copy"><strong>${name}</strong><small>${parent} · ${size}</small></span>
            <span class="tag">${access}</span>
            <button class="table-button" type="button" aria-label="Abrir ${name}">${icon("arrow-up-right")}</button>
          </li>
        `).join("")}
      </ul>
    </article>
  `;
}

function auditView() {
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">TRILHA DE CONTROLE</p>
        <h2>Auditoria</h2>
        <p>Acompanhe alterações, consultas e ações sensíveis para manter a governança da operação jurídica.</p>
      </div>
      <button class="secondary-button" type="button">${icon("download")}<span>Exportar relatório</span></button>
    </section>
    <div class="security-banner">${icon("shield-check")}<span>Leituras e alterações sensíveis são registradas por usuário, entidade e horário. A política definitiva será conectada ao banco jurídico.</span></div>
    <article class="panel">
      <ul class="audit-list">
        ${auditEntries.map(([name, action, target, time]) => `
          <li class="audit-item">
            <span class="audit-icon">${icon("fingerprint")}</span>
            <span class="document-copy"><strong>${name}</strong><p>${action}: <b>${target}</b></p></span>
            <time>${time}</time>
          </li>
        `).join("")}
      </ul>
    </article>
  `;
}

function kanbanView() {
  const columns = [
    ["TRIAGEM", [cases[3], cases[4]]],
    ["EM ANDAMENTO", [cases[0], cases[1]]],
    ["REVISÃO HUMANA", [cases[2]]],
    ["AGUARDANDO CLIENTE", [cases[3]]],
  ];
  return `
    <section class="section-heading">
      <div>
        <p class="eyebrow">PIPELINE OPERACIONAL</p>
        <h2>Casos em movimento</h2>
        <p>Uma leitura rápida dos estágios de trabalho da carteira jurídica.</p>
      </div>
    </section>
    <div class="kanban">
      ${columns.map(([title, items]) => `
        <section class="kanban-column">
          <div class="kanban-title"><span>${title}</span><span>${items.length}</span></div>
          ${items.map((item) => `
            <article class="kanban-card">
              <strong>${item.name}</strong>
              <small>${item.id} · ${item.owner}</small>
            </article>
          `).join("")}
        </section>
      `).join("")}
    </div>
  `;
}

function renderView(view) {
  activeView = view;
  const root = document.querySelector("#view-root");
  const [eyebrow, title] = viewMeta[view] || viewMeta.dashboard;
  document.querySelector("#view-eyebrow").textContent = eyebrow;
  document.querySelector("#view-title").textContent = title;
  const renderers = {
    dashboard: dashboardView,
    casos: casesView,
    contatos: contactsView,
    agenda: agendaView,
    tarefas: tasksView,
    atendimento: serviceView,
    documentos: documentsView,
    auditoria: auditView,
    kanban: kanbanView,
  };
  root.innerHTML = (renderers[view] || dashboardView)();
  root.classList.remove("view-root");
  requestAnimationFrame(() => root.classList.add("view-root"));
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
  refreshIcons();
  bindViewActions();
}

function bindViewActions() {
  document.querySelectorAll("[data-task-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const task = tasks.find((entry) => entry.id === Number(button.dataset.taskId));
      task.done = !task.done;
      showToast(task.done ? "Tarefa concluída e registrada na auditoria." : "Tarefa reaberta.");
      renderView(activeView);
    });
  });

  document.querySelectorAll("[data-case-id]").forEach((button) => {
    button.addEventListener("click", () => openDrawer(button.dataset.caseId));
  });

  const search = document.querySelector("#case-search");
  if (search) {
    const area = document.querySelector("#case-area");
    const priority = document.querySelector("#case-priority");
    const filterCases = () => {
      const term = search.value.toLowerCase();
      const filtered = cases.filter((entry) =>
        [entry.name, entry.client, entry.owner, entry.id].join(" ").toLowerCase().includes(term)
        && (!area.value || entry.area === area.value)
        && (!priority.value || entry.priority === priority.value)
      );
      document.querySelector("#cases-table-body").innerHTML = renderCaseRows(filtered);
      refreshIcons();
      bindViewActions();
    };
    search.addEventListener("input", filterCases);
    area.addEventListener("change", filterCases);
    priority.addEventListener("change", filterCases);
  }
}

function openDrawer(caseId) {
  const caseItem = cases.find((entry) => entry.id === caseId);
  if (!caseItem) return;
  document.querySelector("#drawer-content").innerHTML = `
    <p class="eyebrow">${caseItem.id}</p>
    <h2 class="drawer-title">${caseItem.name}</h2>
    <p class="drawer-summary">${caseItem.summary}</p>
    <div class="drawer-grid">
      <article class="mini-card"><span>CLIENTE</span><strong>${caseItem.client}</strong></article>
      <article class="mini-card"><span>ÁREA</span><strong>${caseItem.area}</strong></article>
      <article class="mini-card"><span>RESPONSÁVEL</span><strong>${caseItem.owner}</strong></article>
      <article class="mini-card"><span>PRÓXIMO PRAZO</span><strong>${caseItem.deadline}</strong></article>
    </div>
    <div class="drawer-section">
      <h3>SITUAÇÃO ATUAL</h3>
      <span class="status ${caseItem.statusClass}">${caseItem.status}</span>
      <span class="priority ${caseItem.priorityClass}">${caseItem.priority}</span>
    </div>
    <div class="drawer-section">
      <h3>ACESSOS RÁPIDOS</h3>
      <button class="quiet-button" type="button">${icon("list-checks")} Tarefas</button>
      <button class="quiet-button" type="button">${icon("folder-lock")} Documentos</button>
      <button class="quiet-button" type="button">${icon("messages-square")} Conversas</button>
    </div>
    <div class="drawer-section">
      <h3>GOVERNANÇA</h3>
      <p>Última consulta registrada hoje. O acesso está limitado à equipe responsável por este caso.</p>
    </div>
  `;
  const drawer = document.querySelector("#detail-drawer");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  refreshIcons();
}

function closeDrawer() {
  const drawer = document.querySelector("#detail-drawer");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}

function openModal() {
  document.querySelector("#case-modal").hidden = false;
  requestAnimationFrame(() => document.querySelector("#case-form input").focus());
}

function closeModal() {
  document.querySelector("#case-modal").hidden = true;
}

function getCommandItems() {
  return [
    ...cases.map((entry) => ({ icon: "briefcase-business", title: entry.name, subtitle: `${entry.id} · ${entry.client}`, caseId: entry.id })),
    { icon: "calendar-days", title: "Abrir agenda jurídica", subtitle: "Compromissos, audiências e prazos", view: "agenda" },
    { icon: "list-checks", title: "Abrir tarefas", subtitle: "Providências por vencimento", view: "tarefas" },
    { icon: "messages-square", title: "Abrir atendimento vivo", subtitle: "Conversas de WhatsApp e triagem", view: "atendimento" },
  ];
}

function openCommands() {
  document.querySelector("#command-palette").hidden = false;
  const input = document.querySelector("#command-input");
  input.value = "";
  renderCommandResults("");
  requestAnimationFrame(() => input.focus());
}

function closeCommands() {
  document.querySelector("#command-palette").hidden = true;
}

function renderCommandResults(term) {
  const entries = getCommandItems().filter((entry) => `${entry.title} ${entry.subtitle}`.toLowerCase().includes(term.toLowerCase()));
  document.querySelector("#command-results").innerHTML = entries.map((entry, index) => `
    <button class="command-result" type="button" data-command-index="${index}">
      ${icon(entry.icon)}
      <span><span>${entry.title}</span><small>${entry.subtitle}</small></span>
    </button>
  `).join("") || `<p class="muted">Nenhum resultado encontrado.</p>`;
  refreshIcons();
  document.querySelectorAll("[data-command-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const entry = entries[Number(button.dataset.commandIndex)];
      closeCommands();
      if (entry.view) renderView(entry.view);
      if (entry.caseId) openDrawer(entry.caseId);
    });
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  const modalButton = event.target.closest("[data-open-modal]");
  const closeModalButton = event.target.closest("[data-close-modal]");
  if (viewButton) renderView(viewButton.dataset.view);
  if (modalButton) openModal();
  if (closeModalButton) closeModal();
});

document.querySelector("#case-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  cases.unshift({
    id: `LEX-2026-${String(42 + cases.length).padStart(3, "0")}`,
    name: data.get("name"),
    client: data.get("client"),
    area: data.get("area"),
    owner: "Paulo Soares",
    status: "Triagem",
    statusClass: "is-progress",
    priority: data.get("priority"),
    priorityClass: data.get("priority") === "Crítica" ? "is-critical" : data.get("priority") === "Alta" ? "is-high" : "",
    deadline: "A definir",
    summary: data.get("summary") || "Caso criado a partir de triagem inicial.",
  });
  event.currentTarget.reset();
  closeModal();
  showToast("Novo caso criado com auditoria ativa.");
  renderView("casos");
});

document.querySelector("#close-drawer").addEventListener("click", closeDrawer);
document.querySelector("#search-trigger").addEventListener("click", openCommands);
document.querySelector("#mobile-search").addEventListener("click", openCommands);
document.querySelector("#command-input").addEventListener("input", (event) => renderCommandResults(event.target.value));
document.querySelector("#case-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeModal();
});
document.querySelector("#command-palette").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeCommands();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openCommands();
  }
  if (event.key === "Escape") {
    closeModal();
    closeDrawer();
    closeCommands();
  }
});

document.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
}, { passive: true });

renderView("dashboard");
refreshIcons();
