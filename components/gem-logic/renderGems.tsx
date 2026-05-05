"use client";

import { Button } from "@/components/ui/button";
import { useGemStore } from "@/stores/use-gem-store";
import Image from "next/image";
import { useEffect, useState } from "react";
import IndividualGem from "./individualGem";

export default function RenderGems() {
    const { gems, addGem, removeGem } = useGemStore((state) => state);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="flex gap-4 justify-center items-center p-4">
            <IndividualGem gem="amethyst" count={gems.amethyst} />
            <IndividualGem gem="sapphire" count={gems.sapphire} />
            <IndividualGem gem="emerald" count={gems.emerald} />
            <IndividualGem gem="ruby" count={gems.ruby} />
            <IndividualGem gem="gold" count={gems.gold} />
        </div>
    );
}
