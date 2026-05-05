import { create } from "zustand";
import { persist } from "zustand/middleware";

type GemType = "sapphire" | "ruby" | "emerald" | "amethyst" | "gold";

type GemStore = {
    gems: Record<GemType, number>;
    rollCredits: number;

    addGem: (gem: GemType) => void;
    removeGem: (gem: GemType) => void;

    completeTask: () => void;
    canRollGems: () => boolean;
    useRollCredits: () => boolean;
};

export const useGemStore = create<GemStore>()(
    persist(
        (set, get) => ({
            gems: {
                sapphire: 0,
                ruby: 0,
                emerald: 0,
                amethyst: 0,
                gold: 0,
            },
            rollCredits: 0,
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
            completeTask: () =>
                set((state) => ({
                    rollCredits: state.rollCredits + 1,
                })),
            canRollGems: () => {
                return get().rollCredits > 0;
            },
            useRollCredits: () => {
                const canRoll = get().canRollGems();

                if (!canRoll) return false;

                set((state) => ({
                    rollCredits: state.rollCredits - 1,
                }));

                return true;
            },
        }),
        {
            name: "gem-store",
        },
    ),
);
