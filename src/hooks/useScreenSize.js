import { useEffect, useState } from "react";

// Ukuran "kanvas" desain desktop (sama kayak frame di Figma: 1920 x 1080).
// Semua posisi px di layout TV dihitung dari ukuran ini.
export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

function readScreen() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    return {
        width,
        height,
        // Layar lebar & landscape (laptop, desktop, tablet tidur) -> pakai layout TV.
        // Selain itu (HP, tablet berdiri) -> pakai layout mobile.
        isDesktop: width >= 1024 && width > height,
        // Seberapa besar kanvas 1920x1080 harus dikecilin/dibesarin biar muat di layar.
        scale: Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT),
    };
}

export default function useScreenSize() {
    const [screen, setScreen] = useState(readScreen);

    useEffect(() => {
        const handleResize = () => setScreen(readScreen());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return screen;
}
