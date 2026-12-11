// GLOBALS 
// color palette
const C = {
	bg: '#FFE9F2',
	blush: '#FFD1E3',
	pink: '#FF6FA5',
	hot: '#FF4F93',
	rose: '#FFB3D1',
	road: '#D9709A',
	white: '#FFF7FA',
	berry: '#7A2E55',
	lilac: '#9B7BFF',
	butter: '#FFE27A'
};

// Scene 2 globals
const GOAL = 20; // seconds to make it
const START_SPEED = 150; // road speed
const SPEED_GAIN = 170; // speed increased by
const SPAWN_GAP = 260; // distance bw hurdles, decrease to make hard
const LANES = [180, 300, 420]; // x position of lanes
const CAR_Y = 320; // car height

// game values 
let scene = 1;
let lane = 1;
let carX = 300;
let obstacles = [];
let t = 0
let speed = 0;
let sinceSpawn = 0;
let dashOff = 0;
let crashed = false;

//Buttons
const buttons = {
	1: [{
			label: 'Get out of bed',
			x: 300,
			y: 278,
			w: 230,
			h: 50,
			go: () => startDrive()
		},
		{
			label: 'Go back to sleep',
			x: 300,
			y: 340,
			w: 230,
			h: 50,
			go: () => {
				crashed = false;
				scene = 2;
			}
		}
	],
	2: [{
		label: 'Next day',
		x: 300,
		y: 320,
		w: 200,
		h: 50,
		go: () => {
			scene = 1;
		}
	}],
	4: [{
		label: 'Next day',
		x: 300,
		y: 320,
		w: 200,
		h: 50,
		go: () => {
			scene = 1;
		}
	}]
}

// SETUP
function setup() {
	createCanvas(600, 400).parent('sketch-container');
	noStroke(); // strokes are so ugly
	textAlign(CENTER, CENTER);
	textFont('Trebuchet MS');

	// my key pressed was not working so I found this
	window.addEventListener('keydown', handleKey, true);
}

// DRAW
function draw() { // the scenes
	if (scene === 1) drawBedScene();
	else if (scene === 2) drawMissed();
	else if (scene === 3) drawDrive();
	else drawMadeIt();

	// buttons
	const list = buttons[scene] || [];
	let hovering = false;
	for (const b of list) {
		if (drawButton(b)) hovering = true;
	}
	cursor(hovering ? HAND : ARROW);
}

// driving scene
function startDrive() {
	scene = 3;
	lane = 1;
	carX = LANES[1];
	obstacles = [];
	t = 0;
	speed = START_SPEED;
	sinceSpawn = 0;
	dashOff = 0;
	crashed = false;
}

// helper functions

// button press
function drawButton(b) {
	const hover = hit(b, mouseX, mouseY);
	const w = b.w + (hover ? 8 : 0),
		h = b.h + (hover ? 4 : 0); // grows a little on hover
	fill(C.berry);
	rect(b.x - w / 2, b.y - h / 2 + 4, w, h, h / 2); // dark shadow underneath
	fill(hover ? C.hot : C.pink);
	rect(b.x - w / 2, b.y - h / 2, w, h, h / 2); // the button
	fill(C.white);
	textSize(22);
	textStyle(BOLD);
	text(b.label, b.x, b.y + 1);
	return hover;
}

function hit(b, x, y) {
	return abs(x - b.x) < b.w / 2 && abs(y - b.y) < b.h / 2;
}

// heart shape
function heart(x, y, s, col) {
	fill(col);
	beginShape();
	for (let a = 0; a < TWO_PI; a += 0.1) {
		// classic heart curve, scaled so the heart is about s pixels wide
		const hx = 16 * pow(sin(a), 3);
		const hy = -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a));
		vertex(x + hx * s / 32, y + (hy - 2.5) * s / 32);
	}
	endShape(CLOSE);

}

// draws heading
function title(str, y, size, col) {
	fill(col || C.berry);
	textSize(size || 34);
	textStyle(BOLD);
	text(str, 300, y);
}

// EVENT

// Scene 1
function drawBedScene() {
	background(C.bg);
	push(); // bed
	translate(0, -30); // bed starts here
	fill(C.blush);
	rect(60, 60, 110, 110, 24); // window
	fill(C.butter);
	circle(115, 115, 52); // sun
	fill(C.rose);
	rect(150, 150, 300, 90, 28); // headboard
	fill(C.white);
	rect(170, 176, 260, 66, 22); // mattress
	fill(C.blush);
	rect(184, 160, 90, 40, 20); // pillow
	fill(C.pink);
	rect(236, 190, 210, 56, 22); // blanket
	fill(C.hot);
	rect(236, 190, 40, 56, 18); // blanket fold
	fill('#FFE0CC');
	circle(228, 182, 34); // sleepy face
	fill(C.berry);
	rect(214, 182, 10, 3, 2);
	rect(231, 182, 10, 3, 2); // closed eyes
	const bob = sin(frameCount * 0.05) * 4; // sin() makes the z's float up and down
	fill(C.lilac);
	textSize(26);
	textStyle(BOLD);
	text('z', 270, 128 + bob);
	textSize(20);
	text('z', 292, 108 - bob);
	textSize(15);
	text('z', 308, 92 + bob);
	pop()
	title('Time to wake up!', 38, 36);
	fill(C.berry);
	textSize(17);
	textStyle(BOLD);
	text('Class starts soon. What do you do?', 300, 232);
}

//Scene 2, missed class
function drawMissed() {
	background(C.blush);
	const bob = sin(frameCount * 0.06) * 5;
	heart(300, 110 + bob, 80, C.pink); // a floating sad heart
	fill(C.white);
	circle(278, 108 + bob, 8);
	circle(322, 108 + bob, 8); // eyes
	fill(C.berry);
	rect(292, 124 + bob, 16, 4, 2); // mouth
	// The message depends on whether you slept in or crashed.
	title(crashed ? 'You crashed!' : 'You missed class', 210, 40);
	fill(C.berry);
	textSize(18);
	textStyle(BOLD);
	text(crashed ? 'You were late and missed class.' : 'The bed was just too cozy.', 300, 255);
}

// Scene 4
function drawMadeIt() {
	background(C.bg);
	// A row of hearts that wave up and down. The loop gives each heart its own position.
	for (let i = 0; i < 9; i++) {
		const x = 60 + i * 60 + (i % 2) * 8;
		const y = 70 + sin(frameCount * 0.05 + i) * 10 + (i % 3) * 14;
		heart(x, y, 20 + (i % 3) * 6, i % 2 ? C.rose : C.pink);
	}

	fill(C.blush);
	rect(210, 130, 180, 100, 20); // school walls
	fill(C.pink);
	triangle(195, 134, 405, 134, 300, 84); // roof
	fill(C.white);
	rect(280, 176, 40, 54, 14); // door
	fill(C.butter);
	rect(228, 156, 32, 28, 8);
	rect(340, 156, 32, 28, 8); // windows
	title('You made it to class!', 270, 38);
}

///////////////// Main game play///////////////////
// Scene 3
function drawDrive() {
	const dt = min(deltaTime, 50) / 1000; // now in seconds
	t += dt; // the survival timer

	// speed increases 
	speed = START_SPEED + (t / GOAL) * SPEED_GAIN;
	dashOff = (dashOff + speed * dt) % 60; // scroll the lane dashes (wraps every 60px)

	// car slides lanes 
	carX = lerp(carX, LANES[lane], min(1, dt * 14));

	// hurdles spawn
	sinceSpawn += speed * dt;
	if (sinceSpawn > SPAWN_GAP) {
		sinceSpawn = 0;
		const first = floor(random(3)); // pick a random lane (0, 1 or 2)
		obstacles.push(makeObstacle(first));
		// Sometimes add a second hurdle in a DIFFERENT lane. A lane is always left open.
		// The chance starts at 15% and grows to 30% as time passes.
		if (random() < 0.15 + (t / GOAL) * 0.15) {
			const second = (first + 1 + floor(random(2))) % 3; // always a different lane than "first"
			obstacles.push(makeObstacle(second));
		}
	}
	// move and delete hurdles
	for (const o of obstacles) o.y += speed * dt;
	obstacles = obstacles.filter(o => o.y < 460);

	// Collisions check
	// near misses are forgiven
	for (const o of obstacles) {
		if (abs(o.x - carX) < 32 && abs(o.y - CAR_Y) < 42) {
			crashed = true;
			scene = 2;
			return; // crash -> scene 2
		}
	}

	// Win check
	if (t >= GOAL) {
		scene = 4;
		return;
	} // survived 20 seconds for scene 4

	// Draw everything
	background(C.blush);
	fill(C.rose); // scrolling dots on the grass
	for (let i = 0; i < 6; i++) {
		const sy = ((i * 90 + dashOff * 1.5) % 480) - 40;
		circle(50, sy, 14);
		circle(550, (sy + 120) % 480, 14);
	}
	fill(C.road);
	rect(120, 0, 360, 400); // the road (3 lanes x 120px)
	fill(C.white);
	rect(116, 0, 6, 400);
	rect(478, 0, 6, 400); // road edges
	for (const lx of [240, 360]) { // dashed lines between lanes
		for (let y = -60 + dashOff; y < 400; y += 60) rect(lx - 3, y, 6, 30, 3);
	}
	for (const o of obstacles) drawObstacle(o);
	drawCar(carX, CAR_Y);

	// Progress bar and countdown at the top.
	fill(C.white);
	rect(120, 14, 360, 14, 7);
	fill(C.hot);
	rect(120, 14, max(14, 360 * t / GOAL), 14, 7);
	fill(C.berry);
	textSize(16);
	textStyle(BOLD);
	text(ceil(GOAL - t) + 's to class', 300, 44);
}
////////////////////////////////////

function makeObstacle(l) {
	return {
		x: LANES[l],
		y: -40,
		type: random() < 0.5 ? 0 : 1
	};
}

function drawObstacle(o) {
	if (o.type === 0) { // cone
		fill(C.butter);
		triangle(o.x - 22, o.y + 24, o.x + 22, o.y + 24, o.x, o.y - 26);
		fill(C.white);
		rect(o.x - 14, o.y + 2, 28, 7, 3);
		fill(C.butter);
		rect(o.x - 28, o.y + 20, 56, 10, 5);
	} else { // gift box
		fill(C.lilac);
		rect(o.x - 26, o.y - 22, 52, 46, 10);
		fill(C.white);
		rect(o.x - 5, o.y - 22, 10, 46);
		rect(o.x - 26, o.y - 3, 52, 9); // ribbon
		circle(o.x - 8, o.y - 28, 16);
		circle(o.x + 8, o.y - 28, 16); // bow
	}
}

function drawCar(x, y) {
	fill(C.berry); // four wheels
	rect(x - 30, y - 30, 10, 22, 4);
	rect(x + 20, y - 30, 10, 22, 4);
	rect(x - 30, y + 12, 10, 22, 4);
	rect(x + 20, y + 12, 10, 22, 4);
	fill(C.hot);
	rect(x - 24, y - 40, 48, 80, 18); // body
	fill(C.white);
	rect(x - 17, y - 20, 34, 22, 8); // windshield
	fill(C.rose);
	rect(x - 17, y + 8, 34, 18, 8); // rear window
	fill(C.butter);
	circle(x - 14, y - 38, 9);
	circle(x + 14, y - 38, 9); // headlights
}

// CONTROLS
function mousePressed() {
	window.focus(); // recieve key press
	const list = buttons[scene];
	if (list) {
		// menu stuff
		for (const b of list)
			if (hit(b, mouseX, mouseY)) {
				b.go();
				return false;
			}
	} else if (scene === 3 && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
		// While driving: tap the left half to go left, the right half to go right.
		lane = constrain(lane + (mouseX < width / 2 ? -1 : 1), 0, 2);
		return false;
	}
}

function handleKey(e) {
	if (scene !== 3) return;
	const k = e.key;
	if (k === 'ArrowLeft' || k === 'a' || k === 'A') {
		lane = max(0, lane - 1);
		e.preventDefault(); // stop scroll
	} else if (k === 'ArrowRight' || k === 'd' || k === 'D') {
		lane = min(2, lane + 1);
		e.preventDefault();
	}
}