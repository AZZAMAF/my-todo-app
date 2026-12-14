import { useContext } from "react";
import { Plus } from "lucide-react";
import List from "./List";
import { EmoteContext, GenderContext, TodoContext, TodoDispatchContext } from "./TodoContext";
import { MOODS } from "../Components/MoodButton";

// Layout khusus layar kecil (HP & tablet berdiri).
// Isinya sama kayak versi TV, cuma disusun atas-ke-bawah pakai flexbox,
// jadi gak ada posisi px manual yang bisa "lari" keluar layar.
export default function MobileLayout() {
    const { gender, handleSwitchGender } = useContext(GenderContext);
    const { currentMood, setCurrentMood } = useContext(EmoteContext);
    const state = useContext(TodoContext);
    const dispatch = useContext(TodoDispatchContext);

    const isMan = gender === "man";
    const text = state?.inputValue || "";
    const accent = isMan ? "bg-sec-maroon border-sec-maroon" : "bg-sec-dark border-sec-dark";
    const frame = isMan ? "border-sec-maroon" : "border-sec-dark";

    const strokeStyle = {
        WebkitTextStroke: "6px #BD202E",
        paintOrder: "stroke fill",
        filter: "drop-shadow(4px 4px 0px rgba(0,0,0,1))",
    };

    function handleSubmit(e) {
        e.preventDefault();
        if (!text) return;
        dispatch({ type: "ADD_TODO", payload: text });
    }

    return (
        // overflow-y-auto: kalau layarnya pendek (HP tidur), halaman bisa di-scroll
        <div className="relative z-10 h-full overflow-y-auto">
        <div className="mx-auto flex h-full w-full max-w-xl flex-col gap-4 p-4 font-['Pixelify_Sans']">
            {/* HEADER: judul + tombol ganti tema */}
            <header className="flex items-center justify-between gap-3">
                <h1 style={strokeStyle} className="text-5xl italic text-white leading-tight">
                    {isMan ? "MAN" : "WOMAN"}...
                </h1>
                <button
                    type="button"
                    onClick={handleSwitchGender}
                    className={`rounded-full border-4 px-4 py-2 text-lg text-white uppercase shadow-lg active:scale-95 ${accent}`}
                >
                    {isMan ? "Woman" : "Man"} ⇄
                </button>
            </header>

            {/* MOOD: emote sekarang + pilihan emote */}
            <section className="flex items-center gap-3 rounded-2xl bg-white/90 p-3 shadow-lg">
                <img src={currentMood} alt="current-mood" className="h-14 w-14 object-contain" />
                <span className="text-xl italic text-red-950">My Mood</span>
                <div className="ml-auto flex gap-2">
                    {MOODS.map((mood) => (
                        <button
                            key={mood.id}
                            type="button"
                            aria-label={mood.label}
                            onClick={() => setCurrentMood(mood.Image)}
                            className={`h-11 w-11 rounded-full border-4 p-0.5 transition-transform active:scale-90
                                ${currentMood === mood.Image ? accent : "border-transparent bg-red-50"}`}
                        >
                            <img src={mood.Image} alt="" className="h-full w-full object-contain" />
                        </button>
                    ))}
                </div>
            </section>

            {/* LAYAR TASK: ambil sisa tinggi layar, list-nya bisa di-scroll */}
            <section className={`flex min-h-[260px] flex-1 flex-col rounded-[32px] border-8 bg-white p-4 shadow-xl ${frame}`}>
                <h2 className="border-b-4 border-red-900/10 pb-2 mb-2 text-center text-3xl font-bold uppercase text-red-950">
                    task
                </h2>
                <div className="min-h-0 flex-1 overflow-y-auto">
                    <List />
                </div>
            </section>

            {/* FORM: input + tombol tambah */}
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <input
                    type="text"
                    placeholder="What U Ganna Do?.."
                    value={text}
                    onChange={(e) => dispatch({ type: "SET_INPUT", payload: e.target.value })}
                    className={`min-w-0 flex-1 h-14 rounded-full border-4 bg-white px-5 text-xl italic text-red-900
                        placeholder-red-900/50 outline-none ${frame}`}
                />
                <button
                    type="submit"
                    aria-label="Add task"
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 text-white shadow-xl active:scale-95 ${accent}`}
                >
                    <Plus size={32} strokeWidth={3} />
                </button>
            </form>
        </div>
        </div>
    );
}
