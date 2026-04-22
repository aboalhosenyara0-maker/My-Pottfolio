import './Footer.css'
import FacebookIcon from '../../assets/Facebook.png'
import Telegram from '../../assets/Telegram.png'
import InstagramIcon from '../../assets/instagram.png'
const Footer = ({ currentTheme }) => {
    return (
        <footer className={`Footer ${currentTheme === 'dark' ? 'Footer-dark' : ''}`}>
        <div className="FooterContainer">
            <p className="FooterText">© 2026. All Rights Reserved</p>

            <p className="FooterText">Development by Yara</p>

            <div className="FooterSocials">
            <a href="https://www.facebook.com/share/1THkNo65Jr/" target="_blank" rel="noreferrer" className="FooterIcon">
                <img src={FacebookIcon} alt="facebook" />
            </a>

            <a href="https://t.me/Yara_aboalhosen" target="_blank" rel="noreferrer" className="FooterIcon">
                <img src={Telegram} alt="Telegram" />
            </a>

            <a href="https://www.instagram.com/yaraaboalhosen?igsh=MXFnbHg1aXRoNXFjZg==" target="_blank" rel="noreferrer" className="FooterIcon">
                <img src={InstagramIcon} alt="instagram" />
            </a>
            </div>
        </div>
        </footer>
    )
}

export default Footer