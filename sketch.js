
let player;
let platforms = [];

function setup() {
    createCanvas(600, 600);

    player = new Player(300, 450);

    platforms.push(new Platform(275, 550, "normal"));
    platforms.push(new Platform(200, 440, "moving"));
    platforms.push(new Platform(350, 330, "breaking"));
    platforms.push(new Platform(250, 220, "normal"));
    platforms.push(new Platform(150, 110, "moving"));
}

function draw() {
    background(220);

    player.update();

    for (let platform of platforms) {
        platform.update();
        platform.checkCollision(player);
        platform.draw();
    }

    player.draw();

    if (player.y > height) {
        player = new Player(300, 450);

        for (let platform of platforms) {
            platform.broken = false;
        }
    }
}
