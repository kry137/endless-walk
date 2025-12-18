import gameLoop from "./gameLoop";

const canvas = document.getElementById("game") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

function resizeCanvas(): void {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// set ukuran awal
resizeCanvas();

// dengarkan resize
window.addEventListener("resize", resizeCanvas);

// loop utama
gameLoop(
    (dt) => {},
    () => {}
);