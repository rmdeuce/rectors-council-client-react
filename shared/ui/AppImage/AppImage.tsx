import { ImagesConf } from "@/shared/configs/images"
import Image, { ImageProps } from "next/image"
import { useState } from "react";

interface IAppImageProps extends ImageProps {
    width: number;
    height: number;
};

export const AppImage = (props: IAppImageProps) => {
    const [currentImage, setCurrentImage] = useState(props.src);

    return <Image {...props} src={currentImage} onError={e => setCurrentImage(ImagesConf.notFound)}/>
}