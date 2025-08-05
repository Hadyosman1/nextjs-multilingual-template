import { Button } from "@/components/ui/button";
import { Mail, MessageSquareIcon, Phone, User2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactUsSection() {
  const t = useTranslations("ContactUsSection");

  return (
    <section id="contact" className="bg-card/40 relative overflow-hidden py-20 md:py-28">
      <div className="relative z-10 container mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-14 md:grid-cols-2 md:gap-24">
        {/* Info Side */}
        <div className="flex h-full flex-col justify-center">
          <span className="bg-primary/20 text-primary mb-5 inline-flex w-fit items-center gap-2 rounded-4xl px-5 py-2 text-lg font-semibold shadow-md backdrop-blur-md">
            <Mail className="animate-float size-6" />
            {t("label")}
          </span>
          <h2 className="from-primary to-secondary mb-3 bg-gradient-to-br bg-clip-text py-4 text-4xl font-black tracking-tight text-transparent md:text-5xl">
            {t("catchyHeading")}
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md text-lg font-medium">
            {t("subtitle")}
          </p>
          <ul className="mb-7 space-y-5">
            <li className="flex items-center gap-3">
              <span className="bg-primary/10 inline-flex items-center justify-center rounded-full p-2">
                <Mail className="text-primary size-5" />
              </span>
              <span className="text-base font-medium">{t("steps.0")}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="bg-primary/10 inline-flex items-center justify-center rounded-full p-2">
                <Phone className="text-primary size-5" />
              </span>
              <span className="text-base font-medium">{t("steps.1")}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="bg-primary/10 inline-flex items-center justify-center rounded-full p-2">
                <User2 className="text-primary size-5" />
              </span>
              <span className="text-base font-medium">{t("steps.2")}</span>
            </li>
          </ul>
          <div className="text-muted-foreground mb-4 text-sm">
            {t("reassure")}
          </div>
          <div className="mt-2 flex flex-col gap-2">
            <a
              href={`tel:${t("phone")}`}
              className="group hover:text-primary flex items-center gap-2 text-base transition"
            >
              <span className="bg-primary/10 group-hover:bg-primary/20 inline-flex items-center justify-center rounded-full p-2 transition">
                <Phone className="text-primary group-hover:text-primary-foreground size-5 transition group-hover:scale-110" />
              </span>
              <span className="font-medium">{t("phone")}</span>
            </a>
            <a
              href={`mailto:${t("email")}`}
              className="group hover:text-primary flex items-center gap-2 text-base transition"
            >
              <span className="bg-primary/10 group-hover:bg-primary/20 inline-flex items-center justify-center rounded-full p-2 transition">
                <Mail className="text-primary group-hover:text-primary-foreground size-5 transition group-hover:scale-110" />
              </span>
              <span className="font-medium">{t("email")}</span>
            </a>
          </div>
        </div>
        {/* Form Side */}
        <div className="flex h-full flex-col justify-center">
          <form className="border-primary/10 bg-background/80 relative flex flex-col gap-6 overflow-hidden rounded-3xl border p-8 shadow-2xl backdrop-blur-xl">
            {/* Decorative glow behind form */}
            <div className="bg-primary/30 absolute -top-8 left-1/2 -z-10 h-24 w-2/3 -translate-x-1/2 rounded-full opacity-50 blur-2xl" />
            <h3 className="text-primary mb-2 text-xl font-bold">
              {t("formTitle")}
            </h3>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <span className="text-primary/80 absolute top-1/2 left-3 -translate-y-1/2">
                  <User2 className="size-5" />
                </span>
                <input
                  type="text"
                  placeholder={t("form.name")}
                  className="border-border bg-card focus:border-primary focus:ring-primary/20 w-full rounded-xl border py-3 pr-4 pl-10 text-base transition outline-none focus:ring-2"
                  required
                />
              </div>
              <div className="relative">
                <span className="text-primary/80 absolute top-1/2 left-3 -translate-y-1/2">
                  <Mail className="size-5" />
                </span>
                <input
                  type="email"
                  placeholder={t("form.email")}
                  className="border-border bg-card focus:border-primary focus:ring-primary/20 w-full rounded-xl border py-3 pr-4 pl-10 text-base transition outline-none focus:ring-2"
                  required
                />
              </div>
              <div className="relative">
                <span className="text-primary/80 absolute top-1/2 left-3 -translate-y-1/2">
                  <MessageSquareIcon className="size-5" />
                </span>
                <input
                  type="text"
                  placeholder={t("form.subject")}
                  className="border-border bg-card focus:border-primary focus:ring-primary/20 w-full rounded-xl border py-3 pr-4 pl-10 text-base transition outline-none focus:ring-2"
                  required
                />
              </div>
              <div className="relative">
                <span className="text-primary/80 absolute top-4 left-3">
                  <MessageSquareIcon className="size-5" />
                </span>
                <textarea
                  placeholder={t("form.message")}
                  className="border-border bg-card focus:border-primary focus:ring-primary/20 min-h-[120px] w-full rounded-xl border py-3 pr-4 pl-10 text-base transition outline-none focus:ring-2"
                  required
                />
              </div>
            </div>
            <Button
              size="lg"
              className="mt-2 rounded-2xl text-lg shadow-lg transition-transform duration-200 hover:scale-[1.03]"
              type="submit"
            >
              {t("form.submit")}
            </Button>
            <div className="text-muted-foreground mt-2 text-center text-xs">
              {t("confidential")}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
