const canvas = document.getElementById('game');
const button = document.getElementById('start');
const status = document.getElementById('status');
const executable = '/BrainnovaStudio/engine/4.7.2-stable-c344a77447/godot';

window.Brainnova = {
  policyJSON: () => JSON.stringify({ levelCap: 0, interstitials: false }),
  assetUrl: (path) => new URL(path, location.href).href,
  ads: {
    onBannerResize() {},
    bannerShow: () => 0,
    bannerHide() {},
    rewardedReady: () => false,
    interstitialReady: () => false,
  },
};

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Loading Snug Fit…';
  try {
    const missing = Engine.getMissingFeatures({ threads: false });
    if (missing.length) throw new Error(missing.join(', '));
    const engine = new Engine({
      executable,
      mainPack: './snug-fit-b41564b23319.pck',
      canvas,
      canvasResizePolicy: 2,
      focusCanvas: true,
    });
    await engine.startGame();
    document.getElementById('launcher').hidden = true;
    canvas.focus();
  } catch (error) {
    console.error(error);
    status.textContent = 'Could not start the game. Reload this page and try again.';
    button.disabled = false;
  }
});
