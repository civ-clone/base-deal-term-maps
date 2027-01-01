import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
import { tileOwners } from '@civ-clone/core-territory/TileOwner';

/** The tiles that `player`'s cities hold: none in a game without territory. */
export const territoryOf = (game: Game, player: Player): Tile[] =>
  game
    .extension(tileOwners)
    .filter((owner) => owner.player() === player)
    .map((owner) => owner.tile());

export default territoryOf;
