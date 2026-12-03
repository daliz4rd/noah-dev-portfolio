const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// All drawing happens in a fixed 700 x 350 "design space".
// resizeCanvas() scales that space to fit whatever size the canvas is on screen.
const size = 700;
const designWidth = size;
const designHeight = size / 2;

function resizeCanvas() {
  const pixelRatio = window.devicePixelRatio || 1; // real screen pixels per CSS pixel (2-3 on most phones)
  canvas.width = Math.round(canvas.clientWidth * pixelRatio);
  canvas.height = Math.round(canvas.clientHeight * pixelRatio);
  const scale = canvas.width / designWidth;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// set the track to the middle of the bottom edge
const trackCenter = { x: designWidth / 2, y: designHeight };
const trackMinRadius = 60;
const trackStep = 15;
const ballRadius = 6;
const ballMinSpeed = 0.01;
const ballSpeedStep = -0.0001;

const soundFrequencies = [
  1760, 1567.98, 1396.91, 1318.51, 1174.66, 1046.5, 987.77, 880,
  783.99, 698.46, 659.25, 587.33, 523.25, 493.88, 440, 392, 349.23,
  329.63, 293.66, 261.63
];

const tracks = [];
const balls = [];
// 20 pairs of tracks and balls
const N = 20;
for (let i = 0; i < N; i++) {
  const trackRadius = trackMinRadius + i * trackStep;
  const ballSpeed = ballMinSpeed + i * ballSpeedStep;
  const ballSoundFrequency = soundFrequencies[i];
  const hue = (i * 360) / N;
  const track = new Track(trackCenter, trackRadius, hue);
  const ball = new Ball(track, ballRadius, ballSpeed, ballSoundFrequency, hue);
  tracks.push(track);
  balls.push(ball);
}

// Sound on/off: the button and a tap on the animation both toggle it
const soundButton = document.getElementById("sound-toggle");

function onSoundToggle() {
  const on = toggleSound();
  soundButton.textContent = on ? "Sound: on" : "Sound: off";
  soundButton.setAttribute("aria-pressed", String(on));
}

soundButton.addEventListener("click", onSoundToggle);
canvas.addEventListener("click", onSoundToggle);

function animate() {
  // clear the canvas, then redraw the tracks and balls for this frame
  ctx.clearRect(0, 0, designWidth, designHeight);
  tracks.forEach((track) => track.draw(ctx));
  balls.forEach((ball) => ball.move());
  balls.forEach((ball) => ball.draw(ctx));
  requestAnimationFrame(animate);
}

animate();
