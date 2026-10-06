import { ReactNode } from "react"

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

function NavElement({name, iconFile, selected}: {name: string, iconFile: string, selected: boolean}) {

    return (
        <div className={'flex items-center rounded mt-1 mb-1 ' + (selected ? 'bg-blue-700' : '')}>
            <img className='mr-4 ml-2 size-10' src={iconFile} alt="nav icon"/>
            <div>{name}</div>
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
                    iconFile="/notification.webp"
                    selected={false}
                />
                <NavElement
                    name="Events"
                    iconFile="/notification.webp"
                    selected={true}
                />
                <NavElement
                    name="Calendar"
                    iconFile="/notification.webp"
                    selected={false}
                />
                <NavElement
                    name="Event Drafts"
                    iconFile="/notification.webp"
                    selected={false}
                />
                <NavElement
                    name="Signups"
                    iconFile="/notification.webp"
                    selected={false}
                />
                <NavElement
                    name="Analytics"
                    iconFile="/notification.webp"
                    selected={false}
                />
            </NavSection>
            <NavSection>
                <NavElement
                    name="Management"
                    iconFile="/notification.webp"
                    selected={false}
                />
            </NavSection>
            <NavSection>
                <NavElement
                    name="Settings"
                    iconFile="/notification.webp"
                    selected={false}
                />
            </NavSection>
        </div>
    </div>
  )
}