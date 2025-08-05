import { Avatar } from '@mantine/core';
import { IconBrandPushover,IconBell,IconSettings } from '@tabler/icons-react';

const Header =()=>{
    return <div className="w-full bg-black h-28 px-6 text-white flex justify-between items-center">
        <div className='flex gap-2 items-center'>
            <IconBrandPushover className='h-10 w-10' stroke={1.25}/>
            <div className='text-2xl font-semibold'>Intern</div>
        </div>
        <div className='flex gap-3'>
            <a href="">Find Jobs</a>
            <a href="">Find Talent</a>
            <a href="">Upload Job</a>
            <a href="">About Us</a>
        </div>
        <div className='flex gap-5 items-center'>
            <IconBell/>
            <div className='flex items-center gap-1'>
                <div>Sahil</div>
                <Avatar src="avatar.png" alt="it's me" />
            </div>
            <IconSettings/>
        </div>
    </div>
}
export default Header; 