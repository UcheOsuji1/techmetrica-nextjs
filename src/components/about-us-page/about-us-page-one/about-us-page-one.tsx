import './about-us-page-one.css';
import { Raleway } from 'next/font/google';
import Image from 'next/image';

const raleway = Raleway({ subsets: ['latin'] });

export default function AboutUsOne() {
  return (
    <section className="bg-white h-auto p-24">
      <div className="about-us-one-section">
        <div
          className={`about-us-one-section__text w-1/2 ml-[150px] mr-[50px] text-black ${raleway.className}`}
        >
          <div className="inline-block">
            <h2 className={`text-6xl font-bold mb-8`}> About Techmetrica </h2>
            <div className="pl-[10px]">
              <h3 className={`text-4xl mb-2`}> Why Play Our Games </h3>
              <p className="description">
                By playing our games, you learn about how your beliefs, feelings,
                and values relate to a world shaped by technology. 
              </p>
            </div>
          </div>
        </div>
        <div className={`about-us-one-section__image w-1/2 mr-[150px] text-black ${raleway.className}`}>
          <Image
            src={'/assets/images/AboutUs1.png'}
            alt="Child interacting with robot"
            width={590}
            height={394}
          />
        </div>
      </div>
      <div className="about-us-one-section">
        <div
          className={`about-us-one-section__image w-1/2 ml-[150px] mr-[50px] text-black ${raleway.className}`}
        >
          <Image
            src={'/assets/images/AboutUs2.png'}
            alt="Group of people laughing "
            width={590}
            height={392}
          />
        </div>
        <div
          className={`about-us-one-section__text w-1/2 mr-[150px] text-black ${raleway.className}`}
        >
          <div className="inline-block">
            <h3 className={`mb-2 text-4xl`}> Gamified Citizen Science </h3>
            <div className="description flex flex-col h-auto">
              <p>
                Techmetrica explores questions about the psychology of
                technology using gamified citizen science.
              </p>
              <br />
              <p>
                “Citizen science” projects crowdsource volunteers to work on
                collaborative science projects, helping to collect and analyze
                data.
              </p>
              <br />
              <p>
                Gamified citizen science is the same idea: volunteers play games
                and answer questions to collaboratively collect data.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="about-us-one-section">
        <div
          className={`about-us-one-section__text w-1/2 ml-[150px] mr-[50px] text-black ${raleway.className}`}
        >
          <div className="inline-block">
            {' '}
            <h3 className={`text-4xl mb-2`}> Why this approach </h3>
            <div className="description flex flex-col">
              <p>
                What’s great about this approach is that people like playing
                games, and the feedback they get from playing is (hopefully!)
                useful and interesting to them.{' '}
              </p>
              <br />
              <p>
                This means that their responses are more likely to be honest and
                thorough, and thus more useful to the scientists.
              </p>
              <br />
              <p>
                It’s also a great way to reach people who don’t otherwise
                participate in scientific research.
              </p>
            </div>
          </div>
        </div>
        <div className={`about-us-one-section__image w-1/2 mr-[150px] text-black ${raleway.className}`}>
          <Image
            src={'/assets/images/AboutUs3.png'}
            alt="Child interacting with robot"
            width={590}
            height={394}
          />
        </div>
      </div>
    </section>
  );
}
