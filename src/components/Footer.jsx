import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socialLinks = [
  { href: "https://github.com/NguituiRyan", icon: <FaGithub /> },
  { href: "https://www.linkedin.com/company/angawatch", icon: <FaLinkedin /> },
  { href: "mailto:nguitui.kamau@gmail.com", icon: <FaEnvelope /> },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-[#5542ff] py-4 text-black">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-center text-sm font-light md:text-left">
          ©Ryan Nguitui 2026. All rights reserved
        </p>

        <div className="flex justify-center gap-4  md:justify-start">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black transition-colors duration-500 ease-in-out hover:text-white"
            >
              {link.icon}
            </a>
          ))}
        </div>

        <a
          href="https://github.com/adrianhajdin/award-winning-website"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm font-light hover:underline md:text-right"
        >
          built on adrianhajdin/award-winning-website
        </a>
      </div>
    </footer>
  );
};

export default Footer;
