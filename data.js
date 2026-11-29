const titles = [
    "킹덤 오브 헤븐", "패션 오브 크라이스트", "나니아 연대기: 사자, 마녀 그리고 옷장", "반지의 제왕: 반지 원정대", "몬티 파이튼의 성배", "극장판 치이카와: 인어 섬의 비밀", "암살자(들)", "실낙원", "타짜: 벨제붑의 노래", "클레이페이스"
]

const ratings = [
    7.0, 7.5, 7.1, 8.4, 7.8, 7.4, 7.2, 8.0, 6.1, 7.5
]

const years = [
    2005, 2004, 2005, 2001, 1975, 2026, 2026, 2026, 2026, 2026
]

const audiences = [
    0, 0, 0, 0, 0, 2248126, 3374510, 104874, 1999477, 77153
]


// Part B : 영화 객체 10건(Part A와 같은 순서)

const movies = [
    {
        title: "킹덤 오브 헤븐",
        year: 2005,
        date: "2005-05-03",
        rating: 7.0,
        audience: 0,
        poster: "/bwQ4a50Jp0aU1jpoM4m1PbEzo36.jpg",
        type: "mine",
        rank: null,
        overview: "전쟁으로 가족을 잃고 깊은 슬픔에 잠겨있는 프랑스의 젊은 대장장이 발리안에게 부상당한 십자군 기사 고프리가 찾아온다."
    },
    {
        title: "패션 오브 크라이스트",
        year: 2004,
        date: "2004-02-25",
        rating: 7.5,
        audience: 0,
        poster: "/rBM5o2HpmCfDejuIPybI09tkY3V.jpg",
        type: "mine",
        rank: null,
        overview: "유월절 밤, 겟세마니 동산에서 기도하던 예수는 사탄의 유혹을 물리치지만 은전 서른 닢에 매수된 제자 유다의 배신으로 성전 경비병들에게 붙잡힌다."
    },
    {
        title: "나니아 연대기: 사자, 마녀 그리고 옷장",
        year: 2005,
        date: "2005-12-07",
        rating: 7.1,
        audience: 0,
        poster: "/vSY6MgDWD5Ch5I87X8BaxZyydCI.jpg",
        type: "mine",
        rank: null,
        overview: "제2차 세계대전 중의 영국. 공습을 피해 디고리 교수의 시골 별장으로 간 페번시가의 네 남매인 피터, 수잔, 에드먼드, 루시는 마법의 옷장을 통해 신비로운 나라 나니아로 들어선다."
    },
    {
        title: "반지의 제왕: 반지 원정대",
        year: 2001,
        date: "2001-12-18",
        rating: 8.4,
        audience: 0,
        poster: "/r18JdjImbWDRwkbVDIzWoLQqkCo.jpg",
        type: "mine",
        rank: null,
        overview: "호빗이라 불리우는 난장이 종족 중의 한 명인 프로도는 자신의 삼촌에게서 우연히 절대 반지를 물려받게 되고, 마법사 간달프를 통해서 절대반지가 사우론의 손에 들어가면 악의 세력이 세상을 지배하게 된다는 것을 알게 된다."

    },
    {
        title: "몬티 파이튼의 성배",
        year: 1975,
        date: "1975-04-03",
        rating: 7.8,
        audience: 0,
        poster: "/7nTkHjETdGMYK1phHwDbPsrzbYl.jpg",
        type: "mine",
        rank: null,
        overview: "아서왕은 영국 전역을 돌아다니며 자신들을 보좌할 기사들을 모집한다."
    },

    {
        title: "극장판 치이카와: 인어 섬의 비밀",
        year: 2026,
        date: "2026-09-30",
        rating: 7.4,
        audience: 2248126,
        poster: "/5TMyytCI5Pfc9c1eNsljiCdiB05.jpg",
        type: "boxoffice",
        rank: 1,
        overview: "어느 날, 광장에서 쉬고 있던 치이카와와 가르마 앞에 얼굴에 전단지를 붙인 토끼가 나타난다. 그곳엔 \“특별한 섬으로의 초대\”라는 글귀가 적혀 있는데..."
    },
    {
        title: "암살자(들)",
        year: 2026,
        date: "2026-09-23",
        rating: 7.2,
        audience: 3374510,
        poster: "/c55ijsOdntj6P25vDwHLdgsBpmV.jpg",
        type: "boxoffice",
        rank: 2,
        overview: "1974년 8월 15일, 제29회 광복절 경축식. 전 국민이 지켜보는 생중계 현장에서 영부인이 저격당하는 초유의 사태가 발생한다."
    },
    {
        title: "실낙원",
        year: 2026,
        date: "2026-10-21",
        rating: 8.0,
        audience: 104874,
        poster: "/wkm9BQLok7U2KihcCspCa663Qse.jpg",
        type: "boxoffice",
        rank: 3,
        overview: "9년 전 캠핑스쿨 버스 실종 사건으로 아들을 잃은 류소영은 '낙원의 아이들'이라는 AI 프로그램을 통해 어린 시절의 아들과 만나며 하루하루를 버텨낸다."
    },
    {
        title: "타짜: 벨제붑의 노래",
        year: 2026,
        date: "2026-10-23",
        rating: 6.1,
        audience: 1999477,
        poster: "/ueigb5zra1tj6FTK9yhh2P33P9B.jpg",
        type: "boxoffice",
        rank: 4,
        overview: "타고난 끗발로 사람의 마음을 사로잡는 장태영과 천부적인 머리와 노력으로 스스로를 증명하는 박태영. 학창 시절부터 절친한 친구인 두 사람은 온라인 카지노 사업에 뛰어들며 승승장구하고, 사업의 성공이 커질수록 럭키한 장태만 주목받자, 박태의 질투는 조용히 자라난다. 성공의 꼭대기에서 질투는 배신으로 변한다."
    },
    {
        title: "클레이페이스",
        year: 2026,
        date: "2026-10-21",
        rating: 7.5,
        audience: 77153,
        poster: "/LSGpoSAlitss0KOvVakkeUToZo.jpg",
        type: "boxoffice",
        rank: 5,
        overview: "할리우드의 주연 배우로 유명 영화제 수상을 눈 앞에 두며 꿈을 이루기 직전인 ‘맷 헤이건’. 그러나 한 순간의 실수로 범죄 조직의 타겟이 되어 얼굴이 처참하게 훼손되며 그의 빛나던 인생은 하루 아침에 비극으로 뒤바뀐다."
    }];