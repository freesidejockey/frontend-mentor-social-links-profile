import Image from "next/image";

export default function Home() {
  return (
    <article className="place-content-center h-screen">
      <div className="max-w-sm mx-auto rounded-2xl bg-grey-800">
        <div className="pb-8"></div>
        <picture>
          <img
            src="/images/avatar-jessica.jpeg"
            alt="Jessica Profile Picture"
            className="w-20 mx-auto rounded-full mb-6"
          />
        </picture>
        <div className="text-center">
          <div className="text-2xl font-bold pb-1">Jessica Randall</div>
          <div className="text-green text-sm font-bold pb-5">
            London, United Kingdom
          </div>
          <div className="font-light pb-3 text-sm">
            &quot;Front-end developer and avid reader.&quot;
          </div>
        </div>
        <div className="w-4/5 mx-auto text-center pb-6">
          <SocialLink>GitHub</SocialLink>
          <SocialLink>Frontend Mentor</SocialLink>
          <SocialLink>LinkedIn</SocialLink>
          <SocialLink>Twitter</SocialLink>
          <SocialLink>Instagram</SocialLink>
        </div>
      </div>
      <div className="pt-4 attribution">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="#">Your Name Here</a>.
      </div>
    </article>
  );
}

interface SocialLinkProps {
  children: React.ReactNode;
}

// Reusable component for social links
function SocialLink({ children }: SocialLinkProps) {
  return (
    <div className="hover:bg-green hover:text-grey-800 bg-grey-700 py-3 my-3 rounded-lg text-xs font-bold">
      {children}
    </div>
  );
}
