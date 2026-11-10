import envelopeIcon from "../../assets/icons/envelope.svg"
import linkedinIcon from "../../assets/icons/linkedin.svg";
import githubIcon from "../../assets/icons/github.svg";

export function Navbar() {
  return (
    <nav>
      <div className="nav-links">
        <ul>
          <li><a href="#khadijeh">Khadijeh</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#software">Software</a></li>
          <li><a href="#design">Design</a></li>
        </ul>
      </div>

      <div className="social-links">
        <ul>
          <li>
            <a 
              href="mailto:khadijeh.rashid@gmail.com">
              <img src={envelopeIcon} alt="Email" className="social-icons" />
            </a>
          </li>

          <li>
            <a 
              href="https://github.com/khadijeh-rashid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={githubIcon} alt="GitHub" className="social-icons" />
            </a>
          </li>

         <li>
            <a href="https://www.linkedin.com/in/khadijeh-rashid/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={linkedinIcon} alt="LinkedIn" className="social-icons" />
            </a>
         </li>
        </ul>
      </div>  
    </nav>
  );
}