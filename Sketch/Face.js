let responsiveDia = 20

function setup() {
	createCanvas(400, 400).parent('sketch-container');
	background(209, 65, 144);
}

function draw() {

	background(209, 65, 144);
	responsiveDia = map(mouseX, 0, width, 5, 35);
	//responsiveDia = mouseX

	//BUNNY
	push()
	noStroke()
	fill(255, 186, 224)
	circle(200, 250, 150)

	fill(212, 89, 120)
	circle(200, 250, 10)
	pop()

	// BOW TIE
	push()
	noStroke()
	fill(215, 130, 255)

	ellipse(185, 333, 35, 25)
	ellipse(215, 333, 35, 25)
	circle(200, 333, 12)

	pop()

	// BUNNY MOUTH
	push()
	noFill()
	stroke(212, 89, 120)
	strokeWeight(3)

	// Mouth
	let smile = map(responsiveDia, 5, 18, 0, 8)
	arc(193, 260, 14, 10 + smile, 0, PI)
	arc(207, 260, 14, 10 + smile, 0, PI)

	pop()

	//Bunny eyes
	push()
	noStroke()
	fill(255, 255, 255)
	ellipse(166, 233, 20, 30)
	ellipse(235, 233, 20, 30)

	fill(0, 0, 0)
	ellipse(166, 233, 10, 20)
	ellipse(235, 233, 10, 20)

	pop()

	//star
	push()
	fill(255, 220, 50)
	noStroke()

	star(166, 233, responsiveDia, responsiveDia / 2, 5)
	star(235, 233, responsiveDia, responsiveDia / 2, 5)

	pop()

	push()
	//bunny ear 1
	beginShape()
	noStroke()
	fill(255, 186, 224)

	splineVertex(147, 198)
	splineVertex(119, 98)
	splineVertex(164, 98)
	splineVertex(177, 183)

	endShape(CLOSE)

	beginShape()
	noStroke()
	fill(255, 186, 224)

	splineVertex(205, 187)
	splineVertex(226, 98)
	splineVertex(266, 98)
	splineVertex(240, 197)

	endShape(CLOSE)

	pop()

}

//Star function for eyes

function star(x, y, radius1, radius2, npoints) {
	let angle = TWO_PI / npoints;
	let halfAngle = angle / 2.0;

	beginShape();

	for (let a = 0; a < TWO_PI; a += angle) {
		let sx = x + cos(a) * radius1;
		let sy = y + sin(a) * radius1;
		vertex(sx, sy);

		sx = x + cos(a + halfAngle) * radius2;
		sy = y + sin(a + halfAngle) * radius2;
		vertex(sx, sy);
	}

	endShape(CLOSE);
}