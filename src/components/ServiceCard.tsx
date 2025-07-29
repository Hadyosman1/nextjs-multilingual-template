interface Props {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, icon }: Props) {
  return (
    <div className="bg-card/40 group from-primary/10 via-card/40 to-card/50 relative flex flex-col gap-6 overflow-hidden rounded-2xl px-4 py-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-104 hover:bg-gradient-to-b hover:shadow-2xl">
      <div className="bg-primary absolute bottom-0 left-0 h-1 w-full transition-all duration-500 ease-out" />
      <span className="text-primary group-hover:bg-primary/20 bg-primary/10 self-center rounded-2xl p-3 transition-all duration-300 [&>svg]:size-8">
        {icon}
      </span>
      <div className="text-center">
        <h3 className="mb-5 text-xl font-semibold">{title}</h3>
        <p className="text-accent-foreground min-h-[2lh] px-2 text-base font-normal rtl:font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
