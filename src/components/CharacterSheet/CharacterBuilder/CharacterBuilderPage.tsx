import { useState, useEffect } from "react";
import { Link, useBlocker } from "react-router-dom";
import { playerCharacterType } from "../../../types/playerCharacterType";
import { Item } from "../../../client";
import { Button } from "../../ui/Button/Button";
import Popup from "../../ui/Popups/Popup";
import RefinedCharacterSheet from "../InteractiveCharSheets/RefinedCharacterSheet";
import BuilderStep_Items from "./Steps/BuilderStep_Items";
import BuilderStep_Name_Stories from "./Steps/BuilderStep_Name_Stories";
import BuilderStep_Paths from "./Steps/BuilderStep_Paths";
import BuilderStep_Stats from "./Steps/BuilderStep_Stats";
import BuilderStep_Traits_Arts from "./Steps/BuilderStep_Traits_Arts";

const playerCharacter: playerCharacterType = {
    name: "",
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
    },
    items: ["$ - 1 bag", "bandage"], // any number of items, auto lookup if short, otherwise its "Name - description" as made by player

    paths: ["", "", "🔒 Locked until Lvl 3 🔒"], // get two at lvl 1 then one more at lvl 3
    traits: ["", ""], // # of traits per tier, 3,3,2,2,1
    arts: ["", "", "", ""], // # of Arts per tier, 5,3,2,2,1

    stories: "",
    description: "",
    notes: "",
    choices: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
};

const STEP_WHERE_CHARACTER_IS_SAVED = 6;

type statline = "" | "body" | "mind" | "soul" | "arcana" | "charm" | "finesse" | "nature";

export default function CharacterBuilderPage() {
    // const [curCreature, setCurCreature] = useState<Creature>( displayedCreature );
    const [player, setPlayer] = useState(playerCharacter);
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
    const [chosenItems, setChosenItems] = useState<Array<Item>>([
        { name: "", description: "", effect: "", upgrades: [""], tags: "", rarity: "", cost: 0, tier: 0 }, // wep 1
        { name: "", description: "", effect: "", upgrades: [""], tags: "", rarity: "", cost: 0, tier: 0 }, // wep 2
        { name: "", description: "", effect: "", upgrades: [""], tags: "", rarity: "", cost: 0, tier: 0 }, // armor
        { name: "", description: "", effect: "", upgrades: [""], tags: "", rarity: "", cost: 0, tier: 0 }, // tool
        { name: "", description: "", effect: "", upgrades: [""], tags: "", rarity: "", cost: 0, tier: 0 }, // pack
    ]);

    const [stepnum, setStepnum] = useState(1);
    const blocker = useBlocker(stepnum < STEP_WHERE_CHARACTER_IS_SAVED);

    useEffect(() => {
        if (stepnum >= STEP_WHERE_CHARACTER_IS_SAVED) return;
        const warn = (e: BeforeUnloadEvent) => e.preventDefault();
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [stepnum]);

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

        const hp = 4 * player.stats.body + 3 * player.stats.mind + 2 * player.stats.soul + player.level;
        const strain = 2 * player.stats.body + 3 * player.stats.mind + 4 * player.stats.soul + player.level;

        setPlayer({
            ...player,
            stats: tempStats,
            calculatedStats: { ...player.calculatedStats, curHp: hp, maxHp: hp, curStrain: strain, maxStrain: strain },
            choices: chosenStats,
        });
    }, [chosenStats]);

    useEffect(() => {
        let itemList: Array<string> = ["$ - 1 bag", "bandage"];

        chosenItems.forEach((item, id) => {
            if (item.name != "") {
                if (chosenItems[0].tags.includes("two handed") && id == 1) itemList.push(item.name);
                else if (id <= 2) itemList.push(item.name + "(equ)");
                else itemList.push(item.name);
            }
        });

        setPlayer({ ...player, items: itemList });
    }, [chosenItems]);

    useEffect(() => {
        if (player.traits.includes("magical knowledge")) {
            if (player.arts.length <= 4) setPlayer({ ...player, arts: player.arts.concat(["", ""]) });
        } else {
            if (player.arts.length > 4) setPlayer({ ...player, arts: player.arts.slice(0, 4) });
        }

        if (player.traits.includes("body of iron")) {
            chosenItems[2] = {
                name: "body of iron",
                description: "This is not an actual item, just a placeholder for the trait 'Body of Iron'.",
                effect: "While you are not wearing armor, you have +1 Shielding, +1 Speed, and +LEVEL Max Health.",
                upgrades: [],
                tags: "armor, traitReq",
                rarity: "trait",
                cost: 0,
                tier: 1,
            }; // armor
        }
    }, [player.traits]);

    return (
        <div className="">
            <Popup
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
            />
            {stepnum == 1 && (
                <BuilderStep_Paths
                    player={player}
                    setPlayer={setPlayer}
                    continueButton={() => setStepnum(2)}
                    backButton={() => {}}
                />
            )}

            {stepnum == 2 && (
                <BuilderStep_Traits_Arts
                    player={player}
                    setPlayer={setPlayer}
                    continueButton={() => setStepnum(3)}
                    backButton={() => setStepnum(1)}
                />
            )}

            {stepnum == 3 && (
                <BuilderStep_Stats
                    chosenStats={chosenStats}
                    setChosenStats={setChosenStats}
                    player={player}
                    continueButton={() => setStepnum(4)}
                    backButton={() => setStepnum(2)}
                />
            )}

            {stepnum == 4 && (
                <BuilderStep_Items
                    player={player}
                    // setPlayer={setPlayer}
                    chosenItems={chosenItems}
                    setChosenItems={setChosenItems}
                    continueButton={() => setStepnum(5)}
                    backButton={() => setStepnum(3)}
                />
            )}

            {stepnum == 5 && (
                <BuilderStep_Name_Stories
                    player={player}
                    setPlayer={setPlayer}
                    continueButton={() => {
                        setStepnum(STEP_WHERE_CHARACTER_IS_SAVED);
                        let allSavedCharacters = window.localStorage.getItem(`saved-characters`)?.split(";|;");
                        if (!allSavedCharacters) allSavedCharacters = [];

                        const saveName = `character-${player.name.toLowerCase().replace(" ", "~")}`;

                        if (!allSavedCharacters.includes(saveName)) {
                            allSavedCharacters.push(saveName);
                            window.localStorage.setItem(`saved-characters`, allSavedCharacters.join(";|;"));
                        }

                        window.localStorage.setItem(saveName, JSON.stringify(player));
                    }} // We need to add them to the save data here (if they dont exist yet)
                    backButton={() => setStepnum(4)}
                />
            )}

            {stepnum == STEP_WHERE_CHARACTER_IS_SAVED && (
                <>
                    <div className="center m-2 flex flex-row bg-dark-400 p-2">
                        <Link to={`/characters/character-${player.name.toLowerCase().replace(" ", "~")}`}>
                            <Button
                                className="m-2 border-2 border-solid border-nature p-2 pl-4 pr-4"
                                variant={"link-nature"}
                            >
                                Finish
                            </Button>
                        </Link>
                        <Button
                            variant="link-medicine"
                            className="m-2 flex items-center justify-center border-2 border-solid border-medicine-400"
                            onClick={() => setStepnum(5)}
                        >
                            Back
                        </Button>
                    </div>
                    <RefinedCharacterSheet
                        player={player}
                        setPlayer={setPlayer}
                    ></RefinedCharacterSheet>
                </>
            )}
        </div>
    );
}
