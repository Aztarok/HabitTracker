import GemCarousel from "@/components/gem-logic/gemCarousel";
import RenderGems from "@/components/gem-logic/renderGems";
import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <main className="flex h-full bg-slate-950 justify-center items-center flex-col">
            <RenderGems />
            <GemCarousel />
            <Button className="cursor-pointer p-8 text-2xl" variant="destructive">
                That was the wrong move
            </Button>
        </main>
    );
}
