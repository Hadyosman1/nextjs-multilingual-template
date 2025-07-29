import aboutImage from "@/../public/about.webp";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function AboutUsSection() {
  const t = await getTranslations("HomePage.about");

  const points = t.raw("description.points");

  return (
    <section id="about" className="bg-card/40 relative">
      <svg
        style={{ insetInlineEnd: "5%", insetBlockStart: "0" }}
        className="absolute max-w-[550px] opacity-60"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="var(--color-primary)"
          d="M20,-27.5C32.1,-23.4,52.2,-28.2,60.7,-23.6C69.1,-19,65.9,-5,57.3,3.5C48.8,12.1,34.9,15.2,28.1,26C21.3,36.9,21.6,55.6,15.4,61.6C9.2,67.6,-3.3,60.9,-10.1,51.2C-16.8,41.5,-17.7,28.8,-31.3,22.1C-45,15.4,-71.5,14.7,-82,5.9C-92.5,-3,-87,-20.2,-74.3,-28C-61.5,-35.9,-41.4,-34.5,-27.8,-37.9C-14.2,-41.4,-7.1,-49.7,-1.6,-47.2C4,-44.8,7.9,-31.7,20,-27.5Z"
          transform="translate(100 100)"
        />
      </svg>
      <div className="relative container grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-7 md:py-16">
        <div className="md:col-span-3">
          <Image
            src={aboutImage}
            alt="about image"
            width={670}
            height={1000}
            className="img-shadow-shape-reverse w-full rounded-3xl transition-all duration-300 ease-in-out hover:scale-101 hover:-rotate-2 rtl:hover:rotate-2"
          />
        </div>
        <div className="relative max-md:order-[-1] md:col-span-4">
          <div className="relative space-y-4 text-balance md:space-y-6">
            <span className="bg-primary/20 text-primary inline-flex items-center gap-1 rounded-4xl px-4 py-2 text-lg font-semibold md:text-2xl">
              <FluentColorLightbulbFilament48 className="size-7" />
              {t("label")}
            </span>
            <h2
              style={{ textShadow: "0 0 3px var(--color-border)" }}
              className="text-primary text-xl font-bold md:text-4xl lg:text-6xl"
            >
              {t("heading")}
            </h2>

            <p className="text-muted-foreground text-base font-medium md:text-lg lg:text-xl">
              {t("description.intro")}
            </p>

            <ul className="text-muted-foreground space-y-2 ps-2 text-base font-medium md:text-lg lg:text-xl">
              {points.map((point: string, index: number) => (
                <li key={index} className="flex gap-3">
                  <PepiconsPopCheckmarkFilled className="text-primary mt-1 size-6 shrink-0 self-start" />
                  {point}
                </li>
              ))}
            </ul>

            <p className="text-muted-foreground text-base font-medium md:text-lg lg:text-xl">
              {t("description.outro")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { SVGProps } from "react";
function PepiconsPopCheckmarkFilled(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M3.213 5.8c.015.759-.398 1.785-.935 2.321a2.66 2.66 0 0 0 0 3.76c.53.528.92 1.444.935 2.192c.014.662.273 1.32.778 1.824a2.65 2.65 0 0 0 1.748.775c.791.04 1.827.5 2.387 1.06a2.66 2.66 0 0 0 3.759 0c.56-.56 1.596-1.02 2.387-1.06a2.65 2.65 0 0 0 1.748-.775a2.65 2.65 0 0 0 .777-1.826c.015-.746.4-1.656.929-2.184a2.663 2.663 0 0 0 .006-3.766c-.536-.535-.95-1.562-.934-2.32a2.65 2.65 0 0 0-.778-1.932a2.65 2.65 0 0 0-2.015-.775c-.714.036-1.615-.31-2.12-.816a2.66 2.66 0 0 0-3.76 0c-.504.505-1.406.852-2.12.816a2.65 2.65 0 0 0-2.014.775A2.65 2.65 0 0 0 3.213 5.8m9.828.826a1 1 0 0 1 .389 1.36l-2.768 4.982a1 1 0 0 1-.298.343a1 1 0 0 1-1.23-.045l-2.759-2.207a1 1 0 1 1 1.25-1.562l1.853 1.483l2.203-3.966a1 1 0 0 1 1.36-.388"
        clipRule="evenodd"
      ></path>
    </svg>
  );
}

function FluentColorLightbulbFilament48(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={48}
      height={48}
      viewBox="0 0 48 48"
      {...props}
    >
      <g fill="none">
        <path
          fill="url(#fluentColorLightbulbFilament486)"
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament480)"
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament487)"
          fillOpacity={0.2}
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament488)"
          fillOpacity={0.2}
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament489)"
          fillOpacity={0.2}
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament48a)"
          fillOpacity={0.2}
          d="M26.457 43.983a4.5 4.5 0 0 0 4.038-3.471l2.332-10.082a.5.5 0 0 1 .142-.25c3.66-3.494 5.531-7.407 5.531-11.68C38.5 10.492 32.008 4 24 4S9.5 10.492 9.5 18.5c0 4.273 1.872 8.186 5.534 11.68a.5.5 0 0 1 .142.25l2.327 10.078l.09.335a4.5 4.5 0 0 0 4.294 3.153h4.224z"
        ></path>
        <rect
          width={2.487}
          height={17.115}
          x={22.754}
          y={20.274}
          fill="url(#fluentColorLightbulbFilament481)"
          rx={1.243}
        ></rect>
        <rect
          width={2.486}
          height={6.013}
          x={22.754}
          y={11}
          fill="url(#fluentColorLightbulbFilament482)"
          rx={1.243}
        ></rect>
        <path
          fill="url(#fluentColorLightbulbFilament483)"
          d="M15.368 17.13a1.243 1.243 0 1 1 1.758-1.758l2.494 2.494a1.243 1.243 0 1 1-1.758 1.758z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament484)"
          d="M32.632 17.13a1.243 1.243 0 1 0-1.758-1.758l-2.494 2.494a1.243 1.243 0 0 0 1.758 1.758z"
        ></path>
        <path
          fill="url(#fluentColorLightbulbFilament485)"
          d="M16.922 37.991h14.156l.573-2.48H16.35z"
        ></path>
        <defs>
          <linearGradient
            id="fluentColorLightbulbFilament480"
            x1={24}
            x2={24}
            y1={4}
            y2={43.996}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.792} stopColor="#d34719" stopOpacity={0}></stop>
            <stop offset={0.835} stopColor="#d34719"></stop>
            <stop offset={1} stopColor="#d34719" stopOpacity={0}></stop>
          </linearGradient>
          <linearGradient
            id="fluentColorLightbulbFilament481"
            x1={23.998}
            x2={23.998}
            y1={20.274}
            y2={37.398}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff2be"></stop>
            <stop offset={0.437} stopColor="#ffd638"></stop>
          </linearGradient>
          <linearGradient
            id="fluentColorLightbulbFilament482"
            x1={22.754}
            x2={25.241}
            y1={14.007}
            y2={14.007}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff2be"></stop>
            <stop offset={1} stopColor="#ffd638"></stop>
          </linearGradient>
          <linearGradient
            id="fluentColorLightbulbFilament483"
            x1={16.488}
            x2={18.509}
            y1={18.533}
            y2={16.512}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff2be"></stop>
            <stop offset={1} stopColor="#ffd638"></stop>
          </linearGradient>
          <linearGradient
            id="fluentColorLightbulbFilament484"
            x1={29.413}
            x2={31.419}
            y1={16.588}
            y2={18.594}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff2be"></stop>
            <stop offset={1} stopColor="#ffd638"></stop>
          </linearGradient>
          <linearGradient
            id="fluentColorLightbulbFilament485"
            x1={22.735}
            x2={24.668}
            y1={34.99}
            y2={39.943}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ffc7a3"></stop>
            <stop offset={1} stopColor="#ff9c70"></stop>
          </linearGradient>
          <radialGradient
            id="fluentColorLightbulbFilament486"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="matrix(9.53473 34.35783 -50.81372 14.10144 14.332 7.927)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ffe06b"></stop>
            <stop offset={0.376} stopColor="#ffa43d"></stop>
            <stop offset={1} stopColor="#e67505"></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorLightbulbFilament487"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="rotate(49.677 -11.023 28.315)scale(3.61572 2.88302)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.165} stopColor="#741c06"></stop>
            <stop offset={0.854} stopColor="#741c06" stopOpacity={0}></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorLightbulbFilament488"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="matrix(0 5.01317 -3.63493 0 24 15.548)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.165} stopColor="#741c06"></stop>
            <stop offset={0.854} stopColor="#741c06" stopOpacity={0}></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorLightbulbFilament489"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="rotate(138.113 11.799 15.247)scale(3.92069 2.9347)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.165} stopColor="#741c06"></stop>
            <stop offset={0.854} stopColor="#741c06" stopOpacity={0}></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorLightbulbFilament48a"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="matrix(-3.70275 0 0 -11.0309 24 27.427)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.165} stopColor="#741c06"></stop>
            <stop offset={0.777} stopColor="#741c06" stopOpacity={0}></stop>
          </radialGradient>
        </defs>
      </g>
    </svg>
  );
}
