import { getCollection } from 'astro:content';

export type TallerBloque = { titulo: string; items: string[] };

export type TallerIcono = 'tarot' | 'flor' | 'brote' | 'cuerpo' | 'sistema';
export type TallerTono = 'amarillo' | 'lavanda' | 'rosa' | 'menta' | 'verde';

export type Taller = {
  id: string;
  titulo: string;
  subtitulo?: string;
  descripcion?: string;
  dirigidoA?: string;
  aprendizaje: TallerBloque[];
  modalidad?: string;
  icono?: TallerIcono;
  tono?: TallerTono;
  orden: number;
};

export async function getTalleres(): Promise<Taller[]> {
  const entries = await getCollection('talleres');
  return entries
    .map((entry) => ({ id: entry.id, ...entry.data }))
    .sort(
      (a, b) =>
        (a.orden ?? 0) - (b.orden ?? 0) || a.titulo.localeCompare(b.titulo),
    );
}
