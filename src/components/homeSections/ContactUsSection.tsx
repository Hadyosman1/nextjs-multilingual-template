import { Mail, Phone, User2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export default function ContactUsSection() {
  const t = useTranslations("ContactUsSection");

  return (
    <section className="relative bg-card/40 py-20 md:py-28 overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="pointer-events-none select-none z-0">
        <div className="absolute -top-16 -left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl opacity-60 animate-pulse-slow" />
        <div className="absolute top-1/2 right-0 w-48 h-48 bg-secondary/30 rounded-full blur-2xl opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/2 w-40 h-40 bg-primary/20 rounded-full blur-2xl opacity-30 animate-pulse-slow" />
      </div>
      <div className="relative container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-24 items-stretch z-10">
        {/* Info Side */}
        <div className="flex flex-col justify-center h-full">
          <span className="bg-primary/20 mb-5 text-primary inline-flex items-center gap-2 rounded-4xl px-5 py-2 font-semibold text-lg shadow-md backdrop-blur-md w-fit">
            <Mail className="size-6 animate-float" />
            {t("label")}
          </span>
          <h2 className="text-4xl py-4 md:text-5xl font-black tracking-tight bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-3">
            {t("catchyHeading")}
          </h2>
          <p className="text-muted-foreground text-lg font-medium max-w-md mb-6">
            {t("subtitle")}
          </p>
          <ul className="space-y-5 mb-7">
            <li className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 p-2">
                <Mail className="size-5 text-primary" />
              </span>
              <span className="font-medium text-base">{t("steps.0")}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 p-2">
                <Phone className="size-5 text-primary" />
              </span>
              <span className="font-medium text-base">{t("steps.1")}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 p-2">
                <User2 className="size-5 text-primary" />
              </span>
              <span className="font-medium text-base">{t("steps.2")}</span>
            </li>
          </ul>
          <div className="text-sm text-muted-foreground mb-4">
            {t("reassure")}
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <a href={`tel:${t("phone")}`} className="flex items-center gap-2 text-base group hover:text-primary transition">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 p-2 group-hover:bg-primary/20 transition">
                <Phone className="size-5 text-primary group-hover:scale-110 group-hover:text-primary-foreground transition" />
              </span>
              <span className="font-medium">{t("phone")}</span>
            </a>
            <a href={`mailto:${t("email")}`} className="flex items-center gap-2 text-base group hover:text-primary transition">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 p-2 group-hover:bg-primary/20 transition">
                <Mail className="size-5 text-primary group-hover:scale-110 group-hover:text-primary-foreground transition" />
              </span>
              <span className="font-medium">{t("email")}</span>
            </a>
          </div>
        </div>
        {/* Form Side */}
        <div className="flex flex-col justify-center h-full">
          <form className="backdrop-blur-xl border border-primary/10 bg-background/80 rounded-3xl shadow-2xl p-8 flex flex-col gap-6 relative overflow-hidden">
            {/* Decorative glow behind form */}
            <div className="absolute -z-10 -top-8 left-1/2 -translate-x-1/2 w-2/3 h-24 bg-primary/30 blur-2xl rounded-full opacity-50" />
            <h3 className="text-xl font-bold mb-2 text-primary">{t("formTitle")}</h3>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/80">
                  <User2 className="size-5" />
                </span>
                <input
                  type="text"
                  placeholder={t("form.name")}
                  className="pl-10 pr-4 rounded-xl border border-border bg-card py-3 text-base focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition w-full"
                  required
                />
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/80">
                  <Mail className="size-5" />
                </span>
                <input
                  type="email"
                  placeholder={t("form.email")}
                  className="pl-10 pr-4 rounded-xl border border-border bg-card py-3 text-base focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition w-full"
                  required
                />
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/80">
                  <Mail className="size-5" />
                </span>
                <input
                  type="text"
                  placeholder={t("form.subject")}
                  className="pl-10 pr-4 rounded-xl border border-border bg-card py-3 text-base focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition w-full"
                  required
                />
              </div>
              <div className="relative">
                <span className="absolute left-3 top-4 text-primary/80">
                  <Mail className="size-5" />
                </span>
                <textarea
                  placeholder={t("form.message")}
                  className="pl-10 pr-4 rounded-xl border border-border bg-card py-3 text-base min-h-[120px] focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition w-full"
                  required
                />
              </div>
            </div>
            <Button size="lg" className="rounded-2xl text-lg mt-2 shadow-lg hover:scale-[1.03] transition-transform duration-200" type="submit">
              {t("form.submit")}
            </Button>
            <div className="text-xs text-muted-foreground text-center mt-2">{t("confidential")}</div>
          </form>
        </div>
      </div>
    </section>
  );
}

