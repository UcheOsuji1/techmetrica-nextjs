import "./skewed-title.css"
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
        <div className={`bg-${bg_color} ${font_size} h-fit -skew-x-[48deg] translate-y-[8px] translate-x-[-23px] absolute`}>
          <p className={`SkewedTitle__text ${roboto_slab.className} flex ml-auto mr-auto justify-center skew-x-[48deg] font-[700]`}>
            {text}
          </p>
        </div>
        <div className={`bg-${fg_color} ${font_size} h-fit -skew-x-[48deg] relative`}>
          <p className={`SkewedTitle__text ${roboto_slab.className} flex ml-auto mr-auto justify-center skew-x-[48deg] font-[700]`}>
            {text}
          </p>
        </div>
      </div>
    )
}