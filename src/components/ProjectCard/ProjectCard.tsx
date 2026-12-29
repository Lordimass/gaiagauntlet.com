import Image from "next/image";
import "./ProjectCard.css"
import {Button} from "react-bootstrap";

export interface Project {
    image?: string
    imageAlt?: string
    name: string
    description: string
    tags?: string[]
    href: string
    githubHref?: string
}

export default function ProjectCard({proj}: {proj: Project}) {
    return <article className="projectCard">
        <a className={"project-card-image"} href={proj.href}>
            {proj.image
                ? <Image src={proj.image} width={350} height={350} alt={proj.imageAlt ?? ""}/>
                : null
            }
        </a>
        <div className={"project-card-info"}>
            <div>
                <h3>{proj.name}</h3>
                <p>{proj.description}</p>
            </div>
            <div className="tagRow">
                {proj.tags?.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className={"project-buttons"}>
                <Button href={proj.href} className="project-link">Open project</Button>
                {proj.githubHref ?
                    <Button href={proj.githubHref} className={"github-button"}>
                        <Image src="/icons/Github.png" width={32} height={32} alt={"Github Icon"}/>
                    </Button>
                    : null}

            </div>

        </div>
    </article>
}