"use client";

import styles from "@/app/page.module.css";
import {useEffect, useRef} from "react";
import Image from "next/image";

export default function Header() {
    function parallax(e: MouseEvent) {
        const header = headerRef.current;
        if (!header) return;
        const _w = window.innerWidth/2;
        const _h = window.innerHeight/2;
        const _mouseX = e.clientX;
        const _mouseY = e.clientY;
        const _depth1 = `${130 - (_mouseX - _w) * 0.002}% ${50 - (_mouseY - _h) * 0.01}%`;
        const _depth2 = `${30 - (_mouseX - _w) * 0.001}% ${50 - (_mouseY - _h) * 0.002}%`;
        const _depth3 = `${0 - (_mouseX - _w) * 0.002}% ${- (_mouseY - _h) * 0.001}%`;
        const _depth4 = `${70 - (_mouseX - _w) * 0.002}% ${- (_mouseY - _h) * 0.001}%`;
        const _depth5 = `${80 - (_mouseX - _w) * 0.001}% ${-20 - (_mouseY - _h) * 0.002}%`;
        header.style.backgroundPosition = `${_depth1}, ${_depth2}, ${_depth3}, ${_depth4}, ${_depth5}`;
    }

    useEffect(() => {
        window.addEventListener("mousemove", parallax)
        return () => window.removeEventListener("mousemove", parallax)
    }, [])

    const headerRef = useRef<HTMLDivElement>(null);

    return (<div
        className={styles.headerContainer}
        ref={headerRef}>
        <div className={styles.header}>
            <Image
                className={styles.logo}
                id={styles.ggLogo}
                src="/branding/Logo.png"
                alt="Gaia Gauntlet logo"
                width={500}
                height={300}
                priority
            />
            <h1>Hytale Creator Events</h1>
            <hr/>
            <p>Custom and original games built in Hytale, hosted as a creator event, then released for you to play too!</p>
        </div>
    </div>)
}