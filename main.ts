/**
 * Functions are mapped to blocks using various macros
 * in comments starting with %. The most important macro
 * is "block", and it specifies that a block should be
 * generated for an **exported** function.
 */

namespace sprites {
    /**
     * Calculates the exact distance between two sprites
     * @param a the first sprite
     * @param b the second sprite
     */
    //% block="distance between $a and $b"
    //% a.shadow=variables_get
    //% b.shadow=variables_get
    //% group="Vectors"
    //% weight=100
    export function distanceBetweenSprites(a: Sprite, b: Sprite): number {
        if (!a || !b) return 0;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Calculates the distance squared between two sprites (better for performance/rapid checking)
     */
    //% block="distance squared between $a and $b"
    //% a.shadow=variables_get
    //% b.shadow=variables_get
    //% group="Vectors"
    //% weight=90
    export function distanceSquaredBetweenSprites(a: Sprite, b: Sprite): number {
        if (!a || !b) return 0;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        return (dx * dx + dy * dy);
    }

    /**
     * Raycast Line of Sight: Checks if the path between A and B is blocked by a Tilemap Wall.
     */
    //% block="clear line of sight from $a to $b"
    //% a.shadow=variables_get
    //% b.shadow=variables_get
    //% group="Vectors"
    //% weight=55
    export function clearLineOfSight(a: Sprite, b: Sprite): boolean {
        if (!a || !b) return false;

        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // Step size of 4 pixels to prevent skipping over 16x16 tiles
        let steps = Math.ceil(dist / 4);
        if (steps === 0) return true;

        let stepX = dx / steps;
        let stepY = dy / steps;

        let cx = a.x;
        let cy = a.y;

        // Cast the ray step-by-step and check for walls
        for (let i = 0; i <= steps; i++) {
            let col = Math.idiv(cx, 16);
            let row = Math.idiv(cy, 16);

            if (tiles.tileAtLocationIsWall(tiles.getTileLocation(col, row))) {
                return false; // Ray hit a wall
            }
            cx += stepX;
            cy += stepY;
        }
        return true;
    }
}