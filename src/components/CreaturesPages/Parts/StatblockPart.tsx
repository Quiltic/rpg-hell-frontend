import { useState } from "react";
import { getNumCombatDice, playerCharacterType } from "../../../types/playerCharacterType";
import DicePopup from "../../ui/Popups/dicePopup";
import DamageTaker from "../../CharacterSheet/InteractiveCharSheets/DamageTaker";
import Popup from "../../ui/Popups/Popup";
import { cn } from "../../../styling/utilites";
import dice1 from "../../../assets/IconSVGs/dice/dice-f-1.svg";
import dice2 from "../../../assets/IconSVGs/dice/dice-f-2.svg";
import dice3 from "../../../assets/IconSVGs/dice/dice-f-3.svg";
import dice4 from "../../../assets/IconSVGs/dice/dice-f-4.svg";
import dice5 from "../../../assets/IconSVGs/dice/dice-f-5.svg";
import dice6 from "../../../assets/IconSVGs/dice/dice-f-6.svg";

const diceFaces = [dice1, dice2, dice3, dice4, dice5, dice6];
const staticStatClassName = "rounded-xl px-1.5 py-2 font-semibold";

type Props = {
    player: playerCharacterType;
    setPlayer: (player: playerCharacterType) => void;
    // isOpen:boolean;
    // setIsOpen:() => void;
};

type InterativeStatProps = {
    statValue: number;
    statName: string;
    statClassName: string;
    subStat?: boolean;
    absolute?: boolean;
    useDamage?: boolean;
};

export default function Statblock({ player: player, setPlayer: setPlayer }: Props) {
    const [openDice, setOpenDice] = useState(false);
    const [dice, setDice] = useState([1]);
    const [diceBonus, setDiceBonus] = useState(0);

    const [openDmg, setOpenDmg] = useState(false);

    const lockedDice = (player.calculatedStats.lockedDiceValues ?? []).filter((v) => v >= 1 && v <= 6);
    // const [yep, setYep] = useState(0);

    // useEffect(() => {
    //     filterItems((item) => {
    //         return item.tier <= 1;
    //     });
    //     // console.log(displayedItems);
    // }, [allItems]);
    // console.log(player.stats.mind);

    function InteractableStat({
        statValue,
        statName,
        statClassName,
        subStat = false,
        absolute = false,
        useDamage = false,
    }: InterativeStatProps) {
        return (
            <div
                className={cn(
                    "clickable rounded-xl",
                    statClassName,
                    subStat ? "px-1.5 py-2 font-semibold" : "px-4 py-3 text-lg font-bold md:px-5 md:text-xl"
                )}
                onClick={() => {
                    if (useDamage) {
                        setOpenDmg(true);
                    } else {
                        setDiceBonus(statValue);
                        setDice([1]);
                        setOpenDice(true);
                    }
                }}
            >
                {statName}{" "}
                <span>
                    {" "}
                    {/* className="rounded-lg bg-body-600/50 px-2 py-1" */}
                    {!absolute && statValue > 0 ? "+" : ""}
                    {statValue}
                </span>
            </div>
        );
    }

    return (
        <>
            <DicePopup
                startingDice={dice}
                startingBonus={diceBonus}
                isOpen={openDice}
                setIsOpen={setOpenDice}
                setDice={setDice}
                setBonus={setDiceBonus}
            />

            <Popup
                displayedContentName={"Healing & Damage"}
                isOpen={openDmg}
                setIsOpen={setOpenDmg}
                isSmol={true}
                displayedContent={
                    <DamageTaker
                        player={player}
                        setPlayer={setPlayer}
                    />
                }
            />

            {/* Main Thing */}
            <div className="flex items-center justify-center rounded-md md:m-2 md:bg-dark-400 md:p-3 md:[zoom:1.1]">
                <div className="flex flex-col gap-2">
                    {/* Body Mind Soul */}
                    <div className="grid grid-cols-3 gap-2 rounded-md bg-dark-300 p-2">
                        <InteractableStat
                            statValue={player.stats.body}
                            statName="Body"
                            statClassName="bg-body"
                        />
                        <InteractableStat
                            statValue={player.stats.mind}
                            statName="Mind"
                            statClassName="bg-mind"
                        />
                        <InteractableStat
                            statValue={player.stats.soul}
                            statName="Soul"
                            statClassName="bg-soul"
                        />
                    </div>

                    {/* Substats */}
                    <div className="grid grid-cols-2 gap-2 rounded-md bg-dark-300 p-2 md:grid-cols-4">
                        <InteractableStat
                            statValue={player.stats.arcana}
                            statName="Arcana"
                            statClassName="bg-arcana"
                            subStat
                        />
                        <InteractableStat
                            statValue={player.stats.charm}
                            statName="Charm"
                            statClassName="bg-charm"
                            subStat
                        />
                        <InteractableStat
                            statValue={player.stats.finesse}
                            statName="Finesse"
                            statClassName="bg-thieving"
                            subStat
                        />
                        <InteractableStat
                            statValue={player.stats.nature}
                            statName="Nature"
                            statClassName="bg-nature"
                            subStat
                        />
                    </div>

                    <div className="flex flex-row gap-2">
                        {/* Calculated Stats */}
                        <div className="grid grow grid-cols-2 gap-2 rounded-md bg-dark-300 p-2">
                            <InteractableStat
                                statValue={player.calculatedStats.maxHp}
                                statName={`HP ${player.calculatedStats.curHp} / `}
                                statClassName="bg-medicine"
                                subStat
                                absolute
                                useDamage
                            />
                            <div className={staticStatClassName + " bg-soul-400"}>
                                Strain {player.calculatedStats.curStrain} / {player.calculatedStats.maxStrain}
                            </div>
                            <InteractableStat
                                statValue={player.calculatedStats.shielding}
                                statName="Shielding"
                                statClassName="bg-crafting"
                                subStat
                                absolute
                                useDamage
                            />
                            <InteractableStat
                                statValue={player.calculatedStats.dodge}
                                statName="Dodge"
                                statClassName="bg-mind-400"
                                subStat
                            />
                            <InteractableStat
                                statValue={player.calculatedStats.speed}
                                statName="Speed"
                                statClassName="bg-arcana-400"
                                subStat
                                absolute
                            />
                            <div className={staticStatClassName + " bg-body-400"}>
                                Combat Dice {getNumCombatDice(player)}
                            </div>
                        </div>

                        {/* Locked Dice */}
                        <div
                            className="flex flex-col items-center justify-center gap-2 rounded-md bg-dark-300 p-2"
                            title="Locked dice"
                        >
                            {lockedDice.length > 0 ? (
                                lockedDice.map((value, i) => (
                                    <img
                                        key={i}
                                        src={diceFaces[value - 1]}
                                        alt={`Locked ${value}`}
                                        className="h-12 w-12 md:h-16 md:w-16"
                                    />
                                ))
                            ) : (
                                <div className="h-12 w-12 rounded-lg border-4 border-dashed border-dark-600 md:h-16 md:w-16" />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
