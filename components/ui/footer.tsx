import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Footer illustration */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        
        {/* Footer content */}
        <div className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            {/* Logo and tagline */}
            <div className="mb-6 flex justify-center">
              <Logo />
            </div>
            
            <h3 className="mb-3 font-nacelle text-xl font-semibold text-gray-200">
              Nautilus Software Labs
            </h3>
            
            <p className="mb-6 text-indigo-200/65">
              Innovating Digital Solutions for the Future
            </p>
            
            <p className="mb-8 text-sm text-indigo-200/50">
              Delivering cutting-edge software solutions from Bangladesh to global clients. 
              Specializing in custom software, web development, AI/ML, and enterprise solutions.
            </p>

            {/* Social links */}
            <div className="mb-8">
              <ul className="inline-flex gap-3">
                <li>
                  <a
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-linear-to-b from-gray-800 to-gray-800/60 text-indigo-500 transition hover:border-indigo-500/50 hover:text-indigo-400"
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <svg
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m13.063 9 3.495 4.475L20.601 9h2.454l-5.359 5.931L24 23h-4.938l-3.866-4.893L10.771 23H8.316l5.735-6.342L8 9h5.063Zm-.74 1.347h-1.457l8.875 11.232h1.36l-8.778-11.232Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-linear-to-b from-gray-800 to-gray-800/60 text-indigo-500 transition hover:border-indigo-500/50 hover:text-indigo-400"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M11.5 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8 11h3v12H8V11Zm5 0h3v1.5a4 4 0 0 1 3.5-1.5c3.5 0 4.5 2.5 4.5 5.5V23h-3v-6c0-1.5-.5-3-2-3s-2.5 1.5-2.5 3v6h-3V11Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-linear-to-b from-gray-800 to-gray-800/60 text-indigo-500 transition hover:border-indigo-500/50 hover:text-indigo-400"
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Github"
                  >
                    <svg
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-linear-to-b from-gray-800 to-gray-800/60 text-indigo-500 transition hover:border-indigo-500/50 hover:text-indigo-400"
                    href="mailto:contact@nautilussoftware.com"
                    aria-label="Email"
                  >
                    <svg
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M27 8H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h22c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2Zm0 4-11 7-11-7v-2l11 7 11-7v2Z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-4 text-sm text-indigo-200/50">
              <span>📍 Dhaka, Bangladesh</span>
              <span className="text-gray-700">•</span>
              <a 
                href="mailto:contact@nautilussoftware.com"
                className="transition hover:text-indigo-400"
              >
                📧 contact@nautilussoftware.com
              </a>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-indigo-200/50">
                © {new Date().getFullYear()} Nautilus Software Labs. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
