// containing clothes
const items = [{
		id: 'pants1',
		type: 'bottom',
		label: 'Pants 1',
		x: 40,
		y: 60,
		w: 100,
		h: 70,
		shade: 110
	},
	{
		id: 'pants2',
		type: 'bottom',
		label: 'Pants 2',
		x: 40,
		y: 160,
		w: 100,
		h: 70,
		shade: 70
	},
	// T-shirts + dress (right side)
	{
		id: 'shirt1',
		type: 'top',
		label: 'T-Shirt 1',
		x: 460,
		y: 30,
		w: 100,
		h: 70,
		shade: 150
	},
	{
		id: 'shirt2',
		type: 'top',
		label: 'T-Shirt 2',
		x: 460,
		y: 125,
		w: 100,
		h: 70,
		shade: 190
	},
	{
		id: 'dress',
		type: 'dress',
		label: 'Dress',
		x: 460,
		y: 220,
		w: 100,
		h: 90,
		shade: 130
	},
]

let worn = {
	top: 'shirt1',
	bottom: 'pants1',
	dress: null
}

function setup() {
	createCanvas(600, 400).parent('sketch-container');
	textAlign(CENTER, CENTER);
	textSize(14);
}

function draw() {
	background(230);

	noStroke();
	fill(215);
	rect(20, 20, 140, 360);
	rect(440, 20, 140, 360);

	fill(60);
	text('Bottoms', 90, 40);

	drawItems();
	drawCharacter();
}

function drawItems() {
	for (const it of items) {
		const equipped = isWorn(it.id);
		stroke(equipped ? 0 : 90);
		strokeWeight(equipped ? 3 : 1);
		fill(it.shade);
		rect(it.x, it.y, it.w, it.h);
		noStroke();
		fill(it.shade > 120 ? 20 : 255);
		text(it.label, it.x + it.w / 2, it.y + it.h / 2);
	}
}

function drawCharacter() {

	const cx = 300; // constant x
	stroke(80);
	strokeWeight(1);
	fill(185);

	// Head
	ellipse(cx, 95, 50, 50);
	// Neck
	rect(cx - 8, 118, 16, 12);
	// Arms
	rect(cx - 55, 135, 15, 80);
	rect(cx + 40, 135, 15, 80);
	// Torso
	rect(cx - 30, 130, 60, 95);
	// Legs
	rect(cx - 30, 225, 28, 110);
	rect(cx + 2, 225, 28, 110);
	// Feet
	rect(cx - 34, 335, 32, 12);
	rect(cx + 2, 335, 32, 12);

	// Clothes drawn on top
	if (worn.dress) {
		const d = findItem(worn.dress);
		fill(d.shade);
		stroke(40);
		rect(cx - 36, 130, 72, 150); // dress body
	} else {
		if (worn.bottom) {
			const b = findItem(worn.bottom);
			fill(b.shade);
			stroke(40);
			rect(cx - 32, 215, 32, 105); // left leg
			rect(cx, 215, 32, 105); // right leg
			rect(cx - 32, 215, 64, 20); // waist
		}
		if (worn.top) {
			const t = findItem(worn.top);
			fill(t.shade);
			stroke(40);
			rect(cx - 34, 130, 68, 90); // shirt body
			rect(cx - 58, 135, 20, 28); // left sleeve
			rect(cx + 38, 135, 20, 28); // right sleeve
		}
	}
}

//Interaction
function mousePressed() {
	for (const it of items) {
		if (mouseX >= it.x && mouseX <= it.x + it.w &&
			mouseY >= it.y && mouseY <= it.y + it.h) {
			wear(it);
			return;
		}
	}
}

function wear(it) {
	if (it.type === 'dress') {
		worn.dress = it.id;
		worn.top = null;
		worn.bottom = null;
	} else {
		worn.dress = null;
		worn[it.type] = it.id;
		
		if (it.type === 'top' && !worn.bottom) worn.bottom = 'pants1';
		if (it.type === 'bottom' && !worn.top) worn.top = 'shirt1';
	}
}

function isWorn(id) {
	return worn.top === id || worn.bottom === id || worn.dress === id;
}

function findItem(id) {
	return items.find(i => i.id === id);
}