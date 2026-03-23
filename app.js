// ===== THEME TOGGLE =====
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next === 'dark' ? '' : 'light');
  document.getElementById('theme-btn').textContent = next === 'light' ? '☀️' : '🌙';
  localStorage.setItem('pr-hub-theme', next);
}

// Restore saved theme
(function() {
  const saved = localStorage.getItem('pr-hub-theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    const btn = document.getElementById('theme-btn');
    if (btn) btn.textContent = '☀️';
  }
})();

// ===== NAVIGATION =====
function navClickHandler(e) {
  e.preventDefault();
  const link = e.currentTarget;
  const page = link.dataset.page;
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  link.classList.add('active');
  renderPage(page);
}

document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
  link.addEventListener('click', navClickHandler);
});

// Lang toggle buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setLang(btn.textContent.toLowerCase().trim());
  });
});

function renderPage(page) {
  const content = document.getElementById('content');
  const renderers = {
    home: renderHome,
    'mi-progreso': renderMiProgreso,
    casas: renderCasas,
    clientes: renderClientes,
    kpis: renderKPIs,
    reuniones: renderReuniones,
    mandamientos: renderMandamientos,
    prompts: renderPrompts,
    limites: renderLimites,
    faq: renderFAQ,
    lms: renderLMS,
    hackathons: renderHackathons,
    recursos: renderRecursos,
    roles: renderRoles,
    equipo: renderEquipo,
    admin: renderAdmin
  };
  const renderer = renderers[page] || renderHome;
  const result = renderer();
  if (result instanceof Promise) {
    result.then(html => {
      content.innerHTML = html;
      content.scrollTop = 0;
      window.scrollTo(0, 0);
      attachCopyListeners();
      attachFilterListeners();
      attachProgressListeners();
      attachChartListeners();
    });
  } else {
    content.innerHTML = result;
    content.scrollTop = 0;
    window.scrollTo(0, 0);
    attachCopyListeners();
    attachFilterListeners();
    attachChartListeners();
  }
}

// ===== COPY FUNCTIONALITY =====
function attachCopyListeners() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pre = btn.closest('.copy-block').querySelector('pre');
      navigator.clipboard.writeText(pre.textContent).then(() => {
        btn.textContent = t('prompts.copied');
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = t('prompts.copy'); btn.classList.remove('copied'); }, 2000);
      });
    });
  });
}

// ===== FILTER FUNCTIONALITY =====
function attachFilterListeners() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const area = btn.dataset.area;
      document.querySelectorAll('.prompt-item').forEach(item => {
        item.style.display = (area === 'all' || item.dataset.area === area) ? 'block' : 'none';
      });
    });
  });
}

// ===== HELPER =====
function esc(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function areaLabel(area) {
  return t('area.' + area) || area;
}

// ===== PAGE RENDERERS =====

function renderHome() {
  return `
    <h1 class="page-title">${t('home.title')}</h1>
    <p class="page-subtitle">${t('home.subtitle')}</p>

    <div class="card">
      <p>${t('home.intro1')}</p>
      <p>${t('home.intro2')}</p>
    </div>

    <h2>${t('home.whatYouFind')}</h2>

    <div class="house-grid">
      <div class="card">
        <div class="card-header">
          <span class="icon">🏰</span>
          <div>
            <h3>${t('home.ops')}</h3>
            <p class="text-sm text-muted">${t('home.opsDesc')}</p>
          </div>
        </div>
        <p class="text-sm">${t('home.opsDetail')}</p>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="icon">🤖</span>
          <div>
            <h3>${t('home.ai')}</h3>
            <p class="text-sm text-muted">${t('home.aiDesc')}</p>
          </div>
        </div>
        <p class="text-sm">${t('home.aiDetail')}</p>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="icon">📚</span>
          <div>
            <h3>${t('home.learning')}</h3>
            <p class="text-sm text-muted">${t('home.learningDesc')}</p>
          </div>
        </div>
        <p class="text-sm">${t('home.learningDetail')}</p>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="icon">⚡</span>
          <div>
            <h3>${t('home.hackathons')}</h3>
            <p class="text-sm text-muted">${t('home.hackathonsDesc')}</p>
          </div>
        </div>
        <p class="text-sm">${t('home.hackathonsDetail')}</p>
      </div>
    </div>

    <div class="callout info">
      <strong>${t('home.livingDoc')}</strong>
      ${t('home.livingDocText')}
    </div>

    <h2>${t('home.numbers')}</h2>
    <table>
      <tr><td>${t('misc.operation')}</td><td>${t('misc.states')}</td></tr>
      <tr><td>${t('misc.units')}</td><td>350+</td></tr>
      <tr><td>${t('misc.activeClients')}</td><td>16+ ${currentLang === 'es' ? 'cuentas' : 'accounts'}</td></tr>
      <tr><td>${t('misc.houses')}</td><td>4 (Halcones, Dragones, Lobos, Zorros)</td></tr>
      <tr><td>${t('misc.pipelineCount')}</td><td>${PIPELINE.length} ${t('misc.inProcess')}</td></tr>
    </table>
  `;
}

function renderCasas() {
  const cards = HOUSES.map(h => `
    <div class="house-card ${h.color}" onclick="document.querySelector('[data-page=clientes]').click()">
      <div class="house-emoji">${h.emoji}</div>
      <h3>${h.name}</h3>
      <div class="house-lema">"${h.lema}"</div>
      <div class="house-quadrant">${h.quadrant}</div>
      <div class="house-clients"><strong>${t('casas.clients')}:</strong> ${h.clients.join(', ')}</div>
    </div>
  `).join('');

  const details = HOUSES.map(h => `
    <div class="card mt-16">
      <div class="card-header">
        <span class="icon">${h.emoji}</span>
        <h3>${h.name}</h3>
      </div>
      <p>${h.description}</p>
      <h3>${t('casas.profile')}</h3>
      <ul>${h.profile.map(p => `<li>${p}</li>`).join('')}</ul>
      <h3>${t('casas.clients')}</h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${h.clients.map(c => `<span class="house-badge badge-${h.id}">${c}</span>`).join('')}
      </div>
    </div>
  `).join('');

  return `
    <h1 class="page-title">${t('casas.title')}</h1>
    <p class="page-subtitle">${t('casas.subtitle')}</p>
    <div class="house-grid">${cards}</div>
    <h2>${t('casas.detail')}</h2>
    ${details}
  `;
}

function renderClientes() {
  const byHouse = {};
  HOUSES.forEach(h => { byHouse[h.id] = { house: h, clients: [] }; });
  const otherLabel = currentLang === 'es' ? 'Otras cuentas' : 'Other accounts';
  byHouse['other'] = { house: { name: otherLabel, emoji: '📦', id: 'other' }, clients: [] };

  CLIENTS.forEach(c => {
    if (c.house && byHouse[c.house]) byHouse[c.house].clients.push(c);
    else byHouse['other'].clients.push(c);
  });

  let html = `
    <h1 class="page-title">${t('clients.title')}</h1>
    <p class="page-subtitle">${t('clients.subtitle')}</p>
  `;

  Object.values(byHouse).forEach(({ house, clients }) => {
    if (clients.length === 0) return;
    const totalRoutes = clients.reduce((s, c) => s + (c.routes || 0), 0);
    const totalGmv = clients.reduce((s, c) => s + parseInt((c.gmv || '$0').replace(/[$,]/g, '')), 0);
    const gmvFormatted = totalGmv >= 1000000 ? `$${(totalGmv/1000000).toFixed(1)}M` : `$${(totalGmv/1000).toFixed(0)}K`;
    html += `<h2>${house.emoji} ${house.name} <span class="text-muted text-sm" style="font-weight:400;margin-left:8px">${totalRoutes.toLocaleString()} ${currentLang === 'es' ? 'rutas/mes' : 'routes/mo'} · ${gmvFormatted} ${currentLang === 'es' ? 'revenue/mes' : 'revenue/mo'}</span></h2>`;
    clients.forEach(c => {
      const routeLabel = currentLang === 'es' ? 'rutas' : 'routes';
      html += `
        <details class="section-toggle">
          <summary>
            ${c.name}
            ${c.house ? `<span class="house-badge badge-${c.house}">${HOUSES.find(h=>h.id===c.house)?.name.split(' ').pop() || ''}</span>` : ''}
            <span class="text-muted text-sm" style="margin-left:auto">${c.gmv} · ${c.routes} ${routeLabel}</span>
          </summary>
          <div class="section-content">
            <p>${c.summary}</p>
            <div class="stat-row">
              <div class="stat"><div class="value">${c.gmv}</div><div class="label">${t('clients.gmv')}</div></div>
              <div class="stat"><div class="value">${c.routes}</div><div class="label">${t('clients.routes')}</div></div>
              <div class="stat"><div class="value">$${c.routes > 0 ? (parseInt(c.gmv.replace(/[$,]/g,''))/c.routes).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '—'}</div><div class="label">${t('clients.perRoute')}</div></div>
            </div>
            <h3>${t('clients.keyPoints')}</h3>
            <ul>${c.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
            <h3>${t('clients.challenges')}</h3>
            <ul>${c.challenges.map(ch => `<li>${ch}</li>`).join('')}</ul>
          </div>
        </details>
      `;
    });
  });

  html += `
    <h2>${t('clients.pipeline')}</h2>
    <table>
      <thead><tr><th>${currentLang === 'es' ? 'Cliente' : 'Client'}</th><th>Status</th><th>${currentLang === 'es' ? 'Detalle' : 'Detail'}</th></tr></thead>
      <tbody>
        ${PIPELINE.map(p => `<tr><td><strong>${p.name}</strong></td><td>${p.status}</td><td>${p.detail}</td></tr>`).join('')}
      </tbody>
    </table>
  `;

  return html;
}

function renderKPIs() {
  const sorted = [...CLIENTS].sort((a,b) => parseInt(b.gmv.replace(/[$,]/g,'')) - parseInt(a.gmv.replace(/[$,]/g,'')));
  const totalGMV = sorted.reduce((sum, c) => sum + parseInt(c.gmv.replace(/[$,]/g,'')), 0);
  const totalRoutes = sorted.reduce((sum, c) => sum + c.routes, 0);

  return `
    <h1 class="page-title">${t('kpis.title')}</h1>
    <p class="page-subtitle">${t('kpis.subtitle')}</p>

    <div class="house-grid">
      <div class="card">
        <div class="stat"><div class="value">$${(totalGMV/1000000).toFixed(1)}M</div><div class="label">${t('kpis.totalGMV')}</div></div>
      </div>
      <div class="card">
        <div class="stat"><div class="value">${totalRoutes.toLocaleString()}</div><div class="label">${t('kpis.totalRoutes')}</div></div>
      </div>
    </div>

    <h2>${t('kpis.byAccount')}</h2>
    <table>
      <thead><tr><th>${currentLang === 'es' ? 'Cliente' : 'Client'}</th><th>${currentLang === 'es' ? 'Casa' : 'House'}</th><th>GMV</th><th>${currentLang === 'es' ? 'Rutas' : 'Routes'}</th><th>$/${currentLang === 'es' ? 'Ruta' : 'Route'}</th><th>% total</th></tr></thead>
      <tbody>
        ${sorted.map(c => {
          const gmvNum = parseInt(c.gmv.replace(/[$,]/g,''));
          const pct = ((gmvNum/totalGMV)*100).toFixed(1);
          const perRoute = c.routes > 0 ? Math.round(gmvNum/c.routes).toLocaleString() : '—';
          const house = c.house ? HOUSES.find(h=>h.id===c.house) : null;
          return `<tr>
            <td><strong>${c.name}</strong></td>
            <td>${house ? `<span class="house-badge badge-${c.house}">${house.emoji}</span>` : '—'}</td>
            <td>${c.gmv}</td>
            <td>${c.routes}</td>
            <td>$${perRoute}</td>
            <td>${pct}%</td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>

    <h2>${t('kpis.challenges')}</h2>
    <div class="card">
      <h3>1. ${currentLang === 'es' ? 'Crecimiento de cuentas' : 'Account Growth'}</h3>
      <ul>
        <li>${currentLang === 'es' ? 'Proceso de cotización no optimizado' : 'Non-optimized quoting process'}</li>
        <li>${currentLang === 'es' ? 'No hay análisis operativo por cuenta (data-driven)' : 'No data-driven operational analysis by account'}</li>
        <li>${currentLang === 'es' ? 'Sin visibilidad a nivel almacén/CEDI (conductores activos, performance, incidencias)' : 'No visibility at warehouse/CEDI level (active drivers, performance, incidents)'}</li>
        <li>${currentLang === 'es' ? 'Falta de visitas presenciales de Ops' : 'Lack of in-person Ops visits'}</li>
        <li>${currentLang === 'es' ? 'Programa de dispatchers (OEC) sin datos de tracking' : 'Dispatcher program (OEC) with no tracking data'}</li>
      </ul>
    </div>
    <div class="card">
      <h3>2. Tech-Ops / ${currentLang === 'es' ? 'Digitalización' : 'Digitalization'}</h3>
      <ul>
        <li>${currentLang === 'es' ? 'Sin visibilidad de incidencias en tiempo real' : 'No real-time incident visibility'}</li>
        <li>${currentLang === 'es' ? 'No hay tracking de rutas perdidas / no-shows' : 'No tracking of lost routes / no-shows'}</li>
        <li>${currentLang === 'es' ? 'Pérdida de datos operativos diarios (PODs, stops, devoluciones)' : 'Loss of daily operational data (PODs, stops, returns)'}</li>
        <li>${currentLang === 'es' ? 'Matching: poco uso del programa, solicitudes no se crean en tiempo real' : 'Matching: low program usage, requests not created in real-time'}</li>
        <li>${currentLang === 'es' ? 'Información vehicular inexacta (~20% de rutas)' : 'Inaccurate vehicle information (~20% of routes)'}</li>
      </ul>
      <div class="callout warning">
        <strong>KPI ${currentLang === 'es' ? 'General de Digitalización' : 'Overall Digitalization'}: 0%</strong>
        ${currentLang === 'es' ? 'Objetivo: medir progreso mensual del tracker de digitalización (Manual → Tech-enabled).' : 'Goal: measure monthly progress of digitalization tracker (Manual → Tech-enabled).'}
      </div>
    </div>
  `;
}

function renderReuniones() {
  return `
    <h1 class="page-title">${t('meetings.title')}</h1>
    <p class="page-subtitle">${t('meetings.subtitle')}</p>

    <table>
      <thead><tr><th>${currentLang === 'es' ? 'Reunión' : 'Meeting'}</th><th>${currentLang === 'es' ? 'Quién participa' : 'Participants'}</th><th>${currentLang === 'es' ? 'Frecuencia' : 'Frequency'}</th><th>Status</th></tr></thead>
      <tbody>
        ${MEETINGS.map(m => `<tr>
          <td><strong>${m.name}</strong><br><span class="text-sm text-muted">${m.desc}</span></td>
          <td class="text-sm">${m.who}</td>
          <td class="text-sm">${m.freq}</td>
          <td><span class="${m.active ? 'status-active' : 'status-inactive'}">${m.active ? (currentLang === 'es' ? 'Activa' : 'Active') : (currentLang === 'es' ? 'Inactiva' : 'Inactive')}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>

    <h2>${t('meetings.improvements')}</h2>
    <div class="callout info">
      <strong>${currentLang === 'es' ? 'Estructura actual' : 'Current structure'}</strong>
      ${currentLang === 'es'
        ? 'El daily de 9am fue reemplazado por sesiones de Ops Leadership al inicio y cierre de semana con los líderes de cada casa, para elevar temas estratégicos y operativos.'
        : 'The 9am daily was replaced by Ops Leadership sessions at the start and end of the week with house leaders, to escalate strategic and operational topics.'}
    </div>
    <div class="callout info">
      <strong>${currentLang === 'es' ? 'KAM Sessions separadas' : 'Separate KAM Sessions'}</strong>
      ${currentLang === 'es'
        ? 'Las sesiones de KAM ahora son individuales (1 por cada KAM) donde se revisan temas operativos de sus cuentas específicas, en lugar de una sola sesión grupal.'
        : 'KAM sessions are now individual (1 per KAM) where operational topics for their specific accounts are reviewed, instead of a single group session.'}
    </div>
    <ul>
      <li><strong>${currentLang === 'es' ? 'Reportes' : 'Reports'}:</strong> ${currentLang === 'es' ? 'Mandato de Yosh — solo desde dashboards vivos (Looker Studio). No más reportes manuales.' : 'Yosh\'s mandate — only from live dashboards (Looker Studio). No more manual reports.'}</li>
      <li><strong>Product Champions:</strong> ${currentLang === 'es' ? 'Necesitan usar las sesiones de Producto para trackear issues relevantes para sus áreas.' : 'Need to use Product sessions to track issues relevant to their areas.'}</li>
    </ul>
  `;
}

function renderMandamientos() {
  return `
    <h1 class="page-title">${t('mand.title')}</h1>
    <p class="page-subtitle">${t('mand.subtitle')}</p>

    <div class="callout info">
      <strong>${t('mand.before')}</strong>
      ${t('mand.beforeText')}
    </div>

    ${MANDAMIENTOS.map(m => `
      <div class="mandamiento">
        <div class="number">${t('mand.prefix')} ${m.num}</div>
        <h3>${m.title}</h3>
        <p>${m.content}</p>
        ${m.callout ? `<div class="callout ${m.callout.type}"><p>${m.callout.text}</p></div>` : ''}
      </div>
    `).join('')}
  `;
}

function renderPrompts() {
  const areas = [...new Set(PROMPTS.map(p => p.area))];

  return `
    <h1 class="page-title">${t('prompts.title')}</h1>
    <p class="page-subtitle">${t('prompts.subtitle')}</p>

    <div class="area-filter">
      <button class="filter-btn active" data-area="all">${t('prompts.all')}</button>
      ${areas.map(a => `<button class="filter-btn" data-area="${a}">${areaLabel(a)}</button>`).join('')}
    </div>

    ${PROMPTS.map(p => `
      <div class="prompt-item" data-area="${p.area}">
        <details class="section-toggle">
          <summary>
            ${p.title}
            <span class="area-badge area-${p.area}">${areaLabel(p.area)}</span>
          </summary>
          <div class="section-content">
            <p class="text-muted">${p.description}</p>
            <div class="copy-block">
              <div class="copy-block-header">
                <span>Prompt</span>
                <button class="copy-btn">${t('prompts.copy')}</button>
              </div>
              <pre>${esc(p.prompt)}</pre>
            </div>
          </div>
        </details>
      </div>
    `).join('')}

    <div class="callout info mt-24">
      <strong>Tip</strong>
      ${t('prompts.tip')}
    </div>
  `;
}

function renderLimites() {
  return `
    <h1 class="page-title">${t('limits.title')}</h1>
    <p class="page-subtitle">${t('limits.subtitle')}</p>

    <div class="card">
      <h3>${LIMITS.mistakes.title}</h3>
      <p>${LIMITS.mistakes.content}</p>
      <div class="callout danger">
        <strong>${currentLang === 'es' ? 'Referencia: Mandamiento V' : 'Reference: Commandment V'}</strong>
        ${currentLang === 'es' ? 'No inventarás datos. Siempre verifica antes de compartir.' : 'You shall not make up data. Always verify before sharing.'}
      </div>
    </div>

    <h2>${currentLang === 'es' ? 'Qué NO hacer con IA' : 'What NOT to do with AI'}</h2>
    <table>
      <thead><tr><th>${currentLang === 'es' ? 'No hagas esto' : 'Don\'t do this'}</th><th>${currentLang === 'es' ? 'Por qué' : 'Why'}</th></tr></thead>
      <tbody>
        ${LIMITS.donts.map(d => `<tr><td>${d.dont}</td><td class="text-muted">${d.why}</td></tr>`).join('')}
      </tbody>
    </table>

    <div class="callout danger">
      <strong>${currentLang === 'es' ? 'Regla simple' : 'Simple rule'}</strong>
      ${currentLang === 'es' ? '¿Le enviarías ese dato por WhatsApp a un desconocido? Si la respuesta es no, no lo pegues en una IA externa.' : 'Would you send that data via WhatsApp to a stranger? If the answer is no, don\'t paste it into an external AI.'}
    </div>

    <h2>${currentLang === 'es' ? 'Herramientas: internas vs externas' : 'Tools: internal vs external'}</h2>
    <div class="house-grid">
      <div class="card">
        <h3 style="color: var(--success)">${currentLang === 'es' ? 'Seguras para datos sensibles' : 'Safe for sensitive data'}</h3>
        <ul>${LIMITS.tools.safe.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <div class="card">
        <h3 style="color: var(--warning)">${currentLang === 'es' ? 'Solo para tareas generales' : 'General tasks only'}</h3>
        <ul>${LIMITS.tools.caution.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="card mt-16">
      <h3>${currentLang === 'es' ? 'Tú eres el responsable' : 'You are responsible'}</h3>
      <p>${currentLang === 'es' ? 'La IA propone, tú decides. Si algo sale mal por usar información generada por IA sin verificar, la responsabilidad es de quien la usó, no de la herramienta. Usa buen juicio, verifica lo importante, y cuando tengas duda — pregunta antes de actuar.' : 'AI proposes, you decide. If something goes wrong from using unverified AI-generated information, the responsibility lies with the user, not the tool. Use good judgment, verify what matters, and when in doubt — ask before acting.'}</p>
    </div>
  `;
}

function renderFAQ() {
  return `
    <h1 class="page-title">${t('faq.title')}</h1>
    <p class="page-subtitle">${t('faq.subtitle')}</p>

    ${FAQ_DATA.map(f => `
      <details class="section-toggle">
        <summary>${f.q}</summary>
        <div class="section-content">
          <p>${f.a.replace(/\n/g, '<br>')}</p>
        </div>
      </details>
    `).join('')}

    <div class="callout info mt-24">
      <strong>${currentLang === 'es' ? 'No hay preguntas tontas' : 'There are no stupid questions'}</strong>
      ${currentLang === 'es' ? 'Si tienes una duda, seguro alguien más la tiene también. Pregunta en Slack, pregúntale a tu líder, o experimenta — así se aprende.' : 'If you have a question, someone else probably has it too. Ask in Slack, ask your lead, or experiment — that\'s how you learn.'}
    </div>
  `;
}

function renderLMS() {
  return `
    <h1 class="page-title">${t('lms.title')}</h1>
    <p class="page-subtitle">${t('lms.subtitle')}</p>

    ${LMS_WEEKS.map(w => `
      <div class="week-card">
        <div class="week-number">${w.icon || '📚'} ${t('lms.week')} ${w.num}</div>
        <h3>${w.title}</h3>
        <p class="objective">${w.objective}</p>

        <h3>${t('lms.courses')}</h3>
        ${w.courses.map(c => `
          <div class="course-item">
            <span class="platform-badge">${c.platform}</span>
            <div>
              <div class="course-name">${c.url ? `<a href="${c.url}" target="_blank" style="color:var(--accent-hover);text-decoration:none">${c.name}</a>` : c.name}</div>
            </div>
            <span class="course-duration">${c.duration}</span>
          </div>
        `).join('')}

        <div class="callout success mt-16">
          <strong>${t('lms.deliverable')}</strong>
          ${w.deliverable}
        </div>
      </div>
    `).join('')}

    <div class="callout info mt-24">
      <strong>${currentLang === 'es' ? 'Sobre los cursos' : 'About the courses'}</strong>
      ${currentLang === 'es' ? 'Todos son gratuitos (modo "audit" en Coursera — acceso completo sin certificado). Make Academy y n8n son 100% gratis. Los links te llevan directo al curso.' : 'All are free (audit mode on Coursera — full access without certificate). Make Academy and n8n are 100% free. Links take you directly to the course.'}
    </div>
  `;
}

function renderHackathons() {
  const diffLabel = (d) => {
    if (currentLang === 'en') return d === 'easy' ? 'Beginner' : d === 'medium' ? 'Intermediate' : 'Advanced';
    return d === 'easy' ? 'Principiante' : d === 'medium' ? 'Intermedio' : 'Avanzado';
  };

  return `
    <h1 class="page-title">${t('hack.title')}</h1>
    <p class="page-subtitle">${t('hack.subtitle')}</p>

    <div class="callout info">
      <strong>${t('hack.philosophy')}</strong>
      ${t('hack.philosophyText')}
    </div>

    ${HACKATHONS.map(h => `
      <div class="hackathon-card">
        <div class="duration">${h.duration}</div>
        <h3>${h.title}</h3>
        <span class="difficulty ${h.difficulty}">${diffLabel(h.difficulty)}</span>
        <p>${h.description}</p>

        <details class="section-toggle mt-16" style="background:transparent;border:1px solid var(--border)">
          <summary>${t('hack.agenda')}</summary>
          <div class="section-content">
            <h3>${t('hack.materials')}</h3>
            <ul>${h.materials.map(m => `<li>${m}</li>`).join('')}</ul>

            <h3>${t('hack.steps')}</h3>
            <ol>${h.steps.map(s => `<li>${s}</li>`).join('')}</ol>

            <div class="callout success">
              <strong>${t('hack.outcome')}</strong>
              ${h.outcome}
            </div>
          </div>
        </details>
      </div>
    `).join('')}

    <h2>${t('hack.calendar')}</h2>
    <table>
      <thead><tr><th>${t('lms.week')}</th><th>Hackathon</th><th>${currentLang === 'es' ? 'Nivel' : 'Level'}</th><th>${currentLang === 'es' ? 'Duración' : 'Duration'}</th></tr></thead>
      <tbody>
        <tr><td>${t('lms.week')} 1</td><td>Prompt Battle: Duelo de Prompts</td><td><span class="difficulty easy">${diffLabel('easy')}</span></td><td>1.5 hrs</td></tr>
        <tr><td>${t('lms.week')} 2</td><td>Email Blitz: Resumir y Responder</td><td><span class="difficulty easy">${diffLabel('easy')}</span></td><td>2 hrs</td></tr>
        <tr><td>${t('lms.week')} 3</td><td>Automatiza tu Lunes</td><td><span class="difficulty medium">${diffLabel('medium')}</span></td><td>3 hrs</td></tr>
        <tr><td>${t('lms.week')} 4</td><td>Operaciones al Microscopio</td><td><span class="difficulty medium">${diffLabel('medium')}</span></td><td>3 hrs</td></tr>
        <tr><td>${t('lms.week')} 5</td><td>El Reto del Dashboard</td><td><span class="difficulty hard">${diffLabel('hard')}</span></td><td>2.5 hrs</td></tr>
      </tbody>
    </table>
  `;
}

function renderRecursos() {
  return `
    <h1 class="page-title">${t('res.title')}</h1>
    <p class="page-subtitle">${t('res.subtitle')}</p>

    <h2>${t('res.podcasts')}</h2>
    <table>
      <thead><tr><th>Podcast</th><th>${currentLang === 'es' ? 'De qué trata' : 'About'}</th><th>${currentLang === 'es' ? 'Para quién' : 'For whom'}</th></tr></thead>
      <tbody>${RESOURCES.podcasts.map(p => `<tr><td><strong>${p.name}</strong></td><td>${p.desc}</td><td>${p.audience}</td></tr>`).join('')}</tbody>
    </table>

    <h2>${t('res.youtube')}</h2>
    <table>
      <thead><tr><th>${currentLang === 'es' ? 'Canal' : 'Channel'}</th><th>${currentLang === 'es' ? 'Qué encuentras' : 'What you\'ll find'}</th><th>${currentLang === 'es' ? 'Nivel' : 'Level'}</th></tr></thead>
      <tbody>${RESOURCES.youtube.map(y => `<tr>
        <td><strong>${y.url ? `<a href="${y.url}" target="_blank" style="color:var(--accent-hover);text-decoration:none">${y.name}</a>` : y.name}</strong></td>
        <td>${y.desc}</td>
        <td>${y.level}</td>
      </tr>`).join('')}</tbody>
    </table>

    <h2>${t('res.tools')}</h2>
    <table>
      <thead><tr><th>${currentLang === 'es' ? 'Herramienta' : 'Tool'}</th><th>${currentLang === 'es' ? 'Para qué sirve' : 'What it\'s for'}</th><th>${currentLang === 'es' ? 'Costo' : 'Cost'}</th></tr></thead>
      <tbody>${RESOURCES.tools.map(t => `<tr><td><strong>${t.name}</strong></td><td>${t.use}</td><td>${t.cost}</td></tr>`).join('')}</tbody>
    </table>

    <div class="callout warning mt-24">
      <strong>${currentLang === 'es' ? 'Recuerda' : 'Remember'}</strong>
      ${currentLang === 'es' ? 'Para datos sensibles de clientes o de la operación, usa solo herramientas internas o cuentas empresariales aprobadas.' : 'For sensitive client or operational data, only use internal tools or approved enterprise accounts.'}
    </div>

    <h2>${t('res.best')}</h2>
    <div class="card">
      <p>${t('res.bestText')}</p>
      <p>${t('res.bestText2')}</p>
    </div>
  `;
}

// ===== BADGES & POINTS CALCULATOR =====

function calculateBadgesAndPoints(progress) {
  let points = 0;
  const earnedBadges = [];

  if (!progress || progress.length === 0) return { points: 0, badges: [], teamBadges: [] };

  // Points for each course action
  progress.forEach(p => {
    if (p.status === 'in_progress') points += POINTS.startCourse;
    if (p.status === 'completed') points += POINTS.completeCourse;
    if (p.certificate_url) points += POINTS.uploadCertificate;
  });

  // 🦅 Primer Vuelo — started at least 1 course
  if (progress.some(p => p.status === 'in_progress' || p.status === 'completed')) {
    const b = BADGES.find(b => b.id === 'first-flight');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  // 🎯 Primera Caza — first certificate uploaded
  if (progress.some(p => p.certificate_url)) {
    const b = BADGES.find(b => b.id === 'first-hunt');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  // Week completion badges
  const weekBadgeMap = { 1: 'fire-starter', 2: 'pack-runner', 3: 'prompt-hunter', 4: 'automator' };
  [1, 2, 3, 4].forEach(weekNum => {
    const weekCourses = LMS_WEEKS.find(w => w.num === weekNum)?.courses || [];
    const completedInWeek = progress.filter(p => p.week_num === weekNum && p.status === 'completed').length;
    if (completedInWeek >= weekCourses.length && weekCourses.length > 0) {
      const b = BADGES.find(b => b.id === weekBadgeMap[weekNum]);
      if (b) { earnedBadges.push(b); points += b.points; }
    }
  });

  // 🦉 Búho Nocturno — upload outside hours (before 7am or after 9pm)
  const hasNightUpload = progress.some(p => {
    if (!p.completed_at) return false;
    const hour = new Date(p.completed_at).getHours();
    return hour < 7 || hour >= 21;
  });
  if (hasNightUpload) {
    const b = BADGES.find(b => b.id === 'night-owl');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  // 🏎️ Demonio de Velocidad — completed a course in less than 3 days from start
  const hasSpeedComplete = progress.some(p => {
    if (p.status !== 'completed' || !p.completed_at || !p.created_at) return false;
    const days = (new Date(p.completed_at) - new Date(p.created_at)) / 86400000;
    return days < 3 && days >= 0;
  });
  if (hasSpeedComplete) {
    const b = BADGES.find(b => b.id === 'speed-demon');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  // 📸 Maestro de Evidencia — 5+ certificates
  if (progress.filter(p => p.certificate_url).length >= 5) {
    const b = BADGES.find(b => b.id === 'evidence-master');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  // 🛡️ Armadura Completa — all courses done
  const totalCourses = LMS_WEEKS.reduce((sum, w) => sum + w.courses.length, 0);
  const totalCompleted = progress.filter(p => p.status === 'completed').length;
  if (totalCompleted >= totalCourses) {
    const b = BADGES.find(b => b.id === 'full-armor');
    if (b) { earnedBadges.push(b); points += b.points; }
  }

  return { points, badges: earnedBadges, teamBadges: [] };
}

// Team badges calculated from leaderboard data (all users)
function calculateTeamBadges(leaderboard) {
  const teamBadges = [];
  const houses = ['dragon', 'lobo', 'zorro', 'halcon'];
  const totalCourses = LMS_WEEKS.reduce((sum, w) => sum + w.courses.length, 0);

  houses.forEach(houseId => {
    const houseMembers = TEAM_ROSTER.filter(m => m.group === houseId);
    if (houseMembers.length === 0) return;
    const houseEmails = houseMembers.map(m => m.email);
    const houseUsers = leaderboard.filter(u => houseEmails.includes(u.email));

    // 🏠 Casa Encendida — all started at least 1 course
    if (houseUsers.length >= houseMembers.length && houseUsers.every(u => u.progress.length > 0)) {
      const b = TEAM_BADGES.find(b => b.id === 'house-ignition');
      if (b) teamBadges.push({ ...b, house: houseId });
    }

    // 🏰 Fortaleza Semana 1 — all completed week 1
    const week1Courses = LMS_WEEKS.find(w => w.num === 1)?.courses?.length || 0;
    if (houseUsers.length >= houseMembers.length && houseUsers.every(u => {
      const w1 = u.progress.filter(p => p.week_num === 1 && p.status === 'completed').length;
      return w1 >= week1Courses;
    })) {
      const b = TEAM_BADGES.find(b => b.id === 'house-week1');
      if (b) teamBadges.push({ ...b, house: houseId });
    }

    // 👑 Casa Graduada — all completed everything
    if (houseUsers.length >= houseMembers.length && houseUsers.every(u => {
      return u.progress.filter(p => p.status === 'completed').length >= totalCourses;
    })) {
      const b = TEAM_BADGES.find(b => b.id === 'house-graduated');
      if (b) teamBadges.push({ ...b, house: houseId });
    }

    // 🏆 Casa Certificada — all have at least 1 AI-validated cert
    if (houseUsers.length >= houseMembers.length && houseUsers.every(u => {
      return u.progress.some(p => p.certificate_url);
    })) {
      const b = TEAM_BADGES.find(b => b.id === 'house-certified');
      if (b) teamBadges.push({ ...b, house: houseId });
    }
  });

  // ⚔️ Primera Casa — first house to complete week 1 at 100% (check if any house-week1 earned)
  if (teamBadges.some(b => b.id === 'house-week1')) {
    const b = TEAM_BADGES.find(b => b.id === 'first-house');
    if (b) teamBadges.push({ ...b, house: teamBadges.find(tb => tb.id === 'house-week1').house });
  }

  return teamBadges;
}

// ===== CHART LISTENERS =====

function attachChartListeners() {
  // Render charts if canvas elements exist (admin page)
  const weeklyCanvas = document.getElementById('chart-weekly');
  const courseCanvas = document.getElementById('chart-courses');
  const houseCanvas = document.getElementById('chart-houses');

  if (weeklyCanvas && window._adminChartData) {
    const d = window._adminChartData;

    new Chart(weeklyCanvas, {
      type: 'bar',
      data: {
        labels: d.weekLabels,
        datasets: [{
          label: currentLang === 'es' ? 'Completados' : 'Completed',
          data: d.weekCompleted,
          backgroundColor: 'rgba(99, 102, 241, 0.7)',
          borderRadius: 6
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    });

    new Chart(courseCanvas, {
      type: 'bar',
      data: {
        labels: d.courseLabels,
        datasets: [{
          label: currentLang === 'es' ? 'Completados' : 'Completed',
          data: d.courseCompleted,
          backgroundColor: 'rgba(16, 185, 129, 0.7)',
          borderRadius: 6
        }]
      },
      options: { indexAxis: 'y', responsive: true, plugins: { legend: { display: false } } }
    });

    new Chart(houseCanvas, {
      type: 'bar',
      data: {
        labels: d.houseLabels,
        datasets: [{
          label: currentLang === 'es' ? 'Cursos completados' : 'Courses completed',
          data: d.houseCompleted,
          backgroundColor: ['rgba(245,158,11,0.7)', 'rgba(239,68,68,0.7)', 'rgba(107,114,128,0.7)', 'rgba(16,185,129,0.7)'],
          borderRadius: 6
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
  }
}

// ===== ROLES PAGE =====

function renderRoles() {
  const levelLabel = currentLang === 'es' ? 'Nivel' : 'Level';
  const hardLabel = currentLang === 'es' ? 'Hard Skills' : 'Hard Skills';
  const softLabel = currentLang === 'es' ? 'Soft Skills' : 'Soft Skills';
  const devLabel = currentLang === 'es' ? 'Plan de Desarrollo (70-20-10)' : 'Development Plan (70-20-10)';

  return `
    <h1 class="page-title">${currentLang === 'es' ? 'Roles & Skills Framework' : 'Roles & Skills Framework'}</h1>
    <p class="page-subtitle">${currentLang === 'es' ? '4 niveles operativos con skills requeridas y plan de desarrollo' : '4 operational levels with required skills and development plan'}</p>

    <div class="callout info">
      <strong>${currentLang === 'es' ? 'Modelo 70-20-10' : '70-20-10 Model'}</strong>
      ${currentLang === 'es'
        ? '70% aprendizaje en el trabajo, 20% aprendizaje social (mentoring, coaching, peers), 10% aprendizaje formal (cursos, certificaciones).'
        : '70% on-the-job learning, 20% social learning (mentoring, coaching, peers), 10% formal learning (courses, certifications).'}
    </div>

    ${ROLES_FRAMEWORK.map(role => `
      <div class="role-card">
        <div class="role-header">
          <span class="role-emoji">${role.emoji}</span>
          <div>
            <h3 style="margin:0;color:var(--text)">${role.title}</h3>
            <span class="role-level">${levelLabel} ${role.level}</span>
          </div>
        </div>
        <p class="text-muted">${role.description}</p>

        <details class="section-toggle mt-16" style="background:transparent;border:1px solid var(--border)">
          <summary>${hardLabel}</summary>
          <div class="section-content">
            <table>
              <thead><tr><th>Skill</th><th>${levelLabel}</th><th>${currentLang === 'es' ? 'Plan' : 'Plan'}</th></tr></thead>
              <tbody>
                ${role.hardSkills.map(s => `<tr><td><strong>${s.name}</strong></td><td>${s.level}</td><td class="text-muted text-sm">${s.plan}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </details>

        <details class="section-toggle mt-8" style="background:transparent;border:1px solid var(--border)">
          <summary>${softLabel}</summary>
          <div class="section-content">
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              ${role.softSkills.map(s => `<span class="skill-badge">${s.name} <span class="text-muted">(${s.level})</span></span>`).join('')}
            </div>
          </div>
        </details>

        <details class="section-toggle mt-8" style="background:transparent;border:1px solid var(--border)">
          <summary>${devLabel}</summary>
          <div class="section-content">
            <div class="dev-plan">
              <div class="dev-plan-item">
                <div class="dev-pct">70%</div>
                <div><strong>${currentLang === 'es' ? 'En el trabajo' : 'On the job'}</strong><br><span class="text-muted text-sm">${role.developmentPlan['70']}</span></div>
              </div>
              <div class="dev-plan-item">
                <div class="dev-pct">20%</div>
                <div><strong>${currentLang === 'es' ? 'Social' : 'Social'}</strong><br><span class="text-muted text-sm">${role.developmentPlan['20']}</span></div>
              </div>
              <div class="dev-plan-item">
                <div class="dev-pct">10%</div>
                <div><strong>${currentLang === 'es' ? 'Formal' : 'Formal'}</strong><br><span class="text-muted text-sm">${role.developmentPlan['10']}</span></div>
              </div>
            </div>
          </div>
        </details>
      </div>
    `).join('')}
  `;
}

// ===== EQUIPO PAGE =====

const MBTI_TYPES = ['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'];
const MBTI_COLORS = {
  'ENTJ': '#ef4444', 'INTJ': '#6366f1', 'ENTP': '#f59e0b', 'INTP': '#3b82f6',
  'ESTJ': '#10b981', 'ISTJ': '#6b7280', 'ESTP': '#f97316', 'ISTP': '#8b5cf6',
  'ENFJ': '#ec4899', 'INFJ': '#a78bfa', 'ENFP': '#f472b6', 'ISFP': '#14b8a6',
  'ESFJ': '#22c55e', 'ISFJ': '#06b6d4', 'ESFP': '#fbbf24', 'INFP': '#c084fc'
};

async function renderEquipo() {
  const houseNames = { halcon: 'Halcones', dragon: 'Dragones', lobo: 'Lobos', zorro: 'Zorros' };
  const houseEmojis = { halcon: '🦅', dragon: '🐉', lobo: '🐺', zorro: '🦊' };

  // Load user profile from DB
  const myProfile = await loadUserProfile();
  const myEmail = currentUser?.email || '';
  const myRoster = TEAM_ROSTER.find(m => m.email === myEmail);
  const myMBTI = myProfile?.mbti || myRoster?.mbti || null;
  const myRole = myProfile?.role || myRoster?.role || null;
  const myHouse = myProfile?.house || myRoster?.house || null;

  let html = `
    <h1 class="page-title">${currentLang === 'es' ? 'Equipo Partrunner' : 'Partrunner Team'}</h1>
    <p class="page-subtitle">${currentLang === 'es' ? '15 personas en 4 casas — perfiles, MBTI y fortalezas' : '15 people in 4 houses — profiles, MBTI and strengths'}</p>

    <!-- TU PERFIL -->
    <div class="card" style="border-color:var(--accent);border-width:2px">
      <h3 style="margin-top:0;color:var(--text)">${currentLang === 'es' ? '🪞 Tu Perfil' : '🪞 Your Profile'}</h3>
      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
        <div class="team-avatar" style="background:${MBTI_COLORS[myMBTI] || 'var(--accent)'}; width:48px;height:48px;font-size:1.2rem">${(currentUser?.user_metadata?.full_name || myEmail).charAt(0).toUpperCase()}</div>
        <div>
          <div style="font-weight:700;font-size:1.1rem">${esc(currentUser?.user_metadata?.full_name || myEmail.split('@')[0])}</div>
          ${myRole && myHouse
            ? `<div class="text-muted">${myRole} · <span class="house-badge badge-${myHouse}">${houseEmojis[myHouse] || ''} ${houseNames[myHouse] || myHouse}</span></div>`
            : `<div class="callout warning" style="margin:8px 0;padding:8px 12px"><strong>${currentLang === 'es' ? 'Perfil no configurado' : 'Profile not configured'}</strong> ${currentLang === 'es' ? 'Comunícate con el admin para configurar tu rol y casa.' : 'Contact the admin to configure your role and house.'}</div>`
          }
        </div>
      </div>
      <div style="margin-top:16px">
        <strong>MBTI:</strong>
        ${myMBTI
          ? `<span class="mbti-badge" style="background:${MBTI_COLORS[myMBTI]}20;color:${MBTI_COLORS[myMBTI]};border:1px solid ${MBTI_COLORS[myMBTI]}40;font-size:0.85rem;padding:4px 12px">${myMBTI} — ${MBTI_NAMES[myMBTI] || ''}</span>`
          : `
            <div style="margin-top:8px">
              <p class="text-muted text-sm">${currentLang === 'es' ? 'Aún no has configurado tu MBTI. Realiza el test y selecciona tu tipo:' : 'You haven\'t set your MBTI yet. Take the test and select your type:'}</p>
              <a href="https://www.16personalities.com/es/test-de-personalidad" target="_blank" class="btn-sm btn-primary" style="display:inline-block;margin:8px 0;text-decoration:none">
                ${currentLang === 'es' ? 'Realizar test en 16Personalities' : 'Take test at 16Personalities'}
              </a>
            </div>
          `
        }
        <div style="margin-top:12px">
          <label class="text-sm text-muted">${currentLang === 'es' ? 'Selecciona o cambia tu tipo MBTI:' : 'Select or change your MBTI type:'}</label>
          <select id="mbti-select" class="mbti-select" onchange="handleMBTIChange(this.value)">
            <option value="">${currentLang === 'es' ? '— Seleccionar —' : '— Select —'}</option>
            ${MBTI_TYPES.map(t => `<option value="${t}" ${t === myMBTI ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="callout info">
      <strong>MBTI</strong>
      ${currentLang === 'es'
        ? 'Los tipos MBTI son una referencia para entender estilos de comunicación y trabajo. No son etiquetas fijas — son herramientas de autoconocimiento.'
        : 'MBTI types are a reference for understanding communication and work styles. They are not fixed labels — they are self-awareness tools.'}
    </div>
  `;

  // Helper to render a team member card
  function renderMemberCard(m) {
    const color = MBTI_COLORS[m.mbti] || '#6366f1';
    let anniversaryHtml = '';
    if (m.startDate) {
      const start = new Date(m.startDate);
      const now = new Date();
      let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
      const years = Math.floor(months / 12);
      months = months % 12;
      const monthNames = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
      const dateStr = `${start.getDate()} ${monthNames[start.getMonth()]} ${start.getFullYear()}`;
      const durationStr = years > 0 ? `${years} ${years === 1 ? 'año' : 'años'}${months > 0 ? `, ${months} ${months === 1 ? 'mes' : 'meses'}` : ''}` : `${months} ${months === 1 ? 'mes' : 'meses'}`;
      anniversaryHtml = `<div class="text-muted text-sm" style="margin-top:2px">📅 ${dateStr} — ${durationStr}</div>`;
    }
    return `
      <div class="team-card">
        <div class="team-avatar" style="background:${color}">${m.name.charAt(0)}</div>
        <div class="team-info">
          <div class="team-name">${esc(m.name)}</div>
          <div class="team-role">${m.position || m.role || ''}${m.level ? ' · ' + m.level : ''}</div>
          ${m.mbti ? `<span class="mbti-badge" style="background:${color}20;color:${color};border:1px solid ${color}40">${m.mbti} — ${MBTI_NAMES[m.mbti] || ''}</span>
          <div class="text-muted" style="font-size:0.7rem;margin-top:2px">${m.strengths.length > 0 ? m.strengths.join(' · ') : ''}</div>` : ''}
          ${anniversaryHtml}
          ${m.accounts ? (() => {
            const kamClients = m.accounts.map(a => CLIENTS.find(c => c.name === a)).filter(Boolean);
            const kamRevenue = kamClients.reduce((s, c) => s + parseInt((c.gmv || '$0').replace(/[$,]/g, '')), 0);
            const revFormatted = kamRevenue >= 1000000 ? `$${(kamRevenue/1000000).toFixed(1)}M` : `$${(kamRevenue/1000).toFixed(0)}K`;
            return `<div class="text-sm text-muted" style="margin-top:4px">💼 ${m.accounts.length} ${currentLang === 'es' ? 'cuentas' : 'accounts'} · ${revFormatted}/mes</div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">${m.accounts.map(a => `<span class="skill-badge" style="font-size:0.7rem">${a}</span>`).join('')}</div>`;
          })() : ''}
        </div>
        <details class="team-details">
          <summary>${currentLang === 'es' ? 'Ver perfil' : 'View profile'}</summary>
          <div class="team-profile">
            <div><strong>${currentLang === 'es' ? 'Fortalezas' : 'Strengths'}:</strong>
              <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">
                ${m.strengths.map(s => `<span class="skill-badge skill-strength">${s}</span>`).join('')}
              </div>
            </div>
            ${m.areas && m.areas.length > 0 ? `<div style="margin-top:8px"><strong>${currentLang === 'es' ? 'Áreas de atención' : 'Growth areas'}:</strong>
              <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">
                ${m.areas.map(a => `<span class="skill-badge skill-area">${a}</span>`).join('')}
              </div>
            </div>` : ''}
          </div>
        </details>
      </div>
    `;
  }

  // KAMs section
  const kams = TEAM_ROSTER.filter(m => m.group === 'kam');
  if (kams.length > 0) {
    html += `<h2>💼 ${currentLang === 'es' ? 'KAMs (Customer Success)' : 'KAMs (Customer Success)'}</h2>`;
    html += '<div class="team-grid">';
    kams.forEach(m => { html += renderMemberCard(m); });
    html += '</div>';
  }

  // Houses — ops teams
  ['halcon', 'dragon', 'lobo', 'zorro'].forEach(houseId => {
    const members = TEAM_ROSTER.filter(m => m.group === houseId);
    if (members.length === 0) return;

    html += `<h2>${houseEmojis[houseId]} ${houseNames[houseId]}</h2>`;
    html += '<div class="team-grid">';
    members.forEach(m => { html += renderMemberCard(m); });
    html += '</div>';
  });

  // Leadership section
  const leaders = TEAM_ROSTER.filter(m => m.group === 'leadership');
  if (leaders.length > 0) {
    html += `<h2>🎯 ${currentLang === 'es' ? 'Liderazgo Ops' : 'Ops Leadership'}</h2>`;
    html += '<div class="team-grid">';
    leaders.forEach(m => { html += renderMemberCard(m); });
    html += '</div>';
  }

  // Support section
  const support = TEAM_ROSTER.filter(m => m.group === 'support');
  if (support.length > 0) {
    html += `<h2>🔧 ${currentLang === 'es' ? 'Soporte' : 'Support'}</h2>`;
    html += '<div class="team-grid">';
    support.forEach(m => { html += renderMemberCard(m); });
    html += '</div>';
  }

  return html;
}

async function handleMBTIChange(value) {
  if (!value) return;
  const result = await saveUserMBTI(value);
  if (result) {
    renderPage('equipo');
  }
}

// ===== ADMIN PAGE =====

async function renderAdmin() {
  if (!isAdmin()) {
    return `<h1 class="page-title">Acceso denegado</h1><p>Solo administradores pueden ver esta página.</p>`;
  }

  const allProgress = await loadAllProgress();
  const users = await loadAllUsers();

  // KPIs
  const totalUsers = users.length;
  const totalCompleted = allProgress.filter(p => p.status === 'completed').length;
  const totalInProgress = allProgress.filter(p => p.status === 'in_progress').length;
  const totalCourses = LMS_WEEKS.reduce((sum, w) => sum + w.courses.length, 0);
  const avgCompletion = totalUsers > 0 ? Math.round((totalCompleted / (totalUsers * totalCourses)) * 100) : 0;
  const totalCerts = allProgress.filter(p => p.certificate_url).length;

  // Chart data — completion by week
  const weekLabels = LMS_WEEKS.map(w => `${currentLang === 'es' ? 'Sem' : 'Wk'} ${w.num}`);
  const weekCompleted = LMS_WEEKS.map(w => allProgress.filter(p => p.week_num === w.num && p.status === 'completed').length);

  // Chart data — completion by course
  const allCourseNames = [];
  LMS_WEEKS.forEach(w => w.courses.forEach(c => allCourseNames.push(c.name)));
  const courseLabels = allCourseNames.map(n => n.length > 30 ? n.substring(0, 28) + '...' : n);
  const courseCompleted = allCourseNames.map(name => allProgress.filter(p => p.course_name === name && p.status === 'completed').length);

  // Chart data — by house
  const houseLabels = ['Halcones', 'Dragones', 'Lobos', 'Zorros'];
  const houseCompleted = ['halcon', 'dragon', 'lobo', 'zorro'].map(houseId => {
    const houseEmails = TEAM_ROSTER.filter(m => m.house === houseId).map(m => m.email);
    return allProgress.filter(p => houseEmails.includes(p.user_email) && p.status === 'completed').length;
  });

  // Store chart data for attachChartListeners
  window._adminChartData = { weekLabels, weekCompleted, courseLabels, courseCompleted, houseLabels, houseCompleted };

  // User table
  const userRows = users.map(u => {
    const userProgress = allProgress.filter(p => p.user_id === u.user_id);
    const completed = userProgress.filter(p => p.status === 'completed').length;
    const inProg = userProgress.filter(p => p.status === 'in_progress').length;
    const certs = userProgress.filter(p => p.certificate_url).length;
    const pct = totalCourses > 0 ? Math.round((completed / totalCourses) * 100) : 0;
    const house = TEAM_ROSTER.find(t => t.email === u.user_email)?.house || '—';
    return { name: u.user_name, email: u.user_email, completed, inProg, certs, pct, house };
  });

  // User Access tab — all roster members with login status
  const allUserEmails = new Set([...users.map(u => u.user_email), ...allProgress.map(p => p.user_email)]);
  const houseNames = { halcon: 'Halcones', dragon: 'Dragones', lobo: 'Lobos', zorro: 'Zorros' };
  const houseOptions = ['halcon', 'dragon', 'lobo', 'zorro'];
  const groupNames = { kam: 'KAM', dragon: 'Dragones', lobo: 'Lobos', zorro: 'Zorros', halcon: 'Halcones', leadership: 'Liderazgo', support: 'Soporte' };

  const rosterRows = TEAM_ROSTER.map(m => {
    const hasLoggedIn = allUserEmails.has(m.email);
    return { ...m, hasLoggedIn };
  });

  return `
    <h1 class="page-title">${currentLang === 'es' ? 'Admin Dashboard' : 'Admin Dashboard'}</h1>
    <p class="page-subtitle">${currentLang === 'es' ? 'Progreso del equipo en el programa de aprendizaje' : 'Team progress in the learning program'}</p>

    <div class="admin-tabs" style="display:flex;gap:0;margin-bottom:24px;border-bottom:2px solid var(--border)">
      <button class="admin-tab active" onclick="switchAdminTab('stats', this)" style="padding:10px 24px;border:none;background:none;cursor:pointer;font-weight:700;font-size:0.95rem;border-bottom:3px solid var(--accent);color:var(--text)">
        ${currentLang === 'es' ? '📊 Stats' : '📊 Stats'}
      </button>
      <button class="admin-tab" onclick="switchAdminTab('user-access', this)" style="padding:10px 24px;border:none;background:none;cursor:pointer;font-weight:700;font-size:0.95rem;border-bottom:3px solid transparent;color:var(--text-muted)">
        ${currentLang === 'es' ? '👥 User Access' : '👥 User Access'}
      </button>
    </div>

    <div id="admin-tab-stats">
      <div class="admin-kpis">
        <div class="admin-kpi"><div class="value">${totalUsers}</div><div class="label">${currentLang === 'es' ? 'Usuarios activos' : 'Active users'}</div></div>
        <div class="admin-kpi"><div class="value">${avgCompletion}%</div><div class="label">${currentLang === 'es' ? 'Completación promedio' : 'Avg completion'}</div></div>
        <div class="admin-kpi"><div class="value">${totalCompleted}</div><div class="label">${currentLang === 'es' ? 'Cursos completados' : 'Courses completed'}</div></div>
        <div class="admin-kpi"><div class="value">${totalCerts}</div><div class="label">${currentLang === 'es' ? 'Certificados subidos' : 'Certificates uploaded'}</div></div>
      </div>

      <h2>${currentLang === 'es' ? 'Completación por semana' : 'Completion by week'}</h2>
      <div class="chart-container"><canvas id="chart-weekly"></canvas></div>

      <div class="house-grid">
        <div>
          <h2>${currentLang === 'es' ? 'Por curso' : 'By course'}</h2>
          <div class="chart-container chart-tall"><canvas id="chart-courses"></canvas></div>
        </div>
        <div>
          <h2>${currentLang === 'es' ? 'Por casa' : 'By house'}</h2>
          <div class="chart-container"><canvas id="chart-houses"></canvas></div>
        </div>
      </div>

      <h2>${currentLang === 'es' ? 'Detalle por usuario' : 'User detail'}</h2>
      <div style="margin-bottom:12px">
        <button class="btn-sm btn-primary" onclick="exportCSV()">${currentLang === 'es' ? 'Exportar CSV' : 'Export CSV'}</button>
      </div>
      <table>
        <thead><tr>
          <th>${currentLang === 'es' ? 'Nombre' : 'Name'}</th>
          <th>${currentLang === 'es' ? 'Casa' : 'House'}</th>
          <th>${currentLang === 'es' ? 'Completados' : 'Completed'}</th>
          <th>${currentLang === 'es' ? 'En progreso' : 'In progress'}</th>
          <th>${currentLang === 'es' ? 'Certificados' : 'Certs'}</th>
          <th>%</th>
        </tr></thead>
        <tbody>
          ${userRows.map(u => `<tr>
            <td><strong>${esc(u.name)}</strong><br><span class="text-muted text-sm">${esc(u.email)}</span></td>
            <td>${u.house !== '—' ? `<span class="house-badge badge-${u.house}">${u.house}</span>` : '—'}</td>
            <td>${u.completed}</td>
            <td>${u.inProg}</td>
            <td>${u.certs}</td>
            <td>
              <div class="progress-bar-container" style="width:80px;height:8px;display:inline-block;vertical-align:middle">
                <div class="progress-bar ${u.pct === 100 ? 'complete' : ''}" style="width:${u.pct}%"></div>
              </div>
              <span class="text-sm">${u.pct}%</span>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div id="admin-tab-user-access" style="display:none">
      <h2>${currentLang === 'es' ? 'Gestión de equipo' : 'Team Management'}</h2>
      <p class="text-muted">${currentLang === 'es' ? 'Todos los miembros del roster. Verde = ha ingresado al Hub. Rojo = no ha ingresado.' : 'All roster members. Green = logged in. Red = not logged in.'}</p>
      <div style="overflow-x:auto">
        <table>
          <thead><tr>
            <th>${currentLang === 'es' ? 'Nombre' : 'Name'}</th>
            <th>Email</th>
            <th>${currentLang === 'es' ? 'Grupo' : 'Group'}</th>
            <th>${currentLang === 'es' ? 'Posición' : 'Position'}</th>
            <th>${currentLang === 'es' ? 'Nivel' : 'Level'}</th>
            <th>MBTI</th>
            <th>${currentLang === 'es' ? 'Casa' : 'House'}</th>
            <th>Login</th>
            <th>${currentLang === 'es' ? 'Acciones' : 'Actions'}</th>
          </tr></thead>
          <tbody>
            ${rosterRows.map((m, idx) => `<tr>
              <td><strong>${esc(m.name)}</strong></td>
              <td><span class="text-sm">${esc(m.email)}</span></td>
              <td>${groupNames[m.group] || m.group || '—'}</td>
              <td>${esc(m.position || m.role || '—')}</td>
              <td>${esc(m.level || '—')}</td>
              <td>
                <select class="mbti-select" style="font-size:0.75rem;padding:2px 4px;min-width:140px" data-email="${esc(m.email)}" data-field="mbti" onchange="handleAdminFieldChange(this)">
                  <option value="">—</option>
                  ${MBTI_TYPES.map(t => `<option value="${t}" ${t === m.mbti ? 'selected' : ''}>${t} — ${MBTI_NAMES[t] || ''}</option>`).join('')}
                </select>
              </td>
              <td>
                <select style="font-size:0.75rem;padding:2px 4px" data-email="${esc(m.email)}" data-field="house" onchange="handleAdminFieldChange(this)">
                  <option value="" ${!m.house ? 'selected' : ''}>—</option>
                  ${houseOptions.map(h => `<option value="${h}" ${h === m.house ? 'selected' : ''}>${houseNames[h]}</option>`).join('')}
                </select>
              </td>
              <td style="text-align:center;font-size:1.2rem">${m.hasLoggedIn ? '✅' : '❌'}</td>
              <td>
                <button class="btn-sm btn-primary" style="font-size:0.75rem;padding:4px 8px" onclick="sendInviteEmail('${esc(m.email)}', '${esc(m.name)}')">
                  ${currentLang === 'es' ? 'Enviar invitación' : 'Send Invite'}
                </button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function switchAdminTab(tabId, btn) {
  document.getElementById('admin-tab-stats').style.display = tabId === 'stats' ? '' : 'none';
  document.getElementById('admin-tab-user-access').style.display = tabId === 'user-access' ? '' : 'none';
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.classList.remove('active');
    t.style.borderBottomColor = 'transparent';
    t.style.color = 'var(--text-muted)';
  });
  btn.classList.add('active');
  btn.style.borderBottomColor = 'var(--accent)';
  btn.style.color = 'var(--text)';
  // Re-attach chart listeners when switching to stats tab
  if (tabId === 'stats') {
    setTimeout(() => attachChartListeners(), 50);
  }
}

function handleAdminFieldChange(select) {
  const email = select.dataset.email;
  const field = select.dataset.field;
  const value = select.value;
  console.log(`Admin update: ${email} → ${field} = ${value}`);
  // TODO: persist to Supabase when admin profile management is built
}

async function sendInviteEmail(email, name) {
  const btn = event.target;
  btn.disabled = true;
  btn.textContent = '...';
  try {
    const resp = await sb.functions.invoke('send-invite', {
      body: { email, name }
    });
    const data = resp.data;
    const error = resp.error;

    if (error) {
      // Edge function transport error
      btn.textContent = 'Error';
      btn.style.background = 'var(--danger)';
      alert(`Error de conexión: ${error.message}`);
    } else if (data && data.success) {
      btn.textContent = data.existing ? '✓ Ya registrado' : '✓ Enviado';
      btn.style.background = 'var(--success)';
      if (data.existing) {
        alert(data.message);
      }
    } else {
      btn.textContent = 'Error';
      btn.style.background = 'var(--danger)';
      alert(`Error: ${data?.error || 'Desconocido'}`);
    }
  } catch (e) {
    btn.textContent = 'Error';
    btn.style.background = 'var(--danger)';
    alert(`Error: ${e.message}`);
  }
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = currentLang === 'es' ? 'Enviar invitación' : 'Send Invite';
    btn.style.background = '';
  }, 4000);
}

// ===== CSV EXPORT =====

async function exportCSV() {
  const allProgress = await loadAllProgress();
  const header = 'Nombre,Email,Semana,Curso,Status,Certificado,Fecha Completado\n';
  const rows = allProgress.map(p =>
    `"${p.user_name}","${p.user_email}",${p.week_num},"${p.course_name}","${p.status}","${p.certificate_url || ''}","${p.completed_at || ''}"`
  ).join('\n');
  const csv = header + rows;
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `partrunner-lms-progress-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ===== PROGRESS PAGE =====

async function renderMiProgreso() {
  const progress = await loadUserProgress();
  const userName = currentUser?.user_metadata?.full_name || currentUser?.email?.split('@')[0] || 'Usuario';

  // Calculate badges and points
  const calc = calculateBadgesAndPoints(progress);
  const leaderboard = await loadLeaderboard();

  // Build course list from LMS_WEEKS data
  const allCourses = [];
  LMS_WEEKS.forEach(w => {
    w.courses.forEach(c => {
      const found = progress.find(p => p.week_num === w.num && p.course_name === c.name);
      allCourses.push({
        week: w.num,
        weekTitle: w.title,
        name: c.name,
        platform: c.platform,
        duration: c.duration,
        url: c.url,
        status: found ? found.status : 'pending',
        certificateUrl: found ? found.certificate_url : null,
        aiValidated: found ? found.ai_validated : false,
        validationResult: found ? found.validation_result : null,
        startedAt: found ? found.created_at : null
      });
    });
  });

  const totalCourses = allCourses.length;
  const completed = allCourses.filter(c => c.status === 'completed').length;
  const inProgress = allCourses.filter(c => c.status === 'in_progress').length;
  const pct = totalCourses > 0 ? Math.round((completed / totalCourses) * 100) : 0;

  let html = `
    <h1 class="page-title">Mi Progreso</h1>
    <p class="page-subtitle">Hola ${esc(userName)} — tu avance en el programa de aprendizaje</p>

    <div class="progress-layout">
      <div class="progress-main">

        <div class="progress-overview">
          <div class="progress-stat">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="none" stroke="var(--border)" stroke-width="3"/><circle cx="16" cy="16" r="14" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="${Math.round(88 * pct / 100)} 88" stroke-linecap="round" transform="rotate(-90 16 16)"/></svg>
            </div>
            <div class="value">${pct}%</div>
            <div class="label">${currentLang === 'es' ? 'Completado' : 'Completed'}</div>
          </div>
          <div class="progress-stat">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 32 32"><rect x="3" y="${32 - Math.max(4, Math.round(26 * completed / totalCourses))}" width="7" rx="2" height="${Math.max(4, Math.round(26 * completed / totalCourses))}" fill="var(--success)" opacity="0.8"/><rect x="12.5" y="${32 - Math.max(4, Math.round(26 * inProgress / totalCourses))}" width="7" rx="2" height="${Math.max(4, Math.round(26 * inProgress / totalCourses))}" fill="var(--warning)" opacity="0.8"/><rect x="22" y="${32 - Math.max(4, Math.round(26 * (totalCourses - completed - inProgress) / totalCourses))}" width="7" rx="2" height="${Math.max(4, Math.round(26 * (totalCourses - completed - inProgress) / totalCourses))}" fill="var(--border)" opacity="0.5"/></svg>
            </div>
            <div class="value">${completed}<span class="text-muted text-sm">/${totalCourses}</span></div>
            <div class="label">${currentLang === 'es' ? 'Cursos terminados' : 'Courses done'}</div>
          </div>
          <div class="progress-stat">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 32 32"><polygon points="16,2 20,12 31,12 22,19 25,30 16,23 7,30 10,19 1,12 12,12" fill="var(--warning)" opacity="${calc.points > 0 ? '0.9' : '0.2'}"/></svg>
            </div>
            <div class="value">${calc.points}</div>
            <div class="label">${currentLang === 'es' ? 'Puntos' : 'Points'}</div>
          </div>
          <div class="progress-stat">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="12" r="10" fill="var(--accent)" opacity="0.15"/><text x="16" y="16" text-anchor="middle" font-size="14" fill="var(--accent)">${calc.badges.length > 0 ? '🏅' : '🔒'}</text></svg>
            </div>
            <div class="value">${calc.badges.length}<span class="text-muted text-sm">/${BADGES.length}</span></div>
            <div class="label">Badges</div>
          </div>
        </div>

        <div class="progress-bar-container" style="height:12px;margin-bottom:24px">
          <div class="progress-bar ${pct === 100 ? 'complete' : ''}" style="width:${pct}%"></div>
        </div>

        <!-- Individual Badges -->
        <h2>${currentLang === 'es' ? 'Badges Individuales' : 'Individual Badges'} (${calc.badges.length}/${BADGES.length})</h2>
        <div class="badge-grid">
          ${BADGES.map(badge => {
            const earned = calc.badges.some(b => b.id === badge.id);
            return `
              <div class="badge-card ${earned ? 'earned' : 'locked'}">
                <div class="badge-emoji">${badge.emoji}</div>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-desc text-sm text-muted">${badge.description}</div>
                ${earned ? `<div class="badge-pts">+${badge.points} pts</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Team Badges -->
        ${(() => {
          const tBadges = calculateTeamBadges(leaderboard);
          const houseEmojis = { halcon: '🦅', dragon: '🐉', lobo: '🐺', zorro: '🦊' };
          const houseNames = { halcon: 'Halcones', dragon: 'Dragones', lobo: 'Lobos', zorro: 'Zorros' };
          const myHouse = TEAM_ROSTER.find(m => m.email === currentUser?.email)?.house;
          return `
            <h2>${currentLang === 'es' ? 'Badges de Equipo' : 'Team Badges'} (${tBadges.length}/${TEAM_BADGES.length})</h2>
            <div class="badge-grid">
              ${TEAM_BADGES.map(badge => {
                const earned = tBadges.some(b => b.id === badge.id);
                const forMyHouse = tBadges.some(b => b.id === badge.id && b.house === myHouse);
                return `
                  <div class="badge-card ${earned ? (forMyHouse ? 'earned' : 'earned-other') : 'locked'}">
                    <div class="badge-emoji">${badge.emoji}</div>
                    <div class="badge-name">${badge.name}</div>
                    <div class="badge-desc text-sm text-muted">${badge.description}</div>
                    ${earned ? `<div class="badge-pts">+${badge.points} pts${forMyHouse ? '' : ` (${houseEmojis[tBadges.find(b=>b.id===badge.id)?.house] || ''})`}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `;
        })()}
  `;

  // Group by week
  const weeks = [...new Set(allCourses.map(c => c.week))];
  weeks.forEach(weekNum => {
    const weekCourses = allCourses.filter(c => c.week === weekNum);
    const weekCompleted = weekCourses.filter(c => c.status === 'completed').length;
    const weekTitle = weekCourses[0]?.weekTitle || '';

    html += `<h2>${currentLang === 'es' ? 'Semana' : 'Week'} ${weekNum} — ${esc(weekTitle)} (${weekCompleted}/${weekCourses.length})</h2>`;

    weekCourses.forEach(course => {
      const icon = course.status === 'completed' ? '✅' : course.status === 'in_progress' ? '🔄' : '⬜';

      let actionButtons = '';
      if (course.status === 'completed') {
        actionButtons = `<button class="btn-sm btn-completed">${currentLang === 'es' ? 'Completado' : 'Done'}</button>`;
        if (course.certificateUrl) {
          actionButtons += ` <a href="${course.certificateUrl}" target="_blank" class="cert-link">${currentLang === 'es' ? 'Ver certificado' : 'View cert'}</a>`;
        }
        if (course.aiValidated) {
          actionButtons += ` <span class="ai-validated-badge" title="${esc(course.validationResult || '')}">AI ✓</span>`;
        }
      } else if (course.status === 'in_progress') {
        actionButtons = `
          <label class="btn-sm btn-success" style="cursor:pointer">
            ${currentLang === 'es' ? 'Subir evidencia' : 'Upload evidence'}
            <input type="file" class="upload-input" accept="image/*,.pdf"
              data-week="${course.week}" data-course="${esc(course.name)}"
              onchange="handleUpload(this)">
          </label>
        `;
      } else {
        actionButtons = `
          <button class="btn-sm btn-primary" data-week="${course.week}" data-course="${esc(course.name)}" data-action="start"
            onclick="startCourse(this)">${currentLang === 'es' ? 'Iniciar' : 'Start'}</button>
        `;
      }

      html += `
        <div class="course-progress-item">
          <span class="status-icon">${icon}</span>
          <div class="course-info">
            <div class="name">${course.url ? `<a href="${course.url}" target="_blank" style="color:var(--text);text-decoration:none">${esc(course.name)}</a>` : esc(course.name)}</div>
            <div class="platform">${esc(course.platform)} · ${esc(course.duration)}</div>
            ${course.status === 'in_progress' && course.startedAt ? `<div class="days-elapsed" style="font-size:0.75rem;color:var(--warning);margin-top:2px">⏱ ${Math.floor((Date.now() - new Date(course.startedAt).getTime()) / 86400000)} ${currentLang === 'es' ? 'días' : 'days'}</div>` : ''}
          </div>
          <div class="actions">${actionButtons}</div>
        </div>
      `;
    });
  });

  html += `</div>`; // Close progress-main

  // Leaderboard sidebar
  html += `
    <div class="leaderboard-sidebar">
      <h3>${currentLang === 'es' ? 'Leaderboard' : 'Leaderboard'}</h3>
      ${leaderboard.length === 0 ? `<p class="text-muted text-sm">${currentLang === 'es' ? 'Sin datos aún' : 'No data yet'}</p>` : ''}
      ${leaderboard.map((u, i) => {
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
        const isMe = u.id === currentUser?.id;
        return `
          <div class="leaderboard-item ${isMe ? 'is-me' : ''}">
            <span class="lb-rank">${medal}</span>
            <div class="lb-info">
              <div class="lb-name">${esc(u.name)}</div>
              <div class="lb-stats text-sm text-muted">${u.completed} ${currentLang === 'es' ? 'cursos' : 'courses'} · ${u.badges.length} badges</div>
            </div>
            <div class="lb-points">${u.points} pts</div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  html += `</div>`; // Close progress-layout

  return html;
}

async function startCourse(btn) {
  const week = parseInt(btn.dataset.week);
  const course = btn.dataset.course;
  btn.disabled = true;
  btn.textContent = '...';
  await updateCourseStatus(week, course, 'in_progress');
  renderPage('mi-progreso');
}

// markComplete removed — completion only via certificate upload with AI validation

async function handleUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const week = parseInt(input.dataset.week);
  const course = input.dataset.course;

  const label = input.closest('label');
  label.textContent = currentLang === 'es' ? 'Validando con AI...' : 'Validating with AI...';

  const result = await uploadCertificate(week, course, file);
  if (result && !result.error) {
    renderPage('mi-progreso');
  } else {
    const reason = result?.error?.message || (currentLang === 'es' ? 'Error — reintentar' : 'Error — retry');
    label.innerHTML = `<span style="color:var(--danger)">${esc(reason)}</span>`;
    // Re-enable upload after 3 seconds
    setTimeout(() => {
      label.innerHTML = `${currentLang === 'es' ? 'Subir evidencia' : 'Upload evidence'}<input type="file" class="upload-input" accept="image/*,.pdf" data-week="${week}" data-course="${esc(course)}" onchange="handleUpload(this)">`;
    }, 4000);
  }
}

function attachProgressListeners() {
  // Progress listeners are attached inline via onclick/onchange
}

// ===== INIT =====
document.getElementById('login-screen').innerHTML = renderLoginScreen();
initAuth();
