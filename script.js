(() => {
  const words = ['ALL','IN','SOON','NO','RUG','ZONE','SOL','DEGEN','BURN','MOON','PUMP','FUN','GG','LFG','WIN','ALLIN'];
  const s1 = document.getElementById('slot1');
  const s2 = document.getElementById('slot2');
  const s3 = document.getElementById('slot3');
  const lever = document.getElementById('lever');
  const bg = document.getElementById('bg-music');
  const spin = document.getElementById('spin-sfx');

  const resumeAudio = () => {
    bg.volume = 0.25;
    bg.play().catch(() => {});
    window.removeEventListener('pointerdown', resumeAudio, { capture: true });
  };
  window.addEventListener('pointerdown', resumeAudio, { capture: true });

  function rand() {
    return words[Math.floor(Math.random() * words.length)];
  }

  function spinOnce(el, delay = 0) {
    return new Promise(resolve => {
      let t = 0;
      const dur = 800 + delay;
      const step = 50;
      const timer = setInterval(() => {
        el.textContent = rand();
        t += step;
        if (t >= dur) {
          clearInterval(timer);
          el.textContent = rand();
          resolve();
        }
      }, step);
    });
  }

  lever?.addEventListener('click', async () => {
    try { spin.currentTime = 0; spin.play().catch(()=>{}); } catch(e) {}
    lever.disabled = true;
    await Promise.all([
      spinOnce(s1, 0),
      spinOnce(s2, 150),
      spinOnce(s3, 300),
    ]);
    lever.disabled = false;
  });

  s1.textContent = 'A';
  s2.textContent = 'L';
  s3.textContent = 'L';
})();
