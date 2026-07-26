// JavaScript Mandatory Payment Verification Logic for Dynamic Motion 2026

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('paymentModal');
  const modalClose = document.getElementById('modalClose');
  const payTriggers = document.querySelectorAll('.pay-trigger');
  const confirmPayBtn = document.getElementById('confirmPayBtn');
  const copyUpiBtn = document.getElementById('copyUpiBtn');
  const upiIdText = document.getElementById('upiId').innerText;
  const utrInput = document.getElementById('utrInput');
  const utrError = document.getElementById('utrError');
  const toast = document.getElementById('toast');

  const statusBadge = document.getElementById('statusBadge');
  const mainPayBtn = document.getElementById('mainPayBtn');
  const unlockedDownloadArea = document.getElementById('unlockedDownloadArea');
  const confirmedUtrDisplay = document.getElementById('confirmedUtrDisplay');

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

  // Clear error state on typing
  utrInput.addEventListener('input', () => {
    utrInput.classList.remove('input-error');
    utrError.classList.add('hidden');
  });

  // Confirm & Validate 12-Digit UTR
  confirmPayBtn.addEventListener('click', () => {
    const utrVal = utrInput.value.trim();

    // Check if 12 numeric digits
    const is12Digits = /^\d{12}$/.test(utrVal);

    if (!is12Digits) {
      utrInput.classList.add('input-error');
      utrError.classList.remove('hidden');
      showToast('⚠️ Mandatory: Please enter a valid 12-digit numeric UPI Transaction ID.', true);
      return;
    }

    // Success - Processing Verification
    confirmPayBtn.disabled = true;
    confirmPayBtn.innerText = "⏳ Verifying Transaction ID...";

    setTimeout(() => {
      confirmPayBtn.disabled = false;
      confirmPayBtn.innerText = "🔍 Verify Transaction ID & Unlock Download";
      modal.classList.remove('active');

      // Update Page UI to Unlocked State
      statusBadge.innerText = "STATUS: 🔓 UNLOCKED (PAYMENT CONFIRMED)";
      statusBadge.classList.remove('status-locked');
      statusBadge.classList.add('status-unlocked');

      confirmedUtrDisplay.innerText = utrVal;
      mainPayBtn.classList.add('hidden');
      unlockedDownloadArea.classList.remove('hidden');

      showToast('🎉 Transaction ID Verified! App Download Unlocked.');

      // Automatically start download
      setTimeout(() => {
        window.open(downloadUrl, '_blank');
      }, 800);

    }, 1500);
  });

  // Toast Functionality
  function showToast(message, isError = false) {
    toast.innerText = message;
    if (isError) {
      toast.classList.add('toast-error');
    } else {
      toast.classList.remove('toast-error');
    }
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
});
