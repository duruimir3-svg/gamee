
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 40;
        this.speed = 4;
        this.velocityY = -12;
        this.gravity = 0.4;
        this.jumpForce = -12;
        this.direction = "right";
    }

    update() {
        // Move left
        if (keyIsDown(65) || keyIsDown(LEFT_ARROW)) {
            this.x -= this.speed;
            this.direction = "left";
        }

        // Move right
        if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) {
            this.x += this.speed;
            this.direction = "right";
        }

        // Gravity
        this.velocityY += this.gravity;
        this.y += this.velocityY;

        // Screen wrap
        if (this.x > width) {
            this.x = -this.size;
        }

        if (this.x < -this.size) {
            this.x = width;
        }
    }

    jump() {
        this.velocityY = this.jumpForce;
    }

    draw() {
        push();
        translate(this.x, this.y);

        if (this.direction === "left") {
            translate(this.size, 0);
            scale(-1, 1);
        }

        // Tail
        stroke("#E88A27");
        strokeWeight(4);
        noFill();
        arc(9, 28, 17, 15, HALF_PI, PI + HALF_PI);

        noStroke();

        // Body
        fill("#F5A13C");
        ellipse(21, 29, 25, 18);

        // Paws
        fill("#FFB751");
        ellipse(13, 36, 10, 8);
        ellipse(28, 36, 10, 8);

        // Ears
        fill("#E88A27");
        circle(10, 8, 12);
        circle(30, 8, 12);

        fill("#F6C4A3");
        circle(10, 8, 6);
        circle(30, 8, 6);

        // Head
        fill("#FFA536");
        ellipse(20, 18, 35, 29);

        // Stripes
        fill("#4A3024");
        triangle(13, 5, 17, 5, 16, 13);
        triangle(22, 5, 27, 6, 24, 13);
        triangle(4, 13, 12, 17, 4, 19);
        triangle(36, 13, 28, 17, 36, 19);

        // Mouth
        fill("#FFF1D7");
        ellipse(20, 24, 23, 14);

        // Eyes
        fill("#30241E");
        circle(12, 17, 5);
        circle(28, 17, 5);

        fill(255);
        circle(13, 16, 2);
        circle(29, 16, 2);

        // Nose
        fill("#63392D");
        triangle(16, 21, 24, 21, 20, 25);

        // Smile
        stroke("#63392D");
        strokeWeight(1);
        noFill();
        arc(17, 25, 6, 5, 0, PI);
        arc(23, 25, 6, 5, 0, PI);

        pop();
    }
}

