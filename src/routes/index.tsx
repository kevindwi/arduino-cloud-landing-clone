import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import TestimonialCard from "../components/TestimonialCard";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

const benefits = [
  {
    type: "individuals",
    title: "For individuals",
    description:
      "The all-in-one IoT platform fueled by the trusted Arduino community",
    image:
      "https://www.arduino.cc/cdn-cgi/image/width=2048,quality=60,format=auto/https://www.datocms-assets.com/59617/1698917394-individual.jpg",
    features: [
      {
        icon: "https://www.datocms-assets.com/59617/1698308505-icon.svg",
        text: "Create your project quickly",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698308518-sensor.svg",
        text: "Visualise and control your sensor data from anywhere",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698308530-student.svg",
        text: "Learn and play",
      },
    ],
  },
  {
    type: "business",
    title: "For business",
    description:
      "Start prototyping, deploying, and remotely manage multiple devices at any scale with maximum security",
    image:
      "https://www.arduino.cc/cdn-cgi/image/width=1080,quality=60,format=auto/https://www.datocms-assets.com/59617/1698917446-business.jpg",
    features: [
      {
        icon: "https://www.datocms-assets.com/59617/1698935560-icon.svg",
        text: "Accelerate your IIoT journey",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698935573-icon.svg",
        text: "Maintain your fleet of devices",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698935585-icon.svg",
        text: "Securely store your data",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1725430405-aws.svg",
        text: "Available in AWS Marketplace",
      },
    ],
  },
  {
    type: "schools",
    title: "For schools",
    description:
      "A secure space where educators can easily engage with their students and focus on teaching",
    image:
      "https://www.arduino.cc/cdn-cgi/image/width=2048,quality=60,format=auto/https://www.datocms-assets.com/59617/1698917424-school.jpg",
    features: [
      {
        icon: "https://www.datocms-assets.com/59617/1698935366-icon.svg",
        text: "Manage classroom efficiently",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698935395-icon.svg",
        text: "Enable online coding",
      },
      {
        icon: "https://www.datocms-assets.com/59617/1698935475-icon.svg",
        text: "Take learning further",
      },
    ],
  },
];

const cardsData = [
  {
    text: "Absolutely love the Arduino Cloud. The ease of use, and speed at which it allows you to build IoT solutions is second to none.",
    author: "Emmanuel Odunlade, electronics-lab.com",
  },
  {
    text: "I found the Arduino Cloud exceptionally easy to get started with and look forward to trying more new things in Arduino Cloud soon!",
    author: "@ShotokuTech",
  },
  {
    text: "Low latency, amazing UI, easy to use, free plan and online Web Editor - what more do you need?",
    author: "Sachin Soni @techiesms",
  },
  {
    text: "The Arduino Cloud’s intuitive interface and multi-board support has made it my choice for creating microcontroller-based IoT projects.",
    author: "dronebotworkshop.com",
  },
];

const plans = [
  {
    label: "For individuals",
    planName: "Maker",
    topColor: "#008184",
    features: [
      "1 user",
      "1 year data retention",
      "Unlimited Editor AI Assistant",
      "Advanced Editor AI Assistant",
      "Unlimited Editor with OTA updates",
    ],
    action: {
      text: "PURCHASE",
      url: "/plans/",
    },
  },
  {
    label: "For schools",
    planName: "School",
    topColor: "#F39C12",
    features: [
      "Shared space with role permissions",
      "5 Things per Member",
      "6 months data retention",
      "Advanced Editor Assistant",
      "Unlimited Editor with OTA updates",
      "Course Library",
      "Google Classroom integration",
    ],
    action: {
      text: "Purchase",
      url: "/plans/#school",
    },
  },
  {
    label: "For business",
    planName: "Team",
    topColor: "#58585A",
    features: [
      "50 users",
      "100 Things",
      "1 year data retention",
      "Unlimited Editor AI Assistant",
      "Unlimited Editor with OTA updates",
      "Shared space with role permissions",
      "White Label",
      "Enterprise Standard support",
    ],
    action: {
      text: "PURCHASE",
      url: "/plans/#business",
    },
  },
];

function HomeComponent() {
  return (
    <>
      <style>{`
      @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
      }

      .marquee-inner {
          animation: marqueeScroll 25s linear infinite;
      }

      .marquee-reverse {
          animation-direction: reverse;
      }
  `}</style>

      <div className="py-8 px-4 lg:px-16">
        {/* Hero */}
        <section className="w-full flex flex-col items-center gap-4 lg:gap-6 text-center pt-12 lg:pt-28 pb-4">
          <h1 className="px-2 w-full lg:w-full leading-12 md:leading-16 lg:leading-0 text-4xl lg:text-5xl font-medium">
            Bring your IoT projects to life quickly
          </h1>
          <p className="w-full lg:w-lg text-lg text-center text-neutral-500">
            Your next exciting journey to build, control and monitor your
            connected projects
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="#"
              className="px-4 py-2 bg-teal-700 font-semibold text-white rounded-full"
            >
              Get Started for Free
            </a>
            <a
              href="#"
              className="px-4 py-2 text-teal-700 font-semibold rounded-full"
            >
              See Plans
            </a>
          </div>

          <div className="w-full">
            <img
              src="https://www.arduino.cc/cdn-cgi/image/width=1920,quality=60,format=auto/https://www.datocms-assets.com/59617/1699887303-image-hero_desktop.png"
              className="w-6xl md:w-6xl lg:w-5xl m-auto -ml-4 lg:ml-16"
            />
          </div>
        </section>

        {/* Main benefits */}
        <section className="py-18">
          <div className="flex flex-col gap-4">
            <div>
              <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                Main benefits
              </span>
            </div>
            <h1 className="text-3xl font-medium">Explore our possibilities</h1>
            <p className="w-full lg:w-2xl text-lg text-neutral-500">
              Arduino Cloud's features provide seamless IoT solutions,
              delivering connectivity and control tailored for schools,
              individuals, and enterprises.
            </p>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 lg:gap-8 mt-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex flex-col overflow-clip rounded-xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1"
                >
                  <img
                    src={benefit.image}
                    className="aspect-video w-full object-cover object-center transition-opacity hover:opacity-80"
                  />
                  <div className="px-6 py-8">
                    <h3 className="mb-3 text-xl font-semibold md:mb-4 md:text-2xl lg:mb-6">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-600 text-base lg:text-lg">
                      <p>{benefit.description}</p>
                      <div className="flex flex-col gap-4 mt-4">
                        {benefit.features.map((feature, index) => (
                          <div key={index} className="flex gap-2">
                            <img className="size-6" src={feature.icon} />
                            <span className="text-base">{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supported hardware */}
        <section className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 py-8 items-center gap-4">
            <div className="flex flex-col gap-4">
              <div>
                <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                  Supported hardware
                </span>
              </div>
              <h1 className="w-sm text-3xl font-medium">
                Connect anything to Arduino Cloud
              </h1>
              <p className="w-full lg:w-lg text-lg text-neutral-500">
                Choose from a wide range of compatible Arduino or ESP-based
                boards or pick a third-party device that speaks Python,
                MicroPython, Javascript or Node-RED.
              </p>
              <div>
                <a
                  href="#"
                  className="px-4 py-2 bg-teal-700 font-semibold text-white rounded-full"
                >
                  Get Started for Free
                </a>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-y-8 lg:p-18 m-auto mt-4">
              <div className="lg:w-60 flex flex-col items-center border border-neutral-200 bg-white rounded-lg p-8 transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://www.arduino.cc/cdn-cgi/image/width=1080,quality=60,format=auto/https://www.datocms-assets.com/59617/1643901434-icons-acw_9a.png"
                  className="w-28"
                />
                <span className="text-lg font-medium">MKR family</span>
              </div>
              <div className="lg:w-60 flex flex-col items-center border border-neutral-200 bg-white rounded-lg p-8 transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://www.arduino.cc/cdn-cgi/image/width=1080,quality=60,format=auto/https://www.datocms-assets.com/59617/1647877486-icons-acw_9b.png"
                  className="w-28"
                />
                <span className="text-lg font-medium">Nano family</span>
              </div>
              <div className="lg:w-60 flex flex-col items-center border border-neutral-200 bg-white rounded-lg p-8 transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://www.arduino.cc/cdn-cgi/image/width=1080,quality=60,format=auto/https://www.datocms-assets.com/59617/1649084308-icons-acw_9c.png"
                  className="w-28"
                />
                <span className="text-lg font-medium">Pro & Nicla family</span>
              </div>
              <div className="lg:w-60 flex flex-col items-center border border-neutral-200 bg-white rounded-lg p-8 transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://www.arduino.cc/cdn-cgi/image/width=1080,quality=60,format=auto/https://www.datocms-assets.com/59617/1647877582-icons-acw_9g.png"
                  className="w-28"
                />
                <span className="text-lg font-medium">ESP8266 and ESP32</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="py-8">
          <div className="flex flex-col items-center text-center gap-4">
            <div>
              <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                Trust
              </span>
            </div>
            <h1 className="w-full lg:w-2xl text-3xl font-medium">
              Over +50,000 individual makers, schools and businesses use Arduino
              Cloud
            </h1>
            <p className="w-full lg:w-xl text-lg text-neutral-500">
              Join our growing community, and let's make some magic together!
            </p>
          </div>

          <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative mt-8">
            <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-r from-white to-transparent"></div>
            <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
              {[...cardsData, ...cardsData].map((card, index) => (
                <TestimonialCard key={index} card={card} />
              ))}
            </div>
            <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-linear-to-l from-white to-transparent"></div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-18">
          <div className="w-full flex flex-col items-center text-center gap-4">
            <div>
              <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                HOW IT WORKS
              </span>
            </div>
            <h1 className="w-full lg:w-2xl text-3xl font-medium">
              Arduino Cloud in 2 minutes
            </h1>
            <p className="w-full lg:w-xl text-lg text-neutral-500">
              Arduino Cloud is the next exciting journey to bring your creations
              to life in a snap. It’s an all-in-one IoT solution that empowers
              makers to create from anywhere, control their devices with
              stunning dashboards and share their projects with anyone.
            </p>
            <div className="py-2">
              <a
                href="#"
                className="px-4 py-2 bg-teal-700 font-semibold text-white rounded-full"
              >
                Get Started for Free
              </a>
            </div>
            <iframe
              width="100%"
              height="500"
              src="https://www.youtube.com/embed/27S-XI_zHQc"
              title="What Is Arduino Cloud?"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* Plans */}
        <section className="py-18">
          <div className="flex flex-col gap-4">
            <div>
              <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                Solutions for everyone
              </span>
            </div>
            <h1 className="text-3xl font-medium">Explore our plans</h1>
            <p className="w-full lg:w-2xl text-lg text-neutral-500">
              Arduino Cloud offers tailored solutions for schools, individuals,
              and enterprises, ensuring efficient IoT connectivity for all
            </p>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 lg:gap-8 mt-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className="flex flex-col overflow-clip rounded-xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex flex-col justify-between h-full p-6">
                    <div className="pb-6">
                      <span
                        className="px-2 py-1.5 text-sm uppercase font-mono font-bold rounded-sm"
                        style={{
                          background: plan.topColor,
                          color: "#fff",
                        }}
                      >
                        {plan.label}
                      </span>
                      <h3 className="my-3 text-xl font-semibold md:mb-4 md:text-2xl lg:mb-6">
                        {plan.planName}
                      </h3>
                      <p className="text-neutral-600 text-base lg:text-lg">
                        <div className="flex flex-col gap-4 mt-4">
                          {plan.features.map((feature, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="size-4"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="m4.5 12.75 6 6 9-13.5"
                                />
                              </svg>

                              <span className="text-base">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </p>
                    </div>
                    <a
                      href={plan.action.url}
                      className="uppercase px-4 py-2 bg-teal-700 text-white text-center rounded-full"
                    >
                      {plan.action.text}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile App*/}
        <section className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-4">
            <div className="flex flex-col gap-4">
              <div>
                <span className="px-2 py-1.5 text-sm text-cyan-950 bg-cyan-200 uppercase font-mono font-bold rounded-sm">
                  MOBILE APP
                </span>
              </div>
              <h1 className="text-3xl font-medium">
                Full control at your fingertips
              </h1>
              <p className="w-full lg:w-xl text-lg text-neutral-500">
                Use your dashboards on the go, and control projects from
                anywhere in the world using the free IoT Remote app.
              </p>
              {/*<p>Boost your management with IoT Cloud Remote app</p>*/}
              <p className="w-full lg:w-xl text-lg text-neutral-500">
                Download our IoT Remote app now and unlock a world of
                possibilities! Seamlessly monitor and manage your IoT devices
                from anywhere, giving you ultimate control and peace of mind.
              </p>
              <div className="flex gap-4 mt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=cc.arduino.cloudiot"
                  className=""
                >
                  <img src="https://www.datocms-assets.com/59617/1640173650-google-a38232a8-1.svg" />
                </a>
                <a
                  href="https://apps.apple.com/us/app/arduino-iot-cloud-remote/id1514358431"
                  className=""
                >
                  <img src="https://www.datocms-assets.com/59617/1640173702-apple-e25abc8e-1.svg" />
                </a>
              </div>
            </div>

            <div className="w-full lg:p-8 mt-6 lg:mt-0">
              <img
                src="https://www.datocms-assets.com/59617/1699024077-phone.png"
                className="h-full"
              />
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-neutral-50 text-gray-700 pt-10 pb-6 border-t border-gray-200">
        <div className="mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center pb-8 border-b border-arduino-gray px-6 lg:px-16">
            <div className="mb-8 lg:mb-0">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">
                Follow Us
              </h3>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-youtube text-sm"></i>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-instagram text-sm"></i>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-facebook-f text-sm"></i>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-github text-sm"></i>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-linkedin-in text-sm"></i>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-arduino-teal transition-colors"
                >
                  <i className="fab fa-twitter text-sm"></i>
                </a>
              </div>
            </div>

            <div className="w-full lg:w-auto">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">
                Newsletter
              </h3>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your e-mail to sign up"
                  className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:border-arduino-teal w-full sm:w-64 text-sm"
                />
                <button
                  type="button"
                  className="px-6 py-2 rounded-full border-2 border-gray-800 font-bold text-sm hover:bg-gray-800 hover:text-white transition-colors uppercase"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-10 border-b border-arduino-gray px-6 lg:px-16">
            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                Company
              </h3>
              <a
                href="#"
                className="text-sm font-bold text-arduino-teal hover:text-arduino-tealhover transition-colors"
              >
                About Arduino
              </a>
              <a
                href="#"
                className="text-sm font-bold text-arduino-teal hover:text-arduino-tealhover transition-colors"
              >
                Careers
              </a>
              <div className="pt-2">
                <button className="bg-arduino-teal text-white text-xs font-bold py-2 px-4 rounded-full uppercase hover:bg-arduino-tealhover transition-colors">
                  Contact Us
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                Solutions
              </h3>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Professional
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Education
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Makers
              </a>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                Products
              </h3>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Hardware
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Software
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Arduino Cloud
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                IoT Remote App
              </a>
              <div className="pt-2">
                <button className="border-2 border-gray-800 text-gray-800 text-xs font-bold py-1 px-5 rounded-full uppercase hover:bg-gray-800 hover:text-white transition-colors">
                  Shop
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                Community
              </h3>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Project Hub
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Arduino Labs
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Discord
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Forum
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                YouTube
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                GitHub
              </a>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                News
              </h3>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Arduino Days
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Blog
              </a>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">
                Support
              </h3>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Documentation
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-arduino-teal transition-colors"
              >
                Help Center
              </a>
              <div className="pt-2">
                <button className="border-2 border-gray-800 text-gray-800 text-xs font-bold py-1 px-4 rounded-full uppercase hover:bg-gray-800 hover:text-white transition-colors">
                  Ask for Support
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-6 text-xs text-gray-600 font-semibold px-6 lg:px-16">
            <div className="mb-4 md:mb-0">&copy; 2025 Arduino</div>
            <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-2">
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Trademarks & Copyrights
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Whistleblowing
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Digital Services Act
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Security
              </a>
              <a href="#" className="hover:text-arduino-teal transition-colors">
                Cookie Settings
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
