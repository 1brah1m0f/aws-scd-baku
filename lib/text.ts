// Saytın bütün yazıları: əvvəl az, sonra en. Birini dəyişəndə o birinə də bax.
import { EVENT, Lang, TARGET } from './event';

const az = {
  month: 'Aprel 2027', mon: 'Aprel', host: 'Odlar Yurdu Universiteti', address: 'Koroğlu Rəhimov küçəsi 13, Bakı', register: 'Luhive-də qoşul',
  desc: 'Tələbələrin özlərinin təşkil etdiyi AWS günü: cloud, süni intellekt, DevOps və karyera.',
  nav: { label: 'Əsas menyu', links: { proqram: 'Proqram', spikerler: 'Spikerlər', test: 'Test', sponsorlar: 'Sponsorlar', mekan: 'Məkan', suallar: 'Suallar' }, join: 'Qoşul', open: 'Menyu', close: 'Bağla' },
  hero: { see: 'Proqrama bax', soon: 'Qeydiyyatı tezliklə açırıq', city: 'Bakı: İsmailiyyə sarayı, Qız qalası, Alov qüllələri və Heydər Əliyev Mərkəzi', globe: 'Qlobus: Bakıdan dünyadakı AWS regionlarına gedən xətlər', here: 'Bakı, biz buradayıq' },
  cities: {} as Record<string, string>,
  count: { month: 'Aprelə qalıb', day: 'Tədbirə qalıb', units: ['gün', 'saat', 'dəqiqə', 'saniyə'], label: 'Geri sayım' },
  big: 'Bu tədbiri biz tələbələr özümüz təşkil edirik. Bir gün cloud, süni intellekt və ilk iş haqqında danışacağıq.',
  stats: ['tələbə', 'mövzu', 'zal', 'gün'],
  halls: {
    main: ['Əsas zal', 'Spikerlər burada danışır. Panel və tələbə layihələri də buradadır.'],
    second: ['İkinci zal', 'Yorulanda bura keç. Otur, dincəl, şirkətlərlə və başqa tələbələrlə tanış ol. Bütün gün açıqdır.'],
    ws: ['Workshop', 'Noutbukunu gətir, Amazon Bedrock ilə öz AI köməkçini yığ.'],
  },
  sessions: {
    net: ['Networking', 'Otur, söhbət et, stendlərə bax. İstədiyin vaxt gir-çıx.'],
    reg: ['Qeydiyyat', 'Beycini götür, qəhvəni iç, tanış ol'],
    open: ['Açılış', 'Qısa salamlaşırıq və başlayırıq'],
    key: ['Əsas çıxış', 'Cloud və süni intellekt tələbənin nəyinə lazımdır'],
    cloud: ['AWS-də ilk layihə', 'Sıfırdan hesab açıb sayt qaldırırıq'],
    ws1: ['Workshop: Amazon Bedrock', 'Öz sənədlərini bilən AI köməkçi yığırıq. 1-ci qrup'],
    lunch: ['Nahar', 'Yemək və söhbət'],
    sls: ['Serverless və CI/CD', 'Kodu push edirsən, sayt özü yenilənir'],
    ws2: ['Workshop: Amazon Bedrock', 'Səhərki workshopun eynisi. 2-ci qrup'],
    light: ['Qısa çıxışlar', 'Tələbələr layihələrini göstərir, hərəyə 7 dəqiqə'],
    panel: ['Panel: ilk işi necə tapaq', 'Şirkətlər və məzunlar danışır, sən də sual verirsən'],
    end: ['Bağlanış', 'Sağollaşırıq, qalan söhbət ikinci zalda'],
  } as Record<string, string[]>,
  topics: {
    title: 'Nədən danışacağıq',
    list: [
      { name: 'Cloud-a giriş', text: 'Cloud nədir, nəyə lazımdır, necə işləyir. Heç nə bilmirsənsə, buradan başla.', learn: ['AWS hesabını təhlükəsiz açmaq', 'Saytını S3-ə qoymaq', 'Pulun nəyə getdiyini görmək'], flow: ['Brauzer', 'CloudFront', 'S3'] },
      { name: 'Süni intellekt', text: 'Hazır modeli götürüb öz sənədlərini bilən köməkçi yığmaq.', learn: ['Özünə uyğun model seçmək', 'Cavabı öz sənədlərindən almaq', 'Sadə agent yığmaq'], flow: ['Sual', 'Sənəd axtarışı', 'Bedrock', 'Cavab'] },
      { name: 'Serverless və DevOps', text: 'Kodu yazdın. Bəs başqaları onu necə açıb işlədəcək?', learn: ['Lambda ilə API yazmaq', 'Deploy-u avtomatik etmək', 'Nəsə xarab olanda loglara baxmaq'], flow: ['Git push', 'Test', 'Deploy', 'Lambda'] },
      { name: 'Karyera və startap', text: 'İlk işi necə tapmaq, ideyaya necə başlamaq. Nə istəyirsən soruş.', learn: ['Layihəni CV-də yaxşı göstərmək', 'Hansı sertifikatın lazım olduğunu bilmək', 'İlk istifadəçini tapmaq'], flow: ['Layihə', 'Portfolio', 'Təcrübə', 'İş'] },
    ],
  },
  prog: {
    title: 'Proqram', filter: 'Zal üzrə seç', all: 'Hamısı', day: 'bütün gün', now: 'indi gedir', note: 'Proqram hələ tam dəqiq deyil, saatlar və mövzular dəyişə bilər.',
    plan: 'Mənim planım', empty: 'Nəyə gəlmək istəyirsən? Üstünə bas, bura yığılsın. Eyni vaxtda olanlardan birini seçmək olur.', del: 'Sil', delFull: (t: string) => `${t} sessiyasını plandan çıxar`,
    ics: 'Təqvimə yüklə', copy: 'Planı kopyala', copied: 'Kopyalandı', sharePlan: 'Planı şəkil kimi paylaş', share: 'Instagram üçün şəkil',
  },
  pic: {
    close: 'Bağla', which: 'Hansını paylaşırsan?', full: 'Bütün proqram', size: 'Ölçü', share: 'Paylaş', save: 'Şəkli yüklə', alt: 'Proqram şəkli', fail: 'Şəkil alınmadı. İnternetinə bax, buranı bağlayıb bir də aç.',
    phone: 'Açılan siyahıda Instagramı seç.', desk: 'Şəkil kompüterinə düşəcək. Telefondan girsən, birbaşa Instagrama ata bilərsən.', day: 'Bütün gün', until: (h: string) => `${h}-dək`, note: 'Saatlar hələ dəyişə bilər',
  },
  spk: { title: 'Spikerlər', sample: 'Nümunə', and: ' və ', note: 'Üstündə Nümunə yazılanlar hələ real spiker deyil. Kiminlə razılaşsaq, burada yazacağıq.', cta: 'Sən də danışmaq istəyirsən?', text: 'AWS ilə nəsə düzəltmisənsə, gəl danış. İlk dəfə səhnəyə çıxacaqsansa, narahat olma, hazırlaşmağa kömək edəcəyik.', apply: 'Müraciət et', soon: 'Müraciəti tezliklə açırıq' },
  past: {
    title: 'Odlar Yurdunda əvvəl nələr olub',
    list: [
      ['cyberai', 'Noyabr 2026', 'CyberAI Hackathon', '10 komanda finala çıxdı, mükafat 6000 AZN idi.', 'CyberAI Hackathon iştirakçıları sertifikatlarla səhnədə'],
      ['gamejam', 'May 2026', 'GameDev Bootcamp', '6 həftə öyrəndilər, 3 gün yarışdılar. Mükafat fondu 16 000 dollar idi.', 'GameDev Bootcamp qalibləri çeklərlə səhnədə'],
      ['fireland', 'Noyabr 2025', 'FireLand Hackathon', '80-dən çox tələbə 20 komandada iki gün yarışdı.', 'FireLand Hackathon iştirakçıları noutbuk arxasında'],
    ],
  },
  quiz: {
    title: 'AWS-i nə qədər bilirsən?', lead: '5 sualdır, bir dəqiqən gedəcək.', yes: 'Düz tapdın.', no: 'Yox, düz deyil.', next: 'Növbəti sual', end: 'Nəticəyə bax', again: 'Bir də yoxla', share: 'Nəticəni paylaş', copied: 'Kopyalandı',
    score: (n: number, all: number) => `${all}-dən ${n} yığdın`, post: (n: number, all: number) => `AWS testində ${all}-dən ${n} yığdım. Sən neçə yığarsan?`,
    top: 'Hamısını tapdın. Workshopa gəl, sənə maraqlı olacaq.', mid: 'Pis deyil. Qalanını apreldə öyrənərsən.', low: 'Narahat olma, hamı sıfırdan başlayır. Gəl, birlikdə öyrənək.',
    list: [
      { q: 'Amazon S3 nə üçündür?', a: ['Fayl saxlamaq', 'E-poçt göndərmək', 'Domen almaq'], ok: 0, why: 'Şəkil, video, backup, nə istəsən ora atırsan. Sadə saytı da orada saxlamaq olur.' },
      { q: 'Lambda-da kod işlətmək üçün nə edirsən?', a: ['Server alıram', 'Sadəcə funksiyanı yükləyirəm', 'Virtual maşın qururam'], ok: 1, why: 'Serverlə AWS özü məşğul olur, sən yalnız funksiyanı yazırsan.' },
      { q: 'IAM nəyə baxır?', a: ['Saytın sürətinə', 'Hesabın valyutasına', 'Kimin nəyə icazəsi olduğuna'], ok: 2, why: 'Hesaba kim girə bilər, nəyə toxuna bilər, hamısı IAM-dədir. Hesab açan kimi ora bax.' },
      { q: 'EC2 nədir?', a: ['Cloud-da virtual server', 'Hazır mobil tətbiq', 'Reklam paneli'], ok: 0, why: 'Lazım olanda server açırsan, lazım olmayanda söndürürsən.' },
      { q: 'Amazon Bedrock ilə nə etmək olur?', a: ['Oyun serveri qurmaq', 'Hazır AI modellərini öz koduna qoşmaq', 'Kabel çəkmək'], ok: 1, why: 'Bir neçə şirkətin modelini eyni API ilə işlədirsən. Workshopda elə bununla işləyəcəyik.' },
    ],
  },
  card: {
    title: 'Gəldiyini hamı bilsin', lead: 'Adını yaz, dizayn seç, istəsən şəklini də qoy. Sonra post və ya story kimi paylaş.', name: 'Adın, soyadın', nameEx: 'Məsələn, Aysel Quliyeva', friend: 'Kimi çağırırsan?', friendEx: 'Dostunun adı',
    photo: 'Şəklini əlavə et', photo2: 'Şəkli dəyiş', bad: 'Bu şəkil açılmadı. JPG və ya PNG seç.', verb: 'Yazı', color: 'Rəng', size: 'Ölçü', go: 'Yüklə və paylaş', note: 'Bu kart qeydiyyat deyil. Adını və şəklini heç yerə göndərmirik, səndə qalır.', alt: 'Paylaşım kartı', pick: 'Dizayn seç',
    verbs: ['Mən gəlirəm', 'Mən qoşuluram', 'Mən çıxış edirəm', 'Mən təşkil edirəm'], themes: { narinci: 'Narıncı', qara: 'Qara', boz: 'Boz' },
    names: { qlobus: 'Qlobus', portret: 'Portret', say: 'Geri sayım', bilet: 'Bilet', cagiris: 'Çağırış', dalga: 'Dalğa' },
    you: 'Sənin Adın', place: 'Bakı, Azərbaycan', started: 'Geri sayım başlayıb', left: ['gün sonra aprel', 'gün sonra görüşürük'], ticket: ['Tarix', 'Məkan', 'Təşkilatçı'], qr: 'Proqram saytda', pal: 'Dostum', come: ['sən', 'də gəl'], calls: (n: string) => `${n} çağırır`,
  },
  sp: {
    title: 'Sponsorlar', luhive: 'İcmalar və tədbirlər üçün platforma', replit: 'Replit-in Bakıdakı icması', cta: 'Siz də qoşulmaq istəyirsiniz?', lead: 'Biz tələbəyik, ona görə hər dəstək yerinə düşür: pul, yemək, hədiyyə, texnika, ya da spiker. Əvəzində bunları edirik:',
    offer: [['Stend', 'İkinci zalda bütün gün tələbələrlə üzbəüz danışırsınız'], ['Workshop', 'Öz texnologiyanızı tələbələrlə birlikdə işlədib göstərirsiniz'], ['Səhnə', 'Açılışda özünüzü tanıdırsınız, paneldə danışırsınız'], ['Loqo', 'Saytda, səhnədə, beyclərdə və postlarda sizi görürlər']],
    write: 'Bizə yazın', soon: 'Müraciəti tezliklə açırıq',
  },
  place: { title: 'Harada olacaq', text: 'Zalları necə tapmağı tədbirə yaxın burada yazacağıq.', map: 'Xəritədə aç', alt: 'Xəritə' },
  faq: {
    title: 'Sualın var?',
    list: [
      ['Ayın neçəsindədir?', 'Apreldə olacaq, gününü hələ dəqiqləşdiririk. Bilən kimi burada və Luhive-də yazacağıq.'],
      ['Kod yazmağı bilməliyəm?', 'Yox. Cloud və karyera söhbətləri sıfırdan başlayanlar üçündür. Workshopda da sadə kodu oxuya bilsən, bəs edir.'],
      ['Özümlə nə gətirim?', 'Workshopa girəcəksənsə, noutbukunu və adapterini götür. Girmirsənsə, heç nə lazım deyil.'],
      ['Axıra qədər qalmalıyam?', 'Yox. Sənə nə maraqlıdırsa, ona gəl, istəyəndə get.'],
    ],
  },
  last: ['Apreldə görüşərik', 'Luhive-də bizə qoşul. Gün bilinəndə və qeydiyyat açılanda oradan xəbər verəcəyik.'],
  foot: { label: 'Alt menyu', top: 'Yuxarı' },
  rules: {
    title: 'Davranış qaydaları', lead: 'Hamıya aiddir: gələnlərə, spikerlərə, sponsorlara və bizə.',
    list: [
      ['Hörmətlə danış', 'Heç kimi yaşına, cinsinə, görünüşünə, dilinə, dininə və ya nə qədər bildiyinə görə alçaltma.'],
      ['Şəkil çəkəndə soruş', 'Kiminsə yaxından şəklini paylaşacaqsansa, əvvəl icazə al.'],
      ['Yox deyirsə, yoxdur', 'Kimsə söhbəti davam etdirmək istəmirsə, israr etmə.'],
      ['Sual ver', 'Axmaq sual olmur. Kimsə soruşanda gülmə, kömək et.'],
      ['Problem varsa, de', 'Səni nəsə narahat edirsə və ya kiminsə narahat olduğunu görürsənsə, beyci olan təşkilatçıya yaxınlaş. Kömək edəcəyik.'],
    ],
    end: 'Qaydanı pozana əvvəl xəbərdarlıq edirik. Bir də etsə, tədbirdən çıxmasını xahiş edirik.', home: 'Ana səhifə',
  },
};

const en: typeof az = {
  month: 'April 2027', mon: 'April', host: 'Odlar Yurdu University', address: '13 Koroglu Rahimov Street, Baku', register: 'Join on Luhive',
  desc: 'An AWS day run by students: cloud, AI, DevOps and careers.',
  nav: { label: 'Main menu', links: { proqram: 'Schedule', spikerler: 'Speakers', test: 'Quiz', sponsorlar: 'Sponsors', mekan: 'Venue', suallar: 'FAQ' }, join: 'Join', open: 'Menu', close: 'Close' },
  hero: { see: 'See the schedule', soon: 'Registration opens soon', city: 'Baku: Ismailiyya Palace, Maiden Tower, Flame Towers and Heydar Aliyev Center', globe: 'Globe with lines from Baku to AWS regions around the world', here: 'Baku, we are here' },
  cities: { 'eu-north-1': 'Stockholm', 'me-south-1': 'Bahrain', 'ap-south-1': 'Mumbai', 'il-central-1': 'Tel Aviv', 'eu-west-1': 'Ireland', 'af-south-1': 'Cape Town', 'ap-southeast-1': 'Singapore', 'me-central-1': 'UAE', 'ap-south-2': 'Hyderabad', 'eu-south-2': 'Spain', 'ap-southeast-5': 'Malaysia', 'eu-central-2': 'Zurich', 'ap-northeast-1': 'Tokyo', 'ap-northeast-2': 'Seoul', 'ap-east-1': 'Hong Kong', 'ap-east-2': 'Taipei', 'ap-southeast-3': 'Jakarta', 'ap-southeast-7': 'Thailand', 'ap-southeast-2': 'Sydney', 'ap-southeast-4': 'Melbourne', 'ap-southeast-6': 'New Zealand', 'us-east-1': 'N. Virginia', 'us-east-2': 'Ohio', 'us-west-1': 'N. California', 'us-west-2': 'Oregon', 'ca-central-1': 'Canada', 'ca-west-1': 'Calgary', 'mx-central-1': 'Mexico', 'sa-east-1': 'São Paulo' },
  count: { month: 'Until April', day: 'Until the event', units: ['days', 'hours', 'minutes', 'seconds'], label: 'Countdown' },
  big: 'We are students and we run this event ourselves. One day to talk about cloud, AI and your first job.',
  stats: ['students', 'topics', 'halls', 'day'],
  halls: {
    main: ['Main hall', 'The talks are here, and so are the panel and student projects.'],
    second: ['Second hall', 'Tired? Come here. Sit down, take a break, meet companies and other students. Open all day.'],
    ws: ['Workshop', 'Bring your laptop and build your own AI assistant with Amazon Bedrock.'],
  },
  sessions: {
    net: ['Networking', 'Sit down, talk, look around the stands. Come and go as you like.'],
    reg: ['Registration', 'Get your badge, have a coffee, meet people'],
    open: ['Opening', 'A quick hello and we start'],
    key: ['Keynote', 'What students can do with cloud and AI'],
    cloud: ['Your first AWS project', 'We open an account and put a site online'],
    ws1: ['Workshop: Amazon Bedrock', 'We build an AI assistant that knows your files. Group 1'],
    lunch: ['Lunch', 'Food and a chat'],
    sls: ['Serverless and CI/CD', 'You push the code, the site updates itself'],
    ws2: ['Workshop: Amazon Bedrock', 'Same as the morning workshop. Group 2'],
    light: ['Lightning talks', 'Students show their projects, 7 minutes each'],
    panel: ['Panel: your first job', 'Companies and graduates talk, you ask questions'],
    end: ['Closing', 'We say goodbye, then more chat in the second hall'],
  },
  topics: {
    title: 'What we will talk about',
    list: [
      { name: 'Getting into cloud', text: 'What cloud is, why you need it and how it works. If you know nothing yet, start here.', learn: ['Opening an AWS account safely', 'Putting your site on S3', 'Seeing where the money goes'], flow: ['Browser', 'CloudFront', 'S3'] },
      { name: 'AI', text: 'Taking a ready model and building an assistant that knows your files.', learn: ['Picking the right model', 'Getting answers from your own files', 'Building a simple agent'], flow: ['Question', 'File search', 'Bedrock', 'Answer'] },
      { name: 'Serverless and DevOps', text: 'You wrote the code. How do other people get to use it?', learn: ['Writing an API with Lambda', 'Making deploys automatic', 'Checking the logs when something breaks'], flow: ['Git push', 'Test', 'Deploy', 'Lambda'] },
      { name: 'Careers and startups', text: 'How to find your first job and how to start on an idea. Ask anything.', learn: ['Showing a project well on your CV', 'Knowing which certificate you need', 'Finding your first user'], flow: ['Project', 'Portfolio', 'Internship', 'Job'] },
    ],
  },
  prog: {
    title: 'Schedule', filter: 'Choose a hall', all: 'All', day: 'all day', now: 'on now', note: 'The schedule is not final yet. Times and topics may change.',
    plan: 'My plan', empty: 'What do you want to come to? Tap it and it lands here. If two run at the same time, you can pick one.', del: 'Remove', delFull: (t) => `Remove ${t} from my plan`,
    ics: 'Add to calendar', copy: 'Copy my plan', copied: 'Copied', sharePlan: 'Share my plan as an image', share: 'Image for Instagram',
  },
  pic: {
    close: 'Close', which: 'What are you sharing?', full: 'Full schedule', size: 'Size', share: 'Share', save: 'Download image', alt: 'Schedule image', fail: 'The image did not load. Check your internet, then close this and open it again.',
    phone: 'Pick Instagram from the list that opens.', desk: 'The image downloads to your computer. On your phone you can send it straight to Instagram.', day: 'All day', until: (h) => `until ${h}`, note: 'Times may still change',
  },
  spk: { title: 'Speakers', sample: 'Sample', and: ' and ', note: 'Cards marked Sample are not real speakers yet. We will add people here as they confirm.', cta: 'Want to speak too?', text: 'If you have built something with AWS, come and talk about it. If it is your first time on stage, don’t worry, we will help you prepare.', apply: 'Apply', soon: 'Applications open soon' },
  past: {
    title: 'Earlier events at Odlar Yurdu',
    list: [
      ['cyberai', 'November 2026', 'CyberAI Hackathon', '10 teams made the final. The prize was 6,000 AZN.', 'CyberAI Hackathon participants on stage with certificates'],
      ['gamejam', 'May 2026', 'GameDev Bootcamp', '6 weeks of learning and 3 days of competing for a $16,000 prize pool.', 'GameDev Bootcamp winners on stage with cheques'],
      ['fireland', 'November 2025', 'FireLand Hackathon', 'More than 80 students in 20 teams competed for two days.', 'FireLand Hackathon participants at their laptops'],
    ],
  },
  quiz: {
    title: 'How well do you know AWS?', lead: '5 questions, about a minute.', yes: 'That’s right.', no: 'Not quite.', next: 'Next question', end: 'See my result', again: 'Try again', share: 'Share my result', copied: 'Copied',
    score: (n, all) => `You got ${n} out of ${all}`, post: (n, all) => `I got ${n} out of ${all} on the AWS quiz. How many can you get?`,
    top: 'All correct. Come to the workshop, you will like it.', mid: 'Not bad. You can learn the rest in April.', low: 'Don’t worry, everyone starts from zero. Come and learn with us.',
    list: [
      { q: 'What is Amazon S3 for?', a: ['Storing files', 'Sending email', 'Buying a domain'], ok: 0, why: 'Photos, videos, backups, you can put anything there. It can host a simple site too.' },
      { q: 'How do you run code on Lambda?', a: ['I buy a server', 'I just upload the function', 'I set up a virtual machine'], ok: 1, why: 'AWS takes care of the server. You only write the function.' },
      { q: 'What does IAM look after?', a: ['How fast the site is', 'The account currency', 'Who is allowed to do what'], ok: 2, why: 'Who can get into the account and what they can touch is all in IAM. Look there as soon as you open an account.' },
      { q: 'What is EC2?', a: ['A virtual server in the cloud', 'A ready-made mobile app', 'An ad dashboard'], ok: 0, why: 'You start a server when you need it and switch it off when you don’t.' },
      { q: 'What can you do with Amazon Bedrock?', a: ['Host a game server', 'Connect ready AI models to your code', 'Lay cables'], ok: 1, why: 'You use models from several companies through one API. This is what we use in the workshop.' },
    ],
  },
  card: {
    title: 'Tell people you’re coming', lead: 'Type your name, pick a design and add your photo if you like. Then share it as a post or a story.', name: 'Your name', nameEx: 'For example, Aysel Guliyeva', friend: 'Who are you inviting?', friendEx: 'Your friend’s name',
    photo: 'Add your photo', photo2: 'Change photo', bad: 'That image did not open. Pick a JPG or PNG.', verb: 'Text', color: 'Colour', size: 'Size', go: 'Download and share', note: 'This card is not a registration. We don’t send your name or photo anywhere, they stay with you.', alt: 'Share card', pick: 'Choose a design',
    verbs: ['I’m going', 'I’m joining', 'I’m speaking', 'I’m organising'], themes: { narinci: 'Orange', qara: 'Black', boz: 'Grey' },
    names: { qlobus: 'Globe', portret: 'Portrait', say: 'Countdown', bilet: 'Ticket', cagiris: 'Invite', dalga: 'Wave' },
    you: 'Your Name', place: 'Baku, Azerbaijan', started: 'The countdown is on', left: ['days until April', 'days until we meet'], ticket: ['Date', 'Venue', 'Organiser'], qr: 'Schedule online', pal: 'My friend', come: ['come', 'with me'], calls: (n) => `${n} invites you`,
  },
  sp: {
    title: 'Sponsors', luhive: 'A platform for communities and events', replit: 'The Replit community in Baku', cta: 'Want to join them?', lead: 'We are students, so any support helps: money, food, gifts, equipment or a speaker. Here is what we do in return:',
    offer: [['Stand', 'You talk to students face to face in the second hall all day'], ['Workshop', 'You show students your technology by using it with them'], ['Stage', 'You introduce yourself at the opening and speak on the panel'], ['Logo', 'People see you on the site, the stage, the badges and our posts']],
    write: 'Write to us', soon: 'Applications open soon',
  },
  place: { title: 'Where it is', text: 'We will post how to find the halls closer to the event.', map: 'Open in Maps', alt: 'Map' },
  faq: {
    title: 'Got a question?',
    list: [
      ['What date is it?', 'It will be in April, we are still settling the day. We will post it here and on Luhive as soon as we know.'],
      ['Do I need to know how to code?', 'No. The cloud and career talks are for complete beginners. For the workshop, being able to read simple code is enough.'],
      ['What should I bring?', 'If you are joining the workshop, bring your laptop and charger. If not, you don’t need anything.'],
      ['Do I have to stay until the end?', 'No. Come to what interests you and leave when you want.'],
    ],
  },
  last: ['See you in April', 'Join us on Luhive. We will tell you there when the date is set and registration opens.'],
  foot: { label: 'Footer menu', top: 'Back to top' },
  rules: {
    title: 'Code of conduct', lead: 'It applies to everyone: guests, speakers, sponsors and us.',
    list: [
      ['Speak with respect', 'Don’t put anyone down for their age, gender, looks, language, religion or how much they know.'],
      ['Ask before you post', 'If you want to share a close-up photo of someone, get their permission first.'],
      ['No means no', 'If someone does not want to keep talking, don’t insist.'],
      ['Ask questions', 'There are no stupid questions. When someone asks one, don’t laugh, help.'],
      ['Tell us if something is wrong', 'If something bothers you, or you see that someone else is uncomfortable, go to an organiser with a badge. We will help.'],
    ],
    end: 'If someone breaks a rule, we warn them first. If they do it again, we ask them to leave.', home: 'Home page',
  },
};

export const T: Record<Lang, typeof az> = { az, en };
export const dateText = (l: Lang) => (EVENT.date ? new Intl.DateTimeFormat(l === 'az' ? 'az' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Baku' }).format(Date.parse(TARGET)) : T[l].month);
