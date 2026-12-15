import { useContext, useState } from "react";
import BGMain from "../Components/BGMain";
import ManAsset from "../Components/IMG/Man/ManAsset";
import { EmoteContext, GenderContext } from "./TodoContext";
import Emote from "../Components/Emote";
import Title from "../Components/Title";
import List from "./List";
import TvFrame from "../Components/TvFrame";
import ScreenTV from "../Components/ScreenTv";
import Form from "./Form";
import GenderToggle from "./toggle";
import WomanAsset from "../Components/IMG/Woman/WomanAsset";
import Stage from "../Components/Stage";
import MobileLayout from "./MobileLayout";
import useScreenSize from "../hooks/useScreenSize";

export default function Man() {
    const [currentMood, setCurrentMood] = useState('/IMG_TODO/EMOTE/Happy.png')
    const {gender} = useContext(GenderContext)
    const {isDesktop, scale, width, height} = useScreenSize()

    return (
        <BGMain showSideStrips={isDesktop}>
            <EmoteContext.Provider value={{ currentMood, setCurrentMood }}>
                {isDesktop ? (
                    // LAYOUT DESKTOP: desain TV asli (1920x1080), di-scale biar muat di layar
                    <Stage scale={scale} width={width} height={height}>
                        {gender === "man" ? <ManAsset /> : <WomanAsset />}

                        <div className="relative z-10 mx-auto w-full max-w-[1300px] h-full flex justify-center items-center">
                            <Emote />

                            <GenderToggle/>
                            <div className="absolute  bottom-[-20px] z-10 w-[1038px] h-[982px] flex items-center justify-center">

                                <Title />

                                {/* //* 1. LAYAR PUTIH (Kecil & Masuk Frame)  */}
                                <ScreenTV>
                                    <List />
                                </ScreenTV>
                                {/* 2. FRAME TV (Ukuran 1300-an px sesuai aset asli) */}
                                <TvFrame />
                                <div className="absolute inset-0 z-30 pointer-events-none">

                                    <Form />
                                </div>
                            </div>
                        </div>
                    </Stage>
                ) : (
                    // LAYOUT MOBILE: HP & tablet berdiri, susunan atas-ke-bawah biasa
                    <MobileLayout />
                )}
            </EmoteContext.Provider>

        </BGMain>
    )
}
