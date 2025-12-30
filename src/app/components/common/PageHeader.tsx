interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-[#1F5E3B] text-white py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <h1 className="mb-3 text-white">{title}</h1>
        {subtitle && <p className="text-green-100 text-lg">{subtitle}</p>}
      </div>
    </div>
  );
}