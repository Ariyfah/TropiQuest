let tailPhase = 0;

function drawSeal(ctx, x, y, width, height, moving) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(width / 100, height / 50);

    function ellipse(x, y, rx, ry, color, angle = 0) {
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }

    // Tail animation
    if (moving) {
        tailPhase += 0.2;
    }

    let tailAngle = moving ? Math.sin(tailPhase) * 0.4 : 0;

    // Tail
    ctx.save();
    ctx.translate(23, 25);
    ctx.rotate(tailAngle);

    ellipse(-10, -5, 15, 5, "#8c9ba9", 0.45);
    ellipse(-10, 5, 15, 5, "#8c9ba9", -0.45);

    ctx.restore();

    // Body
    ellipse(45, 25, 30, 15, "#aab8c5", -0.12);

    // Belly
    ellipse(49, 30, 25, 9, "#e9edf2");

    // Head
    ellipse(76, 19, 19, 18, "#aab8c5");

    // Flipper
    ellipse(55, 36, 13, 5, "#8797a8", -0.6);

    // Body spots
    ellipse(35, 17, 3, 2, "#8797a8");
    ellipse(46, 14, 4, 2.5, "#8797a8");
    ellipse(56, 20, 3, 2, "#8797a8");

    // Face
    ellipse(85, 25, 12, 8, "#e9edf2");

    // Eyes
    ellipse(78, 15, 3, 4, "#263440");
    ellipse(90, 15, 2.5, 3.5, "#263440");

    // Eye highlights
    ellipse(79, 14, 1, 1, "white");
    ellipse(91, 14, 0.8, 0.8, "white");

    // Nose and cheek
    ellipse(90, 23, 3.5, 2.5, "#263440");
    ellipse(75, 25, 4, 2, "#e8a7ad");

    // Mouth
    ctx.strokeStyle = "#263440";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(90, 25);
    ctx.quadraticCurveTo(89, 32, 84, 27);
    ctx.moveTo(90, 25);
    ctx.quadraticCurveTo(94, 31, 96, 26);
    ctx.stroke();

    ctx.restore();
}