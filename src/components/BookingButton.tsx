import { getTranslations } from "next-intl/server";
import { Button, ButtonProps } from "./ui/button";
import { cn } from "@/lib/utils";

type Props = ButtonProps & {
  icon?: React.ReactNode;
};

export default async function BookingButton({
  icon,
  className,
  ...props
}: Props) {
  const t = await getTranslations();

  return (
    <Button
      className={cn("duration-300 hover:scale-103", className)}
      {...props}
    >
      {t("CTA")}
      {icon}
    </Button>
  );
}
