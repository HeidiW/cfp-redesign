import type { ImageMetadata } from 'astro';

import moxyPublicRoomsStair from '../assets/work/moxy-hotel-williamsburg/public-rooms-stair.png';
import moxyGalleryCorridor from '../assets/work/moxy-hotel-williamsburg/gallery-corridor.jpg';
import moxyPublicRoomsWide from '../assets/work/moxy-hotel-williamsburg/public-rooms-wide.jpg';
import moxyCorridorArchedNiche from '../assets/work/moxy-hotel-williamsburg/corridor-arched-niche.jpg';
import moxyStairSoffit from '../assets/work/moxy-hotel-williamsburg/stair-soffit.jpg';
import moxySculptedScreen from '../assets/work/moxy-hotel-williamsburg/sculpted-screen.jpg';
import moxyLobbyColumns from '../assets/work/moxy-hotel-williamsburg/lobby-columns.jpg';
import moxyLobbyColumnsWide from '../assets/work/moxy-hotel-williamsburg/lobby-columns-wide.jpg';
import moxyLitNiche from '../assets/work/moxy-hotel-williamsburg/lit-niche.jpg';
import moxyBarAlcove from '../assets/work/moxy-hotel-williamsburg/bar-alcove.jpg';
import moxyArchedDoors from '../assets/work/moxy-hotel-williamsburg/arched-doors.jpg';
import moxyFlutedHostStand from '../assets/work/moxy-hotel-williamsburg/fluted-host-stand.jpg';
import moxyFlutedHostStandSide from '../assets/work/moxy-hotel-williamsburg/fluted-host-stand-side.jpg';
import moxyRooftopLoungeCorner from '../assets/work/moxy-hotel-williamsburg/rooftop-lounge-corner.jpg';
import moxyRooftopColumnBanquette from '../assets/work/moxy-hotel-williamsburg/rooftop-column-banquette.jpg';
import moxyRooftopBar from '../assets/work/moxy-hotel-williamsburg/rooftop-bar.jpg';
import moxyRooftopColumn from '../assets/work/moxy-hotel-williamsburg/rooftop-column.jpg';
import moxyRooftopColumnDetail from '../assets/work/moxy-hotel-williamsburg/rooftop-column-detail.jpg';
import moxyElevatorVestibule from '../assets/work/moxy-hotel-williamsburg/elevator-vestibule.jpg';
import moxyElevatorVestibuleDetail from '../assets/work/moxy-hotel-williamsburg/elevator-vestibule-detail.jpg';
import moxyReliefPanelsOverBar from '../assets/work/moxy-hotel-williamsburg/relief-panels-over-bar.jpg';
import maximesImg from '../assets/work/maximes.jpg';
import maximesCustomColor from '../assets/work/maximes/custom-color.jpg';
import maximesCorridorCameraCorner from '../assets/work/maximes/corridor-camera-corner.jpg';
import maximesCorridorDoorway from '../assets/work/maximes/corridor-doorway.jpg';
import maximesCrownFloralDetail from '../assets/work/maximes/crown-floral-detail.jpg';
import maximesPilasterDetail from '../assets/work/maximes/pilaster-detail.jpg';
import maximesWindowFrameDetail from '../assets/work/maximes/window-frame-detail.jpg';
import maximesMirroredCeiling from '../assets/work/maximes/mirrored-ceiling.jpg';
import friedmansPdrWide from '../assets/work/friedmans/pdr-wide.jpg';
import friedmansPdrMirrorWall from '../assets/work/friedmans/pdr-mirror-wall.jpg';
import friedmansPdrCeiling from '../assets/work/friedmans/pdr-ceiling.jpg';
import friedmansGildingDetail1 from '../assets/work/friedmans/gilding-detail-01.jpg';
import friedmansGildingDetail2 from '../assets/work/friedmans/gilding-detail-02.jpg';
import friedmansBarArch from '../assets/work/friedmans/bar-arch.jpg';
import friedmansBarArchSide from '../assets/work/friedmans/bar-arch-side.jpg';
import friedmansBarArchAngle from '../assets/work/friedmans/bar-arch-angle.jpg';
import friedmansBarArchFront from '../assets/work/friedmans/bar-arch-front.jpg';
import friedmansBarWide from '../assets/work/friedmans/bar-wide.jpg';
import cpwBedroom from '../assets/work/apartment-central-park-west/bedroom.jpg';
import cpwSuedeDetail from '../assets/work/apartment-central-park-west/suede-finish-detail.jpg';
import cpwStairHall from '../assets/work/apartment-central-park-west/stair-hall.jpg';
import cpwStairHallArch from '../assets/work/apartment-central-park-west/stair-hall-arch.jpg';
import cpwStencilUnderStair from '../assets/work/apartment-central-park-west/stencil-under-stair.jpg';
import cpwStencilDetail from '../assets/work/apartment-central-park-west/stencil-detail.jpg';
import cpwStairHallDuringWorks from '../assets/work/apartment-central-park-west/stair-hall-during-works.jpg';
import laightStHeadboardCeilingDetail from '../assets/work/laight-st-residence/headboard-ceiling-beam-detail.jpg';
import laightStBedroomArtworkWall from '../assets/work/laight-st-residence/bedroom-eye-artwork-wall.jpg';
import laightStMediaWallWide from '../assets/work/laight-st-residence/bedroom-media-wall-wide.jpg';
import laightStMediaWallDetail from '../assets/work/laight-st-residence/bedroom-media-wall-detail.jpg';
import laightStCorridorArchway from '../assets/work/laight-st-residence/corridor-archway.jpg';
import laightStCorridorDoors from '../assets/work/laight-st-residence/corridor-doors.jpg';
import laightStBedroomWide from '../assets/work/laight-st-residence/bedroom-wide.jpg';
import laightStCorridorCoves from '../assets/work/laight-st-residence/corridor-coves.jpg';
import laightStCorridorCovesWorks from '../assets/work/laight-st-residence/corridor-coves-during-works.jpg';
import laightStWallVideoPoster from '../assets/work/laight-st-residence/marmorino-wall-video-poster.jpg';
import carverImg from '../assets/work/carver-steak/dining-room-walls.jpg';
import carverGoldPlasterWall from '../assets/work/carver-steak/gold-plaster-wall.jpg';
import carverEntryGlassDoors from '../assets/work/carver-steak/entry-glass-doors.jpg';
import carverMirrorCornerDetail from '../assets/work/carver-steak/mirror-corner-detail.jpg';
import carverPlasterColumnCorner from '../assets/work/carver-steak/plaster-column-corner.jpg';
import carverBeadboardCeilingCorner from '../assets/work/carver-steak/beadboard-ceiling-corner.jpg';

import horatioBedroom1 from '../assets/work/horatio-st-apartment/bedroom-01.jpg';
import horatioBedroom2 from '../assets/work/horatio-st-apartment/bedroom-02.jpg';
import horatioKitchenRange from '../assets/work/horatio-st-apartment/kitchen-range-wall.jpg';
import horatioKitchenSink from '../assets/work/horatio-st-apartment/kitchen-sink-wall.jpg';
import horatioBathShower from '../assets/work/horatio-st-apartment/primary-bath-shower.jpg';
import horatioBathVanityWide from '../assets/work/horatio-st-apartment/primary-bath-vanity-wide.jpg';
import horatioBathVanity from '../assets/work/horatio-st-apartment/primary-bath-vanity.jpg';
import horatioPinkBath from '../assets/work/horatio-st-apartment/pink-bath.jpg';
import horatioPinkBathWorks from '../assets/work/horatio-st-apartment/pink-bath-during-works.jpg';
import horatioTileMeshPrep from '../assets/work/horatio-st-apartment/tile-mesh-prep.jpg';
import horatioBedroomFurnished from '../assets/work/horatio-st-apartment/bedroom-furnished.jpg';
import horatioPinkChestCeiling from '../assets/work/horatio-st-apartment/pink-chest-ceiling.jpg';
import horatioPinkChestOrchid from '../assets/work/horatio-st-apartment/pink-chest-orchid.jpg';
import horatioOrchidWallDetail from '../assets/work/horatio-st-apartment/orchid-wall-detail.jpg';
import nobuEntranceSoffitExit from '../assets/work/nobu-57th-street/entrance-soffit-exit.jpg';
import nobuEntranceSoffit from '../assets/work/nobu-57th-street/entrance-soffit.jpg';
import pier17LobbyRestroomWall from '../assets/work/pier-17/lobby-restroom-wall.jpg';
import pier17LobbyWallDetail from '../assets/work/pier-17/lobby-wall-detail.jpg';
import pier17StairLandingMosaic from '../assets/work/pier-17/stair-landing-mosaic.jpg';
import pier17DuringWorksCorner from '../assets/work/pier-17/during-works-corner.jpg';
import pier17DuringWorksTrowel from '../assets/work/pier-17/during-works-trowel.jpg';
import pier17StairwayWall from '../assets/work/pier-17/stairway-wall.jpg';
import pier17CorridorToMosaic from '../assets/work/pier-17/corridor-to-mosaic.jpg';
import pier17GoldGlove from '../assets/work/pier-17/gold-glove.jpg';
import danielDiningRoomBar from '../assets/work/daniel/dining-room-bar.jpg';
import danielVideoCeilingPoster from '../assets/work/daniel/video-ceiling-poster.jpg';
import danielVideoArchesPoster from '../assets/work/daniel/video-arches-poster.jpg';
import danielVideoEntrancePoster from '../assets/work/daniel/video-entrance-poster.jpg';
import danielColumnArch from '../assets/work/daniel/column-arch.jpg';
import danielArchDetail from '../assets/work/daniel/arch-detail.jpg';
import lamiDiningRoomArches from '../assets/work/lami-pierre/dining-room-arches.jpg';
import lamiArchedShelfWall from '../assets/work/lami-pierre/arched-shelf-wall.jpg';
import lamiSoffitOverCounter from '../assets/work/lami-pierre/soffit-over-counter.jpg';
import lamiCorridorToArches from '../assets/work/lami-pierre/corridor-to-arches.jpg';
import lamiArchVault from '../assets/work/lami-pierre/arch-vault.jpg';
import lamiArchSconce from '../assets/work/lami-pierre/arch-sconce.jpg';
import lamiArchEdgeDetail from '../assets/work/lami-pierre/arch-edge-detail.jpg';
import lamiColumnTexture from '../assets/work/lami-pierre/column-texture.jpg';
import lamiEntranceColumn from '../assets/work/lami-pierre/entrance-column.jpg';
import lamiDuringWorksBooth from '../assets/work/lami-pierre/during-works-booth.jpg';

import forgioneDiningBooth from '../assets/work/forgione/dining-room-booth.jpg';
import forgioneDiningDoorway from '../assets/work/forgione/dining-room-doorway.jpg';
import forgioneDiningBrickDetail from '../assets/work/forgione/dining-room-brick-detail.jpg';
import forgioneBackDiningWide from '../assets/work/forgione/back-dining-room-wide.jpg';
import forgioneBackDiningWall from '../assets/work/forgione/back-dining-room-wall.jpg';
import forgioneBackDiningSconces from '../assets/work/forgione/back-dining-room-sconces.jpg';
import forgionePlasterDetail from '../assets/work/forgione/plaster-patina-detail.jpg';

import murrayVanity from '../assets/work/37-murray-street/vanity.jpg';
import murrayVanityWide from '../assets/work/37-murray-street/vanity-wide.jpg';
import murrayBasinWall from '../assets/work/37-murray-street/basin-wall.jpg';
import murrayDoor from '../assets/work/37-murray-street/door.jpg';
import murrayDoorCeiling from '../assets/work/37-murray-street/door-ceiling.jpg';

import stRegisStairEnclosureWide from '../assets/work/st-regis-residences-rye/stair-enclosure-wide.jpg';
import stRegisStairEnclosureDetail from '../assets/work/st-regis-residences-rye/stair-enclosure-detail.jpg';
import stRegisStairTreadDetail from '../assets/work/st-regis-residences-rye/stair-tread-detail.jpg';
import stRegisSpiralStairUnderside from '../assets/work/st-regis-residences-rye/spiral-stair-underside.jpg';
import stRegisSideTableDetail from '../assets/work/st-regis-residences-rye/side-table-detail.jpg';

import dramaBookExplosionWall from '../assets/work/drama-book-shop/book-explosion-wall.jpg';
import dramaPlasterWallPoster from '../assets/work/drama-book-shop/plaster-wall-poster.jpg';
import dramaPosterGalleryWall from '../assets/work/drama-book-shop/poster-gallery-wall.jpg';
import dramaBookExplosionWide from '../assets/work/drama-book-shop/book-explosion-wide.jpg';
import dramaBookSpiralDetail from '../assets/work/drama-book-shop/book-spiral-detail.jpg';

export interface Photo {
  img: ImageMetadata;
  alt: string;
  /** Caption lines; leave both out for a photo shown without a caption. */
  room?: string;
  materials?: string;
  /** MP4 under public/ played in place of the still; `img` becomes its poster. */
  video?: string;
}

export interface Job {
  slug: string;
  name: string;
  href?: string;
  /** Hidden from the /work listing grid, but still gets its own detail page. */
  hidden?: boolean;
  year: string;
  location: string;
  category?: string;
  /** One-sentence, unique summary used as the detail page's meta description. */
  seoDescription: string;
  /** Short line shown under the detail page's headline. */
  intro?: string;
  photos: Photo[];
}

export const categories = ['Restaurants', 'Hotels', 'Residences', 'Private clubs', 'Restoration'];

export const jobs: Job[] = [
  {
    slug: 'moxy-hotel',
    name: 'Moxy Hotel',
    year: '2023',
    location: 'Williamsburg, Brooklyn',
    category: 'Hotels',
    seoDescription:
      'Microcement in the lobby, bar, restaurant and rooftop event space at Moxy Hotel Williamsburg, plus a metallic silver elevator vestibule, by Conor Foy Plaster.',
    photos: [
      {
        img: moxyPublicRoomsStair,
        alt: 'Moxy Hotel Williamsburg — plaster columns and curved soffit',
      },
      {
        img: moxyGalleryCorridor,
        alt: 'Moxy Hotel Williamsburg — plaster gallery corridor with arched openings and banquette seating',
      },
      {
        img: moxyPublicRoomsWide,
        alt: 'Moxy Hotel Williamsburg — wide view of the curved plaster soffit above the dining room',
      },
      {
        img: moxyCorridorArchedNiche,
        alt: 'Moxy Hotel Williamsburg — microcement corridor with an arched niche, framed art and timber banquette',
      },
      {
        img: moxyStairSoffit,
        alt: 'Moxy Hotel Williamsburg — curved microcement stair soffit seen from below',
      },
      {
        img: moxySculptedScreen,
        alt: 'Moxy Hotel Williamsburg — sculpted plaster screen in an oak frame, among palms',
      },
      {
        img: moxyLobbyColumns,
        alt: 'Moxy Hotel Williamsburg — microcement columns with brass tube lights in the lobby bar',
      },
      {
        img: moxyLobbyColumnsWide,
        alt: 'Moxy Hotel Williamsburg — row of microcement columns through the lobby',
      },
      {
        img: moxyReliefPanelsOverBar,
        alt: 'Moxy Hotel Williamsburg — relief-carved plaster panels with round lights above the bar mirror',
      },
      {
        img: moxyBarAlcove,
        alt: 'Moxy Hotel Williamsburg — curved microcement alcove above a service counter',
      },
      {
        img: moxyArchedDoors,
        alt: 'Moxy Hotel Williamsburg — microcement wall around arched oak doors and windows',
      },
      {
        img: moxyFlutedHostStand,
        alt: 'Moxy Hotel Williamsburg — fluted plaster host stand in front of the sculpted screen',
      },
      {
        img: moxyFlutedHostStandSide,
        alt: 'Moxy Hotel Williamsburg — fluted plaster host stand, side view',
      },
      {
        img: moxyRooftopLoungeCorner,
        alt: 'Moxy Hotel Williamsburg — terracotta plaster column in the rooftop lounge, with the Manhattan skyline beyond',
      },
      {
        img: moxyRooftopColumnBanquette,
        alt: 'Moxy Hotel Williamsburg — terracotta plaster column and walls behind a curved rooftop banquette',
      },
      {
        img: moxyRooftopBar,
        alt: 'Moxy Hotel Williamsburg — terracotta plaster walls and soffit around the rooftop bar',
      },
      {
        img: moxyRooftopColumn,
        alt: 'Moxy Hotel Williamsburg — trowelled terracotta plaster on a rooftop column',
      },
      {
        img: moxyRooftopColumnDetail,
        alt: 'Moxy Hotel Williamsburg — close-up of the trowelled terracotta plaster finish',
      },
      {
        img: moxyElevatorVestibule,
        alt: 'Moxy Hotel Williamsburg — metallic silver plaster in the elevator vestibule',
      },
      {
        img: moxyElevatorVestibuleDetail,
        alt: 'Moxy Hotel Williamsburg — metallic silver plaster beside an elevator door, close up',
      },
      {
        img: moxyLitNiche,
        alt: 'Moxy Hotel Williamsburg — trowelled panel between backlit fluted columns',
      },
    ],
  },
  {
    slug: 'maximes',
    name: "Maxime's",
    href: 'https://www.maximesclub.com/',
    year: '2025',
    location: 'Midtown',
    category: 'Private clubs',
    seoDescription:
      "Hand-painted faux marble trim, Bloomsbury-inspired designs over strié, striping and tortoiseshell at Maxime's, Midtown, by Conor Foy Plaster.",
    photos: [
      {
        img: maximesImg,
        alt: "Maxime's — restored Art Nouveau dining room with gold leaf and plaster",
      },
      {
        img: maximesMirroredCeiling,
        alt: "Maxime's — antiqued mirror ceiling panels with gilded rosettes",
      },
      {
        img: maximesCrownFloralDetail,
        alt: "Maxime's — detail of gold leaf crown molding with hand-painted floral border",
      },
      {
        img: maximesCustomColor,
        alt: "Maxime's — custom faux marble finish in deep red with gilded veining",
      },
      {
        img: maximesPilasterDetail,
        alt: "Maxime's — hand-painted leaf and ring motif over a faux wood-grain pilaster",
      },
      {
        img: maximesWindowFrameDetail,
        alt: "Maxime's — hand-painted trim wrapping a window frame",
      },
      {
        img: maximesCorridorCameraCorner,
        alt: "Maxime's — corridor with hand-painted horizontal stripe over panelled wainscoting",
      },
      {
        img: maximesCorridorDoorway,
        alt: "Maxime's — corridor view towards a doorway hung with vintage travel posters",
      },
    ],
  },
  {
    slug: 'friedmans',
    name: 'Friedmans',
    year: '2024',
    location: 'Greenwich St.',
    category: 'Restaurants',
    intro: 'Bar arch over mirror: gold leaf on Archi+ concrete, tinted. Gold leaf diamond design applied over wallpaper in situ.',
    seoDescription:
      'Gold leaf applied in situ to existing wallpaper in the private dining room, and Archi+ with gold leaf at the bar, at Friedmans, by Conor Foy Plaster.',
    photos: [
      {
        img: friedmansPdrWide,
        alt: 'Friedmans — private dining room with a gold leaf diamond design on the wallpaper',
      },
      {
        img: friedmansPdrMirrorWall,
        alt: 'Friedmans — private dining room mirror wall with gold leaf diamond pattern',
      },
      {
        img: friedmansPdrCeiling,
        alt: 'Friedmans — private dining room ceiling medallion with gold leaf diamond walls',
      },
      {
        img: friedmansGildingDetail1,
        alt: 'Friedmans — detail of the gold leaf diamond design applied to the wallpaper',
      },
      {
        img: friedmansGildingDetail2,
        alt: 'Friedmans — detail of gold leaf diamond pattern turning a corner',
      },
      {
        img: friedmansBarArch,
        alt: 'Friedmans — Archi+ with gold leaf around the arched antique mirror above the bar',
      },
      {
        img: friedmansBarArchSide,
        alt: 'Friedmans — side view of the Archi+ and gold leaf arch and walnut shelving behind the bar',
      },
      {
        img: friedmansBarArchAngle,
        alt: 'Friedmans — Archi+ and gold leaf wall and arch above the marble bar top',
      },
      {
        img: friedmansBarArchFront,
        alt: 'Friedmans — the Archi+ and gold leaf arch seen straight on above the back bar',
      },
      {
        img: friedmansBarWide,
        alt: 'Friedmans — wide view of the bar with its Archi+ and gold leaf wall and arched mirror',
      },
    ],
  },
  {
    slug: 'apartment-central-park-west',
    name: 'Apartment Central Park West',
    hidden: true,
    year: '2026',
    location: 'Upper West Side',
    category: 'Residences',
    seoDescription:
      'A low luster suede finish in the bedroom and a raised stencilled pattern through the stair hall of an apartment on Central Park West, by Conor Foy Plaster.',
    photos: [
      {
        img: cpwBedroom,
        alt: 'Apartment Central Park West — low luster suede finish bedroom wall',
      },
      {
        img: cpwSuedeDetail,
        alt: 'Apartment Central Park West — close-up of the low luster suede finish',
      },
      {
        img: cpwStairHall,
        alt: 'Apartment Central Park West — stair hall with a raised stencilled pattern over a gold ground, around a black arched doorway',
      },
      {
        img: cpwStairHallArch,
        alt: 'Apartment Central Park West — stencilled stair hall walls on either side of an arched doorway',
      },
      {
        img: cpwStencilUnderStair,
        alt: 'Apartment Central Park West — ochre stencilled pattern on the wall beneath the staircase',
      },
      {
        img: cpwStencilDetail,
        alt: 'Apartment Central Park West — close-up of a raised stencilled leaf and scroll pattern',
      },
      {
        img: cpwStairHallDuringWorks,
        alt: 'Apartment Central Park West — stair hall during the works, with a new doorway opened in the stencilled wall',
      },
    ],
  },
  {
    slug: 'laight-st-residence',
    name: 'Laight St Residence',
    year: '2025',
    location: 'Tribeca',
    category: 'Residences',
    intro: 'Marmorino and wax finish. Coves run in place for smooth transition.',
    seoDescription:
      'Marmorino and wax finish through a residence on Laight Street, Tribeca, with coves run in place for a smooth transition into the ceiling, by Conor Foy Plaster.',
    photos: [
      {
        img: laightStHeadboardCeilingDetail,
        alt: 'Laight St Residence — detail of the lime-plaster beam meeting the reclaimed wood headboard wall',
      },
      {
        img: laightStBedroomArtworkWall,
        alt: 'Laight St Residence — bedroom wall in smooth lime plaster behind the bed',
      },
      {
        img: laightStMediaWallWide,
        alt: 'Laight St Residence — bedroom media wall in lime plaster',
      },
      {
        img: laightStMediaWallDetail,
        alt: 'Laight St Residence — detail of the bedroom media wall in lime plaster',
      },
      {
        img: laightStCorridorArchway,
        alt: 'Laight St Residence — barrel-vaulted plaster corridor between rooms',
      },
      {
        img: laightStCorridorDoors,
        alt: 'Laight St Residence — plaster corridor leading towards the bedroom suite',
      },
      {
        img: laightStBedroomWide,
        alt: 'Laight St Residence — bedroom in marmorino under plastered ceiling beams, with arched windows beyond',
      },
      {
        img: laightStCorridorCoves,
        alt: 'Laight St Residence — corridor in marmorino and wax with coves run in place into the ceiling',
      },
      {
        img: laightStCorridorCovesWorks,
        alt: 'Laight St Residence — the corridor coves run in place during works, before the finish coat',
      },
      {
        img: laightStWallVideoPoster,
        video: '/video/laight-st-marmorino-wall.mp4',
        alt: 'Laight St Residence — video of the marmorino and wax wall finish',
      },
    ],
  },
  {
    slug: 'carversteak-nyc',
    name: 'Carversteak NYC',
    href: 'https://carversteaknyc.com/',
    year: '2026',
    location: 'Midtown',
    category: 'Restaurants',
    seoDescription:
      'Textured plaster on the upper walls and a sprayed clear coat on the lower walls at Carversteak NYC, Midtown, by Conor Foy Plaster.',
    intro: 'Textured plaster — upper wall. Sprayed clear coat — lower wall.',
    photos: [
      {
        img: carverImg,
        alt: 'Carversteak NYC — textured plaster upper wall beneath a beadboard ceiling, above a dark rail and a smooth clear-coated lower wall with flowering branches',
      },
      {
        img: carverGoldPlasterWall,
        alt: 'Carversteak NYC — dining room wall in warm gold plaster between antiqued mirror windows',
      },
      {
        img: carverEntryGlassDoors,
        alt: 'Carversteak NYC — plaster-panelled entry vestibule leading to etched-glass doors at the host stand',
      },
      {
        img: carverMirrorCornerDetail,
        alt: 'Carversteak NYC — antiqued mirror panels framed in gold plaster',
      },
      {
        img: carverPlasterColumnCorner,
        alt: 'Carversteak NYC — detail of plaster wrapping a column corner in mustard gold',
      },
      {
        img: carverBeadboardCeilingCorner,
        alt: 'Carversteak NYC — plaster wall meeting a beadboard ceiling corner',
      },
    ],
  },
  {
    slug: 'horatio-st-apartment',
    name: 'Horatio St. Apartment',
    year: '2026',
    location: 'West Village',
    category: 'Residences',
    intro: 'Marmorino, Dune Gold, Archi+ and tadelakt over existing tile.',
    seoDescription:
      'Warm lime plaster and a gold polished-plaster kitchen backsplash in a West Village apartment, by Conor Foy Plaster.',
    photos: [
      {
        img: horatioBedroom1,
        alt: 'Horatio St. Apartment — bedroom with warm lime-plaster walls and ceiling',
      },
      {
        img: horatioBedroom2,
        alt: 'Horatio St. Apartment — primary bedroom with lime-plaster walls and skyline view',
      },
      {
        img: horatioBedroomFurnished,
        alt: 'Horatio St. Apartment — furnished bedroom with warm lime-plaster walls and ceiling, and city views',
      },
      {
        img: horatioPinkChestCeiling,
        alt: 'Horatio St. Apartment — plaster ceiling and walls in warm earth tones above a pink lacquered chest',
      },
      {
        img: horatioPinkChestOrchid,
        alt: 'Horatio St. Apartment — mottled earth-toned plaster wall behind a pink lacquered chest and orchid',
      },
      {
        img: horatioOrchidWallDetail,
        alt: 'Horatio St. Apartment — detail of the trowelled plaster wall beside an orchid',
      },
      {
        img: horatioKitchenRange,
        alt: 'Horatio St. Apartment — kitchen range wall with gold polished-plaster backsplash',
      },
      {
        img: horatioKitchenSink,
        alt: 'Horatio St. Apartment — kitchen sink wall with gold polished-plaster backsplash',
      },
      {
        img: horatioBathShower,
        alt: 'Horatio St. Apartment — primary bathroom shower with grey venetian plaster and marble',
      },
      {
        img: horatioBathVanityWide,
        alt: 'Horatio St. Apartment — primary bathroom, shower and vanity wall',
      },
      {
        img: horatioBathVanity,
        alt: 'Horatio St. Apartment — primary bathroom vanity and mirror niche',
      },
      {
        img: horatioPinkBath,
        alt: 'Horatio St. Apartment — bathroom in rose tadelakt over the existing tile, with brass fittings and a fluted vanity',
      },
      {
        img: horatioPinkBathWorks,
        alt: 'Horatio St. Apartment — the bathroom during works, tadelakt going on over the existing tile',
      },
      {
        img: horatioTileMeshPrep,
        alt: 'Horatio St. Apartment — mesh laid over the existing tile, ready for plaster',
      },
    ],
  },
  {
    slug: '37-murray-street-powder-room',
    name: '37 Murray Street, Powder Room',
    year: '2026',
    location: 'Tribeca',
    category: 'Residences',
    intro: 'Marmorino, satin wax finish.',
    seoDescription:
      'Marmorino with a satin wax finish on the walls and ceiling of a Tribeca powder room at 37 Murray Street, by Conor Foy Plaster.',
    photos: [
      {
        img: murrayVanity,
        alt: '37 Murray Street — powder room in satin-waxed marmorino with a veined marble basin',
      },
      {
        img: murrayVanityWide,
        alt: '37 Murray Street — marmorino walls and ceiling around a curved black-framed mirror',
      },
      {
        img: murrayBasinWall,
        alt: '37 Murray Street — satin-waxed marmorino wall beside the marble basin and checkered tile floor',
      },
      {
        img: murrayDoor,
        alt: '37 Murray Street — marmorino walls with a burl wood cabinet and checkered tile floor',
      },
      {
        img: murrayDoorCeiling,
        alt: '37 Murray Street — looking up from the door to the marmorino ceiling',
      },
    ],
  },
  {
    slug: 'forge',
    name: 'Forge',
    href: 'https://www.marcforgione.com/',
    year: '2026',
    location: 'Tribeca',
    category: 'Restaurants',
    seoDescription:
      "Faux-aged whitewashed brick and hand-trowelled lime plaster at Forge, Marc Forgione's Tribeca restaurant, by Conor Foy Plaster.",
    photos: [
      {
        img: forgioneDiningBooth,
        alt: 'Forge — dining room booth with faux-aged whitewashed brick finish',
      },
      {
        img: forgioneDiningDoorway,
        alt: 'Forge — dining room doorway with faux-aged whitewashed brick finish',
      },
      {
        img: forgioneDiningBrickDetail,
        alt: 'Forge — detail of the faux-aged whitewashed brick finish',
      },
      {
        img: forgioneBackDiningWide,
        alt: 'Forge — back dining room with smooth lime plaster walls',
      },
      {
        img: forgioneBackDiningWall,
        alt: 'Forge — back dining room lime plaster wall above wood wainscoting',
      },
      {
        img: forgioneBackDiningSconces,
        alt: 'Forge — back dining room lime plaster wall beneath a beamed ceiling',
      },
      {
        img: forgionePlasterDetail,
        alt: 'Forge — detail of the aged patina lime plaster finish',
      },
    ],
  },
  {
    slug: 'nobu-57th-street',
    name: 'Nobu',
    year: '2026',
    location: '57th Street',
    category: 'Restaurants',
    seoDescription:
      'Polished charcoal marmorino with tinted wax on the entrance soffit at Nobu, 57th Street, Midtown, by Conor Foy Plaster.',
    intro: 'Polished charcoal marmorino with tinted wax.',
    photos: [
      {
        img: nobuEntranceSoffit,
        alt: 'Nobu 57th Street — entrance soffit in polished charcoal marmorino with tinted wax, framed in bronze',
      },
      {
        img: nobuEntranceSoffitExit,
        alt: 'Nobu 57th Street — charcoal marmorino soffit above the entrance, looking out to 57th Street',
      },
    ],
  },
  {
    slug: 'st-regis-residences-rye',
    name: 'St. Regis Residences',
    href: 'https://marriottresidences.com/luxury_brand/st-regis-residences/',
    year: '2025',
    location: 'Rye, NY',
    category: 'Residences',
    seoDescription:
      'Sculptural plaster stair enclosures and venetian finishes at St. Regis Residences, Rye, NY, by Conor Foy Plaster.',
    photos: [
      {
        img: stRegisStairEnclosureWide,
        alt: 'St. Regis Residences Rye — curved plaster stair enclosure beneath a crystal chandelier',
      },
      {
        img: stRegisStairEnclosureDetail,
        alt: 'St. Regis Residences Rye — stair enclosure showing the plaster finish meeting the bronze rail',
      },
      {
        img: stRegisStairTreadDetail,
        alt: 'St. Regis Residences Rye — plaster stairwell wall along the lobby stair',
      },
      {
        img: stRegisSpiralStairUnderside,
        alt: 'St. Regis Residences Rye — underside of the sculptural spiral stair in dark plaster',
      },
      {
        img: stRegisSideTableDetail,
        alt: 'St. Regis Residences Rye — detail of a hand-textured plaster tabletop finish',
      },
    ],
  },
  {
    slug: 'daniel',
    name: 'Daniel',
    year: '2022',
    location: '65th Street',
    category: 'Restaurants',
    seoDescription:
      'Polished marmorino on the walls, columns and arches of the dining room at Daniel, East 65th Street, by Conor Foy Plaster.',
    intro: 'Polished marmorino.',
    photos: [
      {
        img: danielDiningRoomBar,
        alt: 'Daniel — dining room with polished marmorino walls and arches under a painted coffered ceiling, looking to the bar',
      },
      {
        img: danielVideoCeilingPoster,
        video: '/video/daniel-3306.mp4',
        alt: 'Daniel — video of the polished marmorino walls beneath the coffered ceiling',
      },
      {
        img: danielVideoArchesPoster,
        video: '/video/daniel-3307.mp4',
        alt: 'Daniel — video along the arched windows and polished marmorino walls of the dining room',
      },
      {
        img: danielVideoEntrancePoster,
        video: '/video/daniel-3308.mp4',
        alt: 'Daniel — video of the dining room looking towards the entrance stair',
      },
      {
        img: danielColumnArch,
        alt: 'Daniel — polished marmorino column and arch below the coffered ceiling',
      },
      {
        img: danielArchDetail,
        alt: 'Daniel — close view of a polished marmorino arch meeting the ceiling cornice',
      },
    ],
  },
  {
    slug: 'lami-pierre',
    name: "L'Ami Pierre",
    year: '2022',
    location: 'West 51st Street',
    category: 'Restaurants',
    seoDescription:
      "Polished KS and Grassello Fino with cera wax on the arched booths, columns and walls of L'Ami Pierre, 149 West 51st Street, by Conor Foy Plaster.",
    intro: 'Polished KS and Grassello Fino with cera wax.',
    photos: [
      {
        img: lamiDiningRoomArches,
        alt: "L'Ami Pierre — café seating beneath lit plaster arches over the banquettes, by the 51st Street window",
      },
      {
        img: lamiArchedShelfWall,
        alt: "L'Ami Pierre — polished plaster wall curving into an arched shelf niche, looking to the bakery counter",
      },
      {
        img: lamiSoffitOverCounter,
        alt: "L'Ami Pierre — speckled polished plaster soffit above the fluted wood and drinks display",
      },
      {
        img: lamiCorridorToArches,
        alt: "L'Ami Pierre — plaster soffit and arched shelf niches running down to the lit booths",
      },
      {
        img: lamiArchVault,
        alt: "L'Ami Pierre — light catching the waxed plaster inside a booth arch",
      },
      {
        img: lamiArchSconce,
        alt: "L'Ami Pierre — waxed plaster arch and wall beside a brass sconce over the banquette",
      },
      {
        img: lamiArchEdgeDetail,
        alt: "L'Ami Pierre — close view of the speckled polished plaster at the edge of an arch",
      },
      {
        img: lamiColumnTexture,
        alt: "L'Ami Pierre — close view of the polished plaster column beside the shelves",
      },
      {
        img: lamiEntranceColumn,
        alt: "L'Ami Pierre — polished plaster column by the entrance, next to the fluted wood wall",
      },
      {
        img: lamiDuringWorksBooth,
        alt: "L'Ami Pierre — plaster going on in a booth alcove above the plywood seat base during works",
      },
    ],
  },
  {
    slug: 'pier-17',
    name: 'Pier 17',
    year: '2020',
    location: 'South Street Seaport',
    category: 'Restaurants',
    seoDescription:
      'A gold stairway, lobby and landing in Dune Gold with a clear coat at Pier 17, South Street Seaport, by Conor Foy Plaster.',
    intro: 'Gold stairway, lobby and landing. Dune Gold and clear coat.',
    photos: [
      {
        img: pier17LobbyRestroomWall,
        alt: 'Pier 17 — lobby walls in Dune Gold with clear coat, beside a black-framed door',
      },
      {
        img: pier17LobbyWallDetail,
        alt: 'Pier 17 — close view of the Dune Gold wall with clear coat in the lobby',
      },
      {
        img: pier17StairLandingMosaic,
        alt: 'Pier 17 — stair landing in Dune Gold beside a glass mosaic of a face',
      },
      {
        img: pier17DuringWorksCorner,
        alt: 'Pier 17 — Dune Gold going on in the lobby corner during works',
      },
      {
        img: pier17DuringWorksTrowel,
        alt: 'Pier 17 — trowelling Dune Gold on the lobby wall during works',
      },
      {
        img: pier17StairwayWall,
        alt: 'Pier 17 — gold stairway wall in Dune Gold above a black handrail',
      },
      {
        img: pier17CorridorToMosaic,
        alt: 'Pier 17 — gold corridor under a lacquered ceiling, leading to the mosaic',
      },
      {
        img: pier17GoldGlove,
        alt: 'Pier 17 — a gold-covered work glove held up against the finished Dune Gold wall',
      },
    ],
  },
  {
    slug: 'the-drama-book-shop',
    name: 'The Drama Book Shop',
    href: 'https://dramabookshop.com/',
    year: '2020',
    location: 'Broadway',
    seoDescription:
      'Hand-aged lime plaster behind a sculptural book installation at The Drama Book Shop on Broadway, by Conor Foy Plaster.',
    photos: [
      {
        img: dramaBookExplosionWall,
        alt: 'The Drama Book Shop — sculptural installation of books and torn pages on an aged plaster wall',
      },
      {
        img: dramaPlasterWallPoster,
        alt: 'The Drama Book Shop — detail of the distressed plaster finish beside a framed theatre poster',
      },
      {
        img: dramaPosterGalleryWall,
        alt: 'The Drama Book Shop — gallery wall of vintage theatre posters over aged plaster',
      },
      {
        img: dramaBookExplosionWide,
        alt: 'The Drama Book Shop — wide view of the book sculpture spanning the double-height plaster wall',
      },
      {
        img: dramaBookSpiralDetail,
        alt: 'The Drama Book Shop — detail of the cascading book installation beside the original pressed-tin cornice',
      },
    ],
  },
];
