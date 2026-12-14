export default function ScreenTV({children}) {
    return (
        // Lapisan putih luar = "layar TV" yang nutup penuh lubang frame.
        // Dulu pakai outline-[90px], tapi outline gak dirender sama di semua browser
        // (di beberapa browser layarnya jadi gak penuh). Jadi sekarang pakai div biasa
        // yang 90px lebih besar di tiap sisi + padding 90px.
        <div className="w-[calc(65%+180px)] h-[calc(65%+180px)] bg-white rounded-[145px] p-[90px] mt-[-10%] z-0">
            <div className="w-full h-full bg-white rounded-[55px] p-10 flex flex-col shadow-inner overflow-hidden">
                <div className="flex justify-center border-b-8 border-red-900/10 pb-4 mb-6 px-10 font-['Pixelify_Sans']">
                    <span className="text-[40px] font-bold text-red-950 uppercase">task</span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 px-2 custom-scrollbar">
                {/* LIST */}
                {children}
                </div>
            </div>
        </div>
    )
}
