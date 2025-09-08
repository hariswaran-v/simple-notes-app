    import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

    function Footer() {
    return (
        <footer className="py-6 bg-gray-900 text-gray-400 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left side - Text */}
            <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} All Rights Reserved by{" "}
            <span className="text-indigo-400 font-semibold">Hariswaran</span>
            </p>

            {/* Right side - Social Icons */}
            <div className="flex space-x-6 text-lg">
            <a
                href="https://www.linkedin.com/in/hariswaran-venkatesh/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors"
            >
                <FaLinkedin />
            </a>
            <a
                href="https://github.com/hariswaran-v"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors"
            >
                <FaGithub />
            </a>
            <a
                href="https://www.instagram.com/hariswaran.venkatesh/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors"
            >
                <FaInstagram />
            </a>
            </div>
        </div>
        </footer>
    );
    }

    export default Footer;
