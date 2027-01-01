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
        : game
            .extension(TileOwner_1.tileOwners)
            .filter((owner) => owner.player() === player && map.includes(owner.tile()))
            .map((owner) => owner.tile());
};
exports.territoryMapOf = territoryMapOf;
exports.default = exports.territoryMapOf;
//# sourceMappingURL=territoryMap.js.map