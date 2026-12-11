function setup() {
	createCanvas(400, 600).parent('sketch-container');
	background(100);
}

function draw() {

	drawHead()
	drawEye(180)
	drawEye(220)
	drawBlush(170)
	drawBlush(230)
	drawLegs()
	drawHand(100)
	drawHand(300)
	drawTorse()
	drawTail()

}

function drawHead() {
	//head
	push()
	noStroke()
	rectMode(CENTER)
	fill(232, 130, 255)
	rect(200, 150, 100, 100)
	//horns
	triangle(150, 100, 190, 100, 164, 60)
	triangle(210, 100, 250, 100, 234, 60)
	pop()
}

function drawTorse() {
	//Torso
	push()
	noStroke()
	// rat body
	rectMode(CENTER)
	fill(245, 206, 66)
	rect(200, 300, 150, 200)
	//rat arm
	rect(100, 250, 50, 130)
	rect(300, 250, 50, 130)
	pop()
}

function drawLegs() {
	//legs
	push()
	//lizard legs
	ellipse(200, 400, 150, 80)
	pop()

	line(245, 432, 278, 494)
	line(169, 438, 142, 494)
}

function drawEye(x) {
	push()
	noStroke()
	fill(240, 159, 29)
	ellipse(x, 130, 20, 20)
	fill(232, 130, 255)
	ellipse(x, 135, 20, 20)
	pop()
}

function drawBlush(x) {
	push()
	noStroke()
	fill(255, 128, 221)
	ellipse(x, 152, 30, 30)
	pop()
}

function drawTail() {
	beginShape()
	vertex(276, 379)
	vertex(350, 416)
	vertex(275, 406)
	endShape()
}

function drawHand(x) {
	push()
	noStroke()
	fill(219, 195, 213)
	ellipse(x, 320, 40, 30)
	ellipse(x, 340, 10, 30)
	ellipse(x + 10, 330, 10, 30)
	ellipse(x - 10, 330, 10, 30)
	pop()
}