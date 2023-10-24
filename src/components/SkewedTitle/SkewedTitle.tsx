import "./SkewedTitle.css"
import { Roboto_Slab } from 'next/font/google';
const roboto_slab = Roboto_Slab({ subsets: ['latin'] });

export enum FONT_SIZES {
  SMALL = 'SkewedTitle__small',
  MEDIUM = 'SkewedTitle__medium',
  LARGE = 'SkewedTitle__large ',
}

export default function SkewedTitle({ className="", text="", fg_color="", bg_color="", font_size=FONT_SIZES.SMALL}) { 
    return (
    <div className={`${className} SkewedTitle flex justify-center relative select-none`}>
        <div className={`bg-${bg_color} h-fit p-8 -skew-x-12 absolute top-8  m-auto`}>
          <p className={`SkewedTitle__text ${roboto_slab.className} ${font_size} flex ml-auto mr-auto justify-center skew-x-12 font-[700]`}>
            {text}
          </p>
        </div>
        <div className={`bg-${fg_color} h-fit p-8 mt-5 -skew-x-12 inset-x-2 relative`}>
          <p className={`SkewedTitle__text ${roboto_slab.className} ${font_size} flex ml-auto mr-auto justify-center skew-x-12 font-[700]`}>
            {text}
          </p>
        </div>
      </div>
    )
}