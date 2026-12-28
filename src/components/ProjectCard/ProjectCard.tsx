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
            <Button href={proj.href}>Open project</Button>
        </div>
    </article>
}