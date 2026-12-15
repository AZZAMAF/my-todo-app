import { useContext } from "react"
import { GenderContext } from "../Main/TodoContext"

export default function BGMain({ children, showSideStrips = true }) {
    const {gender} = useContext(GenderContext)


    return (
       // h-dvh = tinggi layar yang "beneran" keliatan (di HP gak ketutup address bar)
       <div className={`relative w-full h-dvh overflow-hidden transition-colors duration-500 
        ${ gender === "woman" ? "bg-[#FFFCEB]" : "bg-[#1B3022]"}`}>
            
            {/* Background Image / Grid */}
            <img
                src={gender === "woman" ? "/IMG_TODO/IMG-WOMAN/image 7.png" : "/IMG_TODO/IMG-Man/BG-Man.png"}
                alt="Background Texture"
                className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
            />

            {/* AKSEN PINK L & R (Cuma muncul pas Woman, dan cuma di layar lebar) */}
            {gender === "woman" && showSideStrips && (
                <>
                    {/* Sisi Kiri */}
                    <div className="absolute left-0 top-0 h-full w-[13%] bg-[#F9F4D7] border-r-4 border-pink-200 z-0" />
                    {/* Sisi Kanan */}
                    <div className="absolute right-0 top-0 h-full w-[13%] bg-[#F9F4D7] border-l-4 border-pink-200 z-0" />
                </>
            )}

            {children}
        </div>
    )
}
