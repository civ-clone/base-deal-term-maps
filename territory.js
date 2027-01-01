"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.territoryOf = void 0;
const TileOwner_1 = require("@civ-clone/core-territory/TileOwner");
/** The tiles that `player`'s cities hold: none in a game without territory. */
const territoryOf = (game, player) => game
    .extension(TileOwner_1.tileOwners)
    .filter((owner) => owner.player() === player)
    .map((owner) => owner.tile());
exports.territoryOf = territoryOf;
exports.default = exports.territoryOf;
//# sourceMappingURL=territory.js.map