"use client"

import Image from "next/image";

import "./GameBanner.css"
import {useEffect, useRef} from "react";
interface Props {
    logoImage: string;
    bannerImage: string;
    reverse?: boolean;
}

export default function GameBanner({bannerImage, logoImage, reverse = false}: Props) {
    function parallax(e: MouseEvent) {
        const banner = bannerRef.current;
        if (!banner) return;
        const _w = window.innerWidth/2;
        const _h = window.innerHeight/2;
        const _mouseX = e.clientX;
        const _mouseY = e.clientY;
        const _depth = reverse
            ? `${45 + (_mouseY - _w) * -0.01}%`
            : `${45 + (_mouseY - _w) * 0.01}%`;
        console.log(_depth)
        banner.style.backgroundPosition = `${_depth}`;
    }

    useEffect(() => {
        window.addEventListener("mousemove", parallax)
        return () => window.removeEventListener("mousemove", parallax)
    }, [])

    const bannerRef = useRef<HTMLDivElement>(null);

    return <div
        className="gameBanner"
        style={{backgroundImage: `url(${bannerImage})`}}
        ref={bannerRef}
    >;
        <Image
            src={logoImage}
            className={"gameBannerLogo"}
            alt={"Game Logo"}
            width={800} height={500}
        />
    </div>
}