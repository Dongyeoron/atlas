// Profile art and gallery originals share the same unaltered source files.
const profiles=[
 {id:'marlok',name:'말록',full:'말록 아틀라스',roman:'Marlok Atlas',role:'이송 총관주',age:30,height:187,symbol:'key',art:'이송 총관 안에서 무표정하게 정면을 바라보는 말록',
  quote:'말씀하시기 어려우시면 천천히 하셔도 됩니다.',
  bio:'두 동생의 안위가 늘 먼저인 아틀라스의 맏이. 남의 짐은 선뜻 받아들면서도 제 걱정거리는 좀처럼 입 밖에 내지 않는다.',
  extras:[['marlok-sit','앉아서 바라보는 말록'],['marlok-smile','활짝 웃는 말록']]},
 {id:'horus',name:'호루스',full:'호루스 아틀라스',roman:'Horus Atlas',role:'이송 총관 회계',age:28,height:186,symbol:'quill',art:'분수광장에서 환하게 웃는 호루스 아틀라스',
  quote:'반가워요~ 뭐 필요한 거 있어요?',
  bio:'눈이 마주치면 장난스럽게 웃는 아틀라스의 둘째. 한참 농담을 주고받고도 장부의 합계는 동전 한 닢까지 정확히 맞춘다.',
  extras:[['horus','장부를 쓰는 호루스'],['horus-hello','인사하는 호루스']]},
 {id:'rogan',name:'로간',full:'로간 아틀라스',roman:'Rogan Atlas',role:'이송 총관 호위',age:26,height:191,symbol:'shield',art:'투구를 잡은 로간 아틀라스',portrait:'rogan-helm',thumb:'rogan-face',scene:'hall',
  quote:'…알겠습니다.',
  bio:'늘 투구를 쓰고 다니는 아틀라스의 막내. 대답은 짧아도 오랜 친구가 장난을 걸면 투구 안에서 풋, 웃음이 샌다.',
  extras:[['rogan-face','로간의 초상'],['rogan','언덕에서 쉬는 로간']]},
 {id:'bram',name:'브램',full:'브램 애쉬',roman:'Bram Ash',role:'귀족 저택 경비',age:28,height:190,symbol:'shield',art:'데미스를 배경으로 두 뺨을 붉힌 브램',
  quote:'제가 모셔다드릴게요! 아, 괜찮으시면요.',
  bio:'로간과는 16년 지기. 낯선 이에게도 선뜻 손을 내밀지만, 마음에 드는 사람 앞에만 서면 잔뜩 어깨에 힘이 들어간다.'},
 {id:'lennox',name:'레녹스',roman:'Lennox',role:'녹슨 창 길드장',age:40,height:188,symbol:'mug',art:'팔짱을 낀 채 웃고 있는 레녹스',
  quote:'목 안 말라? 맥주 한잔하자!',
  bio:'해 질 무렵이면 길드에 돌아온 용병들의 얼굴을 하나하나 살핀다. 다들 무사히 돌아온 날엔 맥주 한 잔에 류트 한 곡이 따라온다.'},
 {id:'elio',name:'엘리오',roman:'Elio',role:'녹슨 창 치유술사',age:21,height:175,symbol:'leaf',art:'숲속에서 살짝 미소 짓는 엘리오',
  quote:'아, 아, 안녕하세요…!!',
  bio:'눈이 마주치면 고개부터 숙이는 치유술사. 한참 만에 고개를 들었을 땐 얼굴 가득 웃음이 번져 있다. 식탁 앞에선 누구보다 씩씩한 대식가다.'},
 {id:'arthur',name:'아서',full:'아서 블레이크',roman:'Arthur Blake',role:'국왕 호위기사',age:27,height:188,symbol:'sword',art:'달빛 아래 검은 제복을 입은 아서 블레이크',
  quote:'제게 물으셨으니, 솔직히 답하겠습니다.',
  bio:'국왕의 곁을 지키는 왕국 유일의 소드마스터. 말수가 적고 빈말을 할 줄 모른다. 그가 건넨 칭찬만큼은 그대로 믿어도 좋다.'},
 {id:'everard',name:'에버라드',full:'에버라드 몬트로즈',roman:'Everard Montrose',role:'실반 공작',age:29,height:188,symbol:'castle',art:'금장 제복을 입고 미소 짓는 에버라드',
  quote:'천천히 걸을까요? 그대의 걸음에 맞추지요.',
  bio:'나직한 목소리로 인사를 건네는 실반의 공작. 손을 내미는 동작 하나에도 예법이 배어 있다. 와이번의 등에 올라서도 그 여유는 여전하다.'},
 {id:'felix',name:'펠릭스',roman:'Felix',role:'이송 총관 궁수',age:27,symbol:'bow',art:'시장 거리에서 회색 후드를 쓰고 화살통을 멘 펠릭스',
  quote:'그래, 뭐. 맘대로 하든가.',
  bio:'회색 후드를 깊게 눌러쓴 라돈 출신 궁수. 늘 졸린 눈으로 하품부터 하지만 아틀라스에서 활을 든 지 벌써 칠 년째다.'}
];
export const cast=profiles.map(p=>{
 const portrait=p.portrait||p.id+'-profile';
 const full=p.full||p.name,art=p.art||full+'의 초상';
 return {...p,full,art,portrait,thumb:p.thumb||portrait,gallery:p.gallery||[[portrait,art],...(p.extras||[])]};
});
export const affiliations=[
 {name:'아틀라스',label:'아틀라스 이송 총관',icon:'wagon',ids:['marlok','horus','rogan','felix']},
 {name:'녹슨 창',label:'용병 길드 녹슨 창',icon:'blades',ids:['lennox','elio']},
 {name:'왕궁',label:'피커 왕궁',icon:'crown',ids:['arthur']},
 {name:'귀족 저택가',label:'귀족 저택가',icon:'estate',ids:['everard','bram']}
];
export const chapters=[
 {title:'피커 왕국',roman:'The Kingdom',icon:'globe',src:'demis-castle',alt:'데미스의 강가에 자리한 피커 왕국의 성과 푸른 깃발이 걸린 성문',
  text:['마법과 몬스터가 존재하는 반도 국가. 사계절이 뚜렷한 이 땅의 중심에는 수도 데미스가 있다.','북쪽 설원의 에델에서 온천이 솟고, 곡창 지대 베른에는 해바라기가 핀다. 해안 도시 포르토와 카란, 광산 도시 라돈, 마법의 숲이 있는 실반과 휴양지 루체까지 모두 여덟 도시가 있다.']},
 {title:'수도 데미스',short:'데미스',roman:'Demis',icon:'castle',src:'market',alt:'시장 좌판과 상점들이 늘어선 데미스 거리',
  text:['데미스 시장의 분수대에서 네 갈래로 길이 뻗는다. 길을 따라 알록달록한 차양이 늘어서고, 시장 너머로 푸른 깃발을 단 성이 보인다.','3월 10일부터 사흘 동안은 대무역시장이 열린다. 9월 12일에는 데미스 무술제가 열린다.']},
 {title:'아틀라스 이송 총관',short:'이송 총관',roman:'Atlas',icon:'wagon',src:'hall',alt:'햇빛이 비치는 이송 총관 1층의 안내 데스크',
  text:['데미스 시장의 용병 거리 동쪽 끝, 회색 벽돌로 지은 2층 건물에서 아틀라스 삼형제가 이삿짐과 화물을 맡는다. 가까운 곳엔 마차와 수레를, 먼 곳엔 와이번을 쓴다.','1층에는 손님을 맞는 안내 데스크가, 2층에는 호루스의 회계실이 있다. 뒷마당 돌담 안쪽에는 마차와 마구간이 보인다.']}
];
// Normalized positions in the 4800 × 3600 city illustration.
export const places=[
 {id:'market',name:'시장',x:.402,y:.615,info:'분수대를 중심으로 네 갈래 길을 따라 가게들이 늘어서 있다. 시장 안 용병 거리 동쪽 끝에는 아틀라스 이송 총관이 있다.'},
 {id:'castle',name:'성',x:.366,y:.251,info:'시장 큰길 끝에 두 탑 사이로 난 성문이 보인다. 높은 돌담 안에는 푸른 지붕을 얹은 성이 서 있고, 높은 탑 위로 파란 깃발이 휘날린다.'},
 {id:'estate',name:'귀족 거주 구역',x:.762,y:.245,info:'성 오른편에는 넓은 정원을 갖춘 저택들이 모여 있다. 낮은 담장과 울타리가 집집마다 다른 모양으로 이어지고, 굽은 길은 작은 분수대 앞에서 만난다.'}
];
