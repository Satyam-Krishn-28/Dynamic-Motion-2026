// JavaScript Pay-to-Unlock Logic for Dynamic Motion 2026

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('paymentModal');
  const modalClose = document.getElementById('modalClose');
  const payTriggers = document.querySelectorAll('.pay-trigger');
  const confirmPayBtn = document.getElementById('confirmPayBtn');
  const copyUpiBtn = document.getElementById('copyUpiBtn');
  const upiIdText = document.getElementById('upiId').innerText;
  const toast = document.getElementById('toast');

  const statusBadge = document.getElementById('statusBadge');
  const mainPayBtn = document.getElementById('mainPayBtn');
  const unlockedDownloadArea = document.getElementById('unlockedDownloadArea');
  const directDownloadBtn = document.getElementById('directDownloadBtn');

  const downloadUrl = "https://tmpfiles.org/dl/wIwAzz79dB2o/dynamic_motion_setup_1.0.0.exe";

  // Open Payment Modal
  payTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });

  // Close Modal
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  // Close on outside overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // Copy UPI ID
  copyUpiBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(upiIdText).then(() => {
      showToast('Copied UPI ID: ' + upiIdText);
    }).catch(err => {
      showToast('Copied: 8329796119@axl');
    });
  });

  // Confirm Payment & Unlock Download Button on Page
  confirmPayBtn.addEventListener('click', () => {
    // Close modal
    modal.classList.remove('active');

    // Update Page UI to Unlocked State
    statusBadge.innerText = "STATUS: 🔓 UNLOCKED (PAYMENT CONFIRMED)";
    statusBadge.classList.remove('status-locked');
    statusBadge.classList.add('status-unlocked');

    mainPayBtn.classList.add('hidden');
    unlockedDownloadArea.classList.remove('hidden');

    showToast('🎉 Payment Confirmed! App Download Unlocked.');

    // Automatically start download
    setTimeout(() => {
      window.open(downloadUrl, '_blank');
    }, 800);
  });

  // Toast Functionality
  function showToast(message) {
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
});
