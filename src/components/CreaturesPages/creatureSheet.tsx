import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { Creature } from "../../client";
import { getNumCombatDice } from "../../types/playerCharacterType";

type Props = {
    displayedCreature: Creature;
};

export default function CreatureSheet({ displayedCreature: displayedCreature }: Props) {
    return (
        <div>
            <div className="m-2 flex flex-col rounded-md border-2 border-solid border-body-700/20 bg-dark-400">
                {/* Name/Level/Types */}
                <div className="grid w-full grid-cols-[3fr_1fr_2fr] items-center justify-between rounded-md bg-dark">
                    <div className="p-2 text-lg font-bold capitalize">{displayedCreature.name ?? ""}</div>
                    <div className="m-2 flex flex-row items-center rounded-md bg-dark-400 p-2 capitalize">
                        Level: {displayedCreature.level}
                    </div>
                    <div className="m-2 flex flex-row items-center rounded-md bg-dark-400 p-2 capitalize">
                        {displayedCreature.types}
                    </div>
                </div>

                {/* Descriptor/How Act */}
                <div className="ptlr-2 m-2 flex flex-row bg-dark-400 italic">{displayedCreature.descriptor}</div>
                <div className="flex flex-row bg-dark-400 pl-12 italic">{displayedCreature.how_act}</div>

                {/* Line */}
                <div className="m-2 flex flex-row items-center border-2 border-body-700/20 bg-dark-400"></div>

                {/* Stats */}
                <div className="m-1 flex flex-row justify-between p-1">
                    {/* Scores */}
                    <div className="justify-left grid grid-cols-3 flex-wrap gap-1 rounded-md bg-dark-300 p-3 ">
                        <div className="m-1 rounded-xl bg-body p-1 pl-2 pr-2 font-bold">
                            Body: {displayedCreature.stats.body}
                        </div>
                        <div className="m-1 rounded-xl bg-mind p-1 pl-2 pr-2 font-bold">
                            Mind: {displayedCreature.stats.mind}
                        </div>
                        <div className="m-1 rounded-xl bg-soul p-1 pl-2 pr-2 font-bold">
                            Soul: {displayedCreature.stats.soul}
                        </div>
                        <div className="m-1 rounded-xl bg-arcana p-1 pl-2 pr-2 font-bold">
                            Arcana: {displayedCreature.stats.arcana}
                        </div>
                        <div className="m-1 rounded-xl bg-charm p-1 pl-2 pr-2 font-bold">
                            Charm: {displayedCreature.stats.charm}
                        </div>
                        <div className="m-1 rounded-xl bg-crafting p-1 pl-2 pr-2 font-bold">
                            Crafting: {displayedCreature.stats.crafting}
                        </div>
                        <div className="m-1 rounded-xl bg-medicine p-1 pl-2 pr-2 font-bold">
                            Medicine: {displayedCreature.stats.medicine}
                        </div>
                        <div className="m-1 rounded-xl bg-nature p-1 pl-2 pr-2 font-bold">
                            Nature: {displayedCreature.stats.nature}
                        </div>
                        <div className="m-1 rounded-xl bg-thieving p-1 pl-2 pr-2 font-bold">
                            Thieving: {displayedCreature.stats.thieving}
                        </div>
                    </div>

                    {/* HP/Shielding/Dodge/Ward */}
                    <div className="flex flex-col justify-between">
                        <div className="rounded-md bg-dark-300 p-2">
                            HEALTH:{" "}
                            {displayedCreature.health ||
                                4 * displayedCreature.stats.body +
                                    3 * displayedCreature.stats.mind +
                                    2 * displayedCreature.stats.soul +
                                    Math.ceil(displayedCreature.level)}
                        </div>

                        {displayedCreature.shielding > 0 && (
                            <div className="rounded-md bg-dark-300 p-2">SHIELDING: {displayedCreature.shielding}</div>
                        )}

                        <div className="rounded-md bg-dark-300 p-2">DODGE: {displayedCreature.dodge}</div>

                        {displayedCreature.ward > 0 && (
                            <div className="rounded-md bg-dark-300 p-2">WARD: {displayedCreature.ward}</div>
                        )}
                    </div>

                    {/* Strain/Speed/Combat Dice */}
                    <div className="flex flex-col justify-between">
                        {displayedCreature.strain != 0 && (
                            <div className="rounded-md bg-dark-300 p-2">STRAIN: {displayedCreature.strain}</div>
                        )}
                        {displayedCreature.strain == 0 && (
                            <div className="rounded-md bg-dark-300 p-2">
                                STRAIN:{" "}
                                {2 * displayedCreature.stats.body +
                                    3 * displayedCreature.stats.mind +
                                    4 * displayedCreature.stats.soul +
                                    Math.ceil(displayedCreature.level)}
                            </div>
                        )}

                        <div className="flex flex-col rounded-md bg-dark-300 p-2">
                            SPEED: {displayedCreature.speed}
                            {displayedCreature.passives.includes("swim") && <div>Can Swim</div>}
                            {displayedCreature.passives.includes("climb") && <div>Can Climb</div>}
                            {(displayedCreature.passives.includes("flight") ||
                                displayedCreature.passives.includes("fly")) && <div>Can Fly</div>}
                        </div>

                        <div className="rounded-md bg-dark-300 p-2">
                            CD: {displayedCreature.cd || getNumCombatDice(displayedCreature)}
                        </div>
                    </div>
                </div>

                <div className="items-top grid grid-cols-2 justify-between rounded-md bg-dark">
                    {/* Active */}
                    <div className="m-2 mr-1 rounded-md bg-dark-400 p-1">
                        <h3 className="m-1 rounded-md bg-dark-300 p-1 font-bold">ACTIVES</h3>
                        <Markdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeRaw]}
                            components={{
                                ul: ({ children }) => <ul className="md_list">{children}</ul>,
                            }}
                            className="text-left"
                        >
                            {displayedCreature.actives}
                        </Markdown>
                    </div>

                    {/* Passive */}
                    <div className="m-2 ml-1 rounded-md bg-dark-400 p-1">
                        <h3 className="m-1 rounded-md bg-dark-300 p-1 font-bold">PASSIVES</h3>
                        <Markdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeRaw]}
                            components={{
                                ul: ({ children }) => <ul className="md_list">{children}</ul>,
                            }}
                            className="text-left"
                        >
                            {displayedCreature.passives}
                        </Markdown>
                    </div>
                </div>
            </div>
        </div>
    );
}
