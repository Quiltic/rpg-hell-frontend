import pathJson from "../../../../assets/OfflineJsons/paths.json";
import { cn } from "../../../../styling/utilites";
import { playerCharacterType } from "../../../../types/playerCharacterType";
import { changeItemInArray } from "../../../../util/creatureHelpers";
import { capitalize } from "../../../../util/textFormatting";
import Popup from "../../../ui/Popups/Popup";

type Props = {
    player: playerCharacterType;
    setPlayer: (player: playerCharacterType) => void;
    open: boolean;
    setOpen: (bla: boolean) => void;
    pathID: number;
};

export default function PathGrabber({
    player: player,
    setPlayer: setPlayer,
    open: open,
    setOpen: setOpen,
    pathID: pathID,
    // setPath: setPath,
}: Props) {
    return (
        <Popup
            displayedContentName={`Swap Path ${player.paths[pathID]}`}
            isOpen={open}
            setIsOpen={setOpen}
            isSmol={false}
            displayedContent={
                <>
                    <div className="grid grid-cols-3">
                        {pathJson.map((path, id: number) => {
                            return (
                                <>
                                    <div
                                        key={id}
                                        className={cn(
                                            "clickable m-2 rounded-md p-2",
                                            `${
                                                player.paths.includes(path.name)
                                                    ? `ring-2 ring-light/75 bg-${path.color}`
                                                    : player.paths[0] != "" && player.paths[1] != ""
                                                      ? `bg-${path.color}-300`
                                                      : `bg-${path.color}`
                                            }`
                                        )}
                                        onClick={() => {
                                            // console.log(path.name in player.paths);
                                            if (!player.paths.includes(path.name)) {
                                                setPlayer({
                                                    ...player,
                                                    paths: changeItemInArray(player.paths, pathID, path.name),
                                                });
                                                setOpen(false);
                                            }
                                        }}
                                    >
                                        <h3 className="mt-0 font-bold">
                                            {path.icon} {capitalize(path.name)} {path.icon}
                                        </h3>
                                        <div
                                            className={`text-wrap m-2 flex items-center justify-center rounded-md p-2 italic bg-${path.color}-400 h-16`}
                                        >
                                            {path.short}
                                        </div>
                                    </div>
                                </>
                            );
                        })}
                    </div>
                </>
            }
        />
    );
}
