export const WISH_STYLES = [
  { id: 'Emotional', label: 'Emotional', description: 'Warm & heartfelt' },
  { id: 'Funny', label: 'Funny', description: 'Playful & witty' },
  { id: 'Friendly', label: 'Friendly', description: 'Bright & cheerful' },
  { id: 'Short and Sweet', label: 'Short and Sweet', description: 'Simple & memorable' },
];

const TEMPLATES = {
  Emotional: {
    Friend: [
      'Happy Birthday, {name}! Having you as my friend is one of life’s greatest gifts. Thank you for every quiet laugh, honest conversation, and moment you showed up. May this year return all the warmth you give to everyone around you.',
      'Dear {name}, on your birthday I just want you to know how deeply appreciated you are. Years pass and seasons change, yet our friendship stays steady. Wishing you health, peace, and dreams that finally unfold.',
    ],
    Family: [
      'Happy Birthday, {name}! Home has always felt brighter because of you. I am grateful beyond words for your love, patience, and constant support. May the year ahead bring you comfort, good health, and endless reasons to smile.',
      'Dearest {name}, celebrating you today reminds me how lucky I am to be part of your family. Thank you for the memories we carry and the kindness you share so effortlessly. Wishing you a deeply blessed birthday.',
    ],
    Partner: [
      'Happy Birthday, {name}. Every day with you feels softer, brighter, and more meaningful. Thank you for loving me the way you do and turning ordinary days into my favorite memories. Here’s to another unforgettable year together.',
      'To my wonderful {name}, happy birthday! You are my favorite person to laugh with, dream with, and grow with. May today remind you how truly cherished you are — today and every day ahead.',
    ],
    Relative: [
      'Happy Birthday, {name}! Your warmth and wisdom have always meant so much to our family. Wishing you a joyful year filled with good health, peaceful mornings, and moments surrounded by the people who love you most.',
    ],
    Other: [
      'Happy Birthday, {name}! Wishing you a genuinely meaningful year ahead — filled with moments that move you, people who value you, and dreams coming softly into focus.',
    ],
  },
  Funny: {
    Friend: [
      'Happy Birthday, {name}! You’re officially one year older, definitely not wiser, and still my favorite person to make questionable decisions with. Eat cake like calories don’t count today!',
      'Congrats on surviving another trip around the sun, {name}! Don’t worry about getting older — you’re still younger than you’ll be next year. Now hand over the party snacks.',
    ],
    Family: [
      'Happy Birthday, {name}! Just think how boring this family would be without you... wait, maybe quieter, definitely less entertaining. Wishing you tons of cake and zero chores today!',
      'Happy Birthday, {name}! You’ve officially reached the age where your back goes out more than you do. Wishing you fun, laughter, and extra frosting anyway!',
    ],
    Partner: [
      'Happy Birthday, {name}! You’re lucky to have me as your gift this year — no receipt, no returns! Wishing you endless laughs, great food, and me agreeing with you all day (maybe).',
    ],
    Relative: [
      'Happy Birthday, {name}! Don’t count the candles — just enjoy the fire hazard and the cake! Hoping your day is light, funny, and full of treats.',
    ],
    Other: [
      'Happy Birthday, {name}! May your birthday be filled with cake, zero awkward Zoom calls, and the rare joy of not having to reply to everyone immediately!',
    ],
  },
  Friendly: {
    Friend: [
      'Happy Birthday, {name}! Wishing you a fantastic day packed with good food, great company, and plenty of laughter. Can’t wait to celebrate properly with you soon!',
      'Hey {name}, happiest of birthdays! Hope your new year brings exciting adventures, fresh wins, and lots of reasons to celebrate. Have the best day ever!',
    ],
    Family: [
      'Happy Birthday, {name}! Hope today is relaxing, joyful, and full of all your favorite things. Sending you big birthday hugs and best wishes for an amazing year ahead!',
    ],
    Partner: [
      'Happy Birthday, {name}! So excited to celebrate you today. May this next chapter be your happiest, brightest, and most exciting one yet. Let’s make amazing memories!',
    ],
    Relative: [
      'Happy Birthday, {name}! Wishing you a wonderful celebration and a cheerful year ahead packed with health, happiness, and lovely surprises.',
    ],
    Other: [
      'Happy Birthday, {name}! Wishing you a bright, cheerful celebration today and a fantastic year ahead filled with great moments and success.',
    ],
  },
  'Short and Sweet': {
    Friend: [
      'Happy Birthday, {name}! Wishing you endless joy, laughter, and magic today.',
      'Cheers to you, {name}! May this year be your happiest one yet.',
    ],
    Family: [
      'Happy Birthday, {name}! So grateful for you every single day. Lots of love!',
    ],
    Partner: [
      'Happy Birthday, {name}! Always grateful for you. Here’s to us and your brightest year.',
    ],
    Relative: [
      'Happy Birthday, {name}! Sending warm wishes for a joyful and healthy year ahead.',
    ],
    Other: [
      'Happy Birthday, {name}! Wishing you happiness, health, and a wonderful day.',
    ],
  },
};

const LOCALIZED_WISHES = {
  'hi-Latn': {
    Emotional: [
      'Janamdin Mubarak ho, {name}! Tumhari dosti/saath meri zindagi ka sabse khoobsurat tohfa hai. Bhagwan kare tumhari zindagi hamesha khushiyon, sehat aur sukoon se bhari rahe.',
      'Happy Birthday, {name}! Tum jaise khaas insaan zindagi me bahut kam milte hain. Aane wala saal tumhare saare sapne poore kare aur tum hamesha muskuraate raho!',
    ],
    Funny: [
      'Janamdin Mubarak, {name}! Ek saal aur bade ho gaye, par dimaag abhi bhi wahi hai 😄 Aaj cake khane ka pura haq hai — party kab de rahe ho?',
      'Happy Birthday, {name}! Umra mat gino, bas cake kaato aur khush raho! Waise gift ke naam par meri duaayein hi kaafi hain na? 😂',
    ],
    Friendly: [
      'Happy Birthday, {name}! Aaj ka din dher saari masti, ache khaane aur pyaari yaadon ke saath manao. Aane wala saal shandaar ho!',
      'Janamdin ki dher saari shubhkamnayein, {name}! Tum hamesha khush, swasth aur successful raho. Enjoy your special day!',
    ],
    'Short and Sweet': [
      'Happy Birthday, {name}! Hamesha khush raho aur chamakte raho!',
      'Janamdin Mubarak, {name}! Dher saari khushiyan aur pyaar!',
    ],
  },
  hi: {
    Emotional: ['जन्मदिन की हार्दिक शुभकामनाएँ, {name}! आपका साथ मेरे जीवन का सबसे अनमोल उपहार है। ईश्वर आपको हमेशा स्वस्थ, खुश और सफल रखे।'],
    Funny: ['जन्मदिन मुबारक, {name}! एक साल और बड़े हो गए, पर शरारतें अभी भी वही हैं 😄 आज केक खूब खाना और पार्टी पक्की रखना!'],
    Friendly: ['जन्मदिन की ढेर सारी शुभकामनाएँ, {name}! आपका आज का दिन खुशियों, हँसी और प्यारी यादों से भरा रहे।'],
    'Short and Sweet': ['जन्मदिन मुबारक, {name}! सदा मुस्कुराते और चमकते रहो!'],
  },
  bn: {
    Emotional: ['শুভ জন্মদিন, {name}! তোমার উপস্থিতি আমাদের জীবনকে সুন্দর করে তোলে। আগামী বছর তোমার জীবনে অসীম আনন্দ ও শান্তি নিয়ে আসুক।'],
    Funny: ['শুভ জন্মদিন, {name}! আরেক বছর বড় হলে, কিন্তু মজা করা কিন্তু কমে নি 😄 আজ কেক আর ট্রিট চাই কিন্তু!'],
    Friendly: ['অনেক অনেক শুভেচ্ছা, {name}! তোমার দিনটি হাসি, আনন্দ ও ভালোবাসায় ভরে উঠুক।'],
    'Short and Sweet': ['শুভ জন্মদিন, {name}! সবসময় ভালো থেকো ও হাসিখুশি থেকো!'],
  },
  mr: {
    Emotional: ['वाढदिवसाच्या मनःपूर्वक शुभेच्छा, {name}! तुमची साथ आमच्यासाठी खूप मौल्यवान आहे. येणारे वर्ष सुख, आरोग्य आणि समृद्धीचे जावो.'],
    Funny: ['हॅप्पी बर्थडे, {name}! एक वर्षाने मोठे झालात, पण मस्ती अजूनही तशीच आहे 😄 आज केक आणि पार्टी नक्की!'],
    Friendly: ['वाढदिवसाच्या खूप खूप शुभेच्छा, {name}! तुमचा आजचा दिवस आनंदाने आणि हसण्याने भरून जावो.'],
    'Short and Sweet': ['वाढदिवसाच्या शुभेच्छा, {name}! नेहमी हसत आणि आनंदी रहा!'],
  },
  ta: {
    Emotional: ['பிறந்தநாள் வாழ்த்துக்கள், {name}! உங்கள் அன்பும் நட்பும் வாழ்க்கையின் மிகப் பெரிய பரிசு. இந்த ஆண்டு உங்களுக்கு அமைதியும் மகிழ்ச்சியும் நிறைந்ததாக அமையட்டும்.'],
    Funny: ['ஹேப்பி பர்த்டே, {name}! வயசு கூடிட்டே போகுது, ஆனா சேட்டை மட்டும் குறையல 😄 கேக் எங்கே, ட்ரீட் எப்போ?'],
    Friendly: ['இனிய பிறந்தநாள் நல்வாழ்த்துக்கள், {name}! இந்த நாள் உங்களுக்கு சிரிப்பும் கொண்டாட்டமும் நிறைந்ததாக இருக்கட்டும்.'],
    'Short and Sweet': ['பிறந்தநாள் வாழ்த்துக்கள், {name}! எப்போதும் மகிழ்ச்சியாக இருங்கள்!'],
  },
  te: {
    Emotional: ['పుట్టినరోజు శుభాకాంక్షలు, {name}! మీ స్నేహం నా జీవితానికి ఒక అందమైన బహుమతి. రాబోయే సంవత్సరం మీకు ఆరోగ్యం, సంతోషం తీసుకురావాలని కోరుకుంటున్నాను.'],
    Funny: ['హ్యాపీ బర్త్‌డే, {name}! ఇంకో ఏడాది పెరిగింది, కానీ అల్లరి ఇంకా అలాగే ఉంది 😄 కేక్ కట్ చేసి పార్టీ ఇవ్వడం మర్చిపోకండి!'],
    Friendly: ['పుట్టినరోజు శుభాకాంక్షలు, {name}! ఈ రోజు మీకు ఆనందం మరియు మధుర జ్ఞాపకాలతో నిండిపోవాలి.'],
    'Short and Sweet': ['పుట్టినరోజు శుభాకాంక్షలు, {name}! ఎప్పుడూ నవ్వుతూ ఉండండి!'],
  },
  gu: {
    Emotional: ['જન્મદિવસની હાર્દિક શુભેચ્છાઓ, {name}! તમારો સાથ અમારા જીવનની સૌથી મોટી ભેટ છે. આવનારું વર્ષ સુખ, શાંતિ અને સમૃદ્ધિ લાવે.'],
    Funny: ['હેપ્પી બર્થડે, {name}! એક વર્ષ વધુ મોટા થયા, પણ મસ્તી હજુ એવી જ છે 😄 આજે કેક અને પાર્ટી તો બને જ!'],
    Friendly: ['જન્મદિવસની ખૂબ ખૂબ શુભેચ્છાઓ, {name}! તમારો આજનો દિવસ ખુશીઓ અને હાસ્યથી ભરેલો રહે.'],
    'Short and Sweet': ['જન્મદિવસની શુભેચ્છાઓ, {name}! હંમેશા ખુશ રહો!'],
  },
  kn: {
    Emotional: ['ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು, {name}! ನಿಮ್ಮ ಸ್ನೇಹ ನನ್ನ ಜೀವನದ ಅಮೂಲ್ಯ ಉಡುಗೊರೆ. ಮುಂಬರುವ ವರ್ಷ ನಿಮಗೆ ಸಂತೋಷ ಮತ್ತು ಆರೋಗ್ಯ ತರಲಿ.'],
    Funny: ['ಹ್ಯಾಪಿ ಬರ್ತ್‌ಡೇ, {name}! ಇನ್ನೊಂದು ವರ್ಷ ದೊಡ್ಡವರಾದ್ರಿ, ಆದ್ರೆ ತುಂಟಾಟ ಹಾಗೇ ಇದೆ 😄 ಕೇಕ್ ಮತ್ತು ಪಾರ್ಟಿ ಯಾವಾಗ?'],
    Friendly: ['ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು, {name}! ನಿಮ್ಮ ದಿನ ಸಂತೋಷ ಮತ್ತು ಸುಂದರ ನೆನಪುಗಳಿಂದ ತುಂಬಿರಲಿ.'],
    'Short and Sweet': ['ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು, {name}! ಯಾವಾಗಲೂ ನಗುತ್ತಾ ಇರಿ!'],
  },
  ml: {
    Emotional: ['ജന്മദിനാശംസകൾ, {name}! നിങ്ങളുടെ സൗഹൃദം എന്റെ ജീവിതത്തിലെ വലിയ അനുഗ്രഹമാണ്. വരാനിരിക്കുന്ന വർഷം സന്തോഷവും സമാധാനവും നൽകട്ടെ.'],
    Funny: ['ഹാപ്പി ബർത്ത്ഡേ, {name}! ഒരു വയസ്സ് കൂടി കൂടി, പക്ഷേ കുസൃതി ഇതുവരെ കുറഞ്ഞിട്ടില്ല 😄 കേക്കും ട്രീറ്റും എപ്പോ?'],
    Friendly: ['ഹൃദയം നിറഞ്ഞ ജന്മദിനാശംസകൾ, {name}! ഈ ദിവസം സന്തോഷവും മനോഹരമായ ഓർമ്മകളും നിറയട്ടെ.'],
    'Short and Sweet': ['ജന്മദിനാശംസകൾ, {name}! എപ്പോഴും സന്തോഷത്തോടെ ഇരിക്കൂ!'],
  },
  pa: {
    Emotional: ['ਜਨਮਦਿਨ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ, {name}! ਤੁਹਾਡਾ ਸਾਥ ਸਾਡੀ ਜ਼ਿੰਦਗੀ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਤੋਹਫ਼ਾ ਹੈ। ਆਉਣ ਵਾਲਾ ਸਾਲ ਖੁਸ਼ੀਆਂ ਤੇ ਸਿਹਤ ਲੈ ਕੇ ਆਵੇ।'],
    Funny: ['ਹੈਪੀ ਬਰਥਡੇ, {name}! ਇੱਕ ਸਾਲ ਹੋਰ ਵੱਡੇ ਹੋ ਗਏ, ਪਰ ਸ਼ਰਾਰਤਾਂ ਉਹੀ ਨੇ 😄 ਅੱਜ ਕੇਕ ਤੇ ਪਾਰਟੀ ਪੱਕੀ ਰੱਖਿਓ!'],
    Friendly: ['ਜਨਮਦਿਨ ਦੀਆਂ ਬਹੁਤ-ਬਹੁਤ ਵਧਾਈਆਂ, {name}! ਤੁਹਾਡਾ ਅੱਜ ਦਾ ਦਿਨ ਹਾਸੇ ਅਤੇ ਖੁਸ਼ੀਆਂ ਨਾਲ ਭਰਪੂਰ ਰਹੇ।'],
    'Short and Sweet': ['ਜਨਮਦਿਨ ਮੁਬਾਰਕ, {name}! ਹਮੇਸ਼ਾ ਖੁਸ਼ ਤੇ ਚਮਕਦੇ ਰਹੋ!'],
  },
  or: {
    Emotional: ['ଜନ୍ମଦିନର ହାର୍ଦ୍ଦିକ ଶୁଭେଚ୍ଛା, {name}! ଆପଣଙ୍କ ସାଥ୍ ଆମ ଜୀବନର ସବୁଠୁ ସୁନ୍ଦର ଉପହାର। ଆଗାମୀ ବର୍ଷ ଖୁସି ଓ ସୁସ୍ଥତା ଆଣିଦେଉ।'],
    Funny: ['ହ୍ୟାପି ବର୍ଥଡେ, {name}! ଆଉ ଗୋଟିଏ ବର୍ଷ ବଡ଼ ହୋଇଗଲେ, କିନ୍ତୁ ମଜା ଏମିତି ରହିଛି 😄 ଆଜି କେକ୍ ଓ ପାର୍ଟି ନିଶ୍ଚିତ!'],
    Friendly: ['ଜନ୍ମଦିନର ଅନେକ ଶୁଭେଚ୍ଛା, {name}! ଆପଣଙ୍କ ଦିନ ହସ, ଖୁସି ଓ ସୁନ୍ଦର ସ୍ମୃତିରେ ଭରିଯାଉ।'],
    'Short and Sweet': ['ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା, {name}! ସବୁବେଳେ ଖୁସି ରୁହନ୍ତୁ!'],
  },
  ur: {
    Emotional: ['سالگرہ مبارک، {name}! آپ کی دوستی اور ساتھ میری زندگی کا سب سے خوبصورت تحفہ ہے۔ دعا ہے کہ آنے والا سال آپ کے لیے خوشیاں، صحت اور سکون لے کر آئے۔'],
    Funny: ['ہیپی برتھ ڈے، {name}! ایک سال اور بڑے ہو گئے، مگر شرارتیں ابھی تک وہی ہیں 😄 آج کیک کھانا اور پارٹی دینا لازم ہے!'],
    Friendly: ['سالگرہ کی ڈھیروں مبارکباد، {name}! آپ کا آج کا دن خوشیوں، ہنسی اور خوبصورت یادوں سے بھرا رہے۔'],
    'Short and Sweet': ['سالگرہ مبارک، {name}! ہمیشہ خوش اور مسکراتے رہیں!'],
  },
};

export function generateWish({
  friendName = 'Friend',
  relationship = 'Friend',
  style = 'Friendly',
  seedIndex = 0,
  language = 'en',
}) {
  const firstWord = String(friendName || 'Friend').trim().split(/\s+/)[0] || 'Friend';
  const cleanName = firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();

  if (language && language !== 'en' && LOCALIZED_WISHES[language]) {
    const langGroup = LOCALIZED_WISHES[language];
    const options = langGroup[style] || langGroup.Friendly;
    const index = Math.abs(seedIndex) % options.length;
    return options[index].replaceAll('{name}', cleanName);
  }
  const styleGroup = TEMPLATES[style] || TEMPLATES.Friendly;
  const options = styleGroup[relationship] || styleGroup.Friend || styleGroup.Other;
  const index = Math.abs(seedIndex) % options.length;
  return options[index].replaceAll('{name}', cleanName);
}
