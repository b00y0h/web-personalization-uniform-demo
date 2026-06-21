import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Logo from "./Logo";
import getConfig from 'next/config';

// The embedded Context DevTools panel injects Emotion styles and is not
// SSR-safe, so load it on the client only to avoid hydration mismatches.
const EmbeddedContextDevTools = dynamic(
  () => import('@uniformdev/context-devtools').then((m) => m.EmbeddedContextDevTools),
  { ssr: false }
);
const { serverRuntimeConfig } = getConfig();
const { projectId, apiKey, apiHost } = serverRuntimeConfig;

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="mx-auto px-8">
        <div className="w-full flex flex-col md:flex-row py-4">
          <div className="flex-1 mb-6">
            <Link
              prefetch={false}
              href="/"
              aria-label="Uniform"
              className="text-orange-600 no-underline hover:no-underline"
            >
              <Logo />
            </Link>
          </div>
        </div>
      </div>
      <EmbeddedContextDevTools
        initialSettings={{
          apiHost: apiHost,
          apiKey: apiKey,
          projectId: projectId,
        }}
      />
    </footer>
  );
};

export default Footer;
