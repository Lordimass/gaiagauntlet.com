"use client"

import Image from "next/image";

import "./GameBanner.css"
import {useEffect, useRef} from "react";
interface Props {
    logoImage: string;
    bannerImage: string;
    reverse?: boolean;
    alterverses?: boolean;
}

export default function GameBanner({
    bannerImage,
    logoImage,
    reverse = false,
    alterverses = false,
}: Props) {
    useEffect(() => {
        function parallax(e: MouseEvent) {
            const banner = bannerRef.current;
            if (!banner) return;
            const _w = window.innerWidth/2;
            const _h = window.innerHeight/2;
            const _mouseX = e.clientX;
            const _mouseY = e.clientY;
            const _depth = reverse
                ? `${40 + (_mouseY - _w) * -0.01}%`
                : `${40 + (_mouseY - _w) * 0.01}%`;
            banner.style.backgroundPosition = `${_depth}`;
        }
        
        window.addEventListener("mousemove", parallax)
        return () => window.removeEventListener("mousemove", parallax)
    }, [reverse])

    const bannerRef = useRef<HTMLDivElement>(null);

    return <div
        className="gameBanner"
        style={{backgroundImage: `url(${bannerImage})`}}
        ref={bannerRef}
    >
        {alterverses ? <Alterverses/> : null}
        <Image
            src={logoImage}
            className={"gameBannerLogo"}
            alt={"Game Logo"}
            width={800} height={500}
        />
    </div>
}

function Alterverses() {
    return <div className={"alterversesTagContainer"}>
        <div className={"alterversesTag"}>
            <h1>Available on</h1>
            <Image
                src={"/branding/Logo_Alterverses.webp"}
                alt={"Alterverses"}
                width={190}
                height={50}
            />
        </div>
    </div>
}