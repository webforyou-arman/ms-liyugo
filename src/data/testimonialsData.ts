import testi1 from '@/assets/testimoni-1-han.webp';
import testi2 from '@/assets/testimoni-2-maya.webp';
import testi3 from '@/assets/testimoni-3-wiennda.webp';
import testi4 from '@/assets/testimoni-4-amir.webp';
import testi5 from '@/assets/testimoni-5-rain.webp';
import testi6 from '@/assets/testimoni-6-fatin.webp';
import testi7 from '@/assets/testimoni-7-n3.webp';
import testi8 from '@/assets/testimoni-8-irsyad.webp';
import testi9 from '@/assets/testimoni-9-farhana.webp';
import testi10 from '@/assets/testimoni-10-siti.webp';
import testi11 from '@/assets/testimoni-11-nia.webp';
import testi12 from '@/assets/testimoni-12-zareen.webp';
import testi13 from '@/assets/testimoni-13-noorhaiza.webp';
import testi14 from '@/assets/testimoni-14-reen.webp';

export interface TestimonialItem {
  id: string;
  image: string;
  customer: string;
  tag: string;
  quote: string;
  createdAt: string; // YYYY-MM-DD for sorting
  isCustom?: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'farhana',
    image: testi9,
    customer: 'Farhana_AnisNur • Intl Cust',
    tag: 'Trusted Service',
    quote: 'Hi kak, paket sy sudah slmt smpai. Terima ksh ya!',
    createdAt: '2026-12-15',
  },
  {
    id: 'reen',
    image: testi14,
    customer: 'Reen • Intl Cust',
    tag: 'Fashion & Repeat Order',
    quote: 'Semua cukup, service kamu baguss dan cepat banget. Aku ada order lagi hehe.',
    createdAt: '2026-12-14',
  },
  {
    id: 'noorhaiza',
    image: testi13,
    customer: 'Aunty Noorhaiza • Malaysia',
    tag: 'Fashion & Wellness',
    quote: 'Udah unboxing, happy sekali! 5 hari aja sdh sampey.',
    createdAt: '2026-12-12',
  },
  {
    id: 'nia',
    image: testi11,
    customer: 'Nia • Intl Cust',
    tag: 'Skincare & Repeat Order',
    quote: 'Udah smpai kk — terima kasih sudah repeat shipping ya ka.',
    createdAt: '2026-12-10',
  },
  {
    id: 'siti',
    image: testi10,
    customer: 'Siti • Intl Cust',
    tag: 'Snacks & Oleh-Oleh',
    quote: 'Cokelat & snack Indonesia dah tinggal sikit, thank youuu!',
    createdAt: '2026-12-08',
  },
  {
    id: 'zareen',
    image: testi12,
    customer: 'Zareen • Intl Cust',
    tag: 'Express Shipping',
    quote: 'Wooww pengiriman super cepat banget, cuma sehari doang udah smpek!',
    createdAt: '2026-12-03',
  },
  {
    id: 'fatin',
    image: testi6,
    customer: 'Fatin • Intl Cust',
    tag: 'Happy Customer',
    quote: 'Alhamdulillah parcel diterima cepat & puas!',
    createdAt: '2026-11-14',
  },
  {
    id: 'han',
    image: testi1,
    customer: 'Han • Sarawak, MY',
    tag: 'Parfum & Repacking',
    quote: 'Paket parfum mendarat aman di East Malaysia!',
    createdAt: '2026-11-12',
  },
  {
    id: 'n3',
    image: testi7,
    customer: 'N3 • Intl Cust',
    tag: 'Fast Shipping',
    quote: 'Nggak nyangka cepat banget sampainya, aman semua.',
    createdAt: '2026-11-09',
  },
  {
    id: 'amir',
    image: testi4,
    customer: 'Amir • Intl Cust',
    tag: 'Parfum Velixir',
    quote: 'Parcelnya aman! Next month repeat order lagi!',
    createdAt: '2026-11-07',
  },
  {
    id: 'rain',
    image: testi5,
    customer: 'Rain • Malaysia',
    tag: 'Snacks & Beauty',
    quote: 'Camilan, mie, dan makeup Indonesia dah sampai!',
    createdAt: '2026-11-05',
  },
  {
    id: 'wiennda',
    image: testi3,
    customer: 'Wiennda • Intl Cust',
    tag: 'Fashion & Snacks',
    quote: 'Barang sampai semalam, isi paket aman semua.',
    createdAt: '2026-11-03',
  },
  {
    id: 'maya',
    image: testi2,
    customer: 'Maya • Malaysia',
    tag: 'Trusted Payment',
    quote: 'Senang banget ketemu Ms.Liyu, siap repeat order!',
    createdAt: '2026-10-29',
  },
  {
    id: 'irsyad',
    image: testi8,
    customer: 'Irsyad • Intl Cust',
    tag: 'Custom Request',
    quote: 'Titipan custom kerajinan mendarat dengan aman.',
    createdAt: '2026-10-25',
  },
];
