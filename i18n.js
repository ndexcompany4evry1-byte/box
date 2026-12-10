(function() {
  const supportedLangs = [
    'ar', 'en', 'fr', 'es', 'de', 'it', 'pt', 'tr', 'ru', 'zh', 'ja',
    'ko', 'hi', 'ur', 'nl', 'pl', 'id', 'fa', 'bn', 'vi'
  ];
  const defaultLang = 'ar';
  const storageKey = 'ndex-language';
  const settingsStorageKey = 'ndex-settings';
  const defaultSettings = {
    theme: 'light',
    region: 'auto',
    scale: 'normal'
  };

  const translations = {
    ar: {
      toggleLang: 'English',
      about: 'من نحن',
      contact: 'اتصل بنا',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      orderProduct: 'طلب المنتج',
      copyright: '© 2026 جميع الحقوق محفوظة',
      heroTitle: 'منتجاتي الاحترافية',
      heroDesc: 'تصميمات فاخرة، تنفيذ دقيق، وتجربة مستخدم لا تُضاهى',
      serviceBusinessTitle: 'بطاقة مهنية فاخرة',
      serviceBusinessDesc: 'تصميم أنيق يعكس هويتك الاحترافية — جاهزة للطباعة أو المشاركة الرقمية',
      serviceNfcTitle: 'بطاقة NFC ذكية',
      serviceNfcDesc: 'انقر مرة واحدة لفتح صفحتك المهنية — تدعم روابط ديناميكية وتحديثات لحظية',
      serviceDashboardTitle: 'لوحة مهنية شخصية',
      serviceDashboardDesc: 'صفحة مخصصة تعرض معلوماتك، خدماتك، وروابط التواصل — مع دعم QR وNFC',
      loginTitle: 'مرحباً بعودتك',
      loginSubtitle: 'سجّل دخولك للمتابعة',
      registerTitle: 'إنشاء حساب جديد',
      registerSubtitle: 'انضم إلينا وابدأ رحلتك الرقمية',
      forgotTitle: 'نسيت كلمة المرور؟',
      forgotSubtitle: 'أدخل بريدك الإلكتروني وسنرسل لك تعليمات الاستعادة',
      authEmailLabel: 'البريد الإلكتروني',
      authPasswordLabel: 'كلمة المرور',
      authConfirmPasswordLabel: 'تأكيد كلمة المرور',
      authRememberText: 'تذكرني',
      authForgotLink: 'نسيت كلمة المرور؟',
      authLoginButton: 'تسجيل الدخول',
      authRegisterButton: 'إنشاء الحساب',
      authResetButton: 'إرسال رابط الاستعادة',
      authSignupText: 'لديك حساب بالفعل؟',
      authSignupLink: 'سجّل دخولك',
      authLoginText: 'ليس لديك حساب؟',
      authLoginLink: 'إنشئ حساباً',
      orderBusinessAr: 'طلب بطاقة مهنية فاخرة',
      orderNfcAr: 'طلب بطاقة NFC ذكية',
      orderDashboardAr: 'طلب لوحة مهنية شخصية',
      redirectMessageAr: 'شكراً لاهتمامك! سيتم تحويلك الآن...',
      rememberText: 'تذكرني',
      searchPlaceholder: 'ابحث عن صفحة، مطعم أو مقهى...',
      profileName: 'الملف الشخصي',
      logout: 'تسجيل خروج',
      settingsLink: 'الإعدادات',
      settingsTitle: 'الإعدادات',
      settingsLanguage: 'لغة الواجهة',
      settingsChooseLanguage: 'اختر اللغة التي تريد استخدامها في الموقع',
      settingsBack: 'العودة إلى الصفحة الرئيسية',
      settingsAppearance: 'المظهر',
      settingsTheme: 'نمط الواجهة',
      settingsThemeDescription: 'اختر طريقة عرض الموقع بالكامل',
      themeDark: 'داكن',
      themeLight: 'فاتح',
      themeSystem: 'حسب النظام',
      settingsRegion: 'اللغة والمنطقة',
      settingsRegionDescription: 'تستخدم المنطقة لتنسيق التواريخ والعملات',
      settingsDateFormat: 'المنطقة',
      settingsScale: 'حجم النص والواجهة',
      settingsScaleDescription: 'كبّر أو صغّر عناصر الموقع لتناسب شاشتك',
      settingsScaleSmall: 'صغير',
      settingsScaleNormal: 'عادي',
      settingsScaleLarge: 'كبير',
      settingsSaved: 'تم حفظ الإعدادات'
    },
    en: {
      toggleLang: 'Arabic',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      orderProduct: 'Order Product',
      copyright: '© 2026 All rights reserved',
      heroTitle: 'My Premium Products',
      heroDesc: 'Luxurious designs, precise execution, unmatched user experience',
      serviceBusinessTitle: 'Premium Business Card',
      serviceBusinessDesc: 'Elegant design that reflects your professional identity — ready for print or digital sharing',
      serviceNfcTitle: 'Smart NFC Card',
      serviceNfcDesc: 'Tap once to open your profile — supports dynamic links and real-time updates',
      serviceDashboardTitle: 'Personal Professional Dashboard',
      serviceDashboardDesc: 'Custom page showcasing your info, services, and contact links — with QR & NFC support',
      loginTitle: 'Welcome Back',
      loginSubtitle: 'Sign in to continue',
      registerTitle: 'Create New Account',
      registerSubtitle: 'Join us and start your digital journey',
      forgotTitle: 'Forgot Password?',
      forgotSubtitle: 'Enter your email and we will send recovery instructions',
      authEmailLabel: 'Email',
      authPasswordLabel: 'Password',
      authConfirmPasswordLabel: 'Confirm Password',
      authRememberText: 'Remember me',
      authForgotLink: 'Forgot password?',
      authLoginButton: 'Login',
      authRegisterButton: 'Create Account',
      authResetButton: 'Send Reset Link',
      authSignupText: 'Already have an account?',
      authSignupLink: 'Login',
      authLoginText: 'Don’t have an account?',
      authLoginLink: 'Create one',
      orderBusinessAr: 'Order Premium Business Card',
      orderNfcAr: 'Order Smart NFC Card',
      orderDashboardAr: 'Order Personal Professional Dashboard',
      redirectMessageAr: 'Thank you! Redirecting you now...',
      rememberText: 'Remember me',
      searchPlaceholder: 'Search page, restaurant or cafe...',
      profileName: 'Profile',
      logout: 'Logout',
      settingsLink: 'Settings',
      settingsTitle: 'Settings',
      settingsLanguage: 'Interface language',
      settingsChooseLanguage: 'Choose the language you want to use across the site',
      settingsBack: 'Back to home',
      settingsAppearance: 'Appearance',
      settingsTheme: 'Interface theme',
      settingsThemeDescription: 'Choose how the entire site should look',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeSystem: 'System',
      settingsRegion: 'Language & region',
      settingsRegionDescription: 'The region controls date and currency formatting',
      settingsDateFormat: 'Region',
      settingsScale: 'Text & interface size',
      settingsScaleDescription: 'Scale the site to fit your screen',
      settingsScaleSmall: 'Small',
      settingsScaleNormal: 'Normal',
      settingsScaleLarge: 'Large',
      settingsSaved: 'Settings saved'
    }
  };

  const languageNames = {
    ar: 'العربية',
    en: 'English',
    fr: 'Français',
    es: 'Español',
    de: 'Deutsch',
    it: 'Italiano',
    pt: 'Português',
    tr: 'Türkçe',
    ru: 'Русский',
    zh: '中文',
    ja: '日本語',
    ko: '한국어',
    hi: 'हिन्दी',
    ur: 'اردو',
    nl: 'Nederlands',
    pl: 'Polski',
    id: 'Bahasa Indonesia',
    fa: 'فارسی',
    bn: 'বাংলা',
    vi: 'Tiếng Việt'
  };

  const localizedSettings = {
    fr: {
      toggleLang: 'Arabe',
      loginTitle: 'Content de vous revoir',
      loginSubtitle: 'Connectez-vous pour continuer',
      registerTitle: 'Créer un compte',
      registerSubtitle: 'Rejoignez-nous et commencez votre parcours numérique',
      forgotTitle: 'Mot de passe oublié ?',
      forgotSubtitle: 'Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation',
      authEmailLabel: 'Adresse e-mail',
      authPasswordLabel: 'Mot de passe',
      authConfirmPasswordLabel: 'Confirmer le mot de passe',
      authRememberText: 'Se souvenir de moi',
      authForgotLink: 'Mot de passe oublié ?',
      authLoginButton: 'Se connecter',
      authRegisterButton: 'Créer un compte',
      authResetButton: 'Envoyer le lien de réinitialisation',
      authSignupText: 'Vous avez déjà un compte ?',
      authSignupLink: 'Se connecter',
      authLoginText: 'Vous n’avez pas de compte ?',
      authLoginLink: 'Créer un compte',
      rememberText: 'Se souvenir de moi',
      searchPlaceholder: 'Rechercher une page, un restaurant ou un café…',
      profileName: 'Profil',
      logout: 'Déconnexion',
      settingsLink: 'Paramètres',
      settingsTitle: 'Paramètres',
      settingsLanguage: 'Langue de l’interface',
      settingsChooseLanguage: 'Choisissez la langue à utiliser sur le site',
      settingsBack: 'Retour à l’accueil',
      settingsAppearance: 'Apparence',
      settingsTheme: 'Thème de l’interface',
      settingsThemeDescription: 'Choisissez l’apparence de tout le site',
      themeDark: 'Sombre',
      themeLight: 'Clair',
      themeSystem: 'Système',
      settingsRegion: 'Langue et région',
      settingsRegionDescription: 'La région contrôle le format des dates et des devises',
      settingsDateFormat: 'Région',
      settingsScale: 'Taille du texte et de l’interface',
      settingsScaleDescription: 'Adaptez le site à votre écran',
      settingsScaleSmall: 'Petite',
      settingsScaleNormal: 'Normale',
      settingsScaleLarge: 'Grande',
      settingsSaved: 'Paramètres enregistrés'
    },
    es: { settingsTitle: 'Configuración', settingsAppearance: 'Apariencia', settingsThemeDescription: 'Elige el aspecto de todo el sitio', settingsRegion: 'Idioma y región', settingsRegionDescription: 'La región controla el formato de fechas y monedas', settingsDateFormat: 'Región', settingsScale: 'Tamaño del texto y la interfaz', settingsScaleDescription: 'Adapta el sitio a tu pantalla', themeDark: 'Oscuro', themeLight: 'Claro', themeSystem: 'Sistema', settingsScaleSmall: 'Pequeño', settingsScaleNormal: 'Normal', settingsScaleLarge: 'Grande', settingsBack: 'Volver al inicio' },
    de: { settingsTitle: 'Einstellungen', settingsAppearance: 'Darstellung', settingsThemeDescription: 'Wähle das Erscheinungsbild der gesamten Website', settingsRegion: 'Sprache und Region', settingsRegionDescription: 'Die Region steuert das Format von Datum und Währung', settingsDateFormat: 'Region', settingsScale: 'Text- und Oberflächengröße', settingsScaleDescription: 'Passe die Website an deinen Bildschirm an', themeDark: 'Dunkel', themeLight: 'Hell', themeSystem: 'System', settingsScaleSmall: 'Klein', settingsScaleNormal: 'Normal', settingsScaleLarge: 'Groß', settingsBack: 'Zur Startseite' },
    it: { settingsTitle: 'Impostazioni', settingsAppearance: 'Aspetto', settingsThemeDescription: 'Scegli l’aspetto dell’intero sito', settingsRegion: 'Lingua e regione', settingsRegionDescription: 'La regione controlla il formato di date e valute', settingsDateFormat: 'Regione', settingsScale: 'Dimensione del testo e dell’interfaccia', settingsScaleDescription: 'Adatta il sito al tuo schermo', themeDark: 'Scuro', themeLight: 'Chiaro', themeSystem: 'Sistema', settingsScaleSmall: 'Piccola', settingsScaleNormal: 'Normale', settingsScaleLarge: 'Grande', settingsBack: 'Torna alla home' },
    pt: { settingsTitle: 'Configurações', settingsAppearance: 'Aparência', settingsThemeDescription: 'Escolha a aparência de todo o site', settingsRegion: 'Idioma e região', settingsRegionDescription: 'A região controla o formato de datas e moedas', settingsDateFormat: 'Região', settingsScale: 'Tamanho do texto e da interface', settingsScaleDescription: 'Ajuste o site à sua tela', themeDark: 'Escuro', themeLight: 'Claro', themeSystem: 'Sistema', settingsScaleSmall: 'Pequeno', settingsScaleNormal: 'Normal', settingsScaleLarge: 'Grande', settingsBack: 'Voltar ao início' },
    tr: { settingsTitle: 'Ayarlar', settingsAppearance: 'Görünüm', settingsThemeDescription: 'Tüm sitenin görünümünü seçin', settingsRegion: 'Dil ve bölge', settingsRegionDescription: 'Bölge, tarih ve para birimi biçimini belirler', settingsDateFormat: 'Bölge', settingsScale: 'Metin ve arayüz boyutu', settingsScaleDescription: 'Siteyi ekranınıza göre ölçeklendirin', themeDark: 'Koyu', themeLight: 'Açık', themeSystem: 'Sistem', settingsScaleSmall: 'Küçük', settingsScaleNormal: 'Normal', settingsScaleLarge: 'Büyük', settingsBack: 'Ana sayfaya dön' },
    ru: { settingsTitle: 'Настройки', settingsAppearance: 'Внешний вид', settingsThemeDescription: 'Выберите оформление всего сайта', settingsRegion: 'Язык и регион', settingsRegionDescription: 'Регион определяет формат дат и валют', settingsDateFormat: 'Регион', settingsScale: 'Размер текста и интерфейса', settingsScaleDescription: 'Настройте сайт под свой экран', themeDark: 'Тёмная', themeLight: 'Светлая', themeSystem: 'Системная', settingsScaleSmall: 'Маленький', settingsScaleNormal: 'Обычный', settingsScaleLarge: 'Большой', settingsBack: 'На главную' },
    zh: { settingsTitle: '设置', settingsAppearance: '外观', settingsThemeDescription: '选择整个网站的显示方式', settingsRegion: '语言和地区', settingsRegionDescription: '地区决定日期和货币格式', settingsDateFormat: '地区', settingsScale: '文字和界面大小', settingsScaleDescription: '调整网站以适应屏幕', themeDark: '深色', themeLight: '浅色', themeSystem: '跟随系统', settingsScaleSmall: '小', settingsScaleNormal: '标准', settingsScaleLarge: '大', settingsBack: '返回首页' },
    ja: { settingsTitle: '設定', settingsAppearance: '外観', settingsThemeDescription: 'サイト全体の表示方法を選択', settingsRegion: '言語と地域', settingsRegionDescription: '地域によって日付と通貨の形式が変わります', settingsDateFormat: '地域', settingsScale: '文字とインターフェースのサイズ', settingsScaleDescription: '画面に合わせてサイトを調整', themeDark: 'ダーク', themeLight: 'ライト', themeSystem: 'システム', settingsScaleSmall: '小', settingsScaleNormal: '標準', settingsScaleLarge: '大', settingsBack: 'ホームに戻る' },
    ko: { settingsTitle: '설정', settingsAppearance: '모양', settingsThemeDescription: '사이트 전체의 표시 방식을 선택하세요', settingsRegion: '언어 및 지역', settingsRegionDescription: '지역에 따라 날짜와 통화 형식이 결정됩니다', settingsDateFormat: '지역', settingsScale: '텍스트 및 인터페이스 크기', settingsScaleDescription: '화면에 맞게 사이트 크기를 조절하세요', themeDark: '어두운 테마', themeLight: '밝은 테마', themeSystem: '시스템', settingsScaleSmall: '작게', settingsScaleNormal: '보통', settingsScaleLarge: '크게', settingsBack: '홈으로 돌아가기' },
    hi: { settingsTitle: 'सेटिंग्स', settingsAppearance: 'दिखावट', settingsThemeDescription: 'पूरी साइट का रूप चुनें', settingsRegion: 'भाषा और क्षेत्र', settingsRegionDescription: 'क्षेत्र दिनांक और मुद्रा का प्रारूप तय करता है', settingsDateFormat: 'क्षेत्र', settingsScale: 'टेक्स्ट और इंटरफ़ेस आकार', settingsScaleDescription: 'साइट को अपनी स्क्रीन के अनुसार बदलें', themeDark: 'डार्क', themeLight: 'लाइट', themeSystem: 'सिस्टम', settingsScaleSmall: 'छोटा', settingsScaleNormal: 'सामान्य', settingsScaleLarge: 'बड़ा', settingsBack: 'होम पर लौटें' },
    ur: { settingsTitle: 'ترتیبات', settingsAppearance: 'ظاہری شکل', settingsThemeDescription: 'پوری سائٹ کی ظاہری شکل منتخب کریں', settingsRegion: 'زبان اور خطہ', settingsRegionDescription: 'خطہ تاریخ اور کرنسی کی شکل متعین کرتا ہے', settingsDateFormat: 'خطہ', settingsScale: 'متن اور انٹرفیس کا سائز', settingsScaleDescription: 'سائٹ کو اپنی اسکرین کے مطابق کریں', themeDark: 'ڈارک', themeLight: 'لائٹ', themeSystem: 'سسٹم', settingsScaleSmall: 'چھوٹا', settingsScaleNormal: 'عام', settingsScaleLarge: 'بڑا', settingsBack: 'ہوم پر واپس جائیں' },
    nl: { settingsTitle: 'Instellingen', settingsAppearance: 'Weergave', settingsThemeDescription: 'Kies het uiterlijk van de hele site', settingsRegion: 'Taal en regio', settingsRegionDescription: 'De regio bepaalt de notatie van datums en valuta', settingsDateFormat: 'Regio', settingsScale: 'Tekst- en interfacegrootte', settingsScaleDescription: 'Pas de site aan je scherm aan', themeDark: 'Donker', themeLight: 'Licht', themeSystem: 'Systeem', settingsScaleSmall: 'Klein', settingsScaleNormal: 'Normaal', settingsScaleLarge: 'Groot', settingsBack: 'Terug naar home' },
    pl: { settingsTitle: 'Ustawienia', settingsAppearance: 'Wygląd', settingsThemeDescription: 'Wybierz wygląd całej witryny', settingsRegion: 'Język i region', settingsRegionDescription: 'Region określa format dat i walut', settingsDateFormat: 'Region', settingsScale: 'Rozmiar tekstu i interfejsu', settingsScaleDescription: 'Dopasuj witrynę do ekranu', themeDark: 'Ciemny', themeLight: 'Jasny', themeSystem: 'Systemowy', settingsScaleSmall: 'Mały', settingsScaleNormal: 'Normalny', settingsScaleLarge: 'Duży', settingsBack: 'Wróć do strony głównej' },
    id: { settingsTitle: 'Pengaturan', settingsAppearance: 'Tampilan', settingsThemeDescription: 'Pilih tampilan seluruh situs', settingsRegion: 'Bahasa dan wilayah', settingsRegionDescription: 'Wilayah mengatur format tanggal dan mata uang', settingsDateFormat: 'Wilayah', settingsScale: 'Ukuran teks dan antarmuka', settingsScaleDescription: 'Sesuaikan situs dengan layar Anda', themeDark: 'Gelap', themeLight: 'Terang', themeSystem: 'Sistem', settingsScaleSmall: 'Kecil', settingsScaleNormal: 'Normal', settingsScaleLarge: 'Besar', settingsBack: 'Kembali ke beranda' },
    fa: { settingsTitle: 'تنظیمات', settingsAppearance: 'ظاهر', settingsThemeDescription: 'ظاهر کل سایت را انتخاب کنید', settingsRegion: 'زبان و منطقه', settingsRegionDescription: 'منطقه قالب تاریخ و ارز را تعیین می‌کند', settingsDateFormat: 'منطقه', settingsScale: 'اندازه متن و رابط کاربری', settingsScaleDescription: 'اندازه سایت را با صفحه خود هماهنگ کنید', themeDark: 'تیره', themeLight: 'روشن', themeSystem: 'سیستم', settingsScaleSmall: 'کوچک', settingsScaleNormal: 'عادی', settingsScaleLarge: 'بزرگ', settingsBack: 'بازگشت به خانه' },
    bn: { settingsTitle: 'সেটিংস', settingsAppearance: 'চেহারা', settingsThemeDescription: 'পুরো সাইটের চেহারা বেছে নিন', settingsRegion: 'ভাষা ও অঞ্চল', settingsRegionDescription: 'অঞ্চল তারিখ ও মুদ্রার বিন্যাস নির্ধারণ করে', settingsDateFormat: 'অঞ্চল', settingsScale: 'টেক্সট ও ইন্টারফেসের আকার', settingsScaleDescription: 'আপনার স্ক্রিন অনুযায়ী সাইট সামঞ্জস্য করুন', themeDark: 'ডার্ক', themeLight: 'লাইট', themeSystem: 'সিস্টেম', settingsScaleSmall: 'ছোট', settingsScaleNormal: 'স্বাভাবিক', settingsScaleLarge: 'বড়', settingsBack: 'হোমে ফিরে যান' },
    vi: { settingsTitle: 'Cài đặt', settingsAppearance: 'Giao diện', settingsThemeDescription: 'Chọn giao diện cho toàn bộ trang web', settingsRegion: 'Ngôn ngữ và khu vực', settingsRegionDescription: 'Khu vực quyết định định dạng ngày và tiền tệ', settingsDateFormat: 'Khu vực', settingsScale: 'Cỡ chữ và giao diện', settingsScaleDescription: 'Điều chỉnh trang web theo màn hình của bạn', themeDark: 'Tối', themeLight: 'Sáng', themeSystem: 'Theo hệ thống', settingsScaleSmall: 'Nhỏ', settingsScaleNormal: 'Bình thường', settingsScaleLarge: 'Lớn', settingsBack: 'Về trang chủ' }
  };

  const localizedCommon = {
    fr: { about: 'À propos', contact: 'Contact', privacy: 'Confidentialité', terms: 'Conditions', copyright: '© 2026 Tous droits réservés', orderProduct: 'Commander' },
    es: { about: 'Sobre nosotros', contact: 'Contacto', privacy: 'Privacidad', terms: 'Términos', copyright: '© 2026 Todos los derechos reservados', orderProduct: 'Pedir producto' },
    de: { about: 'Über uns', contact: 'Kontakt', privacy: 'Datenschutz', terms: 'Bedingungen', copyright: '© 2026 Alle Rechte vorbehalten', orderProduct: 'Produkt bestellen' },
    it: { about: 'Chi siamo', contact: 'Contatti', privacy: 'Privacy', terms: 'Termini', copyright: '© 2026 Tutti i diritti riservati', orderProduct: 'Ordina prodotto' },
    pt: { about: 'Sobre nós', contact: 'Contato', privacy: 'Privacidade', terms: 'Termos', copyright: '© 2026 Todos os direitos reservados', orderProduct: 'Pedir produto' },
    tr: { about: 'Hakkımızda', contact: 'İletişim', privacy: 'Gizlilik', terms: 'Koşullar', copyright: '© 2026 Tüm hakları saklıdır', orderProduct: 'Ürün sipariş et' },
    ru: { about: 'О нас', contact: 'Контакты', privacy: 'Конфиденциальность', terms: 'Условия', copyright: '© 2026 Все права защищены', orderProduct: 'Заказать товар' },
    zh: { about: '关于我们', contact: '联系我们', privacy: '隐私', terms: '条款', copyright: '© 2026 版权所有', orderProduct: '订购产品' },
    ja: { about: '私たちについて', contact: 'お問い合わせ', privacy: 'プライバシー', terms: '利用規約', copyright: '© 2026 All rights reserved', orderProduct: '商品を注文' },
    ko: { about: '회사 소개', contact: '문의', privacy: '개인정보 보호', terms: '약관', copyright: '© 2026 모든 권리 보유', orderProduct: '제품 주문' },
    hi: { about: 'हमारे बारे में', contact: 'संपर्क', privacy: 'गोपनीयता', terms: 'शर्तें', copyright: '© 2026 सर्वाधिकार सुरक्षित', orderProduct: 'उत्पाद ऑर्डर करें' },
    ur: { about: 'ہمارے بارے میں', contact: 'رابطہ', privacy: 'رازداری', terms: 'شرائط', copyright: '© 2026 جملہ حقوق محفوظ ہیں', orderProduct: 'پروڈکٹ آرڈر کریں' },
    nl: { about: 'Over ons', contact: 'Contact', privacy: 'Privacy', terms: 'Voorwaarden', copyright: '© 2026 Alle rechten voorbehouden', orderProduct: 'Product bestellen' },
    pl: { about: 'O nas', contact: 'Kontakt', privacy: 'Prywatność', terms: 'Warunki', copyright: '© 2026 Wszelkie prawa zastrzeżone', orderProduct: 'Zamów produkt' },
    id: { about: 'Tentang kami', contact: 'Kontak', privacy: 'Privasi', terms: 'Ketentuan', copyright: '© 2026 Hak cipta dilindungi', orderProduct: 'Pesan produk' },
    fa: { about: 'درباره ما', contact: 'تماس', privacy: 'حریم خصوصی', terms: 'شرایط', copyright: '© ۲۰۲۶ تمامی حقوق محفوظ است', orderProduct: 'سفارش محصول' },
    bn: { about: 'আমাদের সম্পর্কে', contact: 'যোগাযোগ', privacy: 'গোপনীয়তা', terms: 'শর্তাবলি', copyright: '© ২০২৬ সর্বস্বত্ব সংরক্ষিত', orderProduct: 'পণ্য অর্ডার করুন' },
    vi: { about: 'Về chúng tôi', contact: 'Liên hệ', privacy: 'Quyền riêng tư', terms: 'Điều khoản', copyright: '© 2026 Đã đăng ký bản quyền', orderProduct: 'Đặt sản phẩm' }
  };

  supportedLangs.forEach((lang) => {
    if (!translations[lang]) {
      translations[lang] = { ...translations.en, toggleLang: languageNames.en };
    }
    Object.assign(translations[lang], localizedSettings[lang] || {});
    Object.assign(translations[lang], localizedCommon[lang] || {});
  });

  const rtlLangs = new Set(['ar', 'fa', 'ur']);

  const titleMap = {
    '/home.html': {
      ar: 'منتجاتي الاحترافية | Black Luxury',
      en: 'My Premium Products | Black Luxury',
      fr: 'Mes produits premium | Black Luxury'
    },
    '/index.html': {
      ar: "N'dex - Modern Landing Page",
      en: "N'dex - Modern Landing Page",
      fr: "N'dex - Une nouvelle expérience numérique"
    },
    '/login.html': {
      ar: "تسجيل الدخول - N'dex Card",
      en: 'Login - N\'dex Card',
      fr: 'Connexion - N\'dex Card'
    },
    '/register.html': {
      ar: 'إنشاء حساب - N\'dex Card',
      en: 'Register - N\'dex Card',
      fr: 'Créer un compte - N\'dex Card'
    },
    '/forgot-password.html': {
      ar: 'نسيان كلمة المرور - N\'dex Card',
      en: 'Forgot Password - N\'dex Card',
      fr: 'Mot de passe oublié - N\'dex Card'
    },
    '/privacy.html': {
      ar: 'سياسة الخصوصية الشاملة - N\'dex Card',
      en: 'Privacy Policy - N\'dex Card',
      fr: 'Politique de confidentialité - N\'dex Card'
    },
    '/terms.html': {
      ar: 'الشروط والأحكام - N\'dex Card',
      en: 'Terms & Conditions - N\'dex Card',
      fr: 'Conditions générales - N\'dex Card'
    },
    '/sell-card.html': {
      ar: 'N\'dex – Business Card Generator',
      en: 'N\'dex – Business Card Generator',
      fr: 'N\'dex – Créateur de cartes de visite'
    },
    '/settings.html': {
      ar: 'الإعدادات - N\'dex Card',
      en: 'Settings - N\'dex Card',
      fr: 'Paramètres - N\'dex Card'
    },
    '/companies.html': {
      en: 'Business Directory - N\'dex',
      fr: 'Annuaire des entreprises - N\'dex'
    },
    '/fool.html': {
      en: 'Restaurant and Café Guide - N\'dex',
      fr: 'Guide des restaurants et cafés - N\'dex'
    },
    '/freelancers.html': {
      en: 'Professional Directory - N\'dex',
      fr: 'Annuaire professionnel - N\'dex'
    },
    '/403.html': {
      en: 'Access denied - N\'dex',
      fr: 'Accès refusé - N\'dex'
    },
    '/404.html': {
      en: 'Page not found - N\'dex',
      fr: 'Page introuvable - N\'dex'
    }
  };

  const arToEn = {
    'من نحن': 'About',
    'اتصل بنا': 'Contact',
    'الخصوصية': 'Privacy',
    'الشروط': 'Terms',
    '© 2026 جميع الحقوق محفوظة': '© 2026 All rights reserved',
    'منتجاتي الاحترافية': 'My Premium Products',
    'تصميمات فاخرة، تنفيذ دقيق، وتجربة مستخدم لا تُضاهى': 'Luxurious designs, precise execution, unmatched user experience',
    'بطاقة مهنية فاخرة': 'Premium Business Card',
    'تصميم أنيق يعكس هويتك الاحترافية — جاهزة للطباعة أو المشاركة الرقمية': 'Elegant design that reflects your professional identity — ready for print or digital sharing',
    'بطاقة NFC ذكية': 'Smart NFC Card',
    'انقر مرة واحدة لفتح صفحتك المهنية — تدعم روابط ديناميكية وتحديثات لحظية': 'Tap once to open your profile — supports dynamic links and real-time updates',
    'لوحة مهنية شخصية': 'Personal Professional Dashboard',
    'صفحة مخصصة تعرض معلوماتك، خدماتك، وروابط التواصل — مع دعم QR وNFC': 'Custom page showcasing your info, services, and contact links — with QR & NFC support',
    'مرحباً بعودتك': 'Welcome Back',
    'سجّل دخولك للمتابعة': 'Sign in to continue',
    'جوجل': 'Google',
    'GitHub': 'GitHub',
    'البريد الإلكتروني': 'Email',
    'كلمة المرور': 'Password',
    'بطاقتك الرقمية': 'Your digital card',
    'في ثانية واحدة': 'in one second',
    'جوجل': 'Google',
    'تذكرني لمدة 30 يوما': 'Remember me for 30 days',
    'أدخل كلمة المرور': 'Enter your password',
    'تذكرني': 'Remember me',
    'نسيت كلمة المرور؟': 'Forgot password?',
    'سجّل دخولك': 'Login',
    'إنشاء حساب جديد': 'Create New Account',
    'انضم إلينا وابدأ رحلتك الرقمية': 'Join us and start your digital journey',
    'نسيت كلمة المرور؟': 'Forgot Password?',
    'أدخل بريدك الإلكتروني وسنرسل لك تعليمات الاستعادة': 'Enter your email and we will send recovery instructions',
    'طلب المنتج': 'Order Product',
    'سيتم التواصل معك قريبًا.': 'We will contact you shortly.',
    'طلب بطاقة مهنية فاخرة': 'Order Premium Business Card',
    'طلب بطاقة NFC ذكية': 'Order Smart NFC Card',
    'طلب لوحة مهنية شخصية': 'Order Personal Professional Dashboard',
    'شكراً لاهتمامك! سيتم تحويلك الآن...': 'Thank you! Redirecting you now...',
    'إنشاء حساب': 'Create account',
    'تسجيل دخول': 'Sign in',
    'المستخدم': 'User',
    'المطور الرئيسي • Ndex': 'Lead developer • Ndex',
    'نسخ': 'Copy',
    'تسجيل خروج': 'Sign out',
    'استعادة حسابك': 'Recover your account',
    'بسهولة': 'easily',
    'أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور': 'Enter your email and we will send you a password reset link',
    'إرسال رابط الاستعادة': 'Send recovery link',
    'العودة إلى تسجيل الدخول': 'Back to sign in',
    'أو بالبريد الإلكتروني': 'Or continue with email',
    'ليس لديك حساب؟': 'Don’t have an account?',
    'أنشئ حساباً مجانياً': 'Create a free account',
    'لديك حساب بالفعل؟': 'Already have an account?',
    'إنشاء الحساب': 'Create account',
    'تأكيد كلمة المرور': 'Confirm password',
    'أدخل بريدك الإلكتروني': 'Enter your email address',
    'أدخل كلمة مرور قوية': 'Enter a strong password',
    'أعد إدخال كلمة المرور': 'Re-enter your password',
    'إغلاق': 'Close',
    'إلغاء': 'Cancel',
    'حفظ': 'Save',
    'تعديل': 'Edit',
    'حذف': 'Delete',
    'تأكيد': 'Confirm',
    'بحث': 'Search',
    'الرئيسية': 'Home',
    'جديد': 'New',
    'الكل': 'All',
    'شائع': 'Popular',
    'مميز': 'Featured',
    'معتاد': 'Regular',
    'جديد ✨': 'New ✨',
    'شائع 📈': 'Popular 📈',
    'ممتاز ⭐': 'Excellent ⭐',
    'معاهد 🏫': 'Institutes 🏫',
    'دليل الأصدقاء': 'Business Directory',
    'دليل الشركات': 'Business Directory',
    'دليل الشركات والمؤسسات': 'Business Directory',
    'دليل الضيافة': 'Hospitality Guide',
    'استكشف خدمات ومعلومات الصفحة الأولى في دليل الضيافة....': 'Explore services and information on the first page of the hospitality guide.',
    'بطاقة عمل رقمية متكاملة لتقديم الخدمات والبيانات....': 'A complete digital business card for presenting services and contact details.',
    'تفاصيل وعروض مطاعم ومقاهي مميزة....': 'Details and offers from featured restaurants and cafés.',
    'تصفح القائمة المتوفرة والمعلومات الخاصة بالفضاء....': 'Browse the available menu and venue information.',
    'تفاصيل إضافية حول القوائم والخدمات المعروضة....': 'More details about the menus and services on offer.',
    'خدمات وضيافة متميزة تناسب جميع الزوار....': 'Exceptional hospitality and services for every visitor.',
    'اكتشف المزيد حول خيارات الطعام والمشروبات....': 'Discover more food and drink options.',
    'صفحة عرض فريدة تحتوي على تفاصيل الخدمات....': 'A distinctive showcase page with service details.',
    'استكشف أحدث الإضافات في دليل الضيافة....': 'Explore the latest additions to the hospitality guide.',
    'واجهة استعراض ممتازة للمؤسسات والشركات....': 'A polished directory for organizations and businesses.',
    'تصفح التفاصيل اليومية والتحديثات المتاحة....': 'Browse daily details and the latest updates.',
    'عروض خاصة وضيافة عالية المستوى....': 'Special offers and first-class hospitality.',
    'دليل شامل للأنشطة والخدمات المتوفرة....': 'A comprehensive guide to available activities and services.',
    'استعرض الخيارات المفضلة لدى الزوار....': 'Explore visitors’ favorite options.',
    'معلومات تفصيلية حول الموقع والخدمات....': 'Detailed information about the location and services.',
    'خدمة متكاملة تجعل تجربتك فريدة من نوعها....': 'A complete service for a one-of-a-kind experience.',
    'خيارات متعددة تضمن الحصول على أفضل النتائج....': 'A range of options to help you get the best results.',
    'مساحة مخصصة للاستعراض السريع والسهل....': 'A dedicated space for quick and easy browsing.',
    'تصفح الأقسام والمحتوى بسهولة تامة....': 'Browse sections and content with ease.',
    'تصميم أنيق وعرض سلس للمعلومات....': 'An elegant design with a clear presentation of information.',
    'استكشف القائمة والعروض المتاحة الآن....': 'Explore the menu and current offers.',
    'وجهتك المثالية للاطلاع على أرقى الخيارات....': 'Your ideal destination for discovering refined options.',
    'كل ما تحتاجه لمعرفته في مكان واحد....': 'Everything you need to know, all in one place.',
    'تجربة تصفح رائعة وسريعة للمستخدمين....': 'A smooth and fast browsing experience.',
    'محتوى متجدد وخدمات خيارات ضيافة متميزة....': 'Fresh content and outstanding hospitality options.',
    'اكتشف أفضل المقاهي والمطاعم الموصى بها....': 'Discover the best recommended cafés and restaurants.',
    'قائمة بجميع الخدمات المتاحة للزائرين....': 'A list of all services available to visitors.',
    'عروض واستعراضات صور بجودة عالية....': 'Offers and galleries featuring high-quality images.',
    'تصفح واستكشف أحدث إضافة للدليل....': 'Browse and discover the guide’s newest addition.',
    'معلومات شاملة وتفاصيل الاتصال المتاحة....': 'Comprehensive information and available contact details.',
    'تصفح القائمة الكاملة والتفاصيل اليومية....': 'Browse the full menu and daily details.',
    'وجهة فاخرة ومتميزة تناسب تطلعاتك....': 'A premium destination that meets your expectations.',
    'صفحة جديدة تم إنشاؤها لتلبية الاحتياجات....': 'A new page designed to meet your needs.',
    'إتاحة تصفح سريع وسهل لكل المنتجات....': 'Quick and easy browsing for all products.',
    'استعراض الخدمات بدقة ووضوح عاليين....': 'Explore services with precision and clarity.',
    'خيارات رائعة وتصميم يناسب أصحاب الأذواق....': 'Excellent options and a design to suit discerning tastes.',
    'تحديثات مستمرة لتقديم أفضل خدمة ممكنة....': 'Regular updates to provide the best possible service.',
    'مزيد من الخيارات المتاحة للزوار والتجول....': 'More options for visitors to explore.',
    'تفاصيل متكاملة لزيارة ممتعة ومريحة....': 'Complete details for an enjoyable, comfortable visit.',
    'استمتع بتصفح العروض الأخيرة المضافة....': 'Browse the latest offers.',
    'معاهد': 'Institutes',
    'مقهى ومحمصة أروما': 'Aroma Café & Roastery',
    'استمتع بألذ أنواع القهوة المختصة والحلويات الغربية في أجواء ...': 'Enjoy specialty coffee and Western desserts in a welcoming atmosphere…',
    'مطعم البرجر المبتكر': 'The Innovative Burger Restaurant',
    'نقدم لك تجربة برجر فريدة من نوعها مع لحوم طازجة 100% وصلصات ...': 'Enjoy a unique burger experience with 100% fresh meat and signature sauces…',
    'مقهى إطلالة المساء': 'Evening View Café',
    'المكان الأمثل لقضاء أوقات لا تُنسى مع العائلة والأصدقاء تحت ...': 'The perfect place to make lasting memories with family and friends…',
    'مطعم المأكولات الإيطالية': 'Italian Restaurant',
    'أصالة البيتزا والباستا الإيطالية المجهزة بالفرن الحجري وعلى ...': 'Authentic Italian pizza and pasta, baked in a stone oven…',
    'مقهى ومخبز الجمل': 'Al-Jamal Café & Bakery',
    'رائحة المخبوزات الطازجة والكرواسون المقرمش مع فنجان من الاسب...': 'Freshly baked bread and crisp croissants, paired with a cup of espresso…',
    'مطعم المشويات الشرقية': 'Eastern Grill Restaurant',
    'تشكيلة واسعة من الكباب والشواء العربي الأصيل بنكهات فريدة وم...': 'A wide selection of authentic Arabic kebabs and grilled dishes…',
    'مطعم المأكولات البحرية': 'Seafood Restaurant',
    'أسماك طازجة وثمار بحرية تُطهى بخلطاتنا الخاصة التي تأخذك في ...': 'Fresh fish and seafood prepared with signature seasonings…',
    'مقهى سويت كورنر': 'Sweet Corner Café',
    'ركن الحلويات والوافل والبان كيك الغني بالشوكولاتة البلجيكية ...': 'A sweet corner for desserts, waffles, and pancakes with Belgian chocolate…',
    'مطعم ومقهى الفطور الأنيق': 'Elegant Breakfast Café & Restaurant',
    'ابدأ يومك بفطور متكامل من الأطباق العالمية والمحلية في صالة ...': 'Start your day with a full breakfast of local and international dishes…',
    'تفاصيل وصور مميزة حول هذه المنشأة والخدمات الفريدة التي تقدم...': 'Explore photos and details about this venue and its unique services…',
    'استكشف هذه الوجهة الجديدة مع صور جذابة وخدمات ممتازة لزوارنا...': 'Discover this new destination through engaging photos and excellent service…',
    'عرض خاص وتجربة ضيافة مريحة تناسب جميع الأذواق....': 'A special offer and welcoming hospitality for every taste…',
    'مكان مميز يقدم قائمة طعام متنوعة وخدمة سريعة للزوار....': 'A welcoming venue with a varied menu and fast service…',
    'تجربة طعام راقية وتصميم أنيق يضمن لك وقتاً ممتعاً....': 'A refined dining experience in an elegant setting…',
    'قائمة غنية بالمأكولات المفضلة لديك وأجواء جذابة للقاءات العا...': 'A menu of your favorite dishes in a warm setting for get-togethers…',
    'مكان رائع للاستمتاع بالمشروبات الساخنة والباردة مع أصدقائك....': 'A great place to enjoy hot and cold drinks with friends…',
    'خدمة عملاء ممتازة وأطباق معدّة بعناية لتلبي كل التوقعات....': 'Excellent service and carefully prepared dishes to meet every expectation…',
    'أجواء مميزة ومكان مريح للاستراحة وتناول الطعام....': 'A distinctive atmosphere and a comfortable place to relax and dine…',
    'تجربة طعام مميزة تناسب رحلاتك اليومية والمناسبات الخاصة....': 'A memorable dining experience for everyday outings and special occasions…',
    'البطاقة الرقمية': 'Digital Card',
    'افتح تفاصيل الصفحة': 'Open page details',
    'فتح تفاصيل الصفحة': 'Open page details',
    'معرض الشركات': 'Business gallery',
    'زيارة الصفحة': 'Visit page',
    'مشاركة': 'Share',
    'ابحث عن صفحة، مطعم أو مقهى...': 'Search for a page, restaurant, or café…',
    'تصميم بطاقة عمل عصرية واحترافية تعتمد اللونين الأسود والذهبي...': 'A modern, professional business card design in black and gold…',
    'تصميم بطاقة عمل أنيقة تتميز بخلفية ذات لون أرجواني داكن مع م...': 'An elegant business card featuring a dark purple background…',
    'تصميم بطاقة عمل عصرية وبسيطة تعتمد على اللون الأسود المطفي ف...': 'A modern, minimalist business card with a matte black finish…',
    'تصميم بطاقة عمل بوجهين يعتمد على الكتابين القو بين الألوان ا...': 'A double-sided business card with a bold, coordinated palette…',
    'تظهر الصورة نموذجاً لتصميم بطاقات عمل بأسلوب عصرية يدمج بين ...': 'A contemporary business card design combining…',
    'صفحة': 'Page',
    'الصفحة': 'Page',
    'وصف موجز للصفحة': 'Brief description of page',
    'سياسة الخصوصية وحماية البيانات الشخصية': 'Privacy Policy and Personal Data Protection',
    'الشروط والأحكام': 'Terms and Conditions',
    'ملاحظة هامة قبل البدء:': 'Important note before you begin:',
    'قبول الشروط': 'Acceptance of the terms',
    'بطاقتك الرقمية في ثانية واحدة': 'Your digital card in one second',
    'منصة بطاقات الأعمال الذكية / بطاقة NFC الحديثة': 'Smart business card platform / modern NFC card',
    'منصة بطاقات الأعمال الذكية / بتقنية NFC الحديثة': 'Smart business card platform with NFC technology',
    'لمسة واحدة تشارك كل شيء': 'One tap shares everything',
    'بطاقة الأعمال الذكية · NFC': 'Smart business card · NFC',
    'صمّم بطاقتك الآن': 'Design your card now',
    'كيف تعمل؟': 'How does it work?',
    'ليش بطاقة NFC؟': 'Why an NFC card?',
    'تفوق على المنافسة بلمسة واحدة': 'Outperform the competition with one tap',
    'مشاركة فورية بدون إنترنت': 'Instant sharing, no internet required',
    'تحديث المعلومات في أي وقت': 'Update your information anytime',
    'QR احتياطي مدمج': 'Built-in backup QR code',
    'تصميم مخصص بالكامل': 'Fully customizable design',
    'إحصائيات المشاركة': 'Sharing analytics',
    'ورق مقوى فاخر 350gsm': 'Premium 350gsm cardstock',
    'العملية كاملة': 'The complete process',
    'كيف تعمل بطاقة NFC؟': 'How does an NFC card work?',
    'صمّم بطاقتك': 'Design your card',
    'نطبع ونرسل': 'We print and ship',
    'قرّب — انتهى': 'Tap — that’s it',
    'عدّل في أي وقت': 'Make changes anytime',
    'لماذا نحن؟': 'Why choose us?',
    'جودة تستحق اسمك عليها': 'Quality worthy of your name',
    'بطاقة أعمال NFC مطبوعة على ورق مقوى فاخر 350gsm. قرّب الهاتف — تنفتح بياناتك فوراً. لا تطبيق، لا كتابة يدوية، لا بطاقات ورقية تُرمى.': 'A premium 350gsm NFC business card. Tap your phone to share your details instantly. No app, no manual typing, and no disposable paper cards.',
    'وقت المشاركة': 'Sharing time',
    'ورق فاخر': 'Premium paper',
    'مشاركات': 'Shares',
    'المميزات': 'Features',
    'التصاميم': 'Designs',
    'المنتجات': 'Products',
    'تابعنا': 'Follow us',
    'جودة عالية': 'High quality',
    'الاسم الكامل': 'Full name',
    'المسمى الوظيفي': 'Job title',
    'اسم الشركة': 'Company name',
    'البريد': 'Email',
    'الهاتف': 'Phone',
    'رقم الهاتف': 'Phone number',
    'الموقع الإلكتروني': 'Website',
    'الموقع': 'Location',
    'الرابط': 'Link',
    'معلومات البطاقة': 'Card information',
    'بيانات التواصل': 'Contact details',
    'إعدادات البطاقة': 'Card settings',
    'معاينة': 'Preview',
    'التالي': 'Next',
    'السابق': 'Previous',
    'تم': 'Done',
    'تغيير': 'Change',
    'رفع صورة': 'Upload image',
    'تحميل': 'Download',
    'طباعة': 'Print',
    'تصدير': 'Export',
    'موافق': 'OK',
    'نعم': 'Yes',
    'لا': 'No',
    "© 2026 N'dex. جميع الحقوق محفوظة.": "© 2026 N'dex. All rights reserved.",
    'صورة المستخدم': 'User profile image',
    'نشط الآن': 'Active now',
    'نسخ البريد الإلكتروني': 'Copy email address',
    'إخفاء الأداة': 'Hide widget'
  };

  const arToFr = {
    'من نحن': 'À propos',
    'اتصل بنا': 'Contact',
    'الخصوصية': 'Confidentialité',
    'الشروط': 'Conditions',
    '© 2026 جميع الحقوق محفوظة': '© 2026 Tous droits réservés',
    'منتجاتي الاحترافية': 'Mes produits premium',
    'تصميمات فاخرة، تنفيذ دقيق، وتجربة مستخدم لا تُضاهى': 'Des créations haut de gamme, une réalisation soignée et une expérience incomparable',
    'بطاقة مهنية فاخرة': 'Carte de visite haut de gamme',
    'تصميم أنيق يعكس هويتك الاحترافية — جاهزة للطباعة أو المشاركة الرقمية': 'Un design élégant qui reflète votre identité professionnelle, prêt à imprimer ou à partager en ligne',
    'بطاقة NFC ذكية': 'Carte NFC intelligente',
    'انقر مرة واحدة لفتح صفحتك المهنية — تدعم روابط ديناميكية وتحديثات لحظية': 'Un seul contact pour ouvrir votre profil professionnel, avec des liens dynamiques et des mises à jour instantanées',
    'لوحة مهنية شخصية': 'Espace professionnel personnalisé',
    'صفحة مخصصة تعرض معلوماتك، خدماتك، وروابط التواصل — مع دعم QR وNFC': 'Une page personnalisée présentant vos informations, vos services et vos liens, avec prise en charge des QR codes et du NFC',
    'مرحباً بعودتك': 'Content de vous revoir',
    'مرحبا بعودتك': 'Content de vous revoir',
    'سجّل دخولك للمتابعة': 'Connectez-vous pour continuer',
    'سجل دخولك للمتابعة': 'Connectez-vous pour continuer',
    'إنشاء حساب جديد': 'Créer un compte',
    'انضم إلينا وابدأ رحلتك الرقمية': 'Rejoignez-nous et commencez votre parcours numérique',
    'نسيت كلمة المرور؟': 'Mot de passe oublié ?',
    'أدخل بريدك الإلكتروني وسنرسل لك تعليمات الاستعادة': 'Saisissez votre adresse e-mail pour recevoir les instructions de récupération',
    'البريد الإلكتروني': 'Adresse e-mail',
    'كلمة المرور': 'Mot de passe',
    'بطاقتك الرقمية': 'Votre carte numérique',
    'في ثانية واحدة': 'en une seconde',
    'جوجل': 'Google',
    'تذكرني لمدة 30 يوما': 'Se souvenir de moi pendant 30 jours',
    'أدخل كلمة المرور': 'Saisissez votre mot de passe',
    'تذكرني': 'Se souvenir de moi',
    'نسيت؟': 'Oublié ?',
    'سجّل دخولك': 'Se connecter',
    'إنشاء الحساب': 'Créer un compte',
    'إنشاء حساب': 'Créer un compte',
    'تسجيل دخول': 'Se connecter',
    'تسجيل الدخول': 'Se connecter',
    'تسجيل خروج': 'Déconnexion',
    'المستخدم': 'Utilisateur',
    'المطور الرئيسي • Ndex': 'Développeur principal • Ndex',
    'نسخ': 'Copier',
    'استعادة حسابك': 'Récupérez votre compte',
    'بسهولة': 'facilement',
    'أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور': 'Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation du mot de passe',
    'إرسال رابط الاستعادة': 'Envoyer le lien de récupération',
    'العودة إلى تسجيل الدخول': 'Retour à la connexion',
    'أو بالبريد الإلكتروني': 'Ou continuer avec votre adresse e-mail',
    'ليس لديك حساب؟': 'Vous n’avez pas de compte ?',
    'أنشئ حساباً مجانياً': 'Créer un compte gratuitement',
    'لديك حساب بالفعل؟': 'Vous avez déjà un compte ?',
    'تأكيد كلمة المرور': 'Confirmer le mot de passe',
    'أدخل بريدك الإلكتروني': 'Saisissez votre adresse e-mail',
    'أدخل كلمة مرور قوية': 'Saisissez un mot de passe robuste',
    'أعد إدخال كلمة المرور': 'Saisissez à nouveau votre mot de passe',
    'إغلاق': 'Fermer',
    'إلغاء': 'Annuler',
    'حفظ': 'Enregistrer',
    'تعديل': 'Modifier',
    'حذف': 'Supprimer',
    'تأكيد': 'Confirmer',
    'بحث': 'Rechercher',
    'الرئيسية': 'Accueil',
    'جديد': 'Nouveau',
    'الكل': 'Tout',
    'شائع': 'Populaire',
    'مميز': 'À la une',
    'معتاد': 'Standard',
    'جديد ✨': 'Nouveau ✨',
    'شائع 📈': 'Populaire 📈',
    'ممتاز ⭐': 'Excellent ⭐',
    'معاهد 🏫': 'Instituts 🏫',
    'دليل الأصدقاء': 'Annuaire des professionnels',
    'دليل الشركات': 'Annuaire des entreprises',
    'دليل الشركات والمؤسسات': 'Annuaire des entreprises et des organisations',
    'دليل الضيافة': 'Guide des restaurants et cafés',
    'استكشف خدمات ومعلومات الصفحة الأولى في دليل الضيافة....': 'Découvrez les services et les informations de la première page du guide des restaurants et cafés.',
    'بطاقة عمل رقمية متكاملة لتقديم الخدمات والبيانات....': 'Une carte de visite numérique complète pour présenter vos services et vos coordonnées.',
    'تفاصيل وعروض مطاعم ومقاهي مميزة....': 'Découvrez les détails et les offres de restaurants et cafés sélectionnés.',
    'تصفح القائمة المتوفرة والمعلومات الخاصة بالفضاء....': 'Consultez la carte et les informations sur l’établissement.',
    'تفاصيل إضافية حول القوائم والخدمات المعروضة....': 'Plus de détails sur les cartes et les services proposés.',
    'خدمات وضيافة متميزة تناسب جميع الزوار....': 'Des services et un accueil de qualité pour tous les visiteurs.',
    'اكتشف المزيد حول خيارات الطعام والمشروبات....': 'Découvrez davantage de choix de plats et de boissons.',
    'صفحة عرض فريدة تحتوي على تفاصيل الخدمات....': 'Une page de présentation unique avec le détail des services.',
    'استكشف أحدث الإضافات في دليل الضيافة....': 'Découvrez les dernières nouveautés du guide.',
    'واجهة استعراض ممتازة للمؤسسات والشركات....': 'Un annuaire soigné pour les organisations et les entreprises.',
    'تصفح التفاصيل اليومية والتحديثات المتاحة....': 'Consultez les informations du jour et les dernières mises à jour.',
    'عروض خاصة وضيافة عالية المستوى....': 'Des offres spéciales et un accueil de premier ordre.',
    'دليل شامل للأنشطة والخدمات المتوفرة....': 'Un guide complet des activités et des services disponibles.',
    'استعرض الخيارات المفضلة لدى الزوار....': 'Découvrez les options préférées des visiteurs.',
    'معلومات تفصيلية حول الموقع والخدمات....': 'Des informations détaillées sur le lieu et les services.',
    'خدمة متكاملة تجعل تجربتك فريدة من نوعها....': 'Un service complet pour une expérience unique.',
    'خيارات متعددة تضمن الحصول على أفضل النتائج....': 'De nombreuses options pour obtenir les meilleurs résultats.',
    'مساحة مخصصة للاستعراض السريع والسهل....': 'Un espace dédié à une navigation rapide et facile.',
    'تصفح الأقسام والمحتوى بسهولة تامة....': 'Parcourez facilement les rubriques et leur contenu.',
    'تصميم أنيق وعرض سلس للمعلومات....': 'Un design élégant et une présentation claire des informations.',
    'استكشف القائمة والعروض المتاحة الآن....': 'Découvrez la carte et les offres du moment.',
    'وجهتك المثالية للاطلاع على أرقى الخيارات....': 'L’adresse idéale pour découvrir des options raffinées.',
    'كل ما تحتاجه لمعرفته في مكان واحد....': 'Tout ce que vous devez savoir, au même endroit.',
    'تجربة تصفح رائعة وسريعة للمستخدمين....': 'Une navigation fluide et rapide.',
    'محتوى متجدد وخدمات خيارات ضيافة متميزة....': 'Du contenu renouvelé et des offres d’accueil de qualité.',
    'اكتشف أفضل المقاهي والمطاعم الموصى بها....': 'Découvrez les meilleurs restaurants et cafés recommandés.',
    'قائمة بجميع الخدمات المتاحة للزائرين....': 'La liste des services proposés aux visiteurs.',
    'عروض واستعراضات صور بجودة عالية....': 'Des offres et des galeries de photos en haute qualité.',
    'تصفح واستكشف أحدث إضافة للدليل....': 'Parcourez la dernière nouveauté du guide.',
    'معلومات شاملة وتفاصيل الاتصال المتاحة....': 'Des informations complètes et les coordonnées disponibles.',
    'تصفح القائمة الكاملة والتفاصيل اليومية....': 'Consultez la carte complète et les informations du jour.',
    'وجهة فاخرة ومتميزة تناسب تطلعاتك....': 'Une adresse haut de gamme à la hauteur de vos attentes.',
    'صفحة جديدة تم إنشاؤها لتلبية الاحتياجات....': 'Une nouvelle page conçue pour répondre à vos besoins.',
    'إتاحة تصفح سريع وسهل لكل المنتجات....': 'Parcourez tous les produits rapidement et facilement.',
    'استعراض الخدمات بدقة ووضوح عاليين....': 'Consultez les services avec précision et clarté.',
    'خيارات رائعة وتصميم يناسب أصحاب الأذواق....': 'De belles options dans un design adapté aux goûts exigeants.',
    'تحديثات مستمرة لتقديم أفضل خدمة ممكنة....': 'Des mises à jour régulières pour vous offrir le meilleur service.',
    'مزيد من الخيارات المتاحة للزوار والتجول....': 'Encore plus d’options à découvrir.',
    'تفاصيل متكاملة لزيارة ممتعة ومريحة....': 'Toutes les informations pour une visite agréable et confortable.',
    'استمتع بتصفح العروض الأخيرة المضافة....': 'Découvrez les dernières offres ajoutées.',
    'معاهد': 'Instituts',
    'مقهى ومحمصة أروما': 'Café et torréfaction Aroma',
    'استمتع بألذ أنواع القهوة المختصة والحلويات الغربية في أجواء ...': 'Dégustez un café de spécialité et des desserts occidentaux dans une ambiance chaleureuse…',
    'مطعم البرجر المبتكر': 'Le restaurant de burgers innovant',
    'نقدم لك تجربة برجر فريدة من نوعها مع لحوم طازجة 100% وصلصات ...': 'Découvrez une expérience burger unique, avec de la viande 100 % fraîche et des sauces maison…',
    'مقهى إطلالة المساء': 'Café Vue du Soir',
    'المكان الأمثل لقضاء أوقات لا تُنسى مع العائلة والأصدقاء تحت ...': 'L’endroit idéal pour partager des moments inoubliables en famille ou entre amis…',
    'مطعم المأكولات الإيطالية': 'Restaurant italien',
    'أصالة البيتزا والباستا الإيطالية المجهزة بالفرن الحجري وعلى ...': 'L’authenticité des pizzas et pâtes italiennes, cuites au four en pierre…',
    'مقهى ومخبز الجمل': 'Café et boulangerie Al-Jamal',
    'رائحة المخبوزات الطازجة والكرواسون المقرمش مع فنجان من الاسب...': 'L’odeur du pain frais et des croissants croustillants, accompagnés d’un espresso…',
    'مطعم المشويات الشرقية': 'Restaurant de grillades orientales',
    'تشكيلة واسعة من الكباب والشواء العربي الأصيل بنكهات فريدة وم...': 'Un vaste choix de kebabs et de grillades arabes authentiques aux saveurs uniques…',
    'مطعم المأكولات البحرية': 'Restaurant de fruits de mer',
    'أسماك طازجة وثمار بحرية تُطهى بخلطاتنا الخاصة التي تأخذك في ...': 'Des poissons et fruits de mer frais relevés par nos assaisonnements maison…',
    'مقهى سويت كورنر': 'Café Sweet Corner',
    'ركن الحلويات والوافل والبان كيك الغني بالشوكولاتة البلجيكية ...': 'Un coin gourmand avec desserts, gaufres et pancakes au chocolat belge…',
    'مطعم ومقهى الفطور الأنيق': 'Restaurant et café Petit-déjeuner élégant',
    'ابدأ يومك بفطور متكامل من الأطباق العالمية والمحلية في صالة ...': 'Commencez la journée par un petit-déjeuner complet, composé de plats locaux et internationaux…',
    'تفاصيل وصور مميزة حول هذه المنشأة والخدمات الفريدة التي تقدم...': 'Découvrez des photos et les détails de cet établissement et de ses services uniques…',
    'استكشف هذه الوجهة الجديدة مع صور جذابة وخدمات ممتازة لزوارنا...': 'Découvrez cette nouvelle adresse grâce à de belles photos et à un excellent accueil…',
    'عرض خاص وتجربة ضيافة مريحة تناسب جميع الأذواق....': 'Une offre spéciale et un accueil chaleureux pour tous les goûts…',
    'مكان مميز يقدم قائمة طعام متنوعة وخدمة سريعة للزوار....': 'Un lieu agréable, une carte variée et un service rapide…',
    'تجربة طعام راقية وتصميم أنيق يضمن لك وقتاً ممتعاً....': 'Une expérience culinaire raffinée dans un cadre élégant…',
    'قائمة غنية بالمأكولات المفضلة لديك وأجواء جذابة للقاءات العا...': 'Un menu généreux de vos plats préférés, dans une ambiance conviviale…',
    'مكان رائع للاستمتاع بالمشروبات الساخنة والباردة مع أصدقائك....': 'Un lieu idéal pour savourer des boissons chaudes ou fraîches entre amis…',
    'خدمة عملاء ممتازة وأطباق معدّة بعناية لتلبي كل التوقعات....': 'Un excellent service et des plats préparés avec soin pour répondre à vos attentes…',
    'أجواء مميزة ومكان مريح للاستراحة وتناول الطعام....': 'Une ambiance agréable et un cadre confortable pour se détendre et manger…',
    'تجربة طعام مميزة تناسب رحلاتك اليومية والمناسبات الخاصة....': 'Une belle expérience culinaire pour vos sorties et vos occasions spéciales…',
    'البطاقة الرقمية': 'Carte numérique',
    'افتح تفاصيل الصفحة': 'Ouvrir les détails de la page',
    'فتح تفاصيل الصفحة': 'Ouvrir les détails de la page',
    'معرض الشركات': 'Galerie des entreprises',
    'زيارة الصفحة': 'Visiter la page',
    'مشاركة': 'Partager',
    'ابحث عن صفحة، مطعم أو مقهى...': 'Rechercher une page, un restaurant ou un café…',
    'تصميم بطاقة عمل عصرية واحترافية تعتمد اللونين الأسود والذهبي...': 'Un modèle de carte de visite moderne et professionnel en noir et or…',
    'تصميم بطاقة عمل أنيقة تتميز بخلفية ذات لون أرجواني داكن مع م...': 'Une carte de visite élégante sur fond violet foncé…',
    'تصميم بطاقة عمل عصرية وبسيطة تعتمد على اللون الأسود المطفي ف...': 'Une carte de visite moderne et minimaliste avec une finition noire mate…',
    'تصميم بطاقة عمل بوجهين يعتمد على الكتابين القو بين الألوان ا...': 'Une carte de visite recto verso aux couleurs audacieuses et harmonieuses…',
    'تظهر الصورة نموذجاً لتصميم بطاقات عمل بأسلوب عصرية يدمج بين ...': 'Exemple de carte de visite au style contemporain, mêlant…',
    'وصف موجز للصفحة': 'Brève description de la page',
    'سياسة الخصوصية وحماية البيانات الشخصية': 'Politique de confidentialité et protection des données personnelles',
    'الشروط والأحكام': 'Conditions générales',
    'ملاحظة هامة قبل البدء:': 'Remarque importante avant de commencer :',
    'قبول الشروط': 'Acceptation des conditions',
    'اكتشف مستقبل التجارب الرقمية': 'Découvrez l’avenir des expériences numériques',
    'ابدأ الآن': 'Commencer',
    'وداعاً للبطاقات الورقية': 'Dites adieu aux cartes papier',
    'شارك معلوماتك المهنية بلمسة واحدة عبر تقنية NFC، واجعل انطباعك الأول يدوم للأبد.': 'Partagez vos informations professionnelles d’un seul geste grâce au NFC et laissez une première impression durable.',
    'ملفك الرقمي المتكامل': 'Votre profil numérique complet',
    'جميع روابط وسائل التواصل، مواقعك، وأرقامك في صفحة واحدة سهلة المشاركة والتحديث لحظياً.': 'Tous vos réseaux sociaux, sites et numéros réunis sur une page facile à partager et à mettre à jour.',
    'تحديثات فورية بلا طباعة': 'Mettez à jour sans réimprimer',
    'غيّر رقم هاتفك أو مسمى وظيفتك في أي وقت دون الحاجة لإعادة طباعة مئات البطاقات من جديد.': 'Modifiez votre numéro ou votre fonction à tout moment, sans réimprimer des centaines de cartes.',
    'إحصائيات وتحليلات الأداء': 'Statistiques et analyses de performance',
    'تعرف على عدد الأشخاص الذين شاهدوا بطاقتك وتفاعلوا مع معلوماتك بفضل لوحة تحكم ذكية.': 'Suivez le nombre de personnes qui consultent votre carte et interagissent avec vos informations grâce à un tableau de bord intelligent.',
    'شاركها بأكثر من طريقة': 'Partagez-la de plusieurs façons',
    'سواء عبر تقنية اللمس NFC، أو مسح رمز الاستجابة السريعة QR Code، أو برابط مباشر.': 'Partagez-la par NFC, en scannant un QR code ou à l’aide d’un lien direct.',
    'أمان وخصوصية تامة': 'Sécurité et confidentialité renforcées',
    'نضمن حماية بياناتك الشخصية والمهنية بمعايير أمان عالية لا تسمح بالوصول إليها إلا بإذنك.': 'Nous protégeons vos données personnelles et professionnelles selon des normes de sécurité strictes et ne les partageons qu’avec votre autorisation.',
    'ابدأ هويتك الرقمية اليوم': 'Créez votre identité numérique dès aujourd’hui',
    'انضم إلى آلاف المهنيين الذين طوروا طريقة التواصل الخاصة بهم وتخلو الورق للأبد.': 'Rejoignez les milliers de professionnels qui ont modernisé leurs échanges et abandonné les cartes papier.',
    'بطاقتك الرقمية في ثانية واحدة': 'Votre carte numérique en une seconde',
    'منصة بطاقات الأعمال الذكية / بطاقة NFC الحديثة': 'Plateforme de cartes professionnelles intelligentes / carte NFC moderne',
    'منصة بطاقات الأعمال الذكية / بتقنية NFC الحديثة': 'Plateforme de cartes professionnelles intelligentes avec technologie NFC',
    'لمسة واحدة تشارك كل شيء': 'Un seul contact pour tout partager',
    'بطاقة الأعمال الذكية · NFC': 'Carte professionnelle intelligente · NFC',
    'صمّم بطاقتك الآن': 'Créez votre carte maintenant',
    'كيف تعمل؟': 'Comment ça marche ?',
    'ليش بطاقة NFC؟': 'Pourquoi une carte NFC ?',
    'تفوق على المنافسة بلمسة واحدة': 'Prenez une longueur d’avance en un seul geste',
    'مشاركة فورية بدون إنترنت': 'Partage instantané, sans connexion Internet',
    'تحديث المعلومات في أي وقت': 'Mettez vos informations à jour à tout moment',
    'QR احتياطي مدمج': 'QR code de secours intégré',
    'تصميم مخصص بالكامل': 'Personnalisation complète',
    'إحصائيات المشاركة': 'Statistiques de partage',
    'ورق مقوى فاخر 350gsm': 'Carton premium 350 g/m²',
    'العملية كاملة': 'Le processus complet',
    'كيف تعمل بطاقة NFC؟': 'Comment fonctionne une carte NFC ?',
    'صمّم بطاقتك': 'Créez votre carte',
    'نطبع ونرسل': 'Nous imprimons et expédions',
    'قرّب — انتهى': 'Approchez — c’est tout',
    'عدّل في أي وقت': 'Modifiez à tout moment',
    'لماذا نحن؟': 'Pourquoi nous choisir ?',
    'جودة تستحق اسمك عليها': 'Une qualité à la hauteur de votre nom',
    'وقت المشاركة': 'Temps de partage',
    'ورق فاخر': 'Papier premium',
    'مشاركات': 'Partages',
    'المميزات': 'Fonctionnalités',
    'التصاميم': 'Modèles',
    'المنتجات': 'Produits',
    'تابعنا': 'Suivez-nous',
    'جودة عالية': 'Haute qualité',
    'الاسم الكامل': 'Nom complet',
    'المسمى الوظيفي': 'Intitulé du poste',
    'اسم الشركة': 'Nom de l’entreprise',
    'البريد': 'E-mail',
    'الهاتف': 'Téléphone',
    'رقم الهاتف': 'Numéro de téléphone',
    'الموقع الإلكتروني': 'Site web',
    'الموقع': 'Adresse',
    'الرابط': 'Lien',
    'معلومات البطاقة': 'Informations de la carte',
    'بيانات التواصل': 'Coordonnées',
    'إعدادات البطاقة': 'Paramètres de la carte',
    'معاينة': 'Aperçu',
    'التالي': 'Suivant',
    'السابق': 'Précédent',
    'تم': 'Terminé',
    'تغيير': 'Modifier',
    'رفع صورة': 'Importer une image',
    'تحميل': 'Télécharger',
    'طباعة': 'Imprimer',
    'تصدير': 'Exporter',
    'موافق': 'OK',
    'نعم': 'Oui',
    'لا': 'Non',
    "© 2026 N'dex. جميع الحقوق محفوظة.": "© 2026 N'dex. Tous droits réservés.",
    'صورة المستخدم': 'Photo de profil',
    'نشط الآن': 'Actif maintenant',
    'نسخ البريد الإلكتروني': 'Copier l’adresse e-mail',
    'إخفاء الأداة': 'Masquer le widget'
  };

  const pageTranslations = {
    'سياسة الخصوصية وحماية البيانات الشخصية': ['Privacy Policy and Personal Data Protection', 'Politique de confidentialité et protection des données personnelles'],
    "منصة N'dex Card لبطاقات الأعمال الرقمية الذكية — تاريخ آخر تحديث: 18 يناير 2026": ["N'dex Card smart digital business card platform — Last updated: January 18, 2026", "Plateforme de cartes de visite numériques intelligentes N'dex Card — Dernière mise à jour : 18 janvier 2026"],
    'توضح هذه الوثيقة كيفية جمع بياناتك الشخصية ومعالجتها واستخدامها عند تعاملك مع منصة (يُشار إليها فيما بعد بـ "نحن" أو "المنصة") المعروفة باسم': ['This document explains how we collect, process, and use your personal data when you interact with the platform (referred to below as “we” or “the platform”), known as', 'Ce document explique comment nous recueillons, traitons et utilisons vos données personnelles lorsque vous interagissez avec la plateforme (désignée ci-après par « nous » ou « la plateforme »), connue sous le nom de'],
    '(يُشار إليها أيضًا بـ "الخدمة" أو "التطبيق"). ننصح بقراءة هذه السياسة بعناية قبل استخدام أي من خدماتنا، سواء كنت تُنشئ بطاقة رقمية شخصية مرتبطة بتقنية NFC، أو تتصفح المعرض الرقمي، أو تتعامل معنا كتاجر أو مستقل يعرض منتجاته عبر المنصة.': ['(also referred to as “the service” or “the application”). Please read this policy carefully before using any of our services, whether you create a personal digital card linked to NFC technology, browse the digital gallery, or use the platform as a merchant or freelancer offering products.', '(également désignée par « le service » ou « l’application »). Veuillez lire attentivement cette politique avant d’utiliser nos services, que vous créiez une carte numérique personnelle liée à la technologie NFC, parcouriez la galerie numérique ou utilisiez la plateforme en tant que commerçant ou indépendant proposant des produits.'],
    '1. مقدمة وتعريفات أساسية': ['1. Introduction and key definitions', '1. Introduction et définitions essentielles'],
    'تلتزم منصة N\'dex Card بحماية خصوصية مستخدميها وفق أعلى معايير الأمان الرقمي المتعارف عليها:': ["N'dex Card is committed to protecting its users’ privacy in accordance with recognized digital security standards:", "N'dex Card s’engage à protéger la vie privée de ses utilisateurs conformément aux normes reconnues de sécurité numérique :"],
    'المنصة / الخدمة:': ['Platform / Service:', 'Plateforme / Service :'],
    'يُقصد بها موقع N\'dex Card وتطبيقاته الإلكترونية بجميع أقسامها (بما في ذلك واجهات إنشاء البطاقات، لوحات التحكم الخاصة بالمستخدمين، والمعرض الرقمي التفاعلي).': ["The N'dex Card website and all its online applications and sections, including card creation interfaces, user dashboards, and the interactive digital gallery.", "Le site N'dex Card et l’ensemble de ses applications et rubriques en ligne, notamment les interfaces de création de cartes, les tableaux de bord utilisateurs et la galerie numérique interactive."],
    'المستخدم:': ['User:', 'Utilisateur :'],
    'أي شخص يقوم بإنشاء حساب أو تصفح المنصة أو استخدام أي من خدماتها.': ['Anyone who creates an account, browses the platform, or uses any of its services.', 'Toute personne qui crée un compte, consulte la plateforme ou utilise l’un de ses services.'],
    'البيانات الشخصية:': ['Personal data:', 'Données personnelles :'],
    'أي معلومة تتيح التعرف على هوية المستخدم بشكل مباشر أو غير مباشر عبر أي وسيلة رقمية.': ['Any information that can directly or indirectly identify a user through digital means.', 'Toute information permettant d’identifier directement ou indirectement un utilisateur par un moyen numérique.'],
    'بطاقة NFC:': ['NFC card:', 'Carte NFC :'],
    'بطاقة ذكية تحتوي على شريحة اتصال قريب المدى تتيح مشاركة البيانات الرقمية الموجودة على المنصة عبر التقريب من الهاتف.': ['A smart card containing a near-field communication chip that shares digital data on the platform when tapped with a phone.', 'Une carte intelligente dotée d’une puce de communication en champ proche qui permet de partager les données numériques de la plateforme en l’approchant d’un téléphone.'],
    '2. طبيعة عملنا ونوع البيانات التي نجمعها': ['2. How we operate and the data we collect', '2. Notre activité et les données que nous recueillons'],
    'تقوم منصة N\'dex Card على مبدأ "الربط الذكي بين البيانات"، حيث يختلف نوع البيانات المجمّعة باختلاف طريقة استخدامك للمنصة:': ["N'dex Card is built around the “smart connection of data”; the types of data collected depend on how you use the platform:", "N'dex Card repose sur le principe de la « mise en relation intelligente des données » ; les données recueillies varient selon votre utilisation de la plateforme :"],
    'أ. بيانات الحساب الشخصي (عبر نظام تسجيل الدخول Firebase Auth)': ['A. Personal account data (through Firebase Auth)', 'A. Données du compte personnel (via Firebase Auth)'],
    'التسجيل المباشر:': ['Direct registration:', 'Inscription directe :'],
    'نجمع الاسم الكامل، البريد الإلكتروني، وكلمة المرور المشفّرة عند إنشاء حساب جديد.': ['When you create an account, we collect your full name, email address, and encrypted password.', 'Lors de la création d’un compte, nous recueillons votre nom complet, votre adresse e-mail et votre mot de passe chiffré.'],
    'التسجيل عبر مزود خارجي (OAuth):': ['Registration through an external provider (OAuth):', 'Inscription via un fournisseur externe (OAuth) :'],
    'عند اختيار تسجيل الدخول عبر (Google) أو (GitHub)، نحصل فقط على الاسم والبريد الإلكتروني والصورة الرمزية المرتبطة بحسابك لدى ذلك المزود، دون الاطلاع على كلمة مرورك الخاصة به.': ['If you sign in with Google or GitHub, we receive only the name, email address, and profile image associated with your account there. We do not access that provider’s password.', 'Si vous vous connectez avec Google ou GitHub, nous recevons uniquement le nom, l’adresse e-mail et la photo de profil associés à votre compte auprès de ce fournisseur. Nous n’accédons pas à son mot de passe.'],
    'ب. بيانات إنشاء وبيع البطاقات الرقمية (Sell Card & Dashboards)': ['B. Digital card creation and sales data (Sell Card & Dashboards)', 'B. Données de création et de vente de cartes numériques (Sell Card & Dashboards)'],
    'عند استخدامك لأدوات إنشاء البطاقات الرقمية أو لوحات التحكم الخاصة بالبيع، نجمع:': ['When you use digital card creation tools or sales dashboards, we collect:', 'Lorsque vous utilisez les outils de création de cartes numériques ou les tableaux de bord de vente, nous recueillons :'],
    'بيانات التصميم مثل الألوان والشعارات والحقول النصية التي تُدخلها.': ['Design data, such as colors, logos, and text fields you enter.', 'Les données de conception, telles que les couleurs, les logos et les champs de texte que vous renseignez.'],
    'بيانات وسائل التواصل الاجتماعي والروابط الخارجية التي تُضيفها.': ['Social media details and external links you add.', 'Les informations de réseaux sociaux et les liens externes que vous ajoutez.'],
    'سجلات المعاملات المالية (بما في ذلك تاريخ الطلب وحالة الدفع دون تخزين بيانات البطاقة البنكية).': ['Transaction records, including order date and payment status; bank card details are not stored.', 'Les registres de transactions, notamment la date de commande et le statut du paiement ; les coordonnées bancaires ne sont pas conservées.'],
    'بيانات الإحصائيات الخاصة بعدد مرات مشاهدة البطاقة وعدد النقرات على الروابط.': ['Analytics on card views and link clicks.', 'Les statistiques relatives aux consultations de la carte et aux clics sur les liens.'],
    'ج. بيانات المعرض والاستعراض ثلاثي الأبعاد (عرض 3D تفاعلي للنماذج)': ['C. Gallery and 3D browsing data (interactive 3D model display)', 'C. Données de la galerie et de la navigation 3D (affichage interactif des modèles en 3D)'],
    'المعرض ثلاثي الأبعاد (Gallery 3D):': ['3D gallery (Gallery 3D):', 'Galerie 3D (Gallery 3D) :'],
    'نستخدم بيانات تصفّح مجهولة الهوية لعرض النماذج عبر أداة (Model Viewer)، ولا نقوم بحفظ أي نموذج رقمي يخص طرفًا آخر (حماية النماذج من النسخ عبر أدوات المطورين DevTools أو لقطة الشاشة).': ['We use anonymous browsing data to display models with Model Viewer. We do not save another party’s digital models; safeguards are used to deter copying through developer tools or screenshots.', 'Nous utilisons des données de navigation anonymisées pour afficher les modèles avec Model Viewer. Nous n’enregistrons aucun modèle numérique appartenant à un tiers et mettons en place des mesures pour décourager leur copie via les outils de développement ou des captures d’écran.'],
    'بيانات التجار والمستقلين (Merchants & Freelancers):': ['Merchant and freelancer data (Merchants & Freelancers):', 'Données des commerçants et indépendants (Merchants & Freelancers) :'],
    'نجمع بيانات النشاط التجاري ومعلومات التواصل الخاصة بالتجار والمستقلين المسجّلين على المنصة.': ['We collect business details and contact information from merchants and freelancers registered on the platform.', 'Nous recueillons les informations commerciales et coordonnées des commerçants et indépendants inscrits sur la plateforme.'],
    '3. جدول تفصيلي لأنواع البيانات المجمّعة': ['3. Detailed table of data collected', '3. Tableau détaillé des données recueillies'],
    'حرصًا منا على الشفافية الكاملة وفق المعايير الدولية، نعرض في الجدول التالي أهم أنواع البيانات وأغراض جمعها:': ['To ensure transparency in line with international standards, the table below lists the main data types and purposes for collection:', 'Afin d’assurer une transparence conforme aux normes internationales, le tableau ci-dessous présente les principales catégories de données et leurs finalités :'],
    'نوع البيانات': ['Data type', 'Type de données'],
    'الغرض من الجمع': ['Purpose of collection', 'Finalité de la collecte'],
    'مدة الاحتفاظ': ['Retention period', 'Durée de conservation'],
    'بيانات التعريف الشخصي': ['Personal identification data', 'Données d’identification personnelle'],
    'إنشاء الحساب الشخصي (تسجيل الدخول)': ['Personal account creation (sign-in)', 'Création du compte personnel (connexion)'],
    'طوال مدة نشاط الحساب لدى المنصة': ['For as long as the account remains active on the platform', 'Pendant toute la durée d’activité du compte sur la plateforme'],
    'بيانات البطاقة الرقمية': ['Digital card data', 'Données de la carte numérique'],
    'عرض البطاقة الرقمية وربطها بتقنية NFC': ['Displaying the digital card and linking it to NFC technology', 'Affichage de la carte numérique et liaison à la technologie NFC'],
    'حتى طلب الحذف من قِبل المستخدم': ['Until deletion is requested by the user', 'Jusqu’à ce que l’utilisateur en demande la suppression'],
    'معلومات الاستخدام وسجلات الدخول': ['Usage information and sign-in records', 'Informations d’utilisation et journaux de connexion'],
    'تحسين الأداء وحماية الحساب من الاستخدام غير المصرّح به': ['Improving performance and protecting accounts from unauthorized use', 'Amélioration des performances et protection du compte contre tout usage non autorisé'],
    'مدة محدودة وفق سياسة الاحتفاظ بالسجلات': ['For a limited period under our records retention policy', 'Pendant une durée limitée, conformément à notre politique de conservation des journaux'],
    '4. كيف نجمع بياناتك': ['4. How we collect your data', '4. Comment nous recueillons vos données'],
    'تعتمد منصتنا على عدة وسائل تقنية لجمع البيانات بشكل آمن ومتوافق مع المعايير المعمول بها:': ['Our platform uses several technical methods to collect data securely and in accordance with applicable standards:', 'Notre plateforme utilise plusieurs moyens techniques pour recueillir les données de manière sécurisée et conformément aux normes applicables :'],
    'البيانات التي تُدخلها مباشرة عند إنشاء حسابك عبر خدمة Firebase الخاصة بنا.': ['Data you enter directly when creating your account through our Firebase service.', 'Les données que vous saisissez directement lors de la création de votre compte via notre service Firebase.'],
    'البيانات التي تنتج تلقائيًا عند تصفّح البطاقات الرقمية أو تقريب هاتفك من بطاقة NFC مرتبطة بالمنصة.': ['Data generated automatically when you browse digital cards or tap your phone on an NFC card linked to the platform.', 'Les données générées automatiquement lorsque vous consultez des cartes numériques ou approchez votre téléphone d’une carte NFC liée à la plateforme.'],
    'بيانات التصفح العامة عبر ملفات تعريف الارتباط أو التخزين المحلي بهدف تحسين تجربة الاستخدام.': ['General browsing data through cookies or local storage to improve your experience.', 'Les données générales de navigation via les cookies ou le stockage local afin d’améliorer votre expérience.'],
    'بيانات تحليلية مجهولة الهوية تتعلق بأداء صفحات المعرض ومعدل الحماية من النسخ عند اكتشاف محاولة نسخ غير مصرّح بها للنماذج أو الصور.': ['Anonymous analytics about gallery performance and copy protection when an unauthorized attempt to copy models or images is detected.', 'Des données analytiques anonymisées sur les performances de la galerie et la protection contre la copie lorsqu’une tentative non autorisée de copie de modèles ou d’images est détectée.'],
    '5. مشاركة بياناتك مع أطراف ثالثة': ['5. Sharing your data with third parties', '5. Partage de vos données avec des tiers'],
    'لا تقوم منصة N\'dex Card ببيع بياناتك الشخصية لأي طرف ثالث تحت أي ظرف. غير أنه قد يتم مشاركة بعض البيانات التقنية الضرورية مع الجهات التالية حصرًا:': ["N'dex Card never sells your personal data to third parties. Some necessary technical data may, however, be shared exclusively with the following parties:", "N'dex Card ne vend jamais vos données personnelles à des tiers. Certaines données techniques nécessaires peuvent toutefois être partagées exclusivement avec les parties suivantes :"],
    'خدمات Google (عبر Firebase الخاصة بنا):': ['Google services (through our Firebase services):', 'Services Google (via nos services Firebase) :'],
    'لأغراض المصادقة الآمنة وتخزين بيانات الحساب وفق سياسات خصوصية Google المعتمدة.': ['For secure authentication and account data storage under Google’s applicable privacy policies.', 'Pour l’authentification sécurisée et le stockage des données du compte, conformément aux politiques de confidentialité de Google.'],
    'التجار والمستقلون (مستخدمو المنصة):': ['Merchants and freelancers (platform users):', 'Commerçants et indépendants (utilisateurs de la plateforme) :'],
    'عند تصفّحك لصفحة "N\'dex Card" الخاصة بتاجر أو مستقل معيّن، تظهر بياناتك التي تُشاركها معهم (مثل رسالة أو طلب تواصل) لهذا الطرف فقط ضمن حدود التفاعل الذي بدأته أنت.': ['When you visit a merchant’s or freelancer’s N’dex Card page, only the information you choose to share (such as a message or contact request) is visible to that party, within the interaction you initiated.', 'Lorsque vous consultez la page N’dex Card d’un commerçant ou d’un indépendant, seules les informations que vous choisissez de partager (comme un message ou une demande de contact) sont visibles par cette personne, dans le cadre de l’échange que vous avez initié.'],
    '6. أمان بياناتك': ['6. Data security', '6. Sécurité de vos données'],
    'نتّخذ إجراءات تقنية وتنظيمية معقولة لحماية بياناتك من الوصول غير المصرّح به أو التعديل أو الإفصاح غير المشروع أو الإتلاف. مع ذلك، لا يمكن ضمان أمان مطلق لأي وسيلة نقل بيانات عبر الإنترنت، لذا ننصح المستخدم دائمًا باستخدام كلمة مرور قوية وعدم مشاركتها مع أي طرف آخر.': ['We take reasonable technical and organizational measures to protect your data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmitting data over the internet can be guaranteed completely secure. We therefore recommend using a strong password and never sharing it.', 'Nous prenons des mesures techniques et organisationnelles raisonnables pour protéger vos données contre tout accès, toute modification, divulgation ou destruction non autorisés. Toutefois, aucune transmission de données sur Internet ne peut être totalement garantie. Nous vous recommandons donc d’utiliser un mot de passe robuste et de ne le communiquer à personne.'],
    '7. حماية المحتوى ومنع النسخ غير المصرّح به': ['7. Content protection and prevention of unauthorized copying', '7. Protection du contenu et prévention des copies non autorisées'],
    'حفاظًا على حقوق المستخدمين في محتواهم الرقمي المعروض عبر المنصة، نطبّق الإجراءات التالية:': ['To protect users’ rights to the digital content displayed on the platform, we apply the following measures:', 'Afin de protéger les droits des utilisateurs sur le contenu numérique affiché sur la plateforme, nous appliquons les mesures suivantes :'],
    'تشفير جميع عمليات نقل البيانات عبر بروتوكول HTTPS لحمايتها من الاعتراض غير المصرّح به.': ['All data transfers are encrypted using HTTPS to protect them from unauthorized interception.', 'Tous les transferts de données sont chiffrés via HTTPS afin de les protéger contre toute interception non autorisée.'],
    'تعطيل قائمة النقر بالزر الأيمن وتقييد استخدام لقطة الشاشة على صفحات المعرض الحساسة لحماية النماذج والصور المعروضة.': ['Right-click menus are disabled and screenshot use is restricted on sensitive gallery pages to protect displayed models and images.', 'Le menu contextuel est désactivé et l’usage des captures d’écran est limité sur les pages sensibles de la galerie afin de protéger les modèles et images affichés.'],
    'مراقبة الأنشطة المشبوهة التي قد تشير إلى محاولات نسخ أو استخراج غير مصرّح بها للمحتوى.': ['We monitor suspicious activity that may indicate unauthorized copying or extraction of content.', 'Nous surveillons les activités suspectes pouvant indiquer une tentative non autorisée de copie ou d’extraction de contenu.'],
    '8. مدة الاحتفاظ بالبيانات': ['8. Data retention period', '8. Durée de conservation des données'],
    'نحتفظ ببياناتك الشخصية طوال مدة استمرار حسابك نشطًا على المنصة. وفي حال طلب المستخدم حذف حسابه، تُحذف بياناته الشخصية خلال مدة أقصاها 30 يومًا من تاريخ تقديم الطلب، باستثناء ما يقتضي الاحتفاظ به لأغراض قانونية أو محاسبية.': ['We retain your personal data while your account remains active. If you request account deletion, your personal data will be deleted within 30 days of the request, except where retention is required for legal or accounting purposes.', 'Nous conservons vos données personnelles tant que votre compte reste actif. Si vous demandez la suppression de votre compte, vos données personnelles seront supprimées dans un délai maximal de 30 jours, sauf si leur conservation est requise à des fins légales ou comptables.'],
    '9. حقوق المستخدم فيما يخص بياناته الشخصية': ['9. Your rights regarding personal data', '9. Vos droits concernant vos données personnelles'],
    'يتمتع كل مستخدم لمنصة N\'dex Card بمجموعة من الحقوق الأساسية، وهي:': ["Every N'dex Card user has the following fundamental rights:", "Chaque utilisateur de N'dex Card dispose des droits fondamentaux suivants :"],
    'حق الوصول والاطلاع:': ['Right of access:', 'Droit d’accès :'],
    'يحق لك طلب نسخة من بياناتك الشخصية المخزّنة لدينا في أي وقت.': ['You may request a copy of the personal data we hold about you at any time.', 'Vous pouvez demander à tout moment une copie des données personnelles que nous détenons à votre sujet.'],
    'حق التصحيح والتعديل:': ['Right to rectification:', 'Droit de rectification :'],
    'يمكنك تحديث بياناتك أو تصحيحها في أي وقت (مثل تعديل بيانات بطاقتك الرقمية أو معلومات حسابك).': ['You may update or correct your data at any time, including your digital card or account information.', 'Vous pouvez mettre à jour ou rectifier vos données à tout moment, notamment les informations de votre carte numérique ou de votre compte.'],
    'حق الحذف:': ['Right to erasure:', 'Droit à l’effacement :'],
    'يحق لك طلب حذف حسابك وجميع بياناتك الشخصية المرتبطة به.': ['You may request deletion of your account and all personal data associated with it.', 'Vous pouvez demander la suppression de votre compte et de toutes les données personnelles qui lui sont associées.'],
    'حق سحب الموافقة:': ['Right to withdraw consent:', 'Droit de retirer votre consentement :'],
    'يمكنك في أي وقت إلغاء ربط حسابك بمزوّدي الدخول الخارجيين مثل Google أو GitHub.': ['You may unlink your account from external sign-in providers such as Google or GitHub at any time.', 'Vous pouvez à tout moment dissocier votre compte des fournisseurs de connexion externes tels que Google ou GitHub.'],
    '10. ملفات تعريف الارتباط (Cookies) والتخزين المحلي': ['10. Cookies and local storage', '10. Cookies et stockage local'],
    'تستخدم منصتنا ملفات تعريف الارتباط الأساسية والتخزين المحلي في المتصفح لتحسين تجربة الاستخدام دون الحاجة لتسجيل الدخول المتكرر. لا نستخدم ملفات تعريف ارتباط خاصة بالإعلانات الموجّهة، ويمكنك في أي وقت مسح هذه الملفات من إعدادات متصفحك.': ['We use essential cookies and browser local storage to improve your experience and avoid repeated sign-ins. We do not use cookies for targeted advertising. You can clear these files at any time in your browser settings.', 'Nous utilisons des cookies essentiels et le stockage local du navigateur pour améliorer votre expérience et éviter les connexions répétées. Nous n’utilisons pas de cookies à des fins de publicité ciblée. Vous pouvez les supprimer à tout moment dans les paramètres de votre navigateur.'],
    '11. خصوصية الأطفال': ['11. Children’s privacy', '11. Vie privée des enfants'],
    'خدماتنا غير موجّهة للأطفال دون سن 13 عامًا. وفي حال علمنا بأننا جمعنا بيانات شخصية عن قاصر دون موافقة ولي الأمر، سنقوم باتخاذ الإجراءات اللازمة لحذف تلك البيانات فورًا.': ['Our services are not intended for children under 13. If we learn that we have collected a minor’s personal data without a parent or guardian’s consent, we will take the necessary steps to delete it promptly.', 'Nos services ne s’adressent pas aux enfants de moins de 13 ans. Si nous apprenons avoir recueilli les données personnelles d’un mineur sans le consentement de son parent ou tuteur, nous prendrons les mesures nécessaires pour les supprimer rapidement.'],
    '12. التعديلات على هذه السياسة': ['12. Changes to this policy', '12. Modifications de cette politique'],
    'بالحق في تعديل بنود هذه السياسة في أي وقت لمواكبة التطورات التقنية أو القانونية. وفي حال إجراء أي تعديل جوهري، سنقوم بإخطار المستخدمين المسجّلين، ويُعدّ استمرارك في استخدام الخدمة موافقة ضمنية على البنود المحدّثة.': ['reserves the right to amend this policy at any time to reflect legal or technological developments. We will notify registered users of any material changes. Continued use of the service constitutes acceptance of the updated terms.', 'se réserve le droit de modifier cette politique à tout moment pour tenir compte des évolutions juridiques ou technologiques. Nous informerons les utilisateurs inscrits de toute modification importante. La poursuite de l’utilisation du service vaut acceptation des conditions mises à jour.'],
    '13. التواصل والاستفسارات': ['13. Contact and inquiries', '13. Contact et demandes de renseignements'],
    'لأي استفسار يتعلق بهذه السياسة أو بكيفية تعاملنا مع بياناتك الشخصية، يمكنك التواصل مع فريق الدعم عبر وسائل الاتصال الموضحة أدناه:': ['For questions about this policy or how we handle your personal data, contact our support team using the details below:', 'Pour toute question concernant cette politique ou le traitement de vos données personnelles, contactez notre équipe d’assistance à l’aide des coordonnées ci-dessous :'],
    'راسلنا عبر البريد الإلكتروني': ['Email us', 'Écrivez-nous'],
    'اتصل بنا مباشرة': ['Call us directly', 'Appelez-nous directement'],
    'تواصل عبر واتساب': ['Contact us on WhatsApp', 'Contactez-nous sur WhatsApp'],
    'صفحة اتصل بنا': ['Contact page', 'Page de contact'],
    'عن N\'dex Card': ['About N’dex Card', 'À propos de N’dex Card'],
    'منصة بطاقات الأعمال الرقمية الذكية التي تربط هويتك المهنية بتقنية NFC وأكواد QR بأمان وسهولة.': ['A smart digital business card platform that securely and easily connects your professional identity with NFC and QR codes.', 'Une plateforme de cartes de visite numériques intelligentes qui relie votre identité professionnelle au NFC et aux codes QR, en toute sécurité et simplicité.'],
    'روابط سريعة': ['Quick links', 'Liens rapides'],
    'الشروط والأحكام': ['Terms and Conditions', 'Conditions générales'],
    'وسائل التواصل': ['Contact details', 'Coordonnées'],
    'ملاحظة ختامية': ['Closing note', 'Note finale'],
    'نشكرك على ثقتك بمنصة N\'dex Card، ونؤكد التزامنا بحماية بياناتك وخصوصيتك في كل خطوة.': ["Thank you for trusting N'dex Card. We remain committed to protecting your data and privacy at every step.", "Nous vous remercions de faire confiance à N'dex Card et réaffirmons notre engagement à protéger vos données et votre vie privée à chaque étape."],
    'N\'dex Card © 2026 — جميع الحقوق محفوظة — سياسة الخصوصية قابلة للتحديث دون إشعار مسبق': ["N'dex Card © 2026 — All rights reserved — This Privacy Policy may be updated without prior notice", "N'dex Card © 2026 — Tous droits réservés — La présente politique de confidentialité peut être mise à jour sans préavis"],
    'الشروط والأحكام الملزمة': ['Binding Terms and Conditions', 'Conditions générales contraignantes'],
    "منصة N'dex Card لبطاقات الأعمال الذكية والخدمات الرقمية • تاريخ النفاذ: 18 يونيو 2026": ["N'dex Card smart business cards and digital services platform • Effective date: June 18, 2026", "Plateforme de cartes de visite intelligentes et de services numériques N'dex Card • Date d’entrée en vigueur : 18 juin 2026"],
    'إشعار قانوني ملزم:': ['Binding legal notice:', 'Avis juridique contraignant :'],
    'بالدخول إلى موقع N\'dex Card واستخدام خدماته، فإنك توافق بموجب هذا على الالتزام الكامل بشروط وأحكام الاستخدام الموضحة أدناه. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام المنصة فوراً. تحتفظ منصة N\'dex Card بالحق في تعديل هذه الشروط في أي وقت دون إشعار مسبق.': ["By accessing the N'dex Card website and using its services, you agree to be bound by the terms and conditions below. If you do not agree to any of these terms, please stop using the platform immediately. N'dex Card reserves the right to change these terms at any time without prior notice.", "En accédant au site N'dex Card et en utilisant ses services, vous acceptez d’être entièrement lié par les conditions d’utilisation ci-dessous. Si vous n’acceptez pas l’une de ces conditions, veuillez cesser immédiatement d’utiliser la plateforme. N'dex Card se réserve le droit de modifier ces conditions à tout moment et sans préavis."],
    '1. تعريف الخدمات والمنصة': ['1. Services and platform definitions', '1. Définition des services et de la plateforme'],
    'منصة N\'dex Card توفر خدمات إنشاء وإدارة بطاقات أعمال رقمية ذكية باستخدام تقنيات حديثة مثل NFC والمعرض ثلاثي الأبعاد. تشمل الخدمات:': ["N'dex Card provides services for creating and managing smart digital business cards using technologies such as NFC and a 3D gallery. Services include:", "N'dex Card propose des services de création et de gestion de cartes de visite numériques intelligentes reposant sur des technologies telles que le NFC et une galerie 3D. Ces services comprennent :"],
    'إنشاء حسابات مستخدمين وإدارتها عبر نظام Firebase الآمن.': ['Creating and managing user accounts through the secure Firebase system.', 'La création et la gestion de comptes utilisateur via le système sécurisé Firebase.'],
    'تصميم وتخصيص بطاقات أعمال رقمية متقدمة.': ['Designing and customizing advanced digital business cards.', 'La conception et la personnalisation de cartes de visite numériques avancées.'],
    'توفير معرض نماذج ثلاثي الأبعاد للبطاقات المصممة.': ['Providing a 3D model gallery for designed cards.', 'La mise à disposition d’une galerie 3D de modèles de cartes.'],
    'ربط البطاقات المادية (NFC) بالملفات الرقمية.': ['Linking physical NFC cards to digital profiles.', 'La liaison de cartes NFC physiques aux profils numériques.'],
    'قوائم المستقلين والتجار مع نظام التصنيفات والتقييمات.': ['Directories of freelancers and merchants with categories and ratings.', 'Des annuaires de travailleurs indépendants et de commerçants avec un système de catégories et d’évaluations.'],
    '2. شروط الاستخدام والالتزامات الأساسية': ['2. Terms of use and key obligations', '2. Conditions d’utilisation et obligations essentielles'],
    'أ. الحقوق والمسؤوليات': ['A. Rights and responsibilities', 'A. Droits et responsabilités'],
    'أنت توافق على:': ['You agree to:', 'Vous vous engagez à :'],
    'استخدام المنصة فقط للأغراض القانونية والمشروعة.': ['Use the platform only for lawful and legitimate purposes.', 'Utiliser la plateforme uniquement à des fins légales et légitimes.'],
    'عدم الانخراط في أي نشاط ينتهك القوانين المحلية أو الدولية.': ['Not engage in any activity that violates local or international law.', 'Ne participer à aucune activité enfreignant les lois locales ou internationales.'],
    'عدم محاولة الوصول غير المصرح به إلى أنظمة المنصة أو بيانات المستخدمين الآخرين.': ['Not attempt to gain unauthorized access to the platform’s systems or other users’ data.', 'Ne pas tenter d’accéder sans autorisation aux systèmes de la plateforme ou aux données d’autres utilisateurs.'],
    'حماية سرية بيانات حسابك وعدم مشاركتها مع أطراف ثالثة.': ['Keep your account credentials confidential and not share them with third parties.', 'Préserver la confidentialité des données de votre compte et ne pas les communiquer à des tiers.'],
    'تحمل المسؤولية الكاملة عن جميع الأنشطة التي تتم تحت حسابك.': ['Accept full responsibility for all activity carried out through your account.', 'Assumer l’entière responsabilité de toute activité réalisée depuis votre compte.'],
    'ب. حظر الأنشطة': ['B. Prohibited activities', 'B. Activités interdites'],
    'يُحظر بشدة:': ['The following are strictly prohibited:', 'Il est strictement interdit de :'],
    'نشر محتوى مسيء أو مخالف للآداب العامة في البطاقات والملفات الشخصية.': ['Post offensive or indecent content on cards or profiles.', 'Publier des contenus offensants ou contraires aux bonnes mœurs sur les cartes et profils.'],
    'استخدام المنصة لأغراض الاحتيال أو النصب أو الابتزاز.': ['Use the platform for fraud, scams, or blackmail.', 'Utiliser la plateforme à des fins de fraude, d’escroquerie ou de chantage.'],
    'نسخ أو إعادة توزيع محتوى المنصة بدون تصريح صريح.': ['Copy or redistribute platform content without express permission.', 'Copier ou redistribuer le contenu de la plateforme sans autorisation expresse.'],
    'محاولة اختراق الأمان أو استغلال الثغرات البرمجية.': ['Attempt to breach security or exploit software vulnerabilities.', 'Tenter de compromettre la sécurité ou d’exploiter des vulnérabilités logicielles.'],
    'استخدام أدوات أو برامج تلقائية للوصول غير المصرح به إلى المنصة.': ['Use automated tools or software to access the platform without authorization.', 'Utiliser des outils ou logiciels automatisés pour accéder à la plateforme sans autorisation.'],
    '3. الملكية الفكرية وحقوق الاستخدام': ['3. Intellectual property and usage rights', '3. Propriété intellectuelle et droits d’utilisation'],
    'جميع المحتوى المتوفر على منصة N\'dex Card، بما في ذلك التصميمات والأيقونات والنصوص والصور والعناصر البرمجية، محمي بحقوق الملكية الفكرية. أنت لا تمتلك هذه الحقوق وتحصل فقط على ترخيص محدود لاستخدامها وفقاً لهذه الشروط.': ["All content on N'dex Card, including designs, icons, text, images, and software elements, is protected by intellectual property rights. You do not own these rights and receive only a limited license to use the content under these terms.", "L’ensemble des contenus de N'dex Card, notamment les créations, icônes, textes, images et éléments logiciels, est protégé par des droits de propriété intellectuelle. Vous ne détenez pas ces droits et bénéficiez uniquement d’une licence limitée d’utilisation conformément aux présentes conditions."],
    'المحتوى الذي تنشره أنت على المنصة (النص، الصور، الروابط) يظل ملكاً لك، لكنك تمنح منصة N\'dex Card حقاً غير حصري في استخدامه وعرضه وتوزيعه لتقديم الخدمات.': ["Content you post on the platform (text, images, and links) remains yours. You grant N'dex Card a non-exclusive right to use, display, and distribute it as needed to provide the services.", "Le contenu que vous publiez sur la plateforme (textes, images et liens) reste votre propriété. Vous accordez à N'dex Card un droit non exclusif de l’utiliser, de l’afficher et de le distribuer pour fournir les services."],
    '4. القيود والتحفظات على الضمانات': ['4. Limitations and warranty disclaimers', '4. Limites et exclusions de garantie'],
    'يتم توفير المنصة "كما هي" و"كما هو متاح" بدون ضمانات من أي نوع. نحن لا نضمن:': ['The platform is provided “as is” and “as available,” without warranties of any kind. We do not guarantee:', 'La plateforme est fournie « en l’état » et « selon disponibilité », sans garantie d’aucune sorte. Nous ne garantissons pas :'],
    'توفر المنصة بدون انقطاع أو خلو من الأخطاء.': ['Uninterrupted or error-free platform availability.', 'La disponibilité ininterrompue de la plateforme ni l’absence d’erreurs.'],
    'سلامة البيانات من الفقدان أو التضرر غير المتوقع.': ['That data will be protected from loss or unexpected damage.', 'La protection des données contre toute perte ou détérioration imprévue.'],
    'دقة المعلومات المعروضة على المنصة.': ['The accuracy of information displayed on the platform.', 'L’exactitude des informations affichées sur la plateforme.'],
    'توافق المنصة مع جميع الأجهزة والمتصفحات.': ['Compatibility with all devices and browsers.', 'La compatibilité avec tous les appareils et navigateurs.'],
    '5. تحديد المسؤولية والتعويضات': ['5. Limitation of liability and indemnification', '5. Limitation de responsabilité et indemnisation'],
    'لا تتحمل منصة N\'dex Card مسؤولية عن:': ["N'dex Card is not liable for:", "N'dex Card décline toute responsabilité concernant :"],
    'الأضرار المباشرة أو غير المباشرة الناجمة عن استخدام أو عدم القدرة على استخدام المنصة.': ['Direct or indirect damages resulting from use of, or inability to use, the platform.', 'Les dommages directs ou indirects résultant de l’utilisation ou de l’impossibilité d’utiliser la plateforme.'],
    'فقدان البيانات أو الملفات الناتجة عن أعطال تقنية أو سلوك المستخدم.': ['Loss of data or files caused by technical failures or user actions.', 'La perte de données ou de fichiers due à des défaillances techniques ou au comportement de l’utilisateur.'],
    'الأضرار التي تلحق بأجهزتك أو اتصالاتك الإلكترونية.': ['Damage to your devices or electronic communications.', 'Les dommages causés à vos appareils ou à vos communications électroniques.'],
    'تأخير أو قطع الخدمات بسبب عوامل خارج سيطرتنا.': ['Service delays or interruptions caused by factors beyond our control.', 'Les retards ou interruptions de service dus à des facteurs indépendants de notre volonté.'],
    '6. نهاية الخدمات وحذف الحسابات': ['6. Termination of services and account deletion', '6. Fin des services et suppression des comptes'],
    'تحتفظ منصة N\'dex Card بالحق في:': ["N'dex Card reserves the right to:", "N'dex Card se réserve le droit de :"],
    'إيقاف أو حذف حسابك إذا انتهكت هذه الشروط أو القوانين المعمول بها.': ['Suspend or delete your account if you breach these terms or applicable laws.', 'Suspendre ou supprimer votre compte si vous enfreignez ces conditions ou les lois applicables.'],
    'حذف المحتوى المخالف للقانون أو المسيء دون إشعار مسبق.': ['Remove unlawful or offensive content without prior notice.', 'Supprimer sans préavis tout contenu illégal ou offensant.'],
    'إيقاف الخدمات مؤقتاً للصيانة أو التطوير التقني.': ['Temporarily suspend services for maintenance or technical development.', 'Suspendre temporairement les services pour maintenance ou évolution technique.'],
    'عند حذف حسابك، سيتم حذف بيانات البطاقات والملفات الشخصية وفقاً لسياسة الخصوصية.': ['When your account is deleted, card and profile data will be deleted in accordance with the Privacy Policy.', 'Lors de la suppression de votre compte, les données des cartes et des profils seront supprimées conformément à la politique de confidentialité.'],
    '7. الدفع والفواتير': ['7. Payments and billing', '7. Paiements et facturation'],
    'قد توفر منصة N\'dex Card خدمات مدفوعة في المستقبل. في حالة توفرها:': ["N'dex Card may offer paid services in the future. If so:", "N'dex Card pourra proposer des services payants à l’avenir. Le cas échéant :"],
    'أنت توافق على دفع الرسوم المذكورة قبل الوصول إلى الخدمات المدفوعة.': ['You agree to pay the stated fees before accessing paid services.', 'Vous acceptez de régler les frais indiqués avant d’accéder aux services payants.'],
    'جميع الأسعار نهائية وغير قابلة للاسترجاع إلا في الحالات المحددة.': ['All prices are final and non-refundable except in the specified cases.', 'Tous les prix sont définitifs et non remboursables, sauf dans les cas prévus.'],
    'تحتفظ المنصة بالحق في تغيير الأسعار مع إشعار سابق.': ['The platform reserves the right to change prices with prior notice.', 'La plateforme se réserve le droit de modifier les prix moyennant un préavis.'],
    'أنت مسؤول عن جميع الضرائب المرتبطة بالدفع.': ['You are responsible for all taxes associated with payment.', 'Vous êtes responsable de toutes les taxes liées au paiement.'],
    '8. سياسة الاسترجاع والالتزامات': ['8. Refund policy and obligations', '8. Politique de remboursement et obligations'],
    'الخدمات الرقمية بطبيعتها غير قابلة للاسترجاع. لا يمكن استرجاع المبالغ المدفوعة إلا في الحالات التالية:': ['Digital services are generally non-refundable. Payments may be refunded only in the following cases:', 'Par nature, les services numériques ne sont pas remboursables. Un remboursement n’est possible que dans les cas suivants :'],
    'خطأ تقني من جانب المنصة أدى إلى عدم توفر الخدمة.': ['A technical error on the platform’s part made the service unavailable.', 'Une erreur technique imputable à la plateforme a rendu le service indisponible.'],
    'عدم توفر الخدمة المطلوبة بعد 7 أيام من الدفع.': ['The requested service remains unavailable seven days after payment.', 'Le service demandé reste indisponible sept jours après le paiement.'],
    'طلب كتابي موثق قبل استخدام الخدمة.': ['A documented written request submitted before the service is used.', 'Une demande écrite et documentée présentée avant l’utilisation du service.'],
    '9. التعديلات على الخدمات والشروط': ['9. Changes to services and terms', '9. Modifications des services et des conditions'],
    'تعديل أو إلغاء الخدمات أو الميزات في أي وقت.': ['Change or discontinue services or features at any time.', 'Modifier ou interrompre les services ou fonctionnalités à tout moment.'],
    'تحديث هذه الشروط دون إشعار مسبق.': ['Update these terms without prior notice.', 'Mettre à jour les présentes conditions sans préavis.'],
    'فرض قيود جديدة على استخدام الخدمات.': ['Impose new restrictions on the use of services.', 'Imposer de nouvelles restrictions à l’utilisation des services.'],
    'استمرارك في استخدام المنصة بعد التعديلات يعني قبولك الكامل للشروط الجديدة.': ['Continuing to use the platform after changes take effect means you fully accept the revised terms.', 'La poursuite de l’utilisation de la plateforme après les modifications vaut acceptation pleine et entière des nouvelles conditions.'],
    '10. السلوك الصحيح والآداب المجتمعية': ['10. Appropriate conduct and community standards', '10. Comportement approprié et règles de vie en communauté'],
    'يتوقع منك الالتزام الكامل بمعايير السلوك الأخلاقي:': ['You are expected to comply fully with ethical standards of conduct:', 'Vous devez respecter pleinement les règles de conduite éthique :'],
    'احترام حقوق وخصوصية المستخدمين الآخرين.': ['Respect the rights and privacy of other users.', 'Respecter les droits et la vie privée des autres utilisateurs.'],
    'عدم نشر محتوى يعتدي على الأديان أو العقائد أو الآراء السياسية.': ['Not post content that attacks religions, beliefs, or political views.', 'Ne pas publier de contenu portant atteinte aux religions, croyances ou opinions politiques.'],
    'تجنب استخدام لغة مسيئة أو تحريضية.': ['Avoid abusive or inflammatory language.', 'Éviter tout langage injurieux ou incitant à la haine.'],
    'الامتثال الكامل للقوانين والأنظمة المحلية والدولية.': ['Comply fully with local and international laws and regulations.', 'Respecter pleinement les lois et règlements locaux et internationaux.'],
    '11. معالجة الشكاوى والنزاعات': ['11. Complaints and disputes', '11. Réclamations et litiges'],
    'في حالة وجود أي نزاع أو شكوى:': ['In the event of a dispute or complaint:', 'En cas de litige ou de réclamation :'],
    'يجب تقديمها كتابياً إلى support@ndexcard.com خلال 30 يوماً من حدوث المشكلة.': ['Submit it in writing to support@ndexcard.com within 30 days of the issue.', 'Adressez-la par écrit à support@ndexcard.com dans les 30 jours suivant le problème.'],
    'سيتم التحقيق في الشكاوى بعدالة وسرية.': ['Complaints will be investigated fairly and confidentially.', 'Les réclamations feront l’objet d’une enquête impartiale et confidentielle.'],
    'سننبهك بنتائج التحقيق خلال 14 يوماً.': ['We will notify you of the investigation outcome within 14 days.', 'Nous vous informerons du résultat de l’enquête dans un délai de 14 jours.'],
    'تخضع جميع النزاعات للقوانين المحلية للدول الموقعة على GDPR.': ['All disputes are subject to the local laws of countries that have adopted the GDPR.', 'Tous les litiges sont soumis aux lois locales des pays ayant adopté le RGPD.'],
    '12. التعاون مع السلطات القانونية': ['12. Cooperation with legal authorities', '12. Coopération avec les autorités judiciaires'],
    'الكشف عن معلومات المستخدم للسلطات القانونية بموجب أوامر قضائية.': ['Disclose user information to legal authorities in response to court orders.', 'Divulguer des informations sur les utilisateurs aux autorités judiciaires en vertu d’ordonnances de justice.'],
    'التعاون مع جهات تنفيذ القانون في التحقيقات الجنائية.': ['Cooperate with law enforcement agencies in criminal investigations.', 'Coopérer avec les services chargés de l’application de la loi dans le cadre d’enquêtes pénales.'],
    'حظر المستخدمين المشتبه بهم في نشاطات غير قانونية.': ['Restrict users suspected of illegal activity.', 'Suspendre les utilisateurs soupçonnés d’activités illégales.'],
    '13. قائمة الاتصال والدعم الفني': ['13. Contact and technical support', '13. Coordonnées et assistance technique'],
    'للحصول على الدعم والمساعدة:': ['For support and assistance:', 'Pour obtenir de l’aide et une assistance :'],
    'البريد الإلكتروني: support@ndexcard.com': ['Email: support@ndexcard.com', 'E-mail : support@ndexcard.com'],
    'الهاتف: +123 456 7890': ['Phone: +123 456 7890', 'Téléphone : +123 456 7890'],
    'وقت الاستجابة المتوقع: 24-48 ساعة عمل': ['Expected response time: 24–48 business hours', 'Délai de réponse estimé : 24 à 48 heures ouvrées'],
    '📧 البريد الإلكتروني': ['📧 Email', '📧 E-mail'],
    '📞 اتصل الآن': ['📞 Call now', '📞 Appelez maintenant'],
    '💬 واتساب': ['💬 WhatsApp', '💬 WhatsApp'],
    '📝 نموذج التواصل': ['📝 Contact form', '📝 Formulaire de contact'],
    'منصة بطاقات الأعمال الذكية التي تحافظ على هويتك الرقمية وتوفر تجربة احترافية متكاملة.': ['A smart business card platform that protects your digital identity and delivers a complete professional experience.', 'Une plateforme de cartes de visite intelligentes qui protège votre identité numérique et offre une expérience professionnelle complète.'],
    'روابط مفيدة': ['Useful links', 'Liens utiles'],
    'سياسة الخصوصية': ['Privacy Policy', 'Politique de confidentialité'],
    'التواصل المباشر': ['Direct contact', 'Contact direct'],
    'الامتثال القانوني': ['Legal compliance', 'Conformité juridique'],
    'جميع الخدمات تتوافق مع معايير الحماية الدولية (GDPR و CCPA) وقوانين حماية البيانات الحديثة.': ['All services comply with international protection standards (GDPR and CCPA) and modern data protection laws.', 'Tous les services respectent les normes internationales de protection (RGPD et CCPA) ainsi que les lois modernes sur la protection des données.'],
    'N\'dex Card © 2026 • جميع الحقوق محفوظة • شروط وأحكام ملزمة قانوناً • تصميم متوافق مع الاتجاه من اليمين إلى اليسار': ["N'dex Card © 2026 • All rights reserved • Legally binding terms and conditions • Right-to-left layout", "N'dex Card © 2026 • Tous droits réservés • Conditions générales juridiquement contraignantes • Mise en page de droite à gauche"],
    'الإعدادات': ['Settings', 'Paramètres'],
    'أعمال حرة': ['Freelance', 'Indépendant'],
    'مؤسسة وشركة': ['Organization and company', 'Organisation et entreprise'],
    'محل وتجارة': ['Shop and retail', 'Commerce et boutique'],
    'مقهى ومطعم': ['Café and restaurant', 'Café et restaurant'],
    'الخصوصية': ['Privacy', 'Confidentialité'],
    'الشروط': ['Terms', 'Conditions'],
    'الدعم': ['Support', 'Assistance'],
    'تصميم': ['Design', 'Conception'],
    'معاينة مباشرة': ['Live preview', 'Aperçu en direct'],
    'تصدير التصميم بصيغة JSON': ['Export design as JSON', 'Exporter le design au format JSON'],
    'تصدير JSON': ['Export JSON', 'Exporter en JSON'],
    'استيراد تصميم JSON': ['Import JSON design', 'Importer un design JSON'],
    'استيراد JSON': ['Import JSON', 'Importer en JSON'],
    'تصميم الصفحة الرقمية': ['Digital page designer', 'Éditeur de page numérique'],
    'خصائص العنصر': ['Element properties', 'Propriétés de l’élément'],
    'إخفاء/إظهار': ['Hide/show', 'Masquer/afficher'],
    'اختر عنصراً للتعديل': ['Select an element to edit', 'Sélectionnez un élément à modifier'],
    'الموضع والحجم': ['Position and size', 'Position et taille'],
    'العرض': ['Width', 'Largeur'],
    'الارتفاع': ['Height', 'Hauteur'],
    'الألوان': ['Colors', 'Couleurs'],
    'الخلفية': ['Background', 'Arrière-plan'],
    'خلفية شفافة': ['Transparent background', 'Arrière-plan transparent'],
    'نصف القطر': ['Radius', 'Rayon'],
    'الرؤية': ['Visibility', 'Visibilité'],
    'إظهار في:': ['Show on:', 'Afficher sur :'],
    'هاتف': ['Phone', 'Téléphone'],
    'النص': ['Text', 'Texte'],
    'المحتوى': ['Content', 'Contenu'],
    'حجم الخط': ['Font size', 'Taille de police'],
    'القائمة': ['List', 'Liste'],
    'عدد صفوف القائمة': ['Number of list rows', 'Nombre de lignes de la liste'],
    'الصف المحدد': ['Selected row', 'Ligne sélectionnée'],
    'نوع الصف': ['Row type', 'Type de ligne'],
    'زر': ['Button', 'Bouton'],
    'صورة': ['Image', 'Image'],
    'عنوان': ['Heading', 'Titre'],
    'نص الصف أو عنوان الزر': ['Row text or button label', 'Texte de la ligne ou libellé du bouton'],
    'نص الصفوف (سطر لكل صف)': ['Row text (one line per row)', 'Texte des lignes (une ligne par ligne)'],
    'العنصر الأول\\nالعنصر الثاني': ['First item\\nSecond item', 'Premier élément\\nDeuxième élément'],
    'نقطة': ['Bulleted', 'À puces'],
    'مرقّم': ['Numbered', 'Numéroté'],
    'رابط الصورة': ['Image URL', 'URL de l’image'],
    'حذف الصورة': ['Remove image', 'Supprimer l’image'],
    'عنوان URL للصورة': ['Image URL', 'URL de l’image'],
    'عنوان URL للرابط': ['Link URL', 'URL du lien'],
    'مشاركة اجتماعية': ['Social sharing', 'Partage sur les réseaux sociaux'],
    'منصة': ['Platform', 'Plateforme'],
    'عام': ['General', 'Général'],
    'رابط المنصة': ['Platform URL', 'URL de la plateforme'],
    'معلومات الاتصال': ['Contact information', 'Coordonnées'],
    'رمز الأيقونة': ['Icon identifier', 'Identifiant de l’icône'],
    'حذف العنصر': ['Delete element', 'Supprimer l’élément'],
    'مسح الكل': ['Clear all', 'Tout effacer'],
    'استعادة القالب الافتراضي': ['Restore default template', 'Restaurer le modèle par défaut'],
    'قالب': ['Template', 'Modèle'],
    'لوح الأدوات': ['Toolbox', 'Boîte à outils'],
    'أيقونة اجتماعية': ['Social icon', 'Icône de réseau social'],
    'زر اتصال': ['Call button', 'Bouton d’appel'],
    'فاصل': ['Divider', 'Séparateur'],
    'الطبقات': ['Layers', 'Calques'],
    'لا توجد عناصر حالياً — اسحب من الأدوات لإضافة عناصر': ['No elements yet — drag tools here to add elements', 'Aucun élément pour le moment — faites glisser des outils ici pour ajouter des éléments'],
    'لا توجد طبقات — اسحب من الأدوات لإضافة طبقة': ['No layers — drag tools here to add a layer', 'Aucun calque — faites glisser des outils ici pour ajouter un calque'],
    'نص جديد': ['New text', 'Nouveau texte'],
    'رابط': ['Link', 'Lien'],
    'اتصل': ['Call', 'Appeler'],
    'اضغط هنا': ['Click here', 'Cliquez ici'],
    'العنوان الرئيسي': ['Main heading', 'Titre principal'],
    'وصف الصورة': ['Image description', 'Description de l’image'],
    'نص الزر': ['Button text', 'Texte du bouton'],
    'عنوان الصف': ['Row heading', 'Titre de la ligne'],
    'تم نسخ الرابط — افتح Instagram وشاركه': ['Link copied — open Instagram to share it', 'Lien copié — ouvrez Instagram pour le partager'],
    'تم نسخ الرابط إلى الحافظة': ['Link copied to clipboard', 'Lien copié dans le presse-papiers'],
    'تم نسخ الرابط — افتح TikTok وشاركه': ['Link copied — open TikTok to share it', 'Lien copié — ouvrez TikTok pour le partager'],
    'تم استيراد التصميم بنجاح': ['Design imported successfully', 'Design importé avec succès'],
    '⚠️ الرجاء تحديد ملف صورة صحيح (JPG, PNG, GIF, WebP, إلخ)': ['⚠️ Please select a valid image file (JPG, PNG, GIF, WebP, etc.)', '⚠️ Veuillez sélectionner un fichier image valide (JPG, PNG, GIF, WebP, etc.)'],
    '⚠️ حجم الملف كبير جداً. الحد الأقصى هو 5 ميجابايت': ['⚠️ The file is too large. Maximum size is 5 MB.', '⚠️ Le fichier est trop volumineux. Taille maximale : 5 Mo.'],
    '⚠️ الملف ليس صورة صحيحة': ['⚠️ The file is not a valid image', '⚠️ Le fichier n’est pas une image valide'],
    '⚠️ حدث خطأ في معالجة الصورة': ['⚠️ An error occurred while processing the image', '⚠️ Une erreur s’est produite lors du traitement de l’image'],
    '⚠️ حدث خطأ في قراءة الملف': ['⚠️ An error occurred while reading the file', '⚠️ Une erreur s’est produite lors de la lecture du fichier'],
    'شائع 🔥': ['Popular 🔥', 'Populaire 🔥'],
    'مميز 🌟': ['Featured 🌟', 'À la une 🌟'],
    'معتاد ⭐': ['Regular ⭐', 'Habituel ⭐'],
    'تحتفظ منصة': ['The platform', 'La plateforme'],
    'البريد الإلكتروني:': ['Email:', 'E-mail :'],
    'الهاتف:': ['Phone:', 'Téléphone :'],
    'شروط وأحكام الاستخدام الملزمة': ['Binding Terms and Conditions of Use', 'Conditions d’utilisation contraignantes'],
    'مرحباً بك في منشئ بطاقات الأعمال': ['Welcome to the Business Card Builder', 'Bienvenue dans le créateur de cartes de visite'],
    'اختر مهنتك لإنشاء بطاقة أعمال رقمية مذهلة': ['Choose your profession to create an impressive digital business card', 'Choisissez votre métier pour créer une carte de visite numérique remarquable'],
    'SmartPlate Pro | بطاقة الأعمال الذكية NFC': ['SmartPlate Pro | Smart NFC Business Cards', 'SmartPlate Pro | Cartes de visite NFC intelligentes'],
    'مثال: بطاقة أحمد بن علي': ['Example: Ahmed Ben Ali card', 'Exemple : carte d’Ahmed Ben Ali'],
    'بطاقة أعمال NFC': ['NFC business card', 'Carte de visite NFC'],
    'ملاحظات إضافية...': ['Additional notes...', 'Notes complémentaires…'],
    'سمارت بليت برو': ['SmartPlate Pro', 'SmartPlate Pro'],
    'لوحة التحكم': ['Dashboard', 'Tableau de bord'],
    'لمسة واحدة': ['One tap', 'Un seul geste'],
    'تشارك كل شيء': ['shares everything', 'partage tout'],
    'بطاقة أعمال NFC مطبوعة على ورق مقوى فاخر 350gsm. قرّب الهاتف — تنفتح بياناتك فوراً. لا تطبيق، لا كتابة يدوية، لا بطاقات ورقية تُرمى.': ['A premium 350gsm NFC business card. Tap your phone to share your details instantly. No app, no manual typing, and no disposable paper cards.', 'Une carte de visite NFC premium imprimée sur un papier cartonné 350 gsm. Approchez votre téléphone pour partager vos coordonnées instantanément. Sans application, sans saisie manuelle ni carte papier jetable.'],
    '0.3ث': ['0.3 sec', '0,3 s'],
    'تفوق على المنافسة': ['Stand out from the competition', 'Démarquez-vous de la concurrence'],
    'بلمسة واحدة': ['with one tap', 'd’un seul geste'],
    'قرّب الهاتف من البطاقة وتنتقل جميع معلوماتك الاحترافية في ثوانٍ. لا تطبيق مطلوب، يعمل مع كل الهواتف الحديثة.': ['Tap your phone on the card to share your professional details in seconds. No app is required; it works with all modern phones.', 'Approchez votre téléphone de la carte pour partager vos informations professionnelles en quelques secondes. Aucune application n’est nécessaire ; la carte fonctionne avec tous les téléphones récents.'],
    'غيّرت رقمك أو منصبك؟ لا تطبع بطاقة جديدة. عدّل بياناتك من لوحة التحكم والبطاقة تُحدَّث فوراً.': ['Changed your number or job title? No need to print a new card. Update your details in the dashboard and the card updates instantly.', 'Vous avez changé de numéro ou de poste ? Inutile d’imprimer une nouvelle carte. Modifiez vos informations dans le tableau de bord : la carte est mise à jour instantanément.'],
    'كل بطاقة تحتوي على كود QR مطبوع للأجهزة القديمة. ضمان وصول 100% لجميع العملاء بغض النظر عن نوع هاتفهم.': ['Every card includes a printed QR code for older devices, ensuring access for every client regardless of their phone.', 'Chaque carte comporte un code QR imprimé pour les anciens appareils, afin que tous vos clients puissent y accéder, quel que soit leur téléphone.'],
    'أكثر من 150 قالب جاهز، أو صمّم من الصفر مع محرر السحب والإفلات. لوغو، ألوان، خطوط، وسائل التواصل — كل شيء قابل للتخصيص.': ['Choose from over 150 templates or start from scratch with the drag-and-drop editor. Customize your logo, colors, fonts, and social links.', 'Choisissez parmi plus de 150 modèles ou partez de zéro avec l’éditeur glisser-déposer. Personnalisez votre logo, vos couleurs, vos polices et vos liens sociaux.'],
    'اعرف متى وأين تُستخدم بطاقتك. تتبّع عدد النقرات والمشاركات لتعرف مدى تأثيرك الشبكي.': ['See when and where your card is used. Track taps and shares to understand your networking reach.', 'Découvrez quand et où votre carte est utilisée. Suivez les consultations et les partages pour mesurer votre visibilité professionnelle.'],
    'مطبوعة على ورق مقوى احترافي بتقنية طباعة عالية الدقة. البطاقة تدوم سنوات وتعكس صورة احترافية دائماً.': ['Printed on premium cardstock using high-resolution printing. A durable card that always presents a professional image.', 'Imprimée sur un papier cartonné professionnel en haute résolution, cette carte durable reflète une image soignée au fil des années.'],
    'كيف تعمل': ['How it works', 'Comment ça marche'],
    'بطاقة NFC؟': ['an NFC card?', 'une carte NFC ?'],
    'اختر من 150+ قالب أو ابدأ من صفحة بيضاء. أضف اسمك، منصبك، رقم الهاتف، البريد، وسائل التواصل الاجتماعي، والموقع الإلكتروني.': ['Choose from 150+ templates or start with a blank page. Add your name, job title, phone, email, social media, and website.', 'Choisissez parmi plus de 150 modèles ou partez d’une page vierge. Ajoutez votre nom, votre poste, votre téléphone, votre e-mail, vos réseaux sociaux et votre site web.'],
    'نطبع تصميمك على ورق 350gsm فاخر، نزرع شريحة NFC مبرمجة على رابط ملفك الشخصي الرقمي، ونوصّل إليك البطاقة.': ['We print your design on premium 350gsm cardstock, encode an NFC chip with your digital profile link, and deliver the card to you.', 'Nous imprimons votre création sur un papier premium de 350 gsm, programmons la puce NFC avec le lien de votre profil numérique, puis vous livrons la carte.'],
    'أي شخص يقرّب هاتفه من بطاقتك، تنفتح صفحتك الرقمية فوراً دون أي تطبيق. يضغط "حفظ" وجهة اتصالك تُضاف مباشرة لهاتفه.': ['Anyone can tap a phone on your card to open your digital page instantly, without an app. One tap on “Save” adds your contact directly to their phone.', 'Il suffit d’approcher un téléphone de votre carte pour ouvrir votre page numérique, sans application. Un appui sur « Enregistrer » ajoute directement vos coordonnées au téléphone.'],
    'من لوحة التحكم غيّر أي معلومة — رقم، منصب، شبكات التواصل — والتغييرات تنعكس فوراً على الرابط المبرمج في البطاقة.': ['Update any detail—phone, job title, or social links—in the dashboard. Changes instantly appear at the link programmed on your card.', 'Modifiez vos coordonnées, votre poste ou vos réseaux depuis le tableau de bord. Les changements sont immédiatement appliqués au lien associé à votre carte.'],
    'ابدأ التصميم مجاناً': ['Start designing for free', 'Commencez à créer gratuitement'],
    'جودة تستحق': ['Quality worthy of', 'Une qualité digne de'],
    'اسمك عليها': ['your name', 'votre nom'],
    'بطاقتك هي أول انطباع يتركه اسمك. نصنع بطاقات NFC تجمع بين الفخامة الملموسة وذكاء التكنولوجيا — لأن التفاصيل الصغيرة تصنع الفارق الكبير.': ['Your card makes the first impression. We craft NFC cards that combine tangible quality with smart technology—because small details make a big difference.', 'Votre carte est la première impression que vous laissez. Nos cartes NFC allient élégance tangible et technologie intelligente : les petits détails font toute la différence.'],
    'طباعة بدقة 1200 DPI': ['1200 DPI printing', 'Impression 1200 DPI'],
    'كل تفصيلة في تصميمك تظهر بحدة عالية — الخطوط، الألوان، اللوغو.': ['Every detail in your design is printed sharply—from fonts and colors to your logo.', 'Chaque détail de votre création est reproduit avec précision : polices, couleurs et logo.'],
    'شريحة NFC NTAG215 مضمونة': ['Reliable NTAG215 NFC chip', 'Puce NFC NTAG215 fiable'],
    'شرائح NFC عالية الجودة متوافقة مع iPhone وAndroid بدون أي إعداد مسبق.': ['High-quality NFC chips compatible with iPhone and Android, with no setup required.', 'Des puces NFC de qualité, compatibles avec iPhone et Android, sans configuration préalable.'],
    'ورق مقوى مطلي 350gsm': ['Coated 350gsm cardstock', 'Papier cartonné couché 350 gsm'],
    'ورق فاخر بسطح مطفأ أو لامع حسب اختيارك، يعطي إحساساً راقياً عند اللمس.': ['Premium paper with your choice of matte or gloss finish and a refined feel.', 'Un papier premium au fini mat ou brillant, selon votre choix, pour un toucher raffiné.'],
    'توصيل سريع عبر الجزائر': ['Fast delivery across Algeria', 'Livraison rapide partout en Algérie'],
    'نوصّل بطاقتك لأي ولاية خلال 3–5 أيام عمل عبر شركاء التوصيل المعتمدين.': ['We deliver to any province in 3–5 business days through trusted delivery partners.', 'Nous livrons dans toutes les wilayas sous 3 à 5 jours ouvrés grâce à nos partenaires de livraison.'],
    'مشاريعي': ['My projects', 'Mes projets'],
    'راجع بطاقاتك المصممة وتتبع حالة الطباعة والتوصيل.': ['View your designed cards and track printing and delivery.', 'Consultez vos cartes et suivez leur impression et leur livraison.'],
    'عودة إلى الرئيسية': ['Back to home', 'Retour à l’accueil'],
    'بطاقاتي': ['My cards', 'Mes cartes'],
    'عدد البطاقات: 0': ['Number of cards: 0', 'Nombre de cartes : 0'],
    '+ بطاقة جديدة': ['+ New card', '+ Nouvelle carte'],
    'اسم المشروع': ['Project name', 'Nom du projet'],
    'نوع البطاقة': ['Card type', 'Type de carte'],
    'ملاحظات': ['Notes', 'Notes'],
    'لا توجد بطاقات بعد': ['No cards yet', 'Aucune carte pour le moment'],
    'ابدأ بتصميم بطاقتك الأولى الآن': ['Start designing your first card now', 'Créez votre première carte dès maintenant'],
    'NFC Business Cards · الجزائر': ['NFC Business Cards · Algeria', 'Cartes de visite NFC · Algérie'],
    'بطاقات أعمال ذكية تجمع الفخامة والتكنولوجيا في قطعة واحدة.': ['Smart business cards that combine elegance and technology in one.', 'Des cartes de visite intelligentes qui réunissent élégance et technologie.'],
    'الروابط': ['Links', 'Liens'],
    'صفحة مخصصة': ['Custom page', 'Page personnalisée'],
    '© 2026 SmartPlate Pro · الجزائر. جميع الحقوق محفوظة.': ['© 2026 SmartPlate Pro · Algeria. All rights reserved.', '© 2026 SmartPlate Pro · Algérie. Tous droits réservés.'],
    'بطاقات NFC الأولى في الجزائر': ['Algeria’s leading NFC business cards', 'Les cartes de visite NFC de référence en Algérie'],
    'تصميم الصفحة الرقمية | SmartPlate Pro': ['Digital Page Designer | SmartPlate Pro', 'Éditeur de page numérique | SmartPlate Pro'],
    'نص': ['Text', 'Texte'],
    'محتوى الصف': ['Row content', 'Contenu de la ligne'],
    'رابط الزر': ['Button link', 'Lien du bouton'],
    'نوع التعداد': ['List style', 'Type de liste'],
    'قائمة': ['List', 'Liste'],
    'أحمد بن محمد': ['Ahmed Ben Mohammed', 'Ahmed Ben Mohammed'],
    'مصمم جرافيك | مطور واجهات': ['Graphic designer | Front-end developer', 'Designer graphique | Développeur front-end'],
    '🌐  زيارة موقعي': ['🌐  Visit my website', '🌐  Visiter mon site'],
    'امسح الرمز لحفظ جهة الاتصال': ['Scan the code to save this contact', 'Scannez le code pour enregistrer ce contact'],
    'اسحب لإعادة ترتيب الطبقة': ['Drag to reorder layer', 'Faites glisser pour réorganiser le calque'],
    'لا يمكن التراجع': ['Nothing to undo', 'Aucune action à annuler'],
    'لا يمكن الإعادة': ['Nothing to redo', 'Aucune action à rétablir'],
    'تعذر استيراد التصميم:': ['Unable to import design:', 'Impossible d’importer le design :'],
    'سيتم استبدال التصميم الحالي بالملف المستورد. هل تريد المتابعة؟': ['The current design will be replaced by the imported file. Continue?', 'Le design actuel sera remplacé par le fichier importé. Voulez-vous continuer ?'],
    'مرحبا بعودتك': ['Welcome back', 'Content de vous revoir'],
    'سجل دخولك للمتابعة': ['Sign in to continue', 'Connectez-vous pour continuer'],
    'نسيت؟': ['Forgot?', 'Oublié ?'],
    'تسجيل الدخول': ['Sign in', 'Se connecter'],
    'N\'dex - صفحة الخدمات': ["N'dex — Services", "N'dex — Services"],
    'قائمة الخدمات': ['Services', 'Services'],
    'روابط التواصل': ['Contact links', 'Liens de contact'],
    'تواصل سريع': ['Quick contact', 'Contact rapide'],
    'الخدمات': ['Services', 'Services'],
    'اختر الخدمة المناسبة لك': ['Choose the service that suits you', 'Choisissez le service qui vous convient'],
    'تصميم بطاقات مهنية وحلول رقمية تساعدك على مشاركة بياناتك بوضوح.': ['Business card design and digital solutions to help you share your information clearly.', 'Des cartes de visite et solutions numériques pour partager clairement vos informations.'],
    'تصميم وطباعة': ['Design and printing', 'Conception et impression'],
    'بطاقة مهنية': ['Business card', 'Carte professionnelle'],
    'بطاقة مطبوعة ورقمية تعرض بياناتك المهنية بتصميم مخصص.': ['A printed and digital card displaying your professional details in a custom design.', 'Une carte imprimée et numérique présentant vos informations professionnelles dans un design personnalisé.'],
    'المخرجات الأساسية': ['Key deliverables', 'Livrables principaux'],
    'تصميم مخصص يتوافق مع هويتك': ['A custom design aligned with your identity', 'Un design personnalisé adapté à votre identité'],
    'ملفات رقمية جاهزة للطباعة': ['Digital files ready to print', 'Fichiers numériques prêts à imprimer'],
    'نسخة رقمية للمشاركة': ['A digital version to share', 'Une version numérique à partager'],
    'مراجعة نهائية قبل التسليم': ['Final review before delivery', 'Vérification finale avant livraison'],
    'السعر': ['Price', 'Prix'],
    'يحدد حسب المواصفات': ['Based on requirements', 'Selon les spécifications'],
    'اطلب الخدمة': ['Order service', 'Commander le service'],
    'NFC و QR': ['NFC & QR', 'NFC et QR'],
    'شارك ملفك وروابطك بلمسة واحدة أو عبر رمز QR على البطاقة.': ['Share your profile and links with one tap or with the QR code on your card.', 'Partagez votre profil et vos liens d’un geste ou grâce au code QR de votre carte.'],
    'بطاقة مزودة بتقنية NFC': ['NFC-enabled card', 'Carte équipée de la technologie NFC'],
    'رمز QR لمشاركة بياناتك': ['QR code to share your details', 'Code QR pour partager vos informations'],
    'إعداد ملفك وروابط التواصل': ['Set up your profile and contact links', 'Configurez votre profil et vos liens de contact'],
    'إرشادات تحديث بيانات الملف': ['Instructions for updating profile details', 'Instructions pour mettre à jour votre profil'],
    'صفحة رقمية': ['Digital page', 'Page numérique'],
    'ملف مهني شخصي': ['Personal professional profile', 'Profil professionnel personnel'],
    'صفحة واحدة تجمع نبذة عنك وطرق التواصل وروابط أعمالك.': ['One page with your introduction, contact details, and portfolio links.', 'Une page qui rassemble votre présentation, vos coordonnées et les liens vers vos réalisations.'],
    'صفحة تعريفية متجاوبة مع الأجهزة': ['A responsive profile page', 'Une page de présentation adaptative'],
    'إضافة روابط التواصل والأعمال': ['Add contact and portfolio links', 'Ajoutez vos liens de contact et vos réalisations'],
    'تصميم حسب الهوية والمحتوى': ['Design tailored to your brand and content', 'Design adapté à votre identité et à votre contenu'],
    'رابط خاص لمشاركة الملف': ['A dedicated link to share your profile', 'Un lien dédié pour partager votre profil'],
    'صفحة التواصل': ['Contact page', 'Page de contact'],
    'واتساب': ['WhatsApp', 'WhatsApp'],
    'الشركات أو المؤسسات': ['Companies and organizations', 'Entreprises et organisations'],
    'ابحث عن صفحة...': ['Search pages...', 'Rechercher une page…'],
    'مسح البحث': ['Clear search', 'Effacer la recherche'],
    'لا توجد نتائج للبحث': ['No search results', 'Aucun résultat trouvé'],
    'عرض الصفحة': ['View page', 'Afficher la page'],
    'نسخ الرابط': ['Copy link', 'Copier le lien'],
    'خدمة العملاء والشركاء | N\'dex card': ["Customer and Partner Support | N'dex Card", "Service clients et partenaires | N'dex Card"],
    'اسمك الكامل': ['Your full name', 'Votre nom complet'],
    'اكتب مشكلتك أو استفسارك بوضوح...': ['Describe your issue or question clearly...', 'Décrivez clairement votre problème ou votre demande…'],
    'بوابة خدمة العملاء والزبائن': ['Customer support portal', 'Portail du service client'],
    'فريق الدعم متاح الآن للرد': ['Our support team is available now', 'Notre équipe d’assistance est disponible'],
    'كيف يمكننا مساعدتك اليوم؟': ['How can we help you today?', 'Comment pouvons-nous vous aider aujourd’hui ?'],
    'اختر القناة الأنسب لك للحصول على الدعم الفوري من خبرائنا.': ['Choose the best channel to get immediate help from our experts.', 'Choisissez le canal qui vous convient pour obtenir rapidement l’aide de nos experts.'],
    'الاتصال الهاتفي الفوري': ['Immediate phone support', 'Assistance téléphonique immédiate'],
    'تحدث مباشرة مع ممثل خدمة العملاء.': ['Speak directly with a customer service representative.', 'Échangez directement avec un conseiller du service client.'],
    'مراسلة عبر واتساب': ['Contact us on WhatsApp', 'Écrivez-nous sur WhatsApp'],
    'حل سريع للاستفسارات وإرسال الملفات والصور.': ['A quick way to ask questions and send files or images.', 'Un moyen rapide de poser vos questions et d’envoyer des fichiers ou des images.'],
    'ابدأ المحادثة الآن': ['Start a conversation', 'Commencer la conversation'],
    'للشكاوى الرسمية والمراسلات الموثقة.': ['For formal complaints and documented correspondence.', 'Pour les réclamations officielles et les échanges documentés.'],
    'تقديم طلب أو شكوى رسمية': ['Submit a formal request or complaint', 'Soumettre une demande ou réclamation officielle'],
    'يرجى تحديد نوع الطلب لضمان توجيهه للقسم الصحيح وسرعة الرد.': ['Select a request type so it reaches the right team and receives a timely response.', 'Veuillez préciser le type de demande afin qu’elle soit transmise au bon service et traitée rapidement.'],
    'الاسم الكريم': ['Your name', 'Votre nom'],
    'نوع الاستفسار': ['Inquiry type', 'Type de demande'],
    'استفسار عام': ['General inquiry', 'Demande générale'],
    'دعم فني لمشكلة': ['Technical support', 'Assistance technique'],
    'شكوى أو اقتراح': ['Complaint or suggestion', 'Réclamation ou suggestion'],
    'شراكة تجارية': ['Business partnership', 'Partenariat commercial'],
    'تفاصيل الرسالة': ['Message details', 'Détails du message'],
    'إرسال الطلب إلى فريق الدعم': ['Send request to support', 'Envoyer la demande au support'],
    '© 2026 الشركة الرائدة للمؤسسات. جميع الحقوق محفوظة.': ['© 2026 Leading Companies. All rights reserved.', '© 2026 Leading Companies. Tous droits réservés.'],
    'دليل الشركات والمقاهي': ['Companies and cafés directory', 'Annuaire des entreprises et cafés'],
    'دليل الأصفية': ['Businesses directory', 'Annuaire des entreprises'],
    'ممتاز': ['Excellent', 'Excellent'],
    'اكتشف المزيد عن هذه الصفحة والمؤسسة التابعة لها....': ['Discover more about this page and its organization…', 'Découvrez cette page et l’établissement correspondant…'],
    'نموذج إعداد بطاقة الأعمال الذكية': ['Smart Business Card Setup Form', 'Formulaire de configuration de la carte de visite intelligente'],
    'أدخل الاسم الكامل': ['Enter your full name', 'Saisissez votre nom complet'],
    'أدخل المسمى الوظيفي': ['Enter your job title', 'Saisissez votre intitulé de poste'],
    'اسم الشركة أو العلامة': ['Company or brand name', 'Nom de l’entreprise ou de la marque'],
    'شعار قصير اختياري': ['Short tagline (optional)', 'Slogan court (facultatif)'],
    'شعار العلامة': ['Brand logo', 'Logo de la marque'],
    'لون رمز QR': ['QR code color', 'Couleur du code QR'],
    'إعداد بطاقة الأعمال الذكية': ['Configure your smart business card', 'Configurer votre carte de visite intelligente'],
    'أدخل بيانات البطاقة لمشاهدتها مباشرة على الوجهين الأمامي والخلفي.': ['Enter your card details to preview both the front and back.', 'Saisissez les informations de la carte pour prévisualiser directement le recto et le verso.'],
    'العلامة التجارية': ['Brand', 'Marque'],
    'الشعار النصي': ['Tagline', 'Slogan'],
    'صورة الشعار (بجانب العلامة التجارية)': ['Logo image (beside the brand name)', 'Image du logo (à côté du nom de la marque)'],
    'تغيير الصورة': ['Change image', 'Modifier l’image'],
    'استعادة الافتراضي': ['Restore defaults', 'Rétablir les valeurs par défaut'],
    'التقنيات المدعومة على البطاقة': ['Technologies supported by the card', 'Technologies prises en charge par la carte'],
    'تقنية NFC': ['NFC technology', 'Technologie NFC'],
    'رمز QR الخلفي': ['QR code on the back', 'Code QR au verso'],
    'رابط أو بيانات رمز الاستجابة السريعة (QR Code)': ['QR code link or data', 'Lien ou données du code QR'],
    'إذا تُرك فارغًا، يتم توليد الرمز تلقائيًا من البيانات المدخلة أعلاه.': ['If left blank, the code will be generated automatically from the details above.', 'Si ce champ reste vide, le code sera généré automatiquement à partir des informations ci-dessus.'],
    'لون رمز QR:': ['QR code color:', 'Couleur du code QR :'],
    'أبيض': ['White', 'Blanc'],
    'رمادي': ['Gray', 'Gris'],
    'حفظ ومعاينة الملخص': ['Save and preview summary', 'Enregistrer et prévisualiser le récapitulatif'],
    'المعاينة الحية للبطاقة': ['Live card preview', 'Aperçu de la carte en direct'],
    'الوجه الأمامي': ['Front', 'Recto'],
    'الوجه الخلفي': ['Back', 'Verso'],
    'أدخل رابطًا أو بيانات لتوليد رمز QR': ['Enter a link or data to generate a QR code', 'Saisissez un lien ou des données pour générer un code QR'],
    'رمز QR مخفي حاليًا': ['QR code is currently hidden', 'Le code QR est actuellement masqué'],
    'اقلب البطاقة': ['Flip card', 'Retourner la carte'],
    'تم حفظ معلومات البطاقة': ['Card information saved', 'Informations de la carte enregistrées'],
    'نسخ البيانات (JSON)': ['Copy data (JSON)', 'Copier les données (JSON)'],
    'نموذج إعداد بطاقة الأعمال الطبية': ['Medical Business Card Setup Form', 'Formulaire de configuration de la carte professionnelle médicale'],
    'لون البطاقة': ['Card color', 'Couleur de la carte'],
    'اسم الطبيب أو الشخص': ['Doctor’s or person’s name', 'Nom du médecin ou de la personne'],
    'التخصص أو اسم المركز': ['Specialty or center name', 'Spécialité ou nom du centre'],
    'اسم العلامة التجارية': ['Brand name', 'Nom de la marque'],
    'شعار': ['Logo', 'Logo'],
    'خلفية': ['Background', 'Arrière-plan'],
    'الشارع، المدينة، الرمز البريدي': ['Street, city, postal code', 'Rue, ville, code postal'],
    'الخدمة الأولى': ['First service', 'Premier service'],
    'الخدمة الثانية': ['Second service', 'Deuxième service'],
    'الخدمة الثالثة': ['Third service', 'Troisième service'],
    'إعداد بطاقة الأعمال الطبية': ['Configure your medical business card', 'Configurer votre carte professionnelle médicale'],
    'أدخل بيانات الطبيب أو المركز، ومعلومات التواصل، والخدمات الثلاث لمعاينة البطاقة على الوجهين.': ['Enter the doctor’s or center’s details, contact information, and three services to preview both sides of the card.', 'Saisissez les informations du médecin ou du centre, les coordonnées et les trois services pour prévisualiser les deux côtés de la carte.'],
    'لون تصميم البطاقة:': ['Card design color:', 'Couleur du design de la carte :'],
    'أزرق': ['Blue', 'Bleu'],
    'أحمر': ['Red', 'Rouge'],
    'الاسم': ['Name', 'Nom'],
    'المركز أو التخصص': ['Center or specialty', 'Centre ou spécialité'],
    'تخصيص الصور والأيقونات (يمكن تغييرها جميعًا)': ['Customize images and icons (all can be changed)', 'Personnaliser les images et les icônes (tout est modifiable)'],
    'صورة الشعار': ['Logo image', 'Image du logo'],
    'افتراضي': ['Default', 'Par défaut'],
    'صورة الخلفية العلوية': ['Top background image', 'Image d’arrière-plan supérieure'],
    'أيقونة الهاتف': ['Phone icon', 'Icône du téléphone'],
    'أيقونة البريد': ['Email icon', 'Icône de l’e-mail'],
    'أيقونة الموقع': ['Website icon', 'Icône du site web'],
    'أيقونة الخدمة 1': ['Service 1 icon', 'Icône du service 1'],
    'أيقونة الخدمة 2': ['Service 2 icon', 'Icône du service 2'],
    'أيقونة الخدمة 3': ['Service 3 icon', 'Icône du service 3'],
    'بيانات التواصل (الوجه الأمامي)': ['Contact details (front)', 'Coordonnées (recto)'],
    'رقم الهاتف 1': ['Phone number 1', 'Numéro de téléphone 1'],
    'رقم الهاتف 2 (اختياري)': ['Phone number 2 (optional)', 'Numéro de téléphone 2 (facultatif)'],
    'العنوان': ['Address', 'Adresse'],
    'الخدمات (الوجه الخلفي)': ['Services (back)', 'Services (verso)'],
    'الخدمة 1': ['Service 1', 'Service 1'],
    'الخدمة 2': ['Service 2', 'Service 2'],
    'الخدمة 3': ['Service 3', 'Service 3'],
    'محرر بطاقة Smart ID': ['Smart ID Card Editor', 'Éditeur de carte Smart ID'],
    'لوحة التحكم الإدارية': ['Admin dashboard', 'Tableau de bord d’administration'],
    'إدارة وتعديل تفاصيل بطاقات التعريف الرقمية بدقة واحترافية عالية.': ['Manage and edit digital ID card details with precision and professionalism.', 'Gérez et modifiez les cartes d’identité numériques avec précision et professionnalisme.'],
    'العودة للخلف': ['Go back', 'Retour'],
    'حفظ البطاقة': ['Save card', 'Enregistrer la carte'],
    'معاينة الهوية البصرية': ['Visual identity preview', 'Aperçu de l’identité visuelle'],
    'الشكل النهائي للبطاقة كما ستظهر للمستخدمين': ['Final appearance of the card as users will see it', 'Aspect final de la carte tel qu’il sera présenté aux utilisateurs'],
    'انقر مباشرة على أي عنصر داخل البطاقة لتعديله': ['Click any element on the card to edit it', 'Cliquez sur un élément de la carte pour le modifier'],
    'لوحة التحكم والخصائص': ['Controls and properties', 'Commandes et propriétés'],
    'قم بتحديد عنصر من البطاقة لتعديل خصائصه أو إدارة الروابط.': ['Select a card element to edit its properties or manage its links.', 'Sélectionnez un élément de la carte pour modifier ses propriétés ou gérer ses liens.'],
    'لم يتم اختيار أي عنصر.': ['No element selected.', 'Aucun élément sélectionné.'],
    'يرجى النقر على أي عنصر داخل البطاقة لعرض أدوات التعديل الخاصة به.': ['Click any element on the card to view its editing tools.', 'Cliquez sur un élément de la carte pour afficher ses outils de modification.'],
    'رابط رمز الاستجابة السريعة (QR)': ['QR code link', 'Lien du code QR'],
    'تحديث الرمز': ['Update code', 'Mettre à jour le code'],
    'إضافة نص': ['Add text', 'Ajouter du texte'],
    'إضافة صورة': ['Add image', 'Ajouter une image'],
    'إلغاء التحديد': ['Deselect', 'Désélectionner'],
    'إلى الأمام': ['Forward', 'Vers l’avant'],
    'إلى الخلف': ['Backward', 'Vers l’arrière'],
    'خلفية البطاقة': ['Card background', 'Arrière-plan de la carte'],
    'تعديل اتجاه ووضعيات الخلفية الرسمية': ['Adjust the background orientation and positioning', 'Régler l’orientation et le positionnement de l’arrière-plan'],
    'إعادة ضبط': ['Reset', 'Réinitialiser'],
    'انعكاس أفقي': ['Flip horizontally', 'Retourner horizontalement'],
    'انعكاس رأسي': ['Flip vertically', 'Retourner verticalement'],
    'تدوير يسار (-90°)': ['Rotate left (-90°)', 'Pivoter à gauche (-90°)'],
    'تدوير يمين (+90°)': ['Rotate right (+90°)', 'Pivoter à droite (+90°)'],
    'تم حفظ وتصدير البطاقة بنجاح': ['Card saved and exported successfully', 'Carte enregistrée et exportée avec succès'],
    'SmartPlate Pro | التميز في الصناعة الرقمية': ['SmartPlate Pro | Excellence in digital manufacturing', 'SmartPlate Pro | L’excellence de la fabrication numérique'],
    'شعار Instagram': ['Instagram logo', 'Logo Instagram'],
    'رمز QR': ['QR code', 'Code QR'],
    'أيقونة NFC': ['NFC icon', 'Icône NFC'],
    'نوع المشروع': ['Project type', 'Type de projet'],
    'وصف قصير للمشروع': ['Short project description', 'Brève description du projet'],
    'إغلاق القائمة': ['Close menu', 'Fermer le menu'],
    'سلسلة المنتجات 2026': ['2026 product series', 'Collection de produits 2026'],
    'التميز في': ['Excellence in', 'L’excellence de la'],
    'التحول الرقمي': ['digital transformation', 'transformation numérique'],
    'نحن نصمم المستقبل من خلال بطاقات ورقية ذكية عالية الجودة. تصاميم احترافية مطبوعة على ورق مقوى فاخر مجهزة بتقنيات NFC و QR لتسهيل تواصلك مع عملائك بلمسة واحدة.': ['We design the future with premium smart business cards. Professionally printed on luxury cardstock and equipped with NFC and QR technology, they make connecting with clients effortless.', 'Nous concevons l’avenir avec des cartes de visite intelligentes haut de gamme. Imprimées sur un papier premium et dotées des technologies NFC et QR, elles facilitent vos échanges avec vos clients d’un simple geste.'],
    'استعرض التصاميم (+150)': ['Browse designs (150+)', 'Découvrir les modèles (150+)'],
    'استجابة ذكية': ['Smart response', 'Réponse intelligente'],
    'وزن الورق الفاخر': ['Premium paper weight', 'Grammage du papier premium'],
    'مجموعة التصاميم': ['Design collection', 'Collection de créations'],
    'تصاميم': ['Designs', 'Créations'],
    'احترافية': ['Professional', 'Professionnelles'],
    'مجموعة شاملة من التصاميم الخارجية والداخلية للبطاقات الذكية. كل تصميم مصمم بعناية ليعكس هوية علامتك التجارية ويضمن تفاعلاً سلساً مع عملائك.': ['A comprehensive collection of front and back designs for smart business cards. Each design is carefully crafted to reflect your brand and make connecting with clients seamless.', 'Une collection complète de modèles recto verso pour cartes intelligentes. Chaque création est conçue avec soin pour refléter votre marque et faciliter les échanges avec vos clients.'],
    'استعرض المجموعة الكاملة': ['Explore the full collection', 'Découvrir toute la collection'],
    'لماذا نحن': ['Why us', 'Pourquoi nous'],
    'صناعة': ['Manufacturing', 'Fabrication'],
    'عالية الجودة': ['high quality', 'haut de gamme'],
    'نحن نستخدم أحدث التقنيات في الطباعة والتصنيع لضمان أعلى مستويات الجودة. كل بطاقة تخضع لفحوصات دقيقة قبل التسليم لضمان رضاك التام.': ['We use the latest printing and manufacturing technologies to ensure the highest quality. Every card is carefully inspected before delivery to ensure your satisfaction.', 'Nous utilisons les dernières technologies d’impression et de fabrication pour garantir une qualité optimale. Chaque carte est soigneusement contrôlée avant livraison pour vous satisfaire pleinement.'],
    'طباعة عالية الدقة': ['High-resolution printing', 'Impression haute résolution'],
    'نستخدم آلات طباعة متقدمة لضمان وضوح الصور والنصوص في أدق التفاصيل.': ['Advanced printing equipment ensures crisp images and text down to the finest detail.', 'Nos équipements d’impression avancés garantissent des images et des textes nets jusque dans les moindres détails.'],
    'ورق فاخر 350 جرام': ['Premium 350 gsm cardstock', 'Papier premium 350 g/m²'],
    'نستخدم ورق مقوى فاخر عال الجودة يضمن متانة البطاقة ومظهراً أنيقاً.': ['We use premium-quality cardstock for a durable card with an elegant finish.', 'Nous utilisons un papier cartonné premium pour une carte durable à la finition élégante.'],
    'تقنيات NFC و QR': ['NFC and QR technologies', 'Technologies NFC et QR'],
    'كل بطاقة مجهزة بتقنيات NFC و QR لتسهيل الوصول إلى معلوماتك الرقمية.': ['Every card features NFC and QR technology for easy access to your digital information.', 'Chaque carte intègre les technologies NFC et QR pour accéder facilement à vos informations numériques.'],
    'هنا يمكنك مراجعة مشاريعك الحالية، وتتبع حالة التصميم والطباعة بسهولة.': ['Review your current projects and easily track design and printing progress here.', 'Consultez vos projets en cours et suivez facilement leur avancement, de la conception à l’impression.'],
    'مساحة المشاريع': ['Project workspace', 'Espace projets'],
    'تُعرض هنا جميع مشاريعك المسجلة، مع حالة المشروع وتاريخ الإضافة.': ['All your saved projects appear here with their status and date added.', 'Retrouvez ici tous vos projets enregistrés, leur statut et leur date d’ajout.'],
    'عدد المشاريع: 0': ['Projects: 0', 'Projets : 0'],
    'إنشاء مشروع جديد': ['Create new project', 'Créer un nouveau projet'],
    'وصف المشروع': ['Project description', 'Description du projet'],
    'حفظ المشروع': ['Save project', 'Enregistrer le projet'],
    'إغلاق النموذج': ['Close form', 'Fermer le formulaire'],
    'المجموعة': ['Collection', 'Collection'],
    'التصنيع': ['Manufacturing', 'Fabrication'],
    'المواد': ['Materials', 'Matériaux'],
    'التقنية': ['Technology', 'Technologie'],
    'صندوق فارغ': ['Empty box', 'Boîte vide'],
    'لا توجد مشاريع': ['No projects', 'Aucun projet'],
    'لم يتم العثور على مشاريع مخزنة في التخزين المحلي.': ['No projects were found in local storage.', 'Aucun projet enregistré n’a été trouvé dans le stockage local.']
  };

  const editorTranslations = {
    'محرر البطاقات الاحترافي': ['Professional Card Editor', 'Éditeur de cartes professionnel'],
    'طي / فتح الأدوات': ['Collapse / expand tools', 'Réduire / développer les outils'],
    'تراجع': ['Undo', 'Annuler'],
    'إعادة': ['Redo', 'Rétablir'],
    'الشبكة الإرشادية': ['Guides grid', 'Grille de repères'],
    'تكرار (Ctrl+D)': ['Duplicate (Ctrl+D)', 'Dupliquer (Ctrl+D)'],
    'تصدير البطاقة': ['Export card', 'Exporter la carte'],
    'محاذاة لليسار': ['Align left', 'Aligner à gauche'],
    'توسيط': ['Center', 'Centrer'],
    'محاذاة لليمين': ['Align right', 'Aligner à droite'],
    'طي / فتح الخصائص': ['Collapse / expand properties', 'Réduire / développer les propriétés'],
    'مستطيل': ['Rectangle', 'Rectangle'],
    'دائرة': ['Circle', 'Cercle'],
    'مثلث': ['Triangle', 'Triangle'],
    'خط': ['Line', 'Ligne'],
    'معين': ['Diamond', 'Losange'],
    'خماسي': ['Pentagon', 'Pentagone'],
    'سداسي': ['Hexagon', 'Hexagone'],
    'نجمة': ['Star', 'Étoile'],
    'سهم': ['Arrow', 'Flèche'],
    'بيضاوي': ['Oval', 'Ovale'],
    'ثماني': ['Octagon', 'Octogone'],
    'قلب': ['Heart', 'Cœur'],
    'متوازي أضلاع': ['Parallelogram', 'Parallélogramme'],
    'شبه منحرف': ['Trapezoid', 'Trapèze'],
    'فقاعة كلام': ['Speech bubble', 'Bulle de dialogue'],
    'مستطيل مدور': ['Rounded rectangle', 'Rectangle arrondi'],
    'أسطوانة': ['Cylinder', 'Cylindre'],
    'درع': ['Shield', 'Écu'],
    'شرارة': ['Sparkle', 'Étincelle'],
    'هلال': ['Crescent', 'Croissant'],
    'زهرة': ['Flower', 'Fleur'],
    'نفل': ['Clover', 'Trèfle'],
    'طائرة ورقية': ['Kite', 'Cerf-volant'],
    'قوس': ['Arc', 'Arc'],
    'شريط': ['Ribbon', 'Ruban'],
    'صورة للقص': ['Crop image', 'Recadrer l’image'],
    'عناصر التصميم': ['Design elements', 'Éléments de création'],
    'الأشكال الهندسية': ['Geometric shapes', 'Formes géométriques'],
    'معرض الصور والمجسمات': ['Image and 3D gallery', 'Galerie d’images et de modèles 3D'],
    'إضافة رمز QR': ['Add QR code', 'Ajouter un code QR'],
    'المشروع': ['Project', 'Projet'],
    'فتح مشروع': ['Open project', 'Ouvrir un projet'],
    'لتصدير البطاقة (صورة / PDF / JSON...) استخدم زر "تصدير" في الأعلى.': ['To export the card as an image, PDF, or JSON, use the Export button above.', 'Pour exporter la carte en image, PDF ou JSON, utilisez le bouton Exporter ci-dessus.'],
    'الشبكة': ['Grid', 'Grille'],
    'تكرار': ['Duplicate', 'Dupliquer'],
    'إجراءات المجموعة': ['Group actions', 'Actions de groupe'],
    'جمع العناصر المحددة': ['Group selected elements', 'Grouper les éléments sélectionnés'],
    'فك التجميع': ['Ungroup', 'Dégrouper'],
    'نظام الطبقات': ['Layers', 'Calques'],
    'قص الأشكال (Boolean Cut)': ['Boolean shape cut', 'Découpe booléenne des formes'],
    'حددت شكلين. الشكل العلوي سيقص جزءاً من الشكل السفلي ثم يختفي.': ['Two shapes selected. The top shape will cut the corresponding area from the bottom shape and then disappear.', 'Deux formes sélectionnées. La forme supérieure découpera la partie correspondante de la forme inférieure, puis disparaîtra.'],
    'تنفيذ القص': ['Apply cut', 'Appliquer la découpe'],
    'نوع تعبئة خلفية البطاقة:': ['Card background fill type:', 'Type de remplissage de l’arrière-plan :'],
    'لون ثنائي صلب (Solid)': ['Solid color', 'Couleur unie'],
    'تدرج لوني (Gradient)': ['Gradient', 'Dégradé'],
    'صورة خلفية (Image)': ['Background image', 'Image d’arrière-plan'],
    'لون الخلفية:': ['Background color:', 'Couleur d’arrière-plan :'],
    'إضافة لون': ['Add color', 'Ajouter une couleur'],
    'اللون الأول:': ['First color:', 'Première couleur :'],
    'اللون الثاني:': ['Second color:', 'Deuxième couleur :'],
    'اختر صورة خلفية': ['Choose a background image', 'Choisir une image d’arrière-plan'],
    'خصائص العنصر المحدد': ['Selected element properties', 'Propriétés de l’élément sélectionné'],
    'اختر عنصراً من البطاقة لتظهر خصائصه هنا': ['Select a card element to view its properties here', 'Sélectionnez un élément de la carte pour afficher ses propriétés ici'],
    'الألوان والتدرجات': ['Colors and gradients', 'Couleurs et dégradés'],
    'نوع التعبئة:': ['Fill type:', 'Type de remplissage :'],
    'لون صلب (Solid)': ['Solid color', 'Couleur unie'],
    'صورة (Image Fill)': ['Image fill', 'Remplissage par image'],
    'اللون:': ['Color:', 'Couleur :'],
    'نوع التدرج:': ['Gradient type:', 'Type de dégradé :'],
    'خطي (Linear)': ['Linear', 'Linéaire'],
    'شعاعي (Radial)': ['Radial', 'Radial'],
    'اختر صورة لتعبئة الشكل': ['Choose an image to fill the shape', 'Choisir une image pour remplir la forme'],
    'طريقة الملء:': ['Fill mode:', 'Mode de remplissage :'],
    'تغطية كاملة (Cover)': ['Cover', 'Couvrir'],
    'احتواء (Contain)': ['Contain', 'Contenir'],
    'تكرار (Tile)': ['Tile', 'Répéter'],
    'تعديل نقاط الشكل': ['Edit shape points', 'Modifier les points de la forme'],
    'إضافة نقطة': ['Add point', 'Ajouter un point'],
    'حذف نقطة': ['Delete point', 'Supprimer le point'],
    'انحناء الأطراف:': ['Corner curvature:', 'Courbure des angles :'],
    'تنسيق الخط والنص': ['Text and font formatting', 'Mise en forme du texte et de la police'],
    'نوع الخط:': ['Font family:', 'Famille de police :'],
    'الإسكندرية - Alexandria': ['Alexandria', 'Alexandria'],
    'القاهرة - Cairo': ['Cairo', 'Cairo'],
    'تجوال - Tajawal': ['Tajawal', 'Tajawal'],
    'المرعي - Almarai': ['Almarai', 'Almarai'],
    'تشانغا - Changa': ['Changa', 'Changa'],
    'آي بي إم بلكس - IBM Plex': ['IBM Plex', 'IBM Plex'],
    'مدى - Mada': ['Mada', 'Mada'],
    'ريدكس - Readex Pro': ['Readex Pro', 'Readex Pro'],
    'كوفي حديث - Noto Kufi': ['Noto Kufi', 'Noto Kufi'],
    'ريم كوفي - Reem Kufi': ['Reem Kufi', 'Reem Kufi'],
    'كوفام - Kufam': ['Kufam', 'Kufam'],
    'المسيري - El Messiri': ['El Messiri', 'El Messiri'],
    'قاهري - Qahiri': ['Qahiri', 'Qahiri'],
    'أميري - Amiri': ['Amiri', 'Amiri'],
    'نسخ - Noto Naskh': ['Noto Naskh', 'Noto Naskh'],
    'ميرزا - Mirza': ['Mirza', 'Mirza'],
    'هارمتان - Harmattan': ['Harmattan', 'Harmattan'],
    'مركزي - Markazi Text': ['Markazi Text', 'Markazi Text'],
    'لاله زار - Lalezar': ['Lalezar', 'Lalezar'],
    'مرحي - Marhey': ['Marhey', 'Marhey'],
    'رقّاص - Rakkas': ['Rakkas', 'Rakkas'],
    'جمهورية - Jomhuria': ['Jomhuria', 'Jomhuria'],
    'كاتبة - Katibeh': ['Katibeh', 'Katibeh'],
    'ليموناضة - Lemonada': ['Lemonada', 'Lemonada'],
    'بالو - Baloo Bhaijaan': ['Baloo Bhaijaan', 'Baloo Bhaijaan'],
    'عارف رقعة - Aref Ruqaa': ['Aref Ruqaa', 'Aref Ruqaa'],
    'عارف رقعة إنك - Aref Ruqaa Ink': ['Aref Ruqaa Ink', 'Aref Ruqaa Ink'],
    'رفع خط من جهازك': ['Upload a font from your device', 'Importer une police depuis votre appareil'],
    'حجم الخط:': ['Font size:', 'Taille de police :'],
    'تباعد الحروف:': ['Letter spacing:', 'Espacement des lettres :'],
    'ارتفاع السطر:': ['Line height:', 'Hauteur de ligne :'],
    'الوزن:': ['Weight:', 'Graisse :'],
    'عادي': ['Regular', 'Normal'],
    'غامق': ['Bold', 'Gras'],
    'الأسلوب:': ['Style:', 'Style :'],
    'مائل': ['Italic', 'Italique'],
    'المحاذاة:': ['Alignment:', 'Alignement :'],
    'يمين': ['Right', 'Droite'],
    'وسط': ['Center', 'Centre'],
    'يسار': ['Left', 'Gauche'],
    'التزيين:': ['Decoration:', 'Décoration :'],
    'بدون': ['None', 'Aucune'],
    'تسطير': ['Underline', 'Souligné'],
    'شطب': ['Strikethrough', 'Barré'],
    'المحاذاة السريعة للنص:': ['Quick text alignment:', 'Alignement rapide du texte :'],
    'خصائص الصورة': ['Image properties', 'Propriétés de l’image'],
    'قص الصورة': ['Crop image', 'Recadrer l’image'],
    'إلغاء القص': ['Cancel crop', 'Annuler le recadrage'],
    'فتح لوحة الفلاتر والتأثيرات': ['Open filters and effects panel', 'Ouvrir le panneau des filtres et effets'],
    'المحاذاة السريعة:': ['Quick alignment:', 'Alignement rapide :'],
    'أفقي': ['Horizontal', 'Horizontal'],
    'عمودي': ['Vertical', 'Vertical'],
    'الترتيب:': ['Order:', 'Ordre :'],
    'للخلف': ['Send backward', 'Reculer'],
    'للأمام': ['Bring forward', 'Avancer'],
    'الانعكاس:': ['Flip:', 'Retourner :'],
    'الظلال والحدود': ['Shadows and borders', 'Ombres et bordures'],
    'لون الحدود (Stroke):': ['Stroke color:', 'Couleur du contour :'],
    'سمك الحدود:': ['Border width:', 'Épaisseur de la bordure :'],
    'تفعيل الظل الخارجي:': ['Enable outer shadow:', 'Activer l’ombre extérieure :'],
    'لون الظل:': ['Shadow color:', 'Couleur de l’ombre :'],
    'درجة الضبابية:': ['Blur amount:', 'Niveau de flou :'],
    'تخصيص رمز QR': ['Customize QR code', 'Personnaliser le code QR'],
    'لون المربعات:': ['Module color:', 'Couleur des modules :'],
    'الخصائص العامة': ['General properties', 'Propriétés générales'],
    'العرض:': ['Width:', 'Largeur :'],
    'الارتفاع:': ['Height:', 'Hauteur :'],
    'الدوران الثنائي 2D:': ['2D rotation:', 'Rotation 2D :'],
    'الشفافية:': ['Opacity:', 'Opacité :'],
    'القياس X:': ['Scale X:', 'Échelle X :'],
    'القياس Y:': ['Scale Y:', 'Échelle Y :'],
    'التدوير ثلاثي الأبعاد 3D': ['3D rotation', 'Rotation 3D'],
    'دوران المحور أفقي X (إمالة للأعلى/الأسفل):': ['Horizontal X-axis rotation (tilt up/down):', 'Rotation autour de l’axe X (inclinaison haut/bas) :'],
    'دوران المحور عمودي Y (التفاف يميناً/يساراً):': ['Vertical Y-axis rotation (turn right/left):', 'Rotation autour de l’axe Y (vers la droite/gauche) :'],
    'دوران المحور Z (دوران عادي):': ['Z-axis rotation (standard rotation):', 'Rotation autour de l’axe Z (rotation standard) :'],
    'إعادة تعيين الدوران': ['Reset rotation', 'Réinitialiser la rotation'],
    'اختر شكلاً هندسياً': ['Choose a geometric shape', 'Choisir une forme géométrique'],
    'رفع صورة جديدة': ['Upload a new image', 'Importer une nouvelle image'],
    'لا توجد صور بعد. ارفع صورة لإضافتها هنا لاستخدامها لاحقاً.': ['No images yet. Upload an image to add it here for later use.', 'Aucune image pour le moment. Importez-en une pour l’ajouter ici et l’utiliser plus tard.'],
    '1. اختيار الصيغة': ['1. Choose a format', '1. Choisir un format'],
    'صور': ['Images', 'Images'],
    'طباعة ومستندات': ['Print and documents', 'Impression et documents'],
    'PDF عرض': ['PDF for viewing', 'PDF pour consultation'],
    'PDF طباعة': ['PDF for print', 'PDF pour impression'],
    'مشاريع وبيانات': ['Projects and data', 'Projets et données'],
    '2. الجودة والأبعاد': ['2. Quality and dimensions', '2. Qualité et dimensions'],
    'مقياس الحجم:': ['Scale:', 'Échelle :'],
    'جودة الضغط (JPEG/WebP):': ['Compression quality (JPEG/WebP):', 'Qualité de compression (JPEG/WebP) :'],
    'خلفية شفافة (PNG فقط)': ['Transparent background (PNG only)', 'Arrière-plan transparent (PNG uniquement)'],
    'خيارات الطباعة الاحترافية': ['Professional print options', 'Options d’impression professionnelle'],
    'علامات القص والحواف (Crop Marks + Bleed)': ['Crop marks and bleed', 'Repères de coupe et fond perdu'],
    'محاكاة CMYK بجودة 300 DPI': ['CMYK simulation at 300 DPI', 'Simulation CMJN à 300 DPI'],
    '3. خيارات إضافية': ['3. Additional options', '3. Options supplémentaires'],
    'الوجه المراد تصديره:': ['Side to export:', 'Côté à exporter :'],
    'الوجه الأمامي فقط': ['Front only', 'Recto uniquement'],
    'الوجه الخلفي فقط': ['Back only', 'Verso uniquement'],
    'الوجهين معاً': ['Both sides', 'Recto et verso'],
    'تصدير كل طبقة كملف PNG منفصل': ['Export each layer as a separate PNG file', 'Exporter chaque calque dans un fichier PNG distinct'],
    'الحجم التقديري': ['Estimated size', 'Taille estimée'],
    'تحميل الآن': ['Download now', 'Télécharger maintenant'],
    'نسبة العرض للارتفاع:': ['Aspect ratio:', 'Rapport hauteur/largeur :'],
    'حر': ['Free', 'Libre'],
    '1:1 مربع': ['1:1 square', 'Carré 1:1'],
    'بطاقة عمل': ['Business card', 'Carte de visite'],
    'تطبيق القص': ['Apply crop', 'Appliquer le recadrage'],
    'الفلاتر والتأثيرات': ['Filters and effects', 'Filtres et effets'],
    'التأثيرات تُطبق مباشرة وحياً على الصورة داخل البطاقة. يمكن تفعيل أكثر من فلتر وضبط الشرائح معاً.': ['Effects are applied live to the image on the card. You can enable multiple filters and adjust their sliders together.', 'Les effets sont appliqués en direct à l’image de la carte. Vous pouvez activer plusieurs filtres et régler leurs curseurs simultanément.'],
    'فلاتر جاهزة (اضغط للتفعيل/الإلغاء):': ['Presets (click to enable/disable):', 'Filtres prédéfinis (cliquer pour activer/désactiver) :'],
    'تدرج رمادي': ['Grayscale', 'Niveaux de gris'],
    'سيبيا': ['Sepia', 'Sépia'],
    'عكس الألوان': ['Invert colors', 'Inverser les couleurs'],
    'أبيض وأسود': ['Black and white', 'Noir et blanc'],
    'عتيق Vintage': ['Vintage', 'Vintage'],
    'زيادة الحدة': ['Sharpen', 'Renforcer la netteté'],
    'تشويش Noise': ['Noise', 'Bruit'],
    'تبكسل': ['Pixelate', 'Pixelliser'],
    'ضبط دقيق (Sliders):': ['Fine adjustments:', 'Réglages fins :'],
    'السطوع Brightness': ['Brightness', 'Luminosité'],
    'التباين Contrast': ['Contrast', 'Contraste'],
    'التشبع Saturation': ['Saturation', 'Saturation'],
    'درجة اللون Hue': ['Hue', 'Teinte'],
    'التمويه Blur': ['Blur', 'Flou'],
    'الوضوح Gamma R': ['Gamma R', 'Gamma R'],
    'إعادة تعيين الكل': ['Reset all', 'Tout réinitialiser']
  };

  const settingsTranslations = {
    'فتح القائمة': ['Open menu', 'Ouvrir le menu'],
    'قائمة الملاحة الرئيسية': ['Main navigation', 'Navigation principale'],
    'صورة الحساب': ['Account picture', 'Photo du compte'],
    'الحساب غير نشط': ['Account inactive', 'Compte inactif'],
    'الصفحة الرئيسية': ['Home page', 'Page d’accueil'],
    'فتح البحث في الإعدادات': ['Open settings search', 'Ouvrir la recherche dans les paramètres'],
    'ابحث في الإعدادات...': ['Search settings...', 'Rechercher dans les paramètres…'],
    'بحث في الإعدادات': ['Search settings', 'Rechercher dans les paramètres'],
    'المعلومات الشخصية': ['Personal information', 'Informations personnelles'],
    'اكتمال المعلومات الشخصية': ['Profile completion', 'Profil complété'],
    'نسبة اكتمال المعلومات الشخصية': ['Profile completion percentage', 'Pourcentage de complétion du profil'],
    'إظهار عنوان IP': ['Show IP address', 'Afficher l’adresse IP'],
    'موقعك': ['Your location', 'Votre emplacement'],
    'تفاصيل الحساب والجهاز': ['Account and device details', 'Détails du compte et de l’appareil'],
    'حالة الحساب': ['Account status', 'État du compte'],
    'تسجيل الدخول وكلمة المرور': ['Sign-in and password', 'Connexion et mot de passe'],
    'البيانات والخصوصية': ['Data and privacy', 'Données et confidentialité'],
    'الأشخاص والمشاركة': ['People and sharing', 'Personnes et partage'],
    'إعدادات الحساب': ['Account settings', 'Paramètres du compte'],
    'حسابي': ['My account', 'Mon compte'],
    'جارٍ تحميل المعلومات...': ['Loading information...', 'Chargement des informations…'],
    'المحفظة والاشتراكات': ['Wallet and subscriptions', 'Portefeuille et abonnements'],
    'الأمان والوصول': ['Security and access', 'Sécurité et accès'],
    'الخصوصية والمشاركة': ['Privacy and sharing', 'Confidentialité et partage'],
    'خطط الاشتراك والمدفوعات': ['Subscription plans and payments', 'Abonnements et paiements'],
    'اختر الخطة المناسبة لاحتياجاتك واستفد من جميع الميزات المتقدمة.': ['Choose a plan that suits your needs and enjoy all the advanced features.', 'Choisissez la formule adaptée à vos besoins et profitez de toutes les fonctionnalités avancées.'],
    'المجانية': ['Free', 'Gratuite'],
    'تنشئة تجربة أولية واستكشاف الخصائص الأساسية.': ['Get started and explore the essential features.', 'Commencez et découvrez les fonctionnalités essentielles.'],
    '/ شهرياً': ['/ month', '/ mois'],
    'وصول للخدمات الأساسية': ['Access to essential services', 'Accès aux services essentiels'],
    'دعم عبر البريد الإلكتروني': ['Email support', 'Assistance par e-mail'],
    'معالجة سريعة للأوامر': ['Fast request processing', 'Traitement rapide des demandes'],
    'تحليلات وإحصائيات متقدمة': ['Advanced analytics and statistics', 'Analyses et statistiques avancées'],
    'خطتك الحالية': ['Your current plan', 'Votre formule actuelle'],
    'الأكثر شعبية': ['Most popular', 'La plus populaire'],
    'الاحترافية (Pro)': ['Professional (Pro)', 'Professionnelle (Pro)'],
    'مثالية للمستقلين والمحترفين الذين يبحثون عن أداء أعلى.': ['Ideal for freelancers and professionals looking for greater performance.', 'Idéale pour les indépendants et les professionnels qui recherchent de meilleures performances.'],
    'جميع مميزات الخطة المجانية': ['Everything in the Free plan', 'Tous les avantages de la formule gratuite'],
    'دعم فني مباشر 24/7': ['24/7 live technical support', 'Assistance technique en direct 24 h/24 et 7 j/7'],
    'تحليلات وتقارير شهرية': ['Analytics and monthly reports', 'Analyses et rapports mensuels'],
    'الترقية الآن': ['Upgrade now', 'Passer à la formule supérieure'],
    'الأعمال (Enterprise)': ['Business (Enterprise)', 'Entreprise (Enterprise)'],
    'للفرق والشركات التي تحتاج سعة غير محدودة وخيارات مخصصة.': ['For teams and companies that need unlimited capacity and custom options.', 'Pour les équipes et entreprises qui ont besoin d’une capacité illimitée et d’options personnalisées.'],
    'كل مميزات الخطة الاحترافية': ['Everything in the Professional plan', 'Tous les avantages de la formule Professionnelle'],
    'عدد غير محدود من المستخدمين': ['Unlimited users', 'Nombre illimité d’utilisateurs'],
    'مدير حساب مخصص': ['Dedicated account manager', 'Responsable de compte dédié'],
    'ربط مخصص عبر API': ['Custom API integration', 'Intégration API personnalisée'],
    'تواصل مع المبيعات': ['Contact sales', 'Contacter l’équipe commerciale'],
    'مقارنة شاملة بين الخطط': ['Compare plans', 'Comparer les formules'],
    'الميزة / الخاصية': ['Feature', 'Fonctionnalité'],
    'الاحترافية': ['Professional', 'Professionnelle'],
    'الأعمال': ['Business', 'Entreprise'],
    'عدد المشاريع المتاحة': ['Available projects', 'Nombre de projets disponibles'],
    '3 مشاريع': ['3 projects', '3 projets'],
    '50 مشروع': ['50 projects', '50 projets'],
    'غير محدود': ['Unlimited', 'Illimité'],
    'سعة التخزين السحابي': ['Cloud storage capacity', 'Capacité de stockage cloud'],
    'الدعم الفني': ['Technical support', 'Assistance technique'],
    'بريد إلكتروني': ['Email', 'E-mail'],
    'أولوية رد (24/7)': ['Priority response (24/7)', 'Réponse prioritaire (24 h/24 et 7 j/7)'],
    'مدير حساب خاص': ['Dedicated account manager', 'Responsable de compte dédié'],
    'الوصول للـ API': ['API access', 'Accès à l’API'],
    'الأسئلة الشائعة': ['Frequently asked questions', 'Foire aux questions'],
    'هل يمكنني تغيير خطة اشتراكي أو إلغاؤها في أي وقت؟': ['Can I change or cancel my subscription at any time?', 'Puis-je modifier ou résilier mon abonnement à tout moment ?'],
    'نعم، يمكنك ترقية حسابك، تخفيضه، أو إلغاء الاشتراك تماماً في أي وقت عبر إعدادات المحفظة والاشتراكات.': ['Yes. You can upgrade, downgrade, or cancel your subscription at any time in Wallet and subscriptions settings.', 'Oui. Vous pouvez changer de formule ou résilier votre abonnement à tout moment dans les paramètres Portefeuille et abonnements.'],
    'ما هي طرق الدفع المتاحة؟': ['What payment methods are available?', 'Quels moyens de paiement sont disponibles ?'],
    'نقبل بطاقات الائتمان (Visa, Mastercard)، بالإضافة إلى PayPal و Apple Pay.': ['We accept Visa and Mastercard, as well as PayPal and Apple Pay.', 'Nous acceptons les cartes Visa et Mastercard, ainsi que PayPal et Apple Pay.'],
    'هل توجد أي رسوم خفية؟': ['Are there any hidden fees?', 'Y a-t-il des frais cachés ?'],
    'لا، الأسعار الموضحة أعلاه هي كل ما ستدفعه فقط دون أي تكاليف إضافية غير معلنة.': ['No. The prices shown above are all you pay; there are no undisclosed additional costs.', 'Non. Les prix indiqués ci-dessus sont les seuls montants à payer, sans frais supplémentaires non annoncés.'],
    'موثوقية المعلومات الشخصية': ['Personal information reliability', 'Fiabilité des informations personnelles'],
    'يحتاج إلى تحسين': ['Needs improvement', 'À améliorer'],
    'عنوان IP المستخدم (مخفي)': ['Current IP address (hidden)', 'Adresse IP actuelle (masquée)'],
    'غير متاح': ['Unavailable', 'Indisponible'],
    'نوع الجهاز': ['Device type', 'Type d’appareil'],
    'جارٍ الكشف...': ['Detecting...', 'Détection…'],
    'الدولة': ['Country', 'Pays'],
    'المدينة': ['City', 'Ville'],
    'المنطقة': ['Region', 'Région'],
    'مزوّد الشبكة': ['Network provider', 'Fournisseur réseau'],
    'المتصفح': ['Browser', 'Navigateur'],
    'نظام التشغيل': ['Operating system', 'Système d’exploitation'],
    'اللغة والمنطقة': ['Language and region', 'Langue et région'],
    'المنطقة الزمنية': ['Time zone', 'Fuseau horaire'],
    'سرعة الاتصال': ['Connection speed', 'Vitesse de connexion'],
    'آخر تسجيل دخول': ['Last sign-in', 'Dernière connexion'],
    'آخر تغيير لكلمة المرور': ['Last password change', 'Dernière modification du mot de passe'],
    'الأجهزة المسجلة': ['Registered devices', 'Appareils enregistrés'],
    'الجهاز الحالي فقط': ['Current device only', 'Appareil actuel uniquement'],
    'آخر الأنشطة': ['Recent activity', 'Activité récente'],
    'لا يوجد سجل أنشطة محفوظ.': ['No saved activity history.', 'Aucun historique d’activité enregistré.'],
    'تسجيل الخروج من جميع الأجهزة': ['Sign out of all devices', 'Se déconnecter de tous les appareils'],
    'تنبيه الجهاز الجديد: متوقف': ['New device alert: off', 'Alerte de nouvel appareil : désactivée'],
    'مشاركة الموقع: متوقفة': ['Location sharing: off', 'Partage de la localisation : désactivé'],
    'إدارة بيانات الدخول وإجراءات استعادة الوصول بشكل آمن.': ['Securely manage sign-in details and account recovery.', 'Gérez en toute sécurité vos identifiants et la récupération de votre compte.'],
    'تحكم في إعدادات الخصوصية والبيانات ومشاركة المعلومات.': ['Control privacy, data, and information-sharing settings.', 'Gérez les paramètres de confidentialité, de données et de partage d’informations.'],
    'إدارة جهات الاتصال وإعدادات المشاركة مع الأشخاص الآخرين.': ['Manage contacts and sharing settings with other people.', 'Gérez vos contacts et les paramètres de partage avec d’autres personnes.'],
    'غير متاح حاليًا': ['Currently unavailable', 'Indisponible pour le moment'],
    'حاسوب': ['Computer', 'Ordinateur'],
    'لا توجد معلومات متاحة': ['No information available', 'Aucune information disponible'],
    'ح': ['H', 'H'],
    'إدارة المعلومات الأساسية والوصول السريع إلى إعدادات الحساب.': ['Manage basic information and quickly access account settings.', 'Gérez les informations essentielles et accédez rapidement aux paramètres du compte.']
  };

  const showcaseWordTranslations = {
    'شعار': ['Logo', 'Logo'],
    'انستغرام': ['Instagram', 'Instagram'],
    'معلومة': ['Information', 'Information'],
    'وصف': ['Description', 'Description'],
    'ملاحظة': ['Note', 'Remarque'],
    'عنصر': ['Element', 'Élément'],
    'منصة': ['Platform', 'Plateforme'],
    'اسم': ['Name', 'Nom'],
    'نموذج': ['Template', 'Modèle'],
    'قائمة': ['List', 'Liste'],
    'حقل': ['Field', 'Champ'],
    'بيانات': ['Data', 'Données'],
    'بطاقة': ['Card', 'Carte'],
    'رابط': ['Link', 'Lien'],
    'نص': ['Text', 'Texte'],
    'عرض': ['Display', 'Affichage'],
    'خدمة': ['Service', 'Service'],
    'مثال': ['Example', 'Exemple'],
    'تجريب': ['Demo', 'Démo'],
    'محتوى': ['Content', 'Contenu'],
    'عنوان': ['Title', 'Titre'],
    'تفاصيل': ['Details', 'Détails'],
    'استكشف': ['Explore', 'Explorez'],
    'مجموعة': ['collection', 'collection'],
    'من': ['of', 'de'],
    'التصاميم': ['designs', 'modèles'],
    'الاحترافية': ['professional', 'professionnels'],
    'التي': ['that', 'qui'],
    'تجمع': ['combine', 'associent'],
    'بين': ['between', 'entre'],
    'الهوية': ['identity', 'identité'],
    'الرقمية': ['digital', 'numérique'],
    'والتجربة': ['and experience', 'et expérience'],
    'المميزة': ['distinctive', 'remarquable'],
    'عبر': ['through', 'via'],
    'اختر': ['Choose', 'Choisissez'],
    'أو': ['or', 'ou'],
    'تصميماً': ['a design', 'un modèle'],
    'للمتابعة': ['to continue', 'pour continuer'],
    'إلى': ['to', 'à'],
    'الخطوة': ['step', 'étape'],
    'التالية': ['next', 'suivante'],
    'تأكيد': ['Confirm', 'Confirmer'],
    'الاختيار': ['selection', 'la sélection']
  };

  const showcaseTranslations = {
    'استكشف مجموعة من التصاميم الاحترافية التي تجمع بين الهوية الرقمية والتجربة المميزة عبر QR وNFC.': ['Explore a collection of professional designs that bring together digital identity and a distinctive QR and NFC experience.', 'Découvrez une collection de créations professionnelles qui associent identité numérique et expérience QR et NFC remarquable.'],
    'اختر بطاقة أو تصميماً للمتابعة إلى الخطوة التالية.': ['Choose a card or design to continue to the next step.', 'Choisissez une carte ou un modèle pour passer à l’étape suivante.'],
    'تأكيد الاختيار': ['Confirm selection', 'Confirmer la sélection'],
    '© 2026 Smart Designs Showcase - اسم ملاحظة عنوان بيانات عنصر حقل عرض.': ['© 2026 Smart Designs Showcase — Name, note, title, data, element, field, and display.', '© 2026 Smart Designs Showcase — Nom, remarque, titre, données, élément, champ et affichage.']
  };

  Object.entries(settingsTranslations).forEach(([arabic, [english, french]]) => {
    arToEn[arabic] = english;
    arToFr[arabic] = french;
  });
  Object.entries(showcaseTranslations).forEach(([arabic, [english, french]]) => {
    arToEn[arabic] = english;
    arToFr[arabic] = french;
  });
  Object.entries(pageTranslations).forEach(([arabic, [english, french]]) => {
    arToEn[arabic] = english;
    arToFr[arabic] = french;
  });
  Object.entries(editorTranslations).forEach(([arabic, [english, french]]) => {
    arToEn[arabic] = english;
    arToFr[arabic] = french;
  });

  const humanVerificationTranslations = {
    'تم رصد كلمة غير لائقة، الرجاء تعديل النص.': ['An inappropriate word was detected. Please revise the text.', 'Un mot inapproprié a été détecté. Veuillez modifier le texte.'],
    'تم رصد رابط يبدو مشبوهاً، تأكد من صحته أو أزله.': ['A suspicious link was detected. Check it or remove it.', 'Un lien suspect a été détecté. Vérifiez-le ou supprimez-le.'],
    'التحقق من أنك إنسان': ['Verify that you are human', 'Vérifiez que vous êtes humain'],
    'إجراء التحقق من الأمان': ['Security verification', 'Vérification de sécurité'],
    'للحفاظ على أمان المنصة، يرجى إكمال التحقق قبل المتابعة.': ['To keep the platform secure, please complete verification to continue.', 'Pour assurer la sécurité de la plateforme, veuillez terminer la vérification pour continuer.'],
    'تم رصد عدة مخالفات. أكمل التحقق للمتابعة.': ['Multiple violations were detected. Complete verification to continue.', 'Plusieurs infractions ont été détectées. Effectuez la vérification pour continuer.'],
    'جارٍ تحميل التحقق...': ['Loading verification...', 'Chargement de la vérification...'],
    'جارٍ التحقق...': ['Verifying...', 'Vérification en cours...'],
    'تعذر إكمال التحقق. تأكد من إعداد reCAPTCHA ثم حاول مرة أخرى.': ['Verification could not be completed. Check the reCAPTCHA configuration and try again.', 'La vérification a échoué. Vérifiez la configuration reCAPTCHA et réessayez.'],
    'انتهت صلاحية التحقق. حاول مرة أخرى.': ['Verification expired. Try again.', 'La vérification a expiré. Réessayez.'],
    'تعذر تحميل التحقق. تحقق من اتصالك وحاول مجددًا.': ['Unable to load verification. Check your connection and try again.', 'Impossible de charger la vérification. Vérifiez votre connexion et réessayez.'],
    'تعذر عرض التحقق. حاول تحديث الصفحة.': ['Unable to display verification. Try refreshing the page.', 'Impossible d’afficher la vérification. Actualisez la page.'],
    'تعذر تحميل التحقق. تأكد من إعداد مفاتيح reCAPTCHA.': ['Unable to load verification. Check the reCAPTCHA keys configuration.', 'Impossible de charger la vérification. Vérifiez la configuration des clés reCAPTCHA.']
  };
  Object.entries(humanVerificationTranslations).forEach(([arabic, [english, french]]) => {
    arToEn[arabic] = english;
    arToFr[arabic] = french;
  });

  const enToFr = Object.fromEntries(Object.entries(arToEn)
    .filter(([ar]) => arToFr[ar])
    .map(([ar, en]) => [en, arToFr[ar]]));
  const frToEn = Object.fromEntries(Object.entries(arToFr)
    .filter(([ar]) => arToEn[ar])
    .map(([ar, fr]) => [fr, arToEn[ar]]));
  const enToAr = Object.fromEntries(Object.entries(arToEn).map(([ar, en]) => [en, ar]));
  const frToAr = Object.fromEntries(Object.entries(arToFr).map(([ar, fr]) => [fr, ar]));

  const ignoreTags = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE'];
  const arabicText = /[\u0600-\u06ff]/;
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  const reportedMissingTranslations = new Set();
  const originalDocumentTitle = document.title;

  function parseQueryLang() {
    const params = new URLSearchParams(location.search);
    const lang = params.get('lang');
    return supportedLangs.includes(lang) ? lang : null;
  }

  function parsePathLang(pathname) {
    const normalized = pathname.replace(/^\/+/, '');
    const parts = normalized.split('/');
    if (parts.length >= 2 && supportedLangs.includes(parts[0])) {
      return parts[0];
    }
    return null;
  }

  function stripLangPrefix(pathname) {
    const normalized = pathname.replace(/^\/+/, '');
    const parts = normalized.split('/');
    if (parts.length >= 2 && supportedLangs.includes(parts[0])) {
      return '/' + parts.slice(1).join('/');
    }
    return pathname.startsWith('/') ? pathname : '/' + pathname;
  }

  const arCountryCodes = new Set(['AE', 'BH', 'DZ', 'EG', 'IQ', 'JO', 'KW', 'LB', 'LY', 'MA', 'MR', 'OM', 'PS', 'QA', 'SA', 'SD', 'SY', 'TN', 'YE']);

  async function detectLangByIp() {
    if (location.protocol !== 'https:') return null;
    try {
      const response = await fetch('https://ipapi.co/json/', { cache: 'force-cache' });
      if (!response.ok) return null;
      const data = await response.json();
      const countryCode = (data.country_code || '').toUpperCase();
      return arCountryCodes.has(countryCode) ? 'ar' : 'en';
    } catch {
      return null;
    }
  }

  function getBrowserLang() {
    const navLang = navigator.language || navigator.userLanguage || '';
    const browserLang = navLang.split('-')[0].toLowerCase();
    if (supportedLangs.includes(browserLang)) return browserLang;
    return 'en';
  }

  function buildLangPath(lang) {
    let actualPath = stripLangPrefix(location.pathname);
    actualPath = actualPath === '/' ? '/index.html' : actualPath;
    const params = new URLSearchParams(location.search);
    params.set('lang', lang);
    return actualPath + (params.toString() ? '?' + params.toString() : '');
  }

  function getStoredLang() {
    try {
      const storedLang = localStorage.getItem(storageKey);
      return supportedLangs.includes(storedLang) ? storedLang : null;
    } catch {
      return null;
    }
  }

  function getSettings() {
    try {
      const stored = JSON.parse(localStorage.getItem(settingsStorageKey) || '{}');
      return { ...defaultSettings, ...stored, theme: 'light' };
    } catch {
      return { ...defaultSettings };
    }
  }

  function saveSettings(settings) {
    try {
      const settingsToStore = {
        region: settings.region,
        scale: settings.scale
      };
      localStorage.setItem(settingsStorageKey, JSON.stringify(settingsToStore));
    } catch {
      // Private browsing can disable localStorage.
    }
  }

  function resolveTheme(theme) {
    return 'light';
  }

  function getRegion(settings) {
    if (settings.region !== 'auto') return settings.region;
    return navigator.language || (currentLang === 'ar' ? 'ar-SA' : 'en-US');
  }

  function applySystemSettings() {
    const settings = getSettings();
    const root = document.documentElement;
    const theme = resolveTheme(settings.theme);
    const scale = { small: '0.9', normal: '1', large: '1.1' }[settings.scale] || '1';

    root.dataset.theme = theme;
    root.dataset.themePreference = 'light';
    root.style.setProperty('--ndex-ui-scale', scale);
    root.style.setProperty('--ndex-locale', getRegion(settings));
    root.style.colorScheme = theme;
    root.style.fontSize = `${Number(scale) * 100}%`;
  }

  function applySettings(settings) {
    const nextSettings = { ...defaultSettings, ...settings };
    saveSettings(nextSettings);
    applySystemSettings();
    window.dispatchEvent(new CustomEvent('settingschange', { detail: nextSettings }));
  }

  function formatDate(value, options) {
    return new Intl.DateTimeFormat(getRegion(getSettings()), options).format(new Date(value));
  }

  function formatCurrency(value, currency, options) {
    const locale = getRegion(getSettings());
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency || (locale.startsWith('ar') ? 'SAR' : 'USD'),
      ...options
    }).format(value);
  }

  function getPageKey() {
    const pathname = stripLangPrefix(location.pathname);
    const actualPath = pathname === '/' ? '/index.html' : pathname;
    if (titleMap[actualPath]) return actualPath;
    const fileName = actualPath.split('/').pop();
    return titleMap['/' + fileName] ? '/' + fileName : actualPath;
  }

  function setDocumentTitle(lang) {
    const pageKey = getPageKey();
    const titles = titleMap[pageKey] || {};
    const sourceTitle = titles.ar || titles.en || originalDocumentTitle;
    document.title = titles[lang] || translateText(sourceTitle, lang);
  }

  function reportMissingTranslation(text, lang) {
    const key = lang + ':' + text;
    if (reportedMissingTranslations.has(key)) return;
    reportedMissingTranslations.add(key);
    console.warn(`[i18n] Missing ${lang} translation:`, text);
  }

  function translateText(text, lang) {
    const value = text.trim();
    if (!value) return text;
    if (lang === 'ar') return frToAr[value] || enToAr[value] || text;

    if (/\/N-dex\/step1\.html$/i.test(location.pathname)) {
      let hasUnknownWord = false;
      const translated = value.replace(/[\u0600-\u06ff]+/g, word => {
        const translation = showcaseWordTranslations[word];
        if (!translation) {
          hasUnknownWord = true;
          return word;
        }
        return translation[lang === 'fr' ? 1 : 0];
      });
      if (!hasUnknownWord && translated !== value) return translated;
    }

    if (/^الصفحة\s+\d+$/.test(value)) {
      const number = value.match(/\d+/)[0];
      return `Page ${number}`;
    }
    if (/^(?:فتح|افتح) تفاصيل الصفحة\s+\d+$/.test(value)) {
      const number = value.match(/\d+/)[0];
      return lang === 'fr' ? `Ouvrir les détails de la page ${number}` : `Open page ${number} details`;
    }
    if (/^عرض تفاصيل الصفحة\s+\d+$/.test(value)) {
      const number = value.match(/\d+/)[0];
      return lang === 'fr' ? `Voir les détails de la page ${number}` : `View page ${number} details`;
    }
    const detailMatch = value.match(/^(?:فتح|افتح) تفاصيل (.+)$/);
    if (detailMatch) {
      const item = translateText(detailMatch[1], lang);
      return lang === 'fr' ? `Ouvrir les détails de ${item}` : `Open details for ${item}`;
    }
    if (/^وصف موجز للصفحة\s+\d+/.test(value)) {
      const number = value.match(/\d+/)[0];
      return lang === 'fr' ? `Brève description de la page ${number}.` : `Brief description of page ${number}.`;
    }
    if (/^\d+\s*\/\s*\d+\s+كلمات$/.test(value)) {
      const numbers = value.match(/\d+/g);
      return lang === 'fr' ? `${numbers[0]} / ${numbers[1]} mots` : `${numbers[0]} / ${numbers[1]} words`;
    }

    const translated = lang === 'fr'
      ? arToFr[value] || enToFr[value]
      : arToEn[value] || frToEn[value];
    if (translated) return translated;
    if (!arabicText.test(value)) return text;

    reportMissingTranslation(value, lang === 'fr' ? 'French' : 'English');
    return lang === 'fr' ? 'Traduction indisponible' : 'Translation unavailable';
  }

  function originalText(node, lang) {
    if (originalTextNodes.has(node)) return originalTextNodes.get(node);
    const value = node.nodeValue;
    const trimmed = value.trim();
    const source = lang === 'fr'
      ? frToAr[trimmed] || enToAr[trimmed] || value
      : lang === 'en'
        ? enToAr[trimmed] || frToAr[trimmed] || value
        : value;
    originalTextNodes.set(node, source);
    return source;
  }

  function originalAttribute(el, name, lang) {
    let values = originalAttributes.get(el);
    if (!values) {
      values = new Map();
      originalAttributes.set(el, values);
    }
    if (values.has(name)) return values.get(name);

    const value = el.getAttribute(name) ?? (name === 'value' ? el.value : '');
    const trimmed = value.trim();
    const source = lang === 'fr'
      ? frToAr[trimmed] || enToAr[trimmed] || value
      : lang === 'en'
        ? enToAr[trimmed] || frToAr[trimmed] || value
        : value;
    values.set(name, source);
    return source;
  }

  function translateAttributes(lang, root = document) {
    const selector = '[placeholder], [title], [aria-label], [alt], input[type="button"], input[type="submit"], input[type="reset"]';
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) {
      if (root.matches(selector)) elements.push(root);
      elements.push(...root.querySelectorAll(selector));
    } else {
      elements.push(...root.querySelectorAll(selector));
    }

    elements.forEach(el => {
      ['placeholder', 'title', 'aria-label', 'alt'].forEach(name => {
        if (el.hasAttribute(name)) {
          const translated = translateText(originalAttribute(el, name, lang), lang);
          if (el.getAttribute(name) !== translated) el.setAttribute(name, translated);
        }
      });
      if (/^(button|submit|reset)$/i.test(el.type || '')) {
        el.value = translateText(originalAttribute(el, 'value', lang), lang);
      }
    });
  }

  function translateByAttributes(lang, root = document) {
    const selector = '[data-ar][data-en], [data-i18n], [data-i18n-placeholder]';
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) {
      if (root.matches(selector)) elements.push(root);
      elements.push(...root.querySelectorAll(selector));
    } else {
      elements.push(...root.querySelectorAll(selector));
    }

    elements.forEach(el => {
      if (el.hasAttribute('data-ar') && el.hasAttribute('data-en')) {
        const arabic = el.dataset.ar;
        const english = el.dataset.en;
        const text = lang === 'ar'
          ? arabic
          : lang === 'fr'
            ? el.dataset.fr || arToFr[arabic] || enToFr[english] || translateText(arabic, 'fr')
            : el.dataset[lang] || arToEn[arabic] || english;
        if (text !== undefined) el.textContent = text;
      }

      if (el.hasAttribute('data-i18n')) {
        const key = el.dataset.i18n;
        const value = translations[lang]?.[key] || translations.en[key];
        if (value !== undefined) el.textContent = value;
      }

      if (el.hasAttribute('data-i18n-placeholder')) {
        const key = el.dataset.i18nPlaceholder;
        const value = translations[lang]?.[key] || translations.en[key];
        if (value !== undefined) el.placeholder = value;
      }
    });
  }

  function translateTextNode(node, lang) {
    const parent = node.parentElement;
    if (!parent || ignoreTags.includes(parent.tagName) || parent.closest('[data-ar][data-en], [data-i18n]')) return;
    const source = originalText(node, lang);
    const translated = translateText(source, lang);
    if (translated !== node.nodeValue.trim()) {
      const prefix = node.nodeValue.match(/^\s*/)[0];
      const suffix = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = prefix + translated + suffix;
    }
  }

  function translateTextNodes(lang, root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || ignoreTags.includes(parent.tagName) || parent.closest('[data-ar][data-en], [data-i18n]')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    while (walker.nextNode()) translateTextNode(walker.currentNode, lang);
  }

  function translateAddedNode(node, lang) {
    if (node.nodeType === Node.TEXT_NODE) {
      translateTextNode(node, lang);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    translateByAttributes(lang, node);
    translateAttributes(lang, node);
    translateTextNodes(lang, node);
  }

  function observeDynamicContent() {
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'attributes') {
          translateByAttributes(currentLang, record.target);
          translateAttributes(currentLang, record.target);
          return;
        }
        record.addedNodes.forEach(node => translateAddedNode(node, currentLang));
      });
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label', 'alt', 'data-ar', 'data-en', 'data-fr', 'data-i18n', 'data-i18n-placeholder']
    });
  }

  function updatePageDirection(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtlLangs.has(lang) ? 'rtl' : 'ltr';
  }

  function applyTranslations(lang) {
    updatePageDirection(lang);
    setDocumentTitle(lang);
    translateByAttributes(lang);
    translateAttributes(lang);
    translateTextNodes(lang);
  }

  function rememberLang(lang) {
    try {
      localStorage.setItem(storageKey, lang);
    } catch {
      // Private browsing can disable localStorage.
    }
  }

  function isHtmlLink(href) {
    if (!href) return false;
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:') || href.startsWith('#')) return false;
    const url = new URL(href, location.origin + location.pathname);
    return url.origin === location.origin && url.pathname.endsWith('.html');
  }

  function updateInternalLinks(lang) {
    document.querySelectorAll('a[href]').forEach(anchor => {
      const href = anchor.getAttribute('href');
      if (!isHtmlLink(href)) return;
      const url = new URL(href, location.origin + location.pathname);
      const pathname = stripLangPrefix(url.pathname);
      const actualPath = pathname === '/' ? '/index.html' : pathname;
      anchor.href = actualPath + '?lang=' + lang + url.hash;
    });
  }

  function setHistoryPath(lang, replace = false) {
    const path = buildLangPath(lang);
    const state = { lang, pathname: path };
    if (replace) {
      history.replaceState(state, '', path);
    } else {
      history.pushState(state, '', path);
    }
  }

  function refreshPage(lang, replaceState = false) {
    currentLang = lang;
    window.currentLang = lang;
    applyTranslations(lang);
    window.dispatchEvent(new CustomEvent('languagechange', {
      detail: { lang, initial: isInitializing }
    }));
    updateInternalLinks(lang);
    if (replaceState) {
      setHistoryPath(lang, true);
    }
  }

  async function getInitialLang() {
    const queryLang = parseQueryLang();
    if (queryLang) return queryLang;

    const pathLang = parsePathLang(location.pathname);
    if (supportedLangs.includes(pathLang)) return pathLang;

    const storedLang = getStoredLang();
    if (storedLang) return storedLang;

    const ipLang = await detectLangByIp();
    if (supportedLangs.includes(ipLang)) return ipLang;

    return getBrowserLang();
  }

  let currentLang = defaultLang;
  let isInitializing = true;
  window.currentLang = currentLang;

  function warnIfGoogleTranslateIsActive() {
    let hasWarned = false;
    const translatedClasses = ['translated-ltr', 'translated-rtl'];

    function checkForGoogleTranslate() {
      if (hasWarned) return;
      const isTranslated = [document.documentElement, document.body].some(element =>
        element && translatedClasses.some(className => element.classList.contains(className))
      );
      if (!isTranslated) return;

      hasWarned = true;
      observer.disconnect();
      const message = currentLang === 'ar'
        ? 'تم اكتشاف الترجمة التلقائية من Google. يرجى إيقافها من قائمة المتصفح ثم تحديث الصفحة للحفاظ على تنسيق الموقع.'
        : 'Google Translate was detected. Please turn it off from your browser menu and refresh the page to preserve the site layout.';
      window.alert(message);
    }

    const observer = new MutationObserver(checkForGoogleTranslate);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
      });
    }
    checkForGoogleTranslate();
  }

  warnIfGoogleTranslateIsActive();

  async function initLanguage() {
    applySystemSettings();
    currentLang = await getInitialLang();
    window.currentLang = currentLang;
    rememberLang(currentLang);
    refreshPage(currentLang, true);
    isInitializing = false;
    observeDynamicContent();
  }

  initLanguage();

  window.addEventListener('popstate', async event => {
    const stateLang = event.state?.lang;
    currentLang = supportedLangs.includes(stateLang) ? stateLang : await getInitialLang();
    window.currentLang = currentLang;
    rememberLang(currentLang);
    refreshPage(currentLang, true);
  });

  window.setLanguage = function(lang) {
    if (!supportedLangs.includes(lang)) return;
    rememberLang(lang);
    refreshPage(lang, true);
  };

  window.translateNDEXText = text => translateText(text, currentLang);
  window.getNDEXSettings = getSettings;
  window.setNDEXSettings = applySettings;
  window.getNDEXLanguages = () => supportedLangs.map((code) => ({ code, name: languageNames[code] }));
  window.formatNDEXDate = formatDate;
  window.formatNDEXCurrency = formatCurrency;

})();
