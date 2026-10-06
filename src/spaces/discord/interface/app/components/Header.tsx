export default function Header() {
  return (
    <div className='p-4 flex justify-between items-center border-b-2 border-gray-800'>
        <div className='flex items-center gap-4'>
            <img
                className="size-16"
                src="/SSyncSpaceStationV5.png"
                alt="SSyncSpace Logo"
            />
            <div className="text-3xl font-bold">SSyncSpace</div>
        </div>
        <div className='divide-gray-800 flex items-center gap-4'>
            <img
                className="size-8"
                src="/notification.webp"
                alt="notification"
            />
            <div className='h-8 border-l border-gray-800 border'></div>
            <div className='flex gap-2 items-center w-60'>
                <div className='size-10 flex bg-amber-950 rounded-4xl items-center justify-center'>Img</div>
                <div>
                    <div className="font-bold">Zakaria</div>
                    <div className="font-light">Role</div>
                </div>
            </div>
        </div>
    </div>
  );
}
