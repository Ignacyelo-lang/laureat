// Renderowanie wzorów KaTeX na urządzeniu — automatycznie dla każdego wstawionego fragmentu
import katex from 'katex';
const SEL = 'span.m:not([data-r]),span.md:not([data-r])';
function one(el) {
  el.dataset.r = '1';
  const tex = el.textContent;
  try { katex.render(tex, el, { displayMode: el.classList.contains('md'), throwOnError: false, output: 'html', strict: 'ignore' }); } catch { el.textContent = tex; }
}
export function renderMath(root) {
  if (!root || root.nodeType !== 1) return;
  if (root.matches(SEL)) one(root);
  root.querySelectorAll(SEL).forEach(one);
}
new MutationObserver((muts) => { for (const m of muts) for (const n of m.addedNodes) renderMath(n); })
  .observe(document.documentElement, { childList: true, subtree: true });
