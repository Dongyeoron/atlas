import {cast,chapters} from './content.js';

// Keep the full-size stage and its gallery independent of the phone edition.
const phoneOverrides={
 bram:{age:26,bio:'로간과는 14년 지기. 낯선 이에게도 선뜻 손을 내밀지만, 마음에 드는 사람 앞에만 서면 잔뜩 어깨에 힘이 들어간다.'},
 marlok:{bio:'두 동생의 안위가 늘 먼저인 아틀라스의 맏 형. 남의 짐은 선뜻 받아들면서도 제 걱정거리는 좀처럼 입 밖에 내지 않는다.'},
 lennox:{quote:'목 안 말라? 들어와서 한 잔 해!'},
 everard:{quote:'반갑습니다, 영애. 실반 영주 가문의 에버라드 몬트로즈라고 합니다.'},
 arthur:{quote:'...',action:'아서가 지그시 쳐다보고 있다'},
 felix:{quote:'하아.. 귀찮아'},
 rogan:{
  portrait:'rogan-profile',art:'마구간 앞에서 투구를 쓰고 서 있는 로간 아틀라스',scene:null,
  bio:'명실상부 피커 왕국 최고의 미남. 아틀라스 삼형제의 막내로, 여성들의 지나친 관심을 피하고자 늘 투구를 쓰고 다닌다.',
  quote:'',action:'여자가 다가오는 것 같자 도망친다'
 }
};
export const phoneCast=cast.map(({extras,...base})=>{
 const person={...base,...phoneOverrides[base.id]};
 return {...person,thumb:person.portrait,gallery:[[person.portrait,person.art]]};
});

export function voiceLine({quote,action},mobile=false){
 const space=mobile?' ':'';
 return [quote&&'“'+space+quote+space+'”',action&&'('+action+')'].filter(Boolean).join(' ');
}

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

export const phoneChapters=[
 {...chapters[0],text:[
  '마법과 몬스터가 존재하는 피커 왕국. 사계절이 뚜렷한 이 반도에는 수도 데미스를 중심으로 여덟 도시가 자리한다.',
  '북쪽 에델의 눈밭에선 뜨거운 온천이 솟고, 남쪽 포르토에는 먼바다를 건너온 배들이 닻을 내린다.']},
 {...chapters[1],text:[
  '데미스강 동쪽에 장이 선다. 중앙 분수광장 북쪽으로는 왕궁이, 북동쪽으로는 귀족 저택가가 보인다. 평민들은 주로 남동쪽에 산다.',
  '광장에서 네 갈래로 뻗은 큰길을 따라 시장이 나뉜다. 성 밖으로 나가면 농경지와 데미스 숲 사이로 민가가 드문드문 보인다.']},
 {...chapters[2],text:[
  '시장 남서쪽 용병 거리의 회색 벽돌집. 말록이 아래층에서 손님을 맞고 호루스는 위층 회계실에서 장부를 쓴다. 호위는 로간의 몫이다.',
  '삼형제를 비롯한 열 명이 이삿짐과 화물을 꾸려 나른다. 가까운 곳에는 말과 마차를, 먼 곳에는 와이번을 쓴다. 위층에는 용병들이 쉬는 방도 있다.']},
 {title:'녹슨 창',roman:'The Rusty Spear',src:'guide/rusty-spear-yard',alt:'녹슨 창 1층의 의뢰 게시판과 접수대, 열린 문 너머 안마당에 세워 둔 마차',text:[
  '아틀라스 이송 총관 옆에 있는 용병 길드. 하루 일거리를 찾는 용병들은 아침이면 아래층 게시판부터 살핀다.',
  '계단을 오르면 일용 용병들이 묵는 방이 나온다. 길드장 레녹스와 치유술사 엘리오도 이곳 위층에 산다.']},
 {title:'졸린 돼지',roman:'The Sleepy Pig',src:'guide/pig',alt:'난롯가 식탁에 빵과 따뜻한 수프가 차려진 식당',text:[
  '북서쪽 식료품 거리의 식당 겸 선술집. 적은 돈으로도 배불리 먹을 수 있어 용병과 짐꾼들이 단골로 드나든다.',
  '주인 헤다는 손이 크고 입담이 걸다. 밥 한 끼 먹으러 왔다가 헤다의 이야기에 붙들려 술잔까지 드는 손님이 많다.']},
 {title:'김 나는 항아리',roman:'The Steaming Pot',src:'guide/bath',alt:'햇살이 드는 석조 욕탕과 물항아리',text:[
  '식료품 거리 안쪽으로 들어가면 처마 위로 하얀 김이 피어오르는 공중목욕탕이 있다.',
  '돌로 쌓은 탕 가장자리에는 물항아리가 놓여 있다. 장을 보고 돌아가는 길에 잠시 짐을 내려놓고 몸을 녹이기 좋은 곳이다.']},
 {title:'피와 가죽',roman:'Blood and Hide',src:'guide/hide',alt:'마물의 뿔과 가죽, 저울이 놓인 발터의 가게',text:[
  '시장 북동쪽 잡화 거리를 지나 동쪽 끝, 약초와 마도구를 파는 가게 사이에 자리한 마물 소재상이다.',
  '무뚝뚝한 주인 발터는 뿔이며 비늘, 가죽 따위를 사들인다. 사냥한 마물을 통째로 가져오면 해체도 맡아 준다.']},
 {title:'금 단추',roman:'The Golden Button',src:'guide/button',alt:'금실로 수놓은 드레스와 고운 옷감이 놓인 의상실',text:[
  '분수광장에서 남동쪽으로 걸으면 부티크와 살롱이 늘어선 거리가 나온다. 금빛 단추가 간판에 걸린 의상실이 금 단추다.',
  '창가에는 금실로 수를 놓은 드레스가, 안쪽 선반에는 빛깔마다 다른 옷감이 층층이 놓여 있다.']},
 {title:'깊은 갱도',roman:'The Deep Mine',src:'guide/smith',alt:'큰 용광로 앞에 망치와 모루가 놓인 대장간',text:[
  '시장 남동쪽 끝, 대장장이 거리에서 유난히 큰 굴뚝이 보이면 드워프 형제의 대장간을 찾은 것이다.',
  '길쭉한 건물 앞쪽에서 주문을 받는다. 그 안쪽에는 커다란 용광로와 묵직한 모루가 있다. 형제들은 주문을 받은 물건만 만든다.']},
 {title:'뒷골목',roman:'The Back Alley',src:'guide/alley',alt:'데미스강 쪽으로 이어지는 좁은 돌길',text:[
  '용병 거리가 꺾이는 모퉁이 안쪽으로 들어가면 남서쪽 강변에 좁은 골목이 나온다. 이곳의 정보상 회색 망토는 오직 쪽지로만 거래한다.',
  '도박장 주사위에서는 은화가 오가고, 불법 경매장 쇠사슬에서는 장물과 노예까지 거래된다.']}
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
