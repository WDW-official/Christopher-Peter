import Link from 'next/link';
export function PageBanner({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <div
      className="banner"
      style={
        image
          ? {
              backgroundImage: `var(--banner-overlay), url("${image}")`,
              backgroundPosition: 'center, right 25%',
              backgroundSize: 'cover, max(57%, 300px) auto',
              backgroundRepeat: 'no-repeat',
              backgroundColor: '#01154a',
            }
          : undefined
      }
    >
      <div className="container-wrap w-full py-9 text-white">
        <p className="mb-3 text-xs font-semibold">
          <Link className="hover:text-gold" href="/">
            Home
          </Link>{' '}
          / {title}
        </p>
        <h1 className="page-title font-black tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-slate-100">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
