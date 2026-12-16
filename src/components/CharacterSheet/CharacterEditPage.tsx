import { useState, useEffect } from "react";
import { Link, useBlocker, useParams } from "react-router-dom";
import { playerCharacterType } from "../../types/playerCharacterType";
import { Spell, Trait } from "../../client";
import { Button } from "../ui/Button/Button";
import Popup from "../ui/Popups/Popup";
import EditStats from "./CharacterBuilder/EditAndLevelupBits/EditStats";
import toast from "react-hot-toast";
import { useSpells } from "../../hooks/useSpells";
import { useTraits } from "../../hooks/useTraits";
import { capitalize, titleCase } from "../../util/textFormatting";
import Statblock from "../CreaturesPages/Parts/StatblockPart";
import ArtCard from "../SpellsPages/SpellCardStuff/artCard";
import TraitCard from "../TraitsPages/TraitCardStuff/traitCard";
import SwapPopupPart from "./CharacterBuilder/Parts/SwapPopupPart";
import path from "node:path";
import { PlusIcon } from "@heroicons/react/24/outline";
import pathJson from "../../assets/OfflineJsons/paths.json";
import PathGrabber from "./CharacterBuilder/EditAndLevelupBits/PathGrabber";

type statline = "" | "body" | "mind" | "soul" | "arcana" | "charm" | "finesse" | "nature";

const blankPC: playerCharacterType = {
    name: "all",
    level: 1,
    stats: {
        body: 0,
        mind: 0,
        soul: 0,
        arcana: 0,
        charm: 0,
        finesse: 0,
        nature: 0,
    },
    calculatedStats: {
        // can be modified by player but is auto calculated if not
        speed: 6,
        dodge: 0,
        shielding: 0,

        maxHp: 0,
        curHp: 0,
        maxStrain: 0,
        curStrain: 0,

        lockedDiceValues: [0],
    },
    items: ["$ - 1 bag", "bandage"], // any number of items, auto lookup if short, otherwise its "Name - description" as made by player

    paths: ["", "", "🔒 Locked until Lvl 3 🔒"], // get two at lvl 1 then one more at lvl 3
    traits: ["", ""], // # of traits per tier, 3,3,2,2,1
    arts: ["", "", "", ""], // # of Arts per tier, 5,3,2,2,1

    stories: "",
    description: "",
    notes: "",
    choices: [],
};

export default function CharacterEditPage() {
    const { allTraits } = useTraits();
    const { allSpells } = useSpells();

    // const [curCreature, setCurCreature] = useState<Creature>( displayedCreature );
    const [player, setPlayer] = useState<playerCharacterType>(blankPC);

    const [showEditStats, setShowEditStats] = useState(false);
    const [showEditTraits, setShowEditTraits] = useState(false);
    const [showEditArts, setShowEditArts] = useState(false);
    const [showPaths, setShowPaths] = useState(false);

    const [chosenTraits, setChosenTraits] = useState<Array<Trait>>(Array<Trait>(player.traits.length));
    const [chosenArts, setChosenArts] = useState<Array<Spell>>(Array<Spell>(player.arts.length));

    const [picking, setPicking] = useState(0);
    const [pickingLook, setPickingLook] = useState<Array<Trait | Spell>>([]);

    const [chosenStats, setChosenStats] = useState<Array<statline>>([
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
    ]); // bms -> bms -> strength -> flaw

    // we do this as a failsafe in case something is given that doesent exist
    const { character } = useParams();
    useEffect(() => {
        // console.log(example);
        // setCurCharacter();
        const pc = window.localStorage.getItem(`${character?.toLowerCase()}`);
        // console.log(JSON.parse(pc),`character-${character?.toLowerCase()}`);

        if (pc) {
            const parsed: playerCharacterType = JSON.parse(pc);
            setPlayer(parsed);
            if (parsed.choices?.length) setChosenStats(parsed.choices as Array<statline>);
            // console.log(JSON.parse(pc),`huh?`);
        } else {
            setPlayer(blankPC);
        }

        // console.log(player);
    }, [character]);

    // update the stats based on what you chose
    useEffect(() => {
        const tempStats = {
            "": 0,
            body: 0,
            mind: 0,
            soul: 0,
            arcana: 0,
            charm: 0,
            finesse: 0,
            nature: 0,
        };

        chosenStats.forEach((stat) => {
            const amount = stat.includes("-") ? -1 : 1;
            tempStats[stat.replace("-", "") as statline] += amount;
        });

        setPlayer((prev) => {
            const hp = 4 * tempStats.body + 3 * tempStats.mind + 2 * tempStats.soul + prev.level;
            const strain = 2 * tempStats.body + 3 * tempStats.mind + 4 * tempStats.soul + prev.level;
            return {
                ...prev,
                stats: tempStats,
                calculatedStats: {
                    ...prev.calculatedStats,
                    curHp: hp,
                    maxHp: hp,
                    curStrain: strain,
                    maxStrain: strain,
                },
                choices: chosenStats,
            };
        });
    }, [chosenStats]);

    useEffect(() => {
        // if (player.traits.includes("magical knowledge")) {
        //     if ((player.arts.length + player.level) <= (4+player.level))
        //         setPlayer((prev) => {
        //             return { ...prev, arts: prev.arts.concat(["", ""]) };
        //         });
        // } else {
        //     if ((player.arts.length + player.level) > (4+player.level))
        //         setPlayer((prev) => {
        //             return { ...prev, arts: prev.arts.slice(0, (3+player.level)) };
        //         });
        // }
        window.localStorage.setItem(`character-${player.name.toLowerCase().replace(" ", "~")}`, JSON.stringify(player));
    }, [player]);

    function pickingTraits(id: number) {
        const lookingTraits = allTraits.filter((trait) => {
            let hasPath = false;
            const tier = Math.round(0.39 * id + 0.5).toString(); // (1,1,1,2,2,2,3,3,4,4,5)
            player.paths.forEach((path) => {
                // Not already picked, and has the req path.
                hasPath =
                    !player.traits.includes(trait.name.toLowerCase()) &&
                    (hasPath || trait.req?.toString().includes(path.toLowerCase() + " " + tier));
            });
            return hasPath;
        });
        setPickingLook(lookingTraits);
        setPicking(id);
        setShowEditTraits(true);
    }

    function pickingArts(id: number) {
        const lookingArts = allSpells.filter((spell) => {
            let hasPath = false;
            const tier = Math.max(1, Math.round(0.39 * (id - 2) + 0.5)); // (1,1,1,2,2,2,3,3,4,4,5)
            console.log(tier);

            // Not already picked, and has the req path.
            hasPath = !player.arts.includes(spell.name.toLowerCase());
            hasPath = hasPath && spell.level == tier;
            hasPath = hasPath && player.paths.includes(spell.stat.toLowerCase());

            return hasPath;
        });
        // console.log(lookingArts);
        setPickingLook(lookingArts);
        setPicking(id);
        setShowEditArts(true);
    }

    return (
        <div className="">
            {/* <Popup
                displayedContentName="Unsaved character"
                isOpen={blocker.state === "blocked"}
                setIsOpen={() => blocker.reset?.()}
                isSmol={true}
                displayedContent={
                    <>
                        <p>Your character has not been saved yet and will be lost if you leave.</p>
                        <div className="mt-4 flex flex-row justify-end gap-2">
                            <Button
                                variant="dark"
                                onClick={() => blocker.reset?.()}
                            >
                                Stay
                            </Button>
                            <Button
                                variant="body"
                                onClick={() => blocker.proceed?.()}
                            >
                                Leave
                            </Button>
                        </div>
                    </>
                }
            /> */}

            <EditStats
                chosenStats={chosenStats}
                setChosenStats={setChosenStats}
                playerLevel={player.level}
                showEditStats={showEditStats}
                setShowEditStats={setShowEditStats}
            />

            <SwapPopupPart
                player={player}
                setPlayer={setPlayer}
                isOpen={showEditTraits}
                setIsOpen={setShowEditTraits}
                displayedList={pickingLook}
                chosenList={chosenTraits}
                setChosenList={setChosenTraits}
                type={"Trait"}
                location={picking}
            />

            <SwapPopupPart
                player={player}
                setPlayer={setPlayer}
                isOpen={showEditArts}
                setIsOpen={setShowEditArts}
                displayedList={pickingLook}
                chosenList={chosenArts}
                setChosenList={setChosenArts}
                type={"Art"}
                location={picking}
            />

            <PathGrabber
                player={player}
                setPlayer={setPlayer}
                open={showPaths}
                setOpen={setShowPaths}
                pathID={picking}
            />

            {/* Top Bar */}
            <div className="m-2 flex flex-row items-center justify-end rounded-md bg-dark-400 p-2">
                <div className="flex flex-row items-center justify-center font-bold">
                    Level:
                    <input
                        type="number"
                        className="m-2 flex h-9 w-16 flex-row rounded-lg p-2 shadow-md"
                        value={player.level}
                        min="1"
                        max="10"
                        onChange={(e) => {
                            const lvl = parseInt(e.target.value);

                            let choices = player.choices;
                            choices.fill("", lvl + 5); //

                            let paths = player.paths;
                            if (lvl < 3) {
                                paths[2] = "🔒 Locked until Lvl 3 🔒";
                            }

                            let traitsSubset = player.traits;
                            traitsSubset.length = lvl + 1;

                            let artsSubset = player.arts;
                            artsSubset.length = lvl + 3;

                            setPlayer({
                                ...player,
                                level: lvl,
                                choices: choices,
                                paths: paths,
                                traits: traitsSubset,
                                arts: artsSubset,
                            });
                        }}
                    />
                </div>

                <Link to={`/characters/${character}`}>
                    <Button
                        className="m-1 ml-3 border-2 border-solid border-medicine-400"
                        variant={"link-medicine"}
                    >
                        Return
                    </Button>
                </Link>
            </div>

            {player.name != "all" && (
                <>
                    {/* Paths */}
                    <div className="center flex flex-row rounded-md bg-dark-400">
                        {player.paths.map((pathName: string, id: number) => {
                            const path = pathJson.find((p) => {
                                return p.name == pathName;
                            });
                            return (
                                <div
                                    key={id}
                                    className={`m-2 rounded-md p-2 text-lg font-bold md:text-xl bg-${path ? path?.color : "dark-300"} 
                                    ${player.level >= 3 || id != 2 ? "clickable" : ""}`}
                                    onClick={() => {
                                        if (player.level >= 3 || id != 2) {
                                            setPicking(id);
                                            setShowPaths(true);
                                        }
                                    }}
                                >
                                    {path ? `${path.icon} ${capitalize(path.name)} ${path.icon}` : `${pathName}`}
                                </div>
                            );
                        })}
                    </div>
                    {/* Stats */}
                    <div className="flex items-center justify-center">
                        <Statblock
                            player={player}
                            setPlayer={setPlayer}
                            setOpenDice={() => {}}
                            setDice={() => {}}
                            setDiceBonus={() => {}}
                        />
                        <Button
                            className=" ml-2 mr-2 rounded-md p-2 md:text-lg"
                            variant={"body"}
                            // disabled={true}
                            onClick={() => {
                                setShowEditStats(true);
                            }}
                        >
                            Edit Stats
                        </Button>
                    </div>

                    {/* Traits */}
                    <div className="center m-2 flex flex-col rounded-md bg-dark-300 p-2">
                        <h2 className="mt-0">Traits</h2>

                        {player.traits.map((trait: string, id: number) => {
                            return (
                                <div key={id}>
                                    <>
                                        {(!player.traits[id] || player.traits[id] == "") && (
                                            <div
                                                className="clickable m-4 flex w-48
                                    flex-col items-center justify-center rounded-md border-2 border-solid border-body-700/10 
                                    bg-dark-300 p-2"
                                                onClick={() => {
                                                    pickingTraits(id);
                                                }}
                                            >
                                                Pick a T{Math.round(0.39 * id + 0.5)} Trait
                                                <PlusIcon className="h-12 w-12" />
                                            </div>
                                        )}
                                        {player.traits[id] && player.traits[id] != "" && (
                                            <TraitCard
                                                _trait={
                                                    allTraits.filter((t) => {
                                                        // if (player.traits.includes(t.name)) console.log(t.name);
                                                        return t.name == trait;
                                                    })[0]
                                                }
                                                static={false}
                                                action={{
                                                    label: "Swap",
                                                    variant: "arcana",
                                                    onClick: () => {
                                                        // console.log(player.traits[id-1]);
                                                        pickingTraits(id);
                                                    },
                                                }}
                                            />
                                        )}
                                    </>
                                </div>
                            );
                        })}
                    </div>

                    {/* Arts */}
                    <div className="m-2 grid grid-cols-2 rounded-md bg-dark-300 p-2">
                        <h2 className="center mt-0 flex">Arts</h2>
                        <div className="m-2 rounded-md bg-soul p-2 text-lg font-bold md:text-xl">
                            Strain {player.calculatedStats.curStrain} / {player.calculatedStats.maxStrain}
                        </div>
                        <div className="col-span-2 flex flex-col gap-2">
                            {player.arts.map((art: string, id: number) => {
                                return (
                                    <div key={id}>
                                        {player.arts[id] && player.arts[id] != "" && (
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
                                                        pickingArts(id);
                                                    },
                                                }}
                                            />
                                        )}
                                        {(player.arts[id] == "" || !player.arts[id]) && (
                                            <div
                                                className="clickable m-4 flex w-48
                                            flex-col items-center justify-center rounded-md border-2 border-solid border-body-700/10 
                                            bg-dark-300 p-2"
                                                onClick={() => {
                                                    pickingArts(id);
                                                }}
                                            >
                                                Pick a T{Math.round(0.39 * (id - 2) + 0.5)} Art
                                                <PlusIcon className="h-12 w-12" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
