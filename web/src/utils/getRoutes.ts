



interface ModuleType {
  default: React.ComponentType<Record<string, unknown>>;
}

const modules = import.meta.glob('/src/pages/**/*.tsx', { eager: true }) as Record<string, ModuleType>;

interface RouteType {
  path: string;
  component: React.ComponentType<Record<string, unknown>>;
}

export const getRoutes = (): RouteType[] => {
  const routes: RouteType[] = Object.entries(modules).map(([path, module]) => {
    const component = module.default;
    const routePath = path
      .replace('/src/pages', '')
      .replace(/\.tsx$/, '')
      .toLowerCase();
    return { path: routePath === '/index' ? '/' : routePath, component };
  });

 
  //  routes.push({ path: '/:path/:pageName', component: PageList });

  // routes.push({ path: '/blog/:category/:category', component: CategoryBlogList  });
  // routes.push({ path: '/service/:name', component: SingleService });

  return routes;
};








// // import SingleBlog from '@/components/views/SingleBlog';
// // import AloolPageView from '@/components/views/AloolPageView';
// // import SingleService from '@/components/views/SingleService';
// // import CategoryBlogList from '@/components/views/CategoryBlogList';

// const modules = import.meta.glob('/src/pages/**/*.tsx', { eager: true });

// export const getRoutes = () => {
//   const routes = Object.entries(modules).map(([path, module]) => {
//     const component = module.default;
//     const routePath = path
//       .replace('/src/pages', '')
//       .replace(/\.tsx$/, '')
//       .toLowerCase();
//     return { path: routePath === '/index' ? '/' : routePath, component };
//   });

//   // routes.push({ path: '/blog/:category/:name', component: SingleBlog });
//   // routes.push({ path: '/blog/:category/:category', component: CategoryBlogList  });
//   // routes.push({ path: '/:path/:pageName', component: AloolPageView });
//   // routes.push({ path: '/service/:name', component: SingleService });

//   return routes;
// };
