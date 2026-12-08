/**
 * ============================================================================
 * PIAMO LIFTING Co.,Ltd. - Main Interaction & KR/EN i18n Script
 * - Path Rule: Strictly relative paths (./) only.
 * - Developer Hooks: window.PiamoAuth, window.PiamoSEO, window.PiamoI18n
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_LANG_KEY = "piamo_lang";

  const state = {
    lang: "en",
    isAuthenticated: false,
    authRole: null,
    lastFocusedEl: null,
    heroIndex: 0,
  };

  /* --------------------------------------------------------------------------
     KR / EN Translation Dictionary
     -------------------------------------------------------------------------- */
  const I18N = {
    en: {
      langBtnLabel: "ENG",
      langBtnAria: "Switch to Korean",
      skipLink: "Skip to content",
      heroSlides: [
        {
          title: "PIAMO<br />LIFTING",
          subtitle: 'ADVANCED <span class="text-red">LIFTING</span> TECHNOLOGY',
        },
        {
          title: "PIAMO<br />LIFTING",
          subtitle: 'ADVANCED <span class="text-red">LIFTING</span> TECHNOLOGY',
        },
        {
          title: "SINBITA<br />CX 4.4",
          subtitle: 'NEW <span class="text-red">BODY CONTOURING</span> SYSTEM',
        },
        {
          title: "SINBITA<br />TX 4.4",
          subtitle: 'FACE AND <span class="text-red">BODY CONTOURING</span>',
        },
      ],
      drawerAuthBtn: "Doctor License / Buyer Verification",
      verifiedDoctor: "Verified Doctor",
      verifiedBuyer: "Verified Buyer",
      introTitle:
        'Made with the patents and technologies of<br /><span class="text-red">PIAMO LIFTING</span>',
      introDesc:
        'While machine performance can be difficult to fully demonstrate, we believe clear information<br class="pc-br" />about treatment methods empowers consumers to make informed decisions.<br class="pc-br" />RF is a proven technology, continuously advancing in precision, safety, and effectiveness.',
      noticeTitle: "Notice",
      noticeText:
        "This website is intended for international export only. Please note that automatic Korean translation by web browsers may not accurately reflect the original content. Please do not refer to this Korean-translated information.",
      productHeading: "Product",
      spotHeading: 'Spot of <span class="text-red">PIAMO LIFTING</span>',
      spotDesc:
        'There are many limitations in expressing the effectiveness of<br class="pc-br" />machine performance both domestically and internationally.<br class="pc-br" />However, we firmly believe that if the treatment method is clearly explained,<br class="pc-br" />consumers will be able to make a decision on their own.<br class="pc-br" />RF is a long-established and proven technology.',
      viewMorePlus: "view more +",
      techHeading: 'Technology of<br /><span class="text-red">PIAMO LIFTING</span>',
      techDesc:
        'There are many limitations in expressing the effectiveness of<br class="pc-br" />machine performance both domestically and internationally.<br class="pc-br" />RF is a long-established and proven technology.',
      historyEyebrow: "Mr. Won-hee Park",
      historyHeading: '<span class="text-red">PIAMO LIFTING</span><br />CEO\'s History',
      historyIntro:
        'Mr. Won-hee Park is the Chief Executive Officer (CEO) for PIAMO LIFTING Co.,Ltd.<br class="pc-br" />Mr. Won-hee Park is an industry veteran with more than 35 years\' experience in the research,<br class="pc-br" />development and production of medical devices.',
      historyTab1: "2011-present",
      historyItems1: [
        ["2023.12 - to date", "Registered as director of Gyeongbuk Sports Association"],
        ["2022.05", "Establishment of PIAMO LIFTING Co.,Ltd."],
        ["2015.08", "Establishment of NSON Corporation"],
        ["2012.03 - 2015.03", "9th ~10th President of Chamber of Commerce in Gyeongsangbuk-do Gyeongsan Office"],
      ],
      historyItems2: [
        ["2005.11", "Dong top Industrial Medal of Korea Precision Technology Promotion Conference (No.1811)"],
        ["2001.11", "Prime Minister's Award (No. 111311)"],
      ],
      historyItems3: [
        ["1999.10", "Presidential Award of National Industrial Venture Business (No.123274)"],
        ["1985 - 1998", "Research, development and production of precision medical devices"],
      ],
      awardsEyebrow: "Awards and Achievements",
      awardsHeading: '<span class="text-red">PIAMO LIFTING</span><br />Excellence',
      awardsDesc:
        "This is the national honor awarded by the Republic of Korea to Mr. Won-hee Park, the founder of PIAMO LIFTING, in recognition of his contributions to medical device technology.",
      awardsCards: [
        { date: "In Nov. 2001", desc: "Prime Minister's Award<br />(No. 111311)" },
        {
          date: "In Nov. 2005",
          desc: "Dong top Industrial Medal of<br />Korea Precision Technology<br />Promotion Conference (No.1811)",
        },
        {
          date: "In Oct.1999",
          desc: "Presidential Award of<br />National Industrial<br />Venture Business (No.123274)",
        },
      ],
      patentEyebrow: "Certificate of Patent",
      patentHeading: '<span class="text-red">PIAMO LIFTING</span> Technology',
      patentSub:
        'The CEO, Won-hee Park, has registered and obtained <strong class="patent-count">120</strong> patents and design rights.<br /><span class="patent-sub--dark">Skin treatment device equipped with a needle array and its operating method.</span>',
      contactHeading: "Contact Us",
      contactSub: "Thank you for your trust and support for PIAMO LIFTING",
      contactLabels: {
        firstName: "First Name",
        lastName: "Last Name",
        country: "Country",
        company: "Company",
        phone: "Phone",
        email: "E-mail",
        inquiryType: "Inquiry Type",
        inquiryDetails: "Inquiry details",
      },
      contactPlaceholders: {
        firstName: "Please enter your first name",
        lastName: "Please enter your last name",
        country: "Please enter your Country",
        company: "Please enter your Company",
        phone: "Please enter your Phone",
        email: "Please enter your E-mail",
      },
      inquiryTypes: ["Demo Request", "Product Questions", "A/S Application"],
      privacyLabel:
        'I agree to the Privacy Policy. <a href="#privacy-policy" class="privacy-link" data-policy-link="privacy">Learn more</a>',
      inquiryBtn: "Inquiry",
      companyTabs: ["Greeting", "Exhibition & Conference", "Before & After", "Clinic", "IR"],
      greetingEyebrow: "PIAMO LIFTING Greeting",
      greetingTitle:
        'Thank you for your<br />trust and support for<br /><span class="text-red">PIAMO LIFTING</span>',
      greetingCeo: "<strong>Mr. Won-hee Park</strong><br /><span>CEO of PIAMO LIFTING</span>",
      greetingParagraphs: [
        "Established in May 2022, PIAMO LIFTING has developed medical devices for aesthetic purposes by applying RF technology. We aim to realize an era of human happiness, where people desire to live long with a blooming beauty and to age beautifully.",
        "With a strong commitment to creating the best products, we have filed approximately 120 patents and devoted many years to developing devices equipped with patented technologies.<br />We approached product development with the motto that if you're not different, you won't survive.",
        "The CEO has 40 years of experience in the development and manufacturing of medical devices. By prioritizing patent registration, we advanced product development, which ultimately led to the establishment of our company. Today, we have grown into a company that owns its own hardware and software source code.",
        "We are committed to developing new products that integrate AI technology with medical engineering, aiming to promote both human health and beauty in the future. We strive to become a company that contributes to the human happiness index by researching and developing medical devices that are safe and convenient for healthcare professionals, as well as pain-free and burden-free, and reassuring for patients.",
      ],
      certHeading: '<span class="text-red">PIAMO LIFTING</span> Certificate',
      certLabels: [
        "Certificate of GMP",
        "Certificate of Registration",
        "DIÁRIO OFICIAL DA UNIÃO",
        "License for Medical<br />Device Manufacturing",
        "Medical Device<br />Manufacturing License",
        "Certificate of<br />Venture Enterprise",
        "Certificate of Accreditation for<br />Corporate Research Institute",
      ],
      footerKoreaAddr:
        "1st and 2nd floor, 861 Samseonghyeon-ro, Gyeongsan-si, Gyeongsangbuk-do, 38577 Republic of Korea",
      footerJapanAddr: "Arca Central 14F,1-2-1,Kinshi Sumida-ku Tokyo 130-0013 Japan",
      footerBtns: ["Shopping<br />Mall", "AS Center", "Management Device", "Home Care Device"],
      footerNoticeText:
        "This website is intended for international export only.<br />Please note that automatic Korean translation by web browsers may not accurately reflect the original content.<br />Please do not refer to this Korean-translated information.",
      subBreadcrumbHome: "Home",
      subBreadcrumbProduct: "Product",
      subActions: ["Catalog / PPT Download", "B2B Inquiry", "All Products"],
      subBaDesc:
        "Login is required to view the Before &amp; After of<br /><strong>PIAMO LIFTING</strong>",
      subBaLogin: "Login",
      subSiblingsTitle: "Explore Other PIAMO LIFTING Products",
      modalTitle: "Doctor License & Buyer Verification",
      modalSubtitle:
        "Verify your medical license or B2B buyer credentials to access clinical materials.",
      modalTabs: ["Doctor License", "Global Buyer"],
      modalDocLabels: ["Medical License No. *", "Full Name *", "Clinic / Hospital *", "License Copy (Optional)"],
      modalDocSubmit: "Verify Doctor License",
      modalBuyerLabels: [
        "Company Name *",
        "Business Registration No. *",
        "Corporate E-mail *",
        "Business Certificate (Optional)",
      ],
      modalBuyerSubmit: "Verify B2B Buyer",
      msgRequired: "Please fill in all required contact fields.",
      msgEmail: "Please enter a valid e-mail address.",
      msgPrivacy: "Please agree to the Privacy Policy.",
      msgInquirySuccess:
        "Your inquiry has been submitted successfully. Our global team will contact you shortly.",
      msgPolicyAlert: "Privacy Policy page will be connected via Admin CMS.",
      msgDocError: "Please enter a valid 5~6 digit license number, name, and clinic.",
      msgDocSuccess: "Doctor license verified.",
      msgBuyerError: "Please fill in valid company, registration number, and email.",
      msgBuyerSuccess: "B2B Buyer credentials verified.",
      pageTitleMain: "PIAMO LIFTING Co.,Ltd. | Advanced Lifting Technology",
      drawerNav: {
        "./index.html": "Home",
        "#product": "Product",
        "#spot": "Spot of PIAMO LIFTING",
        "#technology": "Technology of PIAMO LIFTING",
        "#ceo-history": "CEO's History",
        "#awards": "Awards & Patents",
        "#contact": "Contact Us",
        "./index.html#contact": "Contact Us",
        "#company-tabs": "Greeting & IR",
        "#certificate": "Certificate",
      },
      companyPanels: {
        exhibition: {
          title: "Exhibition & Conference",
          desc: "Global medical aesthetic exhibition and academic conference schedule will be loaded here via backend CMS.",
        },
        "before-after": {
          title: "Before & After (Medical Professionals Only)",
          desc: "Clinical before & after cases require Doctor License or B2B Buyer verification.",
          btn: "Verify Doctor / Buyer",
        },
        clinic: {
          title: "Global Partner Clinics",
          desc: "Authorized PIAMO LIFTING clinic directory will be connected via backend database.",
        },
        ir: {
          title: "Investor Relations (IR)",
          desc: "Corporate announcements and IR materials will be managed through the Admin CMS.",
        },
      },
      modalPlaceholders: {
        "doc-license": "5~6 digits",
        "doc-name": "Doctor Name",
        "doc-hospital": "Clinic Name",
        "buyer-company": "Company Name",
        "buyer-reg": "Registration Number",
        "buyer-email": "partner@company.com",
      },
      subBaTitle: "Before<br />&amp; After",
      subBrochureLabel: "Visual Specification Sheet (Original Brochure)",
      subEyebrow: "PIAMO LIFTING MEDICAL SYSTEM",
      subDlCatalog: "Catalog Download",
      subDlPpt: "PPT Download",
      subFeaturesHeading: "Key Clinical Technologies",
      subSpecHeading: "Clinical Application & Specifications",
      subSpecRows: [
        ["System Category", "RF Aesthetic Medical Lifting Device"],
        ["Treatment Areas", "Face, Eye Contour, Jawline, Arms, Abdomen, Body"],
        ["Applicator & Tips", "Dedicated Multi-Size Detachable Cartridges"],
        ["Safety System", "Real-Time Temperature & Impedance Feedback"],
        ["Quality Certification", "GMP · ISO 13485 · Patented Core Technology"],
      ],
      subVideoHeading: "3D Treatment Mechanism Video",
      subVideoNote: "This video is intended to help with understanding and is for reference only.",
    },
    ko: {
      langBtnLabel: "KOR",
      langBtnAria: "영어로 전환",
      skipLink: "본문 바로가기",
      heroSlides: [
        {
          title: "PIAMO<br />LIFTING",
          subtitle: '첨단 <span class="text-red">리프팅</span> 테크놀로지',
        },
        {
          title: "PIAMO<br />LIFTING",
          subtitle: '첨단 <span class="text-red">리프팅</span> 테크놀로지',
        },
        {
          title: "SINBITA<br />CX 4.4",
          subtitle: '신제품 <span class="text-red">바디 컨투어링</span> 시스템',
        },
        {
          title: "SINBITA<br />TX 4.4",
          subtitle: '안면 · <span class="text-red">바디 통합 컨투어링</span>',
        },
      ],
      drawerAuthBtn: "의사면허 / 바이어 인증",
      verifiedDoctor: "의료인 인증 완료",
      verifiedBuyer: "바이어 인증 완료",
      introTitle:
        '특허와 독자 기술력으로 완성한<br /><span class="text-red">피아모 리프팅</span>',
      introDesc:
        '장비의 성능을 말로만 모두 표현하기는 어렵지만, 시술 원리와 방법을 투명하게 안내할 때<br class="pc-br" />의료진과 고객이 스스로 신뢰할 수 있는 선택을 할 수 있다고 믿습니다.<br class="pc-br" />RF(고주파)는 정밀성·안전성·유효성 면에서 끊임없이 진화하는 검증된 기술입니다.',
      noticeTitle: "안내",
      noticeText:
        "본 웹사이트는 해외 수출 및 글로벌 B2B 안내를 위한 공식 페이지입니다. 브라우저 자동 번역 기능 사용 시 원문과 차이가 발생할 수 있으므로 공식 한국어/영어 전환 버튼을 이용해 주시기 바랍니다.",
      productHeading: "제품 라인업",
      spotHeading: '<span class="text-red">피아모 리프팅</span> 시술 부위',
      spotDesc:
        '국내외 규정상 장비의 효능을 표현하는 데에는 여러 제약이 따릅니다.<br class="pc-br" />그러나 시술 원리와 적용 부위를 명확히 설명해 드린다면,<br class="pc-br" />의료진과 고객께서 충분히 합리적인 판단을 내리실 수 있다고 확신합니다.<br class="pc-br" />RF는 오랜 임상 역사를 통해 검증된 기술입니다.',
      viewMorePlus: "더보기 +",
      techHeading: '<span class="text-red">피아모 리프팅</span><br />핵심 기술',
      techDesc:
        '국내외 의료기기 규정 범위 내에서 피아모 리프팅의<br class="pc-br" />정밀 에너지 제어 기술과 검증된 RF 엔지니어링 원리를 소개합니다.',
      historyEyebrow: "박원희 대표이사",
      historyHeading: '<span class="text-red">피아모 리프팅</span><br />CEO 연혁',
      historyIntro:
        '박원희 대표이사는 주식회사 피아모 리프팅의 설립자이자 대표이사로서,<br class="pc-br" />35년 이상 의료기기 연구·개발 및 제조 분야에 매진해 온 업계 베테랑입니다.',
      historyTab1: "2011-현재",
      historyItems1: [
        ["2023.12 - 현재", "경상북도체육회 이사 선임"],
        ["2022.05", "주식회사 피아모 리프팅 설립"],
        ["2015.08", "주식회사 엔손 설립"],
        ["2012.03 - 2015.03", "제9~10대 경상북도 경산상공회의소 회장 역임"],
      ],
      historyItems2: [
        ["2005.11", "한국정밀기술진흥대회 동탑산업훈장 수훈 (제1811호)"],
        ["2001.11", "국무총리 표창 수상 (제111311호)"],
      ],
      historyItems3: [
        ["1999.10", "전국중소벤처기업인대회 대통령 표창 수상 (제123274호)"],
        ["1985 - 1998", "정밀 의료기기 연구·개발 및 제조 경력"],
      ],
      awardsEyebrow: "수상 및 표창",
      awardsHeading: '<span class="text-red">피아모 리프팅</span><br />수상 내역',
      awardsDesc:
        "의료기기 기술 발전에 기여한 공로를 인정받아 피아모 리프팅 설립자 박원희 대표이사가 대한민국 정부로부터 수훈·수상한 국가 훈장 및 표창입니다.",
      awardsCards: [
        { date: "2001년 11월", desc: "국무총리 표창<br />(제111311호)" },
        {
          date: "2005년 11월",
          desc: "한국정밀기술진흥대회<br />동탑산업훈장 수훈<br />(제1811호)",
        },
        {
          date: "1999년 10월",
          desc: "전국중소벤처기업인대회<br />대통령 표창<br />(제123274호)",
        },
      ],
      patentEyebrow: "특허 인증서",
      patentHeading: '<span class="text-red">피아모 리프팅</span> 특허 기술',
      patentSub:
        '박원희 대표이사는 <strong class="patent-count">120</strong>건의 특허 및 디자인권을 등록·보유하고 있습니다.<br /><span class="patent-sub--dark">니들 어레이를 구비한 피부 미용·치료 장치 및 그 제어 방법</span>',
      contactHeading: "문의하기",
      contactSub: "피아모 리프팅을 신뢰하고 성원해 주셔서 감사합니다.",
      contactLabels: {
        firstName: "이름",
        lastName: "성",
        country: "국가",
        company: "병원명 / 기업명",
        phone: "연락처",
        email: "이메일",
        inquiryType: "문의 유형",
        inquiryDetails: "문의 내용",
      },
      contactPlaceholders: {
        firstName: "이름을 입력해 주세요",
        lastName: "성을 입력해 주세요",
        country: "국가를 입력해 주세요",
        company: "병원명 또는 기업명을 입력해 주세요",
        phone: "연락처를 입력해 주세요",
        email: "이메일을 입력해 주세요",
      },
      inquiryTypes: ["데모 신청", "제품 문의", "A/S 신청"],
      privacyLabel:
        '개인정보처리방침에 동의합니다. <a href="#privacy-policy" class="privacy-link" data-policy-link="privacy">자세히 보기</a>',
      inquiryBtn: "문의 접수",
      companyTabs: ["인사말", "전시회 & 학회", "전후 사진", "클리닉", "IR"],
      greetingEyebrow: "피아모 리프팅 인사말",
      greetingTitle:
        '피아모 리프팅을 향한<br />신뢰와 성원에 감사드립니다<br /><span class="text-red">PIAMO LIFTING</span>',
      greetingCeo: "<strong>박원희 대표이사</strong><br /><span>주식회사 피아모 리프팅</span>",
      greetingParagraphs: [
        "2022년 5월 설립된 주식회사 피아모 리프팅은 고주파(RF) 기술을 적용한 에스테틱 의료기기를 개발해 왔습니다. 아름답고 건강하게 나이 들기를 바라는 인류의 행복한 시대를 열어가는 것이 우리의 목표입니다.",
        "최고의 제품을 만들겠다는 신념으로 약 120건의 특허를 출원·등록하고, 특허 기술이 집약된 장비 개발에 오랜 시간 매진해 왔습니다.<br />'다르지 않으면 살아남지 못한다'는 모토 아래 끊임없이 혁신하고 있습니다.",
        "대표이사의 40년 의료기기 개발 및 제조 노하우를 바탕으로 특허 중심의 기술 고도화를 이루었으며, 오늘날 하드웨어와 소프트웨어 원천 소스코드를 자체 보유한 기술 기업으로 성장했습니다.",
        "앞으로도 인공지능(AI) 기술과 의공학을 융합한 신제품 개발을 통해 인류의 건강과 아름다움에 기여하겠습니다. 의료진에게는 안전하고 편리하며, 환자에게는 통증과 부담을 줄여 안심할 수 있는 의료기기를 연구·개발하겠습니다.",
      ],
      certHeading: '<span class="text-red">피아모 리프팅</span> 인증서',
      certLabels: [
        "GMP 적합인정서",
        "ISO 품질경영시스템 등록증",
        "브라질 ANVISA 공식 등록",
        "의료기기 제조업 허가증",
        "의료기기 품목 제조 허가",
        "벤처기업 확인서",
        "기업부설연구소 인정서",
      ],
      footerKoreaAddr: "경상북도 경산시 삼성현로 861, 1~2층 (우 38577) 대한민국",
      footerJapanAddr: "일본 도쿄도 스미다구 긴시 1-2-1 아르카 센트럴 14F (우 130-0013)",
      footerBtns: ["쇼핑몰", "A/S 센터", "관리 장비", "홈케어 장비"],
      footerNoticeText:
        "본 웹사이트는 해외 수출 및 글로벌 B2B 안내를 목적으로 제작되었습니다.<br />브라우저 자동 번역 시 원문과 차이가 있을 수 있으니 상단 KOR/ENG 언어 전환 기능을 이용해 주세요.",
      subBreadcrumbHome: "홈",
      subBreadcrumbProduct: "제품 라인업",
      subActions: ["카탈로그 / PPT 다운로드", "B2B 도입 문의", "전체 제품 보기"],
      subBaDesc:
        "<strong>피아모 리프팅</strong>의 임상 전후 사진(Before &amp; After)을 열람하려면<br />의료인·바이어 로그인이 필요합니다.",
      subBaLogin: "로그인",
      subSiblingsTitle: "피아모 리프팅 다른 제품 보기",
      modalTitle: "의사면허 및 바이어 인증",
      modalSubtitle:
        "임상 자료 및 B2B 브로슈어 열람을 위해 의사면허 또는 바이어 정보를 인증해 주세요.",
      modalTabs: ["의사면허 인증", "글로벌 바이어 인증"],
      modalDocLabels: ["의사면허번호 *", "성명 *", "소속 병·의원명 *", "면허증 사본 (선택)"],
      modalDocSubmit: "의사면허 인증 완료",
      modalBuyerLabels: ["기업명 / 법인명 *", "사업자등록번호 *", "기업 이메일 *", "사업자등록증 사본 (선택)"],
      modalBuyerSubmit: "바이어 인증 완료",
      msgRequired: "필수 입력 항목을 모두 작성해 주세요.",
      msgEmail: "올바른 이메일 주소를 입력해 주세요.",
      msgPrivacy: "개인정보처리방침에 동의해 주세요.",
      msgInquirySuccess: "문의가 정상적으로 접수되었습니다. 담당자가 신속히 연락드리겠습니다.",
      msgPolicyAlert: "개인정보처리방침 페이지는 관리자(Admin) 연동 시 연결됩니다.",
      msgDocError: "의사면허번호(숫자 5~6자리), 성명, 소속 병·의원명을 정확히 입력해 주세요.",
      msgDocSuccess: "의사면허 인증이 완료되었습니다.",
      msgBuyerError: "기업명, 사업자등록번호, 올바른 기업 이메일을 입력해 주세요.",
      msgBuyerSuccess: "바이어 인증이 완료되었습니다.",
      pageTitleMain: "피아모 리프팅 (PIAMO LIFTING) | 프리미엄 에스테틱 의료기기",
      drawerNav: {
        "./index.html": "홈",
        "#product": "제품 라인업",
        "#spot": "피아모 리프팅 시술 부위",
        "#technology": "피아모 리프팅 핵심 기술",
        "#ceo-history": "CEO 연혁",
        "#awards": "수상 및 특허",
        "#contact": "문의하기",
        "./index.html#contact": "문의하기",
        "#company-tabs": "인사말 및 IR",
        "#certificate": "인증서",
      },
      companyPanels: {
        exhibition: {
          title: "전시회 & 학회",
          desc: "글로벌 메디컬 에스테틱 전시회 및 학술대회 일정이 관리자(CMS) 연동 시 표시됩니다.",
        },
        "before-after": {
          title: "임상 전후 사진 (의료인·바이어 전용)",
          desc: "임상 전후 사진(Before & After)은 의사면허 또는 B2B 바이어 인증 완료 후 열람하실 수 있습니다.",
          btn: "의사면허 / 바이어 인증",
        },
        clinic: {
          title: "글로벌 파트너 클리닉",
          desc: "피아모 리프팅 공식 도입 병·의원 안내가 백엔드 데이터베이스 연동 시 표시됩니다.",
        },
        ir: {
          title: "투자자 정보 (IR)",
          desc: "기업 공시 및 IR 자료가 관리자(CMS) 시스템을 통해 업데이트됩니다.",
        },
      },
      modalPlaceholders: {
        "doc-license": "숫자 5~6자리 입력",
        "doc-name": "성명 입력",
        "doc-hospital": "소속 병·의원명 입력",
        "buyer-company": "기업명 / 법인명 입력",
        "buyer-reg": "사업자등록번호 입력",
        "buyer-email": "partner@company.com",
      },
      subBaTitle: "임상 전후 사진<br />Before &amp; After",
      subBrochureLabel: "제품 상세 시각 브로슈어 (원본 시안 사양서)",
      subEyebrow: "피아모 리프팅 메디컬 시스템",
      subDlCatalog: "카탈로그 다운로드",
      subDlPpt: "PPT 다운로드",
      subFeaturesHeading: "핵심 임상 기술 및 특징",
      subSpecHeading: "임상 적용 부위 및 주요 사양",
      subSpecRows: [
        ["장비 분류", "에스테틱 고주파(RF) 리프팅 의료기기"],
        ["적용 부위", "전안면, 눈가, 턱선, 팔, 복부, 바디 탄력 케어"],
        ["핸드피스 & 팁", "부위별 맞춤형 멀티 사이즈 탈부착 카트리지"],
        ["안전 제어 시스템", "실시간 온도 및 피부 임피던스 피드백 제어"],
        ["품질 및 인증", "GMP · ISO 13485 · 핵심 특허 기술 적용"],
      ],
      subVideoHeading: "3D 시술 메커니즘 영상",
      subVideoNote: "본 영상은 시술 원리 이해를 돕기 위한 참고용 3D 자료입니다.",
    },
  };

  /* --------------------------------------------------------------------------
     Sub-Page Product Bilingual Specifications (All 9 Products)
     -------------------------------------------------------------------------- */
  const SUB_I18N = {
    "sub-sinbita": {
      en: {
        title: "SINBITA CX 4.4 / TX 4.4",
        desc: "Developed through 45 years of accumulated clinical research, SINBITA combines HYBRID EX, TOMO MX, and CONTRA FX handpieces with patented RF lifting technology.",
        features: [
          ["HYBRID EX Handpiece", "Engineered for safe, error-free clinical procedures with minimized side effects."],
          ["TOMO MX & CONTRA FX", "Multi-modality handpiece architecture tailored to diverse face and body zones."],
          ["Patented Safety Control", "Real-time temperature & shot monitoring built directly into the handpiece display."],
        ],
      },
      ko: {
        title: "신비타 CX 4.4 / TX 4.4 (SINBITA)",
        desc: "45년 이상 축적된 임상 연구 경험과 피아모 리프팅의 특허 기술을 집약한 플래그십 시스템으로, HYBRID EX·TOMO MX·CONTRA FX 핸드피스를 통합 지원합니다.",
        features: [
          ["HYBRID EX 핸드피스", "시술 중 부작용을 최소화하고 어떤 환경에서도 안정적이고 정밀한 출력을 구현합니다."],
          ["TOMO MX & CONTRA FX", "안면과 바디의 다양한 적응증에 맞춘 멀티 핸드피스 플랫폼을 제공합니다."],
          ["특허 기반 안전 제어", "핸드피스 디스플레이에서 실시간 온도와 샷 수를 직관적으로 모니터링합니다."],
        ],
      },
    },
    "sub-nobility": {
      en: {
        title: "PIAMO NOBILITY",
        desc: "Flagship multi-handpiece RF lifting platform delivering comprehensive face and body contour protocols for high-volume aesthetic clinics.",
        features: [
          ["Multi-Handpiece Console", "Supports simultaneous handpiece docking with intuitive clinical UI presets."],
          ["Deep & Superficial RF", "Balanced multi-depth thermal energy delivery for consistent lifting results."],
          ["Clinic Workflow Efficiency", "Fast tip recognition and ergonomic design reduce practitioner fatigue."],
        ],
      },
      ko: {
        title: "피아모 노빌리티 (PIAMO NOBILITY)",
        desc: "안면과 바디의 복합 리프팅 프로토콜을 하나의 콘솔에서 구현하는 피아모 리프팅의 대표 멀티 핸드피스 고주파 의료기기입니다.",
        features: [
          ["멀티 핸드피스 통합 콘솔", "다중 핸드피스 거치와 직관적인 클리니컬 UI 프리셋으로 시술 효율을 극대화합니다."],
          ["다층 깊이 정밀 RF 전달", "표층부터 심부 탄력층까지 균일한 열에너지를 안정적으로 전달합니다."],
          ["의료진 친화적 워크플로우", "빠른 카트리지 인식과 인체공학적 그립 설계로 장시간 시술 피로도를 줄였습니다."],
        ],
      },
    },
    "sub-nobility-s": {
      en: {
        title: "PIAMO NOBILITY S",
        desc: "Streamlined high-precision RF lifting system inheriting NOBILITY core performance in a compact clinical footprint.",
        features: [
          ["Compact Clinical Design", "Optimized console geometry for agile movement across treatment rooms."],
          ["Precision Output Stability", "Consistent RF energy regulation across varied skin impedance levels."],
          ["Versatile Tip Lineup", "Dedicated cartridges engineered for delicate eye, jawline, and cheek contours."],
        ],
      },
      ko: {
        title: "피아모 노빌리티 S (PIAMO NOBILITY S)",
        desc: "노빌리티의 핵심 고주파 출력 성능을 컴팩트한 콘솔에 담아 공간 활용도와 시술 기동성을 높인 정밀 리프팅 시스템입니다.",
        features: [
          ["컴팩트 클리니컬 설계", "좁은 시술실에서도 이동과 배치가 용이한 스마트 콘솔 구조를 채택했습니다."],
          ["안정적인 정밀 출력 제어", "피부 임피던스 변화에도 균일한 고주파 에너지를 유지합니다."],
          ["부위별 전용 카트리지", "눈가·볼·턱선 등 섬세한 부위에 맞춘 전용 팁 라인업을 지원합니다."],
        ],
      },
    },
    "sub-papid": {
      en: {
        title: "PIAMO PAPID",
        desc: "High-speed clinical RF lifting device designed for rapid, comfortable treatment sessions with consistent energy distribution.",
        features: [
          ["Rapid Treatment Speed", "Optimized pulse delivery shortens procedure time while maintaining uniformity."],
          ["Low-Discomfort Protocol", "Controlled thermal profile minimizes patient discomfort and downtime."],
          ["Intuitive Touch Interface", "Clear parameter control for fast clinical preset switching."],
        ],
      },
      ko: {
        title: "피아모 파피드 (PIAMO PAPID)",
        desc: "빠른 시술 속도와 균일한 에너지 분포를 구현하여 의료진의 효율성과 환자의 편안함을 동시에 높인 고주파 리프팅 장비입니다.",
        features: [
          ["고속 시술 퍼포먼스", "최적화된 펄스 전달로 균일도를 유지하면서 전체 시술 시간을 단축합니다."],
          ["저통증·저자극 프로토콜", "정밀한 열 제어로 시술 부담과 회복 기간을 최소화합니다."],
          ["직관적 터치 인터페이스", "시술 중 파라미터와 프리셋을 신속하게 전환할 수 있습니다."],
        ],
      },
    },
    "sub-viola": {
      en: {
        title: "PIAMO VIOLA",
        desc: "Specialized aesthetic RF platform engineered for delicate facial lifting, elasticity care, and refined skin texture.",
        features: [
          ["Delicate Facial Contouring", "Precision energy control tailored to thin and sensitive facial zones."],
          ["Balanced Handpiece Grip", "Lightweight ergonomic handpiece allows smooth, accurate passes."],
          ["Proven RF Reliability", "Built on PIAMO LIFTING patented hardware and software architecture."],
        ],
      },
      ko: {
        title: "피아모 비올라 (PIAMO VIOLA)",
        desc: "섬세한 안면 리프팅과 피부 탄력·결 개선에 특화되어 정교한 에너지 제어를 제공하는 에스테틱 고주파 플랫폼입니다.",
        features: [
          ["섬세한 안면 컨투어링", "피부가 얇고 민감한 부위에도 정밀하게 대응하는 에너지 제어 기술을 적용했습니다."],
          ["경량 인체공학 핸드피스", "부드럽고 정확한 패스 시술이 가능한 밸런스 그립을 제공합니다."],
          ["검증된 피아모 원천 기술", "자체 보유 하드웨어·소프트웨어 기술력으로 안정적인 임상 운용을 지원합니다."],
        ],
      },
    },
    "sub-bellavi-y": {
      en: {
        title: "PIAMO BELLAVI Y",
        desc: "Comprehensive RF aesthetic system combining multi-applicator versatility with reliable thermal monitoring.",
        features: [
          ["Multi-Applicator System", "Flexible handpiece configurations supporting customized patient protocols."],
          ["Real-Time Thermal Safety", "Continuous contact and temperature feedback for safe energy delivery."],
          ["Ergonomic Clinical Body", "Clean medical-grade chassis designed for modern aesthetic clinics."],
        ],
      },
      ko: {
        title: "피아모 벨라비 Y (PIAMO BELLAVI Y)",
        desc: "다양한 어플리케이터 확장성과 실시간 열 안전 모니터링을 결합한 프리미엄 에스테틱 고주파 리프팅 시스템입니다.",
        features: [
          ["멀티 어플리케이터 확장성", "환자별 맞춤형 시술 프로토콜에 대응하는 유연한 핸드피스 구성을 지원합니다."],
          ["실시간 온도·접촉 안전 제어", "시술 부위 접촉 상태와 온도를 실시간 감지해 안전한 출력을 유지합니다."],
          ["하이엔드 클리니컬 디자인", "현대적인 병·의원 공간에 어울리는 정제된 의료기기 바디 설계입니다."],
        ],
      },
    },
    "sub-piamo": {
      en: {
        title: "PIAMO (QUATTRO · CELLO)",
        desc: "Signature PIAMO lifting system featuring the angle-adjustable QUATTRO handpiece and CELLO applicator for 3D skin treatment.",
        features: [
          ["3D Skin Treatment", "Angle-adjustable QUATTRO handpiece adapts smoothly to facial curvature."],
          ["Detachable Multi-Size Tips", "Interchangeable cartridge sizes optimize performance for each target area."],
          ["CELLO Synergy Protocol", "Dual handpiece workflow expands clinical versatility across skin layers."],
        ],
      },
      ko: {
        title: "피아모 (PIAMO · QUATTRO & CELLO)",
        desc: "각도 조절이 가능한 콰트로(QUATTRO) 핸드피스와 첼로(CELLO) 어플리케이터를 탑재한 피아모 리프팅의 시그니처 3D 스킨 트리트먼트 시스템입니다.",
        features: [
          ["3D 입체 스킨 트리트먼트", "각도 조절형 콰트로 핸드피스가 안면 굴곡에 밀착되어 정밀한 시술을 돕습니다."],
          ["탈부착 멀티 사이즈 팁", "시술 부위에 맞춰 다양한 규격의 팁을 교체해 최적의 퍼포먼스를 구현합니다."],
          ["첼로(CELLO) 시너지 프로토콜", "듀얼 핸드피스 조합으로 다양한 피부 층과 적응증에 폭넓게 대응합니다."],
        ],
      },
    },
    "sub-piamo-v": {
      en: {
        title: "PIAMO V",
        desc: "Targeted V-line and facial contour RF lifting platform engineered for focused precision and clinical repeatability.",
        features: [
          ["Focused Contour Lifting", "Targeted RF energy delivery tailored to jawline and lower-face lifting."],
          ["Compact Precision Console", "Streamlined interface with clear real-time treatment telemetry."],
          ["Consistent Clinical Output", "Patented RF power control ensures reproducible treatment quality."],
        ],
      },
      ko: {
        title: "피아모 V (PIAMO V)",
        desc: "V라인 윤곽과 하안면 집중 리프팅에 최적화되어 높은 시술 재현성과 정밀도를 제공하는 고주파 의료기기입니다.",
        features: [
          ["집중 윤곽 리프팅 설계", "턱선과 하안면 탄력 개선에 최적화된 타깃 고주파 에너지를 전달합니다."],
          ["직관적 정밀 콘솔", "실시간 시술 데이터를 한눈에 확인할 수 있는 간결한 인터페이스를 제공합니다."],
          ["일관된 임상 출력", "특허 기반 고주파 출력 제어로 시술자 간 편차를 최소화합니다."],
        ],
      },
    },
    "sub-forte": {
      en: {
        title: "PIAMO FORTE",
        desc: "High-output clinical RF lifting platform engineered for deep tissue elasticity care and intensive B2B clinic use.",
        features: [
          ["High-Output RF Engine", "Robust power delivery designed for deep dermal and body lifting zones."],
          ["Patented Needle & RF Tech", "Built with PIAMO LIFTING core patent technologies for clinical efficacy."],
          ["Durable B2B Reliability", "Engineered for continuous daily operation in busy medical practices."],
        ],
      },
      ko: {
        title: "피아모 포르테 (PIAMO FORTE)",
        desc: "강력한 고출력 RF 엔진을 바탕으로 심부 탄력 케어와 집중 리프팅 시술에 대응하는 전문가용 하이엔드 의료기기입니다.",
        features: [
          ["고출력 정밀 RF 엔진", "심부 진피 및 바디 리프팅 부위까지 안정적으로 에너지를 전달합니다."],
          ["피아모 핵심 특허 기술", "120건의 특허 노하우가 반영된 정밀 에너지 제어 알고리즘을 탑재했습니다."],
          ["강력한 B2B 내구성", "시술 빈도가 높은 병·의원 환경에서도 안정적인 연속 가동을 지원합니다."],
        ],
      },
    },
    "sub-pica": {
      en: {
        title: "PIAMO PICA",
        desc: "Compact clinical aesthetic RF lifting device engineered for targeted elasticity improvement and stable treatment delivery (Temporary product page).",
        features: [
          ["Targeted RF Precision", "Focused energy regulation tailored for delicate lifting and contour zones."],
          ["Compact Clinic Footprint", "Streamlined body geometry fits smoothly into any treatment suite."],
          ["Patented Safety Architecture", "Real-time monitoring protects patient comfort throughout every session."],
        ],
      },
      ko: {
        title: "피아모 피카 (PIAMO PICA)",
        desc: "집중 탄력 개선과 안정적인 에너지 전달을 위해 설계된 컴팩트 에스테틱 고주파 리프팅 장비입니다. (임시 제품 페이지)",
        features: [
          ["집중 정밀 RF 제어", "섬세한 리프팅 및 윤곽 부위에 최적화된 고주파 출력을 제공합니다."],
          ["컴팩트 클리닉 설계", "시술실 공간 효율을 높여 주는 슬림한 의료기기 콘솔 구조입니다."],
          ["특허 기반 안전 설계", "실시간 모니터링을 통해 시술 전 과정에서 안정성을 유지합니다."],
        ],
      },
    },
    "sub-lookface": {
      en: {
        title: "PIAMO LOOKFACE",
        desc: "Dedicated facial aesthetic RF lifting platform designed for delicate contour refinement and comfortable clinical sessions (Temporary product page).",
        features: [
          ["Facial Contour Specialist", "Engineered specifically for cheek, jawline, and periorbital lifting care."],
          ["Ergonomic Handpiece", "Lightweight applicator ensures smooth, fatigue-free clinical passes."],
          ["Consistent Clinical Output", "Uniform thermal profile supports reproducible aesthetic outcomes."],
        ],
      },
      ko: {
        title: "피아모 룩페이스 (PIAMO LOOKFACE)",
        desc: "섬세한 안면 윤곽 정돈과 편안한 리프팅 시술에 특화된 안면 전용 고주파 에스테틱 플랫폼입니다. (임시 제품 페이지)",
        features: [
          ["안면 윤곽 특화 설계", "볼·턱선·눈가 등 안면 리프팅 케어에 최적화된 에너지 제어 시스템입니다."],
          ["경량 인체공학 핸드피스", "부드럽고 정교한 시술 패스를 돕는 경량 어플리케이터를 탑재했습니다."],
          ["일관된 임상 출력", "균일한 열 분포로 높은 시술 재현성과 만족도를 지원합니다."],
        ],
      },
    },
  };

  function t() {
    return I18N[state.lang] || I18N.en;
  }

  function showFeedback(el, type, msg) {
    if (!el) return;
    el.hidden = false;
    el.className = "form-feedback form-feedback--" + type;
    el.textContent = msg;
  }

  function setHtml(selector, html) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
  }

  function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  }

  /* --------------------------------------------------------------------------
     Apply Language to Entire Page (Main + Sub-Pages)
     -------------------------------------------------------------------------- */
  function applyLanguage(lang) {
    const normalized = lang === "ko" ? "ko" : "en";
    state.lang = normalized;
    document.documentElement.lang = normalized;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, normalized);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }

    const dict = t();

    // Header & Skip link
    setText(".skip-link", dict.skipLink);
    const langBtn = document.getElementById("lang-toggle-btn");
    const langLabel = document.getElementById("lang-toggle-label");
    if (langBtn) {
      langBtn.setAttribute("data-lang", normalized);
      langBtn.setAttribute("aria-label", dict.langBtnAria);
    }
    if (langLabel) langLabel.textContent = dict.langBtnLabel;

    // Drawer Navigation Links & Auth Button
    document.querySelectorAll(".drawer-nav-link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (dict.drawerNav[href]) {
        link.textContent = dict.drawerNav[href];
      }
    });
    setText(".drawer-auth-btn", dict.drawerAuthBtn);
    const authBadge = document.getElementById("auth-status-badge");
    if (authBadge && state.isAuthenticated) {
      authBadge.textContent =
        state.authRole === "buyer" ? dict.verifiedBuyer : dict.verifiedDoctor;
    }

    // Document title
    const pageSlug = document.body.getAttribute("data-page-slug");
    if (!pageSlug) {
      document.title = dict.pageTitleMain;
    }

    // Hero slides (all slides including loop clones)
    dict.heroSlides.forEach((slide, idx) => {
      document.querySelectorAll('[data-hero-title="' + idx + '"]').forEach((el) => {
        el.innerHTML = slide.title;
      });
      document.querySelectorAll('[data-hero-subtitle="' + idx + '"]').forEach((el) => {
        el.innerHTML = slide.subtitle;
      });
    });

    // Main Page Sections
    setHtml(".intro-statement__title", dict.introTitle);
    setHtml(".intro-statement__desc", dict.introDesc);
    setText(".notice-card__title", dict.noticeTitle);
    setText(".notice-card__text", dict.noticeText);
    setText("#product-heading", dict.productHeading);
    setHtml("#spot-heading", dict.spotHeading);
    setHtml(".spot-content__desc", dict.spotDesc);
    setHtml("#tech-heading", dict.techHeading);
    setHtml(".tech-content__desc", dict.techDesc);
    document.querySelectorAll(".spot-content .btn-outline-sm, .tech-content .btn-outline-sm").forEach((el) => {
      el.textContent = dict.viewMorePlus;
    });

    // CEO History
    setText(".history-eyebrow", dict.historyEyebrow);
    setHtml("#history-heading", dict.historyHeading);
    setHtml(".history-intro", dict.historyIntro);
    const firstHistTab = document.querySelector('[data-history-tab="2011-present"]');
    if (firstHistTab) firstHistTab.textContent = dict.historyTab1;

    const mapHistoryPanel = (panelKey, items) => {
      const panel = document.querySelector('[data-history-panel="' + panelKey + '"]');
      if (!panel) return;
      const rows = panel.querySelectorAll(".history-item");
      items.forEach((pair, idx) => {
        if (!rows[idx]) return;
        const d = rows[idx].querySelector(".history-item__date");
        const txt = rows[idx].querySelector(".history-item__text");
        if (d) d.textContent = pair[0];
        if (txt) txt.textContent = pair[1];
      });
    };
    mapHistoryPanel("2011-present", dict.historyItems1);
    mapHistoryPanel("2001-2010", dict.historyItems2);
    mapHistoryPanel("1985-2000", dict.historyItems3);

    // Awards
    setText(".awards-eyebrow", dict.awardsEyebrow);
    setHtml("#awards-heading", dict.awardsHeading);
    setText(".awards-desc", dict.awardsDesc);
    document.querySelectorAll(".award-card").forEach((card, idx) => {
      const item = dict.awardsCards[idx];
      if (!item) return;
      const d = card.querySelector(".award-card__date");
      const desc = card.querySelector(".award-card__desc");
      if (d) d.textContent = item.date;
      if (desc) desc.innerHTML = item.desc;
    });

    // Patent
    setText(".patent-eyebrow", dict.patentEyebrow);
    setHtml("#patent-heading", dict.patentHeading);
    setHtml(".patent-sub", dict.patentSub);

    // Contact Us
    setText("#contact-heading", dict.contactHeading);
    setText(".contact-sub", dict.contactSub);
    const contactMap = [
      ["first-name", "firstName"],
      ["last-name", "lastName"],
      ["country", "country"],
      ["company", "company"],
      ["phone", "phone"],
      ["email", "email"],
    ];
    contactMap.forEach(([id, key]) => {
      const lbl = document.querySelector('label[for="' + id + '"]');
      const inp = document.getElementById(id);
      if (lbl) lbl.textContent = dict.contactLabels[key];
      if (inp) inp.placeholder = dict.contactPlaceholders[key];
    });
    const typeLabel = document.querySelector(".field-group--type .field-label");
    if (typeLabel) typeLabel.textContent = dict.contactLabels.inquiryType;
    const detailsLabel = document.querySelector('label[for="inquiry-details"]');
    if (detailsLabel) detailsLabel.textContent = dict.contactLabels.inquiryDetails;

    document.querySelectorAll("[data-inquiry-type]").forEach((btn, idx) => {
      if (dict.inquiryTypes[idx]) btn.textContent = dict.inquiryTypes[idx];
    });
    const privacySpan = document.querySelector(".privacy-check span");
    if (privacySpan) {
      privacySpan.innerHTML = dict.privacyLabel;
      bindPolicyLinks();
    }
    const submitLabel = document.querySelector(".inquiry-submit-btn > span:first-child");
    if (submitLabel) submitLabel.textContent = dict.inquiryBtn;

    // Company Tabs & Greeting + Secondary Tab Panels
    document.querySelectorAll("[data-company-tab]").forEach((tab, idx) => {
      if (dict.companyTabs[idx]) tab.textContent = dict.companyTabs[idx];
    });
    setText(".greeting-eyebrow", dict.greetingEyebrow);
    setHtml(".greeting-title", dict.greetingTitle);
    setHtml(".greeting-ceo", dict.greetingCeo);
    document.querySelectorAll(".greeting-body p").forEach((p, idx) => {
      if (dict.greetingParagraphs[idx]) p.innerHTML = dict.greetingParagraphs[idx];
    });
    Object.keys(dict.companyPanels).forEach((key) => {
      const panel = document.querySelector('[data-company-panel="' + key + '"]');
      if (!panel) return;
      const item = dict.companyPanels[key];
      const h3 = panel.querySelector("h3");
      const p = panel.querySelector("p");
      const btn = panel.querySelector("button");
      if (h3) h3.textContent = item.title;
      if (p) p.textContent = item.desc;
      if (btn && item.btn) btn.textContent = item.btn;
    });

    // Certificates
    setHtml("#cert-heading", dict.certHeading);
    document.querySelectorAll(".cert-item__label").forEach((el, idx) => {
      if (dict.certLabels[idx]) el.innerHTML = dict.certLabels[idx];
    });

    // Sub-page elements (Breadcrumb, Actions, Overview, Specs, Before & After, Siblings)
    const bcLinks = document.querySelectorAll(".sub-breadcrumb a");
    if (bcLinks[0]) bcLinks[0].textContent = dict.subBreadcrumbHome;
    if (bcLinks[1]) bcLinks[1].textContent = dict.subBreadcrumbProduct;
    document.querySelectorAll(".sub-toolbar__actions .sub-pill-btn").forEach((btn, idx) => {
      if (dict.subActions[idx]) btn.textContent = dict.subActions[idx];
    });
    setText("#sub-overview-eyebrow", dict.subEyebrow);
    setText("#sub-dl-catalog", dict.subDlCatalog);
    setText("#sub-dl-ppt", dict.subDlPpt);
    setText("#sub-features-heading", dict.subFeaturesHeading);
    setText("#sub-spec-heading", dict.subSpecHeading);
    setText("#sub-video-heading", dict.subVideoHeading);
    setText("#sub-video-note", dict.subVideoNote);
    dict.subSpecRows.forEach((row, idx) => {
      setText('[data-spec-th="' + idx + '"]', row[0]);
      setText('[data-spec-td="' + idx + '"]', row[1]);
    });
    if (pageSlug && SUB_I18N[pageSlug]) {
      const subData = SUB_I18N[pageSlug][normalized] || SUB_I18N[pageSlug].en;
      document.title = subData.title + " | PIAMO LIFTING";
      setText("#sub-overview-title", subData.title);
      setText("#sub-overview-desc", subData.desc);
      setText(".sub-breadcrumb__current", subData.title);
      setText(
        "#sub-video-title",
        normalized === "ko"
          ? subData.title + " 3D 시술 원리 영상"
          : subData.title + " 3D Clinical Animation"
      );
      subData.features.forEach((feat, idx) => {
        setText('[data-sub-feat-title="' + idx + '"]', feat[0]);
        setText('[data-sub-feat-desc="' + idx + '"]', feat[1]);
      });
    }
    setText(".sub-siblings__title", dict.subSiblingsTitle);

    // Footer (Main & Sub)
    const officeInfos = document.querySelectorAll(".office-item__info > p:first-child");
    if (officeInfos[0]) officeInfos[0].textContent = dict.footerKoreaAddr;
    if (officeInfos[1]) officeInfos[1].textContent = dict.footerJapanAddr;
    document.querySelectorAll(".footer-actions .footer-btn > span:first-child").forEach((sp, idx) => {
      if (dict.footerBtns[idx]) sp.innerHTML = dict.footerBtns[idx];
    });
    setText(".footer-notice__title", dict.noticeTitle);
    setHtml(".footer-notice__text", dict.footerNoticeText);

    // Auth Modal
    setText("#auth-modal-title", dict.modalTitle);
    setText(".modal-subtitle", dict.modalSubtitle);
    document.querySelectorAll("[data-auth-tab]").forEach((tab, idx) => {
      if (dict.modalTabs[idx]) tab.textContent = dict.modalTabs[idx];
    });
    document.querySelectorAll("#doctor-auth-form .field-label").forEach((lbl, idx) => {
      if (dict.modalDocLabels[idx]) lbl.textContent = dict.modalDocLabels[idx];
    });
    setText("#doctor-auth-form .modal-submit-btn", dict.modalDocSubmit);
    document.querySelectorAll("#buyer-auth-form .field-label").forEach((lbl, idx) => {
      if (dict.modalBuyerLabels[idx]) lbl.textContent = dict.modalBuyerLabels[idx];
    });
    setText("#buyer-auth-form .modal-submit-btn", dict.modalBuyerSubmit);
    Object.keys(dict.modalPlaceholders).forEach((id) => {
      const inp = document.getElementById(id);
      if (inp) inp.placeholder = dict.modalPlaceholders[id];
    });

    // Generic bilingual data attributes (all sub-page Figma modules)
    document.querySelectorAll("[data-i18n-en][data-i18n-ko]").forEach((el) => {
      const val = normalized === "ko" ? el.getAttribute("data-i18n-ko") : el.getAttribute("data-i18n-en");
      if (val !== null) {
        el.innerHTML = val;
      }
    });

    window.dispatchEvent(
      new CustomEvent("piamo:language-change", { detail: { lang: normalized } })
    );
  }

  function bindPolicyLinks() {
    document.querySelectorAll("[data-policy-link]").forEach((el) => {
      if (el.dataset.policyBound === "1") return;
      el.dataset.policyBound = "1";
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.alert(t().msgPolicyAlert);
      });
    });
  }

  /* --------------------------------------------------------------------------
     1. Header Scroll & Language Toggle
     -------------------------------------------------------------------------- */
  function initHeader() {
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 10);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(state.lang === "en" ? "ko" : "en");
      });
    }

    let savedLang = "en";
    try {
      const stored = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (stored === "ko" || stored === "en") savedLang = stored;
    } catch (_) {
      // Ignore
    }
    applyLanguage(savedLang);

    window.PiamoI18n = {
      setLanguage: applyLanguage,
      getLanguage: () => state.lang,
    };
  }

  /* --------------------------------------------------------------------------
     2. Right-Slide Accordion Navigation Drawer
     - Single-open 1-depth -> 2-depth accordion + Dim backdrop + ESC close + Language toggle
     -------------------------------------------------------------------------- */
  function initDrawer() {
    const drawer = document.getElementById("site-drawer");
    const openBtn = document.getElementById("menu-open-btn");
    const header = document.getElementById("site-header");
    if (!drawer || !openBtn) return;

    const closeTriggers = drawer.querySelectorAll("[data-drawer-close]");
    const accItems = drawer.querySelectorAll("[data-acc-item]");
    const drawerLangBtn = drawer.querySelector("[data-drawer-lang-toggle]");

    let isDrawerWantedOpen = false;
    let openPanelTimer = null;
    let redXTimer = null;
    let closeMorphTimer = null;
    let unlockTimer = null;

    const clearDrawerTimers = () => {
      if (openPanelTimer) {
        window.clearTimeout(openPanelTimer);
        openPanelTimer = null;
      }
      if (redXTimer) {
        window.clearTimeout(redXTimer);
        redXTimer = null;
      }
      if (closeMorphTimer) {
        window.clearTimeout(closeMorphTimer);
        closeMorphTimer = null;
      }
      if (unlockTimer) {
        window.clearTimeout(unlockTimer);
        unlockTimer = null;
      }
    };

    const updateDrawerXAlignment = () => {
      // Align the morphed X center directly above the drawer's +/- icon column on EVERY viewport width (375px ~ 4K)
      const isMobile = window.innerWidth <= 767;
      const drawerRightPad = isMobile ? 24 : 52;
      const targetCenterX = window.innerWidth - drawerRightPad - 10; // 10px = half of .drawer-acc-icon (20px)

      // Compute natural (unshifted) center X of #menu-open-btn from .header-inner (immune to button transitions)
      const headerInner = header ? header.querySelector(".header-inner") : null;
      let naturalCenterX;
      if (headerInner) {
        const innerRect = headerInner.getBoundingClientRect();
        const innerPadRight = parseFloat(window.getComputedStyle(headerInner).paddingRight) || 0;
        // #menu-open-btn is 44px wide with margin-right: -6px at the right edge of .header-inner content
        naturalCenterX = innerRect.right - innerPadRight + 6 - 22;
      } else {
        const btnRect = openBtn.getBoundingClientRect();
        naturalCenterX = btnRect.left + btnRect.width / 2;
      }
      const dx = Math.round(targetCenterX - naturalCenterX);
      const absDx = Math.abs(dx);
      const turns = absDx >= 220 ? 3 : absDx >= 80 ? 2 : 1;
      openBtn.style.setProperty("--drawer-x-shift", dx + "px");
      openBtn.style.setProperty("--drawer-x-spin", turns * 360 + "deg");
    };

    const openDrawer = () => {
      clearDrawerTimers();
      isDrawerWantedOpen = true;

      // Preserve exact viewport width (0px shift when scrollbar locks)
      if (!document.body.classList.contains("is-locked")) {
        const scrollbarW = Math.max(
          0,
          window.innerWidth - document.documentElement.clientWidth
        );
        document.documentElement.style.setProperty(
          "--scrollbar-comp",
          scrollbarW + "px"
        );
      }

      updateDrawerXAlignment();

      // Phase 1: Morph black 3-bar -> black X & spin 360deg while gliding to +/- column
      openBtn.classList.remove("is-x-red");
      openBtn.classList.add("is-active", "is-spin");
      openBtn.setAttribute("aria-expanded", "true");
      openBtn.setAttribute("aria-label", "Close navigation menu");
      if (header) header.classList.add("is-drawer-open");
      document.documentElement.classList.add("is-locked");
      document.body.classList.add("is-locked");

      // Phase 2: Once black X finishes crossing, dissolve & glide drawer slowly
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");

      // Phase 3: After 360deg spin & drawer arrival, dissolve black X into Piamo Crimson Red
      openBtn.classList.add("is-x-red");
    };

    window.addEventListener("resize", () => {
      if (isDrawerWantedOpen) {
        updateDrawerXAlignment();
      }
    });

    const closeDrawer = () => {
      clearDrawerTimers();
      isDrawerWantedOpen = false;

      // Reverse Phase 1 (0ms): Red X dissolves to black & spins 360deg back while drawer dissolves away
      openBtn.classList.remove("is-x-red", "is-spin");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");

      // Reverse Phase 2 (820ms): After 360deg spin finishes, black X unwinds -> 2 black lines -> middle line appears
      closeMorphTimer = window.setTimeout(() => {
        if (isDrawerWantedOpen) return;
        openBtn.classList.remove("is-active");
        openBtn.setAttribute("aria-expanded", "false");
        openBtn.setAttribute("aria-label", "Open navigation menu");
      }, 820);

      // Reverse Phase 3 (1050ms): Release header transparency & scroll lock cleanly after drawer dissolve finishes
      unlockTimer = window.setTimeout(() => {
        if (isDrawerWantedOpen) return;
        if (header) header.classList.remove("is-drawer-open");
        document.documentElement.classList.remove("is-locked");
        document.body.classList.remove("is-locked");
        document.documentElement.style.removeProperty("--scrollbar-comp");
      }, 1050);
    };

    const toggleDrawer = () => {
      if (isDrawerWantedOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    };

    openBtn.addEventListener("click", toggleDrawer);
    closeTriggers.forEach((el) => el.addEventListener("click", closeDrawer));

    // Single-open 1-depth accordion interaction
    accItems.forEach((item) => {
      const trigger = item.querySelector("[data-acc-trigger]");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        accItems.forEach((other) => {
          const otherTrigger = other.querySelector("[data-acc-trigger]");
          const isTarget = other === item && willOpen;
          other.classList.toggle("is-open", isTarget);
          if (otherTrigger) {
            otherTrigger.setAttribute("aria-expanded", String(isTarget));
          }
        });
      });
    });

    if (drawerLangBtn) {
      drawerLangBtn.addEventListener("click", () => {
        applyLanguage(state.lang === "en" ? "ko" : "en");
      });
    }

    window.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        (isDrawerWantedOpen || drawer.classList.contains("is-open"))
      ) {
        closeDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Hero Infinite Center-Mode Sliding Carousel
     - Left/Right dimmed peeking slides smoothly slide into the center
     -------------------------------------------------------------------------- */
  function initHeroCarousel() {
    const viewport = document.getElementById("hero-viewport");
    const track = document.getElementById("hero-track");
    const prevArrowBtn = document.getElementById("hero-arrow-prev");
    const nextArrowBtn = document.getElementById("hero-arrow-next");
    const dotBtns = document.querySelectorAll("[data-hero-dot]");

    if (!viewport || !track) return;

    const origSlides = Array.from(track.querySelectorAll(".hero-slide"));
    const count = origSlides.length;
    if (count < 2) return;

    // Clone last 2 slides at the front and first 2 slides at the end so left & right peeks are always visible
    const prependCount = 2;
    for (let i = 0; i < prependCount; i++) {
      const clone = origSlides[count - 1 - i].cloneNode(true);
      clone.classList.remove("is-active");
      clone.setAttribute("aria-hidden", "true");
      track.insertBefore(clone, track.firstChild);
    }
    for (let i = 0; i < prependCount; i++) {
      const clone = origSlides[i].cloneNode(true);
      clone.classList.remove("is-active");
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    }

    const allSlides = Array.from(track.querySelectorAll(".hero-slide"));
    let trackIndex = prependCount; // Starts on real Slide 0
    let isAnimating = false;
    let autoTimer = null;
    const AUTO_DELAY = 4500;

    const getRealIndex = (tIdx) => {
      return (((tIdx - prependCount) % count) + count) % count;
    };

    const updateActiveClasses = (tIdx) => {
      const realIdx = getRealIndex(tIdx);
      state.heroIndex = realIdx;
      allSlides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === tIdx);
      });
      dotBtns.forEach((dot, i) => {
        const active = i === realIdx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    const positionTrack = (tIdx, instant) => {
      const targetSlide = allSlides[tIdx];
      if (!targetSlide) return;
      const viewportWidth = viewport.clientWidth;
      const slideCenter = targetSlide.offsetLeft + targetSlide.offsetWidth / 2;
      const offsetX = Math.round(viewportWidth / 2 - slideCenter);

      if (instant) {
        track.classList.add("is-instant");
        updateActiveClasses(tIdx);
        track.style.transform = "translate3d(" + offsetX + "px, 0, 0)";
        // Force reflow before re-enabling transitions so neither track nor slide flashes
        void track.offsetWidth;
        track.classList.remove("is-instant");
      } else {
        track.style.transform = "translate3d(" + offsetX + "px, 0, 0)";
        updateActiveClasses(tIdx);
      }
    };

    const stopAuto = () => {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      autoTimer = window.setInterval(() => {
        moveBy(1);
      }, AUTO_DELAY);
    };

    const moveBy = (delta) => {
      if (isAnimating) return;
      isAnimating = true;
      trackIndex += delta;
      positionTrack(trackIndex, false);
    };

    const goToReal = (realIdx) => {
      if (isAnimating) return;
      const targetTrackIdx = prependCount + realIdx;
      if (targetTrackIdx === trackIndex) return;
      isAnimating = true;
      trackIndex = targetTrackIdx;
      positionTrack(trackIndex, false);
      startAuto();
    };

    track.addEventListener("transitionend", (e) => {
      if (e.target !== track || e.propertyName !== "transform") return;
      isAnimating = false;
      // Seamless silent loop snap when reaching cloned edges
      if (trackIndex >= prependCount + count) {
        trackIndex -= count;
        positionTrack(trackIndex, true);
      } else if (trackIndex < prependCount) {
        trackIndex += count;
        positionTrack(trackIndex, true);
      }
    });

    // Clicking adjacent peeking slide glides it into center; clicking active product slide navigates to its product page
    allSlides.forEach((slide, i) => {
      slide.addEventListener("click", () => {
        if (i === trackIndex) {
          const href = slide.getAttribute("data-slide-href");
          if (href) {
            window.location.href = href;
          }
          return;
        }
        moveBy(i > trackIndex ? 1 : -1);
        startAuto();
      });
    });

    if (prevArrowBtn) {
      prevArrowBtn.addEventListener("click", () => {
        moveBy(-1);
        startAuto();
      });
    }
    if (nextArrowBtn) {
      nextArrowBtn.addEventListener("click", () => {
        moveBy(1);
        startAuto();
      });
    }

    dotBtns.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-hero-dot") || "0", 10);
        goToReal(idx);
      });
    });

    viewport.addEventListener("mouseenter", stopAuto);
    viewport.addEventListener("mouseleave", startAuto);
    viewport.addEventListener("focusin", stopAuto);
    viewport.addEventListener("focusout", startAuto);

    window.addEventListener("resize", () => {
      positionTrack(trackIndex, true);
    });

    // Initial centered alignment
    positionTrack(trackIndex, true);
    startAuto();
  }

  /* --------------------------------------------------------------------------
     4. Optional 3D Video Slot Activation (Spot of PIAMO LIFTING)
     -------------------------------------------------------------------------- */
  function initSpotVideoSlot() {
    const videoEl = document.getElementById("spot-3d-video");
    if (!videoEl) return;

    videoEl.addEventListener("loadeddata", () => {
      videoEl.classList.add("is-ready");
      videoEl.play().catch(() => {});
    });
  }

  /* --------------------------------------------------------------------------
     5. CEO's History Period Tabs
     -------------------------------------------------------------------------- */
  function initHistoryTabs() {
    const tabs = document.querySelectorAll("[data-history-tab]");
    const panels = document.querySelectorAll("[data-history-panel]");
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-history-tab");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-history-panel") !== target;
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Company Info Tabs (Greeting / Exhibition / Before & After / Clinic / IR)
     -------------------------------------------------------------------------- */
  function initCompanyTabs() {
    const tabs = document.querySelectorAll("[data-company-tab]");
    const panels = document.querySelectorAll("[data-company-panel]");
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-company-tab");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-company-panel") !== target;
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Contact Us Form & Inquiry Type Selector
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const typeBtns = document.querySelectorAll("[data-inquiry-type]");
    const typeInput = document.getElementById("inquiry-type-input");
    const feedbackEl = document.getElementById("contact-feedback");
    const detailsEl = document.getElementById("inquiry-details");

    document.querySelectorAll("[data-product-name]").forEach((link) => {
      link.addEventListener("click", () => {
        const prod = link.getAttribute("data-product-name");
        if (detailsEl && prod && !detailsEl.value.trim()) {
          detailsEl.value = "Product Inquiry: " + prod + "\n";
        }
      });
    });

    typeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-inquiry-type") || "Demo Request";
        if (typeInput) typeInput.value = val;
        typeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    bindPolicyLinks();

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = t();
      const firstName = form.first_name.value.trim();
      const lastName = form.last_name.value.trim();
      const country = form.country.value.trim();
      const company = form.company.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();
      const agreed = form.privacy_agreed.checked;

      if (!firstName || !lastName || !country || !company || !phone || !email) {
        showFeedback(feedbackEl, "error", dict.msgRequired);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback(feedbackEl, "error", dict.msgEmail);
        return;
      }
      if (!agreed) {
        showFeedback(feedbackEl, "error", dict.msgPrivacy);
        return;
      }

      showFeedback(feedbackEl, "success", dict.msgInquirySuccess);
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     8. Doctor License & Buyer Verification Modal
     -------------------------------------------------------------------------- */
  function initAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (!modal) return;

    const openTriggers = document.querySelectorAll('[data-modal-open="auth-modal"]');
    const closeTriggers = modal.querySelectorAll("[data-modal-close]");
    const tabBtns = modal.querySelectorAll("[data-auth-tab]");
    const docForm = document.getElementById("doctor-auth-form");
    const buyerForm = document.getElementById("buyer-auth-form");
    const authBadge = document.getElementById("auth-status-badge");

    const openModal = (triggerEl) => {
      const menuBtn = document.getElementById("menu-open-btn");
      if (triggerEl && triggerEl.closest("#site-drawer") && menuBtn) {
        state.lastFocusedEl = menuBtn;
      } else {
        state.lastFocusedEl = document.activeElement;
      }
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      const firstInput = modal.querySelector("form:not([hidden]) input");
      if (firstInput) firstInput.focus();
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
        state.lastFocusedEl.focus();
      }
    };

    openTriggers.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(btn);
      });
    });

    closeTriggers.forEach((btn) => btn.addEventListener("click", closeModal));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    tabBtns.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-auth-tab");
        tabBtns.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        if (docForm) docForm.hidden = target !== "doctor";
        if (buyerForm) buyerForm.hidden = target !== "buyer";
      });
    });

    const setAuthenticated = (payload) => {
      const dict = t();
      state.isAuthenticated = true;
      state.authRole = payload.role || "doctor";
      if (authBadge) {
        authBadge.hidden = false;
        authBadge.textContent =
          state.authRole === "buyer" ? dict.verifiedBuyer : dict.verifiedDoctor;
      }
      window.dispatchEvent(new CustomEvent("piamo:auth-verified", { detail: payload }));
    };

    if (docForm) {
      const fb = docForm.querySelector('[data-auth-feedback="doctor"]');
      docForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const dict = t();
        const lic = docForm.license_number.value.trim();
        const name = docForm.doctor_name.value.trim();
        const hosp = docForm.hospital_name.value.trim();
        if (!/^\d{5,6}$/.test(lic) || !name || !hosp) {
          showFeedback(fb, "error", dict.msgDocError);
          return;
        }
        setAuthenticated({ role: "doctor", licenseNumber: lic, name, organization: hosp });
        showFeedback(fb, "success", dict.msgDocSuccess);
        setTimeout(closeModal, 700);
      });
    }

    if (buyerForm) {
      const fb = buyerForm.querySelector('[data-auth-feedback="buyer"]');
      buyerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const dict = t();
        const comp = buyerForm.company_name.value.trim();
        const reg = buyerForm.business_reg_no.value.trim();
        const email = buyerForm.buyer_email.value.trim();
        if (!comp || !reg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showFeedback(fb, "error", dict.msgBuyerError);
          return;
        }
        setAuthenticated({ role: "buyer", company: comp, regNo: reg, email });
        showFeedback(fb, "success", dict.msgBuyerSuccess);
        setTimeout(closeModal, 700);
      });
    }

    window.PiamoAuth = {
      openModal,
      closeModal,
      setAuthenticated,
      getState: () => Object.assign({}, state),
    };
  }

  /* --------------------------------------------------------------------------
     9. Admin SEO Dynamic Helper
     -------------------------------------------------------------------------- */
  function initSeoHelper() {
    window.PiamoSEO = {
      apply(seoData) {
        if (!seoData || typeof seoData !== "object") return;
        if (seoData.title) document.title = seoData.title;
        Object.keys(seoData).forEach((key) => {
          const el = document.querySelector('meta[data-seo-field="' + key + '"]');
          if (el && seoData[key]) el.setAttribute("content", seoData[key]);
        });
      },
    };
  }

  /* --------------------------------------------------------------------------
     10. Sub-Page Floating Chapter Nav Scroll-Spy
     -------------------------------------------------------------------------- */
  function initSubQuickNav() {
    const navItems = Array.from(document.querySelectorAll(".sub-quick-nav__item"));
    if (!navItems.length) return;

    const pairs = navItems
      .map((item) => {
        const href = item.getAttribute("href") || "";
        const target = href.startsWith("#") ? document.querySelector(href) : null;
        return { item, target };
      })
      .filter((p) => p.target);

    if (!pairs.length) return;

    const updateActive = () => {
      const scrollY = window.scrollY + 220;
      let activePair = pairs[0];
      for (const p of pairs) {
        if (p.target.offsetTop <= scrollY) {
          activePair = p;
        }
      }
      navItems.forEach((el) => el.classList.toggle("is-active", el === activePair.item));
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  /* --------------------------------------------------------------------------
     11. Scroll Reveal Animation (IntersectionObserver · Once · Reduced Motion)
     - Refined medical B2B vertical slide-up reveal (24px -> 0, 0.7s ease-out)
     - Staggered sibling delays for card/cert grids; hero stays immediately visible
     - Guarantees zero hidden elements when reaching page bottom
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const singleSelectors = [
      ".intro-grid",
      ".product-section .sec-head",
      ".spot-grid",
      ".tech-grid",
      ".history-grid",
      ".awards-section .awards-copy",
      ".awards-section .awards-grid > div:first-child",
      ".patent-section .container > *",
      ".contact-section .sec-head",
      ".contact-section .contact-form",
      ".company-tabs-section .company-tablist",
      ".company-tabs-section .greeting-grid",
      ".cert-section .sec-head",
      ".site-footer .footer-logo-row",
      ".site-footer .footer-main",
      ".site-footer .footer-bottom",
      ".mod-section .sec-head",
      ".mod-split",
      ".mod-full-visual",
      ".sub-ba-banner",
    ];

    const staggerGroups = [
      { selector: ".product-grid > .product-card", step: 75, wrap: 5 },
      { selector: ".awards-cards > .award-card", step: 85, wrap: 3 },
      { selector: ".cert-row--top > *", step: 75, wrap: 4 },
      { selector: ".cert-row--bottom > *", step: 75, wrap: 4 },
      { selector: ".mod-card-grid > *", step: 75, wrap: 4 },
      { selector: ".mod-tip-grid > *", step: 75, wrap: 4 },
    ];

    const targetMap = new Map();

    const registerEl = (el, delayMs) => {
      if (!el || targetMap.has(el)) return;
      // Never hide hero/header/drawer/modal or elements inside hidden tab panels
      if (
        el.closest(
          ".hero-section, .sub-hero, .sub-wip-section, .site-header, #site-drawer, #auth-modal, [hidden]"
        )
      ) {
        return;
      }
      targetMap.set(el, delayMs);
    };

    singleSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => registerEl(el, 0));
    });

    staggerGroups.forEach(({ selector, step, wrap }) => {
      const items = Array.from(document.querySelectorAll(selector));
      items.forEach((el, idx) => {
        const delay = (idx % wrap) * step;
        registerEl(el, delay);
      });
    });

    const targets = Array.from(targetMap.keys());
    if (!targets.length) return;

    const revealElement = (el, immediate) => {
      if (el.classList.contains("is-revealed")) return;
      const delay = targetMap.get(el) || 0;
      el.classList.add("is-revealed");
      if (immediate) {
        el.classList.add("is-reveal-done");
      } else {
        window.setTimeout(() => {
          el.classList.add("is-reveal-done");
        }, 760 + delay);
      }
    };

    if (prefersReducedMotion || typeof window.IntersectionObserver !== "function") {
      targets.forEach((el) => {
        el.classList.add("scroll-reveal", "is-revealed", "is-reveal-done");
      });
      return;
    }

    targets.forEach((el) => {
      const delay = targetMap.get(el) || 0;
      if (delay > 0) {
        el.style.setProperty("--reveal-delay", delay + "ms");
      }
      el.classList.add("scroll-reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target, false);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    const checkVisibleAndBottom = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 80;

      targets.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        const rect = el.getBoundingClientRect();
        if (atBottom || (rect.top < vh - 16 && rect.bottom > 0)) {
          revealElement(el, false);
          observer.unobserve(el);
        }
      });
    };

    targets.forEach((el) => observer.observe(el));

    // Reveal any elements already within initial viewport (e.g. intro right below hero)
    window.requestAnimationFrame(checkVisibleAndBottom);

    let rafId = null;
    window.addEventListener(
      "scroll",
      () => {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          checkVisibleAndBottom();
        });
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initDrawer();
    initHeroCarousel();
    initSpotVideoSlot();
    initHistoryTabs();
    initCompanyTabs();
    initContactForm();
    initAuthModal();
    initSeoHelper();
    initSubQuickNav();
    initPendingToast();
  });

  /* --------------------------------------------------------------------------
     12. Pending Sub-Page Toast Notification (6th+ Unconnected Products)
     -------------------------------------------------------------------------- */
  function initPendingToast() {
    const pendingEls = document.querySelectorAll("[data-toast-pending]");
    if (!pendingEls.length) return;

    let toastEl = document.getElementById("piamo-toast");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "piamo-toast";
      toastEl.className = "piamo-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }

    let timer = null;
    const showToast = () => {
      toastEl.textContent = "상세 페이지는 순차 오픈 예정입니다.";
      toastEl.classList.add("is-visible");
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 2800);
    };

    pendingEls.forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const drawer = document.getElementById("site-drawer");
        const openBtn = document.getElementById("menu-open-btn");
        if (drawer && drawer.classList.contains("is-open") && openBtn) {
          openBtn.click();
        }
        showToast();
      });
    });
  }
})();
