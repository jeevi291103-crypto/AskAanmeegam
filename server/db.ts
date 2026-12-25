import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { isRemovedDailyCategory } from './security.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');
const DB_PATH = path.join(DATA_DIR, 'ask-aanmeegam.sqlite');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initializeDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      mobile TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      is_verified INTEGER NOT NULL DEFAULT 1,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_mobile_nonempty
      ON users(mobile)
      WHERE mobile != '';

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      token_hash TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK(role IN ('customer', 'admin')),
      subject_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS otp_verifications (
      id TEXT PRIMARY KEY,
      purpose TEXT NOT NULL CHECK(purpose IN ('register', 'reset_password')),
      identifier TEXT NOT NULL,
      otp_hash TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      max_attempts INTEGER NOT NULL DEFAULT 5,
      resend_after TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      consumed_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      section TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      name_ta TEXT NOT NULL,
      name_en TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS daily_updates (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL,
      title_en TEXT NOT NULL,
      title_ta TEXT NOT NULL,
      category_en TEXT NOT NULL,
      category_ta TEXT NOT NULL,
      summary_en TEXT NOT NULL,
      summary_ta TEXT NOT NULL,
      details_en TEXT NOT NULL,
      details_ta TEXT NOT NULL,
      highlight_en TEXT NOT NULL DEFAULT '',
      highlight_ta TEXT NOT NULL DEFAULT '',
      icon_name TEXT NOT NULL DEFAULT 'Sparkles',
      image_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS festivals (
      id TEXT PRIMARY KEY,
      name_en TEXT NOT NULL,
      name_ta TEXT NOT NULL,
      tamil_month TEXT NOT NULL,
      gregorian_date TEXT NOT NULL,
      day_en TEXT NOT NULL DEFAULT '',
      day_ta TEXT NOT NULL DEFAULT '',
      importance_en TEXT NOT NULL,
      importance_ta TEXT NOT NULL,
      traditional_importance_en TEXT NOT NULL DEFAULT '',
      traditional_importance_ta TEXT NOT NULL DEFAULT '',
      rituals_en TEXT NOT NULL,
      rituals_ta TEXT NOT NULL,
      relevant_info_en TEXT NOT NULL DEFAULT '',
      relevant_info_ta TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS aanmeegathagavalar (
      id TEXT PRIMARY KEY,
      name_ta TEXT NOT NULL,
      name_en TEXT NOT NULL,
      designation_ta TEXT NOT NULL DEFAULT 'ஆன்மீகத் தகவலாளர்',
      designation_en TEXT NOT NULL DEFAULT 'Aanmeega Thagavalar',
      city_ta TEXT NOT NULL DEFAULT '',
      city_en TEXT NOT NULL DEFAULT '',
      experience_ta TEXT NOT NULL DEFAULT '',
      experience_en TEXT NOT NULL DEFAULT '',
      short_intro_ta TEXT NOT NULL,
      short_intro_en TEXT NOT NULL,
      full_bio_ta TEXT NOT NULL DEFAULT '',
      full_bio_en TEXT NOT NULL DEFAULT '',
      spiritual_background_ta TEXT NOT NULL DEFAULT '',
      spiritual_background_en TEXT NOT NULL DEFAULT '',
      spiritual_activities_ta TEXT NOT NULL DEFAULT '',
      spiritual_activities_en TEXT NOT NULL DEFAULT '',
      contributions_ta TEXT NOT NULL DEFAULT '',
      contributions_en TEXT NOT NULL DEFAULT '',
      related_events_ta TEXT NOT NULL DEFAULT '',
      related_events_en TEXT NOT NULL DEFAULT '',
      knowledge_category TEXT NOT NULL DEFAULT 'spiritual-discourse',
      knowledge_areas_ta_json TEXT NOT NULL DEFAULT '[]',
      knowledge_areas_en_json TEXT NOT NULL DEFAULT '[]',
      featured_topics_ta_json TEXT NOT NULL DEFAULT '[]',
      featured_topics_en_json TEXT NOT NULL DEFAULT '[]',
      portrait_url TEXT NOT NULL,
      gallery_json TEXT NOT NULL DEFAULT '[]',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS website_content (
      key TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      value_ta TEXT NOT NULL DEFAULT '',
      value_en TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS youtube_settings (
      id TEXT PRIMARY KEY,
      channel_handle TEXT NOT NULL,
      channel_id TEXT NOT NULL,
      channel_url TEXT NOT NULL,
      subscribe_url TEXT NOT NULL,
      channel_name TEXT NOT NULL,
      display_limit INTEGER NOT NULL DEFAULT 8,
      auto_sync INTEGER NOT NULL DEFAULT 1,
      last_synced_at TEXT
    );

    CREATE TABLE IF NOT EXISTS youtube_videos (
      video_id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      title_ta TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'video',
      duration TEXT NOT NULL DEFAULT 'Watch',
      views_label TEXT NOT NULL DEFAULT 'YouTube',
      thumbnail_url TEXT NOT NULL,
      video_url TEXT NOT NULL,
      embed_url TEXT NOT NULL,
      published_at TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS siddhar_profiles (
      id TEXT PRIMARY KEY,
      name_ta TEXT NOT NULL,
      name_en TEXT NOT NULL,
      image_url TEXT NOT NULL DEFAULT '',
      introduction_ta TEXT NOT NULL DEFAULT '',
      introduction_en TEXT NOT NULL DEFAULT '',
      spiritual_background_ta TEXT NOT NULL DEFAULT '',
      spiritual_background_en TEXT NOT NULL DEFAULT '',
      worship_info_ta TEXT NOT NULL DEFAULT '',
      worship_info_en TEXT NOT NULL DEFAULT '',
      related_content_ta TEXT NOT NULL DEFAULT '',
      related_content_en TEXT NOT NULL DEFAULT '',
      is_default INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
  `);

  const festivalCols = db.prepare('PRAGMA table_info(festivals)').all() as Array<{ name: string }>;
  if (!festivalCols.some((c) => c.name === 'image_url')) {
    db.exec("ALTER TABLE festivals ADD COLUMN image_url TEXT NOT NULL DEFAULT '';");
  }

  // Migrate legacy users table if mobile column still carries an unconditional UNIQUE constraint
  const usersSchema = db
    .prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'users'")
    .get() as { sql?: string } | undefined;
  if (usersSchema?.sql && /mobile\s+TEXT\s+NOT\s+NULL\s+UNIQUE/i.test(usersSchema.sql)) {
    db.exec(`
      BEGIN IMMEDIATE;
      ALTER TABLE users RENAME TO users_legacy;
      CREATE TABLE users (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        mobile TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        is_verified INTEGER NOT NULL DEFAULT 1,
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      INSERT INTO users (
        id, full_name, username, mobile, email, password_hash, is_verified, is_active, created_at, updated_at
      )
      SELECT
        id, full_name, username, COALESCE(mobile, ''), email, password_hash, is_verified, is_active, created_at, updated_at
      FROM users_legacy;
      DROP TABLE users_legacy;
      CREATE UNIQUE INDEX IF NOT EXISTS idx_users_mobile_nonempty
        ON users(mobile)
        WHERE mobile != '';
      COMMIT;
    `);
  }

  seedInitialData();
}

function seedInitialData(): void {
  const now = new Date().toISOString();

  // Purge banned categories if any lingered from an older run
  const existingCats = db.prepare('SELECT id, name_ta, name_en FROM categories').all() as Array<{
    id: string;
    name_ta: string;
    name_en: string;
  }>;
  for (const cat of existingCats) {
    if (isRemovedDailyCategory(cat.name_ta) || isRemovedDailyCategory(cat.name_en)) {
      db.prepare('DELETE FROM daily_updates WHERE category_id = ?').run(cat.id);
      db.prepare('DELETE FROM categories WHERE id = ?').run(cat.id);
    }
  }
  const existingUpdates = db
    .prepare('SELECT id, title_ta, title_en, category_ta, category_en FROM daily_updates')
    .all() as Array<{
      id: string;
      title_ta: string;
      title_en: string;
      category_ta: string;
      category_en: string;
    }>;
  for (const row of existingUpdates) {
    if (
      isRemovedDailyCategory(row.title_ta) ||
      isRemovedDailyCategory(row.title_en) ||
      isRemovedDailyCategory(row.category_ta) ||
      isRemovedDailyCategory(row.category_en)
    ) {
      db.prepare('DELETE FROM daily_updates WHERE id = ?').run(row.id);
    }
  }

  // Seed categories if none exist
  const catCount = (db.prepare('SELECT COUNT(*) as cnt FROM categories').get() as { cnt: number }).cnt;
  if (catCount === 0) {
    const insertCat = db.prepare(
      `INSERT INTO categories (id, section, slug, name_ta, name_en, sort_order, is_active, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?)`
    );
    const seedCategories = [
      ['cat-sadhana', 'daily_updates', 'sadhana-peace', 'அமைதி & தியானம்', 'Sadhana & Peace', 1],
      ['cat-panchangam', 'daily_updates', 'vedic-calendar', 'வைதீக கால கணிதம்', 'Vedic Calendar', 2],
      ['cat-nakshatra', 'daily_updates', 'nakshatra-wisdom', 'நட்சத்திர பலன்', 'Nakshatra Wisdom', 3],
      ['cat-vratas', 'daily_updates', 'sacred-vratas', 'விரத நாட்கள்', 'Sacred Vratas', 4],
    ] as const;
    for (const [id, section, slug, nameTa, nameEn, sortOrder] of seedCategories) {
      insertCat.run(id, section, slug, nameTa, nameEn, sortOrder, now);
    }
  }

  // Seed Daily Updates (strictly without the 3 removed categories)
  const updateCount = (db.prepare('SELECT COUNT(*) as cnt FROM daily_updates').get() as { cnt: number }).cnt;
  if (updateCount === 0) {
    const insertUpdate = db.prepare(
      `INSERT INTO daily_updates (
        id, category_id, title_en, title_ta, category_en, category_ta,
        summary_en, summary_ta, details_en, details_ta,
        highlight_en, highlight_ta, icon_name, image_url, sort_order, is_published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
    );
    const rows = [
      [
        'thought-today',
        'cat-sadhana',
        "Today's Spiritual Thought",
        'இன்றைய ஆன்மீக சிந்தனை',
        'Sadhana & Peace',
        'அமைதி & தியானம்',
        'True surrender is not helplessness, but total trust in divine cosmic order.',
        'சரணாகதி என்பது பலவீனம் அல்ல; இறைவன் வகுத்த பிரபஞ்ச நீதியின் மீது வைக்கும் முழுமையான தூய நம்பிக்கை.',
        'When the mind surrenders personal anxiety and performs duty with equanimity, inner peace blossoms effortlessly. Chant the sacred mantra "Om Namah Shivaya" 108 times at twilight.',
        'மனதை அலைபாய விடாமல் இறைவனிடம் ஒப்படைத்து கடமைகளை அமைதியுடன் செய்யும் போது, இறையருள் எளிதில் கிட்டும். அந்தி வேளையில் 108 முறை நமச்சிவாய மந்திரம் ஜபிப்பது நலம் பயக்கும்.',
        'Daily Meditation Tip',
        'தினசரி தியான குறிப்பு',
        'Flame',
        '',
        1,
      ],
      [
        'panchangam-card',
        'cat-panchangam',
        'Daily Panchangam',
        'இன்றைய பஞ்சாங்கம்',
        'Vedic Calendar',
        'வைதீக கால கணிதம்',
        'Auspicious Sashti Thithi with Uttiradam Nakshatra. Ideal for Murugan & Vishnu prayers.',
        'உத்திராட நட்சத்திரம் கூடும் சுப சஷ்டி திதி. முருகன் மற்றும் பெருமாள் வழிபாட்டிற்கு உகந்த நன்னாள்.',
        'Rahu Kalam: 09:00 AM - 10:30 AM. Brahma Muhurtham: 04:30 AM - 05:15 AM. Amrita Kalam occurs between 11:20 AM and 01:05 PM for starting auspicious ventures.',
        'ராகு காலம்: காலை 09:00 - 10:30. பிரம்ம முகூர்த்தம்: காலை 04:30 - 05:15. புதிய காரியங்கள் துவங்குவதற்கு அமிர்த காலம் முற்பகல் 11:20 முதல் மதியம் 01:05 வரை உகந்தது.',
        'Auspicious Sashti',
        'சுப சஷ்டி விரதம்',
        'Calendar',
        '',
        2,
      ],
      [
        'nakshatra-card',
        'cat-nakshatra',
        "Today's Nakshatra",
        'இன்றைய நட்சத்திரம்',
        'Nakshatra Wisdom',
        'நட்சத்திர பலன்',
        'Uttiradam (21st Star) ruled by Surya Bhagavan. Enhances leadership and dharma.',
        'சூரிய பகவானின் ஆதிக்கம் கொண்ட உத்திராட நட்சத்திரம். தர்ம நெறியையும் தலைமைப் பண்பையும் வளர்க்கும்.',
        'Native deities: Lord Vinayaka and Lord Shiva. Lighting a ghee lamp with white lotus petals brings clarity of purpose and professional triumph.',
        'அதிதேவதை: ஸ்ரீ விநாயகர் மற்றும் விஷ்வதேவர்கள். பசு நெய் தீபமிட்டு வெள்ளை தாமரை மலர்களால் அர்ச்சிப்பது உன்னதமான பலன்களைத் தரும்.',
        'Sun Star Power',
        'சூரிய அருளாசி',
        'Sparkles',
        '',
        3,
      ],
      [
        'auspicious-days',
        'cat-vratas',
        'Auspicious Days & Vratas',
        'சுப முகூர்த்த & விரத தினங்கள்',
        'Sacred Vratas',
        'விரத நாட்கள்',
        'Upcoming: Skanda Sashti, Pradosham on Tuesday, and Aipasi Pournami Annabhishekam.',
        'அடுத்து வரும் முக்கிய நாட்கள்: கந்த சஷ்டி, செவ்வாய் பிரதோஷம் மற்றும் ஐப்பசி பவுர்ணமி அன்னாபிஷேகம்.',
        'Aipasi Pournami Annabhishekam at Thanjavur and Gangaikonda Cholapuram is celebrated with sacred rice sanctification, invoking abundance and nourishment for all families.',
        'ஐப்பசி பௌர்ணமி அன்னாபிஷேக நன்னாளில் சிவாலயங்களில் சிவலிங்கத்திற்கு அன்னத்தால் அலங்கரித்து வழிபட்டால் உணவிற்கும் வளத்திற்கும் குறைவே இருக்காது.',
        'Annabhishekam Ahead',
        'அன்னாபிஷேகம்',
        'Sun',
        '',
        4,
      ],
    ] as const;
    for (const r of rows) {
      insertUpdate.run(...r, now, now);
    }
  }

  // Seed Festivals
  const festCount = (db.prepare('SELECT COUNT(*) as cnt FROM festivals').get() as { cnt: number }).cnt;
  if (festCount === 0) {
    const insertFest = db.prepare(
      `INSERT INTO festivals (
        id, name_en, name_ta, tamil_month, gregorian_date, day_en, day_ta,
        importance_en, importance_ta, traditional_importance_en, traditional_importance_ta,
        rituals_en, rituals_ta, relevant_info_en, relevant_info_ta,
        sort_order, is_published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
    );
    const seedFestivals = [
      [
        'fest-1',
        'Panguni Uthiram',
        'பங்குனி உத்திரம்',
        'பங்குனி (Panguni)',
        'March 23, 2027',
        'Tuesday · Full Moon (Pournami) with Uthiram Star',
        'செவ்வாய்க்கிழமை · பௌர்ணமி & உத்திர நட்சத்திரம்',
        'The divine celestial wedding day of Lord Shiva-Parvati, Lord Murugan-Deivanai, and Sri Ranganatha-Andal.',
        'சிவ-பார்வதி, முருகப்பெருமான்-தெய்வானை மற்றும் ஸ்ரீரங்கநாதர்-ஆண்டாள் திருக்கல்யாணம் நிகழ்ந்த மகா உன்னத நன்னாள்.',
        'According to Tamil temple agamas, Panguni Uthiram marks the spiritual union of Shiva and Shakti on the full moon of Uthiram star, symbolizing domestic harmony and ancestral blessings.',
        'உத்திர நட்சத்திரமும் பௌர்ணமியும் இணையும் இந்நாளில் இல்லற ஒற்றுமை, மங்கல பாக்கியம் மற்றும் குலதெய்வ அருள் பரிபூரணமாகக் கிட்டும் என்பது தொன்மையான நம்பிக்கை.',
        'Devotees observe day-long fasting, carry Kavadi and milk pots (Paal Kudam) to Murugan temples, participate in Thirukalyanam chants, and offer sweet pongal naivedyam.',
        'அதிகாலை நீராடி விரதம் இருத்தல், முருகன் ஆலயங்களுக்குக் காவடி மற்றும் பால்குடம் செலுத்துதல், திருக்கல்யாண உற்சவ தரிசனம் மற்றும் சர்க்கரைப் பொங்கல் நைவேத்தியம்.',
        'Major Celebrations: Palani, Tirupparankundram, Mylapore Kapaleeshwarar & Kanchipuram Ekambareswarar. Fasting window: Dawn to Moonrise.',
        'முக்கிய திருத்தலங்கள்: பழனி, திருப்பரங்குன்றம், மயிலாப்பூர் கபாலீஸ்வரர், காஞ்சி ஏகாம்பரேஸ்வரர். விரத நேரம்: சூரிய உதயம் முதல் மாலை பௌர்ணமி தரிசனம் வரை.',
        1,
      ],
      [
        'fest-2',
        'Chithirai Thiruvizha',
        'சித்திரைத் திருவிழா',
        'சித்திரை (Chithirai)',
        'April 18 – April 29, 2027',
        '12-Day Brahmotsavam · Full Moon Highlights',
        '12 நாட்கள் பிரம்மோற்சவம் · சித்ரா பௌர்ணமி சிறப்பு',
        'Grand celestial wedding of Goddess Meenakshi & Lord Sundareswarar followed by Lord Kallazhagar entering the Vaigai river.',
        'மதுரை மீனாட்சி சுந்தரேஸ்வரர் திருக்கல்யாணம் மற்றும் கள்ளழகர் வைகை ஆற்றில் எழுந்தருளும் வரலாற்றுப் பெருவிழா.',
        'Unified by King Thirumalai Nayak in the 17th century, Chithirai Thiruvizha celebrates harmony across Saiva and Vaishnava traditions, uniting the entire Pandya cultural belt.',
        'சைவமும் வைணவமும் ஒருங்கிணைந்த திருவிழாவாக மதுரையில் கோடிக்கணக்கான பக்தர்கள் கூடும் பண்பாட்டுப் பெருவிழா.',
        'Devotees witness Flag Hoisting (Kodiyetram), Meenakshi Pattabhishekam, Celestial Wedding, Temple Car Procession (Therottam), and Kallazhagar Vaigai Vaibhavam.',
        'கொடியேற்றம், மீனாட்சி பட்டாபிஷேகம், திருக்கல்யாணம், தேரோட்டம் மற்றும் தங்கக் குதிரை வாகனத்தில் கள்ளழகர் வைகை ஆற்றில் இறங்கும் வைபவம் தரிசனம்.',
        'Venue: Madurai Arulmigu Meenakshi Amman Temple & Alagar Kovil. Chithra Pournami holy bath & annadhanam held statewide.',
        'நடைபெறும் இடம்: மதுரை மீனாட்சி அம்மன் திருக்கோவில் & அழகர்கோவில். சித்ரா பௌர்ணமியன்று புனித நீராடலும் அன்னதானமும் விசேஷம்.',
        2,
      ],
      [
        'fest-3',
        'Karthigai Deepam',
        'கார்த்திகை தீபம்',
        'கார்த்திகை (Karthigai)',
        'December 13, 2026',
        'Sunday · Karthigai Nakshatra Evening Beacon',
        'ஞாயிற்றுக்கிழமை · கார்த்திகை நட்சத்திரம் மாலை தீபத் திருநாள்',
        'Festival of lights commemorating the infinite cosmic pillar of fire (Jyothi Swaroopam) at Tiruvannamalai Arunachala hill.',
        'அண்ணாமலையார் ஆதியும் அந்தமும் இல்லா ஜோதிப் பிழம்பாகக் காட்சி தந்த திருவண்ணாமலை மகா தீபத் திருவிழா.',
        'Celebrating Lord Shiva as pure Tejas (Light) and the six Kartika maidens who nurtured Infant Murugan (Saravana Poigai), lighting clay lamps removes ignorance and negativity.',
        'மாயை இருளை நீக்கி ஞான ஒளியை ஏற்றும் திருநாள். பரணி தீபம் அதிகாலையும், மகா தீபம் மாலை 6 மணிக்கும் மலை உச்சியில் ஏற்றப்படும்.',
        'Homes and temple corridors are illuminated with earthen Agal Vilakku filled with sesame oil or ghee, followed by Pori Urundai offering and Tiruvannamalai Girivalam.',
        'வீட்டு வாசல் மற்றும் பூஜை அறையில் அகல் விளக்கு வரிசையாக ஏற்றுதல், நெற்பொரி உருண்டை நைவேத்தியம், திருவண்ணாமலை 14 கி.மீ அருள் கிரிவலம்.',
        'Bharani Deepam: 04:00 AM inside temple; Maha Deepam: 06:00 PM atop 2,668 ft Arunachala peak.',
        'பரணி தீபம்: அதிகாலை 4 மணி; மகா தீபம்: மாலை 6 மணி (2,668 அடி உயர அண்ணாமலை உச்சி).',
        3,
      ],
      [
        'fest-4',
        'Thaipusam',
        'தைப்பூசம்',
        'தை (Thai)',
        'January 23, 2027',
        'Saturday · Poosam Nakshatra & Pournami',
        'சனிக்கிழமை · பூச நட்சத்திரம் & பௌர்ணமி நன்னாள்',
        'The sacred day Goddess Parvati bestowed the divine Shakthi Vel (Spear of Wisdom) upon Lord Murugan to triumph over darkness.',
        'அன்னை பராசக்தி முருகப்பெருமானுக்குத் தீமைகளை அழிக்கும் ஞான சக்திவேல் வழங்கிய புண்ணிய நன்னாள்.',
        'Poosam star combined with the full moon of Thai month is revered across Tamil temples and global Murugan shrines as a day of courage, healing, and spiritual renewal.',
        'தை மாதப் பௌர்ணமியும் பூச நட்சத்திரமும் சேரும் திருநாள்; நவபாஷாணத் தலமான பழனி உள்ளிட்ட அறுபடை வீடுகளில் விசேஷ அபிஷேகம் நிகழும்.',
        'Observing strict Ekadashi/Sashti style fasting, wearing ochre attire, carrying Paal Kudam or Kavadi on Pada Yatra, and chanting Kanda Sashti Kavacham & Thiruppugazh.',
        'விரதமிருந்து காவி உடை அணிந்து பாதயாத்திரையாகப் பழனி, திருச்செந்தூர் சென்று பால்குடம், காவடி எடுத்து வழிபடுதல்; கந்த சஷ்டி கவசம் & திருப்புகழ் பாராயணம்.',
        'Special Abhishekam timings from 04:30 AM onwards at Palani, Marudhamalai, Vadapalani & Batu Caves.',
        'பழனி, மருதமலை, வடபழனி உள்ளிட்ட முருகன் கோவில்களில் அதிகாலை 4:30 மணி முதல் விசேஷ அபிஷேகம் & தரிசனம்.',
        4,
      ],
    ] as const;
    for (const f of seedFestivals) {
      insertFest.run(...f, now, now);
    }
  }

  // Seed Aanmeegathagavalar speakers
  const speakerCount = (db.prepare('SELECT COUNT(*) as cnt FROM aanmeegathagavalar').get() as { cnt: number }).cnt;
  if (speakerCount === 0) {
    const insertSpeaker = db.prepare(
      `INSERT INTO aanmeegathagavalar (
        id, name_ta, name_en, designation_ta, designation_en, city_ta, city_en,
        experience_ta, experience_en, short_intro_ta, short_intro_en,
        full_bio_ta, full_bio_en, spiritual_background_ta, spiritual_background_en,
        spiritual_activities_ta, spiritual_activities_en, contributions_ta, contributions_en,
        related_events_ta, related_events_en, knowledge_category,
        knowledge_areas_ta_json, knowledge_areas_en_json,
        featured_topics_ta_json, featured_topics_en_json,
        portrait_url, gallery_json, display_order, is_demo, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    const speakersSeed = [
      [
        'speaker-prighu-prabhagaran',
        'பிருகு பிரபாகரன்',
        'Prighu Prabhagaran',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'சென்னை',
        'Chennai',
        'ஆன்மீக & ஜோதிட வழிகாட்டி',
        'Spiritual & Astrology Mentor',
        'ஆன்மீகத் தகவலாளர் — தொன்மையான தமிழ் ஆன்மீக மரபுகள், ஆலய தரிசனம் மற்றும் ஜோதிட வழிகாட்டுதல்களைப் பக்தர்களுக்குப் பகிர்ந்து வருபவர்.',
        'Aanmeega Thagavalar — Sharing traditional Tamil spirituality, temple pilgrimage guidance, and astrological wisdom with devotees.',
        'தமிழகத் திருக்கோவில்களின் வழிபாட்டு மரபுகள், விரத நியதிகள் மற்றும் கிரக நிலைகளின் ஆன்மீகப் பலன்கள் குறித்து தொடர்ச்சியாகப் பக்தர்களுக்குத் தெளிவான வழிகாட்டுதலை வழங்கி வருகிறார்.',
        'Provides structured guidance on South Indian temple worship traditions, devotional vows, and Vedic astrological perspectives for daily harmony.',
        'தமிழ் ஆன்மீக மரபு, வேத ஜோதிடம் & திருக்கோவில் வழிபாட்டு வழிகாட்டுதல்',
        'Tamil Spiritual Tradition, Vedic Astrology & Temple Guidance',
        'சிறப்பு ஆன்மீக யாத்திரைகள், திருக்கோவில் தரிசன அமர்வுகள் மற்றும் பக்தி விழிப்புணர்வு உரைகள்.',
        'Curated spiritual yatras, temple darshan gatherings, and devotional guidance discourses.',
        'Ask Aanmeegam & Ask Astro வாயிலாக உலகளாவிய தமிழ் பக்தர்களுக்குத் தூய ஆன்மீகத் தகவல்களை வழங்குதல்.',
        'Delivering authentic spiritual insights and festival guides to devotees worldwide via Ask Aanmeegam.',
        'சிறப்பு ஆன்மீக நிகழ்ச்சிகள் மற்றும் புனித யாத்திரை வழிகாட்டுதல் அமர்வுகள்.',
        'Special spiritual programs and Poonitha Yathirai devotional gatherings.',
        'spiritual-discourse',
        JSON.stringify(['ஆன்மீகச் சொற்பொழிவு', 'மரபு வழிகாட்டுதல்', 'ஆலய தரிசனம்']),
        JSON.stringify(['Spiritual Discourse', 'Traditional Guidance', 'Temple Darshan']),
        JSON.stringify(['திருக்கோவில் வழிபாட்டு முறைகள்', 'நல்ல நேரமும் பஞ்சாங்க அறிவும்']),
        JSON.stringify(['Temple Worship Discipline', 'Panchangam & Auspicious Living']),
        '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.45.07_AM_c29a4992.jpeg',
        JSON.stringify([
          {
            id: 'prighu-prabhagaran-portrait',
            src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.45.07_AM_c29a4992.jpeg',
            captionTa: 'பிருகு பிரபாகரன்',
            captionEn: 'Prighu Prabhagaran',
            isOriginalPortrait: true,
          },
        ]),
        1,
        0,
      ],
      [
        'speaker-prighu-prabhatharan',
        'பிரிகு பிரபாதரன்',
        'Prighu Prabhatharan',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'சென்னை',
        'Chennai',
        'ஆன்மீகச் சொற்பொழிவாளர்',
        'Spiritual Speaker',
        'இல்லற வாழ்க்கையில் ஆன்மீக நெறிகளையும், பாரம்பரிய வழிபாட்டு முறைகளையும் எளிய தமிழ் உரைகள் மூலம் பக்தர்களுக்குப் பகிர்ந்து வரும் ஆன்மீகத் தகவலாளர்.',
        'Spiritual communicator sharing traditional worship practices and devotional wisdom for everyday family harmony through clear Tamil discourses.',
        'பாரம்பரிய வழிபாட்டு முறைகள், கோவில் வழிபாட்டு ஒழுங்குகள் மற்றும் பக்தி நெறிகளின் உட்பொருளை இன்றைய தலைமுறையினரும் எளிதில் புரிந்துகொள்ளும் வகையில் எடுத்துரைத்து வருகிறார்.',
        'Presents the inner meaning of temple traditions, devotional discipline, and Vedic values in accessible Tamil lectures suited for modern families.',
        'தமிழ் ஆன்மீக மரபு & கோவில் வழிபாட்டு வழிகாட்டுதல்',
        'Tamil Spiritual Heritage & Temple Worship Guidance',
        'வாராந்திர ஆன்மீகச் சொற்பொழிவுகள் மற்றும் பக்தர்களுக்கான வழிபாட்டு வழிகாட்டுதல் அமர்வுகள்.',
        'Weekly spiritual discourses and devotional guidance sessions for temple communities.',
        'எளிய தமிழ் ஆன்மீக விளக்க உரைகள் மற்றும் குடும்ப வழிபாட்டு வழிகாட்டி குறிப்புகள்.',
        'Accessible Tamil spiritual commentaries and family devotional guides.',
        'சிறப்பு ஆன்மீகச் சொற்பொழிவுகள் மற்றும் கோவில் திருவிழா சிறப்பு உரைகள்.',
        'Special spiritual discourse series and temple festival talks.',
        'spiritual-discourse',
        JSON.stringify(['ஆன்மீகச் சொற்பொழிவு', 'இல்லற வழிபாடு', 'பாரம்பரிய மரபு']),
        JSON.stringify(['Spiritual Discourse', 'Family Worship', 'Traditional Heritage']),
        JSON.stringify(['அன்றாட வாழ்வில் ஆன்மீக அமைதி', 'ஆலய வழிபாட்டின் உட்பொருள்']),
        JSON.stringify(['Inner Peace in Everyday Living', 'Inner Meaning of Temple Worship']),
        '/src/assets/images/speaker_prighu_prabhatharan_1796382943061.jpg',
        JSON.stringify([]),
        2,
        0,
      ],
      [
        'speaker-nagadeepam',
        'நாகதீபம்',
        'Nagadeepam',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'மதுரை',
        'Madurai',
        'பக்தி & ஆலய உரையாளர்',
        'Devotional Speaker',
        'திருமுறைப் பாடல்கள், தீப வழிபாட்டின் சிறப்பு மற்றும் தொன்மையான சிவாலயங்களின் ஆன்மீக வரலாறுகளைப் பக்தர்களுக்கு எடுத்துரைப்பவர்.',
        'Speaker dedicated to Thirumurai hymns, sacred lamp worship traditions, and the living heritage of ancient Tamil temples.',
        'தீப வழிபாட்டு முறைகள், பௌர்ணமி மற்றும் பிரதோஷ விரதங்களின் ஆன்மீகப் பலன்கள் குறித்தும், சைவத் திருமுறைகளின் அருட்பாடல்கள் குறித்தும் தொடர் சொற்பொழிவுகள் ஆற்றி வருகிறார்.',
        'Delivers regular discourses on sacred lamp rituals, Pradosham and Pournami observances, and the devotional beauty of Saiva Thirumurai poetry.',
        'திருமுறை மரபு & தீப வழிபாட்டு நெறிகள்',
        'Thirumurai Tradition & Sacred Lamp Worship',
        'திருமுறை பாராயண விளக்க உரைகள் மற்றும் ஆலய தீப வழிபாட்டு விழிப்புணர்வு நிகழ்ச்சிகள்.',
        'Thirumurai chanting expositions and temple lamp worship programmes.',
        'பௌர்ணமி, பிரதோஷ விரத விளக்க உரைகள் மற்றும் பக்திப் பாடல் அறிமுகங்கள்.',
        'Discourses on Pournami and Pradosham observances and devotional hymn introductions.',
        'பிரதோஷ சிறப்பு உரைகள் மற்றும் திருமுறை ஆன்மீக மாலைகள்.',
        'Pradosham special talks and Thirumurai devotional evenings.',
        'temple-heritage',
        JSON.stringify(['ஆலய வரலாறு', 'தீப வழிபாடு', 'திருமுறை உரை']),
        JSON.stringify(['Temple History', 'Lamp Worship', 'Thirumurai Discourse']),
        JSON.stringify(['தீப வழிபாடும் மனத் தூய்மையும்', 'பிரதோஷ வழிபாட்டின் பெருமை']),
        JSON.stringify(['Sacred Lamp Worship & Clarity of Mind', 'Grace of Pradosham Observance']),
        '/src/assets/images/speaker_nagadeepam_1796382943194.jpg',
        JSON.stringify([]),
        3,
        0,
      ],
      [
        'speaker-thirugnanasambandan',
        'திருஞானசம்பந்தன்',
        'Thirugnanasambandan',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'தஞ்சாவூர்',
        'Thanjavur',
        'பக்தி இலக்கிய உரையாளர்',
        'Devotional Literature Speaker',
        'தேவாரம், திருவாசகம் உள்ளிட்ட சைவத் தமிழ் இலக்கியங்களின் பக்திச் சுவையைப் பட்டிமன்றம் மற்றும் சொற்பொழிவுகள் மூலம் பரப்புபவர்.',
        'Devotional literature speaker presenting the poetic depth of Thevaram and Thiruvasagam through engaging lectures.',
        'பக்தி இலக்கியப் பாடல்களின் வரலாற்றுப் பின்னணியையும், அன்பு மற்றும் கருணையை வலியுறுத்தும் ஆன்மீகக் கருத்துகளையும் எளிய நடையில் விளக்கி வருகிறார்.',
        'Explains the historical context of Tamil devotional literature and timeless values of compassion and devotion.',
        'தமிழ் பக்தி இலக்கியம் & சைவ சித்தாந்த அறிமுகம்',
        'Tamil Devotional Literature & Saiva Philosophy',
        'பக்தி இலக்கியச் சொற்பொழிவுகள் மற்றும் இளைஞர் ஆன்மீக வகுப்புகள்.',
        'Devotional literature lectures and youth heritage sessions.',
        'தேவார, திருவாசகப் பாடல் விளக்கத் தொடர்.',
        'Interpretive lecture series on Thevaram and Thiruvasagam.',
        'பக்தி இலக்கிய மாநாடுகள் மற்றும் கோவில் திருவிழா உரைகள்.',
        'Devotional literature gatherings and temple talks.',
        'devotional-literature',
        JSON.stringify(['தேவாரம் & திருவாசகம்', 'பக்தி இலக்கியம்', 'தமிழ் மரபு']),
        JSON.stringify(['Thevaram & Thiruvasagam', 'Devotional Literature', 'Tamil Heritage']),
        JSON.stringify(['திருவாசகத்தில் அன்பு நெறி', 'பாடல் பெற்ற தலங்களின் சிறப்பு']),
        JSON.stringify(['Path of Devotion in Thiruvasagam', 'Glory of Padal Petra Sthalams']),
        '/src/assets/images/speaker_thirugnanasambandan_1796382943953.jpg',
        JSON.stringify([]),
        4,
        1,
      ],
      [
        'speaker-karpagavalli',
        'கற்பகவல்லி',
        'Karpagavalli',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'காஞ்சிபுரம்',
        'Kanchipuram',
        'சக்தி வழிபாட்டு உரையாளர்',
        'Devi Worship Speaker',
        'அம்பிகை வழிபாடு, லலிதா சகஸ்ரநாமப் பொருள் மற்றும் பெண்கள் இல்லத்தில் கடைப்பிடிக்கும் பாரம்பரிய விரத முறைகளைத் தொகுத்து வழங்குபவர்.',
        'Speaker guiding devotees through Shakthi traditions, Lalitha Sahasranamam meanings, and auspicious household fasting practices.',
        'நவராத்திரி, ஆடி வெள்ளி, வரலட்சுமி விரதம் போன்ற பாரம்பரிய வழிபாட்டு நாட்களின் ஆன்மீகப் பொருளையும் தியானப் பயிற்சிகளையும் பகிர்ந்து வருகிறார்.',
        'Shares the spiritual significance of Navaratri, Aadi Velli, and Varalakshmi Vratam along with mindful devotional practices.',
        'சக்தி வழிபாடு & பாரம்பரிய விரத நெறிகள்',
        'Devi Worship & Traditional Observances',
        'பக்திப் பாராயணக் குழு வழிநடத்தல் மற்றும் விரத விளக்க உரைகள்.',
        'Devotional chanting circles and festival observance talks.',
        'நவராத்திரி மற்றும் அம்மன் வழிபாட்டுத் தகவல் தொகுப்புகள்.',
        'Curated guides on Navaratri and Devi worship.',
        'ஆடி வெள்ளி மற்றும் நவராத்திரி சிறப்பு ஆன்மீக அமர்வுகள்.',
        'Aadi Velli and Navaratri special devotional sessions.',
        'spiritual-discourse',
        JSON.stringify(['சக்தி வழிபாடு', 'விரத முறைகள்', 'ஆன்மீக உரை']),
        JSON.stringify(['Devi Worship', 'Fasting Traditions', 'Spiritual Talks']),
        JSON.stringify(['நவராத்திரி ஒன்பது நாட்களின் தத்துவம்']),
        JSON.stringify(['Symbolism of Nine Nights of Navaratri']),
        '/src/assets/images/speaker_karpagavalli_1796382944973.jpg',
        JSON.stringify([]),
        5,
        1,
      ],
      [
        'speaker-arulmozhi-varman',
        'அருள்மொழிவர்மன்',
        'Arulmozhi Varman',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'திருச்சிராப்பள்ளி',
        'Tiruchirappalli',
        'தியான & அறநெறி உரையாளர்',
        'Meditation & Ethics Speaker',
        'திருக்குறள் அறநெறிகள், தியானப் பயிற்சி மற்றும் மன அமைதிக்கான பண்டைய தமிழ் ஞானக் கருத்துகளைப் பகிர்ந்து வரும் ஆன்மீகத் தகவலாளர்.',
        'Speaker focusing on ethical living, meditation discipline, and ancient Tamil philosophical insights for inner stillness.',
        'அன்றாடப் பணிச் சூழலில் மன அழுத்தத்தைக் குறைத்து, தியானம் மற்றும் ஒழுக்க நெறிகள் மூலம் ஆன்மீகத் தெளிவை அடையும் வழிமுறைகளைப் பகிர்ந்து வருகிறார்.',
        'Guides audiences toward clarity and equanimity through meditation discipline and classical Tamil ethical wisdom.',
        'தியானப் பயிற்சி & தமிழ் அறநெறி சிந்தனைகள்',
        'Meditation Practice & Classical Ethical Thought',
        'காலை தியான அறிமுக அமர்வுகள் மற்றும் அறநெறிச் சொற்பொழிவுகள்.',
        'Morning meditation introductions and ethical wisdom talks.',
        'மாணவர்கள் மற்றும் குடும்பங்களுக்கான தியான வழிகாட்டி உரைகள்.',
        'Mindfulness and meditation guidance talks for families.',
        'தியானப் பயிற்சி முகாம்கள் மற்றும் வார இறுதி ஆன்மீக உரைகள்.',
        'Meditation workshops and weekend spiritual discourses.',
        'meditation-ethics',
        JSON.stringify(['தியானம் & அமைதி', 'திருக்குறள் அறநெறி', 'வாழ்வியல் ஆன்மீகம்']),
        JSON.stringify(['Meditation & Calm', 'Ethical Wisdom', 'Applied Spirituality']),
        JSON.stringify(['தியானமும் சுவாச ஒழுங்கும்']),
        JSON.stringify(['Meditation and Breath Awareness']),
        '/src/assets/images/speaker_arulmozhi_varman_1796382944154.jpg',
        JSON.stringify([]),
        6,
        1,
      ],
      [
        'speaker-meenakshi-sundareswari',
        'மீனாட்சி சுந்தரேஸ்வரி',
        'Meenakshi Sundareswari',
        'ஆன்மீகத் தகவலாளர்',
        'Aanmeega Thagavalar',
        'கோயம்புத்தூர்',
        'Coimbatore',
        'பாவை இலக்கிய உரையாளர்',
        'Pavai Literature Speaker',
        'திருப்பாவை, திருவெம்பாவை மற்றும் ஆலயக் கலைகளின் ஆன்மீகச் சிறப்புகளைப் பக்தி இசையுடன் கலந்து வழங்கும் ஆன்மீகத் தகவலாளர்.',
        'Speaker weaving together Thiruppavai, Thiruvempavai, and temple architectural heritage in soulful devotional sessions.',
        'மார்கழி மாதப் பாவை நோன்புப் பாடல்களின் ஆழமான கருத்துகளையும், தமிழ்நாட்டுத் திருக்கோவில்களின் கலை மற்றும் வழிபாட்டு மரபுகளையும் விளக்கி வருகிறார்.',
        'Illuminates Margazhi Pavai hymns alongside the architectural and liturgical heritage of South Indian temples.',
        'மார்கழி பாவை இலக்கியம் & ஆலயக் கலை மரபு',
        'Margazhi Pavai Hymns & Temple Art Heritage',
        'மார்கழி சிறப்பு உரைகள் மற்றும் ஆலய மரபு அறிமுக நிகழ்வுகள்.',
        'Margazhi discourse series and temple heritage talks.',
        'திருப்பாவை, திருவெம்பாவை எளிய பொருளுரைத் தொகுப்பு.',
        'Simplified commentary notes on Thiruppavai and Thiruvempavai.',
        'மார்கழி மாதத் திருப்பாவை சிறப்புத் தொடர் உரைகள்.',
        'Margazhi month Thiruppavai discourse series.',
        'temple-heritage',
        JSON.stringify(['மார்கழி பாவை பாடல்கள்', 'ஆலயக் கலை மரபு', 'பக்தி இசை']),
        JSON.stringify(['Margazhi Pavai Hymns', 'Temple Art Heritage', 'Devotional Music']),
        JSON.stringify(['திருப்பாவை கூறும் பக்தி நெறி']),
        JSON.stringify(['Devotion in Thiruppavai']),
        '/src/assets/images/speaker_meenakshi_sundareswari_1796382943741.jpg',
        JSON.stringify([]),
        7,
        1,
      ],
    ] as const;

    for (const s of speakersSeed) {
      insertSpeaker.run(...s, now, now);
    }
  }

  // Seed Website Content
  const contentCount = (db.prepare('SELECT COUNT(*) as cnt FROM website_content').get() as { cnt: number }).cnt;
  if (contentCount === 0) {
    const insertContent = db.prepare(
      `INSERT INTO website_content (key, label, value_ta, value_en, image_url, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    const items = [
      [
        'hero_tagline',
        'Hero Sacred Tagline',
        'அருள் · அறிவு · ஆன்மீகம்',
        'Grace · Wisdom · Spirituality',
        '',
      ],
      [
        'hero_welcome',
        'Hero Welcome Eyebrow',
        'அன்புடன் வரவேற்கிறோம்',
        'Welcome to Ask Aanmeegam',
        '',
      ],
      [
        'hero_title',
        'Hero Main Heading',
        'ஆன்மீகத்தின் அற்புத அழகை உணருங்கள்',
        'Discover the Beauty of Spirituality',
        '',
      ],
      [
        'hero_description',
        'Hero Description',
        'ஆன்மீகத்தின் பேரழகு, தொன்மையான தமிழ் மரபுகளின் மெய்யறிவு மற்றும் திருக்கோவில்களின் தெய்வீக வரலாற்றுப் பெட்டகத்தை ஒருங்கே அறிந்திடுங்கள். பஞ்சபூத ஸ்தலங்கள், ஆறுபடை வீடு, விரதங்கள், பூஜைகள், சித்தர்களின் வழிபாடு மற்றும் வழிபாட்டு நெறிகளால் வாழ்வில் நிம்மதியும் நேர்மறை ஆற்றலும் நிறையட்டும்.',
        'Discover the beauty of spirituality, the wisdom of ancient traditions, and the divine knowledge of Tamil culture. Explore Pancha Bhootha Thalangal, Aarupadai Veedu, festivals, poojas, Sitharalin Vazhipadu, spiritual practices, and sacred traditions that bring peace, positivity, and meaning to everyday life.',
        '',
      ],
      [
        'hero_image',
        'Hero & Temple Feature Banner Image',
        '',
        '',
        '/src/assets/images/hero_temple_gopuram_1793445547581.jpg',
      ],
      [
        'about_title',
        'About Section Title',
        'ஆஸ்க் ஆன்மீகம் பற்றி',
        'About Ask Aanmeegam',
        '',
      ],
      [
        'about_description',
        'About Section Description',
        '"பாரம்பரிய ஆன்மீக அறிவையும், நமது முன்னோர்களின் வாழ்க்கை நெறிகளையும் நவீன தலைமுறையினருக்கு எளிமையாகவும் தூய்மையாகவும் கொண்டு சேர்ப்பதே எங்கள் பிரதான லட்சியம்."',
        'Ask Aanmeegam is a platform dedicated to sharing the richness of Indian spirituality, Tamil traditions, temple heritage, and ancient wisdom.',
        '',
      ],
      [
        'pandits_category_title',
        'Pandits Category Name (Strict)',
        'பண்டிதர்கள்',
        'பண்டிதர்கள்',
        '',
      ],
      [
        'announcement_text',
        'Top Announcement Bar Message',
        'உங்கள் ஆன்மீகப் பயணத்திற்கு நல்வரவு',
        'Welcome to your sacred spiritual space',
        '',
      ],
    ] as const;

    for (const [key, label, valueTa, valueEn, imageUrl] of items) {
      insertContent.run(key, label, valueTa, valueEn, imageUrl, now);
    }
  } else {
    // Ensure strict pandits category title migration if an older snapshot stored old name
    db.prepare(
      `UPDATE website_content SET value_ta = 'பண்டிதர்கள்', value_en = 'பண்டிதர்கள்', updated_at = ?
       WHERE key = 'pandits_category_title'`
    ).run(now);
  }

  // Ensure navigation & section heading keys exist for Admin Website Content management
  const insertOrIgnoreContent = db.prepare(
    `INSERT OR IGNORE INTO website_content (key, label, value_ta, value_en, image_url, updated_at)
     VALUES (?, ?, ?, ?, '', ?)`
  );
  const additionalKeys = [
    ['nav_hero', 'Navbar: Home Label', 'முகப்பு', 'Home'],
    ['nav_daily_updates', 'Navbar: Daily Updates Label', 'தினசரி தகவல்கள்', 'Daily Updates'],
    ['nav_festivals', 'Navbar: Festivals Label', 'பண்டிகைகள்', 'Festivals'],
    ['nav_kovilgal', 'Navbar: Kovilgal Label', 'கோவில்கள்', 'Kovilgal'],
    ['nav_poonitha_yathirai', 'Navbar: Poonitha Yathirai Label', 'புனித யாத்திரை', 'Poonitha Yathirai'],
    ['nav_sitharalin_vazhipadu', 'Navbar: Sitharalin Vazhipadu Label', 'சித்தர்களின் வழிபாடு', 'Sitharalin Vazhipadu'],
    ['nav_youtube_reels', 'Navbar: Videos Label', 'காணொளிகள்', 'Videos'],
    ['nav_about', 'Navbar: About Label', 'அறிமுகம்', 'About'],
    ['nav_contact', 'Navbar: Contact Label', 'தொடர்புக்கு', 'Contact'],
  ] as const;
  for (const [key, label, valueTa, valueEn] of additionalKeys) {
    insertOrIgnoreContent.run(key, label, valueTa, valueEn, now);
  }

  // Seed YouTube Settings
  const ytCount = (db.prepare('SELECT COUNT(*) as cnt FROM youtube_settings').get() as { cnt: number }).cnt;
  if (ytCount === 0) {
    db.prepare(
      `INSERT INTO youtube_settings (
        id, channel_handle, channel_id, channel_url, subscribe_url, channel_name, display_limit, auto_sync, last_synced_at
      ) VALUES ('default', '@ASKAANMEEGAM', 'UCYM0TMO3RF6X9tOUCVfHwKQ', 'https://www.youtube.com/@ASKAANMEEGAM', 'https://www.youtube.com/@ASKAANMEEGAM?sub_confirmation=1', 'ASKஆன்மீகம்', 8, 1, NULL)`
    ).run();
  }

  // Seed Siddhar Profiles
  const siddharCount = (db.prepare('SELECT COUNT(*) as cnt FROM siddhar_profiles').get() as { cnt: number }).cnt;
  if (siddharCount === 0) {
    db.prepare(
      `INSERT INTO siddhar_profiles (
        id, name_ta, name_en, image_url, introduction_ta, introduction_en,
        spiritual_background_ta, spiritual_background_en, worship_info_ta, worship_info_en,
        related_content_ta, related_content_en, is_default, sort_order, updated_at
      ) VALUES (
        'siddhar-naaga-deepa', 'நாக தீபா', 'Naaga Deepa', '',
        'சித்தர் வழிபாட்டு மரபில் நாக தீபா அவர்களின் அருள் வழிகாட்டுதல் மற்றும் தியான நெறிகள்.',
        'Spiritual guidance and meditative worship traditions honoring Naaga Deepa.',
        'தமிழ் சித்தர் ஞானப் பாரம்பரியம் மற்றும் ஆலய வழிபாட்டு முறைகள்.',
        'Tamil Siddhar wisdom lineage and temple worship observances.',
        'பௌர்ணமி மற்றும் அமாவாசை தினங்களில் அமைதியான தீப வழிபாடு & தியானம்.',
        'Peaceful deepam worship and meditation observed on Pournami and Amavasai days.',
        'தொடர்புடைய ஆன்மீகத் தகவல்கள் நிர்வாகியால் தொடர்ந்து புதுப்பிக்கப்படும்.',
        'Related spiritual references are maintained via the Admin Panel.',
        1, 1, ?
      )`
    ).run(now);
  }
}
