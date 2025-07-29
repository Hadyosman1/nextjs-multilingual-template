import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function NavLinks() {
  const t = await getTranslations("Header.navLinks");

  const navLinks = [
    {
      label: t("about"),
      href: `/#about`,
    },
    {
      label: t("services"),
      href: `/#services`,
    },
    {
      label: t("contact"),
      href: `/#contact`,
    },
  ];

  return (
    <>
      {navLinks.map((link) => (
        <Link className="nav-link" key={link.label} href={link.href}>
          {link.label}
        </Link>
      ))}
    </>
  );
}
