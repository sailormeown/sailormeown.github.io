function setup() {
	let cnv = createCanvas(windowWidth, windowHeight);
    cnv.parent('p5canvas');
}

function draw() {
	//background(209, 65, 144);

    noFill();
    stroke("black");
    rect(mouseX, mouseY, 50, 30);
}