/**
 * Interactive Collapsible & Zoomable SVG Mindmap Engine
 * Zero external dependencies — works reliably offline and on GitHub Pages.
 */
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const PALETTES = {
    overview: { root: '#b45309', l1: '#fef3c7', l1Stroke: '#d97706', l2: '#ffffff', l2Stroke: '#cbd5e1', textDark: '#0f172a' },
    rad:      { root: '#0284c7', l1: '#e0f2fe', l1Stroke: '#0284c7', l2: '#ffffff', l2Stroke: '#bae6fd', textDark: '#0f172a' },
    chemo:    { root: '#6d28d9', l1: '#ede9fe', l1Stroke: '#7c3aed', l2: '#ffffff', l2Stroke: '#ddd6fe', textDark: '#0f172a' },
    immuno:   { root: '#059669', l1: '#d1fae5', l1Stroke: '#059669', l2: '#ffffff', l2Stroke: '#a7f3d0', textDark: '#0f172a' }
  };

  function cloneTree(node, depth = 0, collapseFrom = 99) {
    const copy = {
      label: node.label,
      depth,
      collapsed: depth >= collapseFrom && node.children && node.children.length > 0,
      children: (node.children || []).map(c => cloneTree(c, depth + 1, collapseFrom))
    };
    return copy;
  }

  function setAllCollapsed(node, collapseFrom) {
    node.collapsed = node.depth >= collapseFrom && node.children.length > 0;
    node.children.forEach(c => setAllCollapsed(c, collapseFrom));
  }

  function estimateWidth(text, depth) {
    const charW = depth === 0 ? 8.2 : depth === 1 ? 7.3 : 6.7;
    const pad = depth === 0 ? 32 : 28;
    return Math.max(96, Math.min(280, Math.round(text.length * charW + pad)));
  }

  function layoutTree(root) {
    const NODE_H = 34;
    const V_GAP = 12;
    const H_GAP = 42;
    const nodes = [];
    const links = [];

    function measure(n) {
      n.w = estimateWidth(n.label, n.depth);
      n.h = n.depth === 0 ? 40 : NODE_H;
      if (n.collapsed || n.children.length === 0) {
        n.subtreeH = n.h;
      } else {
        let sum = 0;
        n.children.forEach((c, idx) => {
          measure(c);
          sum += c.subtreeH + (idx > 0 ? V_GAP : 0);
        });
        n.subtreeH = Math.max(n.h, sum);
      }
    }

    function place(n, x, yTop) {
      n.x = x;
      n.y = yTop + n.subtreeH / 2;
      nodes.push(n);
      if (!n.collapsed && n.children.length > 0) {
        let curY = yTop;
        const childX = x + n.w + H_GAP;
        n.children.forEach(c => {
          place(c, childX, curY);
          links.push({ source: n, target: c });
          curY += c.subtreeH + V_GAP;
        });
      }
    }

    measure(root);
    place(root, 24, 24);

    let maxX = 0, maxY = 0;
    nodes.forEach(n => {
      if (n.x + n.w > maxX) maxX = n.x + n.w;
      if (n.y + n.h / 2 > maxY) maxY = n.y + n.h / 2;
    });

    return { nodes, links, width: maxX + 40, height: maxY + 32 };
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function renderMindmap(container, treeData, part = 'rad') {
    const palette = PALETTES[part] || PALETTES.rad;
    const state = {
      root: cloneTree(treeData, 0, 99),
      scale: 1,
      tx: 0,
      ty: 0,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    const canvas = container.querySelector('.mindmap-canvas');
    const svg = svgEl('svg', { class: 'mindmap-svg' });
    const gViewport = svgEl('g');
    const gLinks = svgEl('g');
    const gNodes = svgEl('g');
    gViewport.appendChild(gLinks);
    gViewport.appendChild(gNodes);
    svg.appendChild(gViewport);
    canvas.innerHTML = '';
    canvas.appendChild(svg);

    function applyTransform() {
      gViewport.setAttribute('transform', `translate(${state.tx},${state.ty}) scale(${state.scale})`);
    }

    function fitView(layout) {
      const rect = canvas.getBoundingClientRect();
      const cw = rect.width || 800;
      const ch = rect.height || 420;
      const sx = (cw - 24) / Math.max(layout.width, 1);
      const sy = (ch - 24) / Math.max(layout.height, 1);
      state.scale = Math.max(0.42, Math.min(1.05, Math.min(sx, sy)));
      state.tx = Math.max(12, (cw - layout.width * state.scale) / 2);
      state.ty = Math.max(12, (ch - layout.height * state.scale) / 2);
      applyTransform();
    }

    function draw(shouldFit = false) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const layout = layoutTree(state.root);
      gLinks.innerHTML = '';
      gNodes.innerHTML = '';

      layout.links.forEach(({ source, target }) => {
        const x1 = source.x + source.w;
        const y1 = source.y;
        const x2 = target.x;
        const y2 = target.y;
        const mx = (x1 + x2) / 2;
        const path = svgEl('path', {
          class: 'mm-link',
          d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
        });
        gLinks.appendChild(path);
      });

      layout.nodes.forEach(n => {
        const g = svgEl('g', {
          class: 'mm-node',
          transform: `translate(${n.x}, ${n.y - n.h / 2})`
        });

        let fill, stroke, textColor;
        if (n.depth === 0) {
          fill = palette.root;
          stroke = palette.root;
          textColor = '#ffffff';
        } else if (n.depth === 1) {
          fill = isDark ? '#1e293b' : palette.l1;
          stroke = palette.l1Stroke;
          textColor = isDark ? '#f8fafc' : palette.textDark;
        } else {
          fill = isDark ? '#111827' : palette.l2;
          stroke = isDark ? '#334155' : palette.l2Stroke;
          textColor = isDark ? '#e2e8f0' : palette.textDark;
        }

        const rect = svgEl('rect', {
          x: 0,
          y: 0,
          width: n.w,
          height: n.h,
          rx: n.depth === 0 ? 10 : 8,
          fill,
          stroke,
          'stroke-width': n.depth === 0 ? 0 : 1.5
        });
        g.appendChild(rect);

        const labelText = n.label.length > 38 ? n.label.slice(0, 36) + '…' : n.label;
        const txt = svgEl('text', {
          x: n.children.length > 0 ? 12 : n.w / 2,
          y: n.h / 2 + 4.5,
          'text-anchor': n.children.length > 0 ? 'start' : 'middle',
          fill: textColor,
          'font-size': n.depth === 0 ? '13' : n.depth === 1 ? '12' : '11.2',
          'font-weight': n.depth === 0 ? '700' : n.depth === 1 ? '600' : '500',
          'font-family': 'Inter, sans-serif'
        });
        txt.textContent = labelText;
        g.appendChild(txt);

        if (n.children.length > 0) {
          const badgeX = n.w - 13;
          const badgeY = n.h / 2;
          const circle = svgEl('circle', {
            cx: badgeX,
            cy: badgeY,
            r: 8.5,
            fill: n.depth === 0 ? 'rgba(255,255,255,0.22)' : palette.root
          });
          const sym = svgEl('text', {
            x: badgeX,
            y: badgeY + 3.5,
            'text-anchor': 'middle',
            fill: '#ffffff',
            'font-size': '10',
            'font-weight': '700',
            'font-family': 'Inter, sans-serif'
          });
          sym.textContent = n.collapsed ? `+${n.children.length}` : '−';
          g.appendChild(circle);
          g.appendChild(sym);

          g.addEventListener('click', (e) => {
            e.stopPropagation();
            n.collapsed = !n.collapsed;
            draw(false);
          });
        }

        const title = svgEl('title');
        title.textContent = n.label + (n.children.length ? ' (Click to expand/collapse)' : '');
        g.appendChild(title);

        gNodes.appendChild(g);
      });

      if (shouldFit) fitView(layout);
      return layout;
    }

    // Pan & Zoom
    canvas.addEventListener('mousedown', (e) => {
      if (e.target.closest('.mm-node')) return;
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });
    window.addEventListener('mousemove', (e) => {
      if (!state.dragging) return;
      state.tx += e.clientX - state.lastX;
      state.ty += e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      applyTransform();
    });
    window.addEventListener('mouseup', () => { state.dragging = false; });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      state.scale = Math.max(0.35, Math.min(2.2, state.scale * factor));
      applyTransform();
    }, { passive: false });

    // Toolbar buttons
    container.querySelector('[data-mm="zoom-in"]')?.addEventListener('click', () => {
      state.scale = Math.min(2.2, state.scale * 1.18);
      applyTransform();
    });
    container.querySelector('[data-mm="zoom-out"]')?.addEventListener('click', () => {
      state.scale = Math.max(0.35, state.scale * 0.84);
      applyTransform();
    });
    container.querySelector('[data-mm="fit"]')?.addEventListener('click', () => {
      const layout = layoutTree(state.root);
      fitView(layout);
    });
    container.querySelector('[data-mm="expand"]')?.addEventListener('click', () => {
      setAllCollapsed(state.root, 99);
      draw(true);
    });
    container.querySelector('[data-mm="collapse"]')?.addEventListener('click', () => {
      setAllCollapsed(state.root, 1);
      draw(true);
    });

    // Re-draw on theme change
    const observer = new MutationObserver(() => draw(false));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    draw(true);
  }

  window.renderMindmap = renderMindmap;
})();
