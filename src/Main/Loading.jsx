import { motion } from "motion/react";

export default function Loading({ gender }) {
    return (
        <div className="relative h-dvh w-full overflow-hidden bg-[#000714] flex flex-col items-center justify-end pb-[6vh] px-6 font-['Pixelify_Sans'] text-white">
            {/* Gambar DVD full 1 layar (kayak background).
                object-cover = gambar dibesarin sampe nutup layar.
                Di HP berdiri pakai object-contain biar logo DVD gak kepotong
                (warna latar gambarnya sama persis #000714, jadi tetap keliatan full).
                object-[50%_70%] = geser gambar dikit ke atas biar tulisan VIDEO gak ketiban loading bar. */}
            <img
                src="/IMG_TODO/LOADING/image 9.png"
                alt="Loading"
                className="absolute inset-0 w-full h-full object-cover object-[50%_70%] portrait:object-contain pointer-events-none"
            />

            {/* Container Loading Bar (di atas gambar, nempel bawah) */}
            <div className="relative flex flex-col items-start w-full max-w-[736px]">
                {/* Teks Loading */}
                <p className="text-4xl mb-2 tracking-widest">loading...</p>

                {/* Outer Bar (Background) */}
                <div className="w-full h-8 bg-[#323d52] relative overflow-hidden">
                    {/* Inner Bar (The Progress) */}
                    <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                            duration: 3, // Kecepatan loading 3 detik
                            ease: "steps(10, end)", // Efek patah-patah biar makin kerasa Pixel Art
                            repeat: Infinity
                        }}
                        className="h-full bg-[#1b56ce] shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                    />

                    {/* Efek Highlight/Kilauan tipis di bar (opsional, biar mirip gambar) */}
                    <div className="absolute inset-0 w-full h-full pointer-events-none border-t-2 border-white/10" />
                </div>
            </div>

            <p className="relative mt-6 text-xl text-gray-400 animate-pulse">CHANGING TO {gender === "man" ? "WOMAN" : "MAN"}...</p>
        </div>
    )
}