

const Home = () => {
  return (
    <div className="relative h-screen">

  <div className="absolute inset-0">
    <div className="absolute top-0 -z-10 h-full w-full bg-white [&>div]:absolute [&>div]:bottom-auto [&>div]:left-auto [&>div]:right-0 [&>div]:top-0 [&>div]:h-[500px] [&>div]:w-[500px] [&>div]:-translate-x-[30%] [&>div]:translate-y-[20%] [&>div]:rounded-full [&>div]:bg-[rgba(173,109,244,0.5)] [&>div]:opacity-50 [&>div]:blur-[80px]">
    <div></div>
    
  </div>
  </div>
  

  <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
    <div className="max-w-3xl text-center">
      <h1 className="mb-8 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-slate-900">
        Your Next Great
        <span className="text-sky-900">Project</span>
      </h1>
      <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-700">
        Build modern and beautiful websites with this collection of stunning background patterns. 
        Perfect for landing pages, apps, and dashboards.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button className="rounded-lg px-6 py-3 font-medium bg-sky-900 text-white hover:bg-sky-800">
          Get Started
        </button>
        <button className="rounded-lg border px-6 py-3 font-medium border-slate-200 bg-white text-slate-900 hover:bg-slate-50">
          Learn More
        </button>
      </div>
    </div>
  </div>
</div>

  );
};

export default Home;