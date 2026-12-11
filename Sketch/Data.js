// My book farm

// this is my genre + rating + icon
const genres = [
	["Fantasy", [19, 6, 4, 4, 2, 9]], // 1.png
	["YA Fantasy", [3, 2, 2, 0, 2, 3]], // 2.png
	["Mystery & Thriller", [5, 8, 3, 1, 1, 1]], // 3.png
	["Horror & Gothic", [1, 2, 3, 1, 0, 2]], // 4.png
	["Sci-Fi & Dystopian", [3, 0, 1, 0, 1, 4]], // 5.png
	["Classic & Literary Fiction", [3, 4, 2, 1, 0, 4]], // 6.png
	["Romance & Contemporary YA", [0, 0, 2, 1, 1, 4]], // 7.png
	["Historical Fiction & Myth Retellings", [2, 0, 0, 0, 1, 0]], // 8.png
	["Children's Classics", [5, 5, 2, 0, 0, 0]], // 9.png
	["Drama", [0, 1, 0, 1, 0, 0]], // 10.png
	["Self-Help & Productivity", [3, 1, 1, 1, 1, 4]], // 11.png
	["Psychology & Social Science", [0, 0, 0, 0, 0, 2]], // 12.png
	["Essays, Philosophy & Nature Writing", [0, 1, 0, 0, 0, 3]], // 13.png
	["Memoir & Biography", [1, 0, 1, 0, 0, 0]], // 14.png
	["Art & Design", [0, 0, 0, 0, 0, 7]], // 15.png
	["Graphic Novels & Manga", [1, 0, 0, 0, 0, 1]], // 16.png
];

//ratings
const labels = ["5 stars", "4 stars", "3 stars", "2 stars", "1 star", "Unrated"];

// these are my icons, I had 16 of them!
let icons = [];

let img;

///////////////////////////////
// draw an icon inside a sxs box without stretching it
function drawIcon(img, x, y, size) {
	const s = min(size / img.width, size / img.height);
	const w = img.width * s;
	const h = img.height * s;
	image(img, x + (size - w) / 2, y + (size - h) / 2, w, h);
}

///////////////////////////////
async function setup() {
	createCanvas(600, 600).parent('sketch-container');
	noSmooth();
	noLoop();

	// loads image file, I gave the icons simple number as names for ease
	for (let i = 1; i <= genres.length; i++) {
		icons.push(await loadImage("../Images/fruits/" + i + ".png"));
	}

	// background image of stardew valley
	img = await loadImage("../Images/bg.webp")
}

///////////////////////////////
function draw() {
	background("#f2efe9");
	textAlign(LEFT, CENTER);
	textSize(12);

	image(img, 0, 0, width, height);

	// rating groups: 3 across, 2 down
	for (let r = 0; r < 6; r++) {
		const x = 24 + (r % 3) * 190;
		const y = r < 3 ? 50 : 230;

		// add labels 
		noStroke();
		fill(30);
		text(labels[r], x, y - 12);

		// icons drawn genre x amount x icon
		let i = 0;
		genres.forEach((g, n) => {
			for (let k = 0; k < g[1][r]; k++) {
				drawIcon(icons[n], x + (i % 7) * 22, y + floor(i / 7) * 22, 20);
				i++;
			}
		});
	}

	// bottom text list
	genres.forEach((g, n) => {
		const x = 24 + floor(n / 8) * 280;
		const y = 415 + (n % 8) * 21;
		drawIcon(icons[n], x, y - 8, 16);
		noStroke();
		fill(30);
		text(g[0] + " (" + g[1].reduce((a, b) => a + b) + ")", x + 24, y);
	});
}