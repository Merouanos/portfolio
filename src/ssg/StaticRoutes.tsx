import { useRoutes } from 'react-router';
import { routeObjects } from '../app/routeObjects';

export function StaticRoutes() {
  return useRoutes(routeObjects);
}
