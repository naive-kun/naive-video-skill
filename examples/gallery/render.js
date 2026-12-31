// Render a single study at a normalized point on the host timeline.
// No DOM queries, network, storage, time source or frame callbacks.
(() => {
  'use strict';
  window.drawMotionStudy = function (canvas, id, progress) {
    if (!Number.isFinite(progress)) throw new TypeError('Expected a finite progress value');
    const n = Number(id.slice(1));
    const series = id[0];
    const limits = {P:150, S:8, R:22, H:4, V:5};
    if (!/^(?:P\d{3}|[SRHV]\d{2})$/.test(id) || n < 1 || n > limits[series])
      throw new RangeError('Unknown gallery ID: ' + id);
    const painter = series === 'R' && n >= 20 ? window.paintScreen
       : series === 'R' && n >= 12 ? window.paintDesk
       : series === 'R' && n >= 4 ? window.paintFieldNotes
       : series === 'P' ? (n <= 50 ? window.paintA : n <= 100 ? window.paintB : window.paintC)
       : series === 'V' ? window.paintVibe : series === 'H' ? window.paintLaunch : window.paintShots;
    if (!painter) throw new Error('Missing study module for ' + id);
    const c = canvas.getContext('2d');
    const scale = Math.min(canvas.width / 640, canvas.height / 360);
    c.save();
    try {
      c.setTransform(scale, 0, 0, scale, (canvas.width - 640 * scale) / 2, (canvas.height - 360 * scale) / 2);
      c.clearRect(0, 0, 640, 360);
      c.beginPath();
      c.rect(0, 0, 640, 360);
      c.clip();
      c.beginPath();
      painter(c, series === 'P' ? n : id, Math.min(1, Math.max(0, progress)));
    } finally {
      c.restore();
    }
  };
})();
