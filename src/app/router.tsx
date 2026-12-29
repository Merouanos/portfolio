import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import HomePage from '../pages/HomePage/HomePage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import { ClimateCraftPage, OcciboPage, WenariPage, YakPage } from './lazyPages';

/** The homepage stays in the initial bundle; case studies hydrate from their own chunks. */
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
