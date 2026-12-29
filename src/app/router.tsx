import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import HomePage from '../pages/HomePage/HomePage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import YakPage from '../pages/open-source/YakPage';
import ClimateCraftPage from '../pages/work/ClimateCraftPage';
import OcciboPage from '../pages/work/OcciboPage';
import WenariPage from '../pages/work/WenariPage';

/**
 * Case-study routes ship in the main bundle so cold deep links render without a
 * lazy-chunk waterfall. The homepage's below-the-fold chapters are split instead
 * (see HomePage), keeping the landing experience lean while inner pages stay fast.
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'work/wenari', element: <WenariPage /> },
      { path: 'work/occibo', element: <OcciboPage /> },
      { path: 'work/climatecraft', element: <ClimateCraftPage /> },
      { path: 'open-source/yak', element: <YakPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
