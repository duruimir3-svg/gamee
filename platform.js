
class Platform {
    constructor(x, y, type = "normal") {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 12;
        this.type = type;
        this.speed = 2;
        this.broken = false;
    }

    update() {
        // Moving platform
        if (this.type === "moving") {
            this.x += this.speed;

            if (this.x <= 0 || this.x + this.w >= width) {
                this.speed *= -1;
                this.x = constrain(this.x, 0, width - this.w);
            }
        }
    }

    checkCollision(player) {
        // Ignore broken platforms
        if (this.broken) {
            return false;
        }

        // Check if the player lands on the platform
        if (
            player.velocityY > 0 &&
            player.x + player.size > this.x &&
            player.x < this.x + this.w &&
            player.y + player.size >= this.y &&
            player.y + player.size - player.velocityY <= this.y
        ) {
            player.y = this.y - player.size;
            player.jump();

            // Break the platform after landing
            if (this.type === "breaking") {
                this.broken = true;
            }

            return true;
        }

        return false;
    }

    draw() {
        // Hide broken platforms
        if (this.broken) {
            return;
        }

        // Normal platform
        if (this.type === "normal") {
            fill(0, 200, 0);
        }

        // Moving platform
        else if (this.type === "moving") {
            fill(0, 100, 255);
        }

        // Breaking platform
        else if (this.type === "breaking") {
            fill(180, 100, 50);
        }

        rect(this.x, this.y, this.w, this.h, 5);
    }
}

