'use client'
import { Meteors } from '@/components/magicui/meteors';
import { Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { Oleo_Script } from 'next/font/google';
import Link from 'next/link';
import Image from 'next/image';
import { GitHubIcon, InstagramIcon } from './SocialIcons';
const oleo = Oleo_Script({ subsets: ["latin"], weight: ["400", "700"] });

const Footer = () => {
  const socialLinks = [
    {
      title: "GitHub",
      url: "https://github.com/yourusername",
      icon: <GitHubIcon className="w-6 h-6 text-black" />,
    },
    {
      title: "Instagram",
      url: "https://www.instagram.com/akhil_soigama_/",
      icon: <InstagramIcon className="w-6 h-6" />,
    },
    {
      title: "YouTube",
      url: "https://www.youtube.com/@science_panther",
      icon: (
        <Image
          src="/youtube-svgrepo-com.svg"
          alt="YouTube"
          width={24}
          height={24}
          className="w-6 h-6"
        />
      ),
    },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="dark:bg-black/40 shadow-md bg-white/40 border-t py-6 "
    >
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-4">
        <p className="text-3xl font-semibold" style={{ fontFamily: oleo.style.fontFamily }}
        >Akhil</p>
        <div className="flex space-x-4">
          {socialLinks.map((link) => (
            <Tooltip title={link.title} arrow key={link.title}>
              <Link
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.title}
                passHref
              >
                <motion.button
                  type="button"
                  aria-label={link.title}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="dark:bg-white bg-slate-800/20 hover:bg-slate-200 dark:hover:bg-slate-400 p-3 rounded-lg backdrop-blur-md transition-all duration-300"
                >
                  {link.icon}
                </motion.button>
              </Link>
            </Tooltip>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;