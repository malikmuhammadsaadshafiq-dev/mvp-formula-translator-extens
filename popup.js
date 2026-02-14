document.addEventListener('DOMContentLoaded', () => {
  let items = JSON.parse(localStorage.getItem('items') || '[{"id":1705276800000,"name":"Q4 Sales Total","formula":"=SUM(Q4_Revenue)","description":"Calculate total sales for Q4 2023 across all regions","date":"2024-01-15","active":true,"url":"https://excel.office.com/sheet/Q4_2023"},{"id":1705190400000,"name":"Customer Retention Rate","formula":"=C2/D2*100","description":"Percentage of returning customers from total active base","date":"2024-01-14","active":true,"url":"https://docs.google.com/spreadsheets/d/xyz"},{"id":1705104000000,"name":"Inventory Turnover","formula":"=SUM(Sales)/AVERAGE(Inventory)","description":"How often inventory is sold and replaced over period","date":"2024-01-13","active":false,"url":"https://excel.office.com/sheet/Inventory"},{"id":1705017600000,"name":"VLOOKUP Product Price","formula":"=VLOOKUP(A2,Products!A:C,3,FALSE)","description":"Retrieve unit price from product catalog by SKU","date":"2024-01-12","active":true,"url":"https://docs.google.com/spreadsheets/d/abc"},{"id":1704931200000,"name":"Conditional Bonus","formula":"=IF(B2>100000,B2*0.15,0)","description":"Calculate 15% bonus for sales exceeding $100k threshold","date":"2024-01-11","active":true,"url":"https://excel.office.com/sheet/Compensation"},{"id":1704844800000,"name":"Average Handle Time","formula":"=AVERAGE(Call_Duration)","description":"Mean duration of customer service calls in minutes","date":"2024-01-10","active":false,"url":"https://docs.google.com/spreadsheets/d/def"}]');

  const form = document.getElementById('translatorForm');
  const input = document.getElementById('naturalLanguageInput');
  const itemsList = document.getElementById('itemsList');
  const emptyState = document.getElementById('emptyState');
  const toast = document.getElementById('toast');
  const settingsBtn = document.getElementById('settingsBtn');
  const clearAllBtn = document.getElementById('clearAllBtn');
  const generateBtn = document.getElementById('generateBtn');

  settingsBtn.addEventListener('click', () => {
    showToast('Settings opened');
  });

  clearAllBtn.addEventListener('click', () => {
    if (confirm('Clear all saved formulas?')) {
      items = [];
      saveItems();
      renderItems();
      showToast('All items cleared');
    }
  });

  generateBtn.addEventListener('click', () => {
    const description = input.value.trim();
    if (description) {
      generateFormula(description);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const description = input.value.trim();
    if (description) {
      generateFormula(description);
      input.value = '';
    }
  });

  function addItem(itemData) {
    const newItem = {
      id: Date.now(),
      name: itemData.name || "Untitled Formula",
      formula: itemData.formula || "=SUM()",
      description: itemData.description,
      date: new Date().toISOString().split('T')[0],
      active: true,
      url: window.location.href
    };
    items.unshift(newItem);
    saveItems();
    renderItems();
    showToast('Formula saved successfully!');
  }

  function deleteItem(id) {
    const element = document.querySelector(`[data-id="${id}"]`);
    if (element) {
      element.style.animation = 'fadeOut 0.3s ease forwards';
      setTimeout(() => {
        items = items.filter(item => item.id !== id);
        saveItems();
        renderItems();
        showToast('Formula deleted');
      }, 300);
    }
  }

  function toggleItem(id) {
    const item = items.find(i => i.id === id);
    if (item) {
      item.active = !item.active;
      saveItems();
      renderItems();
      showToast(item.active ? 'Formula activated' : 'Formula deactivated');
    }
  }

  function saveItems() {
    localStorage.setItem('items', JSON.stringify(items));
  }

  function renderItems() {
    itemsList.innerHTML = '';
    
    if (items.length === 0) {
      emptyState.style.display = 'flex';
      itemsList.style.display = 'none';
      return;
    }
    
    emptyState.style.display = 'none';
    itemsList.style.display = 'block';
    
    items.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'formula-card';
      itemEl.setAttribute('data-id', item.id);
      itemEl.style.animation = 'fadeIn 0.3s ease forwards';
      
      const activeClass = item.active ? 'active' : 'inactive';
      
      itemEl.innerHTML = `
        <div class="formula-header">
          <h3 class="formula-name">${escapeHtml(item.name)}</h3>
          <span class="status-badge ${activeClass}">${item.active ? 'Active' : 'Inactive'}</span>
        </div>
        <code class="formula-code">${escapeHtml(item.formula)}</code>
        <p class="formula-desc">${escapeHtml(item.description)}</p>
        <div class="formula-meta">
          <span class="formula-date">${item.date}</span>
          <div class="formula-actions">
            <button class="btn-toggle" data-id="${item.id}" title="Toggle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 6v6l4 2"></path>
              </svg>
            </button>
            <button class="btn-delete" data-id="${item.id}" title="Delete">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      `;
      
      itemEl.querySelector('.btn-toggle').addEventListener('click', () => toggleItem(item.id));
      itemEl.querySelector('.btn-delete').addEventListener('click', () => deleteItem(item.id));
      
      itemsList.appendChild(itemEl);
    });
  }

  function generateFormula(description) {
    const btn = document.getElementById('generateBtn');
    const originalText = btn.textContent;
    btn.textContent = 'Generating...';
    btn.disabled = true;
    
    setTimeout(() => {
      let formula = '=SUM()';
      let name = 'New Formula';
      
      if (description.toLowerCase().includes('average')) {
        formula = '=AVERAGE(Range)';
        name = 'Average Calculation';
      } else if (description.toLowerCase().includes('sum') || description.toLowerCase().includes('total')) {
        formula = '=SUM(Range)';
        name = 'Sum Total';
      } else if (description.toLowerCase().includes('if')) {
        formula = '=IF(Condition,True,False)';
        name = 'Conditional Logic';
      } else if (description.toLowerCase().includes('lookup') || description.toLowerCase().includes('find')) {
        formula = '=VLOOKUP(Value,Table,Col,False)';
        name = 'Lookup Formula';
      } else {
        formula = '=COUNTA(Range)';
        name = 'Count Values';
      }
      
      addItem({
        name: name,
        formula: formula,
        description: description
      });
      
      btn.textContent = originalText;
      btn.disabled = false;
    }, 800);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.className = 'toast show';
    setTimeout(() => {
      toast.className = 'toast';
    }, 3000);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  renderItems();
});