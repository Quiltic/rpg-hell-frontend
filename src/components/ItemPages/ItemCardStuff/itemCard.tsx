import { Disclosure } from "@headlessui/react";
import { GlossaryTooltipLayer, formatEffectString } from "../../../glossary";
import Markdown from "react-markdown";
import { Item } from "../../../client";
import { PILL_COLOR_WORDS, toPillElement } from "../../../util/textFormatting";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { cn } from "../../../styling/utilites";

type Props = {
    _item: Item;
    moveItem?: (item: Item) => void;
    _className?: string;
    showUpgrades?: boolean;
    static?: boolean;
};

export default function ItemCard({
    _item: _item = {
        name: "LOADING ITEM",
        description: "LOADING",
        upgrades: [],
        tags: "loading",
        rarity: "common",
        cost: 2,
        effect: "Loading.",
        tier: 0,
    },
    moveItem,
    _className,
    showUpgrades: showUpgrades = true,
    static: isStatic = true,
}: Props) {
    const ee = formatEffectString(_item.effect).split("\n\n");
    // console.log(ee) ⚄.replace(/\#/gi, "⚀") ?? ""
    // .replace('###', "⚀⚁⚂").replace('##', "⚀⚁").replace('#', "⚀")

    const isReqTag = (tag: string) =>
        "body mind soul arcana charm finesse nature".includes(tag.toLowerCase().substring(0, tag.length - 1));

    let reqlist = "";
    _item.tags
        ?.toLowerCase()
        .split(", ")
        .forEach((tag) => {
            if (isReqTag(tag)) {
                reqlist = reqlist.concat(",", tag);
            }
        });
    const req = toPillElement(reqlist.substring(1).replace(" 0", "") ?? "", ",");

    const level = toPillElement(_item.rarity.toString(), ",");

    const [type, ...otherTags] = _item.tags.split(",").map((tag) => tag.trim());
    const typePill = toPillElement(type, ",");

    const rarityColor = _item.rarity === "mundane" ? undefined : PILL_COLOR_WORDS[_item.rarity];

    const rowClass = "flex min-w-0 flex-1 items-center gap-3 px-3 py-2 text-left";

    const row = (
        <>
            <span className="min-w-0 flex-1 truncate text-lg font-bold capitalize">{_item.name ?? ""}</span>
            {typePill}
        </>
    );

    const panel = (
        <div className="flex flex-1 flex-col px-3 pb-3 text-left">
            <div className="flex flex-wrap items-center gap-x-2 pt-2">
                <div
                    className="text-sm capitalize"
                    dangerouslySetInnerHTML={{
                        __html: formatEffectString(otherTags.filter((tag) => !isReqTag(tag)).join(", ")),
                    }}
                />
                <div className="-mr-1 ml-auto flex items-center">
                    {req}
                    {level}
                </div>
            </div>
            <div className="italic text-light-300">{_item.description}</div>

            {ee.map((line, id) => {
                return (
                    <Markdown
                        key={id}
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={{
                            ul: ({ children }) => <ul className="md_list">{children}</ul>,
                        }}
                        className="text-left"
                    >
                        {line}
                    </Markdown>
                );
            })}

            {_item.upgrades &&
                showUpgrades &&
                _item.upgrades.map((upgrade, id) => {
                    const line = formatEffectString(upgrade);
                    return (
                        <div key={id}>
                            <hr className="-mb-4" />
                            <p className="font-semibold underline ">Upgrade</p>
                            <Markdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                                components={{
                                    ul: ({ children }) => <ul className="md_list">{children}</ul>,
                                }}
                                className="-mt-4 text-left"
                            >
                                {line}
                            </Markdown>
                        </div>
                    );
                })}
        </div>
    );

    const topRowClass = cn("flex items-center bg-dark", !isStatic && "hover:bg-dark-300");

    return (
        <GlossaryTooltipLayer>
            <div
                className={cn(
                    "m-4 flex break-inside-avoid overflow-hidden rounded-md bg-dark-400",
                    rarityColor ? `ring-2 ring-${rarityColor}` : "border-2 border-solid border-body-700/20",
                    isStatic && "max-h-96 print:max-h-full",
                    moveItem != undefined ? "clickable" : "",
                    _className
                )}
                onClick={() => {
                    if (moveItem != undefined) moveItem(_item);
                }}
            >
                <div className="flex min-w-0 flex-1 flex-col overflow-auto">
                    {isStatic ? (
                        <>
                            <div className={topRowClass}>
                                <div className={rowClass}>{row}</div>
                            </div>
                            {panel}
                        </>
                    ) : (
                        <Disclosure>
                            {({ open }) => (
                                <>
                                    <div className={topRowClass}>
                                        <Disclosure.Button className={rowClass}>{row}</Disclosure.Button>
                                    </div>
                                    <Disclosure.Panel
                                        static
                                        className={cn("flex flex-1 flex-col", !open && "hidden print:flex")}
                                    >
                                        {panel}
                                    </Disclosure.Panel>
                                </>
                            )}
                        </Disclosure>
                    )}
                </div>
            </div>
        </GlossaryTooltipLayer>
    );
}
