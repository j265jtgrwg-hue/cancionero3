(function(){
  const audio = document.getElementById('audio');
  const seek = document.getElementById('seek');
  const current = document.getElementById('currentTime');
  const duration = document.getElementById('duration');

  const fmt = (t) => {
    if (!isFinite(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const update = () => {
    const d = audio.duration || 0;
    const c = audio.currentTime || 0;
    duration.textContent = fmt(d);
    current.textContent = fmt(c);
    seek.value = d ? (c / d) * 100 : 0;
  };

  audio.addEventListener('timeupdate', update);
  audio.addEventListener('loadedmetadata', update);

  seek.addEventListener('input', () => {
    const d = audio.duration || 0;
    if (d) audio.currentTime = (seek.value / 100) * d;
  });
})();
