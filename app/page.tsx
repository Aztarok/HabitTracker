import GemCarousel from "@/components/gem-logic/gemCarousel";
import RenderGems from "@/components/gem-logic/renderGems";
import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <main className="flex h-full bg-slate-950 justify-center items-center flex-col">
            <h1 className="absolute top-4 text-2xl w-full justify-center font-medium text-white">
                <RenderGems />
            </h1>
            <GemCarousel />
        </main>
    );
}
