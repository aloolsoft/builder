import { Navbar } from "./Navbar";


interface ContentLayoutProps {
  // title: string;
  children: React.ReactNode;
}

export function ContentLayout({  children }: ContentLayoutProps) {
  return (
    <div>
      {/* <Navbar title={title} /> */}
      <div className="container mx-auto mt-6 mb-4 px-2 sm:px-8 rounded-lg border border-dashed shadow-md min-h-[800px]"
          x-chunk="dashboard-02-chunk-1">
        {children}</div>

    </div>
  );
}
