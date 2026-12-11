/**
     * 1-BIT MONOCHROME BAYER DITHERING 3D RINGED PLANET ENGINE
     * - 8x8 Ordered Bayer Matrix 디더링을 통한 순수 흑백(#000000 / #FFFFFF) 픽셀 렌더링
     * - 구면 3D 좌표계 위 절차적 크레이터, 광선 분출물(Ray Ejecta), 어두운 바다(Maria) 및 방향광 명암 계산
     * - 행성 본체 앞/뒤 가림(Occlusion)과 그림자가 정확히 반영되는 기울어진 다중 동심원 고리 & 위성 공전
     */
    const viewport = document.getElementById('viewport');
    const canvas = document.getElementById('ditherCanvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const spacecraftLink = document.getElementById('spacecraftLink');
    const brandLogo = document.getElementById('brandLogo');
    const spacecraftMenu = document.getElementById('spacecraftMenu');

    const speedSlider = document.getElementById('speedSlider');
    const zoomSlider = document.getElementById('zoomSlider');
    const btnPause = document.getElementById('btnPause');
    const btnReset = document.getElementById('btnReset');
    const btnSwitchPlanet = document.getElementById('btnSwitchPlanet');

    // 팝업 창 DOM 참조
    const planetPopup = document.getElementById('planetPopup');
    const popupHeader = document.getElementById('popupHeader');
    const popupBitmapCanvas = document.getElementById('popupBitmapCanvas');
    const popupCtx = popupBitmapCanvas.getContext('2d', { alpha: false });
    const popupImagePlaceholder = document.getElementById('popupImagePlaceholder');
    const popupPlanetImage = document.getElementById('popupPlanetImage');
    const btnOpenStandalone = document.getElementById('btnOpenStandalone');
    const popupRotVal = document.getElementById('popupRotVal');
    const popupTiltVal = document.getElementById('popupTiltVal');
    const popupStatusVal = document.getElementById('popupStatusVal');
    const popupTelemetryTag = document.getElementById('popupTelemetryTag');
    const popupStory = document.getElementById('popupStory');
    const popupMetaGrid = document.getElementById('popupMetaGrid');
    const popupHint = document.getElementById('popupHint');
    const planetInfoPanel = document.getElementById('planetInfoPanel');
    const panelTitle = document.getElementById('panelTitle');
    const panelImageSlot = document.getElementById('panelImageSlot');
    const panelPlanetImage = document.getElementById('panelPlanetImage');
    const panelImagePlaceholder = document.getElementById('panelImagePlaceholder');
    const panelImageCounter = document.getElementById('panelImageCounter');
    const panelDescription = document.getElementById('panelDescription');
    const peopleCount = document.getElementById('peopleCount');
    const peopleGrid = document.getElementById('peopleGrid');
    const profileDetailPanel = document.getElementById('profileDetailPanel');
    const profileTitle = document.getElementById('profileTitle');
    const profileImageSlot = document.getElementById('profileImageSlot');
    const profilePortrait = document.getElementById('profilePortrait');
    const profileName = document.getElementById('profileName');
    const profileBirthDate = document.getElementById('profileBirthDate');
    const profileNationality = document.getElementById('profileNationality');
    const profileLinkWindow = document.getElementById('profileLinkWindow');
    const profileLinkStatus = document.getElementById('profileLinkStatus');
    const profileLinkMessage = document.getElementById('profileLinkMessage');
    const profileLinkSlot = document.getElementById('profileLinkSlot');
    const btnOpenProfileLink = document.getElementById('btnOpenProfileLink');
    const imageViewer = document.getElementById('imageViewer');

    const aboutButton = document.getElementById('btnAbout');
    const aboutPanel = document.getElementById('aboutPanel');
    const aboutOverlay = document.getElementById('aboutOverlay');

    // ===== 직접 수정하는 내용 =====
    // 링크 주소, 이미지 경로, 이름, 생년월일, 국적은 아래 MANUAL_CONTENT에서 바꾸세요.
    // PNG 이미지는 HTML 파일과 같은 폴더에 둡니다. 소행: s1.png~s7.png / 지구: e1.png~e8.png
    const MANUAL_CONTENT = {
      logoImage: 'a2o-logo.png',
      planetImages: {
        soulite: 'soulite.png',
        earth: 'earth.png'
      },
      // 왼쪽 행성 클릭창 상단의 자동 슬라이드 이미지 3장. PNG 파일을 HTML과 같은 폴더에 둡니다.
      panelImages: {
        soulite: ['soulite-1.png', 'soulite-2.png', 'soulite.png'],
        earth: ['earth-1.png', 'earth-2.png', 'earth-3.png']
      },
      // 각 프로필의 links 배열에 링크를 여러 개 입력합니다.
      spacecraftLinks: [
        { label: '[SUPERSTAR] Official Music Video', url: 'https://youtu.be/IAURqrShEUQ?si=uIeSvE6zk3FKe99y' },
        { label: '[SUPERSTAR] INFINITE Music Video', url: 'https://youtu.be/B5Aa4gnnt9I?si=fzXCINRjWPzaoX65' },
        { label: '[Dancing in the Dark] Official Music Video', url: 'https://youtu.be/JPJokqIoIJI?si=vBbtr_07qdmyUtSC' },
        { label: '[While We’re Young] Special Video', url: 'https://youtu.be/JfNv_iGb_G8?si=AQ7THoFxclm_RbU7' }
      ],
      people: {
        soulite: [
          {
            id: '문 | MOON',
            image: 's1.png',
            name: '문',
            birthDate: '2007.04.07',
            nationality: 'Korea',
            links: [
              { label: '[얼빡직캠 4k]', url: 'https://youtu.be/NLeNfoHAEAc?si=orDgCc3p0SlsQgHJ' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/kekHVsqHwls?si=p5VjefsM29ti9wST' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/KWRX74PY91g?si=9CCV7rgTQDFDr3GN' },
              { label: '[입덕직캠]', url: 'https://youtu.be/NovH0EbLQM8?si=WfUbU_Zpepl2IvAv' },
              { label: '[페이스캠 4K]', url: 'https://youtu.be/4uTeZJah98s?si=lwADXVhCPG2GIGAj' }
            ]
          },
          {
            id: '서하 | SEOHA',
            image: 's2.png',
            name: '서하',
            birthDate: '2008.01.01',
            nationality: 'Korea',
            links: [
                { label: '[음중직캠]', url: 'https://youtu.be/06eFsw-4Rm8?si=B0AlV0uAqp03_lmW' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/pT1YEoDGD8I?si=SQIBrHsEGiR-r_0s' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/fZU0fJOQu7o?si=JyhwyZn-7Rz6rP5T' },
              { label: '[쇼챔직캠 4k]', url: 'https://youtu.be/R1gMAH-IYVA?si=z5TOMJwkcaNUUh3-' },
              { label: '[페이스캠 4K]', url: 'https://youtu.be/mgm-ZvMhdAg?si=XZ14uQ03-ASiUrX9' }
            ]
          },
          {
            id: '가쿠 | GAKU',
            image: 's3.png',
            name: '가쿠',
            birthDate: '2009.09.04',
            nationality: 'Japan',
            links: [
                { label: '[얼빡직캠 4k]', url: 'https://youtu.be/A5MPS2AplvQ?si=68pmeSWcnVu3TRzJ' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/Gh7kzB38zes?si=pgvkhaBkzaRQRLZ-' },
              { label: '[MPD직캠]', url: 'https://youtu.be/N50_f6b_ExE?si=cgaKrqpvFIgwdmWm' },
              { label: '[안방1열 직캠 4k]', url: 'https://youtu.be/lVyvSvDxv00?si=zAL6_XUtjL5kTSHz' },
              { label: '[K-Fancam]', url: 'https://youtu.be/UHFMgZtwmOc?si=or3pW-12HBWz1K4_' }
            ]
          },
          {
            id: '시원 | SEE-ONE',
            image: 's4.png',
            name: '시원',
            birthDate: '2011.02.10',
            nationality: 'Korea/Japan',
            links: [{ label: '[음중직캠]', url: 'https://youtu.be/F33CuuvrXj0?si=nKXMZ23tz5NbOZfI' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/6TFiDQVRA9s?si=dS2Msz3PTWUduGW0' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/S2M_Q0UBw3s?si=QxiW6eLw-LW43t2i' },
              { label: '[쇼챔직캠]', url: 'https://youtu.be/Aya4oPdU-FI?si=_vI-GQmVYdt4FNpW' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/trGDY1wRpw0?si=kQijdUGj6zvNh7vo' }]
          },
          {
            id: '타이 | TAI',
            image: 's5.png',
            name: '타이',
            birthDate: '2011.07.08',
            nationality: 'China',
            links: [
            { label: '[얼빡직캠 4k]', url: 'https://youtu.be/_RUaVOZ-4bA?si=mviXDvKqW7QyIqs7' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/uSo7vIFZfoM?si=hnwEYc_9jZNzpyFC' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/Cu8XEunEvF4?si=KEM2H_MAqp71VpTe' },
              { label: '[MPD직캠]', url: 'https://youtu.be/0AR_RTwr5x8?si=sxAcnYAGBUJ6_wFA' },
              { label: '[페이스캠 4K]', url: 'https://youtu.be/7tE97SS2Yi0?si=iG8_JnwGcoR_ualw' }]
          },
          {
            id: '알루어 | ALURE',
            image: 's6.png',
            name: '알루어',
            birthDate: '2011.08.09',
            nationality: 'Thailand',
            links: [
                { label: '[쇼챔직캠 4k]', url: 'https://youtu.be/cN8UIsynHBI?si=FXm9BWceixaO1PO2' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/wP8pugPj6RY?si=giMazFP0Gnkn5Elr' },]
          },
          {
            id: '에이든 | AYDEN',
            image: 's7.png',
            name: '에이든',
            birthDate: '2012.03.27',
            nationality: 'China',
            links: [
                { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/OoVtFFncUCo?si=kEMrG2ilv9tSJpM8' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/TgtXsJSmXgI?si=PYaAA5NoPY4Up2Jd' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/wzmMCa4e_vs?si=rM4jruypYSwV0yQ3' },
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/FqIKJJteUNI?si=jIArS8R2C_yo6ifP' },
              { label: '[MPD직캠]', url: 'https://youtu.be/IbEYMWKcv5w?si=e_gfxkmrUwMCOtEv' }]
          }
        ],
        earth: [
          {
            id: '소라 | SORA',
            image: 'e1.png',
            name: '소라',
            birthDate: '2007.07.30',
            nationality: 'Japan',
            links: [
              { label: '[FAN PICK CAM 4K]', url: 'https://youtu.be/2QPN0tFcv6c?si=mIweAWJHBwyyYGZL' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/RDjOQUoe2uA?si=5fDq6kPEvThURdgB' },
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/B9U-KlRVMHw?si=T2aggDmv5EI8cae8' },
              { label: '[MPD직캠]', url: 'https://youtu.be/7AbJ9HxM_ZY?si=GDSZK5QHFyYf-QqF' }]
          },
          {
            id: '테오 | TEO',
            image: 'e2.png',
            name: '테오',
            birthDate: '2009.07.30',
            nationality: 'china',
            links: [
              { label: '[캐치캠 4K]', url: 'https://youtu.be/r0OYQSlNubw?si=mQAt9quEZ068A3jG' },
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/d3zwZtXk7Co?si=__wtJexpkmi0r6B-' },]
          },
          {
            id: '준 | JUNE',
            image: 'e3.png',
            name: '준',
            birthDate: '2009.11.09',
            nationality: 'china',
            links: [
              { label: '[캐치캠 4K]', url: 'https://youtu.be/CQB0Xvdjyj8?si=JaHJNiLvGka-ghBJ' },
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/dLnY9xh4nSw?si=mObwgMtUO6azO_oE' },]
          },
          {
            id: '한성 | HANSUNG',
            image: 'e4.png',
            name: '한성',
            birthDate: '2010.02.25',
            nationality: 'Korea',
            links: [
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/TX-ZozSVob0?si=BSW7FsFv4HIa6WGH' },]
          },
          {
            id: '루시엔 | LUCIEN',
            image: 'e5.png',
            name: '루시엔',
            birthDate: '2010.12.10',
            nationality: 'Korea/USA',
            links: [
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/p4k1ZAdEgsA?si=nF4UGfyjB7CtFUww' },]
          },
          {
            id: '소노 | SONO',
            image: 'e6.png',
            name: '소노',
            birthDate: '2011.11.05',
            nationality: 'Japan',
            links: [
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/dVYHKW1faLQ?si=zKv1iqLm1CrRQnZt' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/qs0u1X3munY?si=mtchp-d2wOuv1uee' },
              { label: '[쇼챔직캠 4K]', url: 'https://youtu.be/cv6C5_p0F_o?si=BfUSWTu6hkHRHrk9' },]
          },
          {
            id: '자이 | ZAI',
            image: 'e7.png',
            name: '자이',
            birthDate: '2012.01.06',
            nationality: 'China',
            links: [
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/xO4OQZk1zog?si=Wdrrg1uD6CmCa8qX' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/DDYY-uFJzNQ?si=1rLeOJT-eCDxB5YT' },
              { label: '[안방1열 직캠 4K]', url: 'https://youtu.be/KJOdCWVMx4s?si=sbzXVD63ie4xVhg9' },
              { label: '[얼빡직캠 4K]', url: 'https://youtu.be/SocBGJVRtg4?si=9NrmvxHm64MnU3vc' },
              { label: '[음중직캠]', url: 'https://youtu.be/Hi3etRr_NGg?si=9mZflBCgJrNkoctP' }]
          },
          {
            id: '제트 | ZET',
            image: 'e8.png',
            name: '제트',
            birthDate: '2012.06.21',
            nationality: 'China',
            links: [
              { label: '[페이스캠 4K]', url: 'https://youtu.be/k75DDPwXzJk?si=gr9dhbXhzijFgoHh' },
              { label: '[캐치캠 4K]', url: 'https://youtu.be/L69U7YdiD-o?si=mlHVDIxNmDGNzgz_' },
              { label: '[음중직캠]', url: 'https://youtu.be/LFk3DVBp6Ow?si=uA2FK41gXLt7yVib' },
              { label: '[페이스캠 4K]', url: 'https://youtu.be/lSscEV36v7g?si=hLLkBB4eOzfYAsWE' },
              { label: '[MPD직캠]', url: 'https://youtu.be/9tBbS7QmheU?si=vHTqhTjCMyn1kF4F' }]
          }
        ]
      }
    };

    // 8x8 Bayer Ordered Dithering 행렬 (0 ~ 63)
    const BAYER_8X8 = [
      [ 0, 32,  8, 40,  2, 34, 10, 42],
      [48, 16, 56, 24, 50, 18, 58, 26],
      [12, 44,  4, 36, 14, 46,  6, 38],
      [60, 28, 52, 20, 62, 30, 54, 22],
      [ 3, 35, 11, 43,  1, 33,  9, 41],
      [51, 19, 59, 27, 49, 17, 57, 25],
      [15, 47,  7, 39, 13, 45,  5, 37],
      [63, 31, 55, 23, 61, 29, 53, 21]
    ];

    // 비트맵 픽셀 해상도 제어 (값이 클수록 레퍼런스처럼 촘촘한 마이크로 픽셀)
    const PIXEL_SCALE = 2;

    let viewW = 0;
    let viewH = 0;
    let bufW = 0;
    let bufH = 0;
    let imgData = null;
    let pixels32 = null;

    // 팝업 내부 1-bit 비트맵 캔버스 버퍼
    const POPUP_SCALE = 2;
    let popW = 0;
    let popH = 0;
    let popImgData = null;
    let popPixels32 = null;
    let panelImageTimer = null;
    let panelImageIndex = 0;
    let draggedScatterCard = null;
    let scatterDragOffsetX = 0;
    let scatterDragOffsetY = 0;
    let scatterCardZIndex = 10;

    // 32-bit RGBA 패킹 컬러 (리틀 엔디언 기준: ABGR)
    const COLOR_BLACK = 0xFF000000;
    const COLOR_WHITE = 0xFFFFFFFF;

    // 시뮬레이션 및 카메라 인터랙션 상태
    const state = {
      spinAngle: 0.45,        // 행성 자전 각도 (라디안)
      rotationTime: 0,
      activePlanet: 'moon',
      spinSpeed: 0.6,         // 자전 속도 배율
      tiltZ: -0.34,           // 고리 및 행성 축의 대각선 기울기 (약 -19.5도)
      tiltX: 0.30,            // 고리 평면의 시선 각도 (타원 비율 결정)
      targetTiltZ: -0.34,
      targetTiltX: 0.30,
      renderTiltZ: -0.34,
      renderTiltX: 0.30,
      zoom: 1.0,
      targetZoom: 1.0,
      paused: false,
      isDragging: false,
      dragMoved: false,
      lastX: 0,
      lastY: 0,
      pointerX: -9999,
      pointerY: -9999,
      isHoveringPlanet: false,
      isHoveringEarth: false,
      infoPanelOpen: false,
      profileOpen: false,
      profilePlanet: null,
      profilePersonIndex: null,
      profileLinkOpen: false,
      imageViewerOpen: false,
      spacecraftRoute: null,
      spacecraftPausedAt: null,
      spacecraftMenuOpen: false,
      popupOpen: false,
      popupPinned: false,
      popupCustomPos: false,
      infoPanelPlanet: null,
      popupX: 0,
      popupY: 0,
      isDraggingPopup: false,
      popupDragOffsetX: 0,
      popupDragOffsetY: 0,
      hidePopupTimer: null,
      // 매 프레임 투영되는 중앙 행성의 2D 스크린 좌표 및 반경 (buffer space)
      planetScreenX: 0,
      planetScreenY: 0,
      planetScreenR: 0,
      secondaryScreenX: 0,
      secondaryScreenY: 0,
      secondaryScreenR: 0,
      hoveredPlanet: 'moon',
      time: 0
    };

    // 절차적 행성 지형 데이터 (구면 위 크레이터, 광선 분출물, 어두운 현무암 지대)
    const craters = [];
    const mariaBasins = [];
    const bgStars = [];
    const constellations = [];
    const moons = [];

    // 결정론적 의사 난수 생성기
    function hash(n) {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    }

    /**
     * 구면 좌표(위도/경도) 기반 단위 벡터 생성
     */
    function latLonToVec(lat, lon) {
      const cosLat = Math.cos(lat);
      return {
        x: cosLat * Math.cos(lon),
        y: Math.sin(lat),
        z: cosLat * Math.sin(lon)
      };
    }

    /**
     * 행성 표면의 크레이터, 바다(Maria), 광선 분출물 및 궤도 위성 초기화
     */
    function initPlanetFeatures() {
      craters.length = 0;
      mariaBasins.length = 0;
      moons.length = 0;

      // 1. 레퍼런스 좌측 하단부의 거대 밝은 광선 분출 크레이터 (Tycho 스타일)
      craters.push({
        pos: latLonToVec(-0.22, -0.55),
        radius: 0.21,
        depth: 0.85,
        rimHeight: 0.48,
        hasRays: true,
        rayCount: 11,
        raySeed: 1.7
      });

      // 반대편 회전 시에도 볼 수 있는 또 다른 대형 광선 크레이터
      craters.push({
        pos: latLonToVec(0.28, 2.35),
        radius: 0.19,
        depth: 0.8,
        rimHeight: 0.45,
        hasRays: true,
        rayCount: 9,
        raySeed: 4.2
      });

      // 2. 중/소형 분화구 다수 배치
      for (let i = 0; i < 46; i++) {
        const u = hash(i * 3 + 1);
        const v = hash(i * 3 + 2);
        const w = hash(i * 3 + 3);
        const lat = Math.asin(2 * u - 1) * 0.92;
        const lon = v * Math.PI * 2;
        const radius = 0.045 + Math.pow(w, 2.1) * 0.16;

        craters.push({
          pos: latLonToVec(lat, lon),
          radius,
          depth: 0.45 + w * 0.45,
          rimHeight: 0.25 + w * 0.3,
          hasRays: false,
          rayCount: 0,
          raySeed: i
        });
      }

      // 3. 어두운 현무암 바다(Maria) 분지
      const mariaConfigs = [
        { lat: 0.22, lon: 0.18, r: 0.46, dark: 0.44 },
        { lat: -0.05, lon: 0.65, r: 0.38, dark: 0.48 },
        { lat: 0.35, lon: -0.35, r: 0.34, dark: 0.36 },
        { lat: 0.12, lon: 1.75, r: 0.48, dark: 0.45 },
        { lat: -0.26, lon: 2.85, r: 0.42, dark: 0.42 },
        { lat: 0.18, lon: -1.45, r: 0.44, dark: 0.46 }
      ];
      for (const m of mariaConfigs) {
        mariaBasins.push({
          pos: latLonToVec(m.lat, m.lon),
          radius: m.r,
          darkness: m.dark
        });
      }

      // 4. 고리 주변을 공전하는 작은 비트맵 위성 3개
      moons.push(
        { dist: 1.48, angle: 2.55, speed: 0.38, radius: 0.036, elev: 0.03 },
        { dist: 1.82, angle: 0.18, speed: -0.26, radius: 0.044, elev: -0.02 },
        { dist: 2.08, angle: 3.42, speed: 0.19, radius: 0.026, elev: 0.04 }
      );
    }

    /**
     * 순수 블랙 우주 배경의 미세 픽셀 별과 4방향 십자 반짝임 생성
     */
    function generateStarfield() {
      bgStars.length = 0;
      const starCount = Math.floor((bufW * bufH) / 1450);

      for (let i = 0; i < starCount; i++) {
        const rx = hash(i * 11 + 5);
        const ry = hash(i * 17 + 9);
        const rType = hash(i * 23 + 13);

        bgStars.push({
          x: Math.floor(rx * bufW),
          y: Math.floor(ry * bufH),
          // 일부 별은 레퍼런스처럼 4방향 픽셀 십자 반짝임(Glint) 부여
          isGlint: rType > 0.91,
          brightGlint: rType > 0.975,
          phase: rx * Math.PI * 2,
          speed: 0.8 + ry * 1.8
        });
      }
    }

    /**
     * 배경 여백에 배치할 작은 픽셀 별자리 생성
     */
function generateConstellations() {
      constellations.length = 0;
      // 유명한 별자리 3개(카시오페이아 W / 북두칠성 국자 / 오리온 허리띠·어깨)를 작고 은은하게 배치
      const templates = [
        // 1. 카시오페이아자리 (좌상단 여백, 작은 W자)
        {
          points: [
            [0.09, 0.21],
            [0.108, 0.235],
            [0.125, 0.215],
            [0.142, 0.24],
            [0.16, 0.215]
          ],
          edges: [[0, 1], [1, 2], [2, 3], [3, 4]]
        },
        // 2. 북두칠성 일부/국자 형태 (좌하단 여백)
        {
          points: [
            [0.10, 0.75],
            [0.122, 0.742],
            [0.142, 0.754],
            [0.162, 0.768],
            [0.184, 0.762],
            [0.188, 0.786],
            [0.165, 0.79]
          ],
          edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
        },
        // 3. 오리온자리 스타일 (우하단 텔레메트리 위쪽 여백, 중앙 삼태성 + 외곽 별)
        {
          points: [
            [0.78, 0.67],
            [0.835, 0.675],
            [0.796, 0.718],
            [0.808, 0.713],
            [0.82, 0.708],
            [0.782, 0.758],
            [0.836, 0.754]
          ],
          edges: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]
        }
      ];

      for (const tpl of templates) {
        constellations.push({
          nodes: tpl.points.map(([nx, ny]) => ({
            x: Math.floor(nx * bufW),
            y: Math.floor(ny * bufH)
          })),
          edges: tpl.edges
        });
      }
    }

    function drawPixelConstellationLine(x0, y0, x1, y1, step = 2, faintLum = 0.22) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;

      const steps = Math.floor(dist);
      for (let i = 0; i <= steps; i++) {
        if (i % step !== 0) continue;
        const t = i / steps;
        const px = Math.round(x0 + dx * t);
        const py = Math.round(y0 + dy * t);
        if (px >= 0 && px < bufW && py >= 0 && py < bufH) {
          const threshold = (BAYER_8X8[py & 7][px & 7] + 0.5) / 64.0;
          if (faintLum > threshold) {
            pixels32[py * bufW + px] = COLOR_WHITE;
          }
        }
      }
    }

    function drawConstellations() {
      for (let c = 0; c < constellations.length; c++) {
        const item = constellations[c];

        for (let e = 0; e < item.edges.length; e++) {
          const [aIdx, bIdx] = item.edges[e];
          const a = item.nodes[aIdx];
          const b = item.nodes[bIdx];
          if (!a || !b) continue;
          drawPixelConstellationLine(a.x, a.y, b.x, b.y, 2, 0.22);
        }

        for (let n = 0; n < item.nodes.length; n++) {
          const pt = item.nodes[n];
          if (pt.x >= 0 && pt.x < bufW && pt.y >= 0 && pt.y < bufH) {
            const threshold = (BAYER_8X8[pt.y & 7][pt.x & 7] + 0.5) / 64.0;
            if (0.58 > threshold) {
              pixels32[pt.y * bufW + pt.x] = COLOR_WHITE;
            }
          }
        }
      }
    }

    /**
     * 3D 구면 표면의 특정 방향 벡터(로컬 좌표)에 대한 지형 알베도(반사율) 및 법선 요철 계산
     */
    function sampleMoonSurface(lx, ly, lz) {
      // 기본 밝은 암석 알베도
      let albedo = 0.74;

      // 저주파 암석 노이즈 (삼각함수 조합으로 빠른 3D 표면 텍스처 생성)
      const n1 = Math.sin(lx * 7.2 + ly * 5.1) * Math.cos(lz * 6.8 - ly * 4.3);
      const n2 = Math.sin(lx * 16.5 - lz * 14.2 + ly * 11.0) * 0.5;
      const n3 = Math.cos(ly * 29.0 + lx * 24.0) * 0.25;
      albedo += (n1 * 0.11 + n2 * 0.07 + n3 * 0.04);

      // 어두운 바다(Maria) 분지 적용
      for (let i = 0; i < mariaBasins.length; i++) {
        const m = mariaBasins[i];
        // 구면 내적(Dot product)으로 각거리 근사
        const dot = lx * m.pos.x + ly * m.pos.y + lz * m.pos.z;
        const thresh = 1.0 - m.radius * m.radius * 0.5;
        if (dot > thresh - 0.08) {
          // 경계부에 불규칙한 노이즈를 섞어 자연스러운 해안선 느낌 생성
          const edgeWarp = (n1 * 0.03 + n2 * 0.02);
          const factor = Math.max(0, Math.min(1, (dot + edgeWarp - (thresh - 0.06)) / 0.09));
          albedo -= factor * factor * m.darkness;
        }
      }

      // 크레이터 및 밝은 분출물 광선(Ray Ejecta) 적용
      let rimLightBoost = 0;
      for (let i = 0; i < craters.length; i++) {
        const c = craters[i];
        const dot = lx * c.pos.x + ly * c.pos.y + lz * c.pos.z;
        if (dot <= 0) continue;

        // 중심으로부터의 구면 거리 근사
        const distSq = Math.max(0, 2.0 * (1.0 - dot));
        const rSq = c.radius * c.radius;

        // 광선 분출물(Ray Ejecta): 거대 크레이터에서 방사형으로 뻗어 나오는 밝은 줄기
        if (c.hasRays && distSq < rSq * 18.0 && distSq > rSq * 0.7) {
          const dist = Math.sqrt(distSq);
          // 크레이터 중심 접평면 상의 방위각 근사
          const dx = lx - c.pos.x * dot;
          const dy = ly - c.pos.y * dot;
          const ang = Math.atan2(dy, dx);
          const rayWave = Math.sin(ang * c.rayCount + c.raySeed + Math.sin(dist * 18.0) * 0.6);
          if (rayWave > 0.42) {
            const rayFade = 1.0 - dist / (c.radius * 4.24);
            if (rayFade > 0) {
              albedo += (rayWave - 0.42) * rayFade * 0.75;
            }
          }
        }

        if (distSq < rSq * 1.45) {
          const dNorm = Math.sqrt(distSq) / c.radius;
          if (dNorm < 0.82) {
            // 크레이터 내부 바닥 (약간 어둡고 중앙 봉우리 표현)
            const bowl = 1.0 - (dNorm / 0.82) * (dNorm / 0.82);
            albedo -= bowl * 0.24 * c.depth;
            if (dNorm < 0.22) {
              albedo += (0.22 - dNorm) * 1.3;
            }
          } else if (dNorm < 1.25) {
            // 크레이터 외곽 테두리(Rim) 밝게 강조
            const rim = 1.0 - Math.abs(dNorm - 0.96) / 0.29;
            rimLightBoost += Math.max(0, rim) * c.rimHeight;
          }
        }
      }

      return Math.max(0.03, Math.min(1.25, albedo + rimLightBoost));
    }

    // 지구의 바다, 대륙, 구름을 흑백 디더링으로 표현
    function sampleEarthSurface(lx, ly, lz) {
      const warp = Math.sin(ly * 3.1 + lz * 2.2) * 0.24 + Math.cos(lx * 2.4 - ly * 1.8) * 0.18;
      const continents =
        Math.sin(lx * 3.0 + lz * 1.8 + warp * 2.0) * 0.58 +
        Math.cos(lz * 4.2 - ly * 2.0 + warp) * 0.36 +
        Math.sin((lx - lz) * 5.0 + ly * 2.6) * 0.22;
      const isLand = continents > 0.08;
      const coast = Math.max(0, 1 - Math.abs(continents - 0.08) * 14);
      const surfaceDetail = Math.sin(lx * 18 + lz * 13) * Math.cos(ly * 16 - lz * 9);
      let albedo = isLand ? 0.83 + surfaceDetail * 0.08 : 0.17 + surfaceDetail * 0.025;
      albedo += coast * 0.12;

      // 넓은 구름 띠와 가는 구름 결이 대륙 위로 흐르도록 함
      const cloudWarp = Math.sin(lx * 5.0 + lz * 4.0) * 0.09;
      const clouds = Math.sin((ly + cloudWarp) * 20 + Math.sin(lz * 7.0) * 0.7) *
        Math.cos((lx + lz) * 8.0 - ly * 4.0);
      if (clouds > 0.58) albedo = Math.max(albedo, 0.96);

      const polarIce = Math.max(0, (Math.abs(ly) - 0.84) / 0.16);
      albedo = Math.max(albedo, polarIce * 0.92);
      return Math.max(0.04, Math.min(1.15, albedo));
    }

    function samplePlanetSurface(lx, ly, lz, planet = state.activePlanet) {
      return planet === 'earth'
        ? sampleEarthSurface(lx, ly, lz)
        : sampleMoonSurface(lx, ly, lz);
    }

    // 뒤쪽에 보이는 소울라이트의 기울어진 픽셀 고리
    function drawSecondarySouliteRing(cx, cy, radius, drawFrontHalf) {
      const innerRadius = 1.22;
      const outerRadius = 2.25;
      // 중앙 고리와 동일한 역회전 변환을 사용해 기울기 각도를 맞춥니다.
      const cosZ = Math.cos(-state.renderTiltZ);
      const sinZ = Math.sin(-state.renderTiltZ);
      const cosX = Math.cos(state.renderTiltX);
      let sinX = Math.sin(state.renderTiltX);
      if (Math.abs(sinX) < 0.10) sinX = sinX < 0 ? -0.10 : 0.10;

      const extent = Math.ceil(outerRadius * radius);
      const minX = Math.max(0, Math.floor(cx - extent));
      const maxX = Math.min(bufW - 1, Math.ceil(cx + extent));
      const minY = Math.max(0, Math.floor(cy - extent));
      const maxY = Math.min(bufH - 1, Math.ceil(cy + extent));

      for (let py = minY; py <= maxY; py++) {
        for (let px = minX; px <= maxX; px++) {
          const dx = (px - cx) / radius;
          const dy = (py - cy) / radius;
          const rx = dx * cosZ - dy * sinZ;
          const ry = dx * sinZ + dy * cosZ;
          const ringZ = -ry * (cosX / sinX);
          if ((ringZ > 0) !== drawFrontHalf) continue;

          const ringDistance = Math.hypot(rx, ringZ);
          if (ringDistance < innerRadius || ringDistance > outerRadius) continue;
          // 앞쪽 고리는 행성 본체 위로 덮이지 않도록 실루엣을 비워둡니다.
          if (drawFrontHalf && dx * dx + dy * dy <= 1) continue;

          const t = (ringDistance - innerRadius) / (outerRadius - innerRadius);
          const bands = Math.sin(t * 46) * 0.5 + Math.cos(t * 93 + 0.7) * 0.25;
          const brightness = (0.58 + bands) * (drawFrontHalf ? 1 : 0.78);
          const threshold = (BAYER_8X8[py & 7][px & 7] + 0.5) / 64;
          if (brightness > threshold) pixels32[py * bufW + px] = COLOR_WHITE;
        }
      }
    }

    function drawSecondaryPlanet() {
      const planet = state.activePlanet === 'moon' ? 'earth' : 'moon';
      const cx = bufW * 0.80;
      const cy = bufH * 0.24;
      const radius = Math.max(9, Math.min(bufW, bufH) * 0.085);
      const r2 = radius * radius;
      const spin = state.spinAngle * 0.72;
      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);
      const lxRaw = -0.62, lyRaw = -0.58, lzRaw = 0.53;
      const lLen = Math.hypot(lxRaw, lyRaw, lzRaw);
      const light = { x: lxRaw / lLen, y: lyRaw / lLen, z: lzRaw / lLen };

      state.secondaryScreenX = cx;
      state.secondaryScreenY = cy;
      state.secondaryScreenR = radius;

      const hasRings = planet === 'moon';
      if (hasRings) drawSecondarySouliteRing(cx, cy, radius, false);

      for (let py = Math.max(0, Math.floor(cy - radius)); py <= Math.min(bufH - 1, Math.ceil(cy + radius)); py++) {
        for (let px = Math.max(0, Math.floor(cx - radius)); px <= Math.min(bufW - 1, Math.ceil(cx + radius)); px++) {
          const dx = (px - cx) / radius;
          const dy = (py - cy) / radius;
          const d = dx * dx + dy * dy;
          if (d > 1) continue;
          const nz = Math.sqrt(1 - d);
          const sx = dx * cosSpin + nz * sinSpin;
          const sz = -dx * sinSpin + nz * cosSpin;
          const albedo = samplePlanetSurface(sx, dy, sz, planet);
          const diffuse = Math.max(0, dx * light.x + dy * light.y + nz * light.z);
          const lum = albedo * Math.pow(diffuse, 0.72);
          const threshold = (BAYER_8X8[py & 7][px & 7] + 0.5) / 64;
          if (lum > threshold) pixels32[py * bufW + px] = COLOR_WHITE;
        }
      }

      if (hasRings) drawSecondarySouliteRing(cx, cy, radius, true);
    }

    function updatePlanetLabel() {
      const isEarth = state.activePlanet === 'earth';
      btnSwitchPlanet.textContent = isEarth ? 'SOULITE' : 'EARTH';
      planetPopup.querySelector('.popup-title-wrap span:last-child').textContent =
        `${isEarth ? 'EARTH-01' : 'SOULITE-01'} // CORE VISUAL`;
      planetPopup.setAttribute('aria-label', `${isEarth ? 'EARTH-01' : 'SOULITE-01'} BITMAP SCAN POPUP`);
    }

    function loadOptionalImage(imageElement, source, fallbackElement = null) {
      if (!source) {
        imageElement.hidden = true;
        imageElement.removeAttribute('src');
        if (fallbackElement) fallbackElement.hidden = false;
        return;
      }
      if (imageElement.getAttribute('src') === source) {
        const loaded = imageElement.complete && imageElement.naturalWidth > 0;
        imageElement.hidden = !loaded;
        if (fallbackElement) fallbackElement.hidden = loaded;
        return;
      }
      imageElement.hidden = true;
      if (fallbackElement) fallbackElement.hidden = false;
      imageElement.onload = () => {
        imageElement.hidden = false;
        if (fallbackElement) fallbackElement.hidden = true;
      };
      imageElement.onerror = () => {
        imageElement.hidden = true;
        if (fallbackElement) fallbackElement.hidden = false;
      };
      imageElement.src = source;
    }

    function randomSpacePoint() {
      const margin = 38;
      const spanX = Math.max(1, viewW - margin * 2);
      const spanY = Math.max(1, viewH - margin * 2);
      return {
        x: margin + Math.random() * spanX,
        y: margin + Math.random() * spanY
      };
    }

    function startSpacecraftRoute(now, from = randomSpacePoint()) {
      let to = randomSpacePoint();
      let attempts = 0;
      while (Math.hypot(to.x - from.x, to.y - from.y) < Math.min(viewW, viewH) * 0.28 && attempts < 8) {
        to = randomSpacePoint();
        attempts++;
      }
      state.spacecraftRoute = {
        from,
        to,
        startTime: now,
        duration: 9000 + Math.random() * 18000
      };
    }

    function animateSpacecraft(now) {
      if (state.spacecraftMenuOpen) return;
      if (!state.spacecraftRoute) startSpacecraftRoute(now);
      const route = state.spacecraftRoute;
      const t = Math.min(1, Math.max(0, (now - route.startTime) / route.duration));
      const eased = t * t * (3 - 2 * t);
      const x = route.from.x + (route.to.x - route.from.x) * eased;
      const y = route.from.y + (route.to.y - route.from.y) * eased;
      spacecraftLink.style.left = `${x}px`;
      spacecraftLink.style.top = `${y}px`;
      spacecraftLink.style.transform = 'translate(-50%, -50%)';
      if (t >= 1) startSpacecraftRoute(now, route.to);
    }

    function safeHttpUrl(value) {
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
      } catch (_) {
        return null;
      }
    }

    function positionSpacecraftMenu() {
      const shipRect = spacecraftLink.getBoundingClientRect();
      const menuWidth = spacecraftMenu.offsetWidth || 208;
      const menuHeight = spacecraftMenu.offsetHeight || 90;
      const margin = 12;
      let x = shipRect.right + 10;
      let y = shipRect.bottom + 8;
      if (x + menuWidth > window.innerWidth - margin) x = shipRect.left - menuWidth - 10;
      x = Math.max(margin, Math.min(window.innerWidth - menuWidth - margin, x));
      y = Math.max(margin, Math.min(window.innerHeight - menuHeight - margin, y));
      spacecraftMenu.style.left = `${Math.round(x)}px`;
      spacecraftMenu.style.top = `${Math.round(y)}px`;
    }

    function openSpacecraftMenu() {
      if (!state.spacecraftMenuOpen) {
        state.spacecraftMenuOpen = true;
        state.spacecraftPausedAt = performance.now();
      }
      const choices = spacecraftMenu.querySelectorAll('.spacecraft-choice');
      choices.forEach((button, index) => {
        const destination = MANUAL_CONTENT.spacecraftLinks[index];
        const target = safeHttpUrl(destination.url);
        button.querySelector('span').textContent = destination.label;
        button.querySelector('small').textContent = target ? '↗' : 'PENDING';
        button.disabled = !target;
      });
      positionSpacecraftMenu();
      spacecraftMenu.classList.add('open');
      spacecraftMenu.setAttribute('aria-hidden', 'false');
    }

    function closeSpacecraftMenu() {
      if (!state.spacecraftMenuOpen) return;
      state.spacecraftMenuOpen = false;
      if (state.spacecraftRoute && state.spacecraftPausedAt !== null) {
        state.spacecraftRoute.startTime += performance.now() - state.spacecraftPausedAt;
      }
      state.spacecraftPausedAt = null;
      spacecraftMenu.classList.remove('open');
      spacecraftMenu.setAttribute('aria-hidden', 'true');
    }

    function updateHoverPopupContent(planet) {
      const isEarth = planet === 'earth';
      const imageSrc = isEarth ? MANUAL_CONTENT.planetImages.earth : MANUAL_CONTENT.planetImages.soulite;
      popupStory.hidden = false;
      popupMetaGrid.hidden = true;
      popupBitmapCanvas.style.visibility = 'hidden';
      loadOptionalImage(popupPlanetImage, imageSrc, popupImagePlaceholder);
      popupPlanetImage.alt = isEarth ? '지구 행성 비트맵' : 'SOULITE 행성 이미지';
      popupStory.innerHTML = isEarth
        ? 'The planet where the seven boys arrive after leaving SOULITE. Their story unfolds through unfamiliar surroundings and new encounters.'
        : 'A virtual planet where anything you desire can be obtained. Despite living in abundance, the seven boys feel an inexplicable emptiness and set out for Earth in search of what is missing.';
      popupHint.textContent = isEarth ? 'ARRIVAL LOG // 08 SUBJECTS' : 'ORIGIN WORLD // 07 SUBJECTS';
      popupTelemetryTag.textContent = isEarth ? 'EARTH // IMAGE FEED' : 'SOULITE // IMAGE FEED';
      popupStatusVal.textContent = 'IMAGE FEED // WAIT';
    }

    function showPlanetInfo(planet) {
      const isEarth = planet === 'earth';
      const planetKey = isEarth ? 'earth' : 'soulite';
      const people = MANUAL_CONTENT.people[planetKey];
      const count = people.length;
      panelTitle.textContent = isEarth ? 'EARTH' : 'SOULITE';
      panelImageSlot.setAttribute('aria-label', isEarth ? '지구 이미지 자리' : '소울라이트 이미지 자리');
      const panelImages = MANUAL_CONTENT.panelImages[planetKey] || [];
      panelImageIndex = 0;
      clearInterval(panelImageTimer);
      const updatePanelImage = () => {
        const source = panelImages[panelImageIndex] || '';
        loadOptionalImage(panelPlanetImage, source, panelImagePlaceholder);
        panelImageCounter.hidden = panelImages.length < 2;
        panelImageCounter.textContent = `${String(panelImageIndex + 1).padStart(2, '0')} / ${String(panelImages.length).padStart(2, '0')}`;
      };
      updatePanelImage();
      if (panelImages.length > 1) {
        panelImageTimer = window.setInterval(() => {
          panelImageIndex = (panelImageIndex + 1) % panelImages.length;
          updatePanelImage();
        }, 3500);
      }
      panelDescription.innerHTML = isEarth
        ? 'A planet inhabited by eight boys. They meet seven boys from SOULITE and embark on a journey together to discover their own ‘Soul’, growing and changing along the way. ‘Soul’ represents human emotions and energies such as happiness, love, and passion. Their journey to find it is expressed through A2O SOUL’s music and performances.'
        : 'A virtual planet where anything you desire can be obtained. Despite living in abundance, the seven boys feel an inexplicable emptiness, leading them to set out for Earth in search of what is missing.';
      peopleCount.textContent = `${String(count).padStart(2, '0')} SUBJECTS`;
      peopleGrid.replaceChildren();
      people.forEach((person, index) => {
        const slot = document.createElement('div');
        slot.className = 'person-slot';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'person-image';
        button.dataset.personIndex = String(index);
        button.setAttribute('aria-label', `${person.id} 프로필 열기`);
        const image = document.createElement('img');
        image.alt = `${person.id} 프로필`;
        loadOptionalImage(image, person.image);
        button.append(image);
        const label = document.createElement('span');
        label.className = 'person-label';
        label.textContent = person.id;
        slot.append(button, label);
        peopleGrid.append(slot);
      });
      state.infoPanelOpen = true;
      planetInfoPanel.classList.add('open');
      planetInfoPanel.setAttribute('aria-hidden', 'false');
    }

    function switchPlanet(planet) {
      state.activePlanet = planet;
      state.targetZoom = 1.0;
      zoomSlider.value = '1.0';
      updatePlanetLabel();
      closePlanetInfo();
      state.popupOpen = false;
      state.popupCustomPos = false;
      planetPopup.classList.remove('open');
    }

    function openPlanetInfo(planet) {
      if (state.infoPanelOpen && state.infoPanelPlanet === planet) {
        closePlanetInfo();
        return;
      }
      state.activePlanet = planet;
      updatePlanetLabel();
      showPlanetInfo(planet);
      state.infoPanelPlanet = planet;
      state.popupOpen = false;
      state.popupCustomPos = false;
      clearTimeout(state.hidePopupTimer);
      state.hidePopupTimer = null;
      planetPopup.classList.remove('open');
    }

    function closePlanetInfo() {
      clearInterval(panelImageTimer);
      panelImageTimer = null;
      closeProfileDetail();
      state.infoPanelOpen = false;
      state.infoPanelPlanet = null;
      planetInfoPanel.classList.remove('open');
      planetInfoPanel.setAttribute('aria-hidden', 'true');
    }

    function openProfileDetail(personIndex) {
      const planet = state.infoPanelPlanet || state.activePlanet;
      if (state.profileOpen && state.profilePlanet === planet && state.profilePersonIndex === personIndex) {
        closeProfileDetail();
        return;
      }
      closeProfileLink();
      closeImageViewer();
      state.profileOpen = true;
      state.profilePlanet = planet;
      state.profilePersonIndex = personIndex;
      updateProfileFields();
      profileDetailPanel.classList.add('open');
      profileDetailPanel.setAttribute('aria-hidden', 'false');
    }

    function closeProfileDetail() {
      closeProfileLink();
      closeImageViewer();
      state.profileOpen = false;
      state.profilePlanet = null;
      state.profilePersonIndex = null;
      profileDetailPanel.classList.remove('open');
      profileDetailPanel.setAttribute('aria-hidden', 'true');
    }

    function getSelectedPeople() {
      const selectedPlanet = state.profilePlanet || state.activePlanet;
      const planetKey = selectedPlanet === 'earth' ? 'earth' : 'soulite';
      return MANUAL_CONTENT.people[planetKey];
    }

    function updateProfileFields() {
      const people = getSelectedPeople();
      const person = people[state.profilePersonIndex];
      if (!person) return;
      profileTitle.textContent = person.id.toUpperCase();
      profileName.textContent = person.name || '—';
      profileBirthDate.textContent = person.birthDate || '—';
      profileNationality.textContent = person.nationality || '—';
      profileImageSlot.setAttribute('aria-label', `${person.id} 이미지 3장 펼쳐 보기`);
      loadOptionalImage(profilePortrait, person.image);
    }

    function openImageViewer() {
      if (!state.profileOpen) return;
      const people = getSelectedPeople();
      const person = people[state.profilePersonIndex];
      if (!person) return;

      closeImageViewer();
      // 첨부한 파일명 규칙: s1.png 프로필은 s1-1.png~s1-3.png를 표시합니다.
      const imageBase = person.image.replace(/\.png$/i, '');
      const imagePaths = [`${imageBase}-1.png`, `${imageBase}-2.png`, `${imageBase}-3.png`];
      imageViewer.replaceChildren();
      const cardWidthLimit = window.innerWidth <= 640
        ? Math.min(300, window.innerWidth * 0.62)
        : Math.min(420, window.innerWidth * 0.38);
      const cards = [];
      let settledImages = 0;
      const placeCards = () => {
        const placed = [];
        for (const card of cards) {
          if (!card.isConnected) continue;
          const cardWidth = card.offsetWidth;
          const cardHeight = card.offsetHeight;
          const maxX = Math.max(8, window.innerWidth - cardWidth - 8);
          const maxY = Math.max(56, window.innerHeight - cardHeight - 8);
          let position = null;

          // 무작위 위치를 고르되, 창끼리 최소한의 간격을 두도록 여러 위치를 시도합니다.
          for (let attempt = 0; attempt < 60; attempt++) {
            const candidate = {
              x: 8 + Math.random() * Math.max(0, maxX - 8),
              y: 56 + Math.random() * Math.max(0, maxY - 56),
              width: cardWidth,
              height: cardHeight
            };
            const gap = 28;
            const tooClose = placed.some((other) => !(
              candidate.x + candidate.width + gap <= other.x ||
              other.x + other.width + gap <= candidate.x ||
              candidate.y + candidate.height + gap <= other.y ||
              other.y + other.height + gap <= candidate.y
            ));
            position = candidate;
            if (!tooClose) break;
          }

          card.style.left = `${Math.round(position.x)}px`;
          card.style.top = `${Math.round(position.y)}px`;
          placed.push(position);
        }
      };
      imagePaths.forEach((source, index) => {
        if (!source) return;
        const card = document.createElement('figure');
        card.className = 'image-scatter-card entering';
        card.addEventListener('animationend', () => card.classList.remove('entering'), { once: true });
        card.style.left = `${Math.round(8 + Math.random() * Math.max(0, window.innerWidth - cardWidthLimit - 16))}px`;
        card.style.top = `${Math.round(56 + Math.random() * Math.max(0, window.innerHeight - 320))}px`;
        card.style.zIndex = String(1 + index);

        const header = document.createElement('figcaption');
        header.className = 'image-scatter-header';
        const label = document.createElement('span');
        label.textContent = `${person.id.toUpperCase()} // IMAGE 0${index + 1}`;
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'image-scatter-close';
        closeButton.setAttribute('aria-label', '이미지 창 닫기');
        closeButton.textContent = '×';
        header.append(label, closeButton);

        const image = document.createElement('img');
        image.alt = `${person.name || person.id} 이미지 ${index + 1}`;
        image.draggable = false;
        image.onload = () => {
          settledImages++;
          if (settledImages === imagePaths.length) requestAnimationFrame(placeCards);
        };
        image.onerror = () => {
          card.remove();
          settledImages++;
          if (settledImages === imagePaths.length && cards.length) requestAnimationFrame(placeCards);
          if (!imageViewer.querySelector('.image-scatter-card')) closeImageViewer();
        };
        image.src = source;

        card.append(header, image);
        imageViewer.append(card);
        cards.push(card);
      });

      state.imageViewerOpen = true;
      imageViewer.classList.add('open');
      imageViewer.setAttribute('aria-hidden', 'false');
    }

    function closeImageViewer() {
      state.imageViewerOpen = false;
      imageViewer.classList.remove('open');
      imageViewer.setAttribute('aria-hidden', 'true');
      imageViewer.replaceChildren();
    }

    function positionProfileLinkWindow() {
      const panelRect = profileDetailPanel.getBoundingClientRect();
      const margin = 12;
      const gap = 14;
      const popupWidth = Math.max(0, Math.min(286, window.innerWidth - margin * 2));
      profileLinkWindow.style.width = `${popupWidth}px`;

      const popupHeight = profileLinkWindow.offsetHeight;
      const rightX = panelRect.right + gap;
      const leftX = panelRect.left - gap - popupWidth;
      let left;
      let top;
      let transform = 'translateY(-50%)';

      if (rightX + popupWidth <= window.innerWidth - margin) {
        left = rightX;
        top = panelRect.top + panelRect.height / 2;
      } else if (leftX >= margin) {
        left = leftX;
        top = panelRect.top + panelRect.height / 2;
      } else {
        // 좁은 화면에서는 프로필창 바로 아래, 공간이 없으면 위에 붙입니다.
        left = Math.max(margin, Math.min(panelRect.left, window.innerWidth - popupWidth - margin));
        top = panelRect.bottom + gap;
        transform = 'none';
        if (top + popupHeight > window.innerHeight - margin) {
          top = Math.max(margin, panelRect.top - popupHeight - gap);
        }
      }

      if (transform === 'translateY(-50%)') {
        const halfHeight = popupHeight / 2;
        top = Math.max(margin + halfHeight, Math.min(window.innerHeight - margin - halfHeight, top));
      }

      profileLinkWindow.style.left = `${Math.round(left)}px`;
      profileLinkWindow.style.top = `${Math.round(top)}px`;
      profileLinkWindow.style.transform = transform;
    }

    function toggleProfileLinkWindow() {
      if (state.profileLinkOpen) {
        closeProfileLink();
        return;
      }
      profileLinkSlot.replaceChildren();
      const people = getSelectedPeople();
      const person = people[state.profilePersonIndex];
      const links = (person && Array.isArray(person.links) ? person.links : [])
        .map((item) => ({ ...item, url: safeHttpUrl(item.url) }))
        .filter((item) => item.url);

      if (links.length) {
        profileLinkStatus.textContent = 'ACCESS AVAILABLE';
        profileLinkMessage.textContent = '아래 링크를 선택하면 새 탭에서 열립니다.';
        links.forEach((item, index) => {
          const link = document.createElement('a');
          link.href = item.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = `${item.label || `LINK ${String(index + 1).padStart(2, '0')}`}  ↗`;
          profileLinkSlot.append(link);
        });
      } else {
        profileLinkStatus.textContent = 'NO LINKS YET';
        profileLinkMessage.textContent = '이 프로필에는 아직 등록된 링크가 없습니다.';
        profileLinkSlot.textContent = 'LINK ADDRESS // PENDING';
      }
      positionProfileLinkWindow();
      state.profileLinkOpen = true;
      profileLinkWindow.classList.add('open');
      profileLinkWindow.setAttribute('aria-hidden', 'false');
    }

    function closeProfileLink() {
      state.profileLinkOpen = false;
      profileLinkWindow.classList.remove('open');
      profileLinkWindow.setAttribute('aria-hidden', 'true');
    }

    /**
     * 팝업 창 내부의 1-bit 비트맵 디더링 우주/행성 비주얼 렌더링
     * - 중앙 행성 확대 스캔 + 주변 성운/별자리 격자 패턴을 실시간 8x8 Bayer 디더링으로 출력
     */
    function renderPopupBitmap(now) {
      if (!state.popupOpen || !popPixels32 || popW <= 0 || popH <= 0) return;

      popPixels32.fill(COLOR_BLACK);

      const cx = popW * 0.5;
      const cy = popH * 0.5;
      const r = Math.min(popW, popH) * 0.34;
      const invR = 1.0 / r;

      const cosSpin = Math.cos(state.spinAngle * 1.15);
      const sinSpin = Math.sin(state.spinAngle * 1.15);
      const cosTX = Math.cos(state.renderTiltX);
      const sinTX = Math.sin(state.renderTiltX);

      const lxRaw = -0.65;
      const lyRaw = -0.55;
      const lzRaw = 0.52;
      const lLen = Math.hypot(lxRaw, lyRaw, lzRaw);
      const light = { x: lxRaw / lLen, y: lyRaw / lLen, z: lzRaw / lLen };

      // 배경 미세 우주 별점 & 스캔라인 격자
      for (let i = 0; i < 65; i++) {
        const sx = Math.floor(hash(i * 19 + 7) * popW);
        const sy = Math.floor(hash(i * 31 + 13) * popH);
        const blink = Math.sin(now * 0.003 * (0.7 + hash(i * 7) * 1.6) + i);
        if (blink > -0.25) {
          popPixels32[sy * popW + sx] = COLOR_WHITE;
        }
      }

      for (let py = 0; py < popH; py++) {
        const dy = (py - cy) * invR;
        const bayerRow = BAYER_8X8[py & 7];

        for (let px = 0; px < popW; px++) {
          const dx = (px - cx) * invR;
          const d2 = dx * dx + dy * dy;

          let lum = 0;

          // 외곽 궤도 링 가이드 라인
          const ringEll = Math.hypot(dx * 0.62, dy * 1.95);
          if (ringEll > 1.26 && ringEll < 1.33) {
            const wave = Math.sin(dx * 24 + now * 0.002) * 0.5 + 0.5;
            lum = Math.max(lum, wave * 0.58);
          }

          // 중앙 확대 행성 구체 디더링
          if (d2 <= 1.0) {
            const dz = Math.sqrt(1.0 - d2);
            const rx1 = dx;
            const ry1 = dy * cosTX + dz * sinTX;
            const rz1 = -dy * sinTX + dz * cosTX;

            const sx = rx1 * cosSpin + rz1 * sinSpin;
            const sy = ry1;
            const sz = -rx1 * sinSpin + rz1 * cosSpin;

            const albedo = samplePlanetSurface(sx, sy, sz, state.hoveredPlanet || state.activePlanet);
            const ndotl = Math.max(0, dx * light.x + dy * light.y + dz * light.z);
            const rim = Math.pow(1.0 - dz, 3.0) * 0.25;
            lum = albedo * (Math.pow(ndotl, 0.72) * 1.16) + rim;
          }

          if (lum > 0.01) {
            const threshold = (bayerRow[px & 7] + 0.5) / 64.0;
            if (lum > threshold) {
              popPixels32[py * popW + px] = COLOR_WHITE;
            }
          }
        }
      }

      popupCtx.putImageData(popImgData, 0, 0);

      // 텔레메트리 수치 동기화
      const deg = (((state.spinAngle * 180) / Math.PI) % 360 + 360) % 360;
      popupRotVal.textContent = deg.toFixed(1).padStart(5, '0') + '°';
      popupTiltVal.textContent = (state.renderTiltX >= 0 ? '+' : '') + state.renderTiltX.toFixed(2) + ' RAD';
      popupStatusVal.textContent = 'IMAGE FEED // WAIT';
      popupTelemetryTag.textContent = state.hoveredPlanet === 'earth'
        ? 'EARTH // IMAGE FEED'
        : 'SOULITE // IMAGE FEED';
    }

    /**
     * 중앙 큰 행성 위 마우스 오버 여부 판정 및 팝업 위치 동기화
     */
    function updateHoverAndPopup() {
      if (state.infoPanelOpen || aboutPopup.classList.contains('open')) {
        return;
      }

      if (state.infoPanelOpen) {
        state.popupOpen = false;
        clearTimeout(state.hidePopupTimer);
        state.hidePopupTimer = null;
        planetPopup.classList.remove('open');
        return;
      }

      const bufPointerX = state.pointerX / PIXEL_SCALE;
      const bufPointerY = state.pointerY / PIXEL_SCALE;
      const distToPlanet = Math.hypot(
        bufPointerX - state.planetScreenX,
        bufPointerY - state.planetScreenY
      );
      // 중앙 행성 원반 영역 판정
      const overPlanet = state.planetScreenR > 0 && distToPlanet <= state.planetScreenR * 1.03;
      const overEarth = overPlanet && state.activePlanet === 'earth';
      const overOtherPlanet = overPlanet && state.activePlanet !== 'earth';
      const overPopup = planetPopup.matches(':hover');
      const overSpacecraft = spacecraftLink.matches(':hover') || spacecraftMenu.matches(':hover');
      state.hoveredPlanet = state.activePlanet;
      const popupPlanetName = state.hoveredPlanet === 'earth' ? 'EARTH-01' : 'SOULITE-01';
      planetPopup.querySelector('.popup-title-wrap span:last-child').textContent = `${popupPlanetName} // CORE VISUAL`;
      planetPopup.setAttribute('aria-label', `${popupPlanetName} BITMAP SCAN POPUP`);

      state.isHoveringPlanet = overPlanet;
      state.isHoveringEarth = overEarth;

      updateHoverPopupContent(state.hoveredPlanet);

      if (overSpacecraft) {
        clearTimeout(state.hidePopupTimer);
        state.hidePopupTimer = null;
        state.popupOpen = false;
        planetPopup.classList.remove('open');
      }

      if (!overSpacecraft && (overEarth || overOtherPlanet || overPopup || state.popupPinned)) {
        clearTimeout(state.hidePopupTimer);
        state.hidePopupTimer = null;

        if (!state.popupOpen) {
          state.popupOpen = true;
          planetPopup.classList.add('open');
          resizePopupCanvas();
        }

        if (!state.popupCustomPos && !state.popupPinned) {
          positionPopupNearPointer();
        }
      } else if (state.popupOpen && !state.popupPinned) {
        if (!state.hidePopupTimer) {
          state.hidePopupTimer = setTimeout(() => {
            if (!state.isHoveringPlanet && !planetPopup.matches(':hover') && !state.popupPinned) {
              state.popupOpen = false;
              planetPopup.classList.remove('open');
            }
            state.hidePopupTimer = null;
          }, 110);
        }
      }
    }

    /**
     * 화면 경계를 벗어나지 않도록 팝업 창 좌표 배치
     */
    function positionPopupNearPointer() {
      if (window.innerWidth <= 640) return;

      const popupRect = planetPopup.getBoundingClientRect();
      const pw = popupRect.width || 310;
      const ph = popupRect.height || 268;
      const margin = 16;

      let targetX = state.pointerX + 22;
      let targetY = state.pointerY - ph * 0.45;

      if (targetX + pw > window.innerWidth - margin) {
        targetX = state.pointerX - pw - 22;
      }
      if (targetX < margin) {
        targetX = Math.max(margin, (window.innerWidth - pw) * 0.5);
      }
      if (targetY < margin) {
        targetY = margin;
      }
      if (targetY + ph > window.innerHeight - margin) {
        targetY = window.innerHeight - ph - margin;
      }

      state.popupX = targetX;
      state.popupY = targetY;
      planetPopup.style.left = `${Math.round(targetX)}px`;
      planetPopup.style.top = `${Math.round(targetY)}px`;
    }

    /**
     * 팝업 내부 비트맵 캔버스 크기 초기화
     */
    function resizePopupCanvas() {
      const rect = popupBitmapCanvas.getBoundingClientRect();
      const w = Math.max(80, Math.floor((rect.width || 308) / POPUP_SCALE));
      const h = Math.max(60, Math.floor((rect.height || 176) / POPUP_SCALE));
      if (w !== popW || h !== popH || !popImgData) {
        popW = w;
        popH = h;
        popupBitmapCanvas.width = popW;
        popupBitmapCanvas.height = popH;
        popImgData = popupCtx.createImageData(popW, popH);
        popPixels32 = new Uint32Array(popImgData.data.buffer);
      }
    }

    /**
     * 별도 창/탭에서 1-bit 비트맵 행성 스캔 뷰 열기
     */
    function openStandaloneBitmapWindow() {
      const deg = (((state.spinAngle * 180) / Math.PI) % 360 + 360) % 360;
      const dataUrl = popupBitmapCanvas.toDataURL('image/png');
      const win = window.open('', '_blank', 'width=440,height=360');
      if (win) {
        win.document.write(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <title>PLANET-01 // 1-BIT BITMAP SNAPSHOT</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #000;
      color: #fff;
      font-family: "Courier New", Courier, monospace;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
      gap: 12px;
    }
    .frame {
      border: 1px solid #fff;
      padding: 12px;
      background: #000;
      max-width: 100%;
    }
    img {
      display: block;
      width: 360px;
      max-width: 100%;
      height: auto;
      image-rendering: pixelated;
      border: 1px dotted rgba(255,255,255,0.6);
    }
    .meta {
      margin-top: 10px;
      font-size: 11px;
      letter-spacing: 0.1em;
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }
  </style>
</head>
<body>
  <div class="frame">
    <img src="${dataUrl}" alt="PLANET-01 Bitmap Snapshot" />
    <div class="meta">
      <span>PLANET-01 // SECTOR 7</span>
      <span>ROT: ${deg.toFixed(1)}°</span>
    </div>
  </div>
</body>
</html>`);
        win.document.close();
      }
    }

    /**
     * 메인 프레임 렌더링 (1-bit Bayer Dithering 파이프라인)
     */
    function renderFrame(now) {
      const dt = Math.min(0.05, (now - (state.lastFrameTime || now)) * 0.001);
      state.lastFrameTime = now;
      state.time += dt;
      animateSpacecraft(now);

      // 자전 각도 업데이트 (천천히 우아하게 회전)
      if (!state.paused) {
        state.spinAngle += dt * 0.22 * state.spinSpeed;
        state.rotationTime += dt;
      }

      // 줌 및 기울기 부드러운 보간
      state.zoom += (state.targetZoom - state.zoom) * 0.12;
      state.tiltZ += (state.targetTiltZ - state.tiltZ) * 0.12;
      state.tiltX += (state.targetTiltX - state.tiltX) * 0.12;

      // 자전축이 두 방향으로 천천히 움직여 회전이 한 축에만 고정되지 않게 합니다.
      state.renderTiltZ = state.tiltZ + Math.sin(state.rotationTime * 0.19) * 0.10;
      state.renderTiltX = state.tiltX + Math.sin(state.rotationTime * 0.14 + 1.1) * 0.08;

      // 1. 전체 배경을 순수 블랙(#000000)으로 초기화
      pixels32.fill(COLOR_BLACK);

      // 2. 우주 배경 픽셀 별 & 4방향 십자 반짝임 그리기
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        const twinkle = Math.sin(state.time * s.speed + s.phase);
        if (twinkle < -0.55) continue;

        const idx = s.y * bufW + s.x;
        if (idx >= 0 && idx < pixels32.length) {
          pixels32[idx] = COLOR_WHITE;
        }

        // 십자 반짝임 별(Glint) 디테일
        if (s.isGlint && twinkle > -0.1) {
          const arm = s.brightGlint ? 2 : 1;
          for (let a = 1; a <= arm; a++) {
            if (s.x - a >= 0) pixels32[s.y * bufW + (s.x - a)] = COLOR_WHITE;
            if (s.x + a < bufW) pixels32[s.y * bufW + (s.x + a)] = COLOR_WHITE;
            if (s.y - a >= 0) pixels32[(s.y - a) * bufW + s.x] = COLOR_WHITE;
            if (s.y + a < bufH) pixels32[(s.y + a) * bufW + s.x] = COLOR_WHITE;
          }
          // 가장 밝은 별은 대각선 코어 점 추가
          if (s.brightGlint && s.x > 0 && s.x < bufW - 1 && s.y > 0 && s.y < bufH - 1) {
            pixels32[(s.y - 1) * bufW + (s.x - 1)] = COLOR_WHITE;
            pixels32[(s.y - 1) * bufW + (s.x + 1)] = COLOR_WHITE;
            pixels32[(s.y + 1) * bufW + (s.x - 1)] = COLOR_WHITE;
            pixels32[(s.y + 1) * bufW + (s.x + 1)] = COLOR_WHITE;
          }
        }
      }

      // 작은 배경 별자리 그리기
      drawConstellations();

      // 선택하지 않은 행성을 뒤쪽에 작게 표시해 클릭으로 전환할 수 있게 함
      drawSecondaryPlanet();

      // 행성 중심 및 반지름 계산 (행성 반지름을 1.0 정규화 단위로 계산)
      const cx = bufW * 0.5;
      const cy = bufH * 0.5;
      const planetR = Math.min(bufW, bufH) * 0.255 * state.zoom;
      const invPlanetR = 1.0 / planetR;

      // 호버 판정을 위해 매 프레임 투영된 중앙 행성 좌표 및 반경 기록
      state.planetScreenX = cx;
      state.planetScreenY = cy;
      state.planetScreenR = planetR;

      // 회전 행렬 사전 계산
      // 1) 화면 기울기 역변환 (tilted planet/ring frame)
      const cosTZ = Math.cos(-state.renderTiltZ);
      const sinTZ = Math.sin(-state.renderTiltZ);
      const cosTX = Math.cos(state.renderTiltX);
      const sinTX = Math.sin(state.renderTiltX);

      // 2) 행성 자전(Y축 회전)
      const cosSpin = Math.cos(state.spinAngle);
      const sinSpin = Math.sin(state.spinAngle);

      // 광원 방향 벡터 (좌상단 전방에서 우하단 후방으로 비추는 강한 태양광)
      const lxRaw = -0.62;
      const lyRaw = -0.58;
      const lzRaw = 0.53;
      const lLen = Math.hypot(lxRaw, lyRaw, lzRaw);
      const lightDir = { x: lxRaw / lLen, y: lyRaw / lLen, z: lzRaw / lLen };

      // 고리 반경 범위 (행성 반지름 = 1.0 기준)
      const ringInner = 1.24;
      const ringOuter = 2.26;
      const hasRings = state.activePlanet === 'moon';

      // 위성들의 현재 3D 스크린 공간 좌표 계산 (고리 평면 위 공전)
      const cosTZFwd = Math.cos(state.renderTiltZ);
      const sinTZFwd = Math.sin(state.renderTiltZ);
      const screenMoons = hasRings ? moons.map((m) => {
        const a = m.angle + state.time * m.speed * (state.paused ? 0 : state.spinSpeed);
        // 고리 평면 로컬 좌표
        const mx0 = Math.cos(a) * m.dist;
        const my0 = m.elev;
        const mz0 = Math.sin(a) * m.dist;

        // X축 기울기 적용 (카메라 시선 각도)
        const my1 = my0 * cosTX - mz0 * sinTX;
        const mz1 = my0 * sinTX + mz0 * cosTX;

        // Z축 대각선 기울기 적용
        const sx = mx0 * cosTZFwd - my1 * sinTZFwd;
        const sy = mx0 * sinTZFwd + my1 * cosTZFwd;

        return {
          x: sx,
          y: sy,
          z: mz1,
          r: m.radius
        };
      }) : [];

      // 바운딩 박스 최적화 (고리 외곽까지 포함)
      const maxExtent = Math.ceil(planetR * (hasRings ? ringOuter + 0.15 : 1.08));
      const minX = Math.max(0, Math.floor(cx - maxExtent));
      const maxX = Math.min(bufW - 1, Math.ceil(cx + maxExtent));
      const minY = Math.max(0, Math.floor(cy - maxExtent));
      const maxY = Math.min(bufH - 1, Math.ceil(cy + maxExtent));

      // 3. 픽셀 단위 레이캐스팅 / 기하학 투영 + 8x8 Bayer 디더링
      for (let py = minY; py <= maxY; py++) {
        const dy = (py - cy) * invPlanetR;
        const bayerRow = BAYER_8X8[py & 7];

        for (let px = minX; px <= maxX; px++) {
          const dx = (px - cx) * invPlanetR;

          // Z축 역회전으로 고리/행성 축 정렬 좌표계로 변환
          const rx = dx * cosTZ - dy * sinTZ;
          const ry = dx * sinTZ + dy * cosTZ;

          // 구(행성 본체) 교차 판정
          const r2 = dx * dx + dy * dy;
          const hitPlanet = r2 <= 1.0;
          const pz = hitPlanet ? Math.sqrt(1.0 - r2) : -999;

          // 고리 평면 교차 판정 (y_plane = 0 평면을 tiltX만큼 기울인 평면)
          // 시선(z축)과 고리 평면의 교점 깊이(rz_ring) 및 평면 상 반지름 계산
          let hitRing = false;
          let ringZ = -999;
          let ringIntensity = 0;

          if (hasRings && Math.abs(sinTX) > 0.04) {
            const planeZ = -ry * (cosTX / sinTX);
            const planeY = ry * sinTX + planeZ * cosTX; // ~= 0
            const ringDist = Math.hypot(rx, planeZ);

            if (ringDist >= ringInner && ringDist <= ringOuter) {
              hitRing = true;
              ringZ = planeZ;

              // 다중 동심원 고리 밴드 및 카시니 간극(Cassini Division) 패턴
              const t = (ringDist - ringInner) / (ringOuter - ringInner);
              const band1 = Math.sin(t * 42.0) * 0.5 + 0.5;
              const band2 = Math.cos(t * 115.0 + 0.8) * 0.5 + 0.5;
              const fineDust = Math.sin(ringDist * 190.0) * 0.5 + 0.5;

              // 카시니 간극 (두 곳의 어두운 틈)
              const gap1 = Math.exp(-Math.pow((t - 0.62) / 0.032, 2));
              const gap2 = Math.exp(-Math.pow((t - 0.28) / 0.018, 2));

              // 고리 안쪽/바깥쪽 부드러운 감쇠
              const edgeFade = Math.sin(Math.pow(t, 0.85) * Math.PI);

              ringIntensity = edgeFade * (0.28 + band1 * 0.42 + band2 * 0.25 + fineDust * 0.15);
              ringIntensity *= (1.0 - gap1 * 0.92) * (1.0 - gap2 * 0.78);

              // 행성이 고리 뒷편(우상단 뒤쪽)에 드리우는 그림자 계산
              if (planeZ < 0 && rx > 0.15 && Math.abs(rx - 0.65) < 0.72) {
                ringIntensity *= 0.22;
              }

              // 고리 앞쪽 빛나는 림 글로우
              if (planeZ > 0) {
                ringIntensity *= 1.15;
              }
            }
          }

          // 위성 교차 판정
          let hitMoon = false;
          let moonZ = -999;
          let moonLum = 0;
          for (let m = 0; m < screenMoons.length; m++) {
            const moon = screenMoons[m];
            const mdx = dx - moon.x;
            const mdy = dy - moon.y;
            const mr2 = mdx * mdx + mdy * mdy;
            const moonR2 = moon.r * moon.r;
            if (mr2 <= moonR2) {
              const mzLocal = Math.sqrt(moonR2 - mr2);
              const totalZ = moon.z + mzLocal;
              if (totalZ > moonZ) {
                hitMoon = true;
                moonZ = totalZ;
                const nx = mdx / moon.r;
                const ny = mdy / moon.r;
                const nz = mzLocal / moon.r;
                const ndotl = Math.max(0, nx * lightDir.x + ny * lightDir.y + nz * lightDir.z);
                moonLum = 0.08 + Math.pow(ndotl, 0.75) * 0.95;
              }
            }
          }

          // 최종 픽셀 밝기(Luminance) 결정 (깊이 정렬: Z가 클수록 카메라에 가까움)
          let finalLum = 0;

          if (hitPlanet) {
            // 행성 본체 표면 법선 (스크린 공간)
            const nx = dx;
            const ny = dy;
            const nz = pz;

            // 행성 축 기울기 적용 후 자전(Y축 회전)을 적용하여 로컬 표면 좌표 획득
            const rotX1 = rx;
            const rotY1 = ry * cosTX + nz * sinTX;
            const rotZ1 = -ry * sinTX + nz * cosTX;

            const surfX = rotX1 * cosSpin + rotZ1 * sinSpin;
            const surfY = rotY1;
            const surfZ = -rotX1 * sinSpin + rotZ1 * cosSpin;

            // 지형 알베도 샘플링
            const albedo = samplePlanetSurface(surfX, surfY, surfZ);

            // 방향광 조명 계산 (강한 명암 대비 + 림라이트)
            const ndotl = nx * lightDir.x + ny * lightDir.y + nz * lightDir.z;
            const lit = Math.max(0, ndotl);

            // 터미네이터(명암 경계선) 대비 강화 및 어두운 면의 은은한 디더링 잔광
            const diffuse = Math.pow(lit, 0.72) * 1.18;
            // 어두운 우하단 가장자리에 아주 얇은 대기/반사광 테두리 추가 (레퍼런스 디테일)
            const rim = Math.pow(1.0 - nz, 3.2) * 0.24;

            finalLum = albedo * diffuse + rim * (0.35 + lit * 0.65);

            // 행성 앞을 지나는 고리가 행성 본체 위에 겹칠 때
            if (hitRing && ringZ > pz) {
              // 고리의 밝은 반짝임과 반투명 입자 블렌딩
              finalLum = Math.max(finalLum * (1.0 - ringIntensity * 0.45), ringIntensity * 1.12);
            }
          } else if (hitRing) {
            // 행성 바깥쪽 우주 공간의 고리 영역
            finalLum = ringIntensity;
          }

          // 위성이 다른 요소보다 앞에 있을 경우 위성 명암 적용
          if (hitMoon && moonZ > (hitPlanet ? pz : -999) && moonZ > (hitRing ? ringZ : -999)) {
            finalLum = moonLum;
          }

          // 4. 8x8 Bayer Ordered Dithering 임계값 비교 -> 순수 흑백(1-bit) 출력
          if (finalLum > 0.01) {
            const threshold = (bayerRow[px & 7] + 0.5) / 64.0;
            if (finalLum > threshold) {
              pixels32[py * bufW + px] = COLOR_WHITE;
            }
          }
        }
      }

      // 캔버스 버퍼 전송
      ctx.putImageData(imgData, 0, 0);

      // 호버 상태 및 팝업 비트맵 비주얼 갱신
      updateHoverAndPopup();
      renderPopupBitmap(now);

      requestAnimationFrame(renderFrame);
    }

    /**
     * 창 크기 변경 시 픽셀 버퍼 재할당
     */
    function handleResize() {
      viewW = window.innerWidth;
      viewH = window.innerHeight;

      bufW = Math.max(160, Math.floor(viewW / PIXEL_SCALE));
      bufH = Math.max(160, Math.floor(viewH / PIXEL_SCALE));

      canvas.width = bufW;
      canvas.height = bufH;

      imgData = ctx.createImageData(bufW, bufH);
      pixels32 = new Uint32Array(imgData.data.buffer);

      generateStarfield();
      generateConstellations();
      resizePopupCanvas();
      if (state.spacecraftRoute) state.spacecraftRoute = null;
    }

    // 마우스/터치 드래그로 행성 기울기 및 자전 각도 자유 조작
    viewport.addEventListener('pointerdown', (e) => {
      state.isDragging = true;
      state.dragMoved = false;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.pointerDownX = e.clientX;
      state.pointerDownY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      state.pointerX = e.clientX;
      state.pointerY = e.clientY;

      if (state.isDraggingPopup) {
        const nextX = e.clientX - state.popupDragOffsetX;
        const nextY = e.clientY - state.popupDragOffsetY;
        const maxX = Math.max(8, window.innerWidth - planetPopup.offsetWidth - 8);
        const maxY = Math.max(8, window.innerHeight - planetPopup.offsetHeight - 8);
        state.popupX = Math.max(8, Math.min(maxX, nextX));
        state.popupY = Math.max(8, Math.min(maxY, nextY));
        state.popupCustomPos = true;
        planetPopup.style.left = `${Math.round(state.popupX)}px`;
        planetPopup.style.top = `${Math.round(state.popupY)}px`;
        return;
      }

      if (!state.isDragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        state.dragMoved = true;
      }
      state.lastX = e.clientX;
      state.lastY = e.clientY;

      // 수평 드래그는 자전 각도 회전, 수직 드래그는 고리 기울기 조절
      state.spinAngle -= dx * 0.0065;
      state.targetTiltX = Math.max(-0.75, Math.min(0.85, state.targetTiltX + dy * 0.0045));
    });

    window.addEventListener('pointerup', (e) => {
      if (state.isDragging && !state.dragMoved) {
        const bx = (e.clientX / Math.max(1, viewW)) * bufW;
        const by = (e.clientY / Math.max(1, viewH)) * bufH;
        const dx = bx - state.secondaryScreenX;
        const dy = by - state.secondaryScreenY;
        const mainX = bx - state.planetScreenX;
        const mainY = by - state.planetScreenY;
        if (dx * dx + dy * dy <= state.secondaryScreenR * state.secondaryScreenR) {
          switchPlanet(state.activePlanet === 'earth' ? 'moon' : 'earth');
        } else if (mainX * mainX + mainY * mainY <= state.planetScreenR * state.planetScreenR) {
          openPlanetInfo(state.activePlanet);
        }
      }
      state.isDragging = false;
      state.isDraggingPopup = false;
    });

    // 팝업 헤더 드래그로 위치 이동
    popupHeader.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      const rect = planetPopup.getBoundingClientRect();
      state.isDraggingPopup = true;
      state.popupDragOffsetX = e.clientX - rect.left;
      state.popupDragOffsetY = e.clientY - rect.top;
    });

    // 팝업의 CLICK TO EXPLORE 버튼 이벤트
    btnOpenStandalone.addEventListener('click', () => {
      openStandaloneBitmapWindow();
    });

    // 마우스 휠 줌
    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.0012;
      state.targetZoom = Math.max(0.7, Math.min(1.65, state.targetZoom + delta));
      zoomSlider.value = state.targetZoom.toFixed(2);
    }, { passive: false });

    // UI 컨트롤 이벤트
    speedSlider.addEventListener('input', (e) => {
      state.spinSpeed = parseFloat(e.target.value);
    });

    zoomSlider.addEventListener('input', (e) => {
      state.targetZoom = parseFloat(e.target.value);
    });

    btnSwitchPlanet.addEventListener('click', () => {
      switchPlanet(state.activePlanet === 'moon' ? 'earth' : 'moon');
    });

    spacecraftLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (state.spacecraftMenuOpen) closeSpacecraftMenu();
      else openSpacecraftMenu();
    });
    spacecraftMenu.addEventListener('click', (e) => {
      const choice = e.target.closest('.spacecraft-choice');
      if (!choice || choice.disabled) return;
      const destination = MANUAL_CONTENT.spacecraftLinks[Number(choice.dataset.linkIndex)];
      const target = destination && safeHttpUrl(destination.url);
      if (target) window.location.assign(target);
    });
    document.addEventListener('pointerdown', (e) => {
      if (!state.spacecraftMenuOpen) return;
      if (spacecraftMenu.contains(e.target) || spacecraftLink.contains(e.target)) return;
      closeSpacecraftMenu();
    });

    planetInfoPanel.addEventListener('pointerdown', (e) => e.stopPropagation());
    profileDetailPanel.addEventListener('pointerdown', (e) => e.stopPropagation());
    profileImageSlot.addEventListener('click', openImageViewer);
    profileImageSlot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openImageViewer();
      }
    });
    imageViewer.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const card = e.target.closest('.image-scatter-card');
      if (!card || e.target.closest('.image-scatter-close')) return;

      const rect = card.getBoundingClientRect();
      draggedScatterCard = card;
      scatterDragOffsetX = e.clientX - rect.left;
      scatterDragOffsetY = e.clientY - rect.top;
      card.classList.remove('entering');
      card.classList.add('dragging');
      card.style.zIndex = String(++scatterCardZIndex);
      card.setPointerCapture(e.pointerId);
    });
    window.addEventListener('pointermove', (e) => {
      if (!draggedScatterCard) return;
      e.preventDefault();
      const maxX = Math.max(8, window.innerWidth - draggedScatterCard.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - draggedScatterCard.offsetHeight - 8);
      const left = Math.max(8, Math.min(maxX, e.clientX - scatterDragOffsetX));
      const top = Math.max(8, Math.min(maxY, e.clientY - scatterDragOffsetY));
      draggedScatterCard.style.left = `${Math.round(left)}px`;
      draggedScatterCard.style.top = `${Math.round(top)}px`;
    });
    const finishScatterDrag = () => {
      if (!draggedScatterCard) return;
      draggedScatterCard.classList.remove('dragging');
      draggedScatterCard = null;
    };
    window.addEventListener('pointerup', finishScatterDrag);
    window.addEventListener('pointercancel', finishScatterDrag);
    imageViewer.addEventListener('click', (e) => {
      if (e.target.closest('.image-scatter-close')) {
        e.target.closest('.image-scatter-card').remove();
        if (!imageViewer.querySelector('.image-scatter-card')) closeImageViewer();
      }
    });
    peopleGrid.addEventListener('click', (e) => {
      const personButton = e.target.closest('.person-image');
      if (personButton) openProfileDetail(Number(personButton.dataset.personIndex));
    });
    btnOpenProfileLink.addEventListener('click', toggleProfileLinkWindow);
    profileLinkWindow.addEventListener('pointerdown', (e) => e.stopPropagation());
    window.addEventListener('keydown', (e) => {
      if (state.imageViewerOpen) {
        if (e.key === 'Escape') closeImageViewer();
        return;
      }
      if (e.key !== 'Escape') return;
      if (state.spacecraftMenuOpen) {
        closeSpacecraftMenu();
        return;
      }
      if (state.profileLinkOpen) closeProfileLink();
      else if (state.profileOpen) closeProfileDetail();
      else if (state.infoPanelOpen) closePlanetInfo();
    });

    btnPause.addEventListener('click', () => {
      state.paused = !state.paused;
      btnPause.textContent = state.paused ? 'RESUME' : 'PAUSE';
      btnPause.classList.toggle('active', state.paused);
    });

    btnReset.addEventListener('click', () => {
      state.targetTiltZ = -0.34;
      state.targetTiltX = 0.30;
      state.targetZoom = 1.0;
      state.spinSpeed = 0.6;
      state.paused = false;
      speedSlider.value = '0.6';
      zoomSlider.value = '1.0';
      btnPause.textContent = 'PAUSE';
      btnPause.classList.remove('active');
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('resize', () => {
      if (state.profileLinkOpen) positionProfileLinkWindow();
    });

// 초기화 및 애니메이션 시작
function startApp() {
  console.log("A2O SOUL 초기화 시작");

  initPlanetFeatures();
  handleResize();
  loadOptionalImage(brandLogo, MANUAL_CONTENT.logoImage);
  startSpacecraftRoute(performance.now());
  requestAnimationFrame(renderFrame);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApp);
} else {
  startApp();
}

    

    // HTML에 ABOUT 패널이 없으면 자동 생성
    if (!aboutPanel) {
      const panel = document.createElement('aside');
      panel.id = 'aboutPanel';
      panel.className = 'about-panel';
      panel.setAttribute('aria-hidden', 'true');

      panel.innerHTML = `
        <button type="button" class="about-close" id="aboutClose"
          aria-label="Close ABOUT">×</button>

        <div class="about-content">
          <h2>ABOUT</h2>

          <div class="about-title">
            A2O SOUL — 1-BIT UNIVERSE
          </div>

          <p class="about-description">
            Interactive Website.
          </p>

          <div class="about-divider"></div>

          <h3>CREATED BY</h3>
          <p>Nickname | aH</p>
          <p>E-mail | wldms_ah@naver.com</p>
          <p>For any suggestions, issues, or inquiries, please contact us via email. 😄</p>
          <br>
          <p>**COPYRIGHT & DISCLAIMER** 
          <br>- All official content belongs to its respective owners.
          <br>- This is an unofficial, non-commercial fan project.
          <br>- For copyright inquiries, please contact us via email.
        </div>
      `;

      document.body.appendChild(panel);
    }

    if (!aboutOverlay) {
      const overlay = document.createElement('div');
      overlay.id = 'aboutOverlay';
      overlay.className = 'about-overlay';
      document.body.appendChild(overlay);
    }

    const aboutPanelElement = document.getElementById('aboutPanel');
    const aboutOverlayElement = document.getElementById('aboutOverlay');
    const aboutClose = document.getElementById('aboutClose');

    function openAbout() {
      aboutPanelElement.classList.add('active');
      aboutOverlayElement.classList.add('active');
      aboutPanelElement.setAttribute('aria-hidden', 'false');
      if (aboutButton) aboutButton.setAttribute('aria-expanded', 'true');

      // 다른 인터랙션 팝업이 겹치지 않도록 닫기
      if (typeof closePlanetInfo === 'function') {
        closePlanetInfo();
      }

      if (typeof closeProfileDetail === 'function') {
        closeProfileDetail();
      }
    }

    function closeAbout() {
      aboutPanelElement.classList.remove('active');
      aboutOverlayElement.classList.remove('active');
      aboutPanelElement.setAttribute('aria-hidden', 'true');
      if (aboutButton) aboutButton.setAttribute('aria-expanded', 'false');
    }

    aboutButton?.addEventListener('click', (event) => {
      event.stopPropagation();

      if (aboutPanelElement.classList.contains('active')) {
        closeAbout();
      } else {
        openAbout();
      }
    });

    aboutClose?.addEventListener('click', closeAbout);
    aboutOverlayElement.addEventListener('click', closeAbout);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAbout();
      }
    });