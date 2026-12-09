export type playerCharacterType = {
    name: string;
    level: number;
    stats: {
        body: number;
        mind: number;
        soul: number;
        arcana: number;
        charm: number;
        finesse: number;
        nature: number;
    };
    calculatedStats: {
        // can be modified by player but is auto calculated if not
        speed: number;
        dodge: number;
        shielding: number;

        maxHp: number;
        curHp: number;
        maxStrain: number;
        curStrain: number;

        lockedDiceValues: number[];
    };
    items: Array<string>; // any number of items, auto lookup if short, otherwise its "Name - description" as made by player

    paths: Array<string>; // get two at lvl 1 then one more at lvl 3
    traits: Array<string>; // # of traits per tier, 3,3,2,2,1
    arts: Array<string>; // # of Arts per tier, 5,3,2,2,1

    stories: string;
    description: string;
    notes: string;
    choices: Array<string>; // We only care about the choices you made for stats. Items are changeable and Arts/Traits are just most recent.
};

/**
 * @param player - anything with a level, usually a `playerCharacterType`
 * @returns the number of combat dice (level / 2) + 4
 * @example
 * ```typescript
 * getNumCombatDice({ level: 4 }); // 6
 * ```
 */
export function getNumCombatDice(player: Pick<playerCharacterType, "level">): number {
    return Math.floor(player.level / 2) + 4;
}
