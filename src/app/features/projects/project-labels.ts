import { ProjectCategory, ProjectStatus } from '../../core/models/portfolio';

/**
 * Textos de cada estado y categoría.
 * Al ser `Record<Unión, …>`, si se agrega un estado nuevo al modelo el compilador
 * exige definir aquí su etiqueta, y la tarjeta no necesita ningún `if` adicional.
 */
export const PROJECT_STATUS: Record<ProjectStatus, string> = {
  terminado: 'Terminado',
  'en-desarrollo': 'En desarrollo',
  prototipo: 'Prototipo',
};

export const PROJECT_CATEGORY: Record<ProjectCategory, string> = {
  laboral: 'Experiencia laboral',
  academico: 'Proyecto académico',
  personal: 'Proyecto personal',
};
