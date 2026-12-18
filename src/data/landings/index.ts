import type { RoutePath } from '../siteContent';
import type { LandingPage } from '../../landings/types';
import { auspicioEmpresa } from './auspicio-empresa';
import { auspicioPyme } from './auspicio-pyme';
import { conexionesQueConectan } from './conexiones-que-conectan';
import { diagnostico } from './diagnostico';
import { narrativaComercial } from './narrativa-comercial';
import { venderSinVender } from './vender-sin-vender';

/** Las 6 cartas de venta, por ruta. Cada una es un dato serializable (ver `landings/types.ts`). */
export const LANDINGS: Partial<Record<RoutePath, LandingPage>> = {
  [diagnostico.slug]: diagnostico,
  [narrativaComercial.slug]: narrativaComercial,
  [venderSinVender.slug]: venderSinVender,
  [conexionesQueConectan.slug]: conexionesQueConectan,
  [auspicioPyme.slug]: auspicioPyme,
  [auspicioEmpresa.slug]: auspicioEmpresa,
};
