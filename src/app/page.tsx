import Image from "next/image";
import styles from "./page.module.css";
import Creators from "@/components/Creators/Creators";
import ImageMarquee from "@/components/ImageMarquee/ImageMarquee";

import ProjectCard, {Project} from "@/components/ProjectCard/ProjectCard";
import Header from "@/app/Header";
import GameBanner from "@/components/GameBanner/GameBanner";

const CAROUSEL_IMAGES: string[] = [
    "/screenshots/Hytale2026-11-22_19-37-27.webp",
    "/screenshots/post1.webp",
    "/screenshots/Hytale2026-12-11_16-47-39.webp",
    "/screenshots/post2.webp",
    "/screenshots/Hytale2026-11-22_20-50-41.webp",
    "/screenshots/post3.webp",
    "/branding/thankmas/Background.png",
    "/screenshots/post4.webp"
]

const PROJECTS: Project[] = [
    {
        name: "Gauntlet",
        description: "Abstracted game logic library for our games. Create your own minigames for Hytale using our custom tooling! ",
        href: "https://www.curseforge.com/hytale/mods/gauntlet",
        githubHref: "https://github.com/Gaia-Gauntlet/Gauntlet",
        image: "/branding/mods/Icon_Gauntlet.png",
    },
    {
        name: "Camera Sequence Assets",
        description: "An asset based tool for creating cutscenes. Designed for cameras, but supports complex sequencing.",
        href: "https://www.curseforge.com/hytale/mods/camera-sequence-assets",
        githubHref: "https://github.com/Gaia-Gauntlet/Camera-Sequence-Assets",
        image: "/branding/mods/CameraSequenceAssets.svg",
    },
    {
        name: "Simple Snowballs",
        description: "They're snowballs, what more could you want? As featured in the Gaia Gauntlet Thanksmas Event \"How the Trinch stole Thankmas\"",
        href: "https://www.curseforge.com/hytale/mods/simple-snowballs",
        githubHref: "https://github.com/Gaia-Gauntlet/Snowballs",
        image: "/branding/mods/SimpleSnowballs.png",
    },
    {
        name: "Loot Fountains",
        description: "Adds functionality for custom chests which release their loot as dropped items instead of providing an interface.",
        href: "https://www.curseforge.com/hytale/mods/loot-fountains",
        githubHref: "https://github.com/Gaia-Gauntlet/Loot-Fountains",
        image: "/branding/mods/Loot Fountains.svg",
    }
]

export default function Home() {

    return (
        <div className={styles.page}>
            <Header/>

            <div className={styles.mainHeader}>
                <Image
                    src="/uiElements/ContainerDecoration.png"
                    width={200} height={16}
                    aria-hidden="true"
                    alt=""
                />
                <div id={styles.mainHeaderText}>
                    <h1>One event.<br/> Countless creators.<br/> One champion.</h1>
                    <Image
                        src="/branding/5_point_tree.svg"
                        width={100} height={100}
                        alt={"An icon of a five point tree with nodes at the end of each branch."}
                    />
                </div>

                <div className={styles.treeContainer}>
                    <Image
                        className={styles.headerTree}
                        id={styles.treeLeft}
                        src="/oilPaintAssets/leftTree.png"
                        alt={""}
                        aria-disabled={true}
                        width={450}
                        height={500}
                        priority
                    />
                    <Image
                        className={styles.headerTree}
                        id={styles.treeRight}
                        src="/oilPaintAssets/RightTree.png"
                        alt={""}
                        aria-disabled={true}
                        width={450}
                        height={500}
                        priority
                    />
                </div>
                <Image
                    src="/uiElements/ContainerDecoration.png"
                    width={200} height={16}
                    aria-hidden="true"
                    alt=""
                />
            </div>

            <ImageMarquee images={CAROUSEL_IMAGES} />

            <GameBanner
                bannerImage={"/branding/ez/banner.webp"}
                logoImage={"/branding/Logo.png"}
                alterverses={true}
                href={"/games/elimination-zone"}
            />
            <GameBanner
                bannerImage={"/branding/thankmas/banner.webp"}
                logoImage={"/branding/thankmas/Logo_Thankmas_Subtitled.png"}
                reverse={true}
                alterverses={true}
                href={"/games/how-the-trinch-stole-thankmas"}
            />

            <main className={styles.main}>
                <div className={"intro"}>
                    <div className={"info-box"}>
                        <h2>Gaia Gauntlet Mods</h2>
                        <p>
                            Running events like these requires a lot of infrastructure. Most of which, players are
                            (hopefully) unaware of. But if you want to make games in Hytale like ours, or find a use case
                            for our tools, they&#39;re all open source and available to download below! Enjoy :)
                        </p>
                        <div id="projects" className={styles.projects}>
                            {PROJECTS.map((proj, i) => <ProjectCard key={i} proj={proj}/>)}
                        </div>
                    </div>
                    <hr/>
                </div>
            </main>
        </div>
    );
}
