import { Roboto_Slab } from 'next/font/google';
const roboto_slab = Roboto_Slab({ subsets: ['latin'] });

export enum FONT_SIZES {
  SMALL = '16',
  MEDIUM = '28',
  LARGE = '44',
}

export default function SkewedTitle({ className="", text="", fg_color="", bg_color="", font_size=FONT_SIZES.SMALL}) { 
    return (
    <div className={`${className} flex justify-center h-1/3 relative`}>
        <div className={`${bg_color} h-fit p-8  -skew-x-12 absolute top-8  m-auto`}>
          <p className={`${roboto_slab.className} flex ml-auto mr-auto justify-center skew-x-12 text-[${font_size}px] font-[700]`}>
            {text}
          </p>
        </div>
        <div className={`${fg_color} h-fit p-8 mt-5 -skew-x-12 inset-x-2 relative`}>
          <p
            className={`${roboto_slab.className} flex ml-auto mr-auto justify-center skew-x-12 text-[${font_size}px] font-[700]`}
          >
            {text}
          </p>
        </div>
      </div>
    )
}