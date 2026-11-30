import testi1 from '@/assets/testimoni-1-han.webp';
import testi2 from '@/assets/testimoni-2-maya.webp';
import testi3 from '@/assets/testimoni-3-wiennda.webp';
import testi4 from '@/assets/testimoni-4-amir.webp';
import testi5 from '@/assets/testimoni-5-rain.webp';
import testi6 from '@/assets/testimoni-6-fatin.webp';
import testi7 from '@/assets/testimoni-7-n3.webp';
import testi8 from '@/assets/testimoni-8-irsyad.webp';

export interface TestimonialItem {
  id: string;
  image: string;
  customer: string;
  tag: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'han',
    image: testi1,
    customer: 'Han • Sarawak, MY',
    tag: 'Parfum & Repacking',
    quote: 'Paket parfum mendarat aman di East Malaysia!',
  },
  {
    id: 'maya',
    image: testi2,
    customer: 'Maya • Malaysia',
    tag: 'Trusted Payment',
    quote: 'Senang banget ketemu Ms.Liyu, siap repeat order!',
  },
  {
    id: 'wiennda',
    image: testi3,
    customer: 'Wiennda • Intl Cust',
    tag: 'Fashion & Snacks',
    quote: 'Barang sampai semalam, isi paket aman semua.',
  },
  {
    id: 'amir',
    image: testi4,
    customer: 'Amir • Intl Cust',
    tag: 'Parfum Velixir',
    quote: 'Parcelnya aman! Next month repeat order lagi!',
  },
  {
    id: 'rain',
    image: testi5,
    customer: 'Rain • Malaysia',
    tag: 'Snacks & Beauty',
    quote: 'Camilan, mie, dan makeup Indonesia dah sampai!',
  },
  {
    id: 'fatin',
    image: testi6,
    customer: 'Fatin • Intl Cust',
    tag: 'Happy Customer',
    quote: 'Alhamdulillah parcel diterima cepat & puas!',
  },
  {
    id: 'n3',
    image: testi7,
    customer: 'N3 • Intl Cust',
    tag: 'Fast Shipping',
    quote: 'Nggak nyangka cepat banget sampainya, aman semua.',
  },
  {
    id: 'irsyad',
    image: testi8,
    customer: 'Irsyad • Intl Cust',
    tag: 'Custom Request',
    quote: 'Titipan custom kerajinan mendarat dengan aman.',
  },
];
