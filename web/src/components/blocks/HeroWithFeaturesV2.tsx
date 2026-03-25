
   


interface HeroWithFeaturesV2Props {
            overheadlabel?: string;
        heading?: string;
        subheading?: string;
        image_position?: 'left' | 'right';
        image?: string;

        items?: Array<HeroWithFeaturesV2ItemProps>;
        }

        interface HeroWithFeaturesV2ItemProps {
                icon?: string;
        title?: string;
        subtitle?: string;

        }
        
    const HeroWithFeaturesV2 = ({ overheadlabel, heading, subheading, image_position = 'right', image, items = [] }: HeroWithFeaturesV2Props) => {
    const contentOrder = image_position === 'left' ? 'order-2' : 'order-1';
    const imageOrder = image_position === 'left' ? 'order-1' : 'order-2';

    return (
        <section className="w-full  bg-accent-foreground">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Content Section */}
                <div className={`space-y-4 py-6 ${contentOrder}`}>
                    {overheadlabel && (
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-px bg-primary border-1 border-primary"></div>
                            <p className="text-sm text-primary font-medium uppercase tracking-wider">
                                {overheadlabel}
                            </p>
                        </div>
                    )}

                    {heading && (
                        <h2 className="text-xl font-bold text-white">{heading}</h2>
                    )}

                    {subheading && (
                        <p className="text-sm text-gray-300">{subheading}</p>
                    )}

                    {/* Feature Items */}
                    <div className="mt-0 ">
                        {items.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-4 p-4 rounded-lg">
                                {item.icon && (
                                    <div className="flex-shrink-0">
                                        <img
                                            src={item.icon}
                                            alt={`Feature ${idx + 1}`}
                                            className="w-12 h-12 object-contain"
                                        />
                                    </div>
                                )}
                                <div>
                                    {item.title && (
                                        <h4 className=" font-semibold text-white mb-2">
                                            {item.title}
                                        </h4>
                                    )}
                                    {item.subtitle && (
                                        <p className="text-sm text-gray-300 line-clamp-3 text-relaxeds">{item.subtitle}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image Section */}
                {image && (
                    <div className={`relative h-full left-20 ${imageOrder}`}>
                        <img
                            src={image}
                            alt="Hero"
                            className="w-full h-full  object-cover shadow-lg "
                            style={{ minHeight: '400px', maxHeight: '600px' }}
                        />
                    </div>
                )}
            </div>
        </section>
    );
    }

    export default HeroWithFeaturesV2;
    