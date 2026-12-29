import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { StaticRoutes } from './StaticRoutes';

export function renderStaticPage(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <StaticRoutes />
    </StaticRouter>,
  );
}
