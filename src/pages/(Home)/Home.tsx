import { IconCircleChevronRight } from "@tabler/icons-react";
import Header from "../../components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <section className="bg-base-300 h-[calc(100vh-5.7rem)] flex items-center">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
          <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="max-w-2xl mb-4 text-4xl text-base-content font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl">
              KrishiSathi – Smart Local Language Chatbot for Farmers
            </h1>
            <p className="max-w-2xl mb-6 font-light text-base-content/70 lg:mb-8 md:text-lg lg:text-xl">
              KrishiSathi is an innovative platform that leverages AI to empower
              farmers with real-time assistance and management solutions.
            </p>
            <a
              href="/login"
              className="btn btn-success text-base font-medium text-center rounded-lg mr-4"
            >
              Get Started
              <IconCircleChevronRight />
            </a>
            <a
              href="/features"
              className="btn btn-outline text-base font-medium text-center rounded-lg mr-4 mt-2 lg:mt-0"
            >
              Learn More
            </a>
          </div>
          <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img src="/farmer.png" alt="Farmer Standing with hen" />
          </div>
        </div>
      </section>
    </>
  );
}
