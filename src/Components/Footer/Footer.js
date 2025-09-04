import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = ({ content }) => {
  return (
    <footer className="bg-black text-white">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8">
        {content.items &&
          content.items.map((item, index) => (
            <div key={index}>
              <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
              {item.list ? (
                <ul className="space-y-2">
                  {item.list.map((listItem, idx) => (
                    <li key={idx}>
                      <a
                        href={listItem.path}
                        className="text-gray-300 hover:text-white transition-colors"
                      >
                        {listItem.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">Coming Soon...</p>
              )}
            </div>
          ))}
      </div>

      {/* Social Media Section */}
      <div className="flex justify-center gap-6 py-4">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaFacebookF size={20} />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaInstagram size={20} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaTwitter size={20} />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaLinkedinIn size={20} />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-400 text-center border-t border-gray-700 py-4">
        {content.Copyright}
      </p>
    </footer>
  );
};

export default Footer;
