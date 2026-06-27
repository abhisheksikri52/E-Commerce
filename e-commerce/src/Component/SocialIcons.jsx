import { FaFacebook, FaInstagram, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

function SocialIcons() {
  return (
    <div className="social-icons">
      <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
        <FaFacebook />
      </a>

      <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>

      <a href="https://github.com" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>

      <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>

      <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
        <FaYoutube />
      </a>
    </div>
  );
}
export default SocialIcons;