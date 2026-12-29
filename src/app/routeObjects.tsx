import type { RouteObject } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ClimateCraftCaseStudy } from '../pages/case-studies/ClimateCraftCaseStudy';
import { OcciboCaseStudy } from '../pages/case-studies/OcciboCaseStudy';
import { WenariCaseStudy } from '../pages/case-studies/WenariCaseStudy';
import { YakCaseStudy } from '../pages/case-studies/YakCaseStudy';
import HomePage from '../pages/HomePage/HomePage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';

export const routeObjects: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'work/wenari', element: <WenariCaseStudy /> },
      { path: 'work/occibo', element: <OcciboCaseStudy /> },
      { path: 'work/climatecraft', element: <ClimateCraftCaseStudy /> },
      { path: 'open-source/yak', element: <YakCaseStudy /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
