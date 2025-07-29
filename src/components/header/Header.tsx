// import logo from "@/../public/logo.svg";
// import Image from "next/image";
import { Link } from "@/i18n/navigation";
import BookingButton from "../BookingButton";
import LangSwitcher from "./LangSwitcher";
import NavLinks from "./NavLinks";
import ThemeSwitcher from "./ThemeSwitcher";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-4 z-40 mt-4 px-4 md:px-0">
      <div className="bg-card/60 container grid h-(--header-height) content-center rounded-4xl border shadow-sm backdrop-blur-sm md:!px-6">
        <div className="flex items-center gap-3 md:justify-between">
          <Link className="shrink-0" href="/">
            <div className="font-black md:text-xl">
              Your <strong className="text-primary">Partner</strong>
            </div>
            {/* <Image
              src={logo}
              alt="Your Partner logo"
              className="dark:invert-100"
              width={120}
              height={60}
            /> */}
            <span className="sr-only">Home page</span>
          </Link>

          <nav className="hidden items-center gap-3 md:flex">
            <NavLinks />
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeSwitcher />
            <LangSwitcher />
            <BookingButton size="lg" />
          </div>

          <div className="ms-auto flex items-center gap-2 md:hidden">
            <BookingButton size="sm" className="md:hidden" />
            <MobileMenu navLinks={<NavLinks />} />
          </div>
        </div>
      </div>
    </header>
  );
}
