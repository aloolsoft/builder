
   
    import { Button } from "../ui/button";

    interface HeroMainProps {
            heading?: string;
        subheading?: string;
        image?: string;
        primary_label?: string;
        primary_url?: string;
        secondary_label?: string;
        secondary_url?: string;

        }
        
    const HeroMain = ({ heading, subheading, image, primary_label, primary_url, secondary_label, secondary_url }: HeroMainProps) => {
        return (
            <div>
    
                    { heading && (
                        <div>
                            <p>{ heading }</p>
                        </div>
                    )}
                    
                    { subheading && (
                        <div>
                            <p>{ subheading }</p>
                        </div>
                    )}
                    
                    { image && (
                        <div>
                            <img src={ image } alt="Image" />
                        </div>
                    )}
                
                    { primary_url && primary_label && (
                        <a href={ primary_url }>
                            <Button variant="default">{ primary_label }</Button>
                        </a>
                    )}
                
                    { secondary_url && secondary_label && (
                        <a href={ secondary_url }>
                            <Button variant="outline">{ secondary_label }</Button>
                        </a>
                    )}
                
            </div>
        );
    }

    export default HeroMain;
    