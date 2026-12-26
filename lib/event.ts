// Saytda dəyişəcək hər şey bu fayldadır.
export const EVENT = {
  name: 'AWS Student Community Day',
  fullName: 'AWS Student Community Day Odlar Yurdu',
  short: 'AWS SCD Odlar Yurdu',
  // Dəqiq gün bilinəndə yaz: '2027-04-15'. Onda geri sayım o günə keçir, təqvim düymələri açılır.
  date: '',
  month: '2027-04',
  monthText: 'Aprel 2027',
  host: 'Odlar Yurdu Universiteti',
  address: 'Koroğlu Rəhimov küçəsi 13, Bakı',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odlar+Yurdu+Universiteti+Bak%C4%B1',
  mapEmbed: 'https://www.google.com/maps?q=Odlar+Yurdu+Universiteti+Bak%C4%B1&hl=az&z=16&output=embed',
  url: 'https://aws-scd-baku.vercel.app',
  luhive: 'https://oyu.luhive.com',
  // Luhive-də tədbirin öz səhifəsi açılanda linki və düymə yazısını dəyiş
  registerUrl: 'https://oyu.luhive.com',
  registerText: 'Luhive-də qoşul',
  // Boş qalanda düymə yerinə "tezliklə" qeydi görünür
  speakerUrl: '',
  sponsorUrl: '',
};

export const TARGET = EVENT.date ? `${EVENT.date}T09:00:00+04:00` : `${EVENT.month}-01T00:00:00+04:00`;
export const dateText = EVENT.date ? new Intl.DateTimeFormat('az', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Baku' }).format(Date.parse(TARGET)) : EVENT.monthText;

export type Session = { id: string; from: string; to: string; title: string; text: string; hall: string; open?: boolean; all?: boolean };

// Üç yer var. Spikerin yeri sessiyasının zalından götürülür
export const HALLS = [
  { name: 'Əsas zal', text: 'Çıxışlar, panel və tələbə layihələri. Günün əsas hissəsi burada keçir.' },
  { name: 'İkinci zal', text: 'Networking və istirahət. Otur, söhbət et, şirkətlərlə tanış ol, istədiyin vaxt gir-çıx.' },
  { name: 'Workshop', text: 'Noutbuku açıb Amazon Bedrock ilə öz köməkçini qurursan.' },
];

// İlkin proqram. open: spiker yeri hələ boşdur, all: bütün gün açıqdır
export const PROGRAM: Session[] = [
  { id: 'net', from: '10:00', to: '17:30', title: 'Networking', text: 'Söhbət, stendlər və istirahət. İstədiyin vaxt gir-çıx.', hall: 'İkinci zal', all: true },
  { id: 'reg', from: '09:00', to: '10:00', title: 'Qeydiyyat', text: 'Beyc, qəhvə, tanışlıq', hall: 'İkinci zal' },
  { id: 'open', from: '10:00', to: '10:20', title: 'Açılış', text: 'Təşkilatçılar və qonaqlar', hall: 'Əsas zal' },
  { id: 'key', from: '10:20', to: '11:00', title: 'Əsas çıxış', text: 'Bulud və süni intellekt tələbəyə nə verir', hall: 'Əsas zal', open: true },
  { id: 'cloud', from: '11:10', to: '12:30', title: 'AWS-də ilk layihə', text: 'Hesab açmaqdan işləyən sayta qədər', hall: 'Əsas zal', open: true },
  { id: 'ws1', from: '11:10', to: '12:30', title: 'Workshop: Amazon Bedrock', text: 'Öz sənədlərinə cavab verən köməkçi qururuq. Birinci qrup', hall: 'Workshop' },
  { id: 'lunch', from: '12:30', to: '13:30', title: 'Nahar', text: 'Stendlər və sərbəst söhbət', hall: 'İkinci zal' },
  { id: 'sls', from: '13:30', to: '14:50', title: 'Serverless və CI/CD', text: 'Koddan canlı məhsula qədər', hall: 'Əsas zal', open: true },
  { id: 'ws2', from: '13:30', to: '14:50', title: 'Workshop: Amazon Bedrock', text: 'Səhərki sessiyanın təkrarı. İkinci qrup', hall: 'Workshop' },
  { id: 'light', from: '15:00', to: '15:50', title: 'Qısa çıxışlar', text: 'Tələbə layihələri, hər birinə 7 dəqiqə', hall: 'Əsas zal', open: true },
  { id: 'panel', from: '16:00', to: '17:00', title: 'Panel: ilk işə gedən yol', text: 'Şirkətlər və məzunlar sualları cavablandırır', hall: 'Əsas zal' },
  { id: 'end', from: '17:00', to: '17:30', title: 'Bağlanış', text: 'Yekun, sonra ikinci zalda söhbət', hall: 'Əsas zal' },
];

export const TOPICS = [
  { name: 'Bulud əsasları', text: 'Server, yaddaş və şəbəkə buludda necə işləyir. Sıfırdan başlayanlar üçün.', learn: ['Hesabı təhlükəsiz qurmaq', 'S3-də sayt yerləşdirmək', 'Xərcə nəzarət etmək'], flow: ['Brauzer', 'CloudFront', 'S3'] },
  { name: 'Süni intellekt', text: 'Hazır modeldən öz sənədlərini bilən köməkçiyə qədər.', learn: ['Model seçmək', 'Cavabı sənədə əsaslandırmaq', 'Agent qurmaq'], flow: ['Sual', 'Sənəd axtarışı', 'Bedrock', 'Cavab'] },
  { name: 'Serverless və DevOps', text: 'Kodu yazandan istifadəçi onu görənə qədər olan yol.', learn: ['Lambda ilə API yazmaq', 'Avtomatik deploy qurmaq', 'Logları oxumaq'], flow: ['Git push', 'Test', 'Deploy', 'Lambda'] },
  { name: 'Karyera və startap', text: 'İlk iş, təcrübə və ideyanı məhsula çevirmək haqqında açıq söhbət.', learn: ['Layihəni düzgün göstərmək', 'Sertifikat seçmək', 'İlk istifadəçini tapmaq'], flow: ['Layihə', 'Portfolio', 'Təcrübə', 'İş'] },
];

export const at = (hm: string) => Date.parse(`${EVENT.date || '2027-04-01'}T${hm}:00+04:00`);
