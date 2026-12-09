/* templates/04-bailiff-notice.js */
InstinctTemplates.add({
id: "bailiff-notice",
category: "إنذارات",
label: "إنذار على يد محضر — بسداد مبلغ",
hint: "إنذار رسمي بضرورة السداد قبل اللجوء للقضاء أو لاستصدار أمر أداء. الورقة بيتسلمها المحضر ويُعلنها رسمياً.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الهيكل والنصوص مأخوذة من صيغة إنذار منشورة لواقعة تجارية (سداد أقساط). لو الإنذار بفسخ عقد إيجار أو بموضوع تاني، الصياغة لازم تتغير وتراجعها.",
headTitle: "بيانات الإنذار",
partiesTitle: "أطراف الإنذار",
parties: [
{ label:"المنذر (الطالب)", nameKey:"plaintiffName", capKey:"plaintiffCapacity", addrKey:"plaintiffAddress",
nameDef:"محمد عبد الرحمن الشاذلي", capDef:"تاجر",
addrDef:"24 شارع صفية زغلول — محرم بك — الإسكندرية" },
{ label:"المنذر إليه", nameKey:"defendantName", capKey:"defendantCapacity", addrKey:"defendantAddress",
domicile:false, nameDef:"خالد إبراهيم منصور", capDef:"مقاول",
addrDef:"31 شارع أبو قير — سيدي جابر — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"محكمة المحضر", default:"محكمة ...... الجزئية" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"amount", group:"head", label:"المبلغ المطالب به", default:"250,000 جنيه مصري" },
{ key:"deadline", group:"head", label:"المهلة الممنوحة للسداد", default:"خمسة عشر يوماً من تاريخ الإعلان" },
{ key:"subject", group:"head", label:"الموضوع", default:"مطالبة بسداد مبلغ {{amount}} قبل اللجوء إلى القضاء" },
{ key:"preamble", group:"body", label:"ديباجة الإنذار (كلام المحضر)", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب المنذر المبين بصدر هذا الإنذار ومحله المختار، أنا {{bailiff}} محضر محكمة {{court}}، قد انتقلت في التاريخ المذكور إلى محل إقامة المنذر إليه وأعلنته بصورة من هذا الإنذار، وأنذرته بالآتي:" },
{ key:"facts", group:"body", label:"الوقائع", rows:6, default:
"بموجب عقد مؤرخ 14 / 3 / 2026 التزم المنذر إليه بأن يؤدي للمنذر مبلغاً وقدره {{amount}}، تعهد بسداده على أقساط تنتهي في 30 / 9 / 2026، وذلك على النحو الثابت بالعقد المرفق صورة منه.\nحل الأجل المتفق عليه دون أن يوفي المنذر إليه بالمبلغ أو أي جزء منه رغم المطالبات المتكررة، ولم يقدم ما يثبت الوفاء أو الإبراء.\nوإذ تقاعس المنذر إليه عن الوفاء، فإن المنذر يوجه إليه هذا الإنذار الرسمي بضرورة سداد المبلغ المستحق خلال {{deadline}}." },
{ key:"grounds", group:"body", label:"الأسباب القانونية", rows:6, default:
"حيث إن العقد شريعة المتعاقدين، فلا يجوز نقضه ولا تعديله إلا باتفاق الطرفين أو للأسباب التي يقررها القانون، وذلك عملاً بنص المادة (147) من القانون المدني.\nوحيث إن المادة (148) من القانون المدني تنص على أنه: «يجب تنفيذ العقد طبقاً لما اشتمل عليه وبطريقة تتفق مع ما يوجبه حسن النية»، فإن إخلال المنذر إليه بالتزامه يجعل هذا الإنذار بمثابة إعذار رسمي له.\nوحيث إن المادة (224) من القانون المدني تجيز الاتفاق على أن يدفع المدين مبلغاً من المال إذا لم ينفذ الالتزام أو تأخر في تنفيذه، ويُسمى هذا المبلغ تعويضاً اتفاقياً، فإن المنذر يحتفظ بحقه في المطالبة به إن كان الاتفاق يتضمن شرطاً جزائياً." },
{ key:"requests", group:"body", label:"المطالب", rows:5, default:
"سداد المبلغ المستحق وقدره {{amount}} خلال {{deadline}} من تاريخ إعلان هذا الإنذار.\nسداد أي غرامة تأخير أو تعويض اتفاقي مستحق طبقاً لبنود الاتفاق.\nالالتزام بسداد الأقساط القادمة في مواعيدها دون تأخير." },
{ key:"closing", group:"body", label:"خاتمة الإنذار", type:"text", default:"وإلا اضطر المنذر آسفاً إلى اتخاذ كافة الإجراءات القانونية والقضائية للحفاظ على حقوقه، مع تحميل المنذر إليه المصروفات والأتعاب.\nمع حفظ كافة حقوق الطالب الأخرى،،،" }
],
formNote: "الإنذار الرسمي بيتحرر بمعرفة محضر المحكمة ويُعلن للخصم بأصل؛ الورقة اللي بتطبعها هنا هي نسخة المكتب بالترويسة اللي بتتسلم للمحضر مع المستندات.",
blocks: [
{ type:"title", text:"إنذار على يد محضر", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"الوقائع", key:"facts", list:"numbers" },
{ type:"section", title:"الأسباب القانونية", key:"grounds", list:"numbers" },
{ type:"section", title:"المطالب", key:"requests", list:"ordinals" },
{ type:"closing", text:"{{closing}}" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/19-notice-eviction.js */
InstinctTemplates.add({
id: "notice-eviction",
order: 10,
category: "إنذارات",
label: "إنذار بالإخلاء لعدم سداد الأجرة",
hint: "التكليف بالوفاء الذي لازم يسبق دعوى الإخلاء، بمهلة خمسة عشر يوماً.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الصيغة من نموذج منشور، والبند (ب) من المادة 18 من القانون 136 لسنة 1981 هو الأساس. لو العين مؤجرة بعد القانون 4 لسنة 1996 أو العقد فيه بند فاسخ صريح، راجع الأساس والصياغة قبل الإعلان.",
headTitle: "بيانات الإنذار",
partiesTitle: "أطراف الإنذار",
parties: [
{ label:"المنذر (المؤجر)", nameKey:"landlordName", capKey:"landlordCapacity", addrKey:"landlordAddress",
nameDef:"سامي إبراهيم عبد الله", capDef:"", addrDef:"12 شارع الجيش — المنشية — الإسكندرية" },
{ label:"المنذر إليه (المستأجر)", nameKey:"tenantName", capKey:"tenantCapacity", addrKey:"tenantAddress",
domicile:false, nameDef:"كريم محمد السيد", capDef:"", addrDef:"8 شارع ...... — ...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"محكمة المحضر", default:"محكمة ...... الجزئية" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"premises", group:"head", label:"وصف العين المؤجرة", default:"الشقة رقم ( 5 ) بالدور الثالث بالعقار رقم ( 12 ) بشارع الجيش — المنشية — الإسكندرية" },
{ key:"contractDate", group:"head", label:"تاريخ عقد الإيجار", default:"1 / 1 / 2025" },
{ key:"rent", group:"head", label:"القيمة الإيجارية الشهرية", default:"6,000 جنيه" },
{ key:"arrearsPeriod", group:"head", label:"فترة المتأخرات", default:"من 1 / 5 / 2026 حتى تاريخ الإعلان" },
{ key:"arrears", group:"head", label:"إجمالي المتأخرات", default:"42,000 جنيه" },
{ key:"deadline", group:"head", label:"المهلة الممنوحة", default:"خمسة عشر يوماً من تاريخ إعلان هذا الإنذار" },
{ key:"subject", group:"head", label:"الموضوع", default:"إنذار بسداد القيمة الإيجارية المتأخرة عن {{premises}} وإلا الإخلاء" },
{ key:"preamble", group:"body", label:"ديباجة الإنذار", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب المنذر ومحله المختار، أنا {{bailiff}} محضر محكمة {{court}}، قد انتقلت إلى محل إقامة المنذر إليه وأعلنته بصورة من هذا الإنذار وأنذرته بالآتي:" },
{ key:"facts", group:"body", label:"الوقائع", rows:6, default:
"بموجب عقد إيجار مؤرخ {{contractDate}} استأجر المنذر إليه من المنذر {{premises}}، لقاء قيمة إيجارية شهرية قدرها {{rent}} تدفع مقدماً أول كل شهر، بالإضافة إلى ملحقات الأجرة.\nوحيث إن المنذر إليه تقاعس عن سداد القيمة الإيجارية المستحقة اعتباراً من {{arrearsPeriod}}، وبلغ إجمالي المتأخرات مبلغ {{arrears}}، رغم مطالبات المنذر الودية المتكررة.\nوإذ لم يستجب المنذر إليه، فإن المنذر ينبه عليه بسداد المتأخرات خلال {{deadline}}." },
{ key:"grounds", group:"body", label:"الأسباب القانونية", rows:5, default:
"وحيث تنص المادة (18) من القانون رقم 136 لسنة 1981 في البند (ب) منها على أنه لا يجوز للمؤجر أن يطلب إخلاء المكان ولو انتهت المدة المتفق عليها في العقد إلا إذا لم يقم المستأجر بالوفاء بالأجرة المستحقة خلال خمسة عشر يوماً من تاريخ تكليفه بذلك بكتاب موصى عليه مصحوب بعلم الوصول دون مظروف أو بإعلان على يد محضر.\nوحيث إن هذا الإنذار يُعد التكليف بالوفاء المقرر قانوناً، فإن عدم السداد خلال المهلة يبيح للمنذر طلب الإخلاء." },
{ key:"requests", group:"body", label:"المطالب", rows:4, default:
"سداد القيمة الإيجارية المتأخرة وقدرها {{arrears}} خلال {{deadline}} من تاريخ إعلان هذا الإنذار.\nسداد ملحقات الأجرة المستحقة (مياه، كهرباء، رسوم).\nالالتزام بسداد الأجرة الشهرية في مواعيدها." },
{ key:"closing", group:"body", label:"خاتمة الإنذار", default:"وإلا اضطر المنذر إلى رفع دعوى الإخلاء وفسخ العقد والمطالبة بكل ما يستحق له قانوناً، مع تحميل المنذر إليه المصروفات ومقابل أتعاب المحاماة.\nمع حفظ كافة حقوق الطالب الأخرى،،،" }
],
formNote: "الإعلان على يد محضر (أو كتاب موصى بعلم الوصول دون مظروف) هو شرط قانوني قبل دعوى الإخلاء — احتفظ بأصل الإعلان لأنه مستند أساسي في الدعوى.",
blocks: [
{ type:"title", text:"إنذار على يد محضر — إخلاء لعدم سداد الأجرة", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"الوقائع", key:"facts", list:"numbers" },
{ type:"section", title:"الأسباب القانونية", key:"grounds", list:"numbers" },
{ type:"section", title:"المطالب", key:"requests", list:"ordinals" },
{ type:"closing", text:"{{closing}}" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/20-notice-rescind.js */
InstinctTemplates.add({
id: "notice-rescind",
order: 20,
category: "إنذارات",
label: "إنذار بفسخ عقد",
hint: "إعذار رسمي بالإخلال ببنود العقد قبل طلب الفسخ والتعويض.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الصيغة مركبة من نماذج منشورة، والأساس القانوني هو المادة 147 مدني وبند الفسخ في العقد نفسه. لازم تحدد البند المتفق عليه بدقة: من غير بند فاسخ صريح الفسخ بيحتاج حكم قضائي، والإنذار هنا إعذار فقط.",
headTitle: "بيانات الإنذار",
partiesTitle: "أطراف الإنذار",
parties: [
{ label:"المنذر", nameKey:"notifierName", capKey:"notifierCapacity", addrKey:"notifierAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المنذر إليه", nameKey:"notifiedName", capKey:"notifiedCapacity", addrKey:"notifiedAddress",
domicile:false, nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"محكمة المحضر", default:"محكمة ...... الجزئية" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"contractType", group:"head", label:"نوع العقد", default:"عقد إيجار" },
{ key:"contractDate", group:"head", label:"تاريخ العقد", default:"1 / 1 / 2025" },
{ key:"subjectMatter", group:"head", label:"محل العقد", default:"الشقة رقم ( 5 ) بالعقار رقم ( 12 ) بشارع الجيش — المنشية — الإسكندرية" },
{ key:"breach", group:"head", label:"موجز الإخلال", default:"عدم سداد القيمة الإيجارية عن المدة من 1 / 5 / 2026" },
{ key:"clause", group:"head", label:"بند الفسخ في العقد", default:"البند ( ...... ) الذي يقضي بالفسخ عند الإخلال بالسداد" },
{ key:"deadline", group:"head", label:"المهلة الممنوحة", default:"خمسة عشر يوماً من تاريخ إعلان هذا الإنذار" },
{ key:"subject", group:"head", label:"الموضوع", default:"إنذار بفسخ {{contractType}} المؤرخ {{contractDate}}" },
{ key:"preamble", group:"body", label:"ديباجة الإنذار", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب المنذر ومحله المختار، أنا {{bailiff}} محضر محكمة {{court}}، قد انتقلت إلى محل إقامة المنذر إليه وأعلنته بصورة من هذا الإنذار وأنذرته بالآتي:" },
{ key:"facts", group:"body", label:"الوقائع", rows:6, default:
"بموجب {{contractType}} المؤرخ {{contractDate}} التزم المنذر إليه تجاه المنذر بشأن {{subjectMatter}}، وقد نص {{clause}} على الفسخ عند الإخلال.\nوحيث إن المنذر إليه أخل بالتزامه الجوهري، إذ {{breach}}، رغم مطالبات المنذر المتكررة ودون عذر أو سند قانوني.\nوإذ استمر الإخلال، فإن المنذر يوجه إليه هذا الإنذار لإعذاره رسمياً وتنبيهه بضرورة تنفيذ التزاماته خلال {{deadline}}." },
{ key:"grounds", group:"body", label:"الأسباب القانونية", rows:5, default:
"وحيث تنص المادة (147) من القانون المدني على أن: «العقد شريعة المتعاقدين، فلا يجوز نقضه ولا تعديله إلا باتفاق الطرفين أو للأسباب التي يقررها القانون».\nوحيث إن العقد قد نص على الفسخ عند الإخلال، فإن هذا الإنذار يُعد الإعذار المقرر قانوناً، ويحق للمنذر بعد انقضاء المهلة طلب الفسخ والتعويض إن لم يقم المنذر إليه بالتنفيذ." },
{ key:"requests", group:"body", label:"المطالب", rows:4, default:
"تنفيذ الالتزامات المترتبة على {{contractType}} خلال {{deadline}} من تاريخ إعلان هذا الإنذار.\nإلا فسخ العقد ومطالبة المنذر إليه بالتعويض عن كافة الأضرار الناتجة عن الإخلال.\nمع حفظ كافة حقوق الطالب الأخرى." },
{ key:"closing", group:"body", label:"خاتمة الإنذار", default:"وإلا اضطر المنذر إلى اللجوء إلى القضاء لطلب الفسخ والتعويض، مع تحميل المنذر إليه المصروفات ومقابل أتعاب المحاماة.\nمع حفظ كافة حقوق الطالب الأخرى،،،" }
],
formNote: "حدد بند الفسخ في العقد بدقة، وأرفق صورة العقد وما يثبت الإخلال. من غير بند فاسخ صريح، الإنذار إعذار ولا يفسخ العقد من تلقاء نفسه.",
blocks: [
{ type:"title", text:"إنذار على يد محضر — بفسخ عقد", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"الوقائع", key:"facts", list:"numbers" },
{ type:"section", title:"الأسباب القانونية", key:"grounds", list:"numbers" },
{ type:"section", title:"المطالب", key:"requests", list:"ordinals" },
{ type:"closing", text:"{{closing}}" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/21-notice-performance.js */
InstinctTemplates.add({
id: "notice-performance",
order: 30,
category: "إنذارات",
label: "إنذار بتنفيذ التزام",
hint: "إعذار المدين بتنفيذ التزامه العيني (تسليم شيء أو عمل) قبل المطالبة بالتعويض.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الهيكل والنصوص من صيغة منشورة (واقعة تسليم عقار). النصوص المنقولة هي المواد 206 و207 و221 مدني. لو الالتزام مختلف (تسليم منقول، عمل، امتناع) عدّل الأسباب والوقائع.",
headTitle: "بيانات الإنذار",
partiesTitle: "أطراف الإنذار",
parties: [
{ label:"المنذر", nameKey:"notifierName", capKey:"notifierCapacity", addrKey:"notifierAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المنذر إليه", nameKey:"notifiedName", capKey:"notifiedCapacity", addrKey:"notifiedAddress",
domicile:false, nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"محكمة المحضر", default:"محكمة ...... الجزئية" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"contractDate", group:"head", label:"تاريخ العقد", default:"...... / ...... / ......" },
{ key:"obligation", group:"head", label:"الالتزام المطلوب تنفيذه", default:"تسليم العقار المبين بالعقد خالياً من الشواغل" },
{ key:"deadline", group:"head", label:"المهلة الممنوحة", default:"خمسة عشر يوماً من تاريخ إعلان هذا الإنذار" },
{ key:"subject", group:"head", label:"الموضوع", default:"إنذار بتنفيذ الالتزام المتفق عليه في العقد المؤرخ {{contractDate}}" },
{ key:"preamble", group:"body", label:"ديباجة الإنذار", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب المنذر ومحله المختار، أنا {{bailiff}} محضر محكمة {{court}}، قد انتقلت إلى محل إقامة المنذر إليه وأعلنته بصورة من هذا الإنذار وأنذرته بالآتي:" },
{ key:"facts", group:"body", label:"الوقائع", rows:6, default:
"بموجب العقد المؤرخ {{contractDate}} التزم المنذر إليه تجاه المنذر بـ{{obligation}}، وقد قام المنذر بتنفيذ ما التزم به من سداد أو التزامات مقابلة على النحو الثابت بالمستندات.\nوحيث إن المنذر إليه امتنع دون سبب ودون سند قانوني عن تنفيذ التزامه، رغم مطالبات المنذر المتكررة، مما أضر بالمنذر وأخّره عن الانتفاع بما التزم به المنذر إليه.\nوإذ استمر الامتناع، فإن المنذر يوجه إليه هذا الإنذار بضرورة التنفيذ خلال {{deadline}}." },
{ key:"grounds", group:"body", label:"الأسباب القانونية", rows:6, default:
"وحيث تنص المادة (206) من القانون المدني على أن: «الالتزام بنقل حق عيني يتضمن الالتزام بتسليم الشيء والمحافظة عليه حتى التسليم».\nوحيث تنص المادة (207) من القانون المدني على أنه: «إذا التزم المدين أن ينقل حقاً عينياً أو أن يقوم بعمل، وتضمن التزامه أن يسلم شيئاً ولم يقم بتسليمه بعد أن أعذره، فإن هلاك الشيء يكون عليه...».\nوحيث تنص المادة (221) من القانون المدني على أنه: «إذا لم يكن التعويض مقدراً في العقد أو بنص في القانون، فالقاضي هو الذي يقدره. ويشمل التعويض ما لحق الدائن من خسارة وما فاته من كسب، بشرط أن يكون هذا نتيجة طبيعية لعدم الوفاء بالالتزام أو للتأخر في الوفاء».\nوحيث إن هذا الإنذار يُعد الإعذار المقرر قانوناً، فإن المنذر يحتفظ بحقه في المطالبة بالتعويض بعد انقضاء المهلة." },
{ key:"requests", group:"body", label:"المطالب", rows:4, default:
"تنفيذ الالتزام المتفق عليه ({{obligation}}) خلال {{deadline}} من تاريخ إعلان هذا الإنذار.\nإلا فالمطالبة بالتعويض عن كافة الأضرار التي لحقت بالمنذر من جراء التأخر في التنفيذ.\nمع حفظ كافة حقوق الطالب الأخرى." },
{ key:"closing", group:"body", label:"خاتمة الإنذار", default:"وإلا اضطر المنذر إلى اللجوء إلى القضاء للمطالبة بالتنفيذ والتعويض، مع تحميل المنذر إليه المصروفات ومقابل أتعاب المحاماة.\nمع حفظ كافة حقوق الطالب الأخرى،،،" }
],
formNote: "أرفق صورة العقد وما يثبت تنفيذك لالتزاماتك المقابلة. الإنذار هنا إعذار، والتعويض يقدره القاضي بعد ثبوت التأخر.",
blocks: [
{ type:"title", text:"إنذار على يد محضر — بتنفيذ التزام", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"الوقائع", key:"facts", list:"numbers" },
{ type:"section", title:"الأسباب القانونية", key:"grounds", list:"numbers" },
{ type:"section", title:"المطالب", key:"requests", list:"ordinals" },
{ type:"closing", text:"{{closing}}" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/26-notice-claim.js */
InstinctTemplates.add({
id: "notice-claim",
order: 10,
category: "إعلانات",
label: "إعلان بأصل صحيفة الدعوى",
hint: "محضر إعلان المدعى عليه بأصل صحيفة الدعوى قبل الجلسة الأولى.",
confidenceLevel: "high",
confidenceLabel: "عالية",
confidenceNote: "الصيغة مأخوذة من نموذج منشور لمحضر الإعلان بأصل الصحيفة. الإعلان بيتم بمعرفة قلم المحضرين بعد سداد الرسم وأخذ أصل الصحيفة من المكتب، وممكن يتم لشخص المعلن إليه أو في موطنه أو بالطريقة اللي يحددها القانون لو تعذر.",
headTitle: "بيانات الإعلان",
partiesTitle: "المعلن والمعلن إليه",
parties: [
{ label:"المعلن (المدعي)", nameKey:"claimantName", capKey:"claimantCapacity", addrKey:"claimantAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المعلن إليه (المدعى عليه)", nameKey:"defendantName", capKey:"defendantCapacity", addrKey:"defendantAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"المحكمة", default:"محكمة ...... الجزئية" },
{ key:"caseNo", group:"head", label:"رقم الدعوى", default:"............" },
{ key:"caseYear", group:"head", label:"سنة الدعوى", default:"2026" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"session", group:"head", label:"تاريخ الجلسة", default:"...... / ...... / 2026" },
{ key:"subject", group:"head", label:"الموضوع", default:"إعلان بأصل صحيفة الدعوى رقم {{caseNo}} لسنة {{caseYear}}" },
{ key:"preamble", group:"body", label:"الديباجة", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب السيد/ {{claimantName}}، ومحله المختار مكتب الأستاذ/ ...... المحامي، أنا {{bailiff}} محضر محكمة {{court}}، قد أعلنت للسيد/ {{defendantName}} بـ{{defendantAddress}}، بالحضور أمام محكمة {{court}} بجلستها المعينة للتاريخ المذكور أدناه." },
{ key:"content", group:"body", label:"مضمون الإعلان", rows:6, default:
"وذلك بأصل صحيفة الدعوى رقم {{caseNo}} لسنة {{caseYear}} المرفوعة من السيد/ {{claimantName}} ضد المعلن إليه، والمرفق صورة منها بهذا المحضر.\nوبموجب هذا الإعلان، على المعلن إليه الحضور بالجلسة المحددة، وإلا حُكم عليه في مواجهته طبقاً للقانون.\nوقد سلمت للمعلن إليه صورة من هذا المحضر مع صورة من صحيفة الدعوى ومرفقاتها." },
{ key:"delivery", group:"body", label:"طريقة التسليم", rows:3, default:
"تم التسليم لشخص المعلن إليه المذكور أعلاه، ورفض التوقيع / وتم التسليم لـ...... المقيم معه، وذلك على النحو المبين بهذا المحضر." }
],
formNote: "خد أصل الصحيفة من المكتب بعد الدمغة، وسدد رسم الإعلان، وحدد عنوان المعلن إليه بدقة. لو تعذر الإعلان لشخصه يتم في موطنه أو بالطريقة التي يقررها القانون، وده بيوثر على صحة الإعلان.",
blocks: [
{ type:"title", text:"محضر إعلان بأصل صحيفة الدعوى", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"مضمون الإعلان", key:"content", list:"numbers" },
{ type:"section", title:"طريقة التسليم", key:"delivery", list:"plain" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/27-notice-judgment.js */
InstinctTemplates.add({
id: "notice-judgment",
order: 20,
category: "إعلانات",
label: "إعلان بحكم",
hint: "إعلان المحكوم عليه بالحكم الصادر، ومنه يبدأ ميعاد الطعن في الأحكام الغيابية.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الصيغة مبنية على نموذج منشور لمحضر الإعلان بالحكم. الأهم فيها مش الشكل لكن الميعاد: إعلان الحكم الغيابي بيفتح ميعاد الطعن، والميعاد بيختلف حسب نوع الحكم ودرجة التقاضي (استئناف/نقض). راجع المواعيد قبل الإعلان.",
headTitle: "بيانات الإعلان",
partiesTitle: "المعلن والمعلن إليه",
parties: [
{ label:"المعلن", nameKey:"notifierName", capKey:"notifierCapacity", addrKey:"notifierAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المعلن إليه", nameKey:"notifiedName", capKey:"notifiedCapacity", addrKey:"notifiedAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"المحكمة التي أصدرت الحكم", default:"محكمة ...... الجزئية" },
{ key:"caseNo", group:"head", label:"رقم الدعوى", default:"............" },
{ key:"caseYear", group:"head", label:"سنة الدعوى", default:"2026" },
{ key:"judgmentDate", group:"head", label:"تاريخ صدور الحكم", default:"...... / ...... / 2026" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"subject", group:"head", label:"الموضوع", default:"إعلان بالحكم الصادر في الدعوى رقم {{caseNo}} لسنة {{caseYear}}" },
{ key:"preamble", group:"body", label:"الديباجة", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب السيد/ {{notifierName}}، ومحله المختار مكتب الأستاذ/ ...... المحامي، أنا {{bailiff}} محضر محكمة {{court}}، قد أعلنت للسيد/ {{notifiedName}} بـ{{notifiedAddress}}." },
{ key:"content", group:"body", label:"مضمون الإعلان", rows:6, default:
"بالحكم الصادر في الدعوى رقم {{caseNo}} لسنة {{caseYear}}، بجلسة {{judgmentDate}}، والقاضي منطوقه بـ: «......».\nوقد سلمت للمعلن إليه صورة رسمية من الحكم المذكور ومنطوقه، وذلك إعمالاً للقانون." },
{ key:"deadline", group:"body", label:"تنبيه الميعاد", rows:3, default:
"ويبدأ ميعاد الطعن في هذا الحكم من تاريخ إعلانه على النحو المبين بهذا المحضر، وفقاً للمواعيد المقررة قانوناً لنوع الحكم ودرجة التقاضي." }
],
formNote: "راجع نوع الحكم (حضوري/غيابي/بمثابة حضوري) والمواعيد القانونية للطعن قبل الإعلان — الإعلان بيحرك الميعاد، ولو الميعاد فات بيرفض الطعن شكلًا. أرفق صورة الحكم الرسمية.",
blocks: [
{ type:"title", text:"محضر إعلان بحكم", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"مضمون الإعلان", key:"content", list:"numbers" },
{ type:"section", title:"تنبيه الميعاد", key:"deadline", list:"plain" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/36-intervention.js */
InstinctTemplates.add({
id: "intervention",
order: 30,
category: "إعلانات",
label: "إعلان بتدخل انضمامي",
hint: "إعلان ينضم به طالب إلى جانب أحد الخصوم في دعوى قائمة لمصلحته.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الهيكل مأخوذ من صيغة منشورة للإعلان بتدخل انضمامي. لازم تبين مصلحة الطالب في الانضمام بشكل محدد، وده اللي بتقيسه المحكمة في قبول التدخل. راجع هل التدخل انضمامي أو هجومي، وميعاد تقديمه بالنسبة للدعوى.",
headTitle: "بيانات الإعلان",
partiesTitle: "الطالب والمعلن إليهما",
parties: [
{ label:"الطالب (المتدخل)", nameKey:"applicantName", capKey:"applicantCapacity", addrKey:"applicantAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المعلن إليه الأول (المدعي)", nameKey:"p1Name", addrKey:"p1Address",
domicile:false, nameDef:"......", addrDef:"...... — الإسكندرية" },
{ label:"المعلن إليه الثاني (المدعى عليه)", nameKey:"p2Name", addrKey:"p2Address",
domicile:false, nameDef:"......", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"المحكمة", default:"محكمة ...... الابتدائية" },
{ key:"circuit", group:"head", label:"الدائرة", default:"الدائرة ( ...... )" },
{ key:"caseNo", group:"head", label:"رقم الدعوى", default:"............" },
{ key:"caseYear", group:"head", label:"سنة الدعوى", default:"2026" },
{ key:"session", group:"head", label:"جلسة", default:"...... / ...... / 2026" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"subject", group:"head", label:"الموضوع", default:"إعلان بتدخل انضمامي في الدعوى رقم {{caseNo}} لسنة {{caseYear}}" },
{ key:"preamble", group:"body", label:"الديباجة", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب السيد/ {{applicantName}}، ومحله المختار مكتب الأستاذ/ ...... المحامي، أنا {{bailiff}} محضر محكمة {{court}}، قد أعلنت للسيد/ {{p1Name}} والسيد/ {{p2Name}} بصورة من أصل صحيفة التدخل هذه." },
{ key:"content", group:"body", label:"مضمون الإعلان", rows:6, default:
"أقام المعلن إليه الأول ضد المعلن إليه الثاني الدعوى رقم {{caseNo}} لسنة {{caseYear}} أمام محكمة {{court}} {{circuit}}، بطلب الحكم بـ............\nوحيث إن الطالب يهمه الانضمام إلى جانب المعلن إليه الأول في طلباته، ذلك أن مصلحته في ذلك هي ............، وهي مصلحة قائمة ومشروعة ومستقلة عن مصلحة الخصم المنضم إليه.\nولذلك يعلن الطالب خصومه بهذا التدخل، ويكلفهم بالحضور أمام المحكمة بجلستها المحددة لسماع الحكم بقبول تدخله." },
{ key:"requests", group:"body", label:"الطلبات", rows:3, default:
"قبول الطالب خصمًا منضمًا إلى جانب المعلن إليه الأول في طلباته ضد المعلن إليه الثاني في الدعوى رقم {{caseNo}} لسنة {{caseYear}}.\nإلزام المعلن إليه الثاني بالمصروفات ومقابل أتعاب المحاماة." }
],
formNote: "المصلحة في الانضمام لازم تكون محددة ومسنودة بمستند، لأنها أساس قبول التدخل. الإعلان بيتم بمعرفة المحضر، ولازم يكون معاه أصل الصحيفة وصورها.",
blocks: [
{ type:"title", text:"إعلان بتدخل انضمامي", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"مضمون الإعلان", key:"content", list:"plain" },
{ type:"section", title:"الطلبات", key:"requests", list:"ordinals" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});

/* templates/38-execution-notice.js */
InstinctTemplates.add({
id: "execution-notice",
order: 40,
category: "إعلانات",
label: "إعلان بسند تنفيذي وتكليف بالوفاء",
hint: "أول خطوة في التنفيذ: إعلان المدين بالسند التنفيذي وتكليفه بالوفاء بالمبالغ.",
confidenceLevel: "medium",
confidenceLabel: "متوسطة",
confidenceNote: "الهيكل مأخوذ من صيغة منشورة لإعلان السند التنفيذي والتكليف بالوفاء، والنموذج المنشور معمول لواقعة حجز سفينة، فشلت منه الأرقام والوقائع وسبت الهيكل: السند، ومنطوقه، والمبالغ المطلوبة مفصلة. لازم بيان السند التنفيذي بدقة (حكم أو محرر) ومنطوقه ومقدار الدين بالتفصيل. راجع ميعاد التكليف بالوفاء والإجراءات بعده مع قلم التنفيذ.",
headTitle: "بيانات الإعلان",
partiesTitle: "الطالب والمعلن إليه",
parties: [
{ label:"الطالب (الدائن)", nameKey:"creditorName", capKey:"creditorCapacity", addrKey:"creditorAddress",
nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" },
{ label:"المعلن إليه (المدين)", nameKey:"debtorName", capKey:"debtorCapacity", addrKey:"debtorAddress",
domicile:false, nameDef:"......", capDef:"", addrDef:"...... — الإسكندرية" }
],
fields: [
{ key:"court", group:"head", label:"محكمة التنفيذ", default:"محكمة ......" },
{ key:"instrument", group:"head", label:"السند التنفيذي", default:"الحكم رقم ...... لسنة ...... الصادر من محكمة ...... بجلسة ...... / ...... / ......" },
{ key:"instrumentRuling", group:"head", label:"منطوق السند", default:"إلزام المعلن إليه بأن يؤدي للطالب مبلغ ............ جنيهًا والمصاريف" },
{ key:"bailiff", group:"head", label:"اسم المحضر", default:"........................" },
{ key:"amount", group:"head", label:"أصل الدين", default:"............ جنيهًا" },
{ key:"costs", group:"head", label:"المصاريف", default:"............ جنيهًا" },
{ key:"interest", group:"head", label:"الفوائد", default:"............ جنيهًا" },
{ key:"total", group:"head", label:"إجمالي المبالغ", default:"............ جنيهًا" },
{ key:"subject", group:"head", label:"الموضوع", default:"إعلان بسند تنفيذي وتكليف بالوفاء" },
{ key:"preamble", group:"body", label:"الديباجة", rows:3, default:
"إنه في يوم {{dateText}}، بناءً على طلب السيد/ {{creditorName}}، ومحله المختار مكتب الأستاذ/ ...... المحامي، أنا {{bailiff}} محضر محكمة {{court}}، قد انتقلت إلى السيد/ {{debtorName}} بـ{{debtorAddress}}، وأعلنته بالآتي:" },
{ key:"content", group:"body", label:"مضمون الإعلان", rows:5, default:
"بموجب {{instrument}}، والقاضي منطوقه بـ: «{{instrumentRuling}}»، وقد أصبح السند واجب النفاذ.\nوحيث إن المعلن إليه لم يقم بالوفاء بالمبالغ المستحقة عليه رغم استحقاقها، فقد تعين على الطالب البدء في إجراءات التنفيذ وإعلان السند التنفيذي والتكليف بالوفاء.\nوقد وكل الطالب المحضر المنوط به هذا الإعلان في قبض الدين وإعطاء مخالصة بذلك." },
{ key:"demand", group:"body", label:"المبالغ المكلف بالوفاء بها", rows:4, default:
"أصل الدين: {{amount}}.\nالمصاريف: {{costs}}.\nالفوائد: {{interest}}.\nإجمالي المبالغ المطلوب الوفاء بها: {{total}}." }
],
formNote: "الإعلان ده أول إجراء تنفيذ، وبعده الميعاد المقرر للوفاء وإلا يتم الحجز. لازم صورة رسمية من السند التنفيذي مع الإعلان، وبيانات المدين وعنوانه بدقة.",
blocks: [
{ type:"title", text:"إعلان بسند تنفيذي وتكليف بالوفاء", subject:"الموضوع: {{subject}}" },
{ type:"parties" },
{ type:"lead", key:"preamble" },
{ type:"section", title:"مضمون الإعلان", key:"content", list:"plain" },
{ type:"section", title:"المبالغ المكلف بالوفاء بها", key:"demand", list:"plain" },
{ type:"sign", mode:"plain", role:"المحضر" }
]
});
