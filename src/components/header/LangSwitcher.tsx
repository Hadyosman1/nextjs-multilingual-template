"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/i18n/navigation";
import { Check, Globe, Globe2 } from "lucide-react";
import { useLocale } from "next-intl";

export default function LangSwitcher() {
  const locale = useLocale();

  const currentLocale = locale;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="group ltr:font(--font-poppins) rtl:font(--font-tajawal)"
          dir="auto"
        >
          <Globe className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all duration-300 dark:scale-0 dark:-rotate-90" />
          <Globe2 className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all duration-300 dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={locale === "ar" ? "start" : "end"}>
        <DropdownMenuItem asChild>
          <Link
            href="/"
            locale="en"
            className="flex w-full items-center justify-between"
          >
            <span className="font-medium">English</span>
            {currentLocale === "en" && (
              <Check className="text-primary h-4 w-4" />
            )}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link
            href="/"
            locale="ar"
            className="flex w-full items-center justify-between"
          >
            <span className="font-medium">العربية</span>
            {currentLocale === "ar" && (
              <Check className="text-primary h-4 w-4" />
            )}
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
