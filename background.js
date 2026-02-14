chrome.runtime.onInstalled.addListener(() => {
  console.log('Formula Translator installed');
  
  chrome.contextMenus.create({
    id: 'explainFormula',
    title: 'Explain this formula',
    contexts: ['page', 'selection'],
    documentUrlPatterns: [
      'https://*.excel.office.com/*',
      'https://docs.google.com/spreadsheets/*'
    ]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'explainFormula') {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: explainSelectedFormula
    });
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'explainFormula') {
    const explanation = generateExplanation(request.formula);
    sendResponse({ explanation });
  }
  return true;
});

function generateExplanation(formula) {
  const explanations = [];
  
  if (formula.startsWith('=')) {
    explanations.push('This formula calculates:');
    
    if (formula.includes('SUM')) {
      explanations.push('• Adds up a range of numbers');
    }
    if (formula.includes('AVERAGE')) {
      explanations.push('• Calculates the mean value');
    }
    if (formula.includes('VLOOKUP')) {
      explanations.push('• Looks up a value from a table');
    }
    if (formula.includes('IF')) {
      explanations.push('• Returns different values based on a condition');
    }
    if (formula.includes('COUNT')) {
      explanations.push('• Counts cells containing numbers');
    }
  }
  
  return explanations.join('\n') || 'Complex formula with multiple operations';
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    if (tab.url.includes('excel.office.com') || tab.url.includes('docs.google.com/spreadsheets')) {
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['content.js']
      }).catch(err => console.log('Script injection failed:', err));
    }
  }
});