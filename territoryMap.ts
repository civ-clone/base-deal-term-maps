import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
import { heldBy } from '@civ-clone/core-territory/TileOwner';

/**
 * What `player`'s map of their own territory shows: the tiles that their cities hold, of those they know. None in a game
 *  without territory, or for a player with no map.
 */
export const territoryMapOf = (game: Game, player: Player): Tile[] => {
  const [map] = game.playerWorlds.getBy('player', player);

  return map === undefined
    ? []
    : game.cities
        .getByPlayer(player)
        .flatMap((city) => heldBy(city) ?? [])
        .filter((tile) => map.includes(tile));
};

export default territoryMapOf;
