import OrangeUnfilledButton from "../buttons/orange-unfilled-button/orange-unfilled-button"
import "./contact-us-page.css"
import Image from 'next/image'

export default function ContactUs() {
    return (
        <div className="ContactUs">
            <div className="left-half">
                <h2 className="ContactUs__title">Contact Us</h2>
                <div className="ContactUs__description">Reach out and engage.</div>
                <Image
                    src=""
                    alt=""
                    width="0"
                    height="0"
                />
            </div>
            <section className="right-half">
                <div className="ContactUs__name-area">
                    <div className="ContactUs__first-name">First Name</div>
                    <div className="ContactUs__last-name">Last Name</div>
                </div>
                <div className="ContactUs__email">Email</div>
                <div className="ContactUs__message">Message</div>
                <OrangeUnfilledButton className="ContactUs__submit">Submit</OrangeUnfilledButton>
            </section>
        </div>
    )
}