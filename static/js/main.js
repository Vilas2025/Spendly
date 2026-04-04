// main.js — students will add JavaScript here as features are built

// ------------------------------------------------------------------ //
// Demo modal                                                          //
// ------------------------------------------------------------------ //

(function () {
    const overlay  = document.getElementById('demo-modal');
    if (!overlay) return;

    const openBtn  = document.getElementById('open-demo-modal');
    const closeBtn = document.getElementById('close-demo-modal');
    const iframe   = document.getElementById('demo-iframe');

    function openModal(e) {
        e.preventDefault();
        iframe.src = iframe.dataset.src;
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        // Stop video by clearing src, then restore data-src for next open
        iframe.src = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });
}());
