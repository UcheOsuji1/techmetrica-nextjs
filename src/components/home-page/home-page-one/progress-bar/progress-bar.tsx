import "./progress-bar.css";
import Bar from "./bar"
import Star from "./star";

export default function ProgressBar({ progress = 0 }) {
    
    const clampedProgress = Math.min(1, Math.max(0, progress));

    return (
        <div className="ProgressBar">
            <Bar level={clampedProgress}/>
            <div className="stars-area">
                <Star className={`stars-area__star`} filled={clampedProgress >= 0.33 ? true : false}/>
                <Star className={`stars-area__star`} filled={clampedProgress >= 0.66 ? true : false}/>
                <Star className={`stars-area__star`} filled={clampedProgress >= 1 ? true : false}/>
            </div>
        </div>
    )
}