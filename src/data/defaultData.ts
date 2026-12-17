import type { GalleryPhoto, Notice, ServiceGuide, SiteSettings } from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_ration_shop_1797429458207.jpg';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  shopName: 'NANDLAL RATION SEVA',
  ownerName: 'Nandlal Prasad Kushwaha',
  phone: '9955640355',
  whatsappNumber: '919955640355',
  whatsappGroupUrl: 'https://wa.me/919955640355?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%2C%20%E0%A4%AE%E0%A5%81%E0%A4%9D%E0%A5%87%20%E0%A4%A8%E0%A4%82%E0%A4%A6%E0%A4%B2%E0%A4%BE%E0%A4%B2%20%E0%A4%B0%E0%A4%BE%E0%A4%B6%E0%A4%A8%20%E0%A4%B8%E0%A5%87%E0%A4%B5%E0%A4%BE%20%E0%A4%B5%E0%A5%8D%E0%A4%B9%E0%A4%BE%E0%A4%9F%E0%A5%8D%E0%A4%B8%E0%A4%8F%E0%A4%AA%20%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A5%81%E0%A4%AA%20%E0%A4%AE%E0%A5%87%E0%A4%82%20%E0%A4%9C%E0%A5%8B%E0%A4%A1%E0%A4%BC%E0%A5%87%E0%A4%82%E0%A5%A4',
  address: 'Barwat Sena, Bettiah, Ward No. 38, West Champaran, Bihar, India',
  addressHindi: 'बरवत सेना, बेतिया, वार्ड नं. 38, पश्चिम चंपारण, बिहार',
  latitude: 26.8085,
  longitude: 84.5162,
  distributionStatus: 'active',
  distributionDates: 'मासिक वितरण चक्र: 16 तारीख से 28 तारीख तक',
  distributionTiming: 'सुबह 8:00 बजे से दोपहर 2:00 बजे तक (प्रतिदिन)',
  heroAnnouncement:
    'दिसंबर माह का राशन वितरण प्रारंभ है। कृपया आधार कार्ड व राशन कार्ड साथ लाएं और सभी सदस्यों का e-KYC समय पर कराएं।',
};

export const DEFAULT_NOTICES: Notice[] = [
  {
    id: 'default-distribution-started',
    titleHi: 'मासिक राशन वितरण प्रारंभ हो गया है',
    titleEn: 'Monthly Ration Distribution Started',
    bodyHi:
      'बरवत सेना, वार्ड नं. 38 के सभी लाभार्थियों को सूचित किया जाता है कि गेहूँ एवं चावल का नियमित वितरण ई-पॉस (e-POS) मशीन द्वारा शुरू हो गया है। कृपया अपना राशन कार्ड और आधार कार्ड साथ लाएं।',
    bodyEn:
      'Regular wheat and rice distribution via e-POS biometric verification has started for Ward No. 38 beneficiaries.',
    category: 'distribution_started',
    isPinned: true,
    isPublished: true,
    authorUid: 'system',
    createdAtLabel: 'दिसंबर 2026',
  },
  {
    id: 'default-stock-arrived',
    titleHi: 'नया गेहूँ और चावल स्टॉक दुकान पर प्राप्त हुआ',
    titleEn: 'Fresh Wheat & Rice Stock Arrived',
    bodyHi:
      'इस माह के आवंटन के अनुसार स्वच्छ गेहूँ एवं चावल की नई खेप उचित मूल्य दुकान पर पहुंच चुकी है। लाभार्थी निर्धारित समय के भीतर अपना राशन प्राप्त कर सकते हैं।',
    bodyEn: 'Fresh wheat and rice allocation stock has arrived at the Fair Price Shop.',
    category: 'stock_arrived',
    isPinned: false,
    isPublished: true,
    authorUid: 'system',
    createdAtLabel: 'दिसंबर 2026',
  },
  {
    id: 'default-ekyc-govt',
    titleHi: 'Smart PDS 2.0 व सभी सदस्यों का e-KYC अनिवार्य',
    titleEn: 'Smart PDS 2.0 & Mandatory Member e-KYC',
    bodyHi:
      'खाद्य एवं उपभोक्ता संरक्षण विभाग, बिहार के निर्देशानुसार राशन कार्ड के सभी सदस्यों का आधार e-KYC कराना आवश्यक है। दुकान पर e-POS मशीन से निःशुल्क e-KYC सत्यापन किया जा रहा है।',
    bodyEn:
      'As per Bihar Food & Consumer Protection Department guidelines under Smart PDS 2.0, Aadhaar e-KYC of all ration card members is mandatory.',
    category: 'govt_announcement',
    isPinned: false,
    isPublished: true,
    authorUid: 'system',
    createdAtLabel: 'दिसंबर 2026',
  },
  {
    id: 'default-timing-notice',
    titleHi: 'दुकान खुलने एवं राशन तौल का समय',
    titleEn: 'Shop Opening & Distribution Timing',
    bodyHi:
      'दुकान प्रतिदिन सुबह 8:00 बजे से दोपहर 2:00 बजे तक खुली रहती है। सर्वर धीमा होने पर कृपया धैर्य बनाए रखें, बारी-बारी से सभी को राशन दिया जाएगा।',
    bodyEn: 'Shop remains open daily from 8:00 AM to 2:00 PM.',
    category: 'timing',
    isPinned: false,
    isPublished: true,
    authorUid: 'system',
    createdAtLabel: 'दिसंबर 2026',
  },
];

export const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: 'default-shop-front',
    titleHi: 'उचित मूल्य राशन दुकान काउंटर',
    titleEn: 'Fair Price Shop Counter',
    category: 'shop',
    imageUrl: HERO_IMAGE_PATH,
    storagePath: '',
    captionHi: 'बरवत सेना, बेतिया (वार्ड नं. 38) स्थित स्वच्छ एवं व्यवस्थित राशन वितरण केंद्र।',
    isPublished: true,
    authorUid: 'system',
  },
  {
    id: 'default-grains',
    titleHi: 'स्वच्छ गेहूँ एवं चावल का स्टॉक',
    titleEn: 'Clean Wheat & Rice Stock',
    category: 'grains',
    imageUrl: '/src/assets/images/gallery_wheat_rice_1797429456872.jpg',
    storagePath: '',
    captionHi: 'लाभार्थियों के लिए उच्च गुणवत्ता वाला गेहूँ और चावल भंडार।',
    isPublished: true,
    authorUid: 'system',
  },
  {
    id: 'default-distribution',
    titleHi: 'डिजिटल कांटे से सटीक तौल व वितरण',
    titleEn: 'Accurate Digital Weighing & Distribution',
    category: 'distribution',
    imageUrl: '/src/assets/images/gallery_ration_distribution_1797429460471.jpg',
    storagePath: '',
    captionHi: 'इलेक्ट्रॉनिक तराजू और ई-पॉस प्रणाली के माध्यम से पारदर्शी राशन वितरण।',
    isPublished: true,
    authorUid: 'system',
  },
  {
    id: 'default-ekyc',
    titleHi: 'ई-पॉस बायोमेट्रिक एवं e-KYC सहायता',
    titleEn: 'e-POS Biometric & e-KYC Assistance',
    category: 'public_service',
    imageUrl: '/src/assets/images/gallery_ekyc_service_1797429460810.jpg',
    storagePath: '',
    captionHi: 'दुकान पर आधार सत्यापन और e-KYC की जानकारी एवं सहायता।',
    isPublished: true,
    authorUid: 'system',
  },
  {
    id: 'default-camp',
    titleHi: 'नागरिक जानकारी एवं दस्तावेज़ मार्गदर्शन शिविर',
    titleEn: 'Citizen Document Guidance Camp',
    category: 'events',
    imageUrl: '/src/assets/images/gallery_seva_camp_1797429460122.jpg',
    storagePath: '',
    captionHi: 'नया राशन कार्ड व दस्तावेज़ संबंधी जानकारी के लिए जन-सहायता अभियान।',
    isPublished: true,
    authorUid: 'system',
  },
];

export const DEFAULT_SERVICE_GUIDES: ServiceGuide[] = [
  {
    id: 'new_ration_card',
    slug: 'new-ration-card',
    titleHi: 'नया राशन कार्ड (New Ration Card)',
    titleEn: 'New Ration Card Document Checklist',
    summaryHi:
      'पात्र परिवार Smart PDS 2.0 / बिहार खाद्य एवं उपभोक्ता संरक्षण विभाग के अधिकृत पोर्टल या नजदीकी RTPS/वसुधा केंद्र के माध्यम से नए राशन कार्ड हेतु आवेदन कर सकते हैं।',
    summaryEn: 'Required documents checklist for applying for a new Bihar NFSA Ration Card.',
    documentsHi: [
      'परिवार के सभी सदस्यों का आधार कार्ड (Aadhaar cards of all family members)',
      'निवास प्रमाण पत्र (Residential certificate)',
      'बैंक पासबुक का पहला पृष्ठ — खाता संख्या व IFSC सहित (Bank passbook first page)',
      'पूरे परिवार का समूह फोटो (Family group photograph)',
      'आवेदक के हस्ताक्षर का फोटो / स्कैन (Applicant signature photograph)',
      'आय प्रमाण पत्र (Income certificate)',
      'जाति प्रमाण पत्र — यदि लागू हो (Caste certificate if applicable)',
      'दिव्यांग प्रमाण पत्र — यदि लागू हो (Disability certificate if applicable)',
      'आवश्यकतानुसार अन्य पहचान दस्तावेज़ (Other identity documents if required)',
    ],
    stepsHi: [
      'सबसे पहले RTPS (serviceonline.bihar.gov.in) से निवास, आय और जाति प्रमाण पत्र बनवाएं।',
      'सभी सदस्यों के आधार कार्ड और बैंक पासबुक की स्पष्ट प्रति तैयार रखें।',
      'अधिकृत सरकारी पोर्टल (ePDS / Smart PDS 2.0) या लोक सेवा केंद्र के माध्यम से आवेदन जमा करें।',
    ],
    portalNoteHi:
      'अस्वीकरण: राशन कार्ड की स्वीकृति एवं निर्माण केवल अधिकृत बिहार सरकारी विभाग द्वारा किया जाता है, इस वेबसाइट द्वारा नहीं।',
    order: 1,
    isActive: true,
    authorUid: 'system',
  },
  {
    id: 'add_member',
    slug: 'add-member',
    titleHi: 'सदस्य जोड़ें (Add Member)',
    titleEn: 'Add New Family Member',
    summaryHi:
      'नवजात शिशु, नवविवाहित बहू या परिवार के छूटे हुए पात्र सदस्य का नाम मौजूदा राशन कार्ड में जोड़ने के लिए आवश्यक दस्तावेज़।',
    summaryEn: 'Required documents to add a new member to an existing ration card.',
    documentsHi: [
      'मौजूदा राशन कार्ड (Existing ration card)',
      'नए सदस्य का आधार कार्ड (Aadhaar card of new member)',
      'बच्चे का नाम जोड़ने हेतु जन्म प्रमाण पत्र (Birth certificate for a child)',
      'नवविवाहित महिला के लिए विवाह प्रमाण पत्र एवं पूर्व राशन कार्ड से नाम विलोपन/हटाए जाने का प्रमाण — जहां लागू हो (Marriage certificate and previous-card deletion proof for a newly married woman, wherever applicable)',
    ],
    stepsHi: [
      'नए सदस्य का आधार कार्ड और संबंधित प्रमाण पत्र (जन्म/विवाह/विलोपन प्रमाण) तैयार रखें।',
      'अधिकृत Smart PDS 2.0 / खाद्य विभाग प्रक्रिया के अंतर्गत ऑनलाइन या अनुमंडल/प्रखंड स्तर पर आवेदन करें।',
    ],
    portalNoteHi:
      'नोट: पहले से किसी अन्य राशन कार्ड में नाम दर्ज होने पर वहां से नाम विलोपन (Deletion) कराना आवश्यक होता है।',
    order: 2,
    isActive: true,
    authorUid: 'system',
  },
  {
    id: 'delete_member',
    slug: 'delete-member',
    titleHi: 'सदस्य हटाएं (Delete Member)',
    titleEn: 'Delete Family Member',
    summaryHi:
      'विवाह, स्थानांतरण या मृत्यु की स्थिति में राशन कार्ड से संबंधित सदस्य का नाम हटवाने हेतु आवश्यक दस्तावेज़।',
    summaryEn: 'Documents required to remove a member from an existing ration card.',
    documentsHi: [
      'मौजूदा राशन कार्ड (Existing ration card)',
      'संबंधित सदस्य का आधार कार्ड (Relevant member’s Aadhaar)',
      'मृत्यु प्रमाण पत्र — यदि लागू हो (Death certificate if applicable)',
      'विवाह / स्थानांतरण प्रमाण — यदि लागू हो (Marriage/transfer proof if applicable)',
      'नाम हटाने का स्पष्ट कारण (Reason for deletion)',
    ],
    stepsHi: [
      'नाम हटाने का कारण (मृत्यु, विवाह या अन्यत्र निवास) स्पष्ट करते हुए प्रमाण पत्र संलग्न करें।',
      'सरकारी पोर्टल / संबंधित प्रखंड आपूर्ति कार्यालय के माध्यम से विलोपन अनुरोध दर्ज करें।',
    ],
    portalNoteHi:
      'सही समय पर नाम विलोपन कराने से नए परिवार या कार्ड में नाम जोड़ने में कोई तकनीकी बाधा नहीं आती।',
    order: 3,
    isActive: true,
    authorUid: 'system',
  },
  {
    id: 'correction',
    slug: 'correction',
    titleHi: 'राशन कार्ड सुधार (Correction)',
    titleEn: 'Ration Card Details Correction',
    summaryHi:
      'नाम की वर्तनी, उम्र, पता, संबंध या आधार लिंकिंग में सुधार हेतु आवश्यक दस्तावेज़।',
    summaryEn: 'Documents required for correcting details on an existing ration card.',
    documentsHi: [
      'मौजूदा राशन कार्ड (Existing ration card)',
      'सही नाम/उम्र/पते का सहायक पहचान प्रमाण — आधार कार्ड, मतदाता पहचान पत्र या जन्म प्रमाण पत्र (Supporting identity proof)',
    ],
    stepsHi: [
      'आधार कार्ड में विवरण सही कराएं ताकि e-POS और Smart PDS 2.0 डेटा से मिलान हो सके।',
      'सहायक पहचान प्रमाण के साथ अधिकृत सरकारी प्रणाली के माध्यम से सुधार आवेदन जमा करें।',
    ],
    portalNoteHi: 'दस्तावेज़ और आधार कार्ड का विवरण एक जैसा होना अनिवार्य है।',
    order: 4,
    isActive: true,
    authorUid: 'system',
  },
  {
    id: 'other_services',
    slug: 'other-services',
    titleHi: 'अन्य राशन सेवाएं (Other Services)',
    titleEn: 'Download, Status, ONORC & e-KYC Information',
    summaryHi:
      'राशन कार्ड डाउनलोड, सूची जांच, परिवार विभाजन, मुखिया परिवर्तन, कार्ड सरेंडर, One Nation One Ration Card एवं e-KYC से जुड़ी जानकारी।',
    summaryEn: 'Information on downloads, status checks, splitting, ONORC, and e-KYC.',
    documentsHi: [
      'राशन कार्ड डाउनलोड व सूची जांच (Ration card download & Ration card list — Smart PDS 2.0 / ePDS Bihar पोर्टल)',
      'राशन कार्ड विवरण सत्यापन व आवेदन स्थिति (Ration card details verification & Application status)',
      'परिवार विभाजन व परिवार मुखिया परिवर्तन (Family splitting & Change of family head — दोनों पक्षों का आधार व सहमति)',
      'कार्ड सरेंडर / रद्द करना (Card surrender/cancellation — अपात्र होने या स्थानांतरण पर)',
      'वन नेशन वन राशन कार्ड (One Nation One Ration Card / ONORC — देश के किसी भी राज्य में राशन पोर्टेबिलिटी की सुविधा)',
      'ई-केवाईसी जानकारी (e-KYC — सभी सदस्यों का आधार बायोमेट्रिक सत्यापन, उचित मूल्य दुकान पर e-POS मशीन से निःशुल्क)',
    ],
    stepsHi: [
      'अपने राशन कार्ड के सभी सदस्यों का e-KYC अपनी राशन दुकान पर जाकर e-POS मशीन से अवश्य कराएं।',
      'ONORC के तहत प्रवासी कामगार बिना नया कार्ड बनाए देश के किसी भी उचित मूल्य दुकान से अपना हिस्सा प्राप्त कर सकते हैं।',
    ],
    portalNoteHi:
      'आवेदन एवं सरकारी शुल्क की वास्तविक जानकारी केवल बिहार सरकार के आधिकारिक पोर्टल पर ही सत्यापित करें।',
    order: 5,
    isActive: true,
    authorUid: 'system',
  },
];

export interface GovPortalItem {
  id: string;
  nameHi: string;
  nameEn: string;
  url: string;
  status: 'active' | 'transitioning';
  statusLabelHi: string;
  descriptionHi: string;
  showActionButton: boolean;
  actionLabelHi?: string;
}

export const GOV_PORTALS: GovPortalItem[] = [
  {
    id: 'epds',
    nameHi: 'बिहार ई-पीडीएस पोर्टल (Smart PDS 2.0 समन्वित)',
    nameEn: 'ePDS Bihar Portal',
    url: 'https://epds.bihar.gov.in/',
    status: 'active',
    statusLabelHi: 'सक्रिय मुख्य पोर्टल',
    descriptionHi:
      'खाद्य एवं उपभोक्ता संरक्षण विभाग, बिहार का मुख्य पोर्टल — राशन कार्ड सूची, जिलेवार विवरण एवं Smart PDS 2.0 दिशानिर्देश।',
    showActionButton: true,
    actionLabelHi: 'ePDS पोर्टल खोलें',
  },
  {
    id: 'serviceonline',
    nameHi: 'सर्विस प्लस / RTPS बिहार (प्रमाण पत्र सेवा)',
    nameEn: 'ServicePlus Bihar (RTPS)',
    url: 'https://serviceonline.bihar.gov.in/',
    status: 'active',
    statusLabelHi: 'सक्रिय पोर्टल',
    descriptionHi:
      'नए राशन कार्ड के लिए आवश्यक निवास प्रमाण पत्र, आय प्रमाण पत्र और जाति प्रमाण पत्र ऑनलाइन बनवाने का आधिकारिक पोर्टल।',
    showActionButton: true,
    actionLabelHi: 'प्रमाण पत्र पोर्टल खोलें',
  },
  {
    id: 'epos',
    nameHi: 'AePDS / e-POS बिहार (वितरण व e-KYC रिपोर्ट)',
    nameEn: 'ePOS Bihar Portal',
    url: 'https://epos.bihar.gov.in/',
    status: 'active',
    statusLabelHi: 'सक्रिय पोर्टल (ऑनलाइन सत्यापित)',
    descriptionHi:
      'राशन वितरण, उचित मूल्य दुकान स्टॉक, आधार सीडिंग/e-KYC स्थिति और One Nation One Ration Card पोर्टेबिलिटी विवरण देखें।',
    showActionButton: true,
    actionLabelHi: 'e-POS रिपोर्ट देखें',
  },
  {
    id: 'rconline',
    nameHi: 'आरसी ऑनलाइन (पुराना RCMS लिंक — Smart PDS 2.0 में स्थानांतरित)',
    nameEn: 'RCOnline (Legacy RCMS Notice)',
    url: 'https://rconline.bihar.gov.in/',
    status: 'transitioning',
    statusLabelHi: 'स्थानांतरित / अस्थायी रूप से अनुपलब्ध',
    descriptionHi:
      'पुराने standalone RCMS कार्य अब Smart PDS 2.0 प्रणाली में स्थानांतरित किए गए हैं। वर्तमान में यह पुराना पोर्टल अस्थायी रूप से बंद/503 स्थिति में है, इसलिए कृपया नए आवेदन हेतु सक्रिय ePDS / Smart PDS 2.0 मार्गदर्शन का उपयोग करें।',
    showActionButton: false,
  },
];
