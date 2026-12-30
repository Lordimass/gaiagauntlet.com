"use client"

import Image from "next/image";

import "./GameBanner.css"
import {useEffect, useRef} from "react";
interface Props {
    logoImage: string;
    bannerImage: string;
    reverse?: boolean;
    alterverses?: boolean;
    href?: string;
    forceCentred?: boolean;
    horizontallyResponsive?: boolean;
}

export default function GameBanner({
    bannerImage, logoImage, href,
    reverse = false,
    alterverses = false,
    forceCentred = false,
    horizontallyResponsive = false,
}: Props) {
    useEffect(() => {
        function parallax(e: MouseEvent) {
            const banner = bannerRef.current;
            if (!banner) return;
            const _w = window.innerWidth/2;
            const _h = window.innerHeight/2;
            const _mouseX = e.clientX;
            const _mouseY = e.clientY;
            const _pos = horizontallyResponsive
                ? _mouseX - _w : _mouseY - _h
            const _depth = reverse
                ? `${40 + _pos * -0.01}%`
                : `${50 + _pos * 0.01}%`;
            banner.style.backgroundPosition = `${_depth}`;
        }
        
        window.addEventListener("mousemove", parallax)
        return () => window.removeEventListener("mousemove", parallax)
    }, [reverse])

    const bannerRef = useRef<HTMLAnchorElement>(null);

    return <a
        className={"gameBanner" + (forceCentred ? " forceCentred" : "")}
        style={{backgroundImage: `url(${bannerImage})`}}
        ref={bannerRef}
        href={href}
    >
        <Image
            src={logoImage}
            className={"gameBannerLogo"}
            alt={"Game Logo"}
            width={800} height={500}
        />
        {alterverses ? <Alterverses/> : null}
    </a>
}

function Alterverses() {
    return <div className={"alterversesTag"}>
            <h1>Available on</h1>
            <Image
                src={"/branding/Logo_Alterverses.webp"}
                alt={"Alterverses"}
                width={160}
                height={40}
            />
    </div>
}