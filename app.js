const D = window.TACSPACE_DATA;
const PALETTE = {
  dp3: '#cbd5e1',
  vitac: '#e2a476',
  fp3: '#7faac8',
  wo: '#d88952',
  w: '#8e7cc3',
  tacspace: '#24866b'
};

const TOC_ITEMS = [
  { id: 'tldr', label: 'Overview', depth: 0 },
  { id: 'visualizations', label: 'Visualizations', depth: 0 },
  { id: 'compare', label: 'ID Success & Failure', depth: 0 },
  { id: 'ood', label: 'OOD Generalization', depth: 0 },
  { id: 'method', label: 'How It Works', depth: 0 },
  { id: 'results', label: 'Quantitative Summary', depth: 0 },
  { id: 'analysis', label: 'Inside the Policy', depth: 0 },
  { id: 'citation', label: 'Citation', depth: 0 }
];

let activeTaskId = D.tasks[0].id;
let activeSpeed = 1;
let activeCompareTaskId = D.tasks[0].id;
let activeCompareCase = 1;
let activeOodId = D.oodConditions[0].id;

function setupHeroBgVideo() {
  const video = document.getElementById('heroBgVideo');
  if (!video) return;
  const markReady = () => {
    video.classList.add('is-ready');
  };
  if (video.readyState >= 2) {
    markReady();
  }
  video.addEventListener('loadeddata', markReady, { once: true });
  video.addEventListener('canplay', markReady, { once: true });
  video.addEventListener('playing', markReady, { once: true });
  video.play().catch(() => {});
}

function renderTaskTabs() {
  const host = document.getElementById('taskTabs');
  host.innerHTML = '';
  D.tasks.forEach((task) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-card' + (task.id === activeTaskId ? ' active' : '');
    btn.innerHTML = `
      <span class="thumb-frame"><img src="assets/thumbs/id_${task.id}.webp" alt="${task.name}" loading="lazy"></span>
      <span class="thumb-label">${task.name}</span>
    `;
    btn.addEventListener('click', () => {
      activeTaskId = task.id;
      renderTaskTabs();
      renderVisualizations();
    });
    host.appendChild(btn);
  });
}

function renderVisualizations() {
  const task = D.tasks.find((t) => t.id === activeTaskId) || D.tasks[0];
  document.getElementById('taskTitle').textContent = task.name;
  document.getElementById('taskDesc').textContent = task.description;

  const primary = document.getElementById('primaryVideoHost');
  primary.innerHTML = '';
  primary.appendChild(
    D.createVideoSlot({
      src: `assets/videos/visualizations/${task.id}.mp4?v=20261223b`,
      label: `${task.name} Visual-Tactile Visualization`,
      spec: 'RGB + 3D FK Hand & Tactile',
      poster: '',
      compact: false,
      speed: activeSpeed
    })
  );
}

function renderCompareTabs() {
  const host = document.getElementById('compareTaskTabs');
  if (!host) return;
  host.innerHTML = '';
  D.tasks.forEach((task) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-card' + (task.id === activeCompareTaskId ? ' active' : '');
    btn.innerHTML = `
      <span class="thumb-frame"><img src="assets/thumbs/id_${task.id}.webp" alt="${task.name}" loading="lazy"></span>
      <span class="thumb-label">${task.name}</span>
    `;
    btn.addEventListener('click', () => {
      activeCompareTaskId = task.id;
      renderCompareTabs();
      renderCompare();
    });
    host.appendChild(btn);
  });
}

function renderCompare() {
  const task = D.tasks.find((t) => t.id === activeCompareTaskId) || D.tasks[0];
  const titleEl = document.getElementById('compareTaskTitle');
  const noteEl = document.getElementById('compareTaskNote');
  if (titleEl) titleEl.textContent = task.name;
  if (noteEl) noteEl.textContent = task.challenge;

  const succHost = document.getElementById('compareSuccessHost');
  const failHost = document.getElementById('compareFailHost');
  if (!succHost || !failHost) return;
  succHost.innerHTML = '';
  failHost.innerHTML = '';

  succHost.appendChild(
    D.createVideoSlot({
      src: `assets/videos/id_success/${task.id}_${activeCompareCase}.mp4?v=20261222hd`,
      label: `${task.name} ID Success #${activeCompareCase}`,
      spec: 'TacSpace · ID Success',
      poster: '',
      compact: true,
      speed: activeSpeed
    })
  );

  failHost.appendChild(
    D.createVideoSlot({
      src: `assets/videos/failures/${task.id}_fail_${activeCompareCase}.mp4?v=20261222hd`,
      label: `${task.name} Failure Case #${activeCompareCase}`,
      spec: 'ID Failure Mode',
      poster: '',
      compact: true,
      speed: activeSpeed
    })
  );
}

function renderOod() {
  const tabs = document.getElementById('oodTabs');
  tabs.innerHTML = '';
  D.oodConditions.forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-card' + (c.id === activeOodId ? ' active' : '');
    btn.innerHTML = `
      <span class="thumb-frame"><img src="assets/thumbs/ood_${c.id}.webp" alt="${c.task}" loading="lazy"></span>
      <span class="thumb-label">${c.task}</span>
    `;
    btn.addEventListener('click', () => {
      activeOodId = c.id;
      renderOod();
    });
    tabs.appendChild(btn);
  });

  const item = D.oodConditions.find((c) => c.id === activeOodId) || D.oodConditions[0];
  const succHost = document.getElementById('oodSuccessHost');
  succHost.innerHTML = '';
  succHost.appendChild(
    D.createVideoSlot({
      src: `assets/videos/ood/${item.id}_success.mp4?v=20261222hd`,
      label: `${item.task} OOD Trial`,
      spec: `${item.setting} · ${item.shift}`,
      poster: '',
      compact: false,
      speed: activeSpeed
    })
  );

  const copy = document.getElementById('oodCopy');
  copy.innerHTML = `
    <div class="task-caption-line">
      <strong>${item.task}</strong>
      <span>${item.setting} &middot; ${item.shift}</span>
    </div>
  `;
}

function renderResults(viewKey) {
  const cfg = D.results[viewKey] || D.results.main;
  document.getElementById('chartTitle').textContent = cfg.title;
  document.getElementById('chartSub').textContent = cfg.subtitle;
  document.getElementById('chartLegend').innerHTML = cfg.series
    .map((s) => `<span class="legend-item"><span class="legend-swatch" style="background:${PALETTE[s.key]}"></span>${s.name}</span>`)
    .join('');

  const width = 890;
  const height = 206;
  const padL = 38;
  const padR = 8;
  const padT = 16;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const groupW = plotW / cfg.columns.length;
  const innerW = groupW * 0.72;
  const barW = innerW / cfg.series.length;

  const parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${cfg.title}">`];
  cfg.columns.forEach((col, cIdx) => {
    if (col.includes('Avg')) {
      const rx = padL + cIdx * groupW + 4;
      parts.push(`<rect x="${rx.toFixed(1)}" y="${padT}" width="${(groupW - 8).toFixed(1)}" height="${plotH}" fill="#f7f8fa" />`);
    }
  });

  [0, 25, 50, 75, 100].forEach((t) => {
    const y = padT + plotH * (1 - t / 100);
    parts.push(`<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${t === 0 ? '#1a1b1f' : '#eceef2'}" stroke-width="${t === 0 ? 1 : 0.8}" ${t > 0 ? 'stroke-dasharray="2 3"' : ''} />`);
    parts.push(`<text x="${padL - 7}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="#6c6f78" font-family="Literata, Georgia, serif">${t}%</text>`);
  });

  cfg.columns.forEach((col, cIdx) => {
    const gx = padL + cIdx * groupW + (groupW - innerW) / 2;
    cfg.series.forEach((s, sIdx) => {
      const val = s.values[cIdx];
      const x = gx + sIdx * barW + 1.5;
      const w = Math.max(8, barW - 3);
      if (val === null) {
        const y = padT + plotH - 16;
        parts.push(`<rect x="${x}" y="${y}" width="${w}" height="16" fill="none" stroke="#24866b" stroke-dasharray="3 2" stroke-width="1" />`);
        parts.push(`<text x="${x + w / 2}" y="${y - 4}" text-anchor="middle" font-size="9.5" fill="#24866b" font-family="Literata, Georgia, serif">TBD</text>`);
      } else {
        const bh = Math.max(2, (val / 100) * plotH);
        const y = padT + plotH - bh;
        parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${bh.toFixed(1)}" rx="1" fill="${PALETTE[s.key]}" />`);
        if (s.ours || cfg.series.length <= 3) {
          parts.push(`<text x="${(x + w / 2).toFixed(1)}" y="${(y - 4.5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="${s.ours ? '700' : '500'}" fill="${s.ours ? '#1a1b1f' : '#6c6f78'}" font-family="Literata, Georgia, serif">${val.toFixed(1)}</text>`);
        }
      }
    });
    const isAvg = col.includes('Avg');
    parts.push(`<text x="${(padL + cIdx * groupW + groupW / 2).toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="11.5" font-weight="${isAvg ? '600' : '400'}" fill="#1a1b1f" font-family="Literata, Georgia, serif">${col}</text>`);
  });

  parts.push('</svg>');
  document.getElementById('chartHost').innerHTML = parts.join('');

  const colMax = cfg.columns.map((_, idx) => {
    const nums = cfg.series.map((s) => s.values[idx]).filter((v) => typeof v === 'number');
    return nums.length >= 2 ? Math.max(...nums) : null;
  });

  const firstColLabel = viewKey === 'ablation' ? 'Variant' : 'Method';
  const thead = `<thead><tr><th>${firstColLabel}</th>${cfg.columns.map((c) => `<th class="${c.includes('Avg') ? 'col-avg' : ''}">${c}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${cfg.series
    .map((s) => {
      const cells = s.values
        .map((v, idx) => {
          const avgCls = cfg.columns[idx].includes('Avg') ? ' col-avg' : '';
          if (v === null) return `<td class="${avgCls.trim()}">&mdash;</td>`;
          const best = colMax[idx] !== null && Math.abs(v - colMax[idx]) < 1e-6;
          return `<td class="${best ? 'cell-best' : ''}${avgCls}">${v.toFixed(1)}%</td>`;
        })
        .join('');
      return `<tr class="${s.ours ? 'row-ours' : ''}"><td>${s.name}</td>${cells}</tr>`;
    })
    .join('')}</tbody>`;
  document.getElementById('resultTable').innerHTML = thead + tbody;
}

function setupTocScrollSpy() {
  const list = document.getElementById('tocList');
  if (!list) return;

  const rowH = 30;
  const totalH = TOC_ITEMS.length * rowH;
  const nodes = TOC_ITEMS.map((item, idx) => ({
    ...item,
    cx: 7 + item.depth * 12,
    cy: 15 + idx * rowH,
    el: document.getElementById(item.id)
  }));

  const pathSegs = [`M${nodes[0].cx} 4`, `L${nodes[0].cx} ${nodes[0].cy}`];
  for (let i = 1; i < nodes.length; i++) {
    const prev = nodes[i - 1];
    const curr = nodes[i];
    if (prev.cx === curr.cx) {
      pathSegs.push(`L${curr.cx} ${curr.cy}`);
    } else {
      const midY = (prev.cy + curr.cy) / 2;
      pathSegs.push(`L${prev.cx} ${(midY - 6).toFixed(1)}`);
      pathSegs.push(`L${curr.cx} ${(midY + 6).toFixed(1)}`);
      pathSegs.push(`L${curr.cx} ${curr.cy}`);
    }
  }
  const last = nodes[nodes.length - 1];
  pathSegs.push(`L${last.cx} ${totalH - 4}`);

  const d = pathSegs.join(' ');
  const svgW = Math.max(...nodes.map((n) => n.cx)) + 16;
  const nodeCircles = nodes
    .map((n, i) => `<circle class="toc__node" data-idx="${i}" cx="${n.cx}" cy="${n.cy}" r="2.6"></circle>`)
    .join('');

  list.innerHTML = `
    <svg aria-hidden="true" class="toc__rail" width="${svgW}" height="${totalH}">
      <path class="toc__track" d="${d}"></path>
      <path class="toc__progress" id="tocProgress" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="${d}"></path>
      ${nodeCircles}
      <g id="tocCursor" transform="translate(${nodes[0].cx}, ${nodes[0].cy})">
        <path class="toc__anchor-solid" d="M0 8.8 L-6.8 -7.2 L0 -3.6 L6.8 -7.2 Z"></path>
      </g>
    </svg>
    ${nodes
      .map(
        (n, i) =>
          `<li><a class="toc__link${i === 0 ? ' toc__link--active' : ''}" data-idx="${i}" style="padding-left:${22 + n.depth * 12}px" href="#${n.id}">${n.label}</a></li>`
      )
      .join('')}
  `;

  const trackPath = list.querySelector('.toc__track');
  const progressPath = document.getElementById('tocProgress');
  const cursorAnchor = document.getElementById('tocCursor');
  const dotEls = Array.from(list.querySelectorAll('.toc__node'));
  const linkEls = Array.from(list.querySelectorAll('.toc__link'));

  const totalLen = trackPath.getTotalLength();
  const nodeLengths = nodes.map((n) => {
    let bestL = 0;
    let bestDist = Infinity;
    const steps = 320;
    for (let s = 0; s <= steps; s++) {
      const l = (s / steps) * totalLen;
      const p = trackPath.getPointAtLength(l);
      const dist = Math.hypot(p.x - n.cx, p.y - n.cy);
      if (dist < bestDist) {
        bestDist = dist;
        bestL = l;
      }
    }
    return bestL;
  });

  let rafId = 0;

  function updateRail() {
    rafId = 0;
    const probeY = window.scrollY + window.innerHeight * 0.22;
    const tops = nodes.map((n) => (n.el ? n.el.getBoundingClientRect().top + window.scrollY : 0));

    let segIdx = 0;
    let frac = 0;
    if (probeY <= tops[0]) {
      segIdx = 0;
      frac = 0;
    } else if (probeY >= tops[tops.length - 1]) {
      segIdx = tops.length - 1;
      frac = 0;
    } else {
      for (let i = 0; i < tops.length - 1; i++) {
        if (probeY >= tops[i] && probeY < tops[i + 1]) {
          segIdx = i;
          const span = Math.max(1, tops[i + 1] - tops[i]);
          frac = Math.min(1, Math.max(0, (probeY - tops[i]) / span));
          break;
        }
      }
    }

    const startLen = nodeLengths[segIdx];
    const endLen = nodeLengths[Math.min(segIdx + 1, nodeLengths.length - 1)];
    const curLen = startLen + (endLen - startLen) * frac;
    const pt = trackPath.getPointAtLength(curLen);

    cursorAnchor.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    progressPath.setAttribute('stroke-dashoffset', (1 - curLen / totalLen).toFixed(4));

    const activeIdx = frac > 0.72 && segIdx < nodes.length - 1 ? segIdx + 1 : segIdx;
    linkEls.forEach((a, i) => {
      const isAct = i === activeIdx;
      a.classList.toggle('toc__link--active', isAct);
      if (isAct) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
    dotEls.forEach((c, i) => {
      c.classList.toggle('toc__node--passed', nodeLengths[i] < curLen - 2);
    });
  }

  function scheduleUpdate() {
    if (!rafId) {
      rafId = requestAnimationFrame(updateRail);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  updateRail();
}

function setupControls() {
  document.getElementById('speedGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('.text-tab');
    if (!btn) return;
    activeSpeed = Number(btn.dataset.speed) || 1;
    document.querySelectorAll('#speedGroup .text-tab').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('video').forEach((v) => {
      if (v.id !== 'heroBgVideo') {
        v.playbackRate = activeSpeed;
      }
    });
  });

  document.querySelectorAll('#methodFigTabs .text-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.mfig;
      document.querySelectorAll('#methodFigTabs .text-tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('mfigPipeline').hidden = k !== 'pipeline';
      document.getElementById('mfigFk').hidden = k !== 'fk';
    });
  });

  const compareCaseTabs = document.getElementById('compareCaseTabs');
  if (compareCaseTabs) {
    compareCaseTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.text-tab');
      if (!btn) return;
      activeCompareCase = Number(btn.dataset.case) || 1;
      compareCaseTabs.querySelectorAll('.text-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderCompare();
    });
  }

  const syncCompareBtn = document.getElementById('syncCompareBtn');
  if (syncCompareBtn) {
    syncCompareBtn.addEventListener('click', () => {
      document.querySelectorAll('#compareSuccessHost video, #compareFailHost video').forEach((v) => {
        v.currentTime = 0;
        v.playbackRate = activeSpeed;
        v.play().catch(() => {});
      });
    });
  }

  setupAnimatedTeaser();
  setupFlowSpotlight('pipelineFlowStage', 'pipelineFlowTabs', 'pipelineAutoBtn', 'pipelineAllBtn', 4);
  setupFlowSpotlight('fkFlowStage', 'fkFlowTabs', 'fkAutoBtn', 'fkAllBtn', 4);

  document.querySelectorAll('#analysisTabs .text-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.ana;
      document.querySelectorAll('#analysisTabs .text-tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('anaSensitivity').hidden = k !== 'sensitivity';
      document.getElementById('anaRaincloud').hidden = k !== 'raincloud';
      document.getElementById('anaCounterfactual').hidden = k !== 'counterfactual';
      document.getElementById('anaDynamics').hidden = k !== 'dynamics';
    });
  });

  document.querySelectorAll('#resultTabs .text-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#resultTabs .text-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderResults(btn.dataset.view);
    });
  });

  document.getElementById('bibCode').textContent = D.bibtex;
  document.getElementById('copyBibBtn').addEventListener('click', async () => {
    const btn = document.getElementById('copyBibBtn');
    try {
      await navigator.clipboard.writeText(D.bibtex);
      btn.textContent = 'Copied';
      setTimeout(() => (btn.textContent = 'Copy'), 1500);
    } catch {
      btn.textContent = 'Error';
    }
  });

  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.figure-zoomable').forEach((fig) => {
    fig.addEventListener('click', () => {
      img.src = fig.dataset.lightboxSrc;
      cap.textContent = fig.dataset.lightboxCaption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) close();
  });
}

function setupAnimatedTeaser() {
  const stage = document.getElementById('teaserAnimStage');
  const tabs = document.getElementById('teaserStepTabs');
  const loopBtn = document.getElementById('teaserLoopBtn');
  const showAllBtn = document.getElementById('teaserShowAllBtn');
  if (!stage || !tabs) return;
  let timers = [];
  let autoLoop = true;
  let inView = false;

  function setStep(step) {
    stage.dataset.step = String(step);
    tabs.querySelectorAll('.text-tab').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.step) === step);
    });
  }

  function updateModeButtons(pinnedAll) {
    if (loopBtn) loopBtn.classList.toggle('active', autoLoop);
    if (showAllBtn) showAllBtn.classList.toggle('active', Boolean(pinnedAll));
  }

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function runCycle() {
    clearTimers();
    if (!autoLoop || !inView) return;
    stage.dataset.step = '0';
    timers.push(setTimeout(() => setStep(1), 160));
    timers.push(setTimeout(() => setStep(2), 1650));
    timers.push(setTimeout(() => setStep(3), 3250));
    timers.push(setTimeout(() => setStep(4), 5050));
    timers.push(setTimeout(() => runCycle(), 8600));
  }

  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.text-tab');
    if (!btn) return;
    autoLoop = false;
    clearTimers();
    const step = Number(btn.dataset.step) || 4;
    setStep(step);
    updateModeButtons(false);
  });

  if (loopBtn) {
    loopBtn.addEventListener('click', () => {
      autoLoop = true;
      updateModeButtons(false);
      inView = true;
      runCycle();
    });
  }

  if (showAllBtn) {
    showAllBtn.addEventListener('click', () => {
      autoLoop = false;
      clearTimers();
      setStep(4);
      updateModeButtons(true);
    });
  }

  const obs = new IntersectionObserver(
    (entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView && autoLoop) {
        runCycle();
      } else if (!inView) {
        clearTimers();
      }
    },
    { threshold: 0.2 }
  );
  obs.observe(stage);
}

function setupFlowSpotlight(stageId, tabsId, autoBtnId, allBtnId, totalSteps) {
  const stage = document.getElementById(stageId);
  const tabs = document.getElementById(tabsId);
  const autoBtn = document.getElementById(autoBtnId);
  const allBtn = document.getElementById(allBtnId);
  if (!stage || !tabs) return;

  let timer = 0;
  let autoFlow = true;
  let inView = false;
  let step = 1;

  function applyStep(val) {
    stage.dataset.flow = String(val);
    tabs.querySelectorAll('.text-tab').forEach((b) => {
      b.classList.toggle('active', String(b.dataset.flow) === String(val));
    });
  }

  function updateButtons(showAll) {
    if (autoBtn) autoBtn.classList.toggle('active', autoFlow);
    if (allBtn) allBtn.classList.toggle('active', Boolean(showAll));
  }

  function stopTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
    }
  }

  function tick() {
    stopTimer();
    if (!autoFlow || !inView) return;
    applyStep(step);
    const delay = step === totalSteps ? 2600 : 1900;
    step = step >= totalSteps ? 1 : step + 1;
    timer = setTimeout(tick, delay);
  }

  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.text-tab');
    if (!btn) return;
    autoFlow = false;
    stopTimer();
    applyStep(btn.dataset.flow);
    updateButtons(false);
  });

  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      autoFlow = true;
      step = 1;
      inView = true;
      updateButtons(false);
      tick();
    });
  }

  if (allBtn) {
    allBtn.addEventListener('click', () => {
      autoFlow = false;
      stopTimer();
      applyStep('all');
      updateButtons(true);
    });
  }

  const obs = new IntersectionObserver(
    (entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView && autoFlow) {
        tick();
      } else if (!inView) {
        stopTimer();
      }
    },
    { threshold: 0.2 }
  );
  obs.observe(stage);
}

document.addEventListener('DOMContentLoaded', () => {
  setupHeroBgVideo();
  renderTaskTabs();
  renderVisualizations();
  renderCompareTabs();
  renderCompare();
  renderOod();
  renderResults('main');
  setupTocScrollSpy();
  setupControls();
});
