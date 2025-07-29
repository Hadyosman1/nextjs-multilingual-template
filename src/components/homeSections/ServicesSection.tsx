import MainHeading from "../MainHeading";
import { getTranslations } from "next-intl/server";
import ServiceCard from "../ServiceCard";

import {
  LineChart,
  FileText,
  Cpu,
  MessageCircle,
  Workflow,
  TrendingUp,
  FilePieChart,
  Link,
} from "lucide-react";

export default async function ServicesSection() {
  const t = await getTranslations("HomePage.services");

  const servicesItems = [
    {
      title: t("servicesItems.marketResearch.title"),
      description: t("servicesItems.marketResearch.description"),
      icon: LineChart,
    },
    {
      title: t("servicesItems.feasibilityStudy.title"),
      description: t("servicesItems.feasibilityStudy.description"),
      icon: FileText,
    },
    {
      title: t("servicesItems.technicalStudy.title"),
      description: t("servicesItems.technicalStudy.description"),
      icon: Cpu,
    },
    {
      title: t("servicesItems.coaching.title"),
      description: t("servicesItems.coaching.description"),
      icon: MessageCircle,
    },
    {
      title: t("servicesItems.businessModeling.title"),
      description: t("servicesItems.businessModeling.description"),
      icon: Workflow,
    },
    {
      title: t("servicesItems.businessConsulting.title"),
      description: t("servicesItems.businessConsulting.description"),
      icon: TrendingUp,
    },
    {
      title: t("servicesItems.investorPitch.title"),
      description: t("servicesItems.investorPitch.description"),
      icon: FilePieChart,
    },
    {
      title: t("servicesItems.saasStrategy.title"),
      description: t("servicesItems.saasStrategy.description"),
      icon: Link,
    },
  ];

  return (
    <section id="services" className="relative min-h-[80vh] w-full">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
          radial-gradient(circle at 50% 100%,  color-mix(in oklab, var(--color-primary) 10%,transparent 85%) 0%, transparent 30%),
          radial-gradient(circle at 50% 100%,  color-mix(in oklab, var(--color-primary) 10%,transparent 95%) 0%, transparent 40%),
          radial-gradient(circle at 50% 100%,  color-mix(in oklab, var(--color-primary) 10%,transparent 100%) 0%, transparent 60%)
        `,
          backdropFilter: "blur(40px)",
        }}
      />
      <div className="relative container py-12 md:py-16">
        <MainHeading el="h2">{t("heading")}</MainHeading>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesItems.map((item, index) => (
            <li key={index}>
              <ServiceCard
                title={item.title}
                description={item.description}
                icon={<item.icon />}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
