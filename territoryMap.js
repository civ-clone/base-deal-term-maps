"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.territoryMapOf = void 0;
const TileOwner_1 = require("@civ-clone/core-territory/TileOwner");
/**
 * What `player`'s map of their own territory shows: the tiles that their cities hold, of those they know. None in a game
 *  without territory, or for a player with no map.
 */
const territoryMapOf = (game, player) => {
    const [map] = game.playerWorlds.getBy('player', player);
    return map === undefined
        ? []
        : game.cities
            .getByPlayer(player)
            .flatMap((city) => { var _a; return (_a = (0, TileOwner_1.heldBy)(city)) !== null && _a !== void 0 ? _a : []; })
            .filter((tile) => map.includes(tile));
};
exports.territoryMapOf = territoryMapOf;
exports.default = exports.territoryMapOf;
//# sourceMappingURL=territoryMap.js.map