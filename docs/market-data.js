// Anchor points (x,y) and offset nameplates (a,b) on the 1920×1080 market painting.
export const shops = [
  {"id":"bath","x":435,"y":54,"a":515,"b":144,"name":"김 나는 항아리","region":"식료품 거리","kind":"공중목욕탕","body":"식료품 거리 안쪽, 처마 위로 하얀 김이 오르는 공중목욕탕이다. 장을 보고 돌아가는 길에 잠시 짐을 내려놓고 몸을 녹일 수 있다."},
  {"id":"pig","x":988,"y":255,"a":905,"b":182,"name":"졸린 돼지","region":"식료품 거리","kind":"식당 겸 선술집","body":"헤다가 운영하는 식당 겸 선술집. 값이 싸고 양이 푸짐해 용병과 짐꾼들이 즐겨 찾는다. 주인장의 입담에 붙들려 한 잔 더 시키는 이도 많다."},
  {"id":"hide","x":1802,"y":273,"a":1652,"b":205,"name":"피와 가죽","region":"약초·마도구 거리","kind":"마물 소재상","body":"무뚝뚝한 주인 발터가 마물의 가죽과 뿔을 비롯한 각종 소재를 사들인다. 사냥감을 통째로 가져가면 해체도 맡아 준다."},
  {"id":"rust","x":799,"y":563,"a":640,"b":468,"name":"녹슨 창","region":"용병 거리","kind":"용병 길드","body":"길드장 레녹스가 이끄는 용병 길드. 하루 일거리를 찾는 용병들이 의뢰 게시판 앞에 모인다. 2층은 용병들의 숙소이자 레녹스와 엘리오의 집이다."},
  {"id":"atlas","x":902,"y":570,"a":1030,"b":686,"name":"아틀라스 이송 총관","region":"용병 거리","kind":"화물 운송","body":"녹슨 창 옆, 회색 벽돌로 지은 2층 건물이다. 아틀라스 삼형제가 작은 짐부터 이삿짐까지 맡아 나른다. 가까운 곳에는 마차와 수레를, 먼 곳에는 와이번을 쓴다."},
  {"id":"button","x":1137,"y":968,"a":1190,"b":871,"name":"금 단추","region":"부티크·살롱 거리","kind":"부티크","body":"중앙 분수광장에서 남쪽으로 내려가면 금빛 단추 모양의 간판이 보인다. 유리창 너머로 빛깔 고운 옷감과 드레스가 눈길을 끈다."},
  {"id":"smith","x":1766,"y":1011,"a":1654,"b":924,"name":"깊은 갱도","region":"대장장이 거리","kind":"대장간","body":"라돈 출신 드워프 형제가 운영하는 대장간. 길쭉한 건물 뒤로 커다란 굴뚝이 솟아 있다. 값은 비싼 편이며 주문한 물건만 만들어 준다."},
  {"id":"fog","x":376,"y":812,"a":376,"b":812,"name":"뒷골목","region":"남서쪽 강변","kind":"위치 미상","body":"이곳 어딘가에 있습니다."}
];
export const rumors=[
  ['정보상','회색 망토','의뢰도 답장도 오직 쪽지로만 오간다. 망토 속 얼굴을 본 이는 드물다.'],
  ['도박장','주사위','은화 한 닢으로 시작한 판에 어느새 한 달 치 품삯이 걸린다.'],
  ['경매장','쇠사슬','장물은 물론 노예까지 은밀히 사고파는 불법 경매장이다.']
];
export const symbols = {
  bath: "<path d=\"M3 11Q3 19 10 20H14Q21 19 21 11ZM7 22H17M7 8Q4 6 7 3M12 8C9 5 14 4 12 1M17 8Q14 6 17 3M3 15H21\"/>",
  pig: "<path d=\"M4 8v13h12V8M16 10h2a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2M8 11v7m4-7v7M4 8c-4-2 0-7 3-5 2-3 6-2 7 0 4-2 6 4 2 5Z\"/>",
  atlas: "<path d=\"M1 13h21l-1 3H2zM3 13V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6M9 13V7a4 4 0 0 0-4-4M13 13V8a2 2 0 0 1 4 0v5\"/><circle cx=\"6\" cy=\"19\" r=\"2.8\"/><circle cx=\"17\" cy=\"19\" r=\"2.8\"/>",
  rust: "<path d=\"M3 21L16 8M21 3L16 5V8H19ZM21 21L8 8M3 3L8 5V8H5ZM10 5Q12 4 14 5M5 11Q5 16 12 21Q19 16 19 11\"/>",
  hide: "<path d=\"M3 5L7 2Q12 8 17 2L21 5Q16 12 21 18L17 22Q12 17 7 22L3 18Q8 12 3 5ZM8 9L12 16L16 9\"/>",
  button: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path stroke-width=\"2.4\" d=\"M10 10h.1M14 10h.1M10 14h.1M14 14h.1\"/>",
  smith: "<path d=\"M1 10H23V14H18Q13 17 20 20V22H7V20Q13 17 7 15Q3 15 1 10ZM5 5L10 1L14 5L9 9ZM12 4L17 9\"/>",
  fog: "<path stroke-width=\"2.1\" d=\"M6.8 7a5.3 5.3 0 1 1 8.1 4.2Q12 13 12 16M12 20v.4\"/>"
};
export const gradients=`<defs>
<linearGradient id="shopNavy" x2=".15" y2="1"><stop stop-color="#263a47"/><stop offset="1" stop-color="#09131e"/></linearGradient>
<linearGradient id="shopTrim" x2="0" y2="1"><stop stop-color="#fff0ba"/><stop offset=".47" stop-color="#d2a964"/><stop offset="1" stop-color="#f5d799"/></linearGradient>
<radialGradient id="shopHaze"><stop stop-color="#0a1020" stop-opacity=".66"/><stop offset=".71" stop-color="#0a1020" stop-opacity=".49"/><stop offset="1" stop-color="#0a1020" stop-opacity="0"/></radialGradient>

</defs>`;
