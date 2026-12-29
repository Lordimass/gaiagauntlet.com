import Image from "next/image";
import styles from "./page.module.css";
import Creators from "@/components/Creators/Creators";
import ImageMarquee from "@/components/ImageMarquee/ImageMarquee";
import staff from "../../public/json/gg_team.json"
import special_thanks from "../../public/json/special_thanks.json"
import old_staff from "../../public/json/gg_old_team.json"
import ProjectCard, {Project} from "@/components/ProjectCard/ProjectCard";
import Header from "@/app/Header";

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
        description: "They're snowballs, what more could you want? As featured in the Gaia Gauntlet Thanksmas Event \"How the Trork stole Thankmas\"",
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

            <main className={styles.main}>
                <div className={styles.intro}>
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

                    {/*<h2>Competing Teams</h2>*/}
                    {/*<Teams/>*/}

                    <div className={"info-box"}>
                        <h2 id={"team"}>The GG Team</h2>
                        <Creators people={staff.people} textType={"quote"}/>
                    </div>

                    <div className="info-box">
                        <h2 id={"contributors"}>With special thanks to...</h2>
                        <p>
                            We wouldn&#39;t be able to do this without help from the community. Thank you everyone!
                        </p>
                        <Creators people={special_thanks.people} theme={"silver"}/>
                    </div>

                    <div className="info-box">
                        <h2 id={"previous-staff"}>Previous Staff</h2>
                        <p>
                            Some people have contributed to Gaia Gauntlet immensely, but are unfortunately not part of our
                            core team any longer. That doesn&#39;t mean we don&#39;t still want to say thank you though!
                        </p>
                        <Creators people={old_staff.people} textType={"quote"}/>
                    </div>

                    <div className="info-box">
                        <blockquote>
                            &#34;I&#39;m just one part of the team of people who work on making Gaia Gauntlet a reality. We all do
                            this out of passion and love for the community, and none of us are paid, so we really appreciate
                            your support. Thank you to everyone who contributed to making this project a reality, you&#39;re
                            all amazing!&#34;
                        </blockquote>
                        <p className={"align-self-start"}>- Lordimass</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
