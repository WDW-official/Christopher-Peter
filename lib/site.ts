import { photos, archiveCredit } from './media';

export const siteName =
  'Christopher Peter Jen Initiative Skills Acquisition Foundation';
export const siteDescription =
  'Skills, opportunity and independence through practical vocational training, literacy, livelihoods and rehabilitation in Nigeria.';
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Our Initiatives', href: '/our-programs' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'How You Can Help', href: '/get-involved' },
];
export const initiatives = [
  {
    id: 'vocational-training',
    title: 'Vocational and Technical Skills Acquisition',
    desc: 'Hands-on learning in construction, technical trades, textiles and other crafts.',
    image: photos.surveying10,
    imageHeight: 1152,
    imageAlt:
      'Participants in safety vests listen to a presenter during an outdoor quantity surveying session.',
    credit: '',
    icon: 'tools',
    purpose: 'vocational-training',
    action: 'Sponsor a Trainee',
    body: 'We promote hands-on learning in construction, technical trades, textiles and other crafts. Learners build confidence by practising the tasks a job requires, from reading a drawing and measuring a building layout to using equipment and finishing a product.',
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship and Business Development',
    desc: 'Costs, pricing, simple records and finding customers: turning a skill into an income.',
    image: photos.knitting1,
    imageHeight: 2048,
    imageAlt:
      'Learners practise at a knitting machine with a uniformed officer observing.',
    credit: '',
    icon: 'business',
    purpose: 'entrepreneurship',
    action: 'Support Entrepreneurship',
    body: 'A useful skill can become a service or product people will pay for. We aim to help learners work out their costs, set a price, keep simple records and find customers. We also seek support from mentors and businesses that can help people take their first steps into self-employment. Billiri’s shoemaking archive shows the range of finished work that practical training can produce.',
  },
  {
    id: 'community-development',
    title: 'Community Development and Livelihood Support',
    desc: 'Local partnerships that connect practical learning with community needs.',
    image: photos.construction4,
    imageHeight: 1152,
    imageAlt:
      'Learners and instructors gather beside a block foundation layout during construction training.',
    credit: '',
    icon: 'community',
    purpose: 'community-development',
    action: 'Support Community Development',
    body: 'Training can support a livelihood when it responds to local needs. We seek to work with community organisations, businesses and public institutions on practical learning and access to tools and materials. The Billiri garden, poultry and fishing records show how people can gain experience through everyday work in a shared space.',
  },
];

export const galleryCategories = [
  'All',
  'Training',
  'Construction',
  'Knitting',
  'Tie-Dye',
  'Tiling & Decorative',
  'Workshops',
  'Solar',
  'Founder',
  'Outreach & Events',
  'Billiri Archive',
] as const;

export type GalleryItem = {
  title: string;
  category: Exclude<(typeof galleryCategories)[number], 'All'>;
  image: string;
  caption: string;
  credit?: string;
};
export const galleries: GalleryItem[] = [
  {
    title: 'Quantity Surveying · Tools and Equipment',
    category: 'Training',
    image: photos.surveying9,
    caption:
      'Presenters stand beside equipment and a whiteboard during an outdoor surveying session.',
  },
  {
    title: 'Quantity Surveying · Outdoor Discussion',
    category: 'Training',
    image: photos.surveying10,
    caption:
      'Participants in safety vests listen to a presenter in the outdoor classroom.',
  },
  {
    title: 'Quantity Surveying · Whiteboard Session',
    category: 'Training',
    image: photos.surveying8,
    caption:
      'Instructors guide learners through the fundamentals of quantity surveying, introducing terminology and measurements used in construction.',
  },
  {
    title: 'Indoor Workshop · Classroom Learning',
    category: 'Workshops',
    image: photos.workshop4,
    caption:
      'Participants sit together as a uniformed presenter leads an indoor session.',
  },
  {
    title: 'Knitting · Working with Yarn',
    category: 'Knitting',
    image: photos.knitting1,
    caption:
      'Learners practise machine knitting, developing practical textile skills they can use to produce garments.',
  },
  {
    title: 'Tie-Dye · Finished Fabrics',
    category: 'Tie-Dye',
    image: photos.tieDye3,
    caption: 'Participants display colourful hand-dyed garments.',
  },
  {
    title: 'Building Construction · Reading a Plan',
    category: 'Construction',
    image: photos.construction1,
    caption: 'Learners study a building plan on a whiteboard with a presenter.',
  },
  {
    title: 'Building Construction · Layout Practice',
    category: 'Construction',
    image: photos.construction2,
    caption: 'A learner points to the building plan during an outdoor lesson.',
  },
  {
    title: 'Building Construction · Working on Site',
    category: 'Construction',
    image: photos.construction5,
    caption:
      'Learners practise setting out a foundation, using string lines and a spirit level to establish accurate measurements.',
  },
  {
    title: 'Building Construction · Group Practice',
    category: 'Construction',
    image: photos.construction4,
    caption:
      'Participants gather around a block foundation layout to review their practical construction work.',
  },
  {
    title: 'Building Construction · Plans and Measurement',
    category: 'Construction',
    image: photos.construction8,
    caption:
      'A learner holds measuring equipment while the group reviews a building plan.',
  },
  {
    title: 'Tiling and Decorative Work · Opening Address',
    category: 'Tiling & Decorative',
    image: photos.tiling2,
    caption:
      'A guest speaker addresses trainees at the tiling and decorative stonework programme, bringing vocational opportunity into focus.',
  },
  {
    title: 'Tiling and Decorative Work · Training Session',
    category: 'Tiling & Decorative',
    image: photos.tiling3,
    caption:
      'Participants in yellow hard hats and orange safety vests attend the indoor training event.',
  },
  {
    title: 'Tiling and Decorative Work · Programme Address',
    category: 'Tiling & Decorative',
    image: photos.tiling4,
    caption:
      'Controller Christopher Peter Jen addresses attendees at the tiling and decorative stonework training programme.',
  },
  {
    title: 'Tiling and Decorative Work · Presenter',
    category: 'Tiling & Decorative',
    image: photos.tiling5,
    caption:
      'Controller Jen speaks to attendees at the tiling and decorative stonework programme.',
  },
  {
    title: 'Tiling and Decorative Work · Event Remarks',
    category: 'Tiling & Decorative',
    image: photos.tiling6,
    caption: 'A speaker delivers remarks at the construction skills event.',
  },
  {
    title: 'Tiling and Decorative Work · Learning Together',
    category: 'Tiling & Decorative',
    image: photos.tiling7,
    caption:
      'Rows of participants in safety equipment face the presenters at the training session.',
  },
  {
    title: 'Tiling and Decorative Work · Group Presentation',
    category: 'Tiling & Decorative',
    image: photos.tiling8,
    caption:
      'Correctional Service officers and programme attendees come together to support vocational training, rehabilitation and reintegration.',
  },
  {
    title: 'Quantity Surveying · Terms and Measurement',
    category: 'Training',
    image: photos.surveying3,
    caption:
      'Learners explore the terminology and measurements used to plan and carry out construction work.',
  },
  {
    title: 'Quantity Surveying · Opening Session',
    category: 'Training',
    image: photos.surveying1,
    caption:
      'Uniformed presenters address participants at the training session.',
  },
  {
    title: 'Quantity Surveying · Presentation',
    category: 'Training',
    image: photos.surveying4,
    caption: 'A presenter speaks to the group during the training session.',
  },
  {
    title: 'Quantity Surveying · Discussion',
    category: 'Training',
    image: photos.surveying5,
    caption: 'A presenter holds a microphone beside the session’s whiteboard.',
  },
  {
    title: 'Quantity Surveying · Training Participants',
    category: 'Training',
    image: photos.surveying2,
    caption:
      'Participants in protective equipment follow a quantity surveying lesson, developing knowledge of construction planning and measurement.',
  },
  {
    title: 'Tie-Dye · Textile Design',
    category: 'Tie-Dye',
    image: photos.textileDesign,
    caption:
      'A participant displays hand-dyed fabric, highlighting the colours and patterns developed through textile training.',
  },
  {
    title: 'Solar Panels · Meter Demonstration',
    category: 'Solar',
    image: photos.solarMeter,
    caption:
      'A clamp meter and the panel connections are shown during a practical demonstration of electrical readings.',
  },
  {
    title: 'Solar Panels · Panel and Connections',
    category: 'Solar',
    image: photos.solar2,
    caption:
      'A demonstrator holds a solar panel upright while working with its leads.',
  },
  {
    title: 'Solar Panels · Classroom Session',
    category: 'Solar',
    image: photos.solarClassroom,
    caption:
      'Learners attend an instructor-led session on solar technology, building foundational knowledge for practical skills development.',
  },
  {
    title: 'Solar Panels · Practical Demonstration',
    category: 'Solar',
    image: photos.solarPractical,
    caption:
      'Instructors demonstrate solar panel wiring and meter readings, helping learners understand how the equipment works.',
  },
  {
    title: 'Solar Panels · Taking Readings',
    category: 'Solar',
    image: photos.solarReadings,
    caption:
      'A demonstrator uses a meter to take readings from a solar panel, introducing learners to the equipment used in solar training.',
  },
  {
    title: 'Indoor Workshop · Group Session',
    category: 'Workshops',
    image: photos.workshop2,
    caption:
      'Participants watch a presenter beside a portrait drawing and whiteboard sketches.',
  },
  {
    title: 'Indoor Workshop · Presentation',
    category: 'Workshops',
    image: photos.workshopPresentation,
    caption:
      'An instructor leads a workshop session using visual examples and discussion to help participants develop practical understanding.',
  },
  {
    title: 'Founder · Controller Christopher Peter Jen',
    category: 'Founder',
    image: photos.founder,
    caption:
      'His correctional service experience informs the Foundation’s focus on rehabilitation, skills training and reintegration.',
  },
  {
    title: 'Literacy Graduates',
    category: 'Billiri Archive',
    image: photos.literacyGraduates,
    caption:
      'A newsletter spread shows literacy graduates holding certificates, alongside a visit and presentation.',
    credit: archiveCredit('January 2018–January 2021'),
  },
  {
    title: 'Staff and Community Partners',
    category: 'Outreach & Events',
    image: photos.staffPartners,
    caption:
      'Correctional Service officers and a Luchi Advocate Foundation representative gather during the sewing-machine handover programme.',
  },
  {
    title: 'Carpentry and Shoemaking',
    category: 'Billiri Archive',
    image: photos.shoemaking2021,
    caption:
      'Learners practise carpentry and shoemaking; finished footwear is displayed alongside workshop photographs.',
    credit: archiveCredit('2021'),
  },
  {
    title: 'Caps, Cosmetology and Bags',
    category: 'Billiri Archive',
    image: photos.crafts2021,
    caption:
      'Training-unit photographs and finished caps, bags and cosmetology products.',
    credit: archiveCredit('2021'),
  },
  {
    title: 'Construction and Livelihoods',
    category: 'Billiri Archive',
    image: photos.livelihoods2021,
    caption:
      'Building construction, barbing, gardening and aluminium pot making in the Billiri training units.',
    credit: archiveCredit('2021'),
  },
  {
    title: 'Literacy and Trade-Test Graduation',
    category: 'Billiri Archive',
    image: photos.graduation2021,
    caption:
      'Groups gather for the 2021 literacy and Grade II Trade Test graduation.',
    credit: archiveCredit('2021'),
  },
  {
    title: 'Certificate Presentations',
    category: 'Billiri Archive',
    image: photos.certificates2021,
    caption: 'Learners receive literacy and Grade II Trade Test certificates.',
    credit: archiveCredit('2021'),
  },
  {
    title: 'Edition 3 · Cover',
    category: 'Billiri Archive',
    image: photos.edition3,
    caption:
      'The cover of the third Billiri newsletter, recording the centre’s 2022 activities.',
    credit: archiveCredit('2022'),
  },
  {
    title: 'Building and Cap Making',
    category: 'Billiri Archive',
    image: photos.building2022,
    caption:
      'Construction layout exercises and cap making in the Billiri training record.',
    credit: archiveCredit('2022'),
  },
  {
    title: 'Plumbing, Cosmetology and Pots',
    category: 'Billiri Archive',
    image: photos.plumbing2022,
    caption:
      'Learners practise pipe fitting, cosmetology and aluminium pot making.',
    credit: archiveCredit('2022'),
  },
  {
    title: 'Poultry, Gardening and Other Trades',
    category: 'Billiri Archive',
    image: photos.livelihoods2022,
    caption:
      'Poultry and garden activities appear alongside hand fans, barbing and electrical work.',
    credit: archiveCredit('2022'),
  },
  {
    title: 'Bags, Tailoring and Knitting',
    category: 'Billiri Archive',
    image: photos.textiles2022,
    caption:
      'Learners use textile equipment and display bags, garments and knitted work.',
    credit: archiveCredit('2022'),
  },
  {
    title: 'Recognition, Visits and Media',
    category: 'Billiri Archive',
    image: photos.recognition2022,
    caption:
      'A newsletter collage records recognition, visits and media coverage at Billiri.',
    credit: archiveCredit('2022'),
  },
];

export const archiveEditions = [
  {
    title: 'Edition 1',
    period: 'January 2018–January 2021',
    image: photos.edition1,
    caption: 'First-edition cover and officer-in-charge profile.',
    description:
      'The first issue introduces Billiri’s skills and literacy work and shows classroom visits, trades and literacy graduates.',
  },
  {
    title: 'Edition 2',
    period: 'January–December 2021',
    image: photos.graduation2021,
    caption: 'Literacy and trade-test graduation, 2021.',
    description:
      'The second issue follows the training units and records a literacy and trade-test graduation, a sewing-machine handover and learners teaching shoemaking.',
  },
  {
    title: 'Edition 3',
    period: 'January–December 2022',
    image: photos.edition3,
    caption: 'Third-edition newsletter cover.',
    description:
      'The third issue expands the visual record of the training units, with construction, craft, food production and education alongside another graduation.',
  },
];

export const donationPurposes = [
  { value: 'vocational-training', label: 'Vocational training' },
  { value: 'entrepreneurship', label: 'Entrepreneurship' },
  { value: 'community-development', label: 'Community development' },
  { value: 'youth-sponsorship', label: 'Youth sponsorship' },
  { value: 'general', label: 'Where most needed' },
];
export const formatNGN = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
