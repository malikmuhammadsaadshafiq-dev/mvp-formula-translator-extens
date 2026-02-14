(function() {
  'use strict';
  
  let tooltip = null;
  
  function createTooltip() {
    if (tooltip) return tooltip;
    
    tooltip = document.createElement('div');
    tooltip.id = 'formula-translator-tooltip';
    tooltip.style.cssText = `
      position: fixed;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(167, 139, 250, 0.3);
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 20px 50px -10px rgba(168, 85, 247, 0.25);
      font-family: 'Figtree', sans-serif;
      font-size: 13px;
      color: #2e1065;
      max-width: 300px;
      z-index: 999999;
      pointer-events: none;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
    `;
    
    document.body.appendChild(tooltip);
    return tooltip;
  }
  
  function isFormulaCell(element) {
    if (element.getAttribute('data-function') || 
        element.classList.contains('formula') ||
        element.textContent.startsWith('=')) {
      return true;
    }
    
    if (element.getAttribute('data-sheets-value') || 
        element.classList.contains('cell-input')) {
      const text = element.textContent || element.innerText;
      return text && text.startsWith('=');
    }
    
    return false;
  }
  
  function getFormula(element) {
    return element.textContent || element.innerText || '';
  }
  
  function explainFormula(formula) {
    const parts = [];
    const cleanFormula = formula.substring(1);
    
    const patterns = [
      { regex: /SUM\(([^)]+)\)/i, desc: 'Adds all values in the range' },
      { regex: /AVERAGE\(([^)]+)\)/i, desc: 'Calculates the arithmetic mean' },
      { regex: /COUNT\(([^)]+)\)/i, desc: 'Counts the number of items' },
      { regex: /IF\(([^]+),([^]+),([^)]+)\)/i, desc: 'Returns value based on condition' },
      { regex: /VLOOKUP\(([^]+),([^]+),([^]+),([^)]+)\)/i, desc: 'Searches for value in first column' }
    ];
    
    patterns.forEach(pattern => {
      if (pattern.regex.test(cleanFormula)) {
        parts.push(pattern.desc);
      }
    });
    
    if (parts.length === 0) {
      parts.push('Custom calculation formula');
    }
    
    return parts;
  }
  
  function showTooltip(element, formula) {
    const tip = createTooltip();
    const explanations = explainFormula(formula);
    const rect = element.getBoundingClientRect();
    
    tip.innerHTML = `
      <div style="font-weight: 700; margin-bottom: 8px; color: #7c3aed; border-bottom: 1px solid rgba(167,139,250,0.2); padding-bottom: 8px;">
        Formula Breakdown
      </div>
      <code style="display: block; background: rgba(139,92,246,0.1); padding: 8px; border-radius: 8px; margin-bottom: 8px; font-family: monospace; font-size: 12px; color: #6b21a8;">
        ${formula.substring(0, 50)}${formula.length > 50 ? '...' : ''}
      </code>
      <ul style="margin: 0; padding-left: 16px; line-height: 1.5;">
        ${explanations.map(exp => `<li>${exp}</li>`).join('')}
      </ul>
    `;
    
    const tipRect = tip.getBoundingClientRect();
    let top = rect.bottom + 8;
    let left = rect.left;
    
    if (left + 300 > window.innerWidth) {
      left = window.innerWidth - 310;
    }
    if (top + 150 > window.innerHeight) {
      top = rect.top - 160;
    }
    
    tip.style.top = `${top}px`;
    tip.style.left = `${left}px`;
    tip.style.opacity = '1';
    tip.style.transform = 'translateY(0)';
  }
  
  function hideTooltip() {
    if (tooltip) {
      tooltip.style.opacity = '0';
      tooltip.style.transform = 'translateY(10px)';
    }
  }
  
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    
    if (target.matches('td, th, [role="gridcell"], .cell, .waffle-cell, .excel-cell')) {
      const text = target.textContent || target.innerText || '';
      
      if (text.startsWith('=') && text.length > 1) {
        showTooltip(target, text);
      }
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    hideTooltip();
  });
  
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getFormulaInfo') {
      const selection = window.getSelection().toString();
      if (selection) {
        sendResponse({ formula: selection });
      }
    }
  });
})();