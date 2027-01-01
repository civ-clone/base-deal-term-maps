import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
/** The tiles that `player`'s cities hold: none in a game without territory. */
export declare const territoryOf: (game: Game, player: Player) => Tile[];
export default territoryOf;
