import Image from 'next/image'
import profile_pic from "./profile-pic.png"
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function ProfilePicture({ name="" }) {
    return (
        <div className="ProfilePicture flex items-center gap-x-8 cursor-pointer">
            <div className={`${raleway.className} text-[18px] font-[600]`}>
                Hi, Parker
            </div>
            <Image
                src={profile_pic}
                alt="Profile Picture"
                width="47"
                height="47"
            />
        </div>
    )
}