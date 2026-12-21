const cloudinary = 'https://res.cloudinary.com/dzn1k1z8r/image/upload';
const photo = (version: string, name: string) =>
  `${cloudinary}/v${version}/${name}.jpg`;

// Supplied originals; retain archive spreads intact and keep source identifiers.
export const photos = {
  founderPortrait: '/images/founder-portrait.jpg',
  foundationGroup: '/images/foundation-group.jpg',
  controllerAddress: '/images/controller-address.jpg',
  textileDesign: '/images/textile-design.jpg',
  solarMeter: '/images/solar-meter.jpg',
  solarClassroom: '/images/solar-classroom.jpg',
  solarPractical: '/images/solar-practical.jpg',
  solarReadings: '/images/solar-readings.jpg',
  workshopPresentation: '/images/workshop-presentation.jpg',
  founder: '/images/founder.jpg',
  staffPartners: '/images/staff-partners.jpg',
  constructionTraining: '/images/construction-training.jpg',
  surveying8: '/images/surveying-8.jpg',
  surveying9: photo('1795039916', 'Quantity_Surveying_9_xufbwe'),
  surveying10: photo('1795039926', 'Quantity_Surveying_10_r57uz8'),
  workshop4: photo('1795040276', 'Indoor_Workshop_4_e5poqr'),
  knitting1: '/images/knitting-1.jpg',
  tieDye4: photo('1795040430', 'Tie-Dye_4_haxthc'),
  construction1: photo('1795040726', 'Building_Construction_1_itkvrb'),
  construction4: '/images/construction-4.jpg',
  construction2: photo('1795040805', 'Building_Construction_2_cgpn5v'),
  construction5: '/images/construction-5.jpg',
  tiling4: photo('1795041026', 'Tiling_and_Decorative_4_eu1xhv'),
  construction8: photo('1795041412', 'Building_Construction_8_elmtaw'),
  tiling2: '/images/tiling-2.jpg',
  tiling3: photo('1795041458', 'Tiling_and_Decorative_3_nlgwxg'),
  tiling5: '/images/tiling-5.jpg',
  tiling6: photo('1795041486', 'Tiling_and_Decorative_6_iqrh9z'),
  tiling7: photo('1795041500', 'Tiling_and_Decorative_7_rolo4i'),
  tiling8: '/images/tiling-8.jpg',

  crafts2021: photo('1794721764', '79453_xu2p2s'),
  shoemaking2021: photo('1794721769', '79451_kjgour'),
  certificates2021: photo('1794721791', '79461_vx1k0h'),
  livelihoods2021: photo('1794721800', '79455_oocnyy'),
  graduation2021: photo('1794721806', '79457_vuj3pk'),
  edition1: photo('1794721813', '79486_ny8h7p'),
  trainingRegister: photo('1794721835', '79498_awzqmw'),
  learningArchive: photo('1794721843', '79496_etvlzf'),
  literacyGraduates: photo('1794721850', '79500_h8f1uq'),
  plumbing2022: photo('1794721858', '79470_u283l5'),
  building2022: photo('1794721865', '79468_goetaa'),
  textiles2022: photo('1794721873', '79472_a1j70f'),
  livelihoods2022: photo('1794721880', '79475_n9xih9'),
  edition3: photo('1794721887', '79479_qzetyn'),
  recognition2022: photo('1794721894', '79482_x7yaa0'),
  workshop2: photo('1794721916', 'Indoor_Workshop_2_fhq4oa'),
  surveying1: photo('1794721931', 'Quantity_Surveying_1_qufwds'),
  surveying2: '/images/surveying-2.jpg',
  surveying3: '/images/surveying-3.jpg',
  surveying4: photo('1794721957', 'Quantity_Surveying_4_mg835e'),
  surveying5: photo('1794721972', 'Quantity_Surveying_5_vwwr6f'),
  tieDye3: '/images/tie-dye-3.jpg',
  solar1: photo('1794722610', 'Solar_Panels_1_xxmrcg'),
  solar2: photo('1794722618', 'Solar_Panels_2_uvihcr'),
};

// Remove screenshot borders from web views; gallery links retain the originals.
export function displayPhoto(url: string) {
  if (url !== photos.solar1 && url !== photos.solar2) return url;
  const crop = 'c_crop,g_north_west,x_0,y_180,w_670,h_1150';
  return url.replace('/image/upload/', `/image/upload/${crop}/`);
}

export const billiriCredit =
  'Nigerian Correctional Service, Billiri Medium Security Custodial Centre';
export const archiveCredit = (period?: string) =>
  `${billiriCredit}${period ? ` · ${period}` : ' · Historical newsletter archive'}`;
