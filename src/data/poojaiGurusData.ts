import { GuruProfile, PoojaiCategoryItem } from '../types';
import { ASSETS } from './spiritualData';

export const POOJAI_ASSETS = {
  bannerGopuram: ASSETS.heroGopuram,
  guruSivachariyar: '/src/assets/images/guru_sivachariyar_portrait_1795687710122.jpg',
  guruSiddhaYogi: '/src/assets/images/guru_siddha_yogi_portrait_1795687682522.jpg',
  guruVedicAstrologer: '/src/assets/images/guru_vedic_astrologer_portrait_1795687682536.jpg',
  guruAmmanUpasakar: '/src/assets/images/guru_amman_upasakar_portrait_1795687684414.jpg',
  guruVaishnavaAcharya: '/src/assets/images/guru_vaishnava_acharya_portrait_1795687684248.jpg',
  guruThevaramMaster: '/src/assets/images/guru_thevaram_master_portrait_1795687684255.jpg',
  poojaiDaily: '/src/assets/images/poojai_daily_lamps_1795687684438.jpg',
  poojaiSpecial: '/src/assets/images/poojai_special_kalasam_1795687685651.jpg',
  poojaiTemple: ASSETS.thanjavurTemple,
  poojaiHomam: ASSETS.poojaHomam,
  poojaiParihara: '/src/assets/images/poojai_parihara_navagraha_1795687685584.jpg',
  poojaiFestival: '/src/assets/images/poojai_festival_utsavam_1795687688012.jpg',
  palmManuscript: ASSETS.siddharPalm,
  spiritualYatra: ASSETS.spiritualYatra,
};

/**
 * Editable data array for Aanmeegam Guru Profiles.
 * Update, add, or reorder entries here to modify the Guru Slider and Profile Details.
 */
export const AANMEEGAM_GURUS: GuruProfile[] = [
  {
    id: 'guru-sundaresa-sivachariyar',
    nameTa: 'சிவாகம ரத்னம் ஸ்ரீ சுந்தரேச சிவாச்சாரியார்',
    nameEn: 'Sivagama Ratnam Sri Sundaresa Sivachariyar',
    titleTa: 'தலைமை ஆகம பூஜை ஆச்சாரியார்',
    titleEn: 'Chief Agama Pooja Acharya',
    organizationTa: 'ஸ்ரீ காமாட்சி ஆகம வேத பாடசாலை',
    organizationEn: 'Sri Kamakshi Agama Veda Patashala',
    locationTa: 'காஞ்சிபுரம், தமிழ்நாடு',
    locationEn: 'Kanchipuram, Tamil Nadu',
    shortBioTa:
      '35 ஆண்டுகளுக்கும் மேலாக சிவாகம விதிகளின்படி திருக்கோவில் கும்பாபிஷேகம், மகா சண்டி ஹோமம் மற்றும் தினசரி நித்ய பூஜை நெறிகளை வழிநடத்தி வரும் மூத்த குரு.',
    shortBioEn:
      'Senior Sivachariyar with over 35 years of dedicated service guiding temple consecrations, Maha Chandi Homams, and authentic Kamikagama daily worship rituals.',
    specializationTa: 'சிவாகம பூஜை & மகா ஹோமம்',
    specializationEn: 'Agama Pooja & Sacred Homam',
    specializationKey: 'agama-pooja',
    portrait: POOJAI_ASSETS.guruSivachariyar,
    yearsOfService: '35+ Years',
    fullBioTa:
      'சிவாகம ரத்னம் ஸ்ரீ சுந்தரேச சிவாச்சாரியார் அவர்கள் பாரம்பரிய ஆதிசைவ மரபில் தோன்றி, காமிகாகமம் மற்றும் காரணாகமம் ஆகியவற்றில் ஆழ்ந்த புலமை பெற்றவர். தமிழ்நாட்டின் நூற்றுக்கும் மேற்பட்ட பழமையான சிவாலயங்களில் கும்பாபிஷேகப் பணிகளைச் சாஸ்திர சுத்தமாகத் தலைமையேற்று நடத்தியுள்ளார். இல்லறத்தார்களுக்கான எளிய தினசரி சிவபூஜை மற்றும் பிரதோஷ வழிபாட்டு முறைகளைப் பல ஆயிரம் பக்தர்களுக்குக் கற்பித்துள்ளார்.',
    fullBioEn:
      'Born into a hereditary Adishaiva lineage, Sri Sundaresa Sivachariyar holds deep mastery over Kamikagama and Karanagama scriptures. He has presided over more than a hundred ancient temple Kumbhabhishekams across Tamil Nadu while teaching householders accessible, authentic daily Shiva Pooja and Pradosham practices.',
    spiritualBackgroundTa:
      'தமது 10-வது வயதில் காஞ்சிபுரம் வேத பாடசாலையில் குருகுலக் கல்வியைத் தொடங்கி, 12 ஆண்டுகள் சிவாகமம், திருமுறை மற்றும் யஜுர் வேதங்களைக் கற்றுத் தேர்ந்தார். திருவண்ணாமலை மற்றும் சிதம்பரம் தலங்களின் மூத்த குருமார்களிடம் தீட்சை பெற்றவர்.',
    spiritualBackgroundEn:
      'Began traditional Gurukula training at age 10 in Kanchipuram, completing 12 years of rigorous study in Shaiva Agamas, Panniru Thirumurai, and Krishna Yajurveda, followed by sacred Diksha from elders of Chidambaram and Tiruvannamalai.',
    teachingsTa: [
      'தூய பசு நெய் தீபம் மற்றும் வில்வ அர்ச்சனையின் ஆன்மீக மகத்துவம்',
      'இல்லத்தில் நித்ய பூஜை செய்யும் எளிய சாஸ்திர முறைகள்',
      'கும்பாபிஷேக கலச ஆவாஹனம் மற்றும் பிராண பிரதிஷ்டை விளக்கவுரைகள்',
      'சிவாலய ஆகம மாணவர்களுக்கான இலவச குருகுலப் பயிற்சி',
    ],
    teachingsEn: [
      'Spiritual significance of sacred cow-ghee lamps and Vilva archana',
      'Accessible daily home Shiva Pooja sequence for modern families',
      'Agamic Kalasa Avahanam and temple Prana Pratishtha commentaries',
      'Free residential Gurukula mentorship for young Agama scholars',
    ],
    associatedTemplesTa: [
      'ஸ்ரீ ஏகாம்பரேஸ்வரர் திருக்கோவில், காஞ்சிபுரம்',
      'ஸ்ரீ அருணாசலேஸ்வரர் திருக்கோவில், திருவண்ணாமலை',
      'ஸ்ரீ பிரகதீஸ்வரர் ஆலயம், தஞ்சாவூர்',
    ],
    associatedTemplesEn: [
      'Sri Ekambareswarar Temple, Kanchipuram',
      'Sri Arunachaleswarar Temple, Tiruvannamalai',
      'Sri Brihadisvara Temple, Thanjavur',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruSivachariyar,
        captionTa: 'காஞ்சி மண்டபத்தில் காலை ஆன்மீக தியானம்',
        captionEn: 'Morning meditation at the Kanchipuram mandapam',
      },
      {
        src: POOJAI_ASSETS.poojaiHomam,
        captionTa: 'சாஸ்திர முறைப்படி நிகழும் மகா ருத்ர ஹோமம்',
        captionEn: 'Vedic Maha Rudra Homam ceremony',
      },
      {
        src: POOJAI_ASSETS.poojaiTemple,
        captionTa: 'சோழர் கால திருக்கோவில் வழிபாட்டு நிகழ்வு',
        captionEn: 'Traditional worship at Chola heritage temple',
      },
    ],
    contactPhone: '+91 98401 45210',
    contactEmail: 'sivachariyar@askaanmeegam.org',
  },
  {
    id: 'guru-agastya-ananda-siddhar',
    nameTa: 'தவயோகி ஸ்ரீ அகஸ்தியானந்த சித்தர்',
    nameEn: 'Thavayogi Sri Agasthiyananda Swamigal',
    titleTa: 'சித்தர் ஞானம் & யோக மடாதிபதி',
    titleEn: 'Siddha Wisdom & Meditation Master',
    organizationTa: 'பொதிகை சித்தர் தபோவனம் மடம்',
    organizationEn: 'Pothigai Siddhar Tapovanam Madam',
    locationTa: 'குற்றாலம், தென்காசி',
    locationEn: 'Courtallam, Tenkasi',
    shortBioTa:
      'பதினெண் சித்தர்களின் வாசியோகம், காயகல்ப மூச்சுப் பயிற்சி மற்றும் மௌன தியான நெறிகளைத் தமிழ் மரபுப்படி வழிகாட்டும் தவஞானி.',
    shortBioEn:
      'Revered contemplative master transmitting classical Tamil Siddhar Vasi Yoga, Kayakalpa breath discipline, and silent inner awareness practices.',
    specializationTa: 'சித்தர் மரபு & வாசியோகம்',
    specializationEn: 'Siddha Tradition & Vasi Yoga',
    specializationKey: 'siddha',
    portrait: POOJAI_ASSETS.guruSiddhaYogi,
    yearsOfService: '42+ Years',
    fullBioTa:
      'தவயோகி ஸ்ரீ அகஸ்தியானந்த சுவாமிகள் பொதிகை மலை அடிவாரத்தில் அமைந்துள்ள தபோவன மடத்தில் சித்தர்களின் ஞான மரபைக் காத்து வருகிறார். திருமூலர் அருளிய திருமந்திரம், அகத்தியர் ஞானம் மற்றும் போகர் சித்தர் நூல்களின் உட்பொருளை எளிய மக்களுக்கும் புரியும்படி ஆன்மீகச் சொற்பொழிவுகள் மற்றும் பௌர்ணமி தியான முகாம்கள் மூலம் வழங்கி வருகிறார்.',
    fullBioEn:
      'Presiding over the Pothigai Siddhar Tapovanam near Courtallam, Sri Agasthiyananda Swamigal preserves the living Tamil Siddhar lineage. Through full-moon meditation retreats and lucid discourses on Thirumandiram and Agathiyar texts, he guides seekers from outer ritual to inner stillness.',
    spiritualBackgroundTa:
      'இளமைக் காலத்திலேயே சதுரகிரி மற்றும் பொதிகை மலைக் குகைகளில் பல ஆண்டுகள் மௌனத் தவம் மேற்கொண்டு, பாரம்பரிய சித்த குருபரம்பரையில் தீட்சை பெற்றவர்.',
    spiritualBackgroundEn:
      'Spent formative years in silent penance across the Saduragiri and Pothigai hills before receiving direct Siddha lineage initiation to serve householders and monastics alike.',
    teachingsTa: [
      'திருமந்திரத்தின் அட்டாங்க யோகமும் மூச்சு நெறிப்படுத்துதலும்',
      'மனம் ஒருமைப்பட பௌர்ணமி இரவு தியான சாதனை',
      'உணவும் ஒழுக்கமும் சார்ந்த சித்தர் காயகல்ப வாழ்வியல்',
      'சராசரி வாழ்வில் கருணை மற்றும் ஜீவகாருண்ய நெறி',
    ],
    teachingsEn: [
      'Ashtanga Yoga and pranic regulation based on Thirumoolar Thirumandiram',
      'Full-moon contemplative meditation sessions for mental clarity',
      'Siddhar Kayakalpa lifestyle aligning diet, breath, and ethical conduct',
      'Compassion and Jeevakarunya as the foundation of daily spirituality',
    ],
    associatedTemplesTa: [
      'சதுரகிரி சுந்தரமகாலிங்கம் மலைக்கோவில்',
      'குற்றாலநாதர் திருக்கோவில், குற்றாலம்',
      'பழனி மலை முருகன் சந்நிதி',
    ],
    associatedTemplesEn: [
      'Sathuragiri Sundaramahalingam Hill Shrine',
      'Kutralanathar Temple, Courtallam',
      'Palani Dhandayuthapani Hill Shrine',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruSiddhaYogi,
        captionTa: 'தபோவன மடத்தில் காலை மௌன தியானம்',
        captionEn: 'Morning silent meditation at Tapovanam courtyard',
      },
      {
        src: POOJAI_ASSETS.palmManuscript,
        captionTa: 'தொன்மையான சித்தர் ஓலைச்சுவடி ஆய்வு',
        captionEn: 'Preserved Siddhar palm-leaf manuscript study',
      },
      {
        src: POOJAI_ASSETS.spiritualYatra,
        captionTa: 'பக்தர்களுடன் மலைத்தல ஆன்மீக யாத்திரை',
        captionEn: 'Sacred hill pilgrimage with seekers',
      },
    ],
    contactPhone: '+91 94431 28076',
    contactEmail: 'tapovanam@askaanmeegam.org',
  },
  {
    id: 'guru-raghavendra-sastrigal',
    nameTa: 'ஜோதிட வித்வான் ஸ்ரீ ராகவேந்திர சாஸ்திரிகள்',
    nameEn: 'Jyotisha Vidwan Sri Raghavendra Sastrigal',
    titleTa: 'வேத ஜோதிடம் & பரிகார ஆலோசகர்',
    titleEn: 'Vedic Astrology & Parihara Mentor',
    organizationTa: 'ஸ்ரீ தட்சிணாமூர்த்தி ஜோதிட ஆராய்ச்சி நிலையம்',
    organizationEn: 'Sri Dakshinamurthy Jyotisha Research Centre',
    locationTa: 'கும்பகோணம், தஞ்சாவூர்',
    locationEn: 'Kumbakonam, Thanjavur',
    shortBioTa:
      'நவக்கிரகத் தல பரிகார பூஜைகள், வாக்கிய பஞ்சாங்க கணிதம் மற்றும் ஓலைச்சுவடி ஜோதிட வழிகாட்டுதலில் 28 ஆண்டுகள் அனுபவம் மிக்க ஆன்மீக அறிஞர்.',
    shortBioEn:
      'Renowned Vedic astrologer and Vakya Panchangam scholar with 28 years of experience guiding authentic Navagraha Parihara Poojas and Muhurtham planning.',
    specializationTa: 'வேத ஜோதிடம் & பரிகார பூஜைகள்',
    specializationEn: 'Vedic Astrology & Parihara Pooja',
    specializationKey: 'vedic-astrology',
    portrait: POOJAI_ASSETS.guruVedicAstrologer,
    yearsOfService: '28+ Years',
    fullBioTa:
      'ஜோதிட வித்வான் ஸ்ரீ ராகவேந்திர சாஸ்திரிகள் அவர்கள் காவிரி டெல்டா பகுதியில் உள்ள நவக்கிரகத் திருத்தலங்களின் பாரம்பரிய பரிகார முறைகளை நுணுக்கமாக ஆய்வு செய்து வருகிறார். பயமுறுத்தும் மூடநம்பிக்கைகளைத் தவிர்த்து, எளிய ஸ்லோகங்கள், தான தர்மங்கள் மற்றும் குறிப்பிட்ட நட்சத்திர தல வழிபாடுகள் மூலம் மன அமைதி பெறும் வழிகளைப் பக்தர்களுக்கு அருளுகிறார்.',
    fullBioEn:
      'Sri Raghavendra Sastrigal researches classical Tamil Vakya Panchangam and Kaveri delta Navagraha traditions. Rejecting fear-based remedies, he guides devotees toward sincere mantra recitation, charitable giving, and temple-specific Parihara Poojas tailored to one’s Janma Nakshatra.',
    spiritualBackgroundTa:
      'கும்பகோணம் மற்றும் மயிலாடுதுறை சமஸ்கிருதக் கல்லூரிகளில் ஜோதிஷ சிரோமணி பட்டம் பெற்று, பழமையான தமிழ் ஓலைச்சுவடி ஜோதிட நூல்களைத் தொகுத்து வருகிறார்.',
    spiritualBackgroundEn:
      'Earned his Jyotisha Siromani degree in Kumbakonam and dedicated two decades to cataloguing rare Tamil and Sanskrit palm-leaf astronomical manuscripts.',
    teachingsTa: [
      'ஜென்ம நட்சத்திரத்திற்கேற்ற ஆலய வழிபாட்டு முறைகள்',
      'ராகு, கேது, சனிப் பெயர்ச்சி காலங்களில் செய்ய வேண்டிய எளிய தானங்கள்',
      'வீடு, தொழில் சுப முகூர்த்த நேரங்களைத் தேர்ந்தெடுக்கும் சாஸ்திர விதிகள்',
      'நவக்கிரக தோத்திரப் பாராயணப் பயிற்சி',
    ],
    teachingsEn: [
      'Janma Nakshatra specific temple worship and star-tree offerings',
      'Compassionate charity and simple prayers during planetary transits',
      'Classical Muhurtham selection principles for home and auspicious beginnings',
      'Structured Navagraha Stotram chanting workshops',
    ],
    associatedTemplesTa: [
      'சூரியனார் கோவில் & நவக்கிரகத் தலங்கள், கும்பகோணம்',
      'சுவாமிமலை முருகன் திருக்கோவில்',
      'ஆலங்குடி ஆபத்சகாயேஸ்வரர் குரு தலம்',
    ],
    associatedTemplesEn: [
      'Suryanar Koil & Navagraha Circuit, Kumbakonam',
      'Swamimalai Murugan Temple',
      'Alangudi Guru Sthalam Temple',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruVedicAstrologer,
        captionTa: 'பழமையான ஜோதிட ஓலைச்சுவடி வாசிப்பு',
        captionEn: 'Examining ancestral palm-leaf Jyotisha manuscripts',
      },
      {
        src: POOJAI_ASSETS.poojaiParihara,
        captionTa: 'நவக்கிரக தீப பரிகார வழிபாடு',
        captionEn: 'Traditional nine-lamp Navagraha Parihara offering',
      },
      {
        src: POOJAI_ASSETS.palmManuscript,
        captionTa: 'பஞ்சாங்க மற்றும் நட்சத்திர குறிப்புச் சுவடிகள்',
        captionEn: 'Classical Panchangam archival palm leaves',
      },
    ],
    contactPhone: '+91 98424 19033',
    contactEmail: 'jyotisham@askaanmeegam.org',
  },
  {
    id: 'guru-meenakshi-devi-upasakar',
    nameTa: 'ஸ்ரீ வித்யா உபாசகி திருமதி மீனாட்சி அம்மாள்',
    nameEn: 'Sri Vidya Upasaki Smt. Meenakshi Ammal',
    titleTa: 'சக்தி வழிபாடு & லலிதா சகஸ்ரநாம ஆசிரியை',
    titleEn: 'Devi Upasana & Lalitha Sahasranama Mentor',
    organizationTa: 'மதுரை ஸ்ரீ சக்ர ஆன்மீக பீடம்',
    organizationEn: 'Madurai Sri Chakra Spiritual Peedam',
    locationTa: 'மதுரை, தமிழ்நாடு',
    locationEn: 'Madurai, Tamil Nadu',
    shortBioTa:
      'ஸ்ரீ சக்ர நவாவரண பூஜை, லலிதா சகஸ்ரநாம பாராயணம் மற்றும் இல்லத்தரசிகளுக்கான பௌர்ணமி விளக்கு பூஜை நெறிகளைக் கற்பிக்கும் ஆன்மீகத் தாய்.',
    shortBioEn:
      'Respected Devi Upasaki teaching Sri Chakra Navavarana worship, accurate Lalitha Sahasranama chanting, and sacred Pournami Vilakku Pooja across Tamil Nadu.',
    specializationTa: 'சக்தி வழிபாடு & பூஜை நெறி',
    specializationEn: 'Devi Upasana & Ritual Guidance',
    specializationKey: 'devi-upasana',
    portrait: POOJAI_ASSETS.guruAmmanUpasakar,
    yearsOfService: '30+ Years',
    fullBioTa:
      'திருமதி மீனாட்சி அம்மாள் அவர்கள் மதுரையில் ஸ்ரீ சக்ர ஆன்மீக பீடத்தை நிறுவி, பெண்களும் குடும்பத்தினரும் இணைந்து செய்யும் கூட்டுப் பிரார்த்தனைகள், நவராத்திரி கொலு வழிபாடு மற்றும் அபிராமி அந்தாதி பாராயணங்களை நடத்தி வருகிறார். தூய பக்தியும் அன்பும் கொண்ட சக்தி உபாசனையால் குடும்ப ஒற்றுமையும் மனநிம்மதியும் பெருகுவதை விளக்குகிறார்.',
    fullBioEn:
      'Founder of the Madurai Sri Chakra Spiritual Peedam, Smt. Meenakshi Ammal has mentored thousands of families in Devi worship, Abhirami Anthathi recitation, and Navaratri Kolu traditions. Her teachings highlight inner strength, family harmony, and devotional grace.',
    spiritualBackgroundTa:
      'மதுரை மீனாட்சி அம்மன் சந்நிதியின் பாரம்பரிய உபாசகர் மரபில் பயிற்சி பெற்று, கடந்த 30 ஆண்டுகளாகத் தமிழகம் முழுவதும் 500-க்கும் மேற்பட்ட திருவிளக்கு பூஜைகளை ஒருங்கிணைத்துள்ளார்.',
    spiritualBackgroundEn:
      'Trained in the traditional Devi Upasana lineage of Madurai, she has coordinated over 500 community Thiruvilakku Poojas and Sanskrit-Tamil devotional study circles.',
    teachingsTa: [
      'ஸ்ரீ லலிதா சகஸ்ரநாமம் பிழையற்ற உச்சரிப்பு & பொருள் விளக்கம்',
      'வெள்ளிக்கிழமை மற்றும் பௌர்ணமி திருவிளக்கு பூஜை முறைகள்',
      'அபிராமி அந்தாதி மற்றும் சௌந்தர்ய லஹரி பாராயண சக்தி',
      'நவராத்திரி ஒன்பது நாட்களும் செய்ய வேண்டிய அலங்கார நைவேத்தியங்கள்',
    ],
    teachingsEn: [
      'Clear pronunciation and inner meaning of Sri Lalitha Sahasranamam',
      'Friday and Full-Moon Thiruvilakku (sacred lamp) Pooja procedures',
      'Devotional insights from Abhirami Anthathi and Soundarya Lahari',
      'Traditional nine-day Navaratri worship and sacred Naivedyam guides',
    ],
    associatedTemplesTa: [
      'அருள்மிகு மீனாட்சி சுந்தரேஸ்வரர் திருக்கோவில், மதுரை',
      'திருக்கடையூர் அபிராமி அம்மன் திருக்கோவில்',
      'சமயபுரம் மாரியம்மன் திருக்கோவில்',
    ],
    associatedTemplesEn: [
      'Arulmigu Meenakshi Sundareswarar Temple, Madurai',
      'Thirukadaiyur Abhirami Amman Temple',
      'Samayapuram Mariamman Temple',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruAmmanUpasakar,
        captionTa: 'ஸ்ரீ சக்ர பீடத்தில் நவாவரண வழிபாடு',
        captionEn: 'Devotional session at Sri Chakra Spiritual Peedam',
      },
      {
        src: POOJAI_ASSETS.poojaiDaily,
        captionTa: 'மங்களகரமான திருவிளக்கு & மல்லிகை அலங்காரம்',
        captionEn: 'Traditional kuthuvilakku lamps with fresh jasmine',
      },
      {
        src: POOJAI_ASSETS.poojaiSpecial,
        captionTa: 'பௌர்ணமி கலச ஆவாஹன பூஜை',
        captionEn: 'Full-moon Kalasa Pooja arrangement',
      },
    ],
    contactPhone: '+91 98421 67409',
    contactEmail: 'srividya@askaanmeegam.org',
  },
  {
    id: 'guru-narayanan-bhattar',
    nameTa: 'ஸ்ரீ வைகானச ஸ்ரீநாராயண பட்டர்',
    nameEn: 'Sri Vaikhanasa Narayana Bhattar',
    titleTa: 'திவ்ய தேச பெருமாள் வழிபாட்டு ஆச்சாரியார்',
    titleEn: 'Divya Desam & Vaishnava Acharya',
    organizationTa: 'ஸ்ரீ ரங்கநாத வேத மடம்',
    organizationEn: 'Sri Ranganatha Veda Madam',
    locationTa: 'ஸ்ரீரங்கம், திருச்சி',
    locationEn: 'Srirangam, Tiruchirappalli',
    shortBioTa:
      'நாலாயிர திவ்ய பிரபந்த பாராயணம், சுதர்சன ஹோமம் மற்றும் ஏகாதசி விரத வழிபாட்டு நெறிகளை வழிகாட்டும் வைணவப் பெரியார்.',
    shortBioEn:
      'Vaishnava Acharya dedicated to Nalayira Divya Prabandham, Sri Sudarshana Homam, and traditional Ekadashi & Vaikhanasa temple worship.',
    specializationTa: 'வைணவ ஆகமம் & திவ்ய பிரபந்தம்',
    specializationEn: 'Vaishnava Agama & Prabandham',
    specializationKey: 'vaishnava',
    portrait: POOJAI_ASSETS.guruVaishnavaAcharya,
    yearsOfService: '32+ Years',
    fullBioTa:
      'ஸ்ரீ நாராயண பட்டர் அவர்கள் பூலோக வைகுண்டம் எனப் போற்றப்படும் ஸ்ரீரங்கம் திருத்தல மரபில் வளர்ந்து, வைகானச மற்றும் பாஞ்சராத்திர ஆகம முறைகளில் ஆழ்ந்த புலமை பெற்றவர். மார்கழி மாத திருப்பாவை உபன்யாசங்கள் மற்றும் ஸ்ரீ சுதர்சன மகா மந்திர ஹோமங்கள் மூலம் உலகெங்கும் உள்ள பக்தர்களுக்குப் பெருமாளின் சரணாகதி தத்துவத்தை எடுத்துரைத்து வருகிறார்.',
    fullBioEn:
      'Steeped in the sacred traditions of Srirangam, Sri Narayana Bhattar is an authority in Vaikhanasa Agama and Tamil Azhwar hymns. He leads Margazhi Thiruppavai discourses and Sri Sudarshana Homams to nurture devotion and peace among seekers worldwide.',
    spiritualBackgroundTa:
      'ஸ்ரீரங்கம் வேத பாடசாலையில் 15 ஆண்டுகள் வைகானச ஆகமமும், நாலாயிர திவ்ய பிரபந்தமும் கற்று ஆச்சாரியப் பட்டம் பெற்றவர்.',
    spiritualBackgroundEn:
      'Completed 15 years of intensive study in Vaikhanasa Agama and Nalayira Divya Prabandham at the Srirangam Veda Patashala.',
    teachingsTa: [
      'ஆண்டாளின் திருப்பாவை & விஷ்ணு சகஸ்ரநாம தியானம்',
      'ஏகாதசி விரதம் மற்றும் துவாதசி பாரணை நெறிமுறைகள்',
      'ஸ்ரீ சுதர்சன ஹோமம் மற்றும் துளசி அர்ச்சனையின் நற்பலன்கள்',
      'ஆழ்வார்களின் சரணாகதி தத்துவமும் தினசரி ஒழுக்கமும்',
    ],
    teachingsEn: [
      'Margazhi Thiruppavai contemplation and Vishnu Sahasranama chanting',
      'Authentic Ekadashi fasting and Dwadashi Parana observances',
      'Benefits of Sri Sudarshana Homam and sacred Tulasi archana',
      'Azhwar philosophy of Sharanagati in everyday family life',
    ],
    associatedTemplesTa: [
      'ஸ்ரீ ரங்கநாதசுவாமி திருக்கோவில், ஸ்ரீரங்கம்',
      'ஸ்ரீ வரதராஜ பெருமாள் திருக்கோவில், காஞ்சிபுரம்',
      'ஸ்ரீவில்லிபுத்தூர் ஆண்டாள் திருக்கோவில்',
    ],
    associatedTemplesEn: [
      'Sri Ranganathaswamy Temple, Srirangam',
      'Sri Varadaraja Perumal Temple, Kanchipuram',
      'Srivilliputhur Andal Temple',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruVaishnavaAcharya,
        captionTa: 'ஆலய சிற்ப மண்டபத்தில் ஆச்சாரிய தரிசனம்',
        captionEn: 'Acharya at the carved temple mandapam',
      },
      {
        src: POOJAI_ASSETS.poojaiFestival,
        captionTa: 'மார்கழி உற்சவ திருக்கோவில் வழிபாடு',
        captionEn: 'Margazhi temple festival celebration',
      },
      {
        src: POOJAI_ASSETS.bannerGopuram,
        captionTa: 'புண்ணிய திருக்கோவில் ராஜகோபுர தரிசனம்',
        captionEn: 'Sacred Rajagopuram at golden sunrise',
      },
    ],
    contactPhone: '+91 94433 81205',
    contactEmail: 'srirangam@askaanmeegam.org',
  },
  {
    id: 'guru-thirumurai-kalyanasundaram',
    nameTa: 'திருமுறை ஓதுவார் ஸ்ரீ கல்யாணசுந்தரம்',
    nameEn: 'Thirumurai Oduvar Sri Kalyanasundaram',
    titleTa: 'பன்னிரு திருமுறை & பக்தி இசை குரு',
    titleEn: 'Panniru Thirumurai & Devotional Guru',
    organizationTa: 'திருவாவடுதுறை திருமுறை இசைப் பயிற்சி மையம்',
    organizationEn: 'Thiruvaduthurai Thirumurai Training Centre',
    locationTa: 'மயிலாடுதுறை, தமிழ்நாடு',
    locationEn: 'Mayiladuthurai, Tamil Nadu',
    shortBioTa:
      'தேவாரம், திருவாசகம் மற்றும் திருப்புகழ் பண்ணிசைப் பாடல்களைச் சுத்தமான தமிழ் உச்சரிப்புடன் கற்றுக்கொடுக்கும் இசை ஆன்மீக குரு.',
    shortBioEn:
      'Traditional Tamil Oduvar preserving ancient Pann music of Thevaram, Thiruvasagam, and Thiruppugazh while teaching devotees soulful devotional singing.',
    specializationTa: 'பன்னிரு திருமுறை & பக்தி வழிபாடு',
    specializationEn: 'Thirumurai Hymns & Temple Music',
    specializationKey: 'thirumurai',
    portrait: POOJAI_ASSETS.guruThevaramMaster,
    yearsOfService: '22+ Years',
    fullBioTa:
      'திருமுறை ஓதுவார் ஸ்ரீ கல்யாணசுந்தரம் அவர்கள் தேவாரப் பண்ணிசையைப் பாதுகாப்பதோடு, இளைய தலைமுறையினருக்குத் தமிழ் மந்திரங்களின் இனிமையையும் பக்தி நெறியையும் கற்பித்து வருகிறார். வாரந்தோறும் இணைய வழியிலும் நேரடியாகவும் திருவாசகம் முற்றோதல் நிகழ்வுகளை வழிநடத்துகிறார்.',
    fullBioEn:
      'Sri Kalyanasundaram Oduvar is dedicated to keeping ancient Tamil Pann melodies alive for new generations. He leads weekly online and temple-courtyard Thiruvasagam Mutrodal recitals, helping devotees experience divine grace through pure Tamil hymns.',
    spiritualBackgroundTa:
      'திருவாவடுதுறை ஆதீன திருமுறைப் பள்ளியில் பண்ணிசைப் பயிற்சி பெற்று, தமிழகத்தின் பல திருக்கோவில்களில் இசைத் திருத்தொண்டு ஆற்றி வருகிறார்.',
    spiritualBackgroundEn:
      'Trained at the historic Thiruvaduthurai Adheenam Thirumurai school and has offered sacred musical service across major Shiva temples of the Kaveri delta.',
    teachingsTa: [
      'தேவாரம் மற்றும் திருவாசகம் பண்ணிசைப் பாடல் பயிற்சி',
      'அருணகிரிநாதரின் திருப்புகழ் சந்த இசை வகுப்புகள்',
      'பிரதோஷ மற்றும் சிவராத்திரி முற்றோதல் பாராயண வழிகாட்டல்',
      'இல்லத்தில் தினசரி கோளறு திருப்பதிகம் பாடும் முறை',
    ],
    teachingsEn: [
      'Traditional Pann melodic rendering of Thevaram & Thiruvasagam',
      'Rhythmic Tiruppugazh chanting workshops for all age groups',
      'Guidance for Pradosham and Shivaratri continuous Mutrodal recitals',
      'Daily home chanting of Kolaru Thiruppadhigam for inner protection',
    ],
    associatedTemplesTa: [
      'மயூரநாதசுவாமி திருக்கோவில், மயிலாடுதுறை',
      'நடராஜர் திருக்கோவில், சிதம்பரம்',
      'திருவையாறு ஐயாறப்பர் திருக்கோவில்',
    ],
    associatedTemplesEn: [
      'Mayuranathaswamy Temple, Mayiladuthurai',
      'Thillai Nataraja Temple, Chidambaram',
      'Aiyarappar Temple, Thiruvaiyaru',
    ],
    gallery: [
      {
        src: POOJAI_ASSETS.guruThevaramMaster,
        captionTa: 'சந்நிதி முன்பு திருமுறை ஓலைச்சுவடி பாராயணம்',
        captionEn: 'Chanting Thirumurai hymns from palm-leaf text',
      },
      {
        src: POOJAI_ASSETS.poojaiFestival,
        captionTa: 'சிவாலய திருவிழா இசை வழிபாடு',
        captionEn: 'Temple festival devotional music gathering',
      },
      {
        src: POOJAI_ASSETS.poojaiTemple,
        captionTa: 'சோழர் திருக்கோவில் பிரகாரத் தரிசனம்',
        captionEn: 'Chola temple courtyard darshan',
      },
    ],
    contactPhone: '+91 97890 54321',
    contactEmail: 'thirumurai@askaanmeegam.org',
  },
];

/**
 * Editable data array for the 6 Additional Poojai Categories.
 */
export const POOJAI_CATEGORIES: PoojaiCategoryItem[] = [
  {
    id: 'cat-daily-poojas',
    titleTa: 'தினசரி பூஜைகள்',
    titleEn: 'Daily Poojas',
    subtitleTa: 'நித்ய வழிபாடு & இல்லப் பூஜை',
    subtitleEn: 'Nithya Puja & Home Worship',
    descriptionTa:
      'காலை மற்றும் மாலை வேளைகளில் தீபம் ஏற்றி, மலர் தூவி, இறைநாமம் ஜபித்து இல்லத்தில் தெய்வீக சாந்தியை நிலைநிறுத்தும் அன்றாட வழிபாட்டு முறைகள்.',
    descriptionEn:
      'Morning and evening home rituals with brass oil lamps, fresh flowers, and sacred mantras to invite serenity and positive spiritual energy.',
    image: POOJAI_ASSETS.poojaiDaily,
    idealTimingTa: 'பிரம்ம முகூர்த்தம் (காலை 4:30 – 6:00) & பிரதோஷ மாலை (மாலை 6:00 – 7:00)',
    idealTimingEn: 'Brahma Muhurtham (4:30 – 6:00 AM) & Dusk Sandhya (6:00 – 7:00 PM)',
    ritualsTa: [
      'பஞ்சதீபம் அல்லது பசு நெய் விளக்கேற்றுதல்',
      'விநாயகர், குலதெய்வம் மற்றும் இஷ்ட தெய்வ வந்தனம்',
      'தூப தீப ஆராதனை மற்றும் பழம் நைவேத்தியம்',
      'தேவாரம், திருப்பாவை அல்லது கந்த சஷ்டி கவச பாராயணம்',
    ],
    ritualsEn: [
      'Lighting brass kuthuvilakku with pure cow ghee or sesame oil',
      'Opening prayers to Sri Vinayaka, Kuladeivam, and Ishta Devata',
      'Incense, camphor arathi, and simple fruit/milk naivedyam',
      'Recitation of Thevaram, Thiruppavai, or Kanda Sashti Kavasam',
    ],
  },
  {
    id: 'cat-special-poojas',
    titleTa: 'சிறப்பு பூஜைகள்',
    titleEn: 'Special Poojas',
    subtitleTa: 'கலச ஆவாஹனம் & சங்கல்ப வழிபாடு',
    subtitleEn: 'Kalasa & Sankalpa Rituals',
    descriptionTa:
      'பிறந்தநாள், சஷ்டியப்தபூர்த்தி, கிரகப்பிரவேசம் மற்றும் குடும்ப நலனுக்காகச் சிறப்புக் கலசம் வைத்து சாஸ்திர முறைப்படி செய்யப்படும் மங்கள பூஜைகள்.',
    descriptionEn:
      'Auspicious Sankalpa ceremonies with consecrated Kalasam for birthdays, Grihapravesham, Shashtiabdapoorthi, and family harmony.',
    image: POOJAI_ASSETS.poojaiSpecial,
    idealTimingTa: 'சுப முகூர்த்த தினங்கள், பௌர்ணமி & வளர்பிறை நன்னாட்கள்',
    idealTimingEn: 'Shubha Muhurtham days, Pournami & Waxing Moon mornings',
    ritualsTa: [
      'புண்ணியாகவாசனம் மற்றும் மகா சங்கல்பம்',
      'பூர்ண கும்ப கலச ஆவாஹனம் மற்றும் ஷோடசோபசார பூஜை',
      'அஷ்டோத்திர சத நாமாவளி & சகஸ்ரநாம அர்ச்சனை',
      'மகா பூர்ணாஹுதி மற்றும் குரு ஆசீர்வாதம்',
    ],
    ritualsEn: [
      'Punyahavachanam purification and family Maha Sankalpam',
      'Sacred Kalasa Avahanam with mango leaves and Shodashopachara Pooja',
      'Ashtothara & Sahasranama floral archana',
      'Maha Deeparadhana and elders’ Vedic blessings',
    ],
  },
  {
    id: 'cat-temple-worship',
    titleTa: 'கோவில் வழிபாடுகள்',
    titleEn: 'Temple Worship',
    subtitleTa: 'அபிஷேகம் & திருக்கோவில் தரிசன நெறி',
    subtitleEn: 'Abhishekam & Temple Darshan',
    descriptionTa:
      'ஆலயங்களில் நிகழும் ஆறுகால அபிஷேகம், பிரதோஷ நந்தி வழிபாடு, கிரிவலம் மற்றும் ஆகம முறைப்படியான திருக்கோவில் தரிசன வழிகாட்டுதல்.',
    descriptionEn:
      'Authentic temple customs covering six-kala Abhishekam, Pradosham Nandi worship, Girivalam etiquette, and Agama darshan protocols.',
    image: POOJAI_ASSETS.poojaiTemple,
    idealTimingTa: 'உஷத்காலம் (காலை 6:00), உச்சிகாலம் (மதியம் 12:00), சாயரட்சை (மாலை 6:00)',
    idealTimingEn: 'Ushatkalam (6:00 AM), Uchikalam (12:00 PM) & Sayarakshai (6:00 PM)',
    ritualsTa: [
      'கோபுர தரிசனம் & கொடிமர நமஸ்காரம்',
      'பால், தேன், சந்தனம், பஞ்சாமிர்த அபிஷேகப் பொருட்கள் சமர்ப்பித்தல்',
      'பிரகார வலம் வருதல் மற்றும் மௌன தியானம்',
      'சண்டிகேஸ்வரர் சந்நிதி தரிசன நெறிமுறை',
    ],
    ritualsEn: [
      'Gopuram darshan and prostration near the temple Kodimaram',
      'Sacred Abhishekam offerings of milk, sandalwood, and panchamirtam',
      'Clockwise Prakaram circumambulation in mindful silence',
      'Traditional concluding darshan etiquette at sanctums',
    ],
  },
  {
    id: 'cat-homams',
    titleTa: 'ஹோமங்கள்',
    titleEn: 'Sacred Homams',
    subtitleTa: 'வேத அக்னி வழிபாடு & மந்திர சக்தி',
    subtitleEn: 'Vedic Fire Rituals',
    descriptionTa:
      'கணபதி ஹோமம், நவக்கிரக ஹோமம், ஆயுஷ் ஹோமம், சுதர்சன ஹோமம் மற்றும் சண்டி ஹோமம் ஆகியவை தகுந்த வேத குருமார்களின் தலைமையில் நடத்தப்படுகின்றன.',
    descriptionEn:
      'Transformative Vedic fire ceremonies including Ganapathi, Ayush, Navagraha, Sudarshana, and Chandi Homams guided by seasoned Acharyas.',
    image: POOJAI_ASSETS.poojaiHomam,
    idealTimingTa: 'அதிகாலை பிரம்ம முகூர்த்தம் முதல் காலை 10:30 வரை',
    idealTimingEn: 'Early morning Brahma Muhurtham through 10:30 AM',
    ritualsTa: [
      'விக்னேஸ்வர பூஜை மற்றும் அக்னி பிரதிஷ்டை',
      'சமித்து, பசு நெய், நவதானிய மற்றும் மூலிகை ஆஹுதிகள்',
      'மூல மந்திர ஜபத்துடன் 108 / 1008 ஆஹுதி சமர்ப்பணம்',
      'பூர்ணாஹுதி & வசோர்தாரா ரட்சை பிரசாதம்',
    ],
    ritualsEn: [
      'Vigneshwara Pooja and sacred Agni Pratishtha in Homa Kundam',
      'Offerings of sacred Samithu twigs, pure cow ghee, and herbs',
      '108 / 1008 mantra Ahutis recited in unified Vedic cadence',
      'Maha Purnahuti and sacred Raksha (vibhuti/kumkum) blessing',
    ],
  },
  {
    id: 'cat-parihara-poojas',
    titleTa: 'பரிகார பூஜைகள்',
    titleEn: 'Parihara Poojas',
    subtitleTa: 'கிரக தோஷ நிவர்த்தி & நட்சத்திர சாந்தி',
    subtitleEn: 'Planetary & Karma Remedial Poojas',
    descriptionTa:
      'நவக்கிரக தோஷம், சனி தோஷம், ராகு-கேது பரிகாரம் மற்றும் ஜென்ம நட்சத்திர சாந்தி ஆகியவற்றுக்கான சாஸ்திர சுத்தமான ஆலயப் பரிகார வழிபாடுகள்.',
    descriptionEn:
      'Compassionate, scripture-grounded remedial prayers for Navagraha alignment, Rahu-Ketu Shanti, and Janma Nakshatra harmony.',
    image: POOJAI_ASSETS.poojaiParihara,
    idealTimingTa: 'சனிக்கிழமை, செவ்வாய், அமாவாசை & குறிப்பிட்ட நட்சத்திர தினங்கள்',
    idealTimingEn: 'Saturdays, Tuesdays, Amavasai & native Nakshatra days',
    ritualsTa: [
      'நவக்கிரக நவதானிய மற்றும் ஒன்பது அகல் தீப வழிபாடு',
      'எள் தீபம், நெய் தீபம் மற்றும் வன்னி/வில்வ அர்ச்சனை',
      'தில ஹோமம் மற்றும் அன்னதான தர்ம சங்கல்பம்',
      'குருபகவான் & தட்சிணாமூர்த்தி ஸ்தோத்திர பாராயணம்',
    ],
    ritualsEn: [
      'Nine-lamp Navagraha diya lighting with sacred grains',
      'Sesame oil lamp offerings and Vilva/Vanni leaf archana',
      'Charitable Annadanam Sankalpam paired with Shanti prayers',
      'Recitation of Dakshinamurthy and Navagraha Stotrams',
    ],
  },
  {
    id: 'cat-festival-worship',
    titleTa: 'பண்டிகை வழிபாடுகள்',
    titleEn: 'Festival Worship',
    subtitleTa: 'மகா உற்சவங்கள் & விரத சிறப்புகள்',
    subtitleEn: 'Grand Utsavams & Sacred Festivals',
    descriptionTa:
      'மகா சிவராத்திரி, தைப்பூசம், கந்த சஷ்டி, நவராத்திரி, கார்த்திகை தீபம் மற்றும் திருப்பாவை மார்கழி உற்சவங்களுக்கான முழுமையான வழிபாட்டு நெறிகள்.',
    descriptionEn:
      'Festive worship traditions for Maha Shivaratri, Thaipusam, Skanda Sashti, Navaratri, Karthigai Deepam, and Margazhi celebrations.',
    image: POOJAI_ASSETS.poojaiFestival,
    idealTimingTa: 'தமிழ் மாத விசேஷ உற்சவத் திருநாட்கள்',
    idealTimingEn: 'Auspicious Tamil calendar festival dates',
    ritualsTa: [
      'திருவிழா தோரண அலங்காரம் & மாவிளக்கு / பால் குடம் வழிபாடு',
      'சிறப்பு நிவேதனம் (சர்க்கரைப் பொங்கல், கொழுக்கட்டை, சுண்டல்)',
      'ஆலய உற்சவ மூர்த்தி வீதியுலா & மகா தீபாராதனை',
      'கூட்டுப் பஜனை, திருமுறை மற்றும் திவ்ய பிரபந்த பாராயணம்',
    ],
    ritualsEn: [
      'Mango-leaf toran adornment and traditional festive lamp rows',
      'Authentic festive Naivedyam offerings prepared with devotion',
      'Temple Utsavar procession participation and Maha Deeparadhana',
      'Community bhajans, Thirumurai, and sacred scripture chanting',
    ],
  },
];
