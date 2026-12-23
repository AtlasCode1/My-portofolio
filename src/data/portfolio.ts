export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  isPrimaryFocus?: boolean;
  description: string;
  focusAreas: string[];
}

export interface ContactLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string | null;
  isPlaceholder: boolean;
}

export interface PortfolioVideoItem {
  id: string;
  title: string;
  categoryLabel: string;
  src: string | null;
  poster?: string;
  durationNote: string;
  summary: string;
  highlights: string[];
}

export const DRIVE_PORTFOLIO_URL =
  'https://drive.google.com/drive/folders/1MzbkNOBRGfu3A_dqvlbBR-P00ujsj7wC?usp=drive_link';

export const PORTFOLIO_VIDEOS: PortfolioVideoItem[] = [
  {
    id: 'zero-dent',
    title: 'ZERO DENT',
    categoryLabel: 'ريلز إعلاني لعميل',
    src: '/videos/zero-dent.mp4',
    poster: '/videos/zero-dent.jpg',
    durationNote: 'أول 20 ثانية',
    summary: 'إعلان سريع يخطف العين من أول ثانية.',
    highlights: [
      'هوك سريع في البداية',
      'انتقالات ناعمة على الإيقاع',
    ],
  },
  {
    id: 'baccalaureate-1',
    title: 'سنتر بكالوريا — فيديو 1',
    categoryLabel: 'فيديو لعميل',
    src: '/videos/baccalaureate-1.mp4',
    poster: '/videos/baccalaureate-1.jpg',
    durationNote: 'أول 20 ثانية',
    summary: 'تقطيع منظم ونصوص واضحة تشد الطالب.',
    highlights: [
      'نصوص في وقتها المظبوط',
      'صوت نقي ومريح للسمع',
    ],
  },
  {
    id: 'baccalaureate-2',
    title: 'سنتر بكالوريا — فيديو 2',
    categoryLabel: 'فيديو لعميل',
    src: '/videos/baccalaureate-2.mp4',
    poster: '/videos/baccalaureate-2.jpg',
    durationNote: 'أول 20 ثانية',
    summary: 'إيقاع حلو يخلي المشاهد يكمل لآخر ثانية.',
    highlights: [
      'سرد سلس ومن غير ملل',
      'مؤثرات صوتية في مكانها',
    ],
  },
];

export const PROFILE = {
  name: 'يوسف',
  monogram: 'ي.',
  englishName: 'Yousef',
  philosophyMotto: 'اشتغل بذكاء، واعمل محتوى ليه قيمة.',
  avatarPath: '/assets/aistudio/download_a600fb77.jfif',
  heroHeadline: 'أنا عملت قناة جابت أكتر من 100,000 مشاهدة.',
  heroDescription:
    'أنا مونتير وصانع محتوى والحمد لله جبت أكتر من عميل، وكله عجبه مونتاجي، فمستني إيه؟\nيلا كلمني ونبدأ الرحلة مع بعض.',
  aboutPillars: [
    {
      number: '01',
      id: 'hook',
      title: 'الهوك وشد الإنتباه من أول ثانية',
      description: 'أول كام ثانية هما اللي بيحكموا… المشاهد يا يكمل يا يمشي.',
    },
    {
      number: '02',
      id: 'audio',
      title: 'وضوح الصوت',
      description: 'صوت نضيف ومؤثرات في وقتها بتخلّي الفيديو يبان احترافي فوراً.',
    },
    {
      number: '03',
      id: 'growth',
      title: 'التطوير المستمر',
      description: 'كل فيديو جديد بيطلع أحلى وأسرع من اللي قبله.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'short-form',
    index: '01',
    title: 'ريلز وإعلانات قصيرة',
    description: 'فيديوهات سريعة تشد العين وتوقّف السكرول من أول ثانية.',
    focusAreas: ['هوك خطّاف', 'انتقالات سريعة'],
  },
  {
    id: 'youtube-content',
    index: '02',
    title: 'فيديوهات يوتيوب',
    description: 'مونتاج ممتع يخلي المشاهد يكمل الفيديو بتاعك للآخر.',
    focusAreas: ['إيقاع مظبوط', 'سرد ممتع'],
  },
  {
    id: 'audio-captions',
    index: '03',
    title: 'صوت ونصوص حركية',
    description: 'صوت صافي وكلام مكتوب بشكل شيك يوصّل فكرتك علطول.',
    focusAreas: ['صوت نقي', 'كابشن شيك'],
  },
];

export const YOUTUBE_CHANNEL = {
  channelName: 'يوسف',
  handle: '@Onpy1',
  channelUrl: 'https://www.youtube.com/@Onpy1' as string | null,
  description: 'أرقام حقيقية من قناتي على يوتيوب.',
  stats: [
    {
      id: 'views',
      label: 'مشاهدة',
      value: '+100,000',
      note: 'على قناتي',
    },
    {
      id: 'subscribers',
      label: 'مشترك',
      value: '~500',
      note: 'وبنكبر كل يوم',
    },
  ],
  lastUpdated: '@Onpy1',
};

export const CONTACT_INFO = {
  headline: 'عندك فكرة؟ يلا كلمني وخليها فيديو احترافي.',
  subtext: 'ابعتلي على واتساب ونبدأ فوراً.',
  whatsappNumber: '+20 11 41275185',
  whatsappHref: 'https://wa.me/201141275185',
};
