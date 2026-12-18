/**
 * 2026 PROJECT ARCHIVE — Site Configuration & Project Dataset
 * Personalized for: 실내건축학과 / 이현채 (HYUNCHAE LEE)
 */

window.SITE_CONFIG = {
  brandName: "이현채 · HYUNCHAE LEE",
  majorField: "실내건축학과",
  archiveTitle: "이현채 | 2026 PROJECT ARCHIVE",
  tagline: "빛과 물성, 동선이 만드는 공간의 서사를 기록하는 실내건축 포트폴리오",
  heroDescription:
    "주거·상업·전시 공간의 맥락을 읽고, 재료의 물성과 사용자의 동선이 어우러지는 실내건축 프로젝트를 기록합니다.",
  location: "Seoul, KR",
  email: "hyunchae.lee@archive2026.studio",
  availability: "2026 Graduation & Studio Collaboration",
  copyrightYear: "2026",
  socials: [
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Behance", url: "https://behance.net" },
    { label: "LinkedIn", url: "https://linkedin.com" }
  ],
  disciplines: [
    {
      num: "01 / SPATIAL PROGRAMMING",
      title: "맥락 분석과 동선 시퀀스",
      desc: "대지와 기존 건축물의 구조적 맥락을 해석하고, 사용자의 머무름과 이동이 자연스럽게 이어지는 평면·단면 계획을 수립합니다."
    },
    {
      num: "02 / MATERIAL & LIGHT",
      title: "물성 탐구와 빛 환경 설계",
      desc: "목재·석재·금속 등 재료 고유의 질감과 시간대별 자연광·인공조명의 대비를 조율하여 공간의 분위기를 구축합니다."
    },
    {
      num: "03 / DETAIL & VISUALIZATION",
      title: "실시 디테일 및 3D 시각화",
      desc: "가구와 접합부의 1:10 디테일 도면부터 Rhino·V-Ray·모형 제작까지 설계 의도를 정교한 결과물로 구현합니다."
    }
  ],
  timeline: [
    {
      period: "2026 — Present",
      role: "2026 P실무 프로젝트 & 브랜드 공간 제안",
      org: "실내건축학과 · 이현채 (HYUNCHAE LEE)"
    },
    {
      period: "2025",
      role: "Interior Design Studio Intern",
      org: "상업·전시 공간 설계 및 실시 도면 보조"
    },
    {
      period: "2024",
      role: "Spatial Renovation & Furniture Workshop",
      org: "노후 근린생활시설 리모델링 및 목가구 제작 프로젝트"
    },
    {
      period: "2023",
      role: "실내건축학과 전공 과정 및 기초 공간 조형",
      org: "인간공학, 제도, 공간 형태론 연구"
    }
  ]
};

window.PROJECTS_DATA = [
  {
    id: "second-life-renovation",
    number: "01",
    title: "두번째 삶, (윤승진 어르신 주거환경 개선)",
    subtitle: "2026 P실무 프로젝트 2조 · 어르신의 새로운 일상을 채우는 주거 리노베이션",
    category: "residential",
    categoryLabel: "Residential / Living",
    year: 2026,
    featured: true,
    duration: "2026.11 — 2026.12",
    role: "2026 P실무 프로젝트 · 2조",
    client: "윤승진 어르신 댁",
    tools: ["실측 및 평면 계획", "주거 리노베이션", "FF&E 큐레이션", "현장 시공·배치"],
    palette: ["#2A241E", "#111111", "#F3EFE8"],
    pattern: "editorial-fold",
    thumbnail: "images/project-01/hero-bedroom-after.png",
    heroImage: "images/project-01/hero-bedroom-after.png",
    summary:
      "투병 이후 홀로 지내시는 윤승진 어르신의 공간을 아이보리·베이지·오크 우드 톤으로 재구성하여, 멈춰 있던 취미(기타)와 추억(담금주)이 일상에 스며드는 '두번째 삶'의 집을 완성한 실무 프로젝트.",
    overview:
      "처음 방문한 어르신의 집은 정갈했지만 최소한의 기능만 남아 휴식의 여유가 부족했습니다. 복지관 활동으로 활기찬 바깥 일상과 달리 비어 있던 집에, 어르신이 앞으로의 시간을 편하게 채워나갈 수 있도록 안방·부엌·거실(현관)·옷방 전반의 공간 질서를 다시 세웠습니다.",
    challenge:
      "좁은 안방 동선 탓에 오랜 취미인 기타가 구석에 멈춰 있었고, 식탁 주변과 현관 복도·옷방에는 생활용품과 도구가 뒤섞여 있었습니다. 또한 현관 누수(2026.11.05 → 11.26 → 12.14 경과 추적) 등 노후 주거의 물리적 제약도 함께 점검해야 했습니다.",
    solution:
      "아이보리·베이지 베이스에 밝은 오크와 짙은 우드 톤을 조화시켜 온기를 불어넣었습니다. 안방에는 저상형 침대·1인용 패브릭 소파·무드 램프와 함께 기타 전용 자리를 마련했고, 부엌은 화이트 톤 가구로 여백을 만들었으며, 거실에는 세월이 담긴 담금주를 위한 자작나무 수납장을 배치했습니다.",
    deliverables: [
      "5개 영역 평면 계획 (안방·부엌·옷방·화장실·현관)",
      "공간별 Before / After 스타일링 및 가구 배치",
      "현관 누수 경과 모니터링 (11.05 / 11.26 / 12.14)"
    ],
    metrics: [
      { value: "5 Zones", label: "안방 · 부엌 · 옷방 · 화장실 · 현관" },
      { value: "14+ Items", label: "공간별 맞춤형 가구 및 소품 선정" },
      { value: "3 Checks", label: "현관 누수 문제 단계별 경과 점검" }
    ],
    spaces: [
      {
        zone: "01. 안방 (Bedroom)",
        stage: "BEFORE → AFTER",
        desc: "TV 앞 좁은 자리만 있던 안방의 시야를 열고 동선에 여유를 두어 넉넉한 휴식처로 바꿨습니다. 방 구석에 머물러 있던 기타를 일상 가까이로 끌어와 언제든 연주할 수 있는 자리를 마련했습니다.",
        items: [
          "저상형 침대 내추럴 오크 SS (1200×400×1100)",
          "패브릭 1인용 쇼파 그린 (630×590×730)",
          "높이조절 장스탠드 무드 램프 (160×160×1500)",
          "원목 오동나무 우드 블라인드 (1100×35×1100)",
          "비올 사이드 테이블 (400×300×600)",
          "평직 단모 러그 (1200×1800)"
        ]
      },
      {
        zone: "02. 부엌 (Kitchen)",
        stage: "BEFORE → AFTER",
        desc: "식탁 주변에 물건이 쌓여 있던 공간을 화이트 톤 가구로 통일했습니다. 가구가 주인공이 되기보다, 하얀 캔버스 위에서 어르신의 새로운 하루들이 자연스럽게 채워지도록 시각적 여유를 확보했습니다.",
        items: [
          "식탁 테이블 매트 커버 크림화이트 (900×900)",
          "직사각 선반 화이트 (800×145×200)",
          "알렉스 다용도 미닫이 슬라이딩 수납장 (800×400×800)"
        ]
      },
      {
        zone: "03. 거실 & 현관 (Living & Entry)",
        stage: "BEFORE → AFTER",
        desc: "현관과 복도에 흩어져 있던 생활용품을 정돈해 쾌적한 귀가 동선을 만들고, 주방 구석에 놓여 있던 어르신의 소중한 추억인 담금주를 편안히 마주할 수 있는 전용 수납 공간을 구성했습니다.",
        items: [
          "담금주 수납장 자작나무 (1100×400×1000)",
          "배전함 두꺼비집 가리개 커버 (400×300)",
          "리템 자석형 우산꽂이 다크 그레이 (188×55×150)",
          "저소음 원형 슬림 벽시계 (300×300)"
        ]
      },
      {
        zone: "04. 옷방 & 누수 점검 (Dress Room)",
        stage: "BEFORE → AFTER",
        desc: "의류와 도구, 건조대가 뒤섞여 있던 옷방에서 '보여줄 것'과 '보관할 것'의 자리를 분리해 질서를 부여했습니다. 별도로 현관 누수 문제는 2026.11.05, 11.26, 12.14 총 3차례에 걸쳐 경과를 기록했습니다.",
        items: [
          "벤치 의자 수납장 오크화이트 (800×400×400)",
          "철제 다용도랙 3단 화이트 (800×400×1200)",
          "현관 누수 점검 (11.05 / 11.26 / 12.14)"
        ]
      }
    ],
    gallery: [
      {
        src: "images/project-01/floorplan.png",
        caption: "평면도 — 1.안방 · 2.부엌 · 3.옷방 · 4.화장실 · 5.현관 전체 조닝 계획",
        fit: "contain"
      },
      {
        src: "images/project-01/bedroom-before.png",
        caption: "안방 [BEFORE] — 좁은 동선과 구석에 놓여 있던 기타, 최소한의 취침 기능만 남은 기존 상태"
      },
      {
        src: "images/project-01/bedroom-blinds-after.png",
        caption: "안방 [AFTER] — 오동나무 우드 블라인드와 무드 조명, 기존 고가구와의 따뜻한 우드 톤 조화"
      },
      {
        src: "images/project-01/kitchen-after.png",
        caption: "부엌 [AFTER] — 하얀 캔버스처럼 정돈된 화이트 톤 수납장과 식사·휴식 공간"
      },
      {
        src: "images/project-01/living-after.png",
        caption: "거실·복도 [AFTER] — 자작나무 담금주 수납장, 두꺼비집 가리개, 슬림 벽시계로 정돈된 동선"
      },
      {
        src: "images/project-01/wardrobe-after.png",
        caption: "옷방 [AFTER] — 벤치 의자 수납장과 철제 3단 다용도랙으로 역할이 분리된 수납 질서"
      }
    ],
    liveUrl: "projects.html"
  },
  {
    id: "lofi-studio-palace",
    number: "02",
    title: "LO-FI STUDIO _ PALACE",
    subtitle: "팔라스(PALACE) 브랜드 스튜디오 제안서 · 중력의 엇박과 Lo-fi 문화 공간 (38 Pages)",
    category: "commercial",
    categoryLabel: "Commercial / Hospitality",
    year: 2026,
    featured: true,
    duration: "2026.11",
    role: "Spatial Design & Drawing (류재민 · 이현채)",
    client: "PALACE Skateboards (Proposal)",
    tools: ["Site & Mass Process", "B1F–2F Floor Plan (1:200)", "Section & Detail", "3D Perspective"],
    palette: ["#111111", "#111111", "#F5F5F5"],
    pattern: "grid-orbit",
    thumbnail: "images/project-02/page-18.jpg",
    heroImage: "images/project-02/page-18.jpg",
    summary:
      "서울시 용산구 신흥로 53(해방촌)을 대지로, PALACE의 스케이트보드 스트릿 문화와 VHS 기반 Lo-fi 영상 감성을 '중력의 엇박' 공간 개념으로 풀어낸 38페이지 전체 제안서 아카이브.",
    overview:
      "SNS와 화면으로만 빠르게 소비되던 스트릿 문화를 물리적 공간으로 확장하여, 방문객이 직접 스케이트보드를 경험하고 자신의 움직임을 VHS·아날로그 영상으로 기록·편집·공유할 수 있는 브랜드 스튜디오를 제안했습니다.",
    challenge:
      "해방촌의 경사지와 기존 두 개 매스의 조건 속에서, 스케이트보드 보울의 역동적인 곡률과 리테일·편집실·펍·영상실 등 복합 프로그램을 자연스러운 수직·수평 동선으로 엮어야 했습니다.",
    solution:
      "중력의 방향을 거스르며 곡면을 타고 오르는 움직임을 '중력의 엇박'으로 정의하고, 구(Sphere) 형태의 보이드와 5단계 매스 프로세스(기존 매스 → 중력의 개입 → 방향의 충돌 → 보이드 확장 → 곡률의 중첩)로 입체적 공간 흐름을 완성했습니다.",
    deliverables: [
      "CHAPTER 1–2 브랜드 배경·대지 분석(해방촌)·컨셉 및 매스 프로세스",
      "B1F · 1F · 2F 평면도(Scale A3 1/200) 및 단면·상세도",
      "투시도, VHS 디자인 요소 및 산화·마찰 물성 스터디 (총 38p)"
    ],
    metrics: [
      { value: "38 Pages", label: "팔라스 제안서 최종본 전 페이지 수록" },
      { value: "B1F–2F", label: "대여·편집실·스케이트보드장·제품해석실·VHS영상실" },
      { value: "1:200", label: "서울시 용산구 신흥로 53 기준 평면·단면 설계" }
    ],
    spaces: [
      {
        zone: "CHAPTER 01. Brand & Background",
        stage: "P.02 — P.05",
        desc: "런던 스케이트보드 문화에서 출발한 PALACE의 정체성과, 화면으로 소비되는 스트릿 문화를 직접 몸으로 경험하고 콘텐츠를 제작하는 LO-FI STUDIO의 목적을 정의했습니다.",
        items: ["PALACE Brand Identity", "화면 소비 → 경험·기록", "LO-FI & VHS 감성"]
      },
      {
        zone: "CHAPTER 02. Site & Concept ('중력의 엇박')",
        stage: "P.06 — P.12",
        desc: "경사지와 골목 문화가 살아 있는 서울시 용산구 신흥로 53(해방촌)을 대지로 선정하고, 구(Sphere) 형태의 보이드 개입과 곡률의 중첩을 통한 5단계 매스 프로세스를 구축했습니다.",
        items: ["서울시 용산구 신흥로 53", "중력의 엇박", "5단계 Mass Process"]
      },
      {
        zone: "CHAPTER 03. Floor Plan & Program (B1F–2F)",
        stage: "P.13 — P.17",
        desc: "지하 1층(대여실·편집실·스케이트보드장·펍·W/C), 지상 1층(복도·리셉션·제품 해석실·야외공간·상품판매실), 지상 2층(VHS 영상실)으로 이어지는 복합 동선과 단면 상세를 계획했습니다.",
        items: ["B1F 스케이트보드장·펍·편집실", "1F 리셉션·제품해석실·판매실", "2F VHS 영상실"]
      },
      {
        zone: "CHAPTER 04. Perspective, Material & Element",
        stage: "P.18 — P.38",
        desc: "스케이트보드의 마찰 흔적이 쌓이는 콘크리트, 반복 접촉으로 변화하는 스테인리스·금속, 산화와 녹물로 완성되는 못 배열 외벽, 아날로그 VHS 테이프 경험을 제안서 전 페이지로 담았습니다.",
        items: ["콘크리트 마찰 물성", "스테인리스 접촉 흔적", "산화 외벽 못 디테일", "VHS 아날로그 기록"]
      }
    ],
    gallery: [
      { src: "images/project-02/page-01.jpg", caption: "LO-FI STUDIO_PALACE 표지", fit: "page" },
      { src: "images/project-02/page-02.jpg", caption: "CHAPTER_1 · BRAND / BACKGROUND / PURPOSE", fit: "page" },
      { src: "images/project-02/page-03.jpg", caption: "BRAND · PALACE 스케이트보드 문화와 정체성", fit: "page" },
      { src: "images/project-02/page-04.jpg", caption: "BACKGROUND · 화면으로 소비되는 스트릿 문화", fit: "page" },
      { src: "images/project-02/page-05.jpg", caption: "PURPOSE · 소비하는 문화를 경험하고 만들어가는 LO-FI STUDIO", fit: "page" },
      { src: "images/project-02/page-06.jpg", caption: "CHAPTER_2 · PROLOG / SITE / CONCEPT", fit: "page" },
      { src: "images/project-02/page-07.jpg", caption: "PROLOGUE · 움직임이 쌓이고 문화가 공유되는 공간", fit: "page" },
      { src: "images/project-02/page-08.jpg", caption: "PROLOGUE · LO-FI 영상 특성과 STUDIO 확장", fit: "page" },
      { src: "images/project-02/page-09.jpg", caption: "SITE · 서울시 용산구 신흥로 53 대지 위치", fit: "page" },
      { src: "images/project-02/page-10.jpg", caption: "SITE · 해방촌 거리에서 형성되는 문화 맥락", fit: "page" },
      { src: "images/project-02/page-11.jpg", caption: "CONCEPT · 중력의 엇박과 구(Sphere)의 곡률 원리", fit: "page" },
      { src: "images/project-02/page-12.jpg", caption: "MASS PROCESS · 01 기존 매스 ~ 05 곡률의 중첩", fit: "page" },
      { src: "images/project-02/page-13.jpg", caption: "CHAPTER_3 · FLOOR PLAN / SECTION / PERSPECTIVE / ELEMENT / MATERIAL", fit: "page" },
      { src: "images/project-02/page-14.jpg", caption: "FLOOR PLAN_B1F · 대여실·편집실·스케이트보드장·펍·W/C", fit: "page" },
      { src: "images/project-02/page-15.jpg", caption: "FLOOR PLAN_1F · 복도·리셉션·제품 해석실·야외공간·상품판매실", fit: "page" },
      { src: "images/project-02/page-16.jpg", caption: "FLOOR PLAN_2F · VHS 영상실", fit: "page" },
      { src: "images/project-02/page-17.jpg", caption: "SECTION · 단면 구성 및 곡면 상세도", fit: "page" },
      { src: "images/project-02/page-18.jpg", caption: "PERSPECTIVE · 내부 단면 투시도 및 보이드 연결", fit: "page" },
      { src: "images/project-02/page-19.jpg", caption: "PERSPECTIVE · 스케이트보드 존 및 공간 시퀀스 01", fit: "page" },
      { src: "images/project-02/page-20.jpg", caption: "PERSPECTIVE · 내부 공간 뷰 및 동선 전개 02", fit: "page" },
      { src: "images/project-02/page-21.jpg", caption: "PERSPECTIVE · 내부 공간 뷰 03", fit: "page" },
      { src: "images/project-02/page-22.jpg", caption: "PERSPECTIVE · 내부 공간 뷰 04", fit: "page" },
      { src: "images/project-02/page-23.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 05", fit: "page" },
      { src: "images/project-02/page-24.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 06", fit: "page" },
      { src: "images/project-02/page-25.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 07", fit: "page" },
      { src: "images/project-02/page-26.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 08", fit: "page" },
      { src: "images/project-02/page-27.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 09", fit: "page" },
      { src: "images/project-02/page-28.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 10", fit: "page" },
      { src: "images/project-02/page-29.jpg", caption: "PERSPECTIVE · 공간 디테일 및 프로그램 뷰 11", fit: "page" },
      { src: "images/project-02/page-30.jpg", caption: "PERSPECTIVE · 외부 매스·캔틸레버 및 못 배열 외벽 투시도", fit: "page" },
      { src: "images/project-02/page-31.jpg", caption: "PERSPECTIVE · 외부 및 진입부 투시도", fit: "page" },
      { src: "images/project-02/page-32.jpg", caption: "PERSPECTIVE · 공간 전개 뷰 12", fit: "page" },
      { src: "images/project-02/page-33.jpg", caption: "PERSPECTIVE · 공간 전개 뷰 13", fit: "page" },
      { src: "images/project-02/page-34.jpg", caption: "PERSPECTIVE · 공간 전개 뷰 14", fit: "page" },
      { src: "images/project-02/page-35.jpg", caption: "DESIGN ELEMENT · 시간과 산화의 흔적이 쌓이는 못 배열 외벽", fit: "page" },
      { src: "images/project-02/page-36.jpg", caption: "DESIGN ELEMENT · VHS 비디오 테이프 및 아날로그 사진 기록", fit: "page" },
      { src: "images/project-02/page-37.jpg", caption: "MATERIAL · 그라인드 마찰의 콘크리트와 접촉 흔적의 스테인리스·금속", fit: "page" },
      { src: "images/project-02/page-38.jpg", caption: "LO-FI STUDIO_PALACE 엔딩 표지", fit: "page" }
    ],
    liveUrl: "projects.html"
  },
  {
    id: "acoustic-reading-sanctuary",
    number: "03",
    title: "Acoustic Reading Sanctuary",
    subtitle: "음향 루버와 간접광으로 빚어낸 사운드·독서 아카이브 공간",
    category: "exhibition",
    categoryLabel: "Exhibition / Cultural",
    year: 2025,
    featured: false,
    duration: "9 Weeks",
    role: "Acoustic & Lighting Interior Design",
    client: "Civic Culture Archive",
    tools: ["Rhino 3D", "Grasshopper", "V-Ray", "Acoustic Study"],
    palette: ["#15201D", "#3D7A6E", "#E8F0ED"],
    pattern: "sound-waves",
    summary:
      "곡면 오크 루버 벽체가 소음을 흡수하고 은은한 반사광을 형성하여, 깊은 몰입감을 제공하는 도심 속 청음·독서 공간.",
    overview:
      "시각적 자극이 과도한 도시 환경 속에서 청각적 고요함과 부드러운 조도 변화로 사용자의 감각을 안정시키는 문화 공간을 설계했습니다.",
    challenge:
      "오픈된 열람실과 개별 청음 부스 사이의 소음 간섭을 최소화하면서도, 폐쇄적인 답답함 없이 공간의 연속성을 유지해야 했습니다.",
    solution:
      "Grasshopper를 활용해 반사·흡음 각도가 점진적으로 변하는 목재 핀(Fin) 모듈을 생성하고, 좌석 하부 간접 조명으로 안정적인 바닥 조도를 확보했습니다.",
    deliverables: ["Parametric Louver Data", "Illuminance Map", "Interior Perspectives"],
    metrics: [
      { value: "0.45s", label: "목표 잔향 시간(RT60) 제어 설계" },
      { value: "180 lx", label: "집중 독서 구역 균일 조도 유지" },
      { value: "120 Fins", label: "곡률 변화 기반 음향 목재 루버" }
    ],
    galleryCaptions: [
      "음향 반사각을 반영한 파라메트릭 목재 루버 벽면",
      "개별 청음 부스와 공용 열람 데스크의 조도 대비"
    ],
    liveUrl: "projects.html"
  },
  {
    id: "tactile-stone-showroom",
    number: "04",
    title: "Tactile Stone Showroom",
    subtitle: "천연 석재의 가공 단계와 질감을 경험하는 리테일 쇼룸",
    category: "commercial",
    categoryLabel: "Commercial / Hospitality",
    year: 2025,
    featured: false,
    duration: "6 Weeks",
    role: "Retail Space Design & Display",
    client: "Atelier Mineral",
    tools: ["SketchUp", "V-Ray", "Photoshop", "Material Curation"],
    palette: ["#1F2022", "#8C6D46", "#ECEAE6"],
    pattern: "transit-lines",
    summary:
      "거친 원석에서 연마된 마감재까지 석재가 가공되는 과정을 동선 시퀀스로 풀어낸 브랜드 플래그십 쇼룸.",
    overview:
      "단순한 샘플 진열장을 넘어, 방문객이 돌을 직접 만지고 빛 아래에서 색감과 표면 가공(혼드·버너·폴리싱)을 비교할 수 있는 체험형 리테일입니다.",
    challenge:
      "고중량의 석재 샘플을 안전하게 지지하면서도 미니멀한 전시 집기처럼 가벼운 시각적 비례를 유지하는 것이 중요했습니다.",
    solution:
      "흑철판(Black Steel) 프레임 내부에 숨겨진 구조 보강재를 두고, 중앙 라운지 테이블에 45도 사선 거치 홈을 가공해 샘플 교체와 상담을 일체화했습니다.",
    deliverables: ["Brand Spatial Identity", "Display Fixture Detail", "3D Walkthrough"],
    metrics: [
      { value: "195 m²", label: "지상 1층 플래그십 쇼룸 면적" },
      { value: "64 Types", label: "원석·마감 비교 아카이브 월" },
      { value: "4 Zones", label: "진입-체험-아카이브-상담 순차 동선" }
    ],
    galleryCaptions: [
      "원석 가공 단계별 전시 플린스(Plinth) 및 아카이브 월",
      "자연광과 스포트라이트를 병행한 샘플 비교 상담 테이블"
    ],
    liveUrl: "projects.html"
  },
  {
    id: "folded-aluminum-oak-stool",
    number: "05",
    title: "Folded Aluminum & Oak Chair",
    subtitle: "절곡 알루미늄과 화이트 오크의 이종 재료 결합 가구 연구",
    category: "research",
    categoryLabel: "Research / Detail",
    year: 2025,
    featured: false,
    duration: "5 Weeks",
    role: "Furniture Design & Prototyping",
    client: "Material & Detail Studio",
    tools: ["Rhino 3D", "Sheet Metal Fabrication", "Woodworking"],
    palette: ["#1D1F21", "#111111", "#E6E8EA"],
    pattern: "type-specimen",
    summary:
      "3mm 절곡 알루미늄의 구조적 긴장감과 화이트 오크 좌판의 촉각적 온기를 용접 없이 결합한 모듈형 체어 프로토타입.",
    overview:
      "실내 공간을 구성하는 최소 단위인 가구를 통해 금속 판재의 절곡 강성과 목재의 가공 공차를 직접 실험한 디테일 연구 프로젝트입니다.",
    challenge:
      "얇은 금속 판재만으로는 하중 분산이 불균일해지고, 잦은 조립·해체 시 목재 나사산이 마모되는 내구성 한계가 있었습니다.",
    solution:
      "판재 양측을 15도 플랜지로 2중 절곡해 모멘트 강성을 확보하고, 오크 좌판 하부에 황동 인서트 너트를 매립해 반복 분해가 가능하도록 설계했습니다.",
    deliverables: ["1:1 Working Prototype", "CNC & Bending Drawing", "Assembly Manual"],
    metrics: [
      { value: "3.0 mm", label: "레이저 커팅·절곡 알루미늄 5052 판재" },
      { value: "1:1", label: "실물 목업 제작 및 하중 테스트 완료" },
      { value: "4 Bolts", label: "단일 육각 렌치로 3분 내 조립·분해" }
    ],
    galleryCaptions: [
      "이중 절곡 프레임의 구조 응력 분산 및 황동 인서트 결합 상세",
      "실물 1:1 프로토타입 측면 비례 및 마감 디테일"
    ],
    liveUrl: "projects.html"
  }
];
