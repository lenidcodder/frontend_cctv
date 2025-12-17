import { type LucideIcon } from "lucide-react";
import "../styles/title.css"

export type TitleProps = {
    titleLabel: string;
    titleIcon: LucideIcon;
    buttonLabel: string;
    buttonIcon: LucideIcon;
    onClick?: () => void;
};

export default function Title(props: TitleProps) {
    return (
        <div className="title-container">
            <div className="title-button">
                <props.titleIcon size={48}/>
                <h1>{props.titleLabel}</h1>
            </div>
            <button onClick={props.onClick}>
                <props.buttonIcon size={16}/>
                {props.buttonLabel}
            </button>
        </div>
    )
}