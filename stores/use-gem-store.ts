import { create } from "zustand";
import { persist } from "zustand/middleware";

type GemType = "sapphire" | "ruby" | "emerald" | "amethyst" | "gold";

type GemStore = {
    gems: Record<GemType, number>;
    addGem: (gem: GemType) => void;
    removeGem: (gem: GemType) => void;
};

export const useGemStore = create<GemStore>()(
    persist(
        (set) => ({
            gems: {
                sapphire: 0,
                ruby: 0,
                emerald: 0,
                amethyst: 0,
                gold: 0,
            },
            addGem: (gem) =>
                set((state) => ({
                    gems: {
                        ...state.gems,
                        [gem]: state.gems[gem] + 1,
                    },
                })),
            removeGem: (gem) =>
                set((state) => ({
                    gems: {
                        ...state.gems,
                        [gem]: Math.max(0, state.gems[gem] - 1),
                    },
                })),
        }),
        {
            name: "gem-store",
        },
    ),
);
