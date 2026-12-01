import landscapeCloudsImg from '../assets/photography/landscape-clouds.jpg';
import landscapeValleyImg from '../assets/photography/landscape-valley.jpg';
import landscapeFallsImg from '../assets/photography/landscape-falls.jpg';
import natureEgretsPalmImg from '../assets/photography/nature-egrets-palm.jpg';
import natureWingsImg from '../assets/photography/nature-wings.jpg';
import natureWaterfallMossImg from '../assets/photography/nature-waterfall-moss.jpg';
import campusCorridorImg from '../assets/photography/campus-corridor.jpg';
import campusAvenueImg from '../assets/photography/campus-avenue.jpg';
import campusStepsImg from '../assets/photography/campus-steps.jpg';
import runningTrailImg from '../assets/photography/running-trail.jpg';
import runningNightRoadImg from '../assets/photography/running-night-road.jpg';
import personalArchImg from '../assets/photography/personal-arch.jpg';
import personalOrbitalImg from '../assets/photography/personal-orbital.jpg';
import portraitStreetCatImg from '../assets/photography/portrait-street-cat.jpg';
import portraitMarbleStudyImg from '../assets/photography/portrait-marble-study.jpg';

export type PhotographyCategory =
  | 'All'
  | 'Landscapes'
  | 'Nature'
  | 'Portraits'
  | 'Campus'
  | 'Running'
  | 'Personal photography';

export const PHOTOGRAPHY_CATEGORIES: PhotographyCategory[] = [
  'All',
  'Landscapes',
  'Nature',
  'Portraits',
  'Campus',
  'Running',
  'Personal photography',
];

export interface PhotoEntry {
  id: string;
  title: string;
  category: Exclude<PhotographyCategory, 'All'>;
  src: string;
  alt: string;
  aspectRatio: string;
  caption: string;
  locationOrMeta: string;
}

export const PHOTOGRAPHY_ITEMS: PhotoEntry[] = [
  {
    id: 'photo-campus-corridor',
    title: 'Corridor Reflections',
    category: 'Campus',
    src: campusCorridorImg,
    alt: 'Dark campus hallway reflecting daylight windows along polished floor tiles',
    aspectRatio: '3 / 4',
    caption: 'Symmetry, quiet floor reflections, and framed daylight down a dark campus hall.',
    locationOrMeta: 'CHRIST University · Architectural Study',
  },
  {
    id: 'photo-landscape-clouds',
    title: 'Ridge Above the Clouds',
    category: 'Landscapes',
    src: landscapeCloudsImg,
    alt: 'Mountain ridge layered with drifting white clouds and forested slopes',
    aspectRatio: '16 / 9',
    caption: 'Low mountain cloud banks drifting between terraced slopes and distant ridgelines.',
    locationOrMeta: 'Highland Panorama · 16:9',
  },
  {
    id: 'photo-portrait-cat',
    title: 'Stillness Between Steel',
    category: 'Portraits',
    src: portraitStreetCatImg,
    alt: 'Black and white street cat resting quietly against brushed steel bench bars',
    aspectRatio: '3 / 4',
    caption: 'Quiet street subject resting between worn steel lines and afternoon shadow.',
    locationOrMeta: 'Street Subject Study · @hemish__clicks',
  },
  {
    id: 'photo-nature-egrets',
    title: 'Egrets Along the Canopy',
    category: 'Nature',
    src: natureEgretsPalmImg,
    alt: 'White egrets perched delicately along curving palm fronds against an overcast silver sky',
    aspectRatio: '3 / 4',
    caption: 'White egrets balanced quietly on curved palm fronds against pale overcast light.',
    locationOrMeta: 'Minimalist Wildlife Frame',
  },
  {
    id: 'photo-personal-orbital',
    title: 'Orbital Capsule in Void',
    category: 'Personal photography',
    src: personalOrbitalImg,
    alt: 'Spacecraft command module suspended against a deep field of pinpoint stars',
    aspectRatio: '16 / 9',
    caption: 'Engineering suspended in dark space—an enduring reminder of human curiosity.',
    locationOrMeta: 'Aerospace Study · @hemish__clicks',
  },
  {
    id: 'photo-running-trail',
    title: 'Canopy Endurance Trail',
    category: 'Running',
    src: runningTrailImg,
    alt: 'Shaded gravel running path winding beneath dense summer tree canopy',
    aspectRatio: '3 / 4',
    caption: 'Long-distance miles along quiet gravel trails shaded under summer leaves.',
    locationOrMeta: 'Trail Miles · Endurance',
  },
  {
    id: 'photo-landscape-valley',
    title: 'Monsoon Valley Mist',
    category: 'Landscapes',
    src: landscapeValleyImg,
    alt: 'Sweeping mountain valley under heavy grey clouds and drifting hillside mist',
    aspectRatio: '4 / 3',
    caption: 'Layered mountain ridges emerging beneath brooding storm clouds.',
    locationOrMeta: 'Western Ghats · Horizon',
  },
  {
    id: 'photo-personal-arch',
    title: 'Archway & Flight',
    category: 'Personal photography',
    src: personalArchImg,
    alt: 'Taj Mahal framed through a dark pointed silhouette arch with a bird flying overhead',
    aspectRatio: '3 / 4',
    caption: 'Marble symmetry framed in deep arch shadow as a solitary bird crosses above.',
    locationOrMeta: 'Agra · Architectural Framing',
  },
  {
    id: 'photo-campus-avenue',
    title: 'Dusk Along Campus Avenue',
    category: 'Campus',
    src: campusAvenueImg,
    alt: 'Tree-lined campus walkway illuminated by warm street lamps at blue hour',
    aspectRatio: '3 / 4',
    caption: 'Blue-hour stillness settling over campus palms and warm evening lamps.',
    locationOrMeta: 'CHRIST University · Blue Hour',
  },
  {
    id: 'photo-nature-wings',
    title: 'Twin Wings in Overcast Sky',
    category: 'Nature',
    src: natureWingsImg,
    alt: 'Two white birds gliding effortlessly across an overcast monochrome sky',
    aspectRatio: '16 / 9',
    caption: 'Two silhouettes suspended mid-glide across quiet overcast air.',
    locationOrMeta: 'Avian Motion Study',
  },
  {
    id: 'photo-running-night',
    title: 'Nocturnal Wet Asphalt',
    category: 'Running',
    src: runningNightRoadImg,
    alt: 'Wet city boulevard reflecting streetlights toward a distant illuminated dome at night',
    aspectRatio: '3 / 4',
    caption: 'Late-evening boulevard reflections after rain along quiet urban miles.',
    locationOrMeta: 'Night Street Study',
  },
  {
    id: 'photo-landscape-falls',
    title: 'Cascading Mist & Skyline',
    category: 'Landscapes',
    src: landscapeFallsImg,
    alt: 'Powerful waterfall mist rising before distant skyline towers under overcast sky',
    aspectRatio: '3 / 4',
    caption: 'Rising waterfall mist meeting quiet architectural towers on the horizon.',
    locationOrMeta: 'Niagara · Water & Scale',
  },
  {
    id: 'photo-nature-moss',
    title: 'Moss & Water Curtain',
    category: 'Nature',
    src: natureWaterfallMossImg,
    alt: 'Fine vertical streams of water dripping down weathered layered stone and green moss',
    aspectRatio: '4 / 3',
    caption: 'Delicate water threads falling across stratified stone and damp moss.',
    locationOrMeta: 'Texture & Flow Study',
  },
  {
    id: 'photo-campus-steps',
    title: 'Canopy Over Stone Steps',
    category: 'Campus',
    src: campusStepsImg,
    alt: 'Shaded campus staircase balustrade beside sunlit white tree blossoms',
    aspectRatio: '3 / 4',
    caption: 'Geometric stone terrace lines meeting bright canopy blossoms in afternoon shadow.',
    locationOrMeta: 'Campus Geometry',
  },
  {
    id: 'photo-portrait-marble',
    title: 'Stone & Monumental Light',
    category: 'Portraits',
    src: portraitMarbleStudyImg,
    alt: 'Seated marble monument illuminated softly inside limestone colonnade walls',
    aspectRatio: '3 / 4',
    caption: 'Sculptural depth and quiet limestone light framing classic portraiture.',
    locationOrMeta: 'Monumental Sculpture Study',
  },
];
