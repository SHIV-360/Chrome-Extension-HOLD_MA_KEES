// Detect password fields and trigger popup
document.addEventListener('focusin', (e) => {
  if (e.target.type === 'password') {
    chrome.runtime.sendMessage({ action: 'openPopup' });
  }
});