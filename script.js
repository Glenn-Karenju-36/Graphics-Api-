const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const ball = {
x: 100,
y: 80,
vx: 2,
vy: 2,
radius: 12,
color: "cyan"
};

const colors = ["pink", "red", "lime", "yellow", "magenta", "orange"];
let colorIndex = 0;

// 3 Platforms
const platforms = [
{ x: 120, y: 150, w: 200, h: 10 },
{ x: 300, y: 300, w: 220, h: 10 },
{ x: 550, y: 200, w: 180, h: 10 }
];

const bounds = {
left: 0,
right: 800,
top: 0,
bottom: 500
};

// button input effect to change the ball color 
document.getElementById("colorBtn").addEventListener("click", () => {
colorIndex = (colorIndex + 1) % colors.length;
ball.color = colors[colorIndex];
});

// Geometry aspects in overall physics
function update() {

ball.x += ball.vx;
ball.y += ball.vy;

// wall collision physics
if (ball.x - ball.radius <= bounds.left) {
ball.x = ball.radius;
ball.vx *= -1;
}

if (ball.x + ball.radius >= bounds.right) {
ball.x = bounds.right - ball.radius;
ball.vx *= -1;
}

if (ball.y - ball.radius <= bounds.top) {
ball.y = ball.radius;
ball.vy *= -1;
}

if (ball.y + ball.radius >= bounds.bottom) {
ball.y = bounds.bottom - ball.radius;
ball.vy *= -1;
}

//   platform physics
platforms.forEach(p => {
const onTop =
ball.x > p.x &&
ball.x < p.x + p.w &&
ball.y + ball.radius >= p.y &&
ball.y < p.y + p.h;

if (onTop) {
ball.y = p.y - ball.radius;
ball.vy = -Math.abs(ball.vy);
}
});
}

// rasterization aspect
function draw() {
ctx.clearRect(0, 0, canvas.width, canvas.height);


ctx.strokeStyle = "white";
ctx.strokeRect(0, 0, 800, 500);

ctx.fillStyle = "#888";
platforms.forEach(p => {
ctx.fillRect(p.x, p.y, p.w, p.h);
});

ctx.fillStyle = ball.color;
ctx.beginPath();
ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
ctx.fill();
}

// animation automation function 
function loop() {
update();   // geometry stage
draw();     // rasterization stage
requestAnimationFrame(loop);
}

loop();