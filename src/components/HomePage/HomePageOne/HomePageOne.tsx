import "./HomePageOne.css"

export default function HomePageOne() {
    return (
        <section className="HomePageOne">
            <div className="HomePageOne__left-side">
                <h2 className="left-side__heading"></h2>
                <span className="left-side__text"></span>
                <div className="left-side__buttons">
                    <button className="left-side__button"></button>
                    <button className="left-side__button"></button>
                </div>
                <span className="left-side__subtext"></span>
            </div>
            <div className="HomePageOne__right-side">
                <h2 className="right-side__heading"></h2>
                <img src="" alt="" className="right-side__game" />
            </div>
        </section>
    )
}