let img

async function setup() {
	createCanvas(600, 600).parent('sketch-container');

	img = await loadImage("../Images/Document2.png")

	noFill()
	strokeWeight(10)
}

function draw() {
	background(255);

	image(img, 0, 0, width, height);

	let move = frameCount % 20;

	for (let i = 0; i < 16; i++) { 
		for (let j = 0; j < 2; j++) {
			if (j === 0) {
				stroke(0);
			} else {
				stroke(255);
			}
			circle(258, 175, (i * 20 + j * 10 + move) );
		}
	}

	image(img, 0, 0, width, height);
}