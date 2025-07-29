import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="from-card/40 to-background/30 relative bg-gradient-to-b">
      <div className="absolute inset-0 z-0">
        <div className="from-primary/10 via-primary/20 to-primary/10 absolute inset-0 bg-gradient-to-r opacity-20" />
        <div className="from-background/5 via-background/10 absolute inset-0 bg-gradient-to-t to-transparent opacity-20" />
      </div>

      <div className="relative container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {/* Logo and Description */}
          <div className="space-y-4">
            <h3 className="text-primary text-2xl font-bold">
              {t("companyName")}
            </h3>
            <p className="text-muted-foreground">{t("description")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary mb-4 text-lg font-semibold">
              {t("quickLinks")}
            </h4>
            <nav className="flex flex-col gap-y-2">
              <Link
                href="/about"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {t("about")}
              </Link>
              <Link
                href="/services"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {t("services")}
              </Link>
              <Link
                href="/contact"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {t("contact")}
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary mb-4 text-lg font-semibold">
              {t("contactInfo")}
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="size-4" />
                <span className="text-muted-foreground">{t("phone")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4" />
                <span className="text-muted-foreground">{t("email")}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span className="text-muted-foreground">{t("address")}</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-primary mb-4 text-lg font-semibold">
              {t("followUs")}
            </h4>
            <div className="flex gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary/10 hover:text-primary rounded-full transition-colors duration-200"
              >
                <Facebook className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary/10 hover:text-primary rounded-full"
              >
                <Twitter className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary/10 hover:text-primary rounded-full"
              >
                <Instagram className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary/10 hover:text-primary rounded-full"
              >
                <Linkedin className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary/10 hover:text-primary rounded-full"
              >
                <Youtube className="size-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-muted-foreground mt-12 border-t pt-8 text-sm">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center md:text-left">
              &copy; {new Date().getFullYear()} {t("companyName")}.{" "}
              {t("rightsReserved")}
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
