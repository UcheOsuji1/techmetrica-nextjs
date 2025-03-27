import './consent-form-page.css';
import { FC } from 'react';
import Title from '../title/title';
import OrangeButton from '../orange-button/orange-button';
import { Button } from '@/components/ui/button';
import ProgressBar from '../ProgressBar/ProgressBar'; //import Title from '../Title/Title'; original

interface ConsentFormPage {
  onConsentButtonClick?: () => void;
}

const ConsentFormPage: FC<ConsentFormPage> = ({ onConsentButtonClick }) => {
  return (
    <div className="ConsentFormPage">
      <ProgressBar /> {/*/ //== */}
      <div id="consent-form-content">
        <div id="top-half">
          <div className="text-group">
            <span>
              <strong>California State University, Northridge</strong>
            </span>
            <h2>
              <span>CONSENT TO ACT AS A HUMAN RESEARCH PARTICIPANT</span>
            </h2>
          </div>
          <div className="text-group">
            <h3>
              <span>Decision-making Study</span>
            </h3>
            <span>
              You are being asked to participate in a research study.
              Participation in this study is completely voluntary. Please read
              the information below before deciding if you want to participate.
            </span>
          </div>
          <div id="research-team" className="text-group">
            <h3>
              <span>
                <strong>RESEARCH TEAM</strong>
              </span>
            </h3>
            <span>Researcher:</span>
            <span>Dr. Abraham M. Rutchick</span>
            <span>Department of Psychology</span>
            <span>18111 Nordhoff St.</span>
            <span>Northridge, CA 91330-9255</span>
            <span>(818) 677-7140</span>
            <span>rutchick@csun.edu</span>
          </div>
        </div>
        <div id="bottom-half">
          <div className="text-group">
            <h3>
              <span>PURPOSE OF STUDY</span>
            </h3>
            <p>
              <span>
                This study is designed to understand how people make various
                kinds of decisions.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>
              <span>SUBJECTS</span>
            </h3>
            <div>
              <span>
                <em>Inclusion Requirements</em>
              </span>
              <p>
                <span>
                  You are eligible to participate in this study if you are at
                  least 18 years of age or older.
                </span>
              </p>
            </div>
          </div>
          <div className="text-group">
            <h3>
              <span>TIME COMMITMENT</span>
            </h3>
            <p>
              <span>
                This study will involve approximately 7 minutes of your time.
              </span>
            </p>
          </div>
          <div id="procedures" className="text-group">
            <h3>
              <span>PROCEDURES</span>
            </h3>
            <p>
              <span>The following procedures will occur:</span>
              <span>
                This study requires you to read a series of vignettes and to
                answer questions regarding what you have read.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>
              <span>RISKS AND DISCOMFORTS</span>
            </h3>
            <p>
              <span>
                This study involves no more than minimal risk. There are no
                known harms or discomforts associated with this study beyond
                those encountered in normal daily life. It is possible that
                participants will experience some disappointment or regret when
                contemplating their behavior. To minimize risk, participants may
                stop their participation at any time they experience discomfort.
              </span>
            </p>
          </div>
          <div id="benefits" className="text-group">
            <h3>BENEFITS</h3>
            <div className="flex-wrapper">
              <div>
                <span>
                  <em>Subject Benefits</em>
                </span>
                <p>
                  <span>
                    The possible benefits you may experience from the procedures
                    described in this study include a better understanding of
                    the psychological research process.
                  </span>
                </p>
              </div>
              <div>
                <span>
                  <em>Benefits to Others or Society</em>
                </span>
                <p>
                  <span>
                    Researchers can better understand the human decision-making
                    process and the factors that influence those decisions.
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="text-group">
            <h3>ALTERNATIVES TO PARTICIPATION</h3>
            <p>
              <span>
                The only alternative to participation in this study is not to
                participate.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>COMPENSATION, COSTS AND REIMBURSEMENT</h3>
            <p>
              <span>You will receive $0.50 upon completion of the survey.</span>
            </p>
          </div>
          <div className="text-group">
            <h3>CONFIDENTIALITY</h3>
            <span>
              <em>Subject Identifiable Data</em>
            </span>
            <p>
              <span>
                All identifiable information that will be collected about you
                will be removed at the end of data collection and replaced with
                a code. A list linking the code and your identifiable
                information will be securely kept separate from the research
                data.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>DATA STORAGE</h3>
            <p>
              <span>
                All research data will be stored on password-protected
                computers.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>DATA ACCESS</h3>
            <p>
              <span>
                The researcher named on the first page of this form and his
                laboratory team will have access to your study records. Any
                information derived from this research project that personally
                identifies you will not be voluntarily released or disclosed
                without your separate consent, except as specifically required
                by law. Publications and/or presentations that result from this
                study will not include identifiable information about you.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>DATA RETENTION</h3>
            <p>
              <span>
                The researchers intend to keep the de-identified data
                indefinitely.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>IF YOU HAVE QUESTIONS</h3>
            <p>
              <span>
                If you have any comments, concerns, or questions regarding the
                conduct of this research please contact the research team listed
                on the first page of this form.
              </span>
            </p>
            <p>
              <span>
                If you have concerns or complaints about the research study,
                research team, or questions about your rights as a research
                participant, please contact Research and Sponsored Projects,
                18111 Nordhoff Street, California State University, Northridge,
                Northridge, CA 91330-8232, or phone 818-677-2901.
              </span>
            </p>
          </div>
          <div className="text-group">
            <h3>VOLUNTARY PARTICIPATION STATEMENT</h3>
            <p>
              <span>
                You should not sign this form unless you have read and
                understood it. Participation in this study is voluntary. You may
                refuse to answer any question or discontinue your involvement at
                any time without penalty or loss of benefits to which you might
                otherwise be entitled. Your decision will not affect your
                relationship with California State University, Northridge.{' '}
              </span>
            </p>
          </div>
        </div>
        <div className="text-group">
          <span>
            I have read the above information and hereby consent to participate
            in this study.
          </span>
        </div>
      </div>
      <Button onClick={onConsentButtonClick}>
        I agree to participate in this study
      </Button>
    </div>
  );
};

export default ConsentFormPage;
