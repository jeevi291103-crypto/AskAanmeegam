import { AanmeegathagavalarCategory, AanmeegathagavalarProfile } from '../types';

export const AANMEEGATHAGAVALAR_CATEGORIES: {
  key: 'all' | AanmeegathagavalarCategory;
  labelTa: string;
  labelEn: string;
}[] = [
  { key: 'all', labelTa: 'அனைவரும்', labelEn: 'All Speakers' },
  {
    key: 'spiritual-discourse',
    labelTa: 'ஆன்மீகச் சொற்பொழிவு',
    labelEn: 'Spiritual Discourses',
  },
  {
    key: 'temple-heritage',
    labelTa: 'ஆலய மரபு',
    labelEn: 'Temple Heritage',
  },
  {
    key: 'devotional-literature',
    labelTa: 'பக்தி இலக்கியம்',
    labelEn: 'Devotional Literature',
  },
  {
    key: 'meditation-ethics',
    labelTa: 'தியானம் & அறநெறி',
    labelEn: 'Meditation & Ethics',
  },
];

export const AANMEEGATHAGAVALAR_OVERRIDES_STORAGE_KEY =
  'ask_aanmeegam_aanmeegathagavalar_overrides_v1';

export const AANMEEGATHAGAVALARGAL: AanmeegathagavalarProfile[] = [
  {
    id: 'speaker-prighu-prabhagaran',
    nameTa: 'பிருகு பிரபாகரன்',
    nameEn: 'Prighu Prabhagaran',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: '',
    cityEn: '',
    experienceLabelTa: '',
    experienceLabelEn: '',
    shortIntroTa:
      'ஆன்மீகத் தகவலாளர் — பிருகு பிரபாகரன் அவர்களின் முழு விவரங்கள் நிர்வாகியால் சேர்க்கப்பட உள்ளன.',
    shortIntroEn:
      'Aanmeega Thagavalar — Detailed introduction, biography, and spiritual contributions for Prighu Prabhagaran can be updated by the administrator.',
    fullBioTa: '',
    fullBioEn: '',
    spiritualBackgroundTa: '',
    spiritualBackgroundEn: '',
    spiritualActivitiesTa: '',
    spiritualActivitiesEn: '',
    contributionsTa: '',
    contributionsEn: '',
    relatedEventsTa: '',
    relatedEventsEn: '',
    knowledgeCategory: 'spiritual-discourse',
    knowledgeAreasTa: ['ஆன்மீகச் சொற்பொழிவு', 'மரபு வழிகாட்டுதல்'],
    knowledgeAreasEn: ['Spiritual Discourse', 'Traditional Guidance'],
    featuredTopicsTa: [],
    featuredTopicsEn: [],
    portrait: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.45.07_AM_c29a4992.jpeg',
    galleryPhotos: [
      {
        id: 'prighu-prabhagaran-portrait',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.45.07_AM_c29a4992.jpeg',
        captionTa: 'பிருகு பிரபாகரன்',
        captionEn: 'Prighu Prabhagaran',
        isOriginalPortrait: true,
      },
    ],
    isEditablePlaceholder: true,
    isDemo: false,
  },
  {
    id: 'speaker-prighu-prabhatharan',
    nameTa: 'பிரிகு பிரபாதரன்',
    nameEn: 'Prighu Prabhatharan',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'சென்னை',
    cityEn: 'Chennai',
    experienceLabelTa: 'ஆன்மீகச் சொற்பொழிவாளர்',
    experienceLabelEn: 'Spiritual Speaker',
    shortIntroTa:
      'இல்லற வாழ்க்கையில் ஆன்மீக நெறிகளையும், பாரம்பரிய வழிபாட்டு முறைகளையும் எளிய தமிழ் உரைகள் மூலம் பக்தர்களுக்குப் பகிர்ந்து வரும் ஆன்மீகத் தகவலாளர்.',
    shortIntroEn:
      'Spiritual communicator sharing traditional worship practices and devotional wisdom for everyday family harmony through clear Tamil discourses.',
    fullBioTa:
      'பாரம்பரிய வழிபாட்டு முறைகள், கோவில் வழிபாட்டு ஒழுங்குகள் மற்றும் பக்தி நெறிகளின் உட்பொருளை இன்றைய தலைமுறையினரும் எளிதில் புரிந்துகொள்ளும் வகையில் எடுத்துரைத்து வருகிறார்.',
    fullBioEn:
      'Presents the inner meaning of temple traditions, devotional discipline, and Vedic values in accessible Tamil lectures suited for modern families.',
    spiritualBackgroundTa: 'தமிழ் ஆன்மீக மரபு & கோவில் வழிபாட்டு வழிகாட்டுதல்',
    spiritualBackgroundEn: 'Tamil Spiritual Heritage & Temple Worship Guidance',
    spiritualActivitiesTa:
      'வாராந்திர ஆன்மீகச் சொற்பொழிவுகள் மற்றும் பக்தர்களுக்கான வழிபாட்டு வழிகாட்டுதல் அமர்வுகள்.',
    spiritualActivitiesEn:
      'Weekly spiritual discourses and devotional guidance sessions for temple communities.',
    contributionsTa:
      'எளிய தமிழ் ஆன்மீக விளக்க உரைகள் மற்றும் குடும்ப வழிபாட்டு வழிகாட்டி குறிப்புகள்.',
    contributionsEn:
      'Accessible Tamil spiritual commentaries and family devotional guides.',
    relatedEventsTa:
      'சிறப்பு ஆன்மீகச் சொற்பொழிவுகள் மற்றும் கோவில் திருவிழா சிறப்பு உரைகள்.',
    relatedEventsEn:
      'Special spiritual discourse series and temple festival talks.',
    knowledgeCategory: 'spiritual-discourse',
    knowledgeAreasTa: ['ஆன்மீகச் சொற்பொழிவு', 'இல்லற வழிபாடு', 'பாரம்பரிய மரபு'],
    knowledgeAreasEn: ['Spiritual Discourse', 'Family Worship', 'Traditional Heritage'],
    featuredTopicsTa: [
      'அன்றாட வாழ்வில் ஆன்மீக அமைதி',
      'ஆலய வழிபாட்டின் உட்பொருள்',
      'பாரம்பரிய திருவிழாக்களின் மாண்பு',
    ],
    featuredTopicsEn: [
      'Inner Peace in Everyday Living',
      'Inner Meaning of Temple Worship',
      'Significance of Traditional Festivals',
    ],
    portrait: '/src/assets/images/speaker_prighu_prabhatharan_1796382943061.jpg',
    isDemo: false,
  },
  {
    id: 'speaker-nagadeepam',
    nameTa: 'நாகதீபம்',
    nameEn: 'Nagadeepam',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'மதுரை',
    cityEn: 'Madurai',
    experienceLabelTa: 'பக்தி & ஆலய உரையாளர்',
    experienceLabelEn: 'Devotional Speaker',
    shortIntroTa:
      'திருமுறைப் பாடல்கள், தீப வழிபாட்டின் சிறப்பு மற்றும் தொன்மையான சிவாலயங்களின் ஆன்மீக வரலாறுகளைப் பக்தர்களுக்கு எடுத்துரைப்பவர்.',
    shortIntroEn:
      'Speaker dedicated to Thirumurai hymns, sacred lamp worship traditions, and the living heritage of ancient Tamil temples.',
    fullBioTa:
      'தீப வழிபாட்டு முறைகள், பௌர்ணமி மற்றும் பிரதோஷ விரதங்களின் ஆன்மீகப் பலன்கள் குறித்தும், சைவத் திருமுறைகளின் அருட்பாடல்கள் குறித்தும் தொடர் சொற்பொழிவுகள் ஆற்றி வருகிறார்.',
    fullBioEn:
      'Delivers regular discourses on sacred lamp rituals, Pradosham and Pournami observances, and the devotional beauty of Saiva Thirumurai poetry.',
    spiritualBackgroundTa: 'திருமுறை மரபு & தீப வழிபாட்டு நெறிகள்',
    spiritualBackgroundEn: 'Thirumurai Tradition & Sacred Lamp Worship',
    spiritualActivitiesTa:
      'திருமுறை பாராயண விளக்க உரைகள் மற்றும் ஆலய தீப வழிபாட்டு விழிப்புணர்வு நிகழ்ச்சிகள்.',
    spiritualActivitiesEn:
      'Thirumurai chanting expositions and temple lamp worship programmes.',
    contributionsTa:
      'பௌர்ணமி, பிரதோஷ விரத விளக்க உரைகள் மற்றும் பக்திப் பாடல் அறிமுகங்கள்.',
    contributionsEn:
      'Discourses on Pournami and Pradosham observances and devotional hymn introductions.',
    relatedEventsTa:
      'பிரதோஷ சிறப்பு உரைகள் மற்றும் திருமுறை ஆன்மீக மாலைகள்.',
    relatedEventsEn:
      'Pradosham special talks and Thirumurai devotional evenings.',
    knowledgeCategory: 'temple-heritage',
    knowledgeAreasTa: ['ஆலய வரலாறு', 'தீப வழிபாடு', 'திருமுறை உரை'],
    knowledgeAreasEn: ['Temple History', 'Lamp Worship', 'Thirumurai Discourse'],
    featuredTopicsTa: [
      'தீப வழிபாடும் மனத் தூய்மையும்',
      'பிரதோஷ வழிபாட்டின் பெருமை',
      'பன்னிரு திருமுறை அருட்பாக்கள்',
    ],
    featuredTopicsEn: [
      'Sacred Lamp Worship & Clarity of Mind',
      'Grace of Pradosham Observance',
      'Sacred Hymns of Panniru Thirumurai',
    ],
    portrait: '/src/assets/images/speaker_nagadeepam_1796382943194.jpg',
    isDemo: false,
  },
  {
    id: 'speaker-thirugnanasambandan',
    nameTa: 'திருஞானசம்பந்தன்',
    nameEn: 'Thirugnanasambandan',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'தஞ்சாவூர்',
    cityEn: 'Thanjavur',
    experienceLabelTa: 'மாதிரிச் சுயவிவரம் (Demo)',
    experienceLabelEn: 'Demo Profile',
    shortIntroTa:
      'தேவாரம், திருவாசகம் உள்ளிட்ட சைவத் தமிழ் இலக்கியங்களின் பக்திச் சுவையைப் பட்டிமன்றம் மற்றும் சொற்பொழிவுகள் மூலம் பரப்புபவர்.',
    shortIntroEn:
      'Devotional literature speaker presenting the poetic depth of Thevaram and Thiruvasagam through engaging lectures.',
    fullBioTa:
      'பக்தி இலக்கியப் பாடல்களின் வரலாற்றுப் பின்னணியையும், அன்பு மற்றும் கருணையை வலியுறுத்தும் ஆன்மீகக் கருத்துகளையும் எளிய நடையில் விளக்கி வருகிறார்.',
    fullBioEn:
      'Explains the historical context of Tamil devotional literature and timeless values of compassion and devotion.',
    spiritualBackgroundTa: 'தமிழ் பக்தி இலக்கியம் & சைவ சித்தாந்த அறிமுகம்',
    spiritualBackgroundEn: 'Tamil Devotional Literature & Saiva Philosophy',
    spiritualActivitiesTa: 'பக்தி இலக்கியச் சொற்பொழிவுகள் மற்றும் இளைஞர் ஆன்மீக வகுப்புகள்.',
    spiritualActivitiesEn: 'Devotional literature lectures and youth heritage sessions.',
    contributionsTa: 'தேவார, திருவாசகப் பாடல் விளக்கத் தொடர்.',
    contributionsEn: 'Interpretive lecture series on Thevaram and Thiruvasagam.',
    relatedEventsTa: 'பக்தி இலக்கிய மாநாடுகள் மற்றும் கோவில் திருவிழா உரைகள்.',
    relatedEventsEn: 'Devotional literature gatherings and temple talks.',
    knowledgeCategory: 'devotional-literature',
    knowledgeAreasTa: ['தேவாரம் & திருவாசகம்', 'பக்தி இலக்கியம்', 'தமிழ் மரபு'],
    knowledgeAreasEn: ['Thevaram & Thiruvasagam', 'Devotional Literature', 'Tamil Heritage'],
    featuredTopicsTa: [
      'திருவாசகத்தில் அன்பு நெறி',
      'பாடல் பெற்ற தலங்களின் சிறப்பு',
    ],
    featuredTopicsEn: [
      'Path of Devotion in Thiruvasagam',
      'Glory of Padal Petra Sthalams',
    ],
    portrait: '/src/assets/images/speaker_thirugnanasambandan_1796382943953.jpg',
    isDemo: true,
  },
  {
    id: 'speaker-karpagavalli',
    nameTa: 'கற்பகவல்லி',
    nameEn: 'Karpagavalli',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'காஞ்சிபுரம்',
    cityEn: 'Kanchipuram',
    experienceLabelTa: 'மாதிரிச் சுயவிவரம் (Demo)',
    experienceLabelEn: 'Demo Profile',
    shortIntroTa:
      'அம்பிகை வழிபாடு, லலிதா சகஸ்ரநாமப் பொருள் மற்றும் பெண்கள் இல்லத்தில் கடைப்பிடிக்கும் பாரம்பரிய விரத முறைகளைத் தொகுத்து வழங்குபவர்.',
    shortIntroEn:
      'Speaker guiding devotees through Shakthi traditions, Lalitha Sahasranamam meanings, and auspicious household fasting practices.',
    fullBioTa:
      'நவராத்திரி, ஆடி வெள்ளி, வரலட்சுமி விரதம் போன்ற பாரம்பரிய வழிபாட்டு நாட்களின் ஆன்மீகப் பொருளையும் தியானப் பயிற்சிகளையும் பகிர்ந்து வருகிறார்.',
    fullBioEn:
      'Shares the spiritual significance of Navaratri, Aadi Velli, and Varalakshmi Vratam along with mindful devotional practices.',
    spiritualBackgroundTa: 'சக்தி வழிபாடு & பாரம்பரிய விரத நெறிகள்',
    spiritualBackgroundEn: 'Devi Worship & Traditional Observances',
    spiritualActivitiesTa: 'பக்திப் பாராயணக் குழு வழிநடத்தல் மற்றும் விரத விளக்க உரைகள்.',
    spiritualActivitiesEn: 'Devotional chanting circles and festival observance talks.',
    contributionsTa: 'நவராத்திரி மற்றும் அம்மன் வழிபாட்டுத் தகவல் தொகுப்புகள்.',
    contributionsEn: 'Curated guides on Navaratri and Devi worship.',
    relatedEventsTa: 'ஆடி வெள்ளி மற்றும் நவராத்திரி சிறப்பு ஆன்மீக அமர்வுகள்.',
    relatedEventsEn: 'Aadi Velli and Navaratri special devotional sessions.',
    knowledgeCategory: 'spiritual-discourse',
    knowledgeAreasTa: ['சக்தி வழிபாடு', 'விரத முறைகள்', 'ஆன்மீக உரை'],
    knowledgeAreasEn: ['Devi Worship', 'Fasting Traditions', 'Spiritual Talks'],
    featuredTopicsTa: [
      'நவராத்திரி ஒன்பது நாட்களின் தத்துவம்',
      'இல்ல வழிபாட்டில் அமைதியும் ஒழுங்கும்',
    ],
    featuredTopicsEn: [
      'Symbolism of Nine Nights of Navaratri',
      'Harmony in Home Devotion',
    ],
    portrait: '/src/assets/images/speaker_karpagavalli_1796382944973.jpg',
    isDemo: true,
  },
  {
    id: 'speaker-arulmozhi-varman',
    nameTa: 'அருள்மொழிவர்மன்',
    nameEn: 'Arulmozhi Varman',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'திருச்சிராப்பள்ளி',
    cityEn: 'Tiruchirappalli',
    experienceLabelTa: 'மாதிரிச் சுயவிவரம் (Demo)',
    experienceLabelEn: 'Demo Profile',
    shortIntroTa:
      'திருக்குறள் அறநெறிகள், தியானப் பயிற்சி மற்றும் மன அமைதிக்கான பண்டைய தமிழ் ஞானக் கருத்துகளைப் பகிர்ந்து வரும் ஆன்மீகத் தகவலாளர்.',
    shortIntroEn:
      'Speaker focusing on ethical living, meditation discipline, and ancient Tamil philosophical insights for inner stillness.',
    fullBioTa:
      'அன்றாடப் பணிச் சூழலில் மன அழுத்தத்தைக் குறைத்து, தியானம் மற்றும் ஒழுக்க நெறிகள் மூலம் ஆன்மீகத் தெளிவை அடையும் வழிமுறைகளைப் பகிர்ந்து வருகிறார்.',
    fullBioEn:
      'Guides audiences toward clarity and equanimity through meditation discipline and classical Tamil ethical wisdom.',
    spiritualBackgroundTa: 'தியானப் பயிற்சி & தமிழ் அறநெறி சிந்தனைகள்',
    spiritualBackgroundEn: 'Meditation Practice & Classical Ethical Thought',
    spiritualActivitiesTa: 'காலை தியான அறிமுக அமர்வுகள் மற்றும் அறநெறிச் சொற்பொழிவுகள்.',
    spiritualActivitiesEn: 'Morning meditation introductions and ethical wisdom talks.',
    contributionsTa: 'மாணவர்கள் மற்றும் குடும்பங்களுக்கான தியான வழிகாட்டி உரைகள்.',
    contributionsEn: 'Mindfulness and meditation guidance talks for families.',
    relatedEventsTa: 'தியானப் பயிற்சி முகாம்கள் மற்றும் வார இறுதி ஆன்மீக உரைகள்.',
    relatedEventsEn: 'Meditation workshops and weekend spiritual discourses.',
    knowledgeCategory: 'meditation-ethics',
    knowledgeAreasTa: ['தியானம் & அமைதி', 'திருக்குறள் அறநெறி', 'வாழ்வியல் ஆன்மீகம்'],
    knowledgeAreasEn: ['Meditation & Calm', 'Ethical Wisdom', 'Applied Spirituality'],
    featuredTopicsTa: [
      'தியானமும் சுவாச ஒழுங்கும்',
      'இல்லறத்தில் அறநெறிப் பாதை',
    ],
    featuredTopicsEn: [
      'Meditation and Breath Awareness',
      'Ethical Path in Everyday Life',
    ],
    portrait: '/src/assets/images/speaker_arulmozhi_varman_1796382944154.jpg',
    isDemo: true,
  },
  {
    id: 'speaker-meenakshi-sundareswari',
    nameTa: 'மீனாட்சி சுந்தரேஸ்வரி',
    nameEn: 'Meenakshi Sundareswari',
    designationTa: 'ஆன்மீகத் தகவலாளர்',
    designationEn: 'Aanmeega Thagavalar',
    cityTa: 'கோயம்புத்தூர்',
    cityEn: 'Coimbatore',
    experienceLabelTa: 'மாதிரிச் சுயவிவரம் (Demo)',
    experienceLabelEn: 'Demo Profile',
    shortIntroTa:
      'திருப்பாவை, திருவெம்பாவை மற்றும் ஆலயக் கலைகளின் ஆன்மீகச் சிறப்புகளைப் பக்தி இசையுடன் கலந்து வழங்கும் ஆன்மீகத் தகவலாளர்.',
    shortIntroEn:
      'Speaker weaving together Thiruppavai, Thiruvempavai, and temple architectural heritage in soulful devotional sessions.',
    fullBioTa:
      'மார்கழி மாதப் பாவை நோன்புப் பாடல்களின் ஆழமான கருத்துகளையும், தமிழ்நாட்டுத் திருக்கோவில்களின் கலை மற்றும் வழிபாட்டு மரபுகளையும் விளக்கி வருகிறார்.',
    fullBioEn:
      'Illuminates Margazhi Pavai hymns alongside the architectural and liturgical heritage of South Indian temples.',
    spiritualBackgroundTa: 'மார்கழி பாவை இலக்கியம் & ஆலயக் கலை மரபு',
    spiritualBackgroundEn: 'Margazhi Pavai Hymns & Temple Art Heritage',
    spiritualActivitiesTa: 'மார்கழி சிறப்பு உரைகள் மற்றும் ஆலய மரபு அறிமுக நிகழ்வுகள்.',
    spiritualActivitiesEn: 'Margazhi discourse series and temple heritage talks.',
    contributionsTa: 'திருப்பாவை, திருவெம்பாவை எளிய பொருளுரைத் தொகுப்பு.',
    contributionsEn: 'Simplified commentary notes on Thiruppavai and Thiruvempavai.',
    relatedEventsTa: 'மார்கழி மாதத் திருப்பாவை சிறப்புத் தொடர் உரைகள்.',
    relatedEventsEn: 'Margazhi month Thiruppavai discourse series.',
    knowledgeCategory: 'temple-heritage',
    knowledgeAreasTa: ['மார்கழி பாவை பாடல்கள்', 'ஆலயக் கலை மரபு', 'பக்தி இசை'],
    knowledgeAreasEn: ['Margazhi Pavai Hymns', 'Temple Art Heritage', 'Devotional Music'],
    featuredTopicsTa: [
      'திருப்பாவை கூறும் பக்தி நெறி',
      'தமிழகக் கோவில்களின் சிற்பக்கலை ஞானம்',
    ],
    featuredTopicsEn: [
      'Devotion in Thiruppavai',
      'Sacred Symbolism in Temple Architecture',
    ],
    portrait: '/src/assets/images/speaker_meenakshi_sundareswari_1796382943741.jpg',
    isDemo: true,
  },
];
