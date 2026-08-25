// Valorant Radiant Pro Profile Interactions
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function copyToClipboard(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg || '¡Copiado al portapapeles!');
  }).catch(err => {
    console.error('Error al copiar:', err);
  });
}

function copyCrosshair() {
  const crosshairInput = document.getElementById('crosshairInput');
  if (crosshairInput) {
    copyToClipboard(crosshairInput.value, '¡Código de Crosshair copiado!');
  }
}

function handleScrimSubmit() {
  const team = document.getElementById('teamName').value;
  const email = document.getElementById('contactEmail').value;
  const feedback = document.getElementById('scrimFeedback');

  if (!team || !email) return;

  feedback.style.color = 'var(--val-radiant-cyan)';
  feedback.textContent = 'Enviando solicitud a Santiago "Prüfer"...';

  setTimeout(() => {
    feedback.style.color = '#10b981';
    feedback.textContent = `¡Solicitud enviada con éxito para el equipo ${team}!`;
    document.querySelector('.scrim-form').reset();
    setTimeout(() => {
      feedback.textContent = '';
    }, 5000);
  }, 1000);
}

// Mobile Menu
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('valMenuToggle');
  const nav = document.getElementById('valNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });

    document.querySelectorAll('.val-nav a').forEach(a => {
      a.addEventListener('click', () => nav.classList.remove('active'));
    });
  }
});
