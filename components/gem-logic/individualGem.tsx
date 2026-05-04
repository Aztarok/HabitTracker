"use client";

import Image from "next/image";

type GemType = "amethyst" | "sapphire" | "emerald" | "ruby" | "gold";

type IndividualGemProps = {
    gem: GemType;
    count: number;
    label?: string;
};

const getImageMap: Record<GemType, string> = {
    amethyst: "/amethyst_gem.png",
    sapphire: "/sapphire_gem.png",
    emerald: "/emerald_gem.png",
    ruby: "/ruby_gem.png",
    gold: "/gold_gem.png",
};

const IndividualGem = ({ gem, count, label }: IndividualGemProps) => {
    const displayName = label || gem.charAt(0).toUpperCase() + gem.slice(1);
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative h-12.5 w-13.75">
                <Image
                    src={getImageMap[gem]}
                    alt={`${displayName} gem`}
                    fill
                    className="object-fill"
                />
            </div>
            <p className="text-white text-center">
                {displayName} Gems: {count}
            </p>
        </div>
    );
};

export default IndividualGem;
