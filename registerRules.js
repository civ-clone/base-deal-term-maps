"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const TermCarriedOut_1 = require("@civ-clone/core-deal/Rules/TermCarriedOut");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const MapsTerm_1 = require("./MapsTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Maps as a term in `game`: showing one player what another knows. */
const register = (game) => {
    game.classes.register(MapsTerm_1.default);
    // None, for a player with no map (`getByPlayer` throws).
    const mapOf = (player) => game.playerWorlds.getBy('player', player)[0], haveMaps = (...players) => players.every((player) => mapOf(player) !== undefined);
    game.rules.register(new TermChoices_1.default('base-deal-term-maps:choices', (0, criteria_1.choosing)(MapsTerm_1.default), new Effect_1.default((from, to) => haveMaps(from, to) ? [new MapsTerm_1.default(from, to)] : [])), new TermValid_1.default('base-deal-term-maps:valid', (0, criteria_1.termIs)(MapsTerm_1.default), new Effect_1.default((term) => haveMaps(term.from(), term.to()))), new TermCarriedOut_1.default('base-deal-term-maps:carried-out', (0, criteria_1.termIs)(MapsTerm_1.default), new Effect_1.default((term) => {
        const map = game.playerWorlds.getByPlayer(term.to());
        map.register(...game.playerWorlds
            .getByPlayer(term.from())
            .tiles()
            .map((playerTile) => playerTile.tile())
            .filter((tile) => !map.includes(tile)));
    })));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map