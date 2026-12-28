import "./ImageMarquee.css"
import Image from "next/image"

interface Props {
    images: string[];
}

export default function ImageMarquee({ images }: Props) {
    shuffle(images)
    const duplicatedImages = [...images, ...images, ...images, ...images, ...images, ...images];
    
    return (
        <div className="wrapper-marquee">
            <div className="marquee-border" id="top-marquee-border" aria-hidden="true"/>
            <div className={"track"} style={{animation: "scroll " + 30*images.length + "s linear infinite"}}>
                {duplicatedImages.map((src, index) => (
                    <div key={index} className={"item"}>
                        <Image
                            src={src}
                            alt=""
                            width={640}
                            height={360}
                        />
                    </div>
                ))}
            </div>
            <div className="marquee-border" id="bottom-marquee-border" aria-hidden="true"/>
        </div>
    );
}

function shuffle(array: unknown[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}