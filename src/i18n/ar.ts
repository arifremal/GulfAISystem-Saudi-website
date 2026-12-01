import type { TranslationDict } from './types'
import { catalogAr } from './catalog-ar'
import { eventsAr } from './events-ar'
import { platformAr } from './platform-ar'
import { servicePagesAr } from './service-pages-ar'
import { trainingPageAr } from './training-page-ar'

export const ar: TranslationDict = {
  ...servicePagesAr,
  ...trainingPageAr,
  ...eventsAr,
  ...catalogAr,
  ...platformAr,

  'nav.about': 'من نحن',
  'nav.industries': 'القطاعات',
  'nav.services': 'قدرات الذكاء الاصطناعي',
  'nav.howWeWork': 'كيف نعمل',
  'nav.whyUs': 'لماذا نحن',
  'nav.contact': 'تواصل',
  'nav.viewAll': 'عرض كل {label}',
  'nav.viewAllShort': 'عرض الكل',
  'nav.soon': 'قريباً',
  'nav.cta.services': 'الخدمات',
  'nav.cta.contact': 'تواصل معنا',
  'nav.cta.consult': 'احجز استشارة',
  'nav.aria.openMenu': 'فتح القائمة',
  'nav.aria.closeMenu': 'إغلاق القائمة',
  'nav.logoAlt': 'جلف إيه آي سيستمز',
  'nav.lang.en': 'English',
  'nav.lang.ar': 'العربية',
  'nav.lang.switch': 'تغيير اللغة',

  'hero.carousel.aria': 'رسائل مميزة',
  'hero.carousel.tabs': 'شرائح البطل',
  'hero.carousel.slide': 'الشريحة {n} من {total}',
  'hero.hud.boardTitle': 'الذكاء المؤسسي',
  'hero.hud.board.1': 'الذكاء الاصطناعي الخاص',
  'hero.hud.board.2': 'وكلاء الذكاء الاصطناعي',
  'hero.hud.board.3': 'أنظمة الأعمال',
  'hero.slide.network.tab': 'الذكاء الاصطناعي الخاص',
  'hero.slide.network.live': 'مباشر · الذكاء الاصطناعي الخاص',
  'hero.slide.network.title.1': 'ذكاء اصطناعي خاص.',
  'hero.slide.network.title.2': 'مبني لمؤسستكم.',
  'hero.slide.network.lead':
    'ذكاء اصطناعي للمؤسسات مصمم حول بياناتكم وبنيتكم التحتية وأولويات أعمالكم، مع تحكم أكبر في كيفية عمل الذكاء.',
  'hero.slide.network.ctaPrimary': 'استكشفوا الذكاء الاصطناعي الخاص',
  'hero.slide.network.ctaSecondary': 'احجزوا استشارة',
  'hero.slide.network.float.a': 'الذكاء الاصطناعي الخاص',
  'hero.slide.network.float.b': 'نماذج خاصة',
  'hero.slide.network.float.c': 'لوحات المؤسسات',
  'hero.slide.ops.tab': 'التحكم بالبيانات',
  'hero.slide.ops.live': 'مباشر · التحكم بالبيانات',
  'hero.slide.ops.title.1': 'ذكاؤكم.',
  'hero.slide.ops.title.2': 'تحت سيطرتكم.',
  'hero.slide.ops.lead':
    'انشروا الذكاء الاصطناعي الخاص في بيئات مستضافة سعودياً أو تحت سيطرة منظمتكم، مع أمن ووصول وحوكمة مصممة حول متطلباتكم.',
  'hero.slide.ops.ctaPrimary': 'اكتشفوا خيارات النشر',
  'hero.slide.ops.ctaSecondary': 'تحدثوا مع فريقنا',
  'hero.slide.ops.float.a': 'استضافة سعودية',
  'hero.slide.ops.float.b': 'الحوكمة',
  'hero.slide.ops.float.c': 'تحكم بشري',
  'hero.slide.people.tab': 'القوى العاملة السعودية',
  'hero.slide.people.live': 'مباشر · القوى العاملة السعودية',
  'hero.slide.people.title.1': 'تمكين الفرق السعودية',
  'hero.slide.people.title.2': 'بالذكاء الاصطناعي المؤسسي.',
  'hero.slide.people.lead':
    'اجمعوا بين الذكاء الاصطناعي الخاص والوكلاء الأذكياء ومعرفة الأعمال لدعم فرقكم وبناء منظمة أكثر قدرة.',
  'hero.slide.people.ctaPrimary': 'استكشفوا نهجنا',
  'hero.slide.people.ctaSecondary': 'احجزوا استشارة',
  'hero.slide.people.float.a': 'فرق سعودية',
  'hero.slide.people.float.b': 'معرفة المؤسسات',
  'hero.slide.people.float.c': 'تحكم بشري',
  'hero.facts.1': 'جلوبال إيه آي، تأسست في أستراليا',

  'hp.cap.eyebrow':
    'اكتشف ما هو ممكن',
  'hp.cap.title':
    'أعمالك تحمل إمكانات أكبر مما تتخيل.',
  'hp.cap.subtitle':
    'المعرفة والخبرة التي بنيتها عبر السنين يمكن أن تصبح ميزة تنافسية حقيقية. والذكاء الاصطناعي المؤسسي يساعدك على الاستفادة منها.',
  'hp.cap.primary.cta': 'اكتشف منصة الذكاء الاصطناعي الخاص لدينا',
  'hp.cap.aria':
    'إمكانات أعمالك',
  'hp.cap.videoAlt': 'رسوم متحركة لموجة جزيئات الذكاء الاصطناعي الخاص',
  'hp.cap.knowledge.title':
    'معرفتك',
  'hp.cap.knowledge.body':
    'أصل قيّم جاهز للاستثمار بصورة أفضل.',
  'hp.cap.people.title':
    'كوادرك',
  'hp.cap.people.body':
    'قادرون على تحقيق المزيد بالدعم المناسب.',
  'hp.cap.future.title':
    'مستقبلك',
  'hp.cap.future.body':
    'إمكانات جديدة مبنية على أعمالك القائمة.',

  'hp.platform.eyebrow':
    'الذكاء الاصطناعي الخاص. إمكانات جديدة.',
  'hp.platform.title':
    'تخيّل ذكاءً يفهم أعمالك.',
  'hp.platform.subtitle':
    'لا أداة عامة أخرى، بل ذكاء اصطناعي خاص مصمم حول معرفتك وأولوياتك وأهدافك.',
  'hp.platform.aria':
    'مزايا الذكاء الاصطناعي الخاص',
  'hp.platform.stepLabel': 'المرحلة {n}',
  'hp.platform.viz.knowledge': 'معرفة المؤسسة',
  'hp.platform.viz.llm': 'نموذج لغوي خاص',
  'hp.platform.viz.agents': 'وكلاء الذكاء الاصطناعي',
  'hp.platform.viz.outputs': 'مخرجات الأعمال',
  'hp.platform.viz.perimeter': 'بيئة ذكاء اصطناعي خاضعة للتحكم',
  'hp.platform.viz.approval': 'موافقة بشرية',
  'hp.platform.1.title':
    'متصل بأعمالك',
  'hp.platform.1.body':
    'يجمع معرفتك المصرّح بها وأنظمتك في مكان واحد.',
  'hp.platform.2.title':
    'خاص بالتصميم',
  'hp.platform.2.body':
    'ضوابط نشر ووصول مصممة وفق مؤسستك.',
  'hp.platform.3.title':
    'جاهز للتطور',
  'hp.platform.3.body':
    'أساس ينمو مع نمو أعمالك.',
  'hp.platform.4.title':
    'إلى جانب فريقك',
  'hp.platform.4.body':
    'يدعم فرقك ويساعد على كشف فرص جديدة.',
  'hp.platform.oversight.title': 'الإشراف البشري',
  'hp.platform.oversight.body':
    'ابدأ صغيراً ووسّع عبر الفرق، مع بقاء التحكم بيد فريقك.',
  'hp.platform.note':
    'منصتنا مبنية داخلياً وليست طبقات فوق موردي ERP أو الذكاء الاصطناعي.',

  'hp.deploy.eyebrow':
    'تحكّم في الإمكانات',
  'hp.deploy.title':
    'ذكاء قوي. بشروطك أنت.',
  'hp.deploy.subtitle':
    'الذكاء الاصطناعي المؤسسي لا يعني التنازل عن التحكم. اختر بيئة خاصة تناسب بنيتك التحتية وأولوياتك الأمنية.',
  'hp.deploy.aria': 'خيارات نشر الذكاء الاصطناعي الخاص',
  'hp.deploy.spectrum.start': 'أسرع في البدء',
  'hp.deploy.spectrum.end': 'أقصى عزل',
  'hp.deploy.fit': 'الأنسب لـ',
  'hp.deploy.opt.saudi.title': 'ذكاء اصطناعي خاص مستضاف في السعودية',
  'hp.deploy.opt.saudi.body': 'ذكاء اصطناعي خاص يُنشر ضمن بيئات استضافة مناسبة داخل المملكة.',
  'hp.deploy.opt.saudi.fit': 'المؤسسات التي تفضّل الاستضافة داخل المملكة.',
  'hp.deploy.opt.saudi.imageAlt':
    'مركز بيانات للذكاء الاصطناعي الخاص مستضاف في السعودية مع مسارات شبكة زرقاء ومؤشر المملكة',
  'hp.deploy.opt.onprem.title': 'ذكاء اصطناعي داخل المؤسسة',
  'hp.deploy.opt.onprem.body': 'انشر بنية الذكاء الاصطناعي الخاص داخل بيئة مؤسستك الخاصة.',
  'hp.deploy.opt.onprem.fit': 'المؤسسات التي تتطلب تحكماً مباشراً بالبنية التحتية.',
  'hp.deploy.opt.onprem.imageAlt':
    'بنية خوادم للذكاء الاصطناعي الخاص داخل شبكة خاصة خاضعة للتحكم',
  'hp.deploy.opt.cloud.title': 'سحابة خاصة',
  'hp.deploy.opt.cloud.body':
    'شغّل الذكاء الاصطناعي الخاص ضمن بيئة سحابية مخصصة مع ضوابط وصول مؤسسية قابلة للتهيئة.',
  'hp.deploy.opt.cloud.fit': 'المؤسسات التي تبحث عن بنية تحتية خاصة مرنة.',
  'hp.deploy.opt.cloud.imageAlt':
    'بنية سحابة خاصة مع عقد حوسبة مترابطة واتصالات بيانات',
  'hp.deploy.opt.air.title': 'ذكاء اصطناعي معزول',
  'hp.deploy.opt.air.body':
    'انشر الذكاء الاصطناعي في بيئة معزولة مصممة لتقييد الاتصال الخارجي.',
  'hp.deploy.opt.air.fit': 'المؤسسات ذات متطلبات عزل الشبكة الصارمة.',
  'hp.deploy.opt.air.imageAlt':
    'بنية ذكاء اصطناعي خاص معزولة داخل حدود حماية واضحة',
  'hp.deploy.control.1.title':
    'التحكم',
  'hp.deploy.control.1.body':
    'اختر البيئة المناسبة للذكاء الاصطناعي لديك.',
  'hp.deploy.control.2.title':
    'الثقة',
  'hp.deploy.control.2.body':
    'حدّد من يصل إلى المعلومات وكيف تُراقَب القرارات.',
  'hp.deploy.control.3.title':
    'المرونة',
  'hp.deploy.control.3.body':
    'اختر ما يناسب مؤسستك.',
  'hp.deploy.cta': 'ناقش نشر حلك',
  'hp.deploy.viz.compute': 'حوسبة الذكاء الاصطناعي الخاص',
  'hp.deploy.viz.llm': 'طبقة النموذج اللغوي الخاص',
  'hp.deploy.viz.systems': 'أنظمة الأعمال',
  'hp.deploy.viz.saudi.perimeter': 'نطاق استضافة سعودي',
  'hp.deploy.viz.saudi.access': 'KSA',
  'hp.deploy.viz.onprem.perimeter': 'نطاق المؤسسة',
  'hp.deploy.viz.onprem.access': 'LAN',
  'hp.deploy.viz.cloud.perimeter': 'سحابة خاصة مخصصة',
  'hp.deploy.viz.cloud.access': 'VPC',
  'hp.deploy.viz.air.perimeter': 'عزل كامل',
  'hp.deploy.viz.air.access': 'OFF',

  'hp.action.eyebrow':
    'الذكاء الاصطناعي المؤسسي في العمل',
  'hp.action.title':
    'فكّر ما بعد الأتمتة. تخيّل ما هو قادم.',
  'hp.action.subtitle':
    'لكل مؤسسة عمليات بطيئة ومعلومات يصعب الوصول إليها وفرص مهملة. إليك طريقة أفضل للتعامل معها.',
  'hp.action.aria':
    'فرص الذكاء الاصطناعي المؤسسي',
  'hp.action.learn': 'استكشف هذه القدرة',
  'hp.action.knowledge.title':
    'معرفة تعمل بجهد أكبر',
  'hp.action.knowledge.summary':
    'ساعد فرقك على إيجاد المعلومات بسرعة دون البحث بين المستندات والأنظمة.',
  'hp.action.knowledge.p1':
    'إجابات من معرفة معتمدة',
  'hp.action.knowledge.p2':
    'يعمل داخل بيئتك الخاصة',
  'hp.action.knowledge.p3':
    'الحالات الحساسة تُحال إلى فريقك',
  'hp.action.documents.title':
    'إمكانات جديدة عبر الفرق',
  'hp.action.documents.summary':
    'وسّع القدرات المفيدة لتشمل إدارات أخرى مع نموّك.',
  'hp.action.documents.p1':
    'ابدأ بفريق واحد',
  'hp.action.documents.p2':
    'وسّع إلى إدارات أخرى',
  'hp.action.documents.p3':
    'يبقى الإشراف بيد فريقك',
  'hp.action.closing':
    'السؤال الحقيقي ليس ما يستطيع الذكاء الاصطناعي فعله، بل ما تستطيع أعمالك فعله به.',
  'hp.action.dashboard.title':
    'قرارات بسياق أفضل',
  'hp.action.dashboard.summary':
    'اجعل معلومات الأعمال أسهل فهماً وأسرع اتخاذاً للإجراء.',
  'hp.action.dashboard.p1':
    'رؤى تشغيلية في مكان واحد',
  'hp.action.dashboard.p2':
    'إجابات من مصادر معتمدة',
  'hp.action.dashboard.p3':
    'توصيات لصنّاع القرار',
  'hp.action.automation.title':
    'عمليات بزخم أكبر',
  'hp.action.automation.summary':
    'ادعم العمليات الروتينية بأدوات ذكية مع بقاء التحكم بيد فريقك.',
  'hp.action.automation.p1':
    'خطوات روتينية يتولاها الوكلاء',
  'hp.action.automation.p2':
    'الموافقات تبقى لدى فريقك',
  'hp.action.automation.p3':
    'سجلات واضحة للعمليات',

  'hp.industries.eyebrow':
    'فرص القطاعات',
  'hp.industries.title':
    'قطاعات مختلفة. إمكانات استثنائية.',
  'hp.industries.subtitle':
    'لكل قطاع تحدياته الخاصة. ويكون الذكاء المؤسسي أقوى حين يُصمَّم حولها.',
  'hp.industries.aria': 'القطاعات السعودية',
  'hp.industries.visit': 'زيارة موقع {title}',
  'hp.industries.cta': 'اعرف المزيد',
  'hp.industries.construction.title': 'الإنشاءات والبنية التحتية',
  'hp.industries.logistics.title':
    'اللوجستيات وسلاسل الإمداد',
  'hp.industries.healthcare.title':
    'الرعاية الصحية وعلوم الحياة',
  'hp.industries.manufacturing.title':
    'التصنيع والعمليات الصناعية',
  'hp.industries.retail.title': 'التجزئة والتجارة الإلكترونية',
  'hp.industries.professional.title': 'المالية والخدمات المهنية',
  'hp.industries.construction.apps':
    'أدر معرفة المشاريع والمشتريات والعمليات المعقدة.',
  'hp.industries.logistics.apps':
    'حسّن تدفق المعلومات والتنسيق ووضوح الرؤية.',
  'hp.industries.healthcare.apps':
    'ذكاء اصطناعي خاضع للتحكم للمعرفة الإدارية والتوثيق.',
  'hp.industries.manufacturing.apps':
    'اربط المعرفة التشغيلية والعمليات ورؤى الأعمال.',
  'hp.industries.retail.apps':
    'اربط معرفة المنتجات والعملاء والموردين.',
  'hp.industries.professional.apps':
    'اجعل المستندات والتقارير ومعلومات الأعمال أسهل استخداماً.',
  'hp.industries.closing':
    'تحديات مختلفة، وفرصة واحدة مشتركة: طريق أذكى نحو المستقبل.',

  'hp.vision2030.badge': 'رؤية السعودية 2030',
  'hp.vision2030.titleBefore': 'مبنية لـ',
  'hp.vision2030.titleAccent': 'رؤية السعودية 2030',
  'hp.vision2030.subtitle':
    'نساعد المؤسسات السعودية على تبنّي الذكاء الاصطناعي الخاص والوكلاء الأذكياء والأنظمة المتصلة بما يتوافق مع أهداف التحول الرقمي في المملكة.',
  'hp.vision2030.cta': 'احجز استشارة مجانية',
  'hp.vision2030.imageAlt':
    'محترفون سعوديون أمام أفق الرياض، يمثلون التحول الرقمي لرؤية 2030',
  'hp.vision2030.ksa': 'المملكة العربية السعودية',
  'hp.vision2030.economy.title': 'اقتصاد مزدهر',
  'hp.vision2030.economy.body':
    'منصات ذكاء اصطناعي خاص ووكلاء وأتمتة تعزّز الإنتاجية والنمو.',
  'hp.vision2030.society.title': 'مجتمع حيوي',
  'hp.vision2030.society.body':
    'ذكاء اصطناعي بالعربية والإنجليزية للمعرفة والقوى العاملة وتجارب العملاء.',
  'hp.vision2030.nation.title': 'وطن طموح',
  'hp.vision2030.nation.body':
    'خيارات استضافة سعودية ومحلية ومعزولة لرقمنة مؤسسية آمنة.',

  'hp.why.eyebrow':
    'شريكك فيما هو قادم',
  'hp.why.title': 'خبرة تقنية أسترالية. تسليم مركّز على السعودية.',
  'hp.why.titleBefore': 'خبرة تقنية أسترالية.',
  'hp.why.titleAccent': 'تسليم مركّز على السعودية.',
  'hp.why.subtitle':
    'تجمع جلف إيه آي سيستمز بين الخبرة الدولية والتركيز على الأعمال السعودية وكوادرها وأهدافها.',
  'hp.why.cta': 'احجز استشارة',
  'hp.why.imageAlt':
    'محترفون سعوديون أمام أفق الرياض، يمثلون تسليم جلف إيه آي سيستمز للمؤسسات في المملكة',
  'hp.why.brand': 'جلف إيه آي سيستمز · التسليم للمؤسسات السعودية',
  'hp.why.location': 'الرياض، المملكة العربية السعودية',
  'hp.why.ksa': 'المملكة العربية السعودية',
  'hp.why.saudi.title':
    'نهج يركّز على السعودية',
  'hp.why.saudi.body':
    'حلول مصممة وفق أولويات الأعمال المحلية.',
  'hp.why.expertise.title':
    'الخبرة التقنية',
  'hp.why.expertise.body':
    'خبرة في الذكاء الاصطناعي المؤسسي وتقنيات الأعمال.',
  'hp.why.people.title':
    'الإنسان في المحور',
  'hp.why.people.body':
    'ذكاء يدعم الفرق ويحفظ الحكم البشري.',
  'hp.approach.eyebrow':
    'رحلتك مع الذكاء الاصطناعي',
  'hp.approach.closing':
    'ابدأ بما يهم اليوم، وهيّئ المجال لما هو قادم.',

  'hp.final.eyebrow':
    'المستقبل أقرب مما تتصور',
  'hp.final.title':
    'ماذا لو استطاعت أعمالك أن تحقق أكثر مما تتخيل؟',
  'hp.final.body':
    'معرفتك وفريقك وطموحاتك، يدعمها ذكاء مصمم حول مؤسستك.',
  'hp.final.closing':
    'قد تبدأ ميزتك التالية بحوار.',
  'hp.final.cta': 'احجز استشارة ذكاء اصطناعي للمؤسسات',
  'hp.final.secondary': 'استكشف الذكاء الاصطناعي الخاص',
  'hp.final.contact': 'أو تواصل معنا مباشرة',
  'hp.final.whatsapp': 'واتساب',
  'hp.final.email': 'البريد الإلكتروني',
  'hp.final.location': 'الرياض، المملكة العربية السعودية',

  'hero.slide1.tab': 'شريك موثوق',
  'hero.slide1.line1': 'حلول ذكاء اصطناعي للمؤسسات',
  'hero.slide1.line2': 'للأعمال السعودية',
  'hero.slide2.tab': 'تدريب الذكاء الاصطناعي',
  'hero.slide2.line1': 'تدريب الذكاء الاصطناعي',
  'hero.slide2.line2': 'للفرق الحديثة',
  'hero.slide3.tab': 'أتمتة العمليات',
  'hero.slide3.line1': 'أتمتة أنظمة ERP،',
  'hero.slide3.line2': 'المشتريات والمالية',
  'hero.cta': 'استشارة مجانية',
  'hero.aria.book': 'احجز استشارة',

  'home.meta.title': 'حلول ذكاء اصطناعي للمؤسسات للأعمال السعودية | جلف إيه آي سيستمز',
  'home.meta.description':
    'حلول ذكاء اصطناعي ووكلاء خاصون وERP وأتمتة للأعمال السعودية. حسّن عملياتك مع جلف إيه آي سيستمز.',

  // Proof strip — static value cards (not stats)
  'proof.aria': 'نقاط قوة جلف إيه آي سيستمز',
  'proof.1.value': 'خاص',
  'proof.1.label': 'منصات ذكاء اصطناعي خاص',
  'proof.2.value': 'خبير',
  'proof.2.label': 'خبرة مؤسسية في الذكاء الاصطناعي',
  'proof.3.value': 'مخصص',
  'proof.3.label': 'تطوير ذكاء اصطناعي مخصص',
  'proof.4.value': 'محكوم',
  'proof.4.label': 'إشراف بشري مدمج',

  'aboutIntro.imageAlt': 'فريق جلف إيه آي سيستمز ومجموعة جلوبال إيه آي يتعاونون',
  'aboutIntro.insetAlt': 'قادة جلف إيه آي سيستمز معاً في فعالية أعمال',
  'aboutIntro.badge': 'مجموعة جلوبال إيه آي · أستراليا والسعودية',
  'aboutIntro.eyebrow':
    'من نحن',
  'aboutIntro.title':
    'نبني الفصل القادم من الذكاء الاصطناعي المؤسسي في المملكة العربية السعودية.',
  'aboutIntro.body':
    'تجلب جلف إيه آي سيستمز خبرة مجموعة جلوبال إيه آي الأسترالية إلى المملكة، لمساعدة المؤسسات على تبنّي الذكاء الاصطناعي الخاص والذكاء المؤسسي.',
  'aboutIntro.body2':
    'نجمع بين الخبرة التقنية وفهم الأعمال لنبني حلولاً حول الأشخاص الذين يستخدمونها.',
  'aboutIntro.closing':
    'نساعد الأعمال السعودية على اكتشاف ما هو ممكن حين تلتقي معرفة المؤسسة بالذكاء.',
  'aboutIntro.value1.title': 'ذكاء اصطناعي آمن',
  'aboutIntro.value1.desc': 'خصوصية وتحكم منذ التصميم',
  'aboutIntro.value2.title': 'العربية والإنجليزية',
  'aboutIntro.value2.desc': 'تقديم مؤسسات ثنائي اللغة',
  'aboutIntro.value3.title': 'نجاح العملاء',
  'aboutIntro.value3.desc': 'شراكة ودعم طويل الأمد',
  'aboutIntro.cta': 'اكتشف شركتنا',

  'industries.title': 'حلول ذكاء اصطناعي لكل قطاع سعودي',
  'industries.subtitle':
    'حلول ذكاء اصطناعي عملية مصممة للأعمال السعودية عبر قطاعات متعددة, تقدّم أتمتة ذكية حيث تهم أكثر.',
  'industries.learnMore': 'اعرف المزيد',
  'industries.comingSoon': 'قريباً',
  'industries.imageAlt': 'حلول {title} في السعودية',
  'industries.construction.title': 'الإنشاءات',
  'industries.construction.description':
    'تدريب الذكاء الاصطناعي، أتمتة طلبات العروض، المشتريات، مالية الزكاة، ووكلاء ذكاء اصطناعي للمقاولين والمطورين والموردين.',
  'industries.logistics.title': 'اللوجستيات والشحن',
  'industries.logistics.description':
    'كوبايلوت لمستندات الشحن والجمارك وتواصل العملاء, مع وكلاء واتساب واستخراج المستندات بالذكاء الاصطناعي.',
  'industries.healthcare.title': 'الرعاية الصحية والأدوية',
  'industries.healthcare.description':
    'كوبايلوت لتقارير الامتثال وتواصل المرضى والمشتريات وتأهيل الموارد البشرية على نطاق واسع.',
  'industries.manufacturing.title': 'التصنيع والصناعة',
  'industries.manufacturing.description':
    'كوبايلوت لتقارير الإنتاج وتنسيق سلاسل الإمداد والامتثال للجودة وإدارة الموردين.',
  'industries.retail.title': 'التجزئة والتجارة الإلكترونية',
  'industries.retail.description':
    'كوبايلوت لمحتوى التسويق وتحليلات المبيعات وتقارير المخزون وتنسيق الموردين.',
  'industries.professional.title': 'الخدمات المهنية',
  'industries.professional.description':
    'كوبايلوت للعروض وتقارير العملاء والتحليل المالي وعروض التقديم, للاستشارات والمكاتب القانونية والوكالات.',

  'services.title': 'ماذا نقدم',
  'services.subtitle':
    'منصة تحول ذكاء اصطناعي متكاملة: من مكاسب إنتاجية سريعة إلى عمليات مؤتمتة بالكامل. ابدأ من أي نقطة ووسّع في كل اتجاه.',
  'services.learnMore': 'استكشف هذه الخدمة',
  'services.aria.slides': 'شرائح الخدمات',
  'services.aria.goTo': 'الانتقال إلى {title}',
  'services.training.title': 'تدريب الذكاء الاصطناعي',
  'services.training.description':
    'تدريب عملي على الذكاء الاصطناعي للمؤسسات الحديثة، يشمل الأساسيات وChatGPT للأعمال وMicrosoft Copilot وهندسة التوجيه والإنتاجية والاستخدام المسؤول واستراتيجية التبني.',
  'services.training.p1': 'أساسيات الذكاء الاصطناعي وChatGPT',
  'services.training.p2': 'وحدات Microsoft Copilot',
  'services.training.p3': 'هندسة التوجيه والإنتاجية',
  'services.training.p4': 'الذكاء الاصطناعي المسؤول والتبني',
  'services.agents.title': 'وكلاء ذكاء اصطناعي خاصون',
  'services.agents.description':
    'وكلاء مخصصون يعملون على مدار الساعة, للرد على العملاء واستخراج بيانات المستندات وأتمتة المهام المتكررة. مبنية على بياناتكم وتحت سيطرتكم.',
  'services.agents.p1': 'وكيل واتساب للعملاء',
  'services.agents.p2': 'وكيل استخراج المستندات',
  'services.agents.p3': 'وكلاء سير عمل مخصصون',
  'services.agents.p4': 'ثنائي اللغة (عربي + إنجليزي)',
  'services.ops.title': 'أتمتة العمليات',
  'services.ops.description':
    'منصة عمليات متكاملة: ERP وأتمتة المشتريات وطلبات العروض ومالية متوافقة مع الزكاة. مبنية داخلياً وليست طبقات فوق أنظمة طرف ثالث.',
  'services.ops.p1': 'ERP متخصص حسب القطاع',
  'services.ops.p2': 'أتمتة المشتريات',
  'services.ops.p3': 'أتمتة طلبات العروض',
  'services.ops.p4': 'فوترة إلكترونية للزكاة',

  'approach.badge': 'منهجنا',
  'approach.title':
    'بداية أذكى. مستقبل أكبر.',
  'approach.subtitle':
    'غالباً ما يبدأ التحول الحقيقي بتحدٍّ واحد في الأعمال، ومن هناك ينمو.',
  'approach.1.timing': 'المرحلة 01',
  'approach.1.title': 'اكتشف',
  'approach.1.description':
    'اكتشف أين يمكن للذكاء الاصطناعي المؤسسي أن يصنع فرقاً.',
  'approach.2.timing': 'المرحلة 02',
  'approach.2.title': 'صمّم',
  'approach.2.description':
    'صُغ نهجاً حول أولوياتك.',
  'approach.3.timing': 'المرحلة 03',
  'approach.3.title':
    'أثبت',
  'approach.3.description':
    'اختبر قيمة تطبيق مركّز.',
  'approach.4.timing': 'المرحلة 04',
  'approach.4.title': 'وسّع',
  'approach.4.description':
    'ابنِ على ما ينجح مع تطور أعمالك.',

  'problem.title': 'التكلفة الحقيقية للاستمرار يدوياً',
  'problem.subtitle':
    'ما زالت معظم الشركات السعودية تعتمد على الورق وإكسل وواتساب. رؤية 2030 تغيّر القواعد. والشركات التي تتبنى الذكاء الاصطناعي الآن ستقود العقد القادم.',
  'problem.1.title': 'ساعات تُهدر في العمل اليدوي',
  'problem.1.description':
    'يقضي فريقك 40 to 60٪ من يومه في البريد وإدخال البيانات وتنسيق المستندات والتقارير التي ينجزها الذكاء الاصطناعي في ثوانٍ.',
  'problem.2.title': 'ضغط الامتثال يتزايد',
  'problem.2.description':
    'الفوترة الإلكترونية للزكاة وإرشادات سدايا ورؤية 2030 تجعل العمليات اليدوية مخاطرة تنظيمية.',
  'problem.3.title': 'معرفة محبوسة في صوامع',
  'problem.3.description':
    'المعرفة الحرجة تعيش في محادثات واتساب وجداول البيانات ورؤوس الأشخاص, فكل تسليم أو استقالة يعيد التقدم إلى الصفر.',
  'problem.4.title': 'المنافسون يتحركون',
  'problem.4.description':
    'مايكروسوفت تؤهل 3 ملايين سعودي في الذكاء الاصطناعي بحلول 2030. من يتبنّى مبكراً يكسب المواهب والعقود والحصة السوقية.',

  'whyUs.title': 'لماذا تختار الشركات السعودية جلف إيه آي سيستمز',
  'whyUs.subtitle':
    'شركة أسترالية مسجلة في السعودية, تقدّم تحولاً ثنائي اللغة مبنياً لسير العمل والامتثال والنمو في السوق السعودي.',
  'whyUs.badge': 'متوافقة مع رؤية السعودية 2030',
  'whyUs.imageAlt': 'فريق أعمال سعودي يستخدم جلف إيه آي سيستمز',
  'whyUs.1.title': 'مبنية للسعودية',
  'whyUs.1.description':
    'كل حل مصمم لواقع الأعمال السعودية, سير عمل ثنائي اللغة وامتثال الزكاة ومواءمة رؤية 2030 وتقديم عربي أولاً.',
  'whyUs.2.title': 'منصة خاصة بنا',
  'whyUs.2.description':
    'وكلاؤنا ومنصة العمليات مبنية داخلياً, وليست طبقات فوق SAP أو Oracle أو Odoo. تحكم كامل بلا قفل على مورد.',
  'whyUs.3.title': 'إثبات العائد خلال 30 يوماً',
  'whyUs.3.description':
    'تدريب الذكاء الاصطناعي يقدّم مكاسب إنتاجية قابلة للقياس في الشهر الأول. بلا مشاريع استشارية لمدة 12 شهراً قبل أن ترى القيمة.',
  'whyUs.4.title': 'الإنسان في الحلقة',
  'whyUs.4.description':
    'الذكاء الاصطناعي يتولى العبء الثقيل، وفريقك يبقى متحكماً في القرارات الحرجة. نبني الثقة أولاً ثم الأتمتة.',
  'whyUs.strip.vision': 'متوافقة مع رؤية 2030',
  'whyUs.strip.registered': 'مسجلة في السعودية',
  'whyUs.strip.bilingual': 'دعم بالعربية والإنجليزية',
  'whyUs.strip.enterprise': 'ذكاء اصطناعي للمؤسسات',
  'whyUs.strip.human': 'تحكم بقيادة بشرية',

  'audit.title': 'هل أنت مستعد لأتمتة عمليات الإنشاءات؟',
  'audit.body':
    'احجز تدقيق أتمتة إنشائية مجانياً واكتشف كيف تساعد أنظمة ERP وأتمتة الذكاء الاصطناعي ووكلاؤه شركتك على تقليل العمل اليدوي وتحسين الرؤية والاستجابة الأسرع.',
  'audit.cta': 'احجز تدقيق ذكاء اصطناعي مجاني لعمليات الإنشاءات',
  'audit.modal.title': 'احجز استشارة',
  'audit.modal.subtitle': 'أخبرنا بما تريد تحقيقه، وسيتواصل فريقنا معك.',
  'audit.modal.closeForm': 'إغلاق نموذج الاستشارة',
  'audit.modal.close': 'إغلاق',
  'audit.form.name': 'الاسم الكامل',
  'audit.form.company': 'اسم الشركة',
  'audit.form.email': 'البريد الإلكتروني للعمل',
  'audit.form.phone': 'رقم الهاتف',
  'audit.form.service': 'الخدمة المطلوبة',
  'audit.form.servicePlaceholder': 'اختر خدمة',
  'audit.form.message': 'الرسالة',
  'audit.form.submit': 'اطلب استشارة',
  'audit.form.sending': 'جارٍ الإرسال...',
  'audit.form.success': 'شكراً لك. سنتواصل معك قريباً.',
  'audit.form.error': 'حدث خطأ. يرجى المحاولة مرة أخرى.',
  'audit.service.fundamentals': 'تدريب أساسيات الذكاء الاصطناعي',
  'audit.service.agents': 'وكلاء ذكاء اصطناعي خاصون',
  'audit.service.ops': 'أتمتة العمليات',
  'audit.service.erp': 'نظام ERP مدعوم بالذكاء الاصطناعي',
  'audit.service.copilot': 'تدريب الذكاء الاصطناعي',
  'audit.service.other': 'أخرى',

  'contact.hero.eyebrow': 'تواصل مع جلف إيه آي سيستمز',
  'contact.hero.title': 'تحدث مع جلف إيه آي سيستمز',
  'contact.hero.subtitle':
    'تواصل مع فريقنا لاستكشاف حلول ذكاء اصطناعي عملية، وأتمتة ذكية، وMicrosoft Copilot، ووكلاء ذكاء اصطناعي للمؤسسات، واستراتيجيات التحول الرقمي المصممة لأهداف أعمالك.',
  'contact.hero.ctaPrimary': 'احجز استشارة',
  'contact.hero.ctaSecondary': 'تحدث مع فريقنا',

  'contact.formSection.eyebrow': 'أرسل استفساراً',
  'contact.formSection.title': 'أخبرنا عن أهداف أعمالك',
  'contact.formSection.subtitle':
    'شاركنا متطلباتك مع فريقنا، وسنرد بالخطوات الأنسب لمؤسستك.',

  'contact.form.name': 'الاسم',
  'contact.form.email': 'البريد الإلكتروني',
  'contact.form.phone': 'رقم الهاتف',
  'contact.form.service': 'اختر خدمتك',
  'contact.form.company': 'اسم الشركة',
  'contact.form.message': 'الرسالة / طلبات خاصة',
  'contact.form.submit': 'إرسال الاستفسار',
  'contact.form.sending': 'جارٍ الإرسال...',
  'contact.form.success': 'شكراً لك. سنتواصل معك قريباً.',
  'contact.form.error': 'حدث خطأ. يرجى المحاولة مرة أخرى.',
  'contact.imageAlt':
    'محترفون سعوديون يتعاونون حول حلول الذكاء الاصطناعي والتحول الرقمي للمؤسسات',
  'contact.imageBadge': 'جلف إيه آي سيستمز',

  'contact.info.eyebrow': 'تواصل معنا',
  'contact.info.title': 'معلومات التواصل',
  'contact.info.subtitle':
    'اختر القناة الأنسب لفريقك: المكتب أو الهاتف أو البريد أو واتساب.',
  'contact.info.visitTitle': 'زورونا',
  'contact.info.contactTitle': 'تواصل معنا',
  'contact.info.phoneTitle': 'الهاتف',
  'contact.info.emailTitle': 'البريد الإلكتروني',
  'contact.info.whatsappTitle': 'واتساب',
  'contact.info.hoursTitle': 'ساعات العمل',
  'contact.info.hoursWeekdayLabel': 'الأحد إلى الخميس',
  'contact.info.hoursWeekdayTime': '9:00 ص إلى 6:00 م',
  'contact.info.hoursFridayLabel': 'الجمعة والسبت',
  'contact.info.hoursFridayValue': 'مغلق',
  'contact.info.hoursNote': 'نرد عادةً خلال يوم عمل واحد.',
  'contact.info.officeTitle': 'المكتب',
  'contact.info.officeLine1': 'جدة، المملكة العربية السعودية',
  'contact.info.officeLine2': 'الطابق 26، برج كينغز رود',
  'contact.info.officeLine3': 'طريق الملك عبد العزيز',
  'contact.info.officeLine4': 'جدة 21499',
  'contact.info.hoursWeekday': 'الأحد إلى الخميس: 9ص إلى 6م',
  'contact.info.hoursFriday': 'الجمعة والسبت: مغلق',

  'contact.why.eyebrow': 'لماذا تتواصل معنا',
  'contact.why.title': 'لماذا تتواصل مع جلف إيه آي سيستمز',
  'contact.why.subtitle':
    'شريك موثوق يساعد المؤسسات السعودية على تبني الذكاء الاصطناعي والأتمتة وحلول المؤسسات.',
  'contact.why.enterprise.title': 'خبرة الذكاء الاصطناعي للمؤسسات',
  'contact.why.enterprise.desc':
    'ذكاء اصطناعي عملي يعزز الإنتاجية ويبسّط العمليات ويدعم قرارات أفضل.',
  'contact.why.australia.title': 'خبرة تقنية أسترالية',
  'contact.why.australia.desc':
    'خبرة تقنية للمؤسسات مع فهم واضح لاحتياجات الأعمال السعودية.',
  'contact.why.specialists.title': 'متخصصون في الذكاء الاصطناعي وERP والأتمتة',
  'contact.why.specialists.desc':
    'من Microsoft Copilot ووكلاء الذكاء الاصطناعي إلى ERP وأتمتة سير العمل.',
  'contact.why.bilingual.title': 'دعم بالعربية والإنجليزية',
  'contact.why.bilingual.desc':
    'استشارة ودعم ثنائي اللغة لفرق الأعمال بالعربية والإنجليزية.',

  'contact.industries.eyebrow': 'من ندعم',
  'contact.industries.title': 'القطاعات التي ندعمها',
  'contact.industries.subtitle':
    'ندعم المؤسسات السعودية عبر قطاعات متعددة بحلول عملية للذكاء الاصطناعي والأتمتة وERP والتحول الرقمي.',
  'contact.industries.professional': 'الخدمات المهنية',
  'contact.industries.realEstate': 'العقارات',
  'contact.industries.healthcare': 'الرعاية الصحية',
  'contact.industries.retail': 'التجزئة',
  'contact.industries.logistics': 'اللوجستيات',
  'contact.industries.manufacturing': 'التصنيع',
  'contact.industries.government': 'الحكومة والقطاع العام',

  'contact.process.badge': 'عمليتنا',
  'contact.process.title': 'رحلة تحولك بالذكاء الاصطناعي',
  'contact.process.subtitle':
    'عملية بسيطة وشفافة تساعدنا على فهم أهدافك، والتوصية بالحل المناسب، وتحقيق نتائج أعمال قابلة للقياس.',
  'contact.process.contact.title': 'التواصل',
  'contact.process.discovery.title': 'الاستكشاف',
  'contact.process.demo.title': 'عرض الحل',
  'contact.process.proposal.title': 'المقترح',

  'contact.faq.eyebrow': 'الأسئلة الشائعة',
  'contact.faq.title': 'الأسئلة المتكررة',
  'contact.faq.subtitle':
    'إجابات للمؤسسات السعودية التي تستكشف الذكاء الاصطناعي والأتمتة وMicrosoft Copilot وERP والتحول الرقمي.',
  'contact.faq.1.q': 'ما حلول الذكاء الاصطناعي التي تقدّمها جلف إيه آي سيستمز في السعودية؟',
  'contact.faq.1.a':
    'تقدّم جلف إيه آي سيستمز وكلاء ذكاء اصطناعي للمؤسسات، وتدريب الذكاء الاصطناعي (بما في ذلك Microsoft Copilot)، وأتمتة سير العمل، وحلول ERP، وأنظمة معرفة خاصة بالذكاء الاصطناعي، وأتمتة مالية، وخدمات التحول الرقمي للمؤسسات السعودية.',
  'contact.faq.2.q': 'هل يمكن أن تعمل حلولكم مع أنظمة أعمالنا الحالية؟',
  'contact.faq.2.a':
    'نعم. يمكن أن تتكامل حلولنا مع أنظمة ERP وCRM والمالية وMicrosoft 365 والأنظمة التشغيلية القائمة، مما يتيح تحسين سير العمل دون استبدال البيئة التقنية بالكامل.',
  'contact.faq.3.q': 'هل تقدّمون تدريب الذكاء الاصطناعي في السعودية؟',
  'contact.faq.3.a':
    'نعم. نقدّم تدريباً موجهاً حسب الأدوار لفرق المالية والموارد البشرية والتنفيذيين وتقنية المعلومات والعمليات، بما في ذلك وحدات Microsoft Copilot، في الرياض وجدة وعبر الإنترنت وميدانياً حيث يتوفر ذلك.',
  'contact.faq.4.q': 'ما وكيل الذكاء الاصطناعي للمؤسسات؟',
  'contact.faq.4.a':
    'وكيل الذكاء الاصطناعي للمؤسسات هو مساعد رقمي يمكنه دعم أو أتمتة مهام الأعمال مثل معالجة المستندات والتقارير واستفسارات العملاء وتحديثات سير العمل واسترجاع البيانات والتنسيق الداخلي.',
  'contact.faq.5.q': 'هل يمكن لجلف إيه آي سيستمز مساعدتنا في تطوير استراتيجية ذكاء اصطناعي؟',
  'contact.faq.5.a':
    'نعم. نقيّم عملياتكم وأنظمتكم وأولويات أعمالكم وجاهزيتكم قبل التوصية بخارطة طريق عملية للذكاء الاصطناعي متوافقة مع أهداف مؤسستكم.',
  'contact.faq.6.q': 'هل تقدّمون حلول ERP وأتمتة الأعمال؟',
  'contact.faq.6.a':
    'نعم. نقدّم حلول ERP مدعومة بالذكاء الاصطناعي وأتمتة سير العمل وتكامل الأنظمة وتحسين عمليات الأعمال الذكية للمؤسسات التي تسعى لعمليات أكثر ترابطاً.',
  'contact.faq.7.q': 'هل تدعم حلولكم العربية والإنجليزية؟',
  'contact.faq.7.a':
    'نعم. نصمّم حلول ذكاء اصطناعي وأتمتة ثنائية اللغة يمكنها دعم بيئات الأعمال بالعربية والإنجليزية حسب متطلبات المشروع.',
  'contact.faq.8.q': 'ما القطاعات التي تدعمها جلف إيه آي سيستمز؟',
  'contact.faq.8.a':
    'ندعم المؤسسات عبر الخدمات المهنية والعقارات والرعاية الصحية والتجزئة واللوجستيات والتصنيع والحكومة وقطاعات مؤسسات أخرى في السعودية.',
  'contact.faq.9.q': 'هل تقدّمون حلول ذكاء اصطناعي خاصة لمعرفة الشركة الداخلية؟',
  'contact.faq.9.a':
    'نعم. يمكننا إنشاء أنظمة معرفة خاصة آمنة بالذكاء الاصطناعي تساعد الموظفين على الوصول إلى السياسات والإجراءات والمستندات والمعلومات الداخلية المعتمدة بكفاءة أكبر.',
  'contact.faq.10.q': 'كيف يمكن للذكاء الاصطناعي تحسين إنتاجية الأعمال؟',
  'contact.faq.10.a':
    'يمكن للذكاء الاصطناعي تقليل العمل المتكرر وتحسين الوصول إلى المعلومات وتسريع التقارير ودعم اتخاذ القرار وأتمتة معالجة المستندات ومساعدة الفرق على العمل بكفاءة أكبر.',
  'contact.faq.11.q': 'هل تقدّمون استشارات عبر الإنترنت وميدانية؟',
  'contact.faq.11.a':
    'نعم. يمكن تقديم الاستشارات والعروض الأولية عبر الإنترنت، مع اجتماعات ميدانية للمشاريع والمواقع المناسبة في السعودية.',
  'contact.faq.12.q': 'كم يستغرق تنفيذ حلول الذكاء الاصطناعي؟',
  'contact.faq.12.a':
    'تعتمد الجداول الزمنية على الحل والتكاملات وجاهزية البيانات ونطاق المشروع. بعد مرحلة الاستكشاف نقدّم خطة تنفيذ واضحة وجدولًا زمنيًا تقديريًا.',
  'contact.faq.13.q': 'كيف تحمون بيانات الأعمال؟',
  'contact.faq.13.a':
    'يُراعى الأمن وضبط الوصول طوال تصميم الحل. تُختار خيارات النشر والصلاحيات والتكاملات وعمليات التعامل مع البيانات وفق متطلبات المؤسسة.',
  'contact.faq.14.q': 'كيف نبدأ؟',
  'contact.faq.14.a':
    'تواصل مع فريقنا وشاركنا أهداف أعمالك. سننسّق نقاشاً استكشافياً ونحدد الفرص المناسبة ونوصي بأنسب خطوة تالية.',

  'contact.cta.title': 'هل أنت مستعد لاستكشاف ما يمكن أن يفعله الذكاء الاصطناعي لأعمالك؟',
  'contact.cta.subtitle':
    'احجز استشارة مع فريقنا لمناقشة فرص عملية في الذكاء الاصطناعي وERP وMicrosoft Copilot والأتمتة لمؤسستك.',
  'contact.cta.bookDemo': 'احجز استشارة',
  'contact.cta.contactTeam': 'تواصل مع فريقنا',

  'contact.meta.title': 'تواصل مع جلف إيه آي سيستمز | ذكاء اصطناعي للمؤسسات في السعودية',
  'contact.meta.description':
    'تحدث مع جلف إيه آي سيستمز حول تدريب الذكاء الاصطناعي والوكلاء الخاصين وERP وأتمتة الأعمال في السعودية.',

  'contact.service.copilot': 'تدريب الذكاء الاصطناعي',
  'contact.service.agents': 'وكلاء ذكاء اصطناعي خاصون',
  'contact.service.ops': 'أتمتة العمليات',
  'contact.service.other': 'أخرى',
  'contact.service.rfq': 'وكيل أتمتة طلبات العروض',
  'contact.service.erp': 'نظام ERP للإنشاءات',
  'contact.service.procurement': 'أتمتة المشتريات',
  'contact.service.zatca': 'أتمتة مالية الزكاة',
  'contact.service.knowledge': 'قاعدة معرفة خاصة بالذكاء الاصطناعي',
  'contact.service.general': 'استفسار عام',

  'about.hero.eyebrow': 'من نحن',
  'about.hero.title': 'عن جلف إيه آي سيستمز',
  'about.hero.subtitle':
    'نساعد الشركات السعودية على التحديث عبر أتمتة الذكاء الاصطناعي وأنظمة ERP والنمو الرقمي المصممة لفرق المؤسسات الحقيقية.',
  'about.hero.ctaDemo': 'احجز عرضاً',
  'about.hero.ctaContact': 'تواصل معنا',
  'about.meta.title': 'عن جلف إيه آي سيستمز | شريك ذكاء اصطناعي للمؤسسات في السعودية',
  'about.meta.description':
    'تعرّف كيف تساعد جلف إيه آي سيستمز المؤسسات السعودية على تبني الذكاء الاصطناعي والوكلاء وERP والأتمتة بأمان.',
  'about.who.title': 'شريك موثوق للذكاء الاصطناعي وERP في المملكة',
  'about.who.body':
    'تساعد جلف إيه آي سيستمز المؤسسات السعودية على تبني حلول عملية للذكاء الاصطناعي والأتمتة الذكية وERP والتحول الرقمي، مصممة لبيئات مؤسسات آمنة وقابلة للتوسع وثنائية اللغة.',
  'about.who.imageAlt':
    'محترف أعمال سعودي في مكتب حديث يمثل شراكة جلف إيه آي سيستمز للمؤسسات',
  'about.who.1.title': 'شركة أسترالية',
  'about.who.1.desc':
    'تأسست في أستراليا بخبرة عميقة في برمجيات المؤسسات والذكاء الاصطناعي والأتمتة والتحول الرقمي.',
  'about.who.2.title': 'مسجلة في المملكة العربية السعودية',
  'about.who.2.desc':
    'نعمل محلياً بفهم لمتطلبات الأعمال السعودية والتوقعات التنظيمية وأولويات تحول المؤسسات.',
  'about.who.3.title': 'مبنية لفرق المؤسسات',
  'about.who.3.desc':
    'حلول آمنة وقابلة للتوسع للمؤسسات التي تعمل بالعربية والإنجليزية، مع إشراف بشري وتكامل للأنظمة وتبنٍ عملي.',

  'about.vision2030.eyebrow': 'رؤية السعودية 2030',
  'about.vision2030.title': 'تعزيز التحول الرقمي في المملكة',
  'about.vision2030.subtitle':
    'ذكاء اصطناعي عملي وأتمتة وأنظمة مؤسسات تدعم أهداف التحول الرقمي السعودي.',
  'about.vision2030.cta': 'احجز استشارة',
  'about.vision2030.imageAlt':
    'محترفون سعوديون يتعاونون في مساحة خارجية مع أفق الرياض الحديث',
  'about.vision2030.ai.title': 'تحول الذكاء الاصطناعي',
  'about.vision2030.ai.desc': 'مساعدة المؤسسات على تبني حلول ذكاء اصطناعي عملية.',
  'about.vision2030.automation.title': 'أتمتة المؤسسات',
  'about.vision2030.automation.desc': 'ربط الأنظمة لتحسين الإنتاجية.',
  'about.vision2030.workforce.title': 'تمكين القوى العاملة',
  'about.vision2030.workforce.desc': 'تطوير مهارات الفرق للتبني المسؤول للذكاء الاصطناعي.',
  'about.vision2030.strip.digital': 'التحول الرقمي',
  'about.vision2030.strip.enterpriseAi': 'ذكاء اصطناعي للمؤسسات',
  'about.vision2030.strip.automation': 'أتمتة ذكية',
  'about.vision2030.strip.copilot': 'Microsoft Copilot',
  'about.vision2030.strip.agents': 'وكلاء الذكاء الاصطناعي',
  'about.vision2030.strip.innovation': 'ابتكار رقمي',

  'about.vision.badge': 'رؤيتنا لنمو السعودية',
  'about.vision.title': 'بناء طبقة التشغيل الذكية للشركات السعودية',
  'about.vision.subtitle':
    'توجد جلف إيه آي سيستمز لمساعدة الشركات السعودية على الانتقال من العمل اليدوي المتقطع إلى عمليات متصلة وذكية.',
  'about.vision.1.title': 'عمليات متصلة',
  'about.vision.1.desc':
    'توحيد الفرق والأنظمة والبيانات وسير العمل في رؤية تشغيلية واضحة واحدة.',
  'about.vision.2.title': 'تبني عملي للذكاء الاصطناعي',
  'about.vision.2.desc':
    'نشر ذكاء اصطناعي يدعم الفرق الحقيقية والقرارات الحقيقية ونتائج الأعمال الحقيقية.',
  'about.vision.3.title': 'تركيز على السوق السعودي',
  'about.vision.3.desc':
    'الجمع بين خبرة التكنولوجيا الأسترالية واحتياجات الأعمال السعودية المحلية والامتثال وأولويات النمو.',
  'about.why.eyebrow': 'لماذا تختارنا',
  'about.why.title': 'لماذا تختار الشركات جلف إيه آي سيستمز',
  'about.why.subtitle':
    'نجمع بين تقنية بمستوى المؤسسات وتنفيذ عملي، ليرى فريقك نتائج حقيقية وليس مجرد برمجيات.',
  'about.why.1.title': 'خبرة مركّزة على السعودية',
  'about.why.1.desc':
    'معرفة محلية بالسوق عبر المشتريات والامتثال والتقديم ثنائي اللغة.',
  'about.why.2.title': 'ذكاء اصطناعي برقابة بشرية',
  'about.why.2.desc':
    'أتمتة تدعم القرارات مع إشراف واضح، بلا مخاطر الصندوق الأسود.',
  'about.why.3.title': 'تسليم من البداية للنهاية',
  'about.why.3.desc':
    'من الاستراتيجية والبناء إلى الإطلاق والتدريب والدعم المستمر.',
  'about.why.4.title': 'معايير أسترالية',
  'about.why.4.desc':
    'انضباط هندسي للمؤسسات مع جودة وأمن وصرامة في التسليم.',
  'about.why.5.title': 'تحديث أسرع',
  'about.why.5.desc':
    'خرائط طريق عملية تنقل الفرق من العمل اليدوي إلى عمليات متصلة بسرعة.',
  'about.why.6.title': 'أمن جاهز للمؤسسات',
  'about.why.6.desc':
    'ضوابط وجاهزية امتثال وبنية مبنية للبيئات المنظمة.',
  'about.moments.eyebrow': 'فريقنا ولحظاتنا',
  'about.moments.title': 'رحلتنا على أرض الواقع',
  'about.moments.subtitle':
    'نظرة أقرب إلى فريقنا وشراكاتنا واللحظات التي تشكّل عملنا بين أستراليا والمملكة العربية السعودية.',
  'about.moments.videoTitle': 'فيديو شركة جلف إيه آي سيستمز',
  'about.moments.playVideo': 'تشغيل فيديو الشركة',
  'about.moments.leftTopAlt': 'فريق جلف إيه آي سيستمز معاً في مناسبة أعمال',
  'about.moments.leftBottomAlt': 'قادة جلف إيه آي سيستمز في لحظة شراكة',
  'about.moments.rightTopAlt': 'زملاء جلف إيه آي سيستمز يتعاونون شخصياً',
  'about.moments.rightBottomAlt': 'فريق جلف إيه آي سيستمز في العمل عبر أسواقنا',
  'about.people.founders.eyebrow': 'القيادة',
  'about.people.founders.title': 'المؤسسون',
  'about.people.founders.desc':
    'مشغّلون ذوو خبرة يقودون مجموعة جلوبال إيه آي مع التركيز على التسليم الآمن والتبني المسؤول ونتائج الشراكة أولاً.',
  'about.people.advisors.eyebrow': 'القيادة',
  'about.people.advisors.title': 'مستشارو الذكاء الاصطناعي',
  'about.people.advisors.desc':
    'مجموعة مختارة من المستشارين ذوي الخبرة يدعمون مجموعة جلوبال إيه آي برؤى استراتيجية عبر الذكاء الاصطناعي والأعمال والحوكمة والعمليات ونمو القطاعات.',
  'about.people.developers.title': 'تعرّف على مطورينا',
  'about.people.developers.desc':
    'فريق هجين من الاستراتيجيين والمهندسين والمبدعين وخبراء الامتثال يركز على نتائج الشركاء.',
  'about.role.ceo': 'الرئيس التنفيذي',
  'about.role.ops': 'مدير العمليات',
  'about.role.cro': 'رئيس علاقات العملاء',
  'about.role.aiConsultant': 'مستشار ذكاء اصطناعي',
  'about.role.gm': 'المدير العام',
  'about.role.markets': 'الأسواق والتحول',
  'about.role.ml': 'الذكاء الاصطناعي وتعلم الآلة',
  'about.role.strategy': 'الاستراتيجية والأسواق',
  'about.role.security': 'الأمن والأنظمة',
  'about.role.transformOps': 'التحول والعمليات',
  'about.role.legal': 'القانون والتقاضي',
  'about.role.finance': 'المالية والنمذجة',
  'about.role.leadership': 'القيادة والثقافة',
  'about.role.talent': 'المواهب والقدرات',
  'about.role.cto': 'الرئيس التقني',
  'about.role.cmo': 'رئيس التسويق',
  'about.role.coordinator': 'منسق مشاريع',
  'about.role.aiDev': 'مطور ذكاء اصطناعي',
  'about.role.marketing': 'مدير تسويق',

  'footer.logoAlt': 'جلف إيه آي سيستمز',
  'footer.brandName': 'جلف إيه آي سيستمز',
  'footer.tagline':
    'نمكّن الشركات السعودية بالذكاء الاصطناعي وأنظمة ERP والأتمتة والحلول الذكية لعمليات أكثر ذكاءً واتصالاً.',
  'footer.visitGlobal': 'زيارة مجموعة جلوبال إيه آي',
  'footer.ctaAbout': 'اكتشف قصتنا',
  'footer.col.company': 'الشركة',
  'footer.col.services': 'قدرات الذكاء الاصطناعي',
  'footer.col.industries': 'القطاعات',
  'footer.col.contact': 'تواصل',
  'footer.nav.home': 'الرئيسية',
  'footer.location': 'الرياض، المملكة العربية السعودية',
  'footer.copyright': '© {year} جلف إيه آي سيستمز. جميع الحقوق محفوظة.',
}
