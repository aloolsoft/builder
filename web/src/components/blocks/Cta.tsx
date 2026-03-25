import { Button } from "../ui/button";

interface CtaProps {
  title?: string;
  subtitle?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
}

const Cta = ({ title, subtitle, image, primary_label, primary_url }: CtaProps) => {
  return (
    <div className="bg-background  sm:py-8 lg:py-12">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <div className="flex flex-col overflow-hidden rounded-lg bg-primary sm:flex-row md:h-90">
          {/* Content */}
          <div className="flex w-full flex-col p-4 sm:w-1/2 sm:p-8 lg:w-2/5">
            {title && (
              <h2 className="mb-4 text-xl font-bold text-white md:text-3xl lg:text-4xl">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mb-8 max-w-md text-accent">{subtitle}</p>
            )}

            { primary_url && primary_label && (
                 <a href={ primary_url }>
                     <Button variant="secondary">{ primary_label }</Button>
                        </a>
                    )}


          </div>

          {/* Image */}
          {image && (
            <div className="order-first h-48 w-full bg-gray-700 sm:order-none sm:h-auto sm:w-1/2 lg:w-3/5">
              <img
                src={image}
                alt="CTA"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cta;
