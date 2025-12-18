export default function gameLoop(
  update: (dt: number) => void,
  render: () => void
) {
  let lastTime = 0;

  function loop(time: number) {
    const dt = (time - lastTime) / 1000; // detik
    lastTime = time;

    update(dt);
    render();

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}
