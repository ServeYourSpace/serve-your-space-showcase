// Textes légaux (CGU, politique de confidentialité, suppression de compte), exigés par Google Play et l'App Store.
// Mise à jour : penser à changer LEGAL_UPDATED et à relire avec un juriste avant le lancement.
export const LEGAL_UPDATED = '2026-12-08';
export const LEGAL_CONTACT = 'serveyourspace@gmail.com';

export const LEGAL = {
  "fr": {
    "updated": "Dernière mise à jour",
    "contact": "Contact",
    "privacy": {
      "title": "Politique de confidentialité",
      "intro": "Cette politique explique quelles données ServeYourSpace collecte dans ses applications client et prestataire, pourquoi, avec qui elles sont partagées et comment exercer vos droits, conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel.",
      "sections": [
        {
          "h": "Données collectées",
          "items": [
            "Compte : nom, prénom, adresse e-mail, téléphone, ville, genre, date de naissance, photo de profil, mot de passe (stocké chiffré, jamais lisible).",
            "Prestataires : photos recto/verso et numéro de la carte nationale (CIN) pour vérifier l'identité, services proposés, solde prépayé et historique de ses mouvements.",
            "Missions : demandes, offres de prix, statut et suivi (en route, arrivé, terminé), annulations et leur motif.",
            "Messages échangés entre client et prestataire dans le cadre d’une mission.",
            "Localisation : position approximative ou précise, seulement si vous l'autorisez, pour trouver des prestataires proches et suivre une mission.",
            "Données techniques : statut en ligne, date de dernière connexion, jeton de notification de l'appareil.",
            "Messages envoyés à ServiBot, l'assistant de l'app client, et ses réponses.",
            "Avis et notes laissés après une mission, signalements et blocages."
          ]
        },
        {
          "h": "Pourquoi nous les utilisons",
          "items": [
            "Créer et sécuriser votre compte (vérification de l’e-mail par code, connexion, mot de passe oublié).",
            "Mettre en relation clients et prestataires, permettre la négociation, le suivi et la discussion pendant la mission.",
            "Vérifier l'identité des prestataires (lecture automatique de la CIN) pour la sécurité des clients.",
            "Gérer le solde des prestataires et la commission de la plateforme.",
            "Envoyer les notifications liées à vos missions.",
            "Prévenir la fraude et les abus (limitation des tentatives, suspension de comptes)."
          ]
        },
        {
          "h": "Avec qui elles sont partagées",
          "items": [
            "L'autre partie d'une mission : le client voit le nom, la photo et la note du prestataire ; le prestataire voit le nom, la photo et l'adresse de la mission du client.",
            "Google (Gmail) pour l'envoi des e-mails de code et de mot de passe provisoire.",
            "Google (Gemini) pour la lecture automatique de la CIN des prestataires, seulement après votre accord dans l'application ; l'image n'est utilisée que pour cette lecture et n'entraîne pas les modèles de Google.",
            "Groq, Inc. (assistant ServiBot), seulement après votre accord dans l'application : le texte de vos messages et, pour répondre sur votre compte, vos missions et services. Ces données servent uniquement à générer la réponse.",
            "Expo et Google (Firebase) pour acheminer les notifications push vers votre téléphone.",
            "Notre hébergeur, qui stocke les données pour notre compte.",
            "Les autorités, uniquement si la loi nous y oblige.",
            "Nous ne vendons jamais vos données et ne les utilisons pas pour de la publicité."
          ]
        },
        {
          "h": "Durée de conservation",
          "items": [
            "Tant que votre compte est actif.",
            "Quand vous supprimez votre compte (Paramètres > Supprimer mon compte), vos nom, e-mail, téléphone, photo, CIN et mot de passe sont effacés immédiatement. L'historique des missions et des paiements est conservé sous forme anonyme pour la comptabilité et la résolution des litiges.",
            "Quand vous supprimez votre compte, l'historique ServiBot, vos notifications et les jetons de notification de vos appareils sont aussi effacés. Vous pouvez aussi demander la suppression depuis la page serve-your-space.vercel.app/suppression-compte.",
            "Les codes de vérification expirent après quelques minutes."
          ]
        },
        {
          "h": "Sécurité",
          "items": [
            "Connexions protégées par un jeton signé, mots de passe chiffrés, accès au solde et aux conversations réservé aux personnes concernées.",
            "Nombre de tentatives de connexion et d’envoi de codes limité."
          ]
        },
        {
          "h": "Modération",
          "items": [
            "Chaque conversation et chaque réponse de ServiBot peut être signalée depuis l'application ; notre équipe examine les signalements sous 24 heures.",
            "Vous pouvez bloquer une personne depuis le chat : plus aucun message ne passe entre vous.",
            "Les grossièretés sont masquées automatiquement dans le chat. Les comptes qui ne respectent pas les règles sont suspendus."
          ]
        },
        {
          "h": "Vos droits",
          "items": [
            "Vous pouvez accéder à vos données, les corriger (depuis l'application ou en nous écrivant), vous opposer à leur traitement ou supprimer votre compte à tout moment depuis l'application.",
            "Pour toute demande : serveyourspace@gmail.com. Nous répondons sous 30 jours.",
            "Vous pouvez aussi saisir la CNDP (Commission nationale de contrôle de la protection des données à caractère personnel, www.cndp.ma)."
          ]
        },
        {
          "h": "Mineurs",
          "items": [
            "ServeYourSpace est réservé aux personnes de 18 ans et plus."
          ]
        }
      ]
    },
    "terms": {
      "title": "Conditions générales d'utilisation",
      "intro": "En créant un compte ServeYourSpace, vous acceptez les présentes conditions. ServeYourSpace est une plateforme qui met en relation des clients avec des prestataires de services à domicile ; elle n'exécute pas elle-même les prestations.",
      "sections": [
        {
          "h": "Compte",
          "items": [
            "Vous devez avoir 18 ans ou plus et fournir des informations exactes.",
            "Vous êtes responsable de la confidentialité de votre mot de passe et de toute activité sur votre compte.",
            "Vous pouvez supprimer votre compte à tout moment depuis les paramètres de l’application."
          ]
        },
        {
          "h": "Fonctionnement",
          "items": [
            "Le client publie une demande ; les prestataires disponibles peuvent proposer un prix ; la mission commence quand les deux parties acceptent un prix.",
            "Le prix convenu est payé directement par le client au prestataire, à la fin de la prestation.",
            "Une demande non acceptée est annulée automatiquement après un délai."
          ]
        },
        {
          "h": "Prestataires",
          "items": [
            "Le prestataire fournit une carte nationale valide ; son compte peut être limité tant que l'identité n'est pas vérifiée.",
            "Le prestataire alimente un solde prépayé. À la fin de chaque mission, la commission de la plateforme (20 % du prix convenu) est débitée de ce solde, qui peut devenir négatif. Seuls les prestataires dont le solde est positif reçoivent de nouvelles demandes.",
            "Le prestataire est seul responsable de la qualité de son travail, de son matériel, de ses assurances et de ses obligations fiscales."
          ]
        },
        {
          "h": "Annulation",
          "items": [
            "Chaque partie peut annuler une mission en indiquant un motif ; l'autre partie est prévenue immédiatement.",
            "Des annulations répétées ou tardives peuvent entraîner une suspension du compte."
          ]
        },
        {
          "h": "Comportement interdit",
          "items": [
            "Tolérance zéro : tout contenu injurieux, haineux, sexuel, menaçant ou frauduleux est interdit, dans le chat comme dans les avis.",
            "Chacun peut signaler un message ou bloquer une personne depuis l'application ; l'équipe traite les signalements sous 24 heures et peut supprimer le contenu et bannir son auteur.",
            "Fausse identité, contenus injurieux ou illégaux, harcèlement, contournement de la commission, tentative de piratage.",
            "ServeYourSpace peut suspendre ou fermer un compte qui ne respecte pas ces règles."
          ]
        },
        {
          "h": "Assistant ServiBot",
          "items": [
            "ServiBot est un assistant automatique basé sur l'intelligence artificielle. Ses réponses peuvent être incomplètes ou inexactes : vérifiez les informations importantes (prix, rendez-vous) dans l'application.",
            "Une réponse inappropriée peut être signalée par un appui long sur la réponse."
          ]
        },
        {
          "h": "Responsabilité",
          "items": [
            "ServeYourSpace fournit l'outil de mise en relation et fait ses meilleurs efforts pour qu'il fonctionne, sans garantie d'absence d'interruption.",
            "Le contrat de prestation est conclu entre le client et le prestataire ; ServeYourSpace n'est pas partie à ce contrat et n'est pas responsable de son exécution, sauf faute de sa part."
          ]
        },
        {
          "h": "Modifications et droit applicable",
          "items": [
            "Ces conditions peuvent évoluer ; la date de mise à jour figure en haut de la page.",
            "Elles sont soumises au droit marocain."
          ]
        }
      ]
    },
    "deletion": {
      "title": "Supprimer votre compte",
      "intro": "Vous pouvez supprimer votre compte ServeYourSpace (application client ou ServeYourSpace Pro) à tout moment, gratuitement.",
      "sections": [
        {
          "h": "Depuis l'application",
          "items": [
            "Ouvrez Paramètres > Supprimer mon compte.",
            "Saisissez votre mot de passe et le mot de confirmation, puis validez. La suppression est immédiate."
          ]
        },
        {
          "h": "Sans l'application",
          "items": [
            "Écrivez à serveyourspace@gmail.com depuis l'adresse e-mail de votre compte, avec l'objet « Suppression de compte ».",
            "Nous supprimons le compte sous 7 jours et vous confirmons la suppression par e-mail."
          ]
        },
        {
          "h": "Ce qui est supprimé",
          "items": [
            "Nom, prénom, e-mail, téléphone, photo, ville, date de naissance, mot de passe, carte nationale (CIN).",
            "Historique ServiBot, notifications et jetons de notification de vos appareils."
          ]
        },
        {
          "h": "Ce qui est conservé",
          "items": [
            "L'historique des missions, des messages et des mouvements de solde est conservé sans votre nom (compte anonyme) pendant 5 ans, pour la comptabilité et le règlement des litiges, puis effacé."
          ]
        }
      ]
    }
  },
  "en": {
    "updated": "Last updated",
    "contact": "Contact",
    "privacy": {
      "title": "Privacy policy",
      "intro": "This policy explains what data ServeYourSpace collects in its client and provider apps, why, who it is shared with and how to exercise your rights, in line with Moroccan law 09-08 on the protection of personal data.",
      "sections": [
        {
          "h": "Data we collect",
          "items": [
            "Account: first and last name, email, phone, city, gender, date of birth, profile photo, password (stored encrypted, never readable).",
            "Providers: front/back photos and number of the national ID card (CIN) to verify identity, services offered, prepaid balance and its history.",
            "Missions: requests, price offers, status and tracking (on the way, arrived, done), cancellations and their reason.",
            "Messages exchanged between client and provider during a mission.",
            "Location: approximate or precise, only if you allow it, to find nearby providers and track a mission.",
            "Technical data: online status, last seen date, device notification token.",
            "Messages sent to ServiBot, the client app assistant, and its answers.",
            "Reviews and ratings left after a mission, reports and blocks."
          ]
        },
        {
          "h": "Why we use it",
          "items": [
            "Create and secure your account (email code, sign-in, forgotten password).",
            "Connect clients and providers, and allow negotiation, tracking and chat during a mission.",
            "Verify providers’ identity (automatic ID card reading) for clients’ safety.",
            "Manage provider balances and the platform commission.",
            "Send notifications about your missions.",
            "Prevent fraud and abuse (attempt limits, account suspension)."
          ]
        },
        {
          "h": "Who we share it with",
          "items": [
            "The other party of a mission: the client sees the provider’s name, photo and rating; the provider sees the client’s name, photo and mission address.",
            "Google (Gmail) to send verification and temporary password emails.",
            "Google (Gemini) to read providers’ ID cards automatically, only after your consent in the app; the image is used only for that reading and does not train Google’s models.",
            "Groq, Inc. (ServiBot assistant), only after your consent in the app: the text of your messages and, to answer about your account, your missions and services. This data is used only to generate the answer.",
            "Expo and Google (Firebase) to deliver push notifications to your phone.",
            "Our hosting provider, which stores data on our behalf.",
            "Authorities, only when the law requires it.",
            "We never sell your data or use it for advertising."
          ]
        },
        {
          "h": "How long we keep it",
          "items": [
            "As long as your account is active.",
            "When you delete your account (Settings > Delete my account), your name, email, phone, photo, ID card and password are erased immediately. Mission and payment history is kept anonymously for accounting and disputes.",
            "When you delete your account, your ServiBot history, notifications and your devices’ notification tokens are also erased. You can also request deletion from serve-your-space.vercel.app/suppression-compte.",
            "Verification codes expire after a few minutes."
          ]
        },
        {
          "h": "Security",
          "items": [
            "Signed sign-in tokens, encrypted passwords, balance and conversations visible only to the people concerned.",
            "Limited sign-in and code attempts."
          ]
        },
        {
          "h": "Moderation",
          "items": [
            "Every conversation and every ServiBot answer can be reported from the app; our team reviews reports within 24 hours.",
            "You can block someone from the chat: no more messages can be exchanged between you.",
            "Profanity is masked automatically in the chat. Accounts that break the rules are suspended."
          ]
        },
        {
          "h": "Your rights",
          "items": [
            "You can access and correct your data (in the app or by email), object to its processing, or delete your account at any time from the app.",
            "For any request: serveyourspace@gmail.com. We reply within 30 days.",
            "You can also contact the CNDP (www.cndp.ma)."
          ]
        },
        {
          "h": "Minors",
          "items": [
            "ServeYourSpace is for people aged 18 and over."
          ]
        }
      ]
    },
    "terms": {
      "title": "Terms of use",
      "intro": "By creating a ServeYourSpace account you accept these terms. ServeYourSpace is a platform that connects clients with home service providers; it does not perform the services itself.",
      "sections": [
        {
          "h": "Account",
          "items": [
            "You must be 18 or older and provide accurate information.",
            "You are responsible for keeping your password secret and for all activity on your account.",
            "You can delete your account at any time from the app settings."
          ]
        },
        {
          "h": "How it works",
          "items": [
            "The client posts a request; available providers can offer a price; the mission starts when both accept a price.",
            "The agreed price is paid by the client directly to the provider at the end of the service.",
            "A request nobody accepts is cancelled automatically after a while."
          ]
        },
        {
          "h": "Providers",
          "items": [
            "Providers supply a valid national ID card; the account may be limited until identity is verified.",
            "Providers top up a prepaid balance. At the end of each mission, the platform commission (20% of the agreed price) is debited from it, and the balance may become negative. Only providers with a positive balance receive new requests.",
            "Providers are solely responsible for the quality of their work, their equipment, insurance and taxes."
          ]
        },
        {
          "h": "Cancellation",
          "items": [
            "Either party can cancel a mission with a reason; the other party is notified immediately.",
            "Repeated or late cancellations may lead to suspension."
          ]
        },
        {
          "h": "Prohibited behaviour",
          "items": [
            "Zero tolerance: any abusive, hateful, sexual, threatening or fraudulent content is forbidden, in the chat and in reviews.",
            "Anyone can report a message or block someone from the app; the team handles reports within 24 hours and may remove the content and ban its author.",
            "False identity, abusive or illegal content, harassment, bypassing the commission, hacking attempts.",
            "ServeYourSpace may suspend or close accounts that break these rules."
          ]
        },
        {
          "h": "ServiBot assistant",
          "items": [
            "ServiBot is an automated assistant based on artificial intelligence. Its answers may be incomplete or wrong: check important information (prices, appointments) in the app.",
            "An inappropriate answer can be reported with a long press on it."
          ]
        },
        {
          "h": "Liability",
          "items": [
            "ServeYourSpace provides the matching tool and makes its best efforts to keep it running, without guarantee of uninterrupted service.",
            "The service contract is between client and provider; ServeYourSpace is not a party to it and is not liable for its performance, except for its own fault."
          ]
        },
        {
          "h": "Changes and governing law",
          "items": [
            "These terms may change; the update date is shown at the top of the page.",
            "They are governed by Moroccan law."
          ]
        }
      ]
    },
    "deletion": {
      "title": "Delete your account",
      "intro": "You can delete your ServeYourSpace account (client app or ServeYourSpace Pro) at any time, free of charge.",
      "sections": [
        {
          "h": "From the app",
          "items": [
            "Open Settings > Delete my account.",
            "Enter your password and the confirmation word, then confirm. Deletion is immediate."
          ]
        },
        {
          "h": "Without the app",
          "items": [
            "Email serveyourspace@gmail.com from your account’s email address, with the subject “Account deletion”.",
            "We delete the account within 7 days and confirm by email."
          ]
        },
        {
          "h": "What is deleted",
          "items": [
            "First and last name, email, phone, photo, city, date of birth, password, national ID card.",
            "ServiBot history, notifications and your devices’ notification tokens."
          ]
        },
        {
          "h": "What is kept",
          "items": [
            "Mission, message and balance history is kept without your name (anonymous account) for 5 years, for accounting and dispute resolution, then erased."
          ]
        }
      ]
    }
  },
  "ar": {
    "updated": "آخر تحديث",
    "contact": "اتصل بنا",
    "privacy": {
      "title": "سياسة الخصوصية",
      "intro": "توضح هذه السياسة البيانات التي يجمعها ServeYourSpace في تطبيقي الزبون ومقدم الخدمة، وسبب جمعها، ومع من تتم مشاركتها، وكيفية ممارسة حقوقك، وفقاً للقانون المغربي رقم 09-08 المتعلق بحماية المعطيات الشخصية.",
      "sections": [
        {
          "h": "البيانات التي نجمعها",
          "items": [
            "الحساب: الاسم، البريد الإلكتروني، الهاتف، المدينة، الجنس، تاريخ الميلاد، صورة الحساب، كلمة المرور (مشفرة ولا يمكن قراءتها).",
            "مقدمو الخدمة: صور ورقم البطاقة الوطنية للتحقق من الهوية، الخدمات المقدمة، الرصيد المسبق وسجله.",
            "المهام: الطلبات، عروض الأسعار، الحالة والتتبع، الإلغاءات وسببها.",
            "الرسائل المتبادلة بين الزبون ومقدم الخدمة أثناء المهمة.",
            "الموقع: فقط إذا سمحت بذلك، للعثور على مقدمي خدمة قريبين وتتبع المهمة.",
            "بيانات تقنية: حالة الاتصال، آخر ظهور، رمز الإشعارات.",
            "الرسائل المرسلة إلى ServiBot، مساعد تطبيق الزبون، وردوده.",
            "التقييمات والآراء بعد المهمة، والبلاغات وعمليات الحظر."
          ]
        },
        {
          "h": "لماذا نستخدمها",
          "items": [
            "إنشاء حسابك وتأمينه.",
            "الربط بين الزبائن ومقدمي الخدمة، والتفاوض والتتبع والمحادثة أثناء المهمة.",
            "التحقق من هوية مقدمي الخدمة لسلامة الزبائن.",
            "إدارة رصيد مقدمي الخدمة وعمولة المنصة.",
            "إرسال الإشعارات المتعلقة بمهامك.",
            "منع الاحتيال وإساءة الاستخدام."
          ]
        },
        {
          "h": "مع من نشاركها",
          "items": [
            "الطرف الآخر في المهمة فقط بما يلزم لإنجازها.",
            "Google (Gmail) لإرسال رسائل التحقق، وGoogle (Gemini) لقراءة البطاقة الوطنية آلياً بعد موافقتك فقط؛ تُستعمل الصورة لهذه القراءة فقط ولا تُستعمل لتدريب نماذج Google.",
            "Groq, Inc. (مساعد ServiBot) بعد موافقتك في التطبيق فقط: نص رسائلك، وللإجابة عن حسابك، مهامك وخدماتك. تُستعمل هذه البيانات لتوليد الرد فقط.",
            "Expo وGoogle (Firebase) لإيصال الإشعارات إلى هاتفك.",
            "مزود الاستضافة الذي يخزن البيانات لحسابنا.",
            "السلطات فقط إذا فرض القانون ذلك.",
            "لا نبيع بياناتك أبداً ولا نستخدمها للإعلانات."
          ]
        },
        {
          "h": "مدة الاحتفاظ",
          "items": [
            "طالما حسابك نشط.",
            "عند حذف حسابك من الإعدادات، تُمسح بياناتك الشخصية فوراً، ويُحتفظ بسجل المهام والمدفوعات بشكل مجهول الهوية.",
            "عند حذف حسابك، يُمسح أيضاً سجل ServiBot والإشعارات ورموز الإشعارات لأجهزتك. يمكنك أيضاً طلب الحذف من الصفحة serve-your-space.vercel.app/suppression-compte."
          ]
        },
        {
          "h": "الإشراف",
          "items": [
            "يمكن الإبلاغ عن كل محادثة وكل رد من ServiBot من داخل التطبيق، ويراجع فريقنا البلاغات خلال 24 ساعة.",
            "يمكنك حظر شخص من المحادثة: لن تُتبادل بينكما أي رسالة بعد ذلك.",
            "تُخفى الألفاظ النابية تلقائياً في المحادثة، وتُعلّق الحسابات المخالفة."
          ]
        },
        {
          "h": "حقوقك",
          "items": [
            "يمكنك الاطلاع على بياناتك وتصحيحها والاعتراض على معالجتها أو حذف حسابك في أي وقت من التطبيق.",
            "لأي طلب: serveyourspace@gmail.com. نرد خلال 30 يوماً. ويمكنك أيضاً اللجوء إلى اللجنة الوطنية لمراقبة حماية المعطيات الشخصية (www.cndp.ma)."
          ]
        },
        {
          "h": "القاصرون",
          "items": [
            "ServeYourSpace مخصص للأشخاص البالغين 18 سنة فما فوق."
          ]
        }
      ]
    },
    "terms": {
      "title": "شروط الاستخدام",
      "intro": "بإنشاء حساب على ServeYourSpace فإنك تقبل هذه الشروط. ServeYourSpace منصة تربط الزبائن بمقدمي الخدمات المنزلية ولا تنجز الخدمات بنفسها.",
      "sections": [
        {
          "h": "الحساب",
          "items": [
            "يجب أن يكون عمرك 18 سنة فما فوق وأن تقدم معلومات صحيحة.",
            "أنت مسؤول عن سرية كلمة المرور وعن كل نشاط في حسابك.",
            "يمكنك حذف حسابك في أي وقت من إعدادات التطبيق."
          ]
        },
        {
          "h": "طريقة العمل",
          "items": [
            "ينشر الزبون طلباً، ويقترح مقدمو الخدمة سعراً، وتبدأ المهمة عند قبول الطرفين للسعر.",
            "يدفع الزبون السعر المتفق عليه مباشرة لمقدم الخدمة في نهاية الخدمة."
          ]
        },
        {
          "h": "مقدمو الخدمة",
          "items": [
            "يقدم مقدم الخدمة بطاقة وطنية صالحة.",
            "يشحن مقدم الخدمة رصيداً مسبقاً، وتُخصم منه عمولة المنصة (20٪ من السعر المتفق عليه) عند نهاية كل مهمة، وقد يصبح الرصيد سالباً. لا تصل الطلبات الجديدة إلا لمن رصيده موجب.",
            "مقدم الخدمة وحده مسؤول عن جودة عمله ومعداته وتأمينه وضرائبه."
          ]
        },
        {
          "h": "الإلغاء والسلوك",
          "items": [
            "لا تسامح مطلقاً مع أي محتوى مسيء أو كراهية أو جنسي أو تهديد أو احتيال، في المحادثة أو في التقييمات.",
            "يمكن لأي مستخدم الإبلاغ عن رسالة أو حظر شخص من التطبيق، ويعالج الفريق البلاغات خلال 24 ساعة وقد يحذف المحتوى ويحظر صاحبه.",
            "يمكن لكل طرف إلغاء المهمة مع ذكر السبب، ويُبلَّغ الطرف الآخر فوراً.",
            "يُمنع انتحال الهوية والمحتوى المسيء والتحايل على العمولة، ويمكن تعليق الحسابات المخالفة."
          ]
        },
        {
          "h": "المساعد ServiBot",
          "items": [
            "ServiBot مساعد آلي يعتمد على الذكاء الاصطناعي، وقد تكون ردوده ناقصة أو غير دقيقة: تحقق من المعلومات المهمة (الأسعار، المواعيد) داخل التطبيق.",
            "يمكن الإبلاغ عن رد غير لائق بالضغط المطوّل عليه."
          ]
        },
        {
          "h": "المسؤولية والقانون",
          "items": [
            "عقد الخدمة يُبرم بين الزبون ومقدم الخدمة، وServeYourSpace ليس طرفاً فيه.",
            "تخضع هذه الشروط للقانون المغربي."
          ]
        }
      ]
    },
    "deletion": {
      "title": "حذف حسابك",
      "intro": "يمكنك حذف حسابك في ServeYourSpace (تطبيق الزبون أو ServeYourSpace Pro) في أي وقت ومجاناً.",
      "sections": [
        {
          "h": "من التطبيق",
          "items": [
            "افتح الإعدادات > حذف حسابي.",
            "أدخل كلمة المرور وكلمة التأكيد ثم أكّد. يتم الحذف فوراً."
          ]
        },
        {
          "h": "بدون التطبيق",
          "items": [
            "راسلنا على serveyourspace@gmail.com من البريد الإلكتروني لحسابك بعنوان «حذف الحساب».",
            "نحذف الحساب خلال 7 أيام ونؤكد ذلك بالبريد الإلكتروني."
          ]
        },
        {
          "h": "ما يُحذف",
          "items": [
            "الاسم واللقب والبريد الإلكتروني والهاتف والصورة والمدينة وتاريخ الميلاد وكلمة المرور والبطاقة الوطنية.",
            "سجل ServiBot والإشعارات ورموز الإشعارات لأجهزتك."
          ]
        },
        {
          "h": "ما يُحتفظ به",
          "items": [
            "يُحتفظ بسجل المهام والرسائل وحركات الرصيد بدون اسمك (حساب مجهول) لمدة 5 سنوات للمحاسبة وحل النزاعات، ثم يُمسح."
          ]
        }
      ]
    }
  }
};
