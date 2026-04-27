const dimensions = {
  social: "함께 달리는 성향",
  challenge: "도전 강도",
  plan: "계획성",
  style: "스타일 표현력",
  nature: "자연/코스 취향",
  data: "기록 분석력",
  consistency: "루틴 지속력",
  fun: "즐거움 추구력",
  gear: "장비 탐험도",
  speed: "속도 지향성",
};

const questions = [
  {
    dimension: "social",
    label: "함께 달리는 성향",
    prompt: "가장 이상적인 러닝 분위기는 무엇인가요?",
    options: [
      { title: "혼자 조용히", description: "내 호흡과 생각에 집중하는 시간이 가장 좋다.", value: 0 },
      { title: "가끔 버디와 함께", description: "친한 사람 몇 명과 맞춰 달리면 딱 좋다.", value: 2 },
      { title: "여럿이 와글와글", description: "러닝은 사람 만나는 재미까지 있어야 한다.", value: 4 },
    ],
  },
  {
    dimension: "social",
    label: "함께 달리는 성향",
    prompt: "러닝 약속이 갑자기 잡히면 보통 어떤 편인가요?",
    options: [
      { title: "혼자 뛰던 계획 유지", description: "내 리듬을 지키는 쪽이 더 편하다.", value: 0 },
      { title: "마음 맞는 사람만 합류", description: "소규모면 기분 좋게 일정을 바꿀 수 있다.", value: 2 },
      { title: "새 얼굴도 반갑게 합류", description: "러닝은 모일수록 더 재밌어진다.", value: 4 },
    ],
  },
  {
    dimension: "challenge",
    label: "도전 강도",
    prompt: "이번 시즌 러닝 목표와 가장 가까운 것은?",
    options: [
      { title: "몸 풀고 기분 전환", description: "무리 없이 오래 즐길 수 있으면 만족.", value: 0 },
      { title: "적당히 성장하기", description: "기록도 조금씩 좋아지고 싶다.", value: 2 },
      { title: "강한 도전", description: "대회, 고도, 거리 모두 레벨업하고 싶다.", value: 4 },
    ],
  },
  {
    dimension: "challenge",
    label: "도전 강도",
    prompt: "러닝 코스가 예상보다 빡세 보일 때 마음은 어떤가요?",
    options: [
      { title: "무리 없게 조절", description: "즐겁게 마치는 게 더 중요하다.", value: 0 },
      { title: "상황 보며 도전", description: "해볼 만하면 한 단계는 올려본다.", value: 2 },
      { title: "오히려 더 끌린다", description: "힘든 코스일수록 승부욕이 생긴다.", value: 4 },
    ],
  },
  {
    dimension: "plan",
    label: "계획성",
    prompt: "훈련 계획을 세우는 방식은 어떤가요?",
    options: [
      { title: "그날 기분대로", description: "오늘 달리고 싶으면 달리고 쉬고 싶으면 쉰다.", value: 0 },
      { title: "주간 메모 정도", description: "대략적인 흐름은 정하지만 유연하게 움직인다.", value: 2 },
      { title: "루틴은 곧 약속", description: "요일별 훈련표와 회복 일정까지 챙긴다.", value: 4 },
    ],
  },
  {
    dimension: "plan",
    label: "계획성",
    prompt: "대회나 장거리 러닝을 앞두면 어떻게 준비하나요?",
    options: [
      { title: "큰 틀만 보고 간다", description: "당일 컨디션에 맞춰 유연하게 움직인다.", value: 0 },
      { title: "필수 체크는 해둔다", description: "일정과 준비물 정도는 미리 챙긴다.", value: 2 },
      { title: "세부 플랜까지 짠다", description: "페이스, 보급, 회복까지 미리 설계한다.", value: 4 },
    ],
  },
  {
    dimension: "style",
    label: "스타일 표현력",
    prompt: "러닝룩을 고를 때 더 중요한 건?",
    options: [
      { title: "편하면 최고", description: "기능만 괜찮으면 충분하다.", value: 0 },
      { title: "귀여움도 챙김", description: "색 조합과 사진발도 은근 중요하다.", value: 2 },
      { title: "컨셉까지 완벽히", description: "룩의 분위기와 캐릭터성이 러닝의 일부다.", value: 4 },
    ],
  },
  {
    dimension: "style",
    label: "스타일 표현력",
    prompt: "러닝 사진을 남길 때 가장 신경 쓰는 포인트는?",
    options: [
      { title: "굳이 안 남겨도 된다", description: "잘 뛰었으면 그걸로 충분하다.", value: 0 },
      { title: "깔끔하게 한 장 정도", description: "기분 좋은 기록용 사진이면 만족한다.", value: 2 },
      { title: "무드와 컬러까지 중요", description: "러닝의 장면과 분위기도 완성하고 싶다.", value: 4 },
    ],
  },
  {
    dimension: "nature",
    label: "자연/코스 취향",
    prompt: "다음 중 가장 설레는 러닝 코스는?",
    options: [
      { title: "동네 도심 코스", description: "익숙하고 접근성 좋은 길이 최고다.", value: 0 },
      { title: "공원과 강변", description: "풍경도 보고 페이스도 편하게 유지하고 싶다.", value: 2 },
      { title: "산길과 비포장", description: "흙길, 언덕, 자연 냄새가 심장을 뛴다.", value: 4 },
    ],
  },
  {
    dimension: "nature",
    label: "자연/코스 취향",
    prompt: "처음 가는 러닝 코스를 고를 때 더 끌리는 요소는?",
    options: [
      { title: "접근 쉽고 익숙한 동선", description: "헤매지 않고 편하게 달릴 수 있으면 좋다.", value: 0 },
      { title: "풍경 좋은 공원 루프", description: "도심보다 여유로운 뷰가 있으면 더 좋다.", value: 2 },
      { title: "거칠고 새로운 길", description: "자연 속 예측 불가한 코스가 더 설렌다.", value: 4 },
    ],
  },
  {
    dimension: "data",
    label: "기록 분석력",
    prompt: "러닝이 끝난 뒤 앱을 얼마나 들여다보나요?",
    options: [
      { title: "거의 안 본다", description: "끝났으면 끝, 느낌만 기억해도 충분하다.", value: 0 },
      { title: "기본 기록 확인", description: "거리, 페이스, 심박 정도는 본다.", value: 2 },
      { title: "숫자랑 친하다", description: "랩, 케이던스, 구간별 편차까지 확인한다.", value: 4 },
    ],
  },
  {
    dimension: "data",
    label: "기록 분석력",
    prompt: "러닝 컨디션이 좋지 않았던 날엔 무엇부터 보나요?",
    options: [
      { title: "그날 느낌만 기억", description: "몸이 무거웠다면 그걸로 충분하다.", value: 0 },
      { title: "기본 원인 정도 체크", description: "페이스나 심박을 보고 대충 감을 잡는다.", value: 2 },
      { title: "데이터로 원인 추적", description: "랩 변화와 수치 흐름을 보며 이유를 찾는다.", value: 4 },
    ],
  },
  {
    dimension: "consistency",
    label: "루틴 지속력",
    prompt: "러닝 습관을 표현하면 가장 가까운 문장은?",
    options: [
      { title: "삘이 올 때만", description: "마음이 움직일 때 폭발적으로 달린다.", value: 0 },
      { title: "주 2~3회는 지킴", description: "생활 속 루틴으로 어느 정도 자리 잡았다.", value: 2 },
      { title: "거의 생활 그 자체", description: "날씨와 일정이 바뀌어도 달릴 길을 찾는다.", value: 4 },
    ],
  },
  {
    dimension: "consistency",
    label: "루틴 지속력",
    prompt: "바쁜 주간에도 러닝을 챙기는 방식은 어떤가요?",
    options: [
      { title: "못 뛰면 다음을 기약", description: "일정이 무너지면 쉬어가는 편이다.", value: 0 },
      { title: "짧게라도 맞춘다", description: "완벽하지 않아도 최소한의 리듬은 지킨다.", value: 2 },
      { title: "어떻게든 시간을 낸다", description: "새벽이든 밤이든 루틴을 살릴 방법을 찾는다.", value: 4 },
    ],
  },
  {
    dimension: "fun",
    label: "즐거움 추구력",
    prompt: "러닝 이후 가장 설레는 마무리는?",
    options: [
      { title: "샤워 후 휴식", description: "조용히 정리하고 회복하는 시간이 좋다.", value: 0 },
      { title: "커피나 브런치", description: "러닝 뒤의 소소한 보상이 행복하다.", value: 2 },
      { title: "이벤트와 수다", description: "모여서 사진 찍고 썰 푸는 게 완성이다.", value: 4 },
    ],
  },
  {
    dimension: "fun",
    label: "즐거움 추구력",
    prompt: "러닝 약속을 잡을 때 가장 먼저 떠오르는 건?",
    options: [
      { title: "무리 없는 운동 자체", description: "몸 상태에 맞춰 편안하게 달리는 게 우선이다.", value: 0 },
      { title: "소소한 보상 한 가지", description: "러닝 뒤 커피나 산책 같은 여운이 좋다.", value: 2 },
      { title: "테마와 추억 만들기", description: "재밌는 컨셉이나 이벤트가 있으면 더 신난다.", value: 4 },
    ],
  },
  {
    dimension: "gear",
    label: "장비 탐험도",
    prompt: "새 장비 소식이 뜨면 어떤가요?",
    options: [
      { title: "지금도 충분해", description: "있는 것 잘 쓰면 된다.", value: 0 },
      { title: "괜찮으면 하나쯤", description: "정말 필요해 보이면 천천히 들인다.", value: 2 },
      { title: "바로 검색 시작", description: "신발, 조끼, 폴딩컵까지 비교표를 펼친다.", value: 4 },
    ],
  },
  {
    dimension: "gear",
    label: "장비 탐험도",
    prompt: "러닝 전에 챙기는 장비 루틴은 어느 쪽에 가깝나요?",
    options: [
      { title: "최소한만 챙긴다", description: "필수만 있으면 바로 나갈 수 있다.", value: 0 },
      { title: "상황에 따라 골라 쓴다", description: "날씨나 거리 보고 적당히 맞춰본다.", value: 2 },
      { title: "세팅 자체가 즐겁다", description: "신발, 양말, 보틀, 액세서리 조합까지 점검한다.", value: 4 },
    ],
  },
  {
    dimension: "speed",
    label: "속도 지향성",
    prompt: "러닝할 때 가장 끌리는 페이스 감각은?",
    options: [
      { title: "대화 가능한 여유", description: "오래 달릴 수 있는 편안함이 좋다.", value: 0 },
      { title: "조금은 숨차게", description: "성취감이 느껴질 만큼은 밀어붙이고 싶다.", value: 2 },
      { title: "심장을 두드리게", description: "스피드 훈련과 짜릿함이 러닝의 맛이다.", value: 4 },
    ],
  },
  {
    dimension: "speed",
    label: "속도 지향성",
    prompt: "컨디션이 좋은 날, 페이스를 어떻게 가져가고 싶나요?",
    options: [
      { title: "끝까지 안정적으로", description: "무리 없이 기분 좋은 흐름을 유지하고 싶다.", value: 0 },
      { title: "중간엔 조금 밀어본다", description: "가벼운 자극으로 성취감을 챙기고 싶다.", value: 2 },
      { title: "오늘은 기록 욕심", description: "확실하게 끌어올리는 세션이 가장 짜릿하다.", value: 4 },
    ],
  },
];

const runnerTypes = [
  {
    id: "trail",
    name: "트레일런형",
    emoji: "⛰️",
    tagline: "흙길이 보여야 심장이 뛰는 산길 개척자",
    summary: "비포장과 오르막을 보면 오히려 안정감을 느끼는 자연 친화형 러너.",
    strengths: ["코스 적응력", "오르막 끈기", "새로운 길 개척력"],
    caution: "도전 욕심이 커질수록 회복 루틴도 같이 챙겨야 해요.",
    mission: "이번 달 한 번은 익숙한 도로 대신 새로운 숲길 코스를 탐험해보세요.",
    tags: ["자연", "도전", "탐험"],
    profile: { social: 2, challenge: 4, plan: 2, style: 1, nature: 4, data: 1, consistency: 3, fun: 2, gear: 3, speed: 2 },
  },
  {
    id: "fun",
    name: "펀런형",
    emoji: "🎉",
    tagline: "기록보다 분위기와 에너지를 사랑하는 무드 메이커",
    summary: "함께 달리고 웃고 사진 남기는 순간이 러닝의 핵심인 즐거움 수집형.",
    strengths: ["분위기 메이킹", "참여 유도력", "가벼운 지속성"],
    caution: "재미 중심도 좋지만 몸 상태 체크 없이 달리면 페이스가 들쑥날쑥할 수 있어요.",
    mission: "친구를 한 명 초대해서 테마가 있는 펀런 코스를 만들어보세요.",
    tags: ["커뮤니티", "이벤트", "즐거움"],
    profile: { social: 4, challenge: 1, plan: 1, style: 3, nature: 2, data: 0, consistency: 1, fun: 4, gear: 1, speed: 1 },
  },
  {
    id: "marathon",
    name: "마라토너형",
    emoji: "🏁",
    tagline: "긴 호흡과 목표 관리에 강한 정석 완주러",
    summary: "거리와 시즌 계획을 체계적으로 쌓아가며 성취를 만드는 정통파 러너.",
    strengths: ["장기 계획", "지구력", "페이스 분배"],
    caution: "계획이 흔들리는 날에도 스스로를 너무 몰아붙이지 않는 유연함이 필요해요.",
    mission: "다음 목표 레이스까지의 미니 훈련 달력을 한 번 정리해보세요.",
    tags: ["완주", "루틴", "성장"],
    profile: { social: 1, challenge: 4, plan: 4, style: 1, nature: 1, data: 4, consistency: 4, fun: 1, gear: 2, speed: 3 },
  },
  {
    id: "sherpa",
    name: "셰르파형",
    emoji: "🧭",
    tagline: "페이스보다 팀 전체의 완주를 먼저 챙기는 길잡이",
    summary: "처음 뛰는 사람을 챙기고 물과 보급, 동선까지 살피는 든든한 지원형.",
    strengths: ["배려", "상황 파악", "팀 안정감"],
    caution: "남을 챙기느라 내 컨디션을 놓치지 않도록 스스로의 피로도도 봐야 해요.",
    mission: "다음 모임에서 초보 러너 한 명의 버디가 되어보세요.",
    tags: ["리드", "배려", "완주 지원"],
    profile: { social: 4, challenge: 3, plan: 3, style: 1, nature: 3, data: 1, consistency: 3, fun: 3, gear: 2, speed: 1 },
  },
  {
    id: "iron",
    name: "철인형",
    emoji: "🦾",
    tagline: "힘든 훈련일수록 눈빛이 반짝이는 강철 멘탈",
    summary: "쉽지 않은 세션을 해냈을 때 가장 큰 만족을 느끼는 하드코어 도전형.",
    strengths: ["강한 추진력", "훈련 내구성", "집중력"],
    caution: "몸이 보내는 경고를 무시하고 버티는 습관은 장기전에서 손해예요.",
    mission: "고강도 훈련 다음 날은 의도적으로 회복 루틴을 더 크게 넣어보세요.",
    tags: ["고강도", "멘탈", "도전"],
    profile: { social: 1, challenge: 4, plan: 4, style: 1, nature: 2, data: 3, consistency: 4, fun: 0, gear: 3, speed: 4 },
  },
  {
    id: "cosplay",
    name: "코스프레형",
    emoji: "🎭",
    tagline: "러닝에도 세계관이 있어야 직성이 풀리는 컨셉 장인",
    summary: "대회나 펀런에서 룩과 캐릭터를 설정해 현장을 더 특별하게 만드는 연출형.",
    strengths: ["개성 표현", "현장 장악력", "콘텐츠 감각"],
    caution: "컨셉에 몰입한 나머지 기능성과 컨디션 관리는 놓치지 마세요.",
    mission: "다음 러닝에는 작은 컬러 테마 하나만 정해서 룩을 맞춰보세요.",
    tags: ["스타일", "콘셉트", "사진"],
    profile: { social: 4, challenge: 1, plan: 2, style: 4, nature: 1, data: 1, consistency: 2, fun: 4, gear: 3, speed: 1 },
  },
  {
    id: "dawn",
    name: "새벽출근형",
    emoji: "🌅",
    tagline: "모두가 자는 사이 이미 하루를 완성한 조용한 실천가",
    summary: "아침 공기와 고요함을 사랑하며 하루 루틴에 러닝을 단단히 고정한 타입.",
    strengths: ["생활 루틴화", "집중력", "시간 관리"],
    caution: "수면 부족이 쌓이지 않도록 달리기 전날 리듬을 함께 조절하세요.",
    mission: "새벽 러닝 전후 루틴을 15분 단위로 다듬어 더 편하게 만들어보세요.",
    tags: ["아침", "루틴", "실천"],
    profile: { social: 0, challenge: 2, plan: 4, style: 1, nature: 1, data: 3, consistency: 4, fun: 1, gear: 1, speed: 2 },
  },
  {
    id: "night",
    name: "야간질주형",
    emoji: "🌙",
    tagline: "도시의 불빛이 켜질 때 비로소 페이스가 살아나는 타입",
    summary: "밤 공기와 조용한 도로, 네온빛 풍경을 배경으로 리듬을 찾는 러너.",
    strengths: ["집중 몰입", "야간 감성", "상쾌한 속도감"],
    caution: "야간 코스는 시야와 안전 장비를 먼저 챙기는 습관이 중요해요.",
    mission: "반사 포인트를 더한 야간 러닝 셋업을 점검해보세요.",
    tags: ["야간", "도시", "리듬"],
    profile: { social: 1, challenge: 3, plan: 1, style: 3, nature: 0, data: 2, consistency: 2, fun: 2, gear: 2, speed: 3 },
  },
  {
    id: "data",
    name: "기록분석형",
    emoji: "📈",
    tagline: "오늘의 감각을 숫자로 번역해내는 러닝 데이터 전문가",
    summary: "랩과 케이던스, 심박 곡선까지 살피며 성장의 근거를 찾는 분석가형.",
    strengths: ["패턴 발견", "셀프 피드백", "효율 개선"],
    caution: "숫자가 흔들리는 날에도 러닝의 감정적 만족을 완전히 놓치진 마세요.",
    mission: "최근 4주 기록을 한 번 비교해 가장 좋아진 포인트를 찾아보세요.",
    tags: ["데이터", "분석", "정리"],
    profile: { social: 1, challenge: 3, plan: 4, style: 0, nature: 1, data: 4, consistency: 3, fun: 1, gear: 3, speed: 3 },
  },
  {
    id: "cafe",
    name: "카페완주형",
    emoji: "☕",
    tagline: "러닝 후 따뜻한 음료 한 잔까지가 진짜 완주인 타입",
    summary: "가볍게 달리고 좋은 공간에서 여운을 즐기는 브런치 친화형 러너.",
    strengths: ["균형 감각", "소소한 행복 찾기", "기분 전환력"],
    caution: "러닝이 너무 보상 중심이 되면 페이스 향상이 더뎌질 수 있어요.",
    mission: "달리기 좋은 카페 연결 코스를 하나 만들어 저장해보세요.",
    tags: ["브런치", "무드", "여유"],
    profile: { social: 3, challenge: 1, plan: 1, style: 3, nature: 1, data: 0, consistency: 2, fun: 4, gear: 1, speed: 0 },
  },
  {
    id: "gear",
    name: "장비탐험형",
    emoji: "🎒",
    tagline: "러닝의 즐거움은 이미 신발 박스를 여는 순간부터 시작된다",
    summary: "신발과 조끼, 양말, 보틀까지 비교해 최적의 조합을 찾는 장비 애호가.",
    strengths: ["정보 수집", "장비 최적화", "실전 준비성"],
    caution: "장비가 준비의 전부가 되지 않게 실제 러닝 시간도 균형 있게 확보하세요.",
    mission: "현재 장비 로테이션을 적고, 정말 자주 쓰는 것만 남겨보세요.",
    tags: ["신발", "비교", "준비"],
    profile: { social: 2, challenge: 2, plan: 3, style: 2, nature: 2, data: 3, consistency: 2, fun: 2, gear: 4, speed: 2 },
  },
  {
    id: "buddy",
    name: "버디메이커형",
    emoji: "🤝",
    tagline: "누구와 뛰어도 금세 분위기를 편하게 만드는 친화력 만렙",
    summary: "함께 뛰는 사람의 호흡을 맞추고 대화를 자연스럽게 이어가는 연결형 러너.",
    strengths: ["친화력", "페이스 배려", "모임 지속성"],
    caution: "상대에 맞추느라 본인의 훈련 목적이 흐려질 때는 개인 러닝도 챙겨보세요.",
    mission: "최근 같이 뛰고 싶은 사람 두 명에게 러닝 약속을 보내보세요.",
    tags: ["관계", "버디", "친화력"],
    profile: { social: 4, challenge: 2, plan: 2, style: 2, nature: 2, data: 1, consistency: 2, fun: 4, gear: 1, speed: 1 },
  },
  {
    id: "badge",
    name: "대회수집형",
    emoji: "🏅",
    tagline: "캘린더에 대회 일정이 채워질수록 행복해지는 레이스 헌터",
    summary: "참가 메달과 배번, 현장 에너지까지 통째로 좋아하는 이벤트 완주형.",
    strengths: ["동기 부여", "현장 적응", "목표 생성력"],
    caution: "대회 일정이 많아질수록 회복과 비시즌 훈련도 함께 설계해야 해요.",
    mission: "이번 시즌 대회를 중요도 순으로 다시 정리해보세요.",
    tags: ["레이스", "메달", "이벤트"],
    profile: { social: 3, challenge: 4, plan: 3, style: 2, nature: 1, data: 2, consistency: 3, fun: 3, gear: 2, speed: 3 },
  },
  {
    id: "photo",
    name: "사진맛집형",
    emoji: "📸",
    tagline: "예쁜 빛과 배경을 만나면 러닝 페이스보다 각도가 먼저 떠오른다",
    summary: "러닝 코스의 풍경과 룩, 순간의 분위기를 사진으로 남기는 감성 기록형.",
    strengths: ["시각 감각", "콘텐츠 제작", "코스 발굴"],
    caution: "멈춤이 잦은 날에는 몸이 식지 않도록 가벼운 리듬을 유지해보세요.",
    mission: "이번 주엔 해가 좋은 시간대에 러닝 포토 스팟 한 곳을 찾아보세요.",
    tags: ["사진", "감성", "풍경"],
    profile: { social: 3, challenge: 1, plan: 1, style: 4, nature: 2, data: 0, consistency: 1, fun: 4, gear: 2, speed: 0 },
  },
  {
    id: "recovery",
    name: "회복중시형",
    emoji: "🫧",
    tagline: "잘 쉬는 것도 러닝 실력이라는 걸 아는 균형형 러너",
    summary: "스트레칭, 수면, 컨디션 회복을 러닝만큼 중요하게 보는 지속 가능형.",
    strengths: ["몸 상태 감지", "무리 방지", "장기 지속력"],
    caution: "회복에 집중하는 만큼 가벼운 도전 과제도 함께 두면 재미가 살아나요.",
    mission: "가장 피곤했던 러닝 다음 날 회복 루틴을 메모로 남겨보세요.",
    tags: ["회복", "밸런스", "지속"],
    profile: { social: 1, challenge: 0, plan: 2, style: 2, nature: 1, data: 1, consistency: 2, fun: 2, gear: 1, speed: 0 },
  },
  {
    id: "uphill",
    name: "오르막헌터형",
    emoji: "🧗",
    tagline: "언덕이 보이면 자동으로 승부욕이 켜지는 상승형 러너",
    summary: "고도와 오르막 구간을 힘든 코스가 아니라 기회로 받아들이는 타입.",
    strengths: ["근지구력", "도전 정신", "상승 집중력"],
    caution: "지속적인 오르막 자극은 피로가 누적되기 쉬워 하체 회복을 챙겨야 해요.",
    mission: "자주 뛰는 코스에서 언덕 한 구간을 정해 성장 로그를 남겨보세요.",
    tags: ["언덕", "근성", "상승"],
    profile: { social: 1, challenge: 4, plan: 2, style: 1, nature: 4, data: 1, consistency: 3, fun: 1, gear: 3, speed: 2 },
  },
  {
    id: "downhill",
    name: "다운힐요정형",
    emoji: "🍃",
    tagline: "리듬감 있게 툭툭 내려가는 순간이 가장 자유로운 타입",
    summary: "경쾌한 탄력과 유연한 감각으로 흐름을 즐기며 달리는 감각파 러너.",
    strengths: ["리듬감", "민첩성", "코스 감각"],
    caution: "몸이 가벼운 날일수록 착지 컨트롤을 잊지 않는 것이 중요해요.",
    mission: "지면 감각이 좋은 신발과 자세 조합을 기록해보세요.",
    tags: ["리듬", "탄력", "감각"],
    profile: { social: 2, challenge: 3, plan: 1, style: 2, nature: 4, data: 1, consistency: 2, fun: 3, gear: 2, speed: 3 },
  },
  {
    id: "routine",
    name: "꾸준루틴형",
    emoji: "📅",
    tagline: "특별한 날보다 평범한 반복에 강한 생활 체력 장인",
    summary: "화려한 이벤트 없이도 묵묵히 러닝을 이어가며 몸을 만드는 루틴형.",
    strengths: ["안정성", "장기 누적", "생활화"],
    caution: "같은 흐름이 길어지면 동기 저하가 올 수 있으니 작은 변주를 섞어보세요.",
    mission: "다음 주 루틴에 새로운 워밍업 하나만 추가해보세요.",
    tags: ["꾸준함", "생활화", "안정"],
    profile: { social: 1, challenge: 2, plan: 4, style: 1, nature: 1, data: 2, consistency: 4, fun: 1, gear: 1, speed: 1 },
  },
  {
    id: "flash",
    name: "번개모임형",
    emoji: "⚡",
    tagline: "오늘 뛰자 한마디에 바로 집 밖으로 나가는 즉흥 에너지형",
    summary: "갑작스러운 제안과 즉석 모임에서 오히려 추진력이 살아나는 러너.",
    strengths: ["순간 추진력", "참여 속도", "모임 활력"],
    caution: "즉흥성이 커질수록 준비운동과 회복이 빠지지 않게 체크하세요.",
    mission: "이번 주 한 번은 즉흥 러닝 대신 준비된 번개를 직접 열어보세요.",
    tags: ["즉흥", "에너지", "모임"],
    profile: { social: 4, challenge: 2, plan: 0, style: 2, nature: 1, data: 0, consistency: 1, fun: 4, gear: 1, speed: 2 },
  },
  {
    id: "travel",
    name: "여행러너형",
    emoji: "✈️",
    tagline: "처음 가는 도시를 러닝으로 기억하는 코스 수집가",
    summary: "여행지의 아침 공기와 새로운 길을 달리며 장소를 몸으로 기록하는 타입.",
    strengths: ["적응력", "호기심", "코스 발견력"],
    caution: "낯선 환경에서는 욕심보다 안전과 컨디션 확인을 먼저 챙기세요.",
    mission: "가고 싶은 도시의 러닝 코스를 미리 저장해보세요.",
    tags: ["여행", "호기심", "새로움"],
    profile: { social: 2, challenge: 2, plan: 2, style: 3, nature: 3, data: 1, consistency: 2, fun: 4, gear: 2, speed: 2 },
  },
  {
    id: "city",
    name: "도시탐험형",
    emoji: "🗺️",
    tagline: "골목과 다리, 강변과 야경을 이어 달리는 시티 크루저",
    summary: "도시의 리듬 속에서 새로운 동선과 풍경을 즐기는 길 찾기형 러너.",
    strengths: ["코스 응용력", "관찰력", "지루함 방지"],
    caution: "신호와 보행 흐름이 있는 구간은 페이스보다 주의를 우선하세요.",
    mission: "평소 지나치던 동네를 연결한 새로운 루프 코스를 만들어보세요.",
    tags: ["도심", "탐험", "루프"],
    profile: { social: 2, challenge: 2, plan: 1, style: 3, nature: 0, data: 1, consistency: 2, fun: 3, gear: 1, speed: 1 },
  },
  {
    id: "healing",
    name: "산책러너형",
    emoji: "🌼",
    tagline: "숨이 차기보다 마음이 풀리는 러닝을 사랑하는 힐링파",
    summary: "가볍게 뛰고 걸으며 기분과 몸의 긴장을 풀어내는 회복 감성형.",
    strengths: ["심리적 회복", "부담 없는 시작", "자연스러운 지속"],
    caution: "편안함이 커질수록 너무 같은 강도만 반복되지 않게 작은 자극도 주세요.",
    mission: "좋아하는 노래 한 곡 길이만큼만 가볍게 조깅해보세요.",
    tags: ["힐링", "가벼움", "여유"],
    profile: { social: 1, challenge: 0, plan: 0, style: 2, nature: 2, data: 0, consistency: 1, fun: 3, gear: 0, speed: 0 },
  },
  {
    id: "interval",
    name: "인터벌광인형",
    emoji: "🌀",
    tagline: "짧고 강한 세션에서 짜릿함을 느끼는 스피드 실험가",
    summary: "호흡이 차오르는 구간 훈련에서 오히려 집중이 맑아지는 속도 지향형.",
    strengths: ["가속 능력", "훈련 집중", "자극 대응"],
    caution: "강도 높은 날과 쉬는 날의 대비가 분명해야 부상 없이 오래 가요.",
    mission: "다음 인터벌 전후로 워밍업과 쿨다운 시간을 기록해보세요.",
    tags: ["스피드", "훈련", "자극"],
    profile: { social: 1, challenge: 4, plan: 3, style: 1, nature: 0, data: 3, consistency: 3, fun: 1, gear: 2, speed: 4 },
  },
  {
    id: "gel",
    name: "젤큐레이터형",
    emoji: "🍬",
    tagline: "보급도 취향이라는 걸 누구보다 진지하게 아는 타입",
    summary: "젤과 음료, 보급 타이밍을 연구하며 레이스 경험 전체를 설계하는 준비형.",
    strengths: ["보급 전략", "세부 준비", "실전 안정감"],
    caution: "준비가 완벽해도 몸 반응은 달라질 수 있으니 실전 테스트를 병행하세요.",
    mission: "훈련에서 사용할 보급 조합을 한 번 실제로 점검해보세요.",
    tags: ["보급", "전략", "세팅"],
    profile: { social: 2, challenge: 2, plan: 3, style: 2, nature: 1, data: 2, consistency: 2, fun: 3, gear: 4, speed: 2 },
  },
  {
    id: "captain",
    name: "러닝클럽반장형",
    emoji: "📣",
    tagline: "모임 일정, 공지, 분위기까지 자연스럽게 굴리는 중심축",
    summary: "사람을 모으고 흐름을 정리하며 러닝 커뮤니티를 굴러가게 하는 운영형.",
    strengths: ["조율력", "책임감", "커뮤니티 지속성"],
    caution: "항상 운영 모드가 되면 본인만의 자유로운 러닝 시간이 줄어들 수 있어요.",
    mission: "다음 모임에서는 나를 위한 개인 러닝 시간도 따로 확보해보세요.",
    tags: ["운영", "리더십", "커뮤니티"],
    profile: { social: 4, challenge: 3, plan: 3, style: 2, nature: 1, data: 1, consistency: 3, fun: 4, gear: 2, speed: 2 },
  },
  {
    id: "planner",
    name: "플랜마스터형",
    emoji: "🗂️",
    tagline: "계획이 탄탄할수록 러닝도 더 가볍게 느껴지는 설계자",
    summary: "운동, 식사, 회복, 대회 일정까지 구조화하며 안정적으로 성장하는 타입.",
    strengths: ["설계력", "실행력", "변수 관리"],
    caution: "완벽한 계획보다 실제로 지킬 수 있는 리듬이 더 중요하다는 걸 기억하세요.",
    mission: "이번 달 러닝 계획 중 꼭 필요한 것과 덜 중요한 것을 구분해보세요.",
    tags: ["계획", "정리", "실행"],
    profile: { social: 1, challenge: 3, plan: 4, style: 1, nature: 1, data: 3, consistency: 4, fun: 1, gear: 2, speed: 2 },
  },
  {
    id: "playlist",
    name: "감성플리형",
    emoji: "🎧",
    tagline: "플레이리스트 한 곡 한 곡에 러닝의 장면을 입히는 타입",
    summary: "노래와 분위기에 따라 페이스가 달라지는 감정 몰입형 러너.",
    strengths: ["몰입감", "기분 전환", "리듬 유지"],
    caution: "무드에만 기대면 컨디션 조절이 흐려질 수 있으니 몸 감각도 함께 체크하세요.",
    mission: "목적별 러닝 플레이리스트를 세 개로 나눠 저장해보세요.",
    tags: ["음악", "감성", "몰입"],
    profile: { social: 1, challenge: 1, plan: 1, style: 3, nature: 2, data: 0, consistency: 2, fun: 3, gear: 1, speed: 1 },
  },
  {
    id: "weather",
    name: "사계절불도저형",
    emoji: "🌦️",
    tagline: "날씨는 변수일 뿐, 러닝은 멈추지 않는 꾸준함의 화신",
    summary: "비, 바람, 추위에도 방법을 찾아 루틴을 이어가는 시즌 내구형 러너.",
    strengths: ["환경 적응력", "의지력", "꾸준한 누적"],
    caution: "강한 의지 덕분에 악천후를 과소평가하기 쉬우니 안전 기준은 명확히 세우세요.",
    mission: "계절별 러닝 체크리스트를 한 장으로 정리해두세요.",
    tags: ["사계절", "적응", "꾸준함"],
    profile: { social: 1, challenge: 4, plan: 3, style: 1, nature: 3, data: 2, consistency: 4, fun: 1, gear: 3, speed: 2 },
  },
  {
    id: "goods",
    name: "굿즈사냥형",
    emoji: "🛍️",
    tagline: "배번보다 먼저 굿즈 구성을 확인하는 러닝 컬렉터",
    summary: "티셔츠, 메달, 스티커, 한정판 아이템까지 러닝의 추억을 모으는 타입.",
    strengths: ["동기 생성", "행사 포착력", "추억 수집"],
    caution: "겉모습의 즐거움이 커도 실제 훈련 흐름은 별도로 관리해두면 좋아요.",
    mission: "가장 애정하는 러닝 굿즈와 연결된 추억을 한 줄로 적어보세요.",
    tags: ["굿즈", "추억", "행사"],
    profile: { social: 3, challenge: 2, plan: 2, style: 4, nature: 1, data: 1, consistency: 2, fun: 4, gear: 3, speed: 1 },
  },
  {
    id: "mindful",
    name: "숨결수집형",
    emoji: "🍵",
    tagline: "기록보다 호흡과 감각의 흐름을 더 섬세하게 기억하는 타입",
    summary: "달리는 동안의 몸 감각과 마음 변화를 차분히 관찰하는 마인드풀 러너.",
    strengths: ["몸 감각 인식", "심리 안정", "자기 이해"],
    caution: "느낌이 좋아도 기본적인 강도 기록은 남겨두면 성장에 더 도움이 돼요.",
    mission: "다음 러닝 뒤 숫자 대신 오늘의 감각 세 단어를 적어보세요.",
    tags: ["호흡", "마음", "감각"],
    profile: { social: 0, challenge: 1, plan: 1, style: 2, nature: 3, data: 0, consistency: 3, fun: 2, gear: 0, speed: 0 },
  },
];

const state = {
  currentQuestionIndex: 0,
  answers: Array(questions.length).fill(null),
  activeResultId: null,
};

const elements = {};
const typeScoreStats = buildTypeScoreStats();

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  renderTypeGrid();
  renderQuestion();
  bindEvents();
});

function cacheElements() {
  elements.typeGrid = document.getElementById("type-grid");
  elements.questionCounter = document.getElementById("question-counter");
  elements.questionTitle = document.getElementById("question-title");
  elements.dimensionLabel = document.getElementById("dimension-label");
  elements.progressBar = document.getElementById("progress-bar");
  elements.choiceList = document.getElementById("choice-list");
  elements.previousButton = document.getElementById("previous-button");
  elements.nextButton = document.getElementById("next-button");
  elements.resultPanel = document.getElementById("result-panel");
  elements.resultMain = document.getElementById("result-main");
  elements.topMatches = document.getElementById("top-matches");
  elements.shareCopy = document.getElementById("share-copy");
  elements.shareButton = document.getElementById("share-button");
  elements.shareStatus = document.getElementById("share-status");
  elements.restartButton = document.getElementById("restart-button");
  elements.startButton = document.getElementById("start-quiz-button");
}

function bindEvents() {
  elements.choiceList.addEventListener("click", onChoiceClick);
  elements.previousButton.addEventListener("click", goToPreviousQuestion);
  elements.nextButton.addEventListener("click", goToNextQuestion);
  elements.restartButton.addEventListener("click", restartQuiz);
  elements.shareButton.addEventListener("click", shareResult);
  elements.startButton.addEventListener("click", () => {
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function onChoiceClick(event) {
  const button = event.target.closest(".choice-card");

  if (!button) {
    return;
  }

  const questionIndex = Number(button.dataset.questionIndex);
  const value = Number(button.dataset.value);

  state.answers[questionIndex] = value;
  renderQuestion();
}

function goToPreviousQuestion() {
  if (state.currentQuestionIndex === 0) {
    return;
  }

  state.currentQuestionIndex -= 1;
  renderQuestion();
}

function goToNextQuestion() {
  if (state.answers[state.currentQuestionIndex] === null) {
    return;
  }

  if (state.currentQuestionIndex === questions.length - 1) {
    showResults();
    return;
  }

  state.currentQuestionIndex += 1;
  renderQuestion();
}

function renderQuestion() {
  const question = questions[state.currentQuestionIndex];
  const selectedValue = state.answers[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100;

  elements.questionCounter.textContent = `${state.currentQuestionIndex + 1} / ${questions.length}`;
  elements.questionTitle.textContent = question.prompt;
  elements.dimensionLabel.textContent = question.label;
  elements.progressBar.style.width = `${progress}%`;
  elements.previousButton.disabled = state.currentQuestionIndex === 0;
  elements.nextButton.disabled = selectedValue === null;
  elements.nextButton.textContent =
    state.currentQuestionIndex === questions.length - 1 ? "결과 보기" : "다음 질문";

  elements.choiceList.innerHTML = question.options
    .map((option) => {
      const isSelected = selectedValue === option.value;
      return `
        <button
          class="choice-card ${isSelected ? "is-selected" : ""}"
          type="button"
          data-question-index="${state.currentQuestionIndex}"
          data-value="${option.value}"
        >
          <strong>${option.title}</strong>
          <span>${option.description}</span>
        </button>
      `;
    })
    .join("");
}

function renderTypeGrid() {
  elements.typeGrid.innerHTML = runnerTypes
    .map((type) => {
      const highlighted = type.id === state.activeResultId ? "type-card--highlight" : "";

      return `
        <article class="type-card ${highlighted}">
          <div class="type-card__top">
            <div class="type-card__emoji">${type.emoji}</div>
            <span class="tag">${type.name}</span>
          </div>
          <h3>${type.name}</h3>
          <p class="type-card__tagline">${type.tagline}</p>
          <p>${type.summary}</p>
          <div class="tag-row">
            ${type.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function showResults() {
  const profile = buildProfile(state.answers);

  const matches = runnerTypes
    .map((type) => {
      const rawScore = scoreQuizAnswers(state.answers, type.profile);
      const stats = typeScoreStats.get(type.id);
      const calibratedScore = (rawScore - stats.mean) / stats.std;
      return {
        ...type,
        rawScore,
        calibratedScore,
        percent: Math.round((rawScore / (questions.length * 4)) * 100),
      };
    })
    .sort(
      (left, right) =>
        right.calibratedScore - left.calibratedScore || right.rawScore - left.rawScore
    );

  const topCandidates = matches.filter(
    (match) => Math.abs(match.calibratedScore - matches[0].calibratedScore) < 1e-9
  );
  const topMatch = pickTopMatch(topCandidates, state.answers);
  const remainingMatches = matches.filter((match) => match.id !== topMatch.id);
  const visibleMatches = [topMatch, ...remainingMatches].slice(0, 3);
  const compatibility = getCompatibilitySummary(topMatch);
  state.activeResultId = topMatch.id;
  renderTypeGrid();
  renderTopMatch(topMatch, profile, compatibility);
  renderTopMatches(visibleMatches);

  const shareText = `내 RunBTI는 ${topMatch.name} ${topMatch.emoji}!\n${topMatch.tagline}\nTop 매칭 ${topMatch.percent}% · ${window.location.href}`;
  elements.shareCopy.textContent = shareText;
  elements.shareStatus.textContent = "";
  elements.resultPanel.classList.remove("hidden");
  elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTopMatch(match, profile, compatibility) {
  const profileHighlights = describeProfile(profile);

  elements.resultMain.innerHTML = `
    <article class="result-card">
      <div class="result-card__head">
        <div class="result-card__emoji">${match.emoji}</div>
        <div class="result-card__score">매칭률 ${match.percent}%</div>
      </div>
      <h3>${match.name}</h3>
      <p class="result-card__tagline">${match.tagline}</p>
      <div class="result-body">
        <p>${match.summary}</p>
        <div class="result-section">
          <h4>당신의 러닝 키워드</h4>
          <div class="profile-row">
            ${profileHighlights.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </div>
        <div class="result-section">
          <h4>이 유형의 강점</h4>
          <ul class="bullet-list">
            ${match.strengths.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="result-section">
          <h4>천상의 짝궁</h4>
          <div class="match-item">
            <div class="match-item__left">
              <span>${compatibility.best.emoji}</span>
              <div>
                <strong>${compatibility.best.name}</strong>
                <div class="type-card__tagline">${compatibility.best.tagline}</div>
              </div>
            </div>
            <span class="match-item__score">찰떡 조합</span>
          </div>
          <p>${compatibility.best.description}</p>
          <div class="tag-row">
            ${compatibility.best.reasons.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </div>
        <div class="result-section">
          <h4>안 맞는 조합</h4>
          <div class="match-item">
            <div class="match-item__left">
              <span>${compatibility.worst.emoji}</span>
              <div>
                <strong>${compatibility.worst.name}</strong>
                <div class="type-card__tagline">${compatibility.worst.tagline}</div>
              </div>
            </div>
            <span class="match-item__score">온도차 주의</span>
          </div>
          <p>${compatibility.worst.description}</p>
          <div class="tag-row">
            ${compatibility.worst.reasons.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </div>
        <div class="result-section">
          <h4>주의 포인트</h4>
          <p>${match.caution}</p>
        </div>
        <div class="result-section">
          <h4>오늘의 추천 미션</h4>
          <p>${match.mission}</p>
        </div>
      </div>
    </article>
  `;
}

function renderTopMatches(matches) {
  elements.topMatches.innerHTML = `
    <div class="match-list">
      ${matches
        .map(
          (match, index) => `
            <div class="match-item">
              <div class="match-item__left">
                <span>${index + 1}위</span>
                <span>${match.emoji}</span>
                <div>
                  <strong>${match.name}</strong>
                  <div class="type-card__tagline">${match.tagline}</div>
                </div>
              </div>
              <span class="match-item__score">${match.percent}%</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function scoreType(profile, typeProfile) {
  return Object.keys(dimensions).reduce((total, dimensionKey) => {
    const answerValue = profile[dimensionKey];
    const typeValue = typeProfile[dimensionKey];
    return total + (4 - Math.abs(answerValue - typeValue));
  }, 0);
}

function scoreQuizAnswers(answers, typeProfile) {
  return questions.reduce((total, question, index) => {
    const answerValue = answers[index] ?? 2;
    const typeValue = typeProfile[question.dimension];
    return total + (4 - Math.abs(answerValue - typeValue));
  }, 0);
}

function buildProfile(answers) {
  const grouped = Object.keys(dimensions).reduce((accumulator, dimensionKey) => {
    accumulator[dimensionKey] = { total: 0, count: 0 };
    return accumulator;
  }, {});

  questions.forEach((question, index) => {
    const value = answers[index] ?? 2;
    grouped[question.dimension].total += value;
    grouped[question.dimension].count += 1;
  });

  return Object.entries(grouped).reduce((profile, [dimensionKey, stats]) => {
    profile[dimensionKey] = stats.count === 0 ? 2 : stats.total / stats.count;
    return profile;
  }, {});
}

function pickTopMatch(candidates, answers) {
  if (candidates.length === 1) {
    return candidates[0];
  }

  const hash = answers.reduce((total, value, index) => {
    const safeValue = value ?? 2;
    return total + safeValue * (index + 3);
  }, 0);

  return candidates[hash % candidates.length];
}

function buildTypeScoreStats() {
  const optionValues = [0, 2, 4];

  return new Map(
    runnerTypes.map((type) => {
      let mean = 0;
      let variance = 0;

      questions.forEach((question) => {
        const typeValue = type.profile[question.dimension];
        const scores = optionValues.map((value) => 4 - Math.abs(value - typeValue));
        const questionMean = scores.reduce((total, score) => total + score, 0) / scores.length;
        const questionVariance =
          scores.reduce((total, score) => total + (score - questionMean) ** 2, 0) /
          scores.length;

        mean += questionMean;
        variance += questionVariance;
      });

      return [type.id, { mean, std: Math.sqrt(variance) || 1 }];
    })
  );
}

function getCompatibilitySummary(baseType) {
  const pairings = runnerTypes
    .filter((type) => type.id !== baseType.id)
    .map((type) => ({
      ...type,
      score: scoreType(baseType.profile, type.profile),
    }))
    .sort((left, right) => right.score - left.score);

  const best = pairings[0];
  const worst = pairings[pairings.length - 1];

  return {
    best: {
      ...best,
      reasons: describeSharedDimensions(baseType.profile, best.profile),
      description: buildCompatibilityDescription(baseType, best, "best"),
    },
    worst: {
      ...worst,
      reasons: describeClashingDimensions(baseType.profile, worst.profile),
      description: buildCompatibilityDescription(baseType, worst, "worst"),
    },
  };
}

function buildCompatibilityDescription(baseType, otherType, mode) {
  if (mode === "best") {
    const reasons = describeSharedDimensions(baseType.profile, otherType.profile);
    return `${reasons[0]}와 ${reasons[1]} 결이 비슷해서 같이 달리면 템포와 취향이 잘 맞아요. 서로 좋아하는 포인트를 바로 공유할 수 있는 조합이에요.`;
  }

  const reasons = describeClashingDimensions(baseType.profile, otherType.profile);
  return `${reasons[0]}와 ${reasons[1]} 온도차가 커서 같이 달릴 때 기대하는 분위기와 목표가 자주 엇갈릴 수 있어요. 같이 뛴다면 페이스와 목적을 먼저 맞추는 게 좋아요.`;
}

function describeSharedDimensions(profileA, profileB) {
  return Object.keys(dimensions)
    .map((key) => ({
      key,
      gap: Math.abs(profileA[key] - profileB[key]),
      average: (profileA[key] + profileB[key]) / 2,
    }))
    .sort((left, right) => left.gap - right.gap || right.average - left.average)
    .slice(0, 2)
    .map(({ key }) => dimensions[key]);
}

function describeClashingDimensions(profileA, profileB) {
  return Object.keys(dimensions)
    .map((key) => ({
      key,
      gap: Math.abs(profileA[key] - profileB[key]),
      average: (profileA[key] + profileB[key]) / 2,
    }))
    .sort((left, right) => right.gap - left.gap || right.average - left.average)
    .slice(0, 2)
    .map(({ key }) => dimensions[key]);
}

function describeProfile(profile) {
  return Object.entries(profile)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)
    .map(([key]) => dimensions[key]);
}

function restartQuiz() {
  state.currentQuestionIndex = 0;
  state.answers = Array(questions.length).fill(null);
  state.activeResultId = null;
  renderQuestion();
  renderTypeGrid();
  elements.resultPanel.classList.add("hidden");
  elements.shareStatus.textContent = "";
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function shareResult() {
  const text = elements.shareCopy.textContent.trim();

  try {
    if (navigator.share) {
      await navigator.share({
        title: "RunBTI 결과",
        text,
      });
      elements.shareStatus.textContent = "공유 창을 열었어요.";
      return;
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      elements.shareStatus.textContent = "결과 문구를 복사했어요.";
      return;
    }

    fallbackCopy(text);
    elements.shareStatus.textContent = "결과 문구를 복사했어요.";
  } catch (error) {
    fallbackCopy(text);
    elements.shareStatus.textContent = "결과 문구를 복사했어요.";
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}
