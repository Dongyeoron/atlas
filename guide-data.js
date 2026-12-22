// The kingdom map is kept free of labels. Points are fractions of the square artwork.
export const cities=[
 ['데미스',0,.527,.487,'왕국 한가운데, 푸른 지붕의 왕궁을 품은 수도.'],
 ['에델',7,.554,.217,'북부 설원 한가운데서 뜨거운 온천수가 솟는다.'],
 ['포르토',8,.503,.826,'남쪽 바다에 닿은 항구. 사랑에 거리낌이 없는 도시다.'],
 ['카란',10,.282,.216,'해안 절벽에 오르면 밤바다 너머로 은하수가 펼쳐진다.'],
 ['베른',12,.24,.654,'밀밭과 해바라기밭이 펼쳐진 곡창 지대. 삼형제의 어머니가 산다.'],
 ['라돈',14,.233,.402,'서쪽 산맥을 따라 갱도가 뻗어 있는 광산 도시.'],
 ['실반',16,.771,.294,'깊은 마법의 숲이 우거져 있다. 야생 와이번이 둥지를 튼다.'],
 ['루체',20,.727,.669,'호숫가 언덕을 따라 라벤더가 피는 온화한 휴양지.']
];

// The April celebration is specified by weeks only, not a fixed pair of dates.
export const months=[
 {days:31,city:'에델',name:'설원 온천제',date:'1월 4일',start:4,info:'눈 쌓인 산을 바라보며 노천온천에 몸을 담그고 에델의 특산주를 맛본다.'},
 {days:28,city:'카란',name:'은하수제',date:'2월 13일',start:13,info:'고원 절벽 위로 은하수가 흐른다. 별빛 아래 청혼하려는 연인들이 모여든다.'},
 {days:31,city:'데미스',name:'대무역 시장',date:'3월 10일~12일',start:10,end:12,info:'사흘 동안 왕국 각지에서 온 상인들이 데미스 시장에 진귀한 물건을 펼쳐 놓는다.'},
 {days:30,city:'실반',name:'마법 벚꽃제',date:'4월 첫째·둘째 주',weeks:2,info:'해가 지면 마법의 숲에서 벚꽃놀이가 시작된다. 야생 와이번이 나타날 수 있으니 조심하자.'},
 {days:31,city:'루체',name:'라벤더 축제',date:'5월 28일',start:28,info:'보랏빛으로 물든 언덕을 따라 걷다 보면 옷자락에도 라벤더 향이 밴다.'},
 {days:30,city:'루체',name:'호수제',date:'6월 10일',start:10,info:'호숫가에 자리를 펴고 도시락을 나눠 먹는다. 물 위에서는 마법사들의 물 마법 공연이 펼쳐진다.'},
 {days:31,city:'포르토',name:'해양 카니발',date:'7월 7일',start:7,info:'항구에는 갓 잡은 해산물로 만든 요리가 가득하다. 옷을 벗고 자유로이 해수욕을 즐기는 해변도 열린다.'},
 {days:31,city:'베른',name:'해바라기제',date:'8월 3일',start:3,info:'들판 가득 해바라기가 피는 날. 풍차 아래로 이어진 꽃길을 따라 베른의 여름을 만끽한다.'},
 {days:30,city:'데미스',name:'무술제',date:'9월 12일',start:12,artAlt:'푸른 깃발이 걸린 데미스 원형 경기장과 관중석',info:'왕국 각지에서 모인 무인들이 실력을 겨룬다. 871년에는 아틀라스 이송 총관의 로간이 우승했다.'},
 {days:31,city:'베른',name:'와인제',date:'10월 14일',start:14,info:'가을을 맞은 베른의 포도밭에서 손님을 맞는다. 잔마다 향이 다른 와인을 맛볼 수 있다.'},
 {days:30},{days:31}
];
export function festivalDay(event,day){
 return event.weeks ? day<=7*event.weeks : day>=event.start&&day<=(event.end??event.start);
}
