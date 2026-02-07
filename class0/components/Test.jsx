// ...existing code...
import skills from './test.js';

let sosActive = false;

function updateUI(message) {
  const statusEl = document.getElementById('status');
  const logEl = document.getElementById('log');
  if (statusEl) statusEl.textContent = message;
  if (logEl) logEl.textContent = message;
}

export function triggerSOS() {
  sosActive = !sosActive;
  if (sosActive) {
    updateUI('SOS Triggered — sending silent alert');
    console.log('SOS triggered', skills);
  } else {
    updateUI('Protection Active');
    console.log('SOS cancelled');
  }
}

window.triggerSOS = triggerSOS;
// ...existing code...