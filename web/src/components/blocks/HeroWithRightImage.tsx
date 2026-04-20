
import { Button } from "@/components/ui/button";

interface HeroWithRightImageProps {
    overheadlabel?: string;
    title?: string;
    subtitle?: string;
    image?: string;
    contain_image?: boolean;
    primary_action_label?: string;
    primary_action?: string;
    secondary_action_label?: string;
    secondary_action?: string;
}

const HeroWithRightImage = ({
    overheadlabel,
    title,
    subtitle,
    image,
    contain_image = false,
    primary_action_label,
    primary_action,
    secondary_action_label,
    secondary_action
}: HeroWithRightImageProps) => {
    return (
        <section className="w-full p-4">
            <div className="container hero-kicker bg-primary mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 px-4 md:px-8">
                {/* Text Section */}
                <div className="w-full lg:w-1/2 flex flex-col items-start justify-center text-left">
                {overheadlabel && (
              <div className="flex items-center gap-2">
                  <div className="w-10 h-px bg-primary border border-primary"></div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">
                  {overheadlabel}
                  </p>
                  </div>
                    )}
                    {title && (
                        <h2 className="scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-4xl mb-4">
                            {title}
                        </h2>
                    )}
                    {subtitle && (
                        <p className="leading-relaxed text-muted-foreground mb-8 text-base md:text-lg">
                            {subtitle}
                        </p>
                    )}
                    <div className="flex flex-wrap gap-4">
                        {primary_action && primary_action_label && (
                            <Button asChild size="lg">
                                <a href={primary_action} aria-label={primary_action_label}>
                                    {primary_action_label}
                                </a>
                            </Button>
                        )}
                        {secondary_action && secondary_action_label && (
                            <Button asChild variant="outline" size="lg">
                                <a href={secondary_action} aria-label={secondary_action_label}>
                                    {secondary_action_label}
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
                {/* Image Section */}
                {image && (
                    <div
                        className={`w-full lg:w-1/2 flex justify-center items-center ${contain_image ? 'p-4 bg-muted rounded-2xl shadow-xl border border-border' : ''}`}
                    >
                        <img
                            src={image}
                            alt={title ? `${title} hero image` : 'Hero Image'}
                            className={`transition-all duration-700 ease-in-out ${contain_image ? 'w-full h-auto object-contain' : 'w-full h-auto object-cover rounded-xl'} shadow-lg`}
                            loading="lazy"
                        />
                    </div>
                )}
            </div>
        </section>
    );
};

export default HeroWithRightImage;
