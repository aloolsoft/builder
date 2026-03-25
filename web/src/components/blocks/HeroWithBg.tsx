import { Button } from "../ui/button";
import { ArrowUpRight, ArrowRight } from "lucide-react";

interface HeroWithBgProps {
  title?: string;
  subtitle?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
  secondary_label?: string;
  secondary_url?: string;
}

const HeroWithBg = ({
  title,
  subtitle,
  image,
  primary_label,
  primary_url,
  secondary_label,
  secondary_url,
}: HeroWithBgProps) => {
  return (
    <div className="relative h-[80vh] overflow-hidden flex items-end "> {/* Responsive height adjustments */}
      {/* Image */}
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content container at the bottom left corner */}
      <div className="relative z-10 text-white max-w-6xl space-y-6 p-6 md:p-12 lg:p-20"> {/* Responsive padding */}
        {/* Title */}
        {title && (
          <h1 className="text-3xl md:text-6xl lg:text-5xl font-bold"> {/* Responsive font size */}
            {title}
          </h1>
        )}

        {/* Subtitle */}
        {subtitle && (
          <p className="text-base md:text-lg"> {/* Responsive font size */}
            {subtitle}
          </p>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"> {/* Responsive button layout */}
          {primary_url && primary_label && (
            <a href={primary_url}>
              <Button variant="default" className=""> {primary_label}
              <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          )}

          {secondary_url && secondary_label && (
            <a href={secondary_url}>
              <Button variant="secondary" className=""> {secondary_label}
              <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroWithBg;