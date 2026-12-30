const SVG_NS = 'http://www.w3.org/2000/svg';

const PATHS = {
  back: ['M19 12H5', 'M12 19l-7-7 7-7'],
  close: ['M18 6L6 18', 'M6 6l12 12'],
  check: ['M20 6L9 17l-5-5'],
  external: ['M7 17L17 7', 'M8 7h9v9'],
  chevronRight: ['M9 18l6-6-6-6'],
  sliders: ['M4 6h16', 'M4 12h16', 'M4 18h16', 'M8 4v4', 'M15 10v4', 'M10 16v4'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  announcements: ['M4 5h16v6H4z', 'M4 15h16v4H4z'],
  applications: ['M4 6h16v12H4z', 'M4 7l8 6 8-6'],
  post: ['M12 5v14', 'M5 12h14'],
  messages: ['M4 5h16v11H9l-5 4z', 'M8 9h8', 'M8 12h6'],
  attach: ['M8 12l6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l8-8'],
  send: ['M3 4l18 8-18 8 4-8z', 'M7 12h14'],
  file: ['M6 3h8l4 4v14H6z', 'M14 3v5h4', 'M9 12h6', 'M9 16h6'],
  download: ['M12 3v12', 'M7 10l5 5 5-5', 'M4 19h16'],
  user: ['M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M5 20a7 7 0 0 1 14 0'],
};

export function icon(name, size = 20) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.75');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const d of PATHS[name] || []) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  }
  return svg;
}
