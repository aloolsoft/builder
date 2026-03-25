// interface PageHeadingProps {
//     title?: string;
//     image?: string;
//   }
  
//   const PageHeading = ({ title, image }: PageHeadingProps) => {
//     return (
//       <div className="bg-secondary">
//         <div className=" mx-auto px-4 md:px-3 2xl:max-w-[1400px]">
//           <div className="flex flex-col md:flex-row items-stretch max-h-[400px]">
//             {/* Title Section */}
//             <div className="flex-1 flex items-center justify-start p-8">
//               <h1 className="text-4xl md:text-8xl font-black ">
//                 {title}
//               </h1>
//             </div>
  
//             {/* Image Section */}
//             {image && (
//               <div className="flex-1 flex justify-end">
//                 <img
//                   src={image}
//                   alt="Page Heading"
//                   className="h-full object-cover"
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   export default PageHeading;



interface PageHeadingProps {
  title?: string;
  image?: string;
}

const PageHeading = ({ title, image }: PageHeadingProps) => {
  return (
    <section
      className="relative w-full h-[300px] md:h-[350px] flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      {image && (
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-brightness-90 z-10" />

      {/* Content */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-8">
        {title && (
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
            {title}
          </h1>
        )}
      </div>
    </section>
  );
};

export default PageHeading;

