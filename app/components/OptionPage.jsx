import Link from "next/link";
import Card from "./Card";

const buttonClass =
  "block w-full rounded-lg px-4 py-2.5 text-center text-sm font-semibold";

// options: [{ title, description, image, fields, link: { label, href } }]
// leave out href to show the option as "Coming soon"
const OptionPage = ({ title, subtitle, options = [], back }) => {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{title}</h1>
        {subtitle && <p className="mt-3 text-base text-gray-600">{subtitle}</p>}
      </div>

      <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
        {options.map(({ link, ...data }) => (
          <Card
            key={data.title}
            data={{ imageAlt: "", ...data }}
            classes={["transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"]}
          >
            {link.href ? (
              <Link
                href={link.href}
                className={`${buttonClass} bg-blue-600 text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
              >
                {link.label}
              </Link>
            ) : (
              <span aria-disabled="true" className={`${buttonClass} cursor-not-allowed bg-gray-200 text-gray-500`}>
                {link.label}
              </span>
            )}
          </Card>
        ))}
      </div>

      {back && (
        <Link href={back.href} className="mt-8 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline">
          ← {back.label}
        </Link>
      )}
    </main>
  );
};

export default OptionPage;
