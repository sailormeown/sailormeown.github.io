// Horror Time: see documentation for details

let bg
let wallpaperr
let texture
let duration
let startTime

async function setup() {
	createCanvas(600, 600).parent('sketch-container');
	background(100);
	noStroke()
	wallpaperr = await loadImage("../Images/wallpaperr.webp")
	bg = await loadImage("../Images/bg.png");
	texture = await loadImage("../Images/texture.jpg")

	duration = random(500, 8000)
	startTime = millis()
}

function draw() {
	image(wallpaperr, 0, 0, width, height);
	image(bg, 0, 0, width, height)

	let timePassed = millis() - startTime
	let progress = constrain (timePassed / duration, 0, 1)
	let s = lerp(0.05, 2, progress)

	horrorCharacter(s)

	blendMode(OVERLAY)
	tint(255, 100)
	image(texture, 0, 0, width, height)
	blendMode(BLEND)
	noTint()
}

function horrorCharacter(s) {

	push()
	translate(320, 300)
	scale(s)
	translate(-320, -300)
	//Character
	//hair
	fill(30);
	rect(240, 143, 160, 180);
	rect(220, 163, 200, 160);
	rect(240, 263, 140, 160);

	//head 
	fill(0);
	rect(260, 123, 120, 20);
	rect(240, 143, 20, 20);
	rect(380, 143, 20, 20);

	//left side
	rect(220, 163, 20, 60);
	rect(200, 223, 20, 40);

	//right side
	rect(400, 163, 20, 80);
	rect(420, 243, 20, 80);
	rect(400, 263, 20, 40);

	//legs
	rect(240, 323, 60, 100);
	rect(340, 343, 40, 80);

	//white
	fill(255);
	rect(220, 223, 20, 40);
	rect(360, 203, 20, 40);
	rect(340, 283, 20, 20);

	//lower
	fill(190);
	rect(240, 423, 180, 57);
	rect(200, 343, 40, 80);
	rect(420, 343, 20, 80);
	rect(380,320, 50, 120)

	//shadows
	fill(160);
	rect(200, 343, 40, 20);
	rect(420, 343, 20, 20);

	//feet
	fill(255);
	rect(200, 363, 40, 60);
	rect(420, 363, 20, 60);
	pop()
}