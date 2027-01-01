import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import PlayerWorld from '@civ-clone/core-player-world/PlayerWorld';
import Term from '@civ-clone/core-deal/Term';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import MapsTerm from './MapsTerm';
import TerritoryMapTerm from './TerritoryMapTerm';
import Tile from '@civ-clone/core-world/Tile';
import territoryMapOf from './territoryMap';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Maps as terms in `game`: showing one player what another knows, or only what that other holds. */
export const register = (game: Game): void => {
  game.classes.register(MapsTerm, TerritoryMapTerm);

  // None, for a player with no map (`getByPlayer` throws).
  const mapOf = (player: Player): PlayerWorld | undefined =>
      game.playerWorlds.getBy('player', player)[0],
    haveMaps = (...players: Player[]): boolean =>
      players.every((player) => mapOf(player) !== undefined),
    hasTerritoryMap = (from: Player, to: Player): boolean =>
      haveMaps(from, to) && territoryMapOf(game, from).length > 0,
    show = (player: Player, tiles: Tile[]): void => {
      const map = game.playerWorlds.getByPlayer(player);

      map.register(...tiles.filter((tile) => !map.includes(tile)));
    };

  game.rules.register(
    new TermChoices(
      'base-deal-term-maps:choices',
      choosing(MapsTerm),
      new Effect((from: Player, to: Player): Term[] =>
        haveMaps(from, to) ? [new MapsTerm(from, to)] : []
      )
    ),
    new TermValid(
      'base-deal-term-maps:valid',
      termIs(MapsTerm),
      new Effect((term: Term): boolean => haveMaps(term.from(), term.to()))
    ),
    new TermCarriedOut(
      'base-deal-term-maps:carried-out',
      termIs(MapsTerm),
      new Effect((term: Term): void =>
        show(
          term.to(),
          game.playerWorlds
            .getByPlayer(term.from())
            .tiles()
            .map((playerTile) => playerTile.tile())
        )
      )
    ),
    new TermChoices(
      'base-deal-term-maps:territory/choices',
      choosing(TerritoryMapTerm),
      new Effect((from: Player, to: Player): Term[] =>
        hasTerritoryMap(from, to) ? [new TerritoryMapTerm(from, to)] : []
      )
    ),
    new TermValid(
      'base-deal-term-maps:territory/valid',
      termIs(TerritoryMapTerm),
      new Effect((term: Term): boolean =>
        hasTerritoryMap(term.from(), term.to())
      )
    ),
    new TermCarriedOut(
      'base-deal-term-maps:territory/carried-out',
      termIs(TerritoryMapTerm),
      new Effect((term: Term): void =>
        show(term.to(), territoryMapOf(game, term.from()))
      )
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
