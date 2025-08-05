import heroImage from "@/../public/hero.webp";
import { Link } from "@/i18n/navigation";
import { BookOpenText, CalendarCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { SVGProps } from "react";
import BookingButton from "../BookingButton";
import { Button } from "../ui/button";

export default async function HeroSection() {
  const t = await getTranslations("HomePage.hero");
  const stats = t.raw("stats");

  return (
    <section className="bg-background relative min-h-[80vh] w-full">
      <div
        className="bg-background absolute inset-0 z-0"
        style={{
          backgroundImage: `
          radial-gradient(
            circle at top center,
            color-mix(in oklab, var(--color-primary) 20%, transparent 70%),
            transparent 70%
          )
        `,
          filter: "blur(80px)",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="relative container grid grid-cols-1 gap-8 py-12 md:grid-cols-2 md:items-center md:py-16">
        <div className="space-y-3">
          <span className="bg-primary/20 text-primary inline-flex items-center gap-1 rounded-4xl px-4 py-2 font-semibold">
            <FluentColorRibbonStar20 className="size-7" />
            {t("label")}
          </span>

          <div className="space-y-6 text-balance">
            <h1 className="text-2xl font-black md:text-4xl lg:text-6xl">
              {t("title.firstLine")} <br />
              <span className="text-primary">{t("title.secondLine")}</span>
            </h1>
            <p className="text-muted-foreground text-lg font-medium md:text-xl lg:text-2xl">
              {t("description")}
            </p>
          </div>

          <div className="mt-8 flex gap-3">
            <BookingButton
              size="lg"
              className="group h-12 max-w-[250px] grow rounded-3xl md:text-lg"
              icon={
                <CalendarCheck className="size-6 duration-300 group-hover:rotate-360" />
              }
            />
            <Button
              size="lg"
              className="group h-12 max-w-[230px] grow rounded-3xl duration-300 hover:scale-103 md:text-lg"
              variant="secondary"
              asChild
            >
              <Link href="#about">
                {t("learnMore")}
                <BookOpenText className="size-6 duration-300 group-hover:rotate-360" />
              </Link>
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t pt-8">
            {stats.map((stat: { title: string; value: string }) => (
              <div
                className="flex flex-col items-center text-center md:basis-[30%]"
                key={stat.title}
              >
                <span className="text-primary text-2xl font-black tabular-nums">
                  {stat.value}
                </span>
                <span className="text-muted-foreground text-sm font-semibold">
                  {stat.title}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="">
          <Image
            src={heroImage}
            alt="hero image"
            width={1000}
            height={1000}
            priority
            className="img-shadow-shape w-full rounded-3xl transition-all duration-300 ease-in-out hover:scale-101 hover:-rotate-2 rtl:hover:rotate-2"
          />
        </div>
      </div>
    </section>
  );
}

function FluentColorRibbonStar20(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      {...props}
    >
      <g fill="none">
        <path
          fill="url(#fluentColorRibbonStar200)"
          d="M10 12.755a6.97 6.97 0 0 0 4-1.255v6a.5.5 0 0 1-.79.407L10 16l-3.21 1.907A.5.5 0 0 1 6 17.5v-6a6.97 6.97 0 0 0 4 1.255"
        ></path>
        <path
          fill="url(#fluentColorRibbonStar201)"
          d="M16 8A6 6 0 1 1 4 8a6 6 0 0 1 12 0"
        ></path>
        <path
          fill="url(#fluentColorRibbonStar202)"
          d="M10.164 5.102a.175.175 0 0 0-.318 0L9.13 6.655a.18.18 0 0 1-.138.1l-1.699.202a.175.175 0 0 0-.098.302L8.451 8.42a.18.18 0 0 1 .053.163L8.17 10.26a.175.175 0 0 0 .257.187l1.493-.835a.18.18 0 0 1 .17 0l1.493.835c.13.073.286-.04.257-.187l-.333-1.677a.18.18 0 0 1 .053-.163l1.255-1.161a.175.175 0 0 0-.098-.302l-1.698-.202a.18.18 0 0 1-.139-.1z"
        ></path>
        <defs>
          <radialGradient
            id="fluentColorRibbonStar200"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="matrix(0 10.2442 -17.6591 0 10 10.486)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#163697"></stop>
            <stop offset={1} stopColor="#29c3ff"></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorRibbonStar201"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="rotate(56.615 26.168 -40.357)scale(66.981 57.3661)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.772} stopColor="#ffcd0f"></stop>
            <stop offset={0.991} stopColor="#e67505"></stop>
          </radialGradient>
          <radialGradient
            id="fluentColorRibbonStar202"
            cx={0}
            cy={0}
            r={1}
            gradientTransform="matrix(-2.86665 -9.57203 13.81794 -4.13822 11.438 10.47)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#b03111"></stop>
            <stop offset={1} stopColor="#e67505"></stop>
          </radialGradient>
        </defs>
      </g>
    </svg>
  );
}
