import { PlusIcon } from "@heroicons/react/24/outline";
import StatChoicePart from "../Parts/StatChoicePart";
import { changeItemInArray } from "../../../../util/creatureHelpers";
import { useState, useEffect } from "react";
import Popup from "../../../ui/Popups/Popup";
import { Switch } from "@headlessui/react";
import { playerCharacterType } from "../../../../types/playerCharacterType";
import { Button } from "../../../ui/Button/Button";
import { cn } from "../../../../styling/utilites";
import ArtCard from "../../../SpellsPages/SpellCardStuff/artCard";
import TraitCard from "../../../TraitsPages/TraitCardStuff/traitCard";
import { Trait, Spell } from "../../../../client";
import { useSpells } from "../../../../hooks/useSpells";
import { useTraits } from "../../../../hooks/useTraits";
import SwapPopupPart from "../Parts/SwapPopupPart";

type statline = "" | "body" | "mind" | "soul" | "arcana" | "charm" | "finesse" | "nature";

type Props = {
    player: playerCharacterType;
    setPlayer: (player: playerCharacterType) => void;
    // chosenStats: Array<string>;
    // setChosenStats: (list: Array<statline>) => void;
    // playerLevel: number;
    showLevelUp: boolean;
    setShowLevelUp: (eah: boolean) => void;
};

export default function LevelUp({
    player,
    setPlayer,
    // chosenStats,
    // setChosenStats,
    // playerLevel,
    showLevelUp,
    setShowLevelUp,
}: Props) {
    const { allTraits } = useTraits();
    const { allSpells } = useSpells();

    const [tempPlayer, setTempPlayer] = useState(player);

    const [chosenStats, setChosenStats] = useState(player.choices);
    const [chosenTraits, setChosenTraits] = useState<Array<Trait>>(Array<Trait>(player.traits.length + 1));
    const [chosenArts, setChosenArts] = useState<Array<Spell>>(Array<Spell>(player.arts.length + 1));

    const [showEditTraits, setShowEditTraits] = useState(false);
    const [showEditArts, setShowEditArts] = useState(false);

    const [picking, setPicking] = useState(0);
    const [pickingLook, setPickingLook] = useState<Array<Trait | Spell>>([]);

    // reload the current player when you open the modal
    useEffect(() => {
        if (!showLevelUp) return;
        setTempPlayer({
            ...player,
            traits: [...player.traits],
            arts: [...player.arts],
            choices: [...player.choices],
        });
        setChosenStats([...player.choices]);
        setChosenTraits(Array<Trait>(player.traits.length + 1));
        setChosenArts(Array<Spell>(player.arts.length + 1));
    }, [showLevelUp, player]);

    useEffect(() => {
        // if (!chosenStats) {
        //     setPlayer({
        //         ...player,
        //         choices: chosenStats,
        //     });
        // }
        if (chosenStats) {
            console.log("huh?");
        }
    }, [chosenStats]);

    // Every lvl -> trait and art at current tier
    // Even -> combat dice
    // Odd -> stat increase

    // lvl 3 is extra path

    return (
        <>
            <SwapPopupPart
                player={tempPlayer}
                setPlayer={setTempPlayer}
                isOpen={showEditTraits}
                setIsOpen={setShowEditTraits}
                displayedList={pickingLook}
                chosenList={chosenTraits}
                setChosenList={setChosenTraits}
                type={"Trait"}
                location={picking}
            />

            <SwapPopupPart
                player={tempPlayer}
                setPlayer={setTempPlayer}
                isOpen={showEditArts}
                setIsOpen={setShowEditArts}
                displayedList={pickingLook}
                chosenList={chosenArts}
                setChosenList={setChosenArts}
                type={"Art"}
                location={picking}
            />

            <Popup
                displayedContentName="Level Up"
                isOpen={showLevelUp}
                setIsOpen={setShowLevelUp}
                isSmol={false}
                displayedContent={
                    <>
                        {chosenStats && tempPlayer && (
                            <>
                                {/* Combat dice increase on Even lvls only */}
                                {tempPlayer.level % 2 == 0 && (
                                    <div className="center m-2 flex flex-col rounded-md bg-dark-300 p-2">
                                        <h2 className="mt-0">{`Combat Dice Increase: ${Math.floor(tempPlayer.level / 2) + 4} -> ${Math.floor((tempPlayer.level + 1) / 2) + 4}`}</h2>
                                    </div>
                                )}

                                {/* Statup on odd lvls only */}
                                {tempPlayer.level % 2 == 1 && (
                                    <div className="m-4 items-center justify-center rounded-md border-2 border-solid border-body-700/20 bg-dark-400">
                                        <h1 className="m-2 rounded-md bg-dark-300 p-2">Main-stats</h1>
                                        <StatChoicePart
                                            chosenStats={chosenStats}
                                            setChosenStats={setChosenStats}
                                            mainOrSub={"main"}
                                            headerLine={<>Pick a Main-stat to increase by 1.</>}
                                            startIndex={Math.floor(tempPlayer.level / 2) + 5} //0-5 is for lvl 1, lvl 2 starts at 6
                                        />
                                        {/* Strength */}
                                        <StatChoicePart
                                            chosenStats={chosenStats}
                                            setChosenStats={setChosenStats}
                                            mainOrSub={"sub"}
                                            headerLine={
                                                <>
                                                    Pick your character's <strong>Strength</strong>. They will have +1
                                                    in this stat.
                                                </>
                                            }
                                            startIndex={Math.floor(tempPlayer.level / 2) + 6} // sub stats are only odd values.
                                        />
                                    </div>
                                )}

                                {/* Traits */}
                                <div className="center m-2 flex flex-col rounded-md bg-dark-300 p-2">
                                    <h2 className="mt-0">Traits</h2>

                                    {tempPlayer.traits.map((trait: string, id: number) => {
                                        return (
                                            <div key={id}>
                                                <TraitCard
                                                    _trait={
                                                        allTraits.filter((t) => {
                                                            // if (tempPlayer.traits.includes(t.name)) console.log(t.name);
                                                            return t.name == trait;
                                                        })[0]
                                                    }
                                                    static={false}
                                                    action={{
                                                        label: "Swap",
                                                        variant: "arcana",
                                                        onClick: () => {
                                                            const lookingTraits = allTraits.filter((trait) => {
                                                                let hasPath = false;
                                                                const tier = Math.round(0.39 * id + 0.5).toString(); // (1,1,1,2,2,2,3,3,4,4,5)
                                                                tempPlayer.paths.forEach((path) => {
                                                                    // Not already picked, and has the req path.
                                                                    hasPath =
                                                                        !tempPlayer.traits.includes(
                                                                            trait.name.toLowerCase()
                                                                        ) &&
                                                                        (hasPath ||
                                                                            trait.req
                                                                                ?.toString()
                                                                                .includes(
                                                                                    path.toLowerCase() + " " + tier
                                                                                ));
                                                                });
                                                                return hasPath;
                                                            });
                                                            setPickingLook(lookingTraits);
                                                            setPicking(id);
                                                            setShowEditTraits(true);
                                                        },
                                                    }}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Arts */}
                                <div className="m-2 grid grid-cols-2 rounded-md bg-dark-300 p-2">
                                    <h2 className="center mt-0 flex">Arts</h2>
                                    <div className="m-2 rounded-md bg-soul p-2 text-lg font-bold md:text-xl">
                                        Strain {tempPlayer.calculatedStats.curStrain} /{" "}
                                        {tempPlayer.calculatedStats.maxStrain}
                                    </div>
                                    <div className="col-span-2 flex flex-col gap-2">
                                        {tempPlayer.arts.map((art: string, id: number) => {
                                            return (
                                                <ArtCard
                                                    key={id}
                                                    _spell={
                                                        allSpells.filter((a) => {
                                                            return art == a.name;
                                                        })[0]
                                                    }
                                                    _className="m-0"
                                                    action={{
                                                        label: "Swap",
                                                        variant: "arcana",
                                                        onClick: () => {
                                                            const lookingArts = allSpells.filter((spell) => {
                                                                let hasPath = false;
                                                                const exses = tempPlayer.traits.includes(
                                                                    "magical knowledge"
                                                                )
                                                                    ? -5
                                                                    : -3;
                                                                const tier = Math.max(
                                                                    1,
                                                                    Math.round(0.39 * (id + exses) + 0.5)
                                                                ); // (1,1,1,2,2,2,3,3,4,4,5)

                                                                // Not already picked, and has the req path.
                                                                hasPath = !tempPlayer.arts.includes(
                                                                    spell.name.toLowerCase()
                                                                );
                                                                hasPath = hasPath && spell.level <= tier;
                                                                hasPath =
                                                                    hasPath &&
                                                                    tempPlayer.paths.includes(spell.stat.toLowerCase());

                                                                return hasPath;
                                                            });
                                                            console.log(lookingArts);
                                                            setPickingLook(lookingArts);
                                                            setPicking(id);
                                                            setShowEditArts(true);
                                                        },
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                                <Button
                                    variant={"nature"}
                                    className={cn("m-1")}
                                    onClick={() => {
                                        setPlayer({ ...tempPlayer, level: tempPlayer.level + 1, choices: chosenStats });
                                        setShowLevelUp(false);
                                    }}
                                >
                                    Save
                                </Button>
                            </>
                        )}
                    </>
                }
            />
        </>
    );
}
