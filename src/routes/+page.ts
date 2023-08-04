import PocketBase, { type Record } from 'pocketbase';
import type { PageLoad } from './$types';

const pb = new PocketBase('https://pb.savman.dev/').autoCancellation(false);
export interface photosType {
  [key: string]: Record;
}

let photos: photosType = {};
export const load = (async () => {
  const introduction: Record = await pb.collection('introduction').getFirstListItem('');
  const sections: Record[] = await pb.collection('sections').getFullList({ sort: '+order' });
  const skills: Record[] = await pb.collection('skills').getFullList({ sort: '+order' });
  await pb
    .collection('photos')
    .getFullList()
    .then((result) => {
      result.forEach((photo) => {
        photos[photo.id] = photo;
      });
    });
  const sectionsData = Promise.all(
    sections.map(async (section: Record) => ({
      section: section,
      data: await pb
        .collection(section.name)
        .getFullList({ sort: section.name == 'experience' ? '-start_date' : '-end_date' }),
    })),
  );
  return { introduction, skills, photos, sectionsData };
}) satisfies PageLoad;
