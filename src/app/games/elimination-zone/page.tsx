"use client";

import Image from "next/image";
import GameBanner from "@/components/GameBanner/GameBanner";

import "../global.css"
import "./global.css"
import {useState} from "react";

const VIDEO_IDS = [
    "oNZAmTRZu0g", // Farren
    "sN3J12a5Y8M", // Oat
    "6cKu5lzPh-U", // Lordi
    "2fMeYYhPCuk", // Ohrisk
    "73KiKWxytQU", // Edilan
    "Wc2iug3rNc4", // Dinch
    "wlnREehxC-8", // Flash
    "krIzfarKBzs", // Chayzur
    "kHEELJ45D-8", // Hytro
    "GCdiP-2OdoY", // Stormy
    "GU_1MbFItYk", // Hytro
    "7Lqvzj3pESc", // Aemilius
    "19SoVBpAimc", // Hytale Podcast Shit Post
    "pslfrYN2v4U", // Flash
    "O0wpynE6FBI", // Taf
    "2vi2RbAeUfA", // Taf
    "Knv6NhUo_Ss", // XSpree
    "evtnhdJRBIM", // XSpree
    "bJLpXeverBo", // Oat
    "I9ChHouA_5c", // Redjagoon
]

export default function Page() {
    const [gaiaCityExpanded, setGaiaCityExpanded] = useState(false);
    const [postApocExpanded, setPostApocExpanded] = useState(false);
    const [lavaJapaneseExpanded, setLavaJapaneseExpanded] = useState(false);
    const [iceKingdomExpanded, setIceKingdomExpanded] = useState(false);
    const [pirateBayExpanded, setPirateBayExpanded] = useState(false);
    const [mushroomJungleExpanded, setMushroomJungleExpanded] = useState(false);

    function reset() {
        setGaiaCityExpanded(false);
        setPostApocExpanded(false);
        setPirateBayExpanded(false);
        setLavaJapaneseExpanded(false);
        setIceKingdomExpanded(false);
        setMushroomJungleExpanded(false);
    }

    return <>
        <div className={"navbarSpacer"}/>
        <main>
            <div className={"header"}>
                <GameBanner
                    bannerImage={"/branding/ez/banner.webp"}
                    logoImage={"/branding/Logo.png"}
                    forceCentred={true} horizontallyResponsive={true} reverse={true}
                />
            </div>

            <div className={"split"}>
                <div className={"splitContainer"}>
                    <div className={"info-box"}>
                        <p>
                            <b>Elimination Zone</b> is a game inspired by The Hunger Games. Up to 40 players fight to be the
                            last
                            standing in a giant, circular, 6 segment arena whilst avoiding the void which consumes each segment
                            as the game progresses.
                        </p>
                    </div>
                    <Image
                        src={"/branding/ez/onyxiumLongsword.webp"} alt={""}
                        aria-disabled={true}
                        width={700} height={250}
                    />
                </div>
                <div id={"ezMap"}>
                    <Image
                        src={"/branding/ez/map.svg"} alt={""}
                        aria-disabled={true}
                        width={400} height={400}
                    />
                    <Image
                        src={"/branding/ez/map.webp"} alt={""}
                        aria-disabled={true}
                        width={400} height={400}
                    />
                </div>
            </div>

            <div id={"zones"}>
                <div className={"GaiaCity" + (gaiaCityExpanded ? " expanded" : "")} onClick={() => {reset(); setGaiaCityExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Gaia City</h1></div>
                </div>
                <div className={"PostApoc" + (postApocExpanded ? " expanded" : "")} onClick={() => {reset(); setPostApocExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Post Apocalyptic</h1></div>
                </div>
                <div className={"LavaJapanese" + (lavaJapaneseExpanded ? " expanded" : "")} onClick={() => {reset(); setLavaJapaneseExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Lava Japanese</h1></div>
                </div>
                <div className={"IceKingdom" + (iceKingdomExpanded ? " expanded" : "")} onClick={() => {reset(); setIceKingdomExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Ice Kingdom</h1></div>
                </div>
                <div className={"PirateBay" + (pirateBayExpanded ? " expanded" : "")} onClick={() => {reset(); setPirateBayExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Pirate Bay</h1></div>
                </div>
                <div className={"MushroomJungle" + (mushroomJungleExpanded ? " expanded" : "")} onClick={() => {reset(); setMushroomJungleExpanded(!gaiaCityExpanded)}}>
                    <div><h1>Mushroom Jungle</h1></div>
                </div>
            </div>

            <h1>Videos</h1>
            <div className={"mediaGrid"}>
                {VIDEO_IDS.map((vid, i) => {
                    return <iframe width="420" height="235" key={i}
                            src={"https://www.youtube.com/embed/" + vid}>
                    </iframe>
                })}
            </div>
            <p>Don't see your video? If you participated in GG0 or GG1 in 2026 Contact Lordimass on Discord!</p>
        </main>
    </>
}