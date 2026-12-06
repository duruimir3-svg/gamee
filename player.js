
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 4;
        this.size = 30;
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

        // Apply gravity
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

    // Automatic jump
    jump() {
        this.velocityY = this.jumpForce;
    }

    draw() {
        fill(255, 0, 0);
        rect(this.x, this.y, this.size);
    }
}
