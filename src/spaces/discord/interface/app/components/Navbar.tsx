import { ReactNode, createElement } from "react"
import { IconProps, HomeIcon, PlaceholderIcon } from "./Icons"

interface NavElementProps {
    name: string;
    icon: string | React.FC<IconProps>;
    selected: boolean;
}

export function NavElement({ name, icon, selected }: NavElementProps) {
    return (
        <div className={`flex items-center rounded my-1 h-10 ${selected ? 'bg-blue-700' : ''}`}>
            {
            typeof icon === 'string' 
                ? <img className="mr-4 ml-2 size-10" src={icon} alt={`${name} icon`} />
                : createElement(icon, {className: "mr-4 ml-2 size-10"})
            }
            <div>{name}</div>
        </div>
    );
}


function ServerSelector({guildId, iconFile}: {guildId: string, iconFile: string}) {
    const imgSrc = (!guildId || !iconFile) 
        ? '/SSyncSpaceStationV5.png' 
        : `https://cdn.discordapp.com/icons/${guildId}/${iconFile}?size=64`

    return (
        <div className="mb-4">
            <div>Server</div>
            <div className="flex w-full bg-[#0d2443] h-20 rounded mt-2 items-center">
                <img
                    src={imgSrc}
                    className="size-16 rounded-4xl items-center justify-center mr-2 ml-2"></img>
                {/* <div className='size-16 flex bg-amber-950 rounded-4xl items-center justify-center mr-2 ml-2'>Img</div> */}
                <div className="">
                    <div className="font-bold">SSundee</div>
                    <div className="">Active</div>
                </div>
            </div>
        </div>
    )
}

function NavSection({children}: {children: ReactNode}) {
    return (
        <div className="pt-2 pb-2">
            {children}
        </div>
    )
}

export default function Navbar() {
  return (
    <div className='flex-2 p-4'>
        <ServerSelector
        guildId="552953312073220096"
        iconFile="a_42ea27a17616cb9bcf355418065c2770.png"
        />
        <div className="divide-y-2 divide-gray-800">
            <NavSection>
                <NavElement
                    name="Home"
                    icon={HomeIcon}
                    selected={false}
                />
                <NavElement
                    name="Events"
                    icon={PlaceholderIcon}
                    selected={true}
                />
                <NavElement
                    name="Calendar"
                    icon={PlaceholderIcon}
                    selected={false}
                />
                <NavElement
                    name="Event Drafts"
                    icon={PlaceholderIcon}
                    selected={false}
                />
                <NavElement
                    name="Signups"
                    icon={PlaceholderIcon}
                    selected={false}
                />
                <NavElement
                    name="Analytics"
                    icon={PlaceholderIcon}
                    selected={false}
                />
            </NavSection>
            <NavSection>
                <NavElement
                    name="Management"
                    icon={PlaceholderIcon}
                    selected={false}
                />
            </NavSection>
            <NavSection>
                <NavElement
                    name="Settings"
                    icon={PlaceholderIcon}
                    selected={false}
                />
            </NavSection>
        </div>
    </div>
  )
}