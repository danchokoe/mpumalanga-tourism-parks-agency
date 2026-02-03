import { Reserve } from './types';

export const RESERVES: Reserve[] = [
  {
    id: 'manyeleti',
    name: 'Manyeleti Nature Reserve',
    description: 'Experience the Big 5 in our premier reserve. Featuring 58 sleeper chalets, 160 sleeper dormitories, and picnic sites.',
    facilities: ['Chalets', 'Dormitories', 'Picnic Site', 'Game Drives'],
    imageUrl: 'https://picsum.photos/800/600?random=1',
    category: 'Nature Reserve',
    status: 'Open'
  },
  {
    id: 'blyde',
    name: 'Blyde River Canyon',
    description: 'Home to God’s Window, Three Rondavels, and Bourkes Luck Potholes. One of the largest canyons on Earth.',
    facilities: ['Hiking', 'Viewpoints', 'Guest House', 'Camping'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    category: 'Canyon',
    status: 'Open'
  },
  {
    id: 'ohrigstad',
    name: 'Ohrigstad Nature Reserve',
    description: 'Serene dam nature reserve perfect for fishing and relaxation. Includes camping sites and guesthouses.',
    facilities: ['Camping', 'Guest House', 'Fishing'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    category: 'Nature Reserve',
    status: 'Open'
  },
  {
    id: 'mahushe',
    name: 'Mahushe Shongwe',
    description: 'A hidden gem featuring a picnic site and a tented camp maintained directly by MTPA.',
    facilities: ['Picnic Site', 'Tented Camp'],
    imageUrl: 'https://picsum.photos/800/600?random=4',
    category: 'Nature Reserve',
    status: 'Open'
  },
  {
    id: 'loskop',
    name: 'Loskop Dam Nature Reserve',
    description: 'Famous for the Fish Eagle Hut and diverse wildlife. Please note some huts are currently under renovation.',
    facilities: ['Log Cabins', 'Fishing', 'Boating'],
    imageUrl: 'https://picsum.photos/800/600?random=5',
    category: 'Dam',
    status: 'Renovations'
  },
  {
    id: 'songimvelo',
    name: 'Songimvelo Nature Reserve',
    description: 'Our largest reserve offering rugged terrain, Kromdraai camp, and diverse geological features.',
    facilities: ['Camping', 'Hiking', '4x4 Trails'],
    imageUrl: 'https://picsum.photos/800/600?random=6',
    category: 'Nature Reserve',
    status: 'Open'
  }
];

export const ACTIVITIES = [
  {
    title: 'Game Drives',
    description: 'Guided open vehicle safaris in Big 5 territory.',
    icon: 'Jeep'
  },
  {
    title: 'Hiking & Trails',
    description: 'From the Panorama Route to rugged reserve trails.',
    icon: 'Footprints'
  },
  {
    title: 'Bird Watching',
    description: 'Home to over 500 bird species across the province.',
    icon: 'Binoculars'
  },
  {
    title: 'Cultural Tours',
    description: 'Explore the rich heritage and history of Mpumalanga.',
    icon: 'Landmark'
  }
];

export const CONTACT_DETAILS = {
  address: 'Halls Gateway, Mataffin, MTPA Finance Block E, Mbombela, 1200',
  phone: '013 065 0873',
  email: 'info@mtpa.co.za'
};