import City from '@civ-clone/core-city/City';
import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import MapsTerm from '../MapsTerm';
import Player from '@civ-clone/core-player/Player';
import PlayerWorld from '@civ-clone/core-player-world/PlayerWorld';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import TerritoryMapTerm from '../TerritoryMapTerm';
import { tileOwners } from '@civ-clone/core-territory/TileOwner';
import register from '../registerRules';

// Maps that hold names for tiles: all the term does is copy what one lacks from the other.
const setUp = (...known: string[][]) => {
  const game = new Game(),
    learnt: string[][] = [],
    [a, b] = known.map((tiles) => {
      const player = new Player(game.rules),
        map = Object.assign(Object.create(PlayerWorld.prototype), {
          includes: (tile: string) => tiles.includes(tile),
          player: () => player,
          register: (...more: string[]) => {
            learnt.push(more);
            tiles.push(...more);
          },
          tiles: () => tiles.map((tile) => ({ tile: () => tile })),
        });

      game.playerWorlds.register(map);

      return player;
    });

  register(game);
  game.rules.register(new TermInRules(new Effect((): boolean => true)));

  return { a, b, game, learnt };
};

describe('MapsTerm', (): void => {
  it('shows the other player the tiles it lacks, and its giver nothing', async (): Promise<void> => {
    const ours = ['hill', 'river'],
      theirs = ['river', 'coast'],
      { a, b, game, learnt } = setUp(ours, theirs);

    await carryOut(new Deal(a, b, new MapsTerm(a, b)), game.rules);

    expect(ours).eql(['hill', 'river']);
    expect(theirs).eql(['river', 'coast', 'hill']);
    expect(learnt).eql([['hill']]);
  });

  it('is shared with one from each, neither learning back what it gave', async (): Promise<void> => {
    const { a, b, game, learnt } = setUp(['hill', 'river'], ['river', 'coast']);

    await carryOut(
      new Deal(a, b, new MapsTerm(a, b), new MapsTerm(b, a)),
      game.rules
    );

    expect(learnt).eql([['hill'], ['coast']]);
  });

  it('can’t be given by, or to, a player with no map', (): void => {
    const { a, game } = setUp(['hill'], []),
      stranger = new Player(game.rules);

    [
      [a, stranger],
      [stranger, a],
    ].forEach(([from, to]) => {
      expect(choicesOf(from, to, MapsTerm, game.rules)).eql([]);
      expect(
        checkDeal(new Deal(from, to, new MapsTerm(from, to)), game.rules)!
          .reason
      ).equal('invalid');
    });
  });

  it('is known to a saved game', (): void => {
    expect(setUp([], []).game.classes.get('MapsTerm')).equal(MapsTerm);
  });
});

describe('TerritoryMapTerm', (): void => {
  // `player`'s city holds the tiles of these names.
  const holding = (game: Game, player: Player, ...tiles: string[]): void => {
      // A city as far as the registry that lists it by its player is concerned.
      const city = Object.assign(Object.create(City.prototype), {
        player: () => player,
      });

      game.cities.register(city);

      tiles.forEach((tile) =>
        game.extension(tileOwners).claim(
          // Anything that can be looked up by, and read as the name it is.
          names.get(tile) as any,
          city
        )
      );
    },
    names = new Map(
      ['hill', 'river', 'coast', 'bay'].map((name) => [name, { name }])
    ),
    named = (...tiles: string[]): any[] => tiles.map((tile) => names.get(tile));

  it('shows only the tiles its giver’s cities hold, those the other lacks', async (): Promise<void> => {
    const theirs = named('river'),
      { a, b, game } = setUp(named('hill', 'river', 'coast'), theirs);

    // A bay it holds and has never seen, as in a city it has just taken, isn't on its own map.
    holding(game, a, 'hill', 'river', 'bay');
    holding(game, b, 'coast');

    await carryOut(new Deal(a, b, new TerritoryMapTerm(a, b)), game.rules);

    expect(theirs).eql(named('river', 'hill'));
  });

  it('can’t be given by a player who holds nothing, or to one with no map', (): void => {
    const { a, b, game } = setUp(named('hill'), []),
      stranger = new Player(game.rules);

    holding(game, a, 'hill');

    expect(choicesOf(a, b, TerritoryMapTerm, game.rules).length).equal(1);

    [
      [b, a],
      [a, stranger],
    ].forEach(([from, to]) => {
      expect(choicesOf(from, to, TerritoryMapTerm, game.rules)).eql([]);
      expect(
        checkDeal(
          new Deal(from, to, new TerritoryMapTerm(from, to)),
          game.rules
        )!.reason
      ).equal('invalid');
    });
  });

  it('isn’t there to give in a game without territory, which is left without any', (): void => {
    const { a, b, game } = setUp(named('hill'), []);

    expect(choicesOf(a, b, TerritoryMapTerm, game.rules)).eql([]);
    expect(game.madeExtensions().map(([{ name }]) => name)).not.include(
      tileOwners.name
    );
  });

  it('is known to a saved game', (): void => {
    expect(setUp([], []).game.classes.get('TerritoryMapTerm')).equal(
      TerritoryMapTerm
    );
  });
});
