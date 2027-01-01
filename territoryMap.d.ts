import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
/**
 * What `player`'s map of their own territory shows: the tiles that their cities hold, of those they know. None in a game
 *  without territory, or for a player with no map.
 */
export declare const territoryMapOf: (game: Game, player: Player) => Tile[];
export default territoryMapOf;
