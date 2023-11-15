import "./contact-us-page.css"
import Image from 'next/image'

export default function ContactUs() {
    return (
        <div className="ContactUs">
            <div className="left-half">
                <h2 className="ContactUs__title"></h2>
                <div className="ContactUs__description"></div>
                <Image
                    src=""
                    alt=""
                    width="0"
                    height="0"
                />
            </div>
            <section className="right-half">
                <div className="ContactUs__name-area">
                    <div className="ContactUs__first-name"></div>
                    <div className="ContactUs__last-name"></div>
                </div>
                <div className="ContactUs__email"></div>
                <div className="ContactUs__message"></div>
                <button className="ContactUs__submit"></button>
            </section>
        </div>
    )
}