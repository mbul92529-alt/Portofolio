// Tambahkan kode ini di bagian paling bawah script.js
const certificateModal = document.getElementById('certificateModal');
const certificateModalImage = document.getElementById('certificateModalImage');
document.querySelectorAll('[data-certificate]').forEach((button) => {
  button.addEventListener('click', () => {
    certificateModalImage.src = button.dataset.certificate;
    certificateModal.classList.add('open');
    certificateModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
function closeCertificateModal() {
  certificateModal.classList.remove('open');
  certificateModal.setAttribute('aria-hidden', 'true');
  certificateModalImage.src = '';
  document.body.style.overflow = '';
}
document.querySelector('.certificate-modal-close').addEventListener('click', closeCertificateModal);
certificateModal.addEventListener('click', (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certificateModal.classList.contains('open')) closeCertificateModal();
});
