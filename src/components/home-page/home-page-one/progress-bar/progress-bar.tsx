import "./progress-bar.css";
import Bar from "./bar"
import Star from "./star";

export default function ProgressBar() {
    return (
        <div className="ProgressBar">
            <Bar />
            <div className="stars-area">
                <Star className='stars-area__star' filled={true} />
                <Star className='stars-area__star' />
                <Star className='stars-area__star' />
            </div>
        </div>
    )
}