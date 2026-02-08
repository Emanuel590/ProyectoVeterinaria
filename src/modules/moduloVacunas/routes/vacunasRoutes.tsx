import { lazy } from 'react';

const Vacunas = lazy(() => import('../Vacunas'));

export const vacunasRoutes = {
  path: '/vacunas',
  element: <Vacunas />,
};

export default vacunasRoutes;
