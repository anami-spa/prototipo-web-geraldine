// Categorías temáticas propuestas por ANAMI (dic-2026); Geraldine puede renombrarlas aquí.
// `scripts/importar-linktree.py` lee los `id` de este archivo para validar la planilla.
export const RADIO_CATEGORIES = [
  { id: 'marketing', label: 'Marketing y comunicación' },
  { id: 'finanzas', label: 'Finanzas, legal y fondos' },
  { id: 'ecosistema', label: 'Ecosistema y redes de apoyo' },
  { id: 'educacion', label: 'Educación y universidades' },
  { id: 'gastronomia', label: 'Gastronomía y bebidas' },
  { id: 'comercio', label: 'Comercio, productos y servicios' },
  { id: 'turismo', label: 'Turismo y hospitalidad' },
  { id: 'salud', label: 'Salud, bienestar y desarrollo personal' },
  { id: 'tecnologia', label: 'Tecnología e innovación' },
  { id: 'por-confirmar', label: 'Por confirmar' },
] as const;

export type RadioCategoryId = (typeof RADIO_CATEGORIES)[number]['id'];

export const radioCategoryLabel = (id: string) =>
  RADIO_CATEGORIES.find((category) => category.id === id)?.label ?? 'Por confirmar';
