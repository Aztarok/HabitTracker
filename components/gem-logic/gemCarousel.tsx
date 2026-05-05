"use client";

import { useState } from "react";
import Image from "next/image";
import type { CarouselApi } from "@/components/ui/carousel";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useGemStore } from "@/stores/use-gem-store";

type GemType = "sapphire" | "ruby" | "emerald" | "amethyst" | "gold";

type Gem = {
    type: GemType;
    label: string;
    image: string;
};

const gems: Gem[] = [
    {
        type: "amethyst",
        label: "Amethyst",
        image: "/amethyst_gem.png",
    },
    {
        type: "sapphire",
        label: "Sapphire",
        image: "/sapphire_gem.png",
    },
    {
        type: "emerald",
        label: "Emerald",
        image: "/emerald_gem.png",
    },
    {
        type: "ruby",
        label: "Ruby",
        image: "/ruby_gem.png",
    },
    {
        type: "gold",
        label: "Gold",
        image: "/gold_gem.png",
    },
];

export default function GemCarousel() {
    const [api, setApi] = useState<CarouselApi>();
    const [isSpinning, setIsSpinning] = useState(false);
    const [selectedGem, setSelectedGem] = useState<Gem | null>(null);

    const { addGem, rollCredits, useRollCredits } = useGemStore((state) => state);

    // const spinCarousel = () => {
    //     if (!api || isSpinning) return;

    //     setIsSpinning(true);
    //     setSelectedGem(null);

    //     const spinAmount = Math.floor(Math.random() * 15) + 10;
    //     let currentSpin = 0;

    //     const interval = window.setInterval(() => {
    //         api.scrollNext();
    //         currentSpin++;

    //         if (currentSpin >= spinAmount) {
    //             window.clearInterval(interval);

    //             const selectedIndex = api.selectedScrollSnap();
    //             const landedGem = gems[selectedIndex];

    //             setSelectedGem(landedGem);
    //             addGem(landedGem.type);
    //             setIsSpinning(false);
    //         }
    //     }, 120);
    // };

    const spinCarousel = () => {
        if (!api || isSpinning) return;

        const usedCredit = useRollCredits();

        if (!usedCredit) {
            setSelectedGem(null);
            return;
        }

        setIsSpinning(true);
        setSelectedGem(null);

        const startIndex = api.selectedScrollSnap();
        const spinAmount = Math.floor(Math.random() * 15) + 10;
        const targetIndex = (startIndex + spinAmount) % gems.length;
        const landedGem = gems[targetIndex];

        let currentSpin = 0;

        const interval = window.setInterval(() => {
            api.scrollNext();
            currentSpin++;

            if (currentSpin >= spinAmount) {
                window.clearInterval(interval);

                setSelectedGem(landedGem);
                addGem(landedGem.type);

                window.setTimeout(() => {
                    setIsSpinning(false);
                }, 1000);
            }
        }, 120);
    };

    return (
        <div className="flex flex-col items-center gap-6 relative">
            <div className="pointer-events-none absolute left-1/2 top-[-24px] z-20 h-6 w-[3px] -translate-x-1/2 rounded-full bg-white" />

            {/* Bottom selector line */}
            {/* <div className="pointer-events-none absolute bottom-[136px] left-1/2 z-20 h-6 w-[3px] -translate-x-1/2 rounded-full bg-white" /> */}

            <Carousel
                setApi={setApi}
                opts={{
                    loop: true,
                    align: "center",
                }}
                className={`${
                    isSpinning
                        ? "w-[680px] transition-all duration-300"
                        : "w-[250px] transition-all duration-300"
                }
                        pointer-events-none
                        select-none
                        `}
            >
                <CarouselContent className="-ml-1 px-1">
                    {gems.map((gem) => (
                        <CarouselItem
                            key={gem.type}
                            className={`${isSpinning ? "basis-1/3" : "basis-full"} *:pointer-events-none`}
                        >
                            <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-6">
                                <div className="relative h-[100px] w-[90px]">
                                    <Image
                                        src={gem.image}
                                        alt={`${gem.label} gem`}
                                        fill
                                        className="object-contain pointer-events-none"
                                    />
                                </div>

                                <p className="text-lg font-bold text-white pointer-events-none">
                                    {gem.label}
                                </p>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>

            <Button
                onClick={spinCarousel}
                disabled={isSpinning || rollCredits <= 0}
                className="cursor-pointer p-8 mt-5 text-2xl bg-blue-800 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
                variant="default"
            >
                {isSpinning
                    ? "Spinning..."
                    : rollCredits > 0
                      ? `Spin for Gem (${rollCredits})`
                      : "Complete a Task First"}
            </Button>

            {selectedGem && (
                <p className="text-xl font-bold text-white">You got a {selectedGem.label} gem!</p>
            )}
        </div>
    );
}
