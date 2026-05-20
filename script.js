// ───── 음식 데이터 (80가지) ─────
const FOODS = [
  // 한식
  { name:'불고기', emoji:'🥩', category:'한식', tags:['한식','배달','든든한 음식','밥'], desc:'달콤 짭조름한 양념에 부드럽게 볶은 소고기. 밥 도둑 1위!', phrase:'"오늘은 고기 앞으로 가라냥!"' },
  { name:'떡볶이', emoji:'🌶️', category:'한식', tags:['한식','혼밥','야식','배달','매운 음식'], desc:'쫄깃한 떡과 어묵이 빨간 소스에 춤추는 국민 간식.', phrase:'"맵냥 맵냥 근데 또 먹냥!"' },
  { name:'라면', emoji:'🍜', category:'한식', tags:['한식','혼밥','야식','배달','면','국물','매운 음식'], desc:'5분이면 완성되는 기적의 음식. 달걀 하나 추가냥!', phrase:'"냄비 라면은 영혼까지 위로해주냥!"' },
  { name:'삼겹살', emoji:'🥓', category:'한식', tags:['한식','야식','든든한 음식','밥'], desc:'지글지글 구워 먹는 고소하고 쫄깃한 돼지고기의 정석.', phrase:'"기름칠 좀 해줘야 힘이 난다냥!"' },
  { name:'냉면', emoji:'🍝', category:'한식', tags:['한식','혼밥','면','가벼운 음식'], desc:'쫄깃한 면발에 시원한 육수 한 모금. 여름의 천국!', phrase:'"시원하게 후루룩 먹어야 제맛이냥!"' },
  { name:'치킨', emoji:'🍗', category:'한식', tags:['한식','야식','배달','든든한 음식'], desc:'바삭한 튀김옷 안에 촉촉한 닭고기. 맥주랑 찰떡이냥!', phrase:'"치킨은 살 안쪄냥. 먹을 때만 찐다냥!"' },
  { name:'순두부찌개', emoji:'🍲', category:'한식', tags:['한식','혼밥','국물','매운 음식','든든한 음식','밥'], desc:'보들보들 순두부가 매콤한 국물에 풍덩. 속이 확 풀려냥!', phrase:'"국물이 진리다냥!"' },
  { name:'비빔밥', emoji:'🥗', category:'한식', tags:['한식','혼밥','가벼운 음식','밥'], desc:'형형색색 나물과 고추장이 만나는 비빔의 미학.', phrase:'"싹싹 비벼 먹으면 기분이 짱이냥!"' },
  { name:'갈비탕', emoji:'🍖', category:'한식', tags:['한식','국물','든든한 음식','밥'], desc:'진하고 구수한 사골 육수에 뼈째 푹 익힌 갈비.', phrase:'"뼈에서 살 쏙 빼먹는 게 묘미라냥!"' },
  { name:'김치볶음밥', emoji:'🍚', category:'한식', tags:['한식','혼밥','야식','매운 음식','밥'], desc:'잘 익은 김치와 밥이 만나 탄생한 최강 집밥 메뉴.', phrase:'"김치볶음밥에 계란 후라이는 국룰이냥!"' },
  { name:'돼지국밥', emoji:'🥣', category:'한식', tags:['한식','국물','든든한 음식','밥'], desc:'뽀얀 돼지 육수에 수육이 듬뿍. 부산의 소울푸드!', phrase:'"뚝배기에 담아야 진짜 맛이냥!"' },
  { name:'삼계탕', emoji:'🍗', category:'한식', tags:['한식','국물','든든한 음식'], desc:'통닭에 인삼, 찹쌀이 들어간 영양만점 보양식.', phrase:'"여름엔 삼계탕으로 이열치열이냥!"' },
  { name:'해장국', emoji:'🍲', category:'한식', tags:['한식','국물','든든한 음식','밥'], desc:'콩나물과 선지가 들어간 얼큰 국물. 숙취에 신이 보낸 음식.', phrase:'"어젯밤 기억은 없지만 해장은 해야하냥!"' },
  { name:'부대찌개', emoji:'🍲', category:'한식', tags:['한식','배달','국물','든든한 음식','밥','매운 음식'], desc:'소시지, 햄, 라면이 모두 들어간 꿈의 찌개.', phrase:'"냄비 가득 끓여서 둘이 함께 먹어야냥!"' },
  { name:'된장찌개', emoji:'🍜', category:'한식', tags:['한식','혼밥','국물','밥','가벼운 음식'], desc:'구수하고 따뜻한 어머니 손맛의 대표 주자.', phrase:'"집 밥 냄새는 된장찌개 냄새냥!"' },
  { name:'오징어볶음', emoji:'🦑', category:'한식', tags:['한식','배달','매운 음식','밥','야식'], desc:'매콤달콤한 양념에 쫄깃한 오징어를 볶은 밥 도둑.', phrase:'"오징어야 나랑 볶아지냥!"' },
  { name:'보쌈', emoji:'🥬', category:'한식', tags:['한식','야식','배달','든든한 음식'], desc:'수육에 겉절이, 굴, 새우젓까지. 인생 조합이냥!', phrase:'"쌈 싸서 한 입에 넣어라냥!"' },
  { name:'곱창구이', emoji:'🍖', category:'한식', tags:['한식','야식','든든한 음식'], desc:'고소하고 쫄깃한 곱창을 석쇠에 지글지글 구워 먹는 별미.', phrase:'"곱창은 종교냥!"' },
  { name:'막국수', emoji:'🍜', category:'한식', tags:['한식','혼밥','면','가벼운 음식'], desc:'메밀 향 가득한 면에 양념장이 쏙. 여름 별미 중 별미.', phrase:'"면발이 탱탱하냥!"' },
  { name:'콩나물국밥', emoji:'🥣', category:'한식', tags:['한식','혼밥','국물','가벼운 음식','밥'], desc:'아삭한 콩나물과 시원한 국물이 어우러진 전주의 명물.', phrase:'"새벽에 먹으면 특히 더 맛있냥!"' },
  { name:'낙지볶음', emoji:'🐙', category:'한식', tags:['한식','배달','매운 음식','밥','야식'], desc:'불향 가득한 팬에 매콤하게 볶은 낙지. 밥 한 그릇 뚝딱!', phrase:'"낙지야 나를 살려라냥!"' },
  { name:'갈비찜', emoji:'🍖', category:'한식', tags:['한식','든든한 음식','밥'], desc:'간장 양념에 부드럽게 익힌 갈비찜은 특별한 날의 음식.', phrase:'"한 점만 더 먹겠냥!"' },
  { name:'닭갈비', emoji:'🍗', category:'한식', tags:['한식','배달','야식','매운 음식','든든한 음식'], desc:'춘천식 매운 닭갈비에 치즈까지! 볶아 먹는 행복.', phrase:'"치즈에 퐁당 빠졌냥!"' },
  { name:'육개장', emoji:'🍲', category:'한식', tags:['한식','국물','매운 음식','든든한 음식','밥'], desc:'얼큰한 국물에 부드러운 소고기와 대파가 듬뿍.', phrase:'"국물이 빨간 게 참 예쁘냥!"' },
  { name:'족발', emoji:'🦶', category:'한식', tags:['한식','야식','배달','든든한 음식'], desc:'간장에 푹 졸인 쫄깃한 족발. 새우젓과 함께하면 완벽!', phrase:'"야식 중에 왕은 족발이냥!"' },
  { name:'잡채', emoji:'🍜', category:'한식', tags:['한식','밥','든든한 음식'], desc:'당면에 고기와 채소가 어우러진 명절의 주인공.', phrase:'"명절 때 이것만 먹었냥!"' },
  { name:'갈비구이', emoji:'🥩', category:'한식', tags:['한식','든든한 음식','밥'], desc:'뼈 붙은 갈비를 달콤한 양념에 재워 구운 특별한 맛.', phrase:'"특별한 날엔 갈비가 진리냥!"' },
  { name:'수제비', emoji:'🍲', category:'한식', tags:['한식','혼밥','국물','가벼운 음식'], desc:'밀가루 반죽을 뜯어 넣은 구수한 국물 요리. 비 오는 날 최고!', phrase:'"비 오는 날 수제비 먹어야 하냥!"' },
  { name:'칼국수', emoji:'🍜', category:'한식', tags:['한식','혼밥','배달','면','국물'], desc:'칼로 썬 넓은 면이 진한 육수에 쭉 퍼져 있는 따뜻한 면 요리.', phrase:'"얼큰 칼국수에 깍두기 한 입이냥!"' },
  { name:'소불고기', emoji:'🥩', category:'한식', tags:['한식','혼밥','배달','밥','든든한 음식'], desc:'얇게 썬 소고기를 달달하게 볶은 덮밥용 소불고기.', phrase:'"밥이랑 비비면 행복이냥!"' },
  { name:'쭈꾸미볶음', emoji:'🦑', category:'한식', tags:['한식','배달','매운 음식','밥','야식'], desc:'탱글탱글한 쭈꾸미를 불 맛 나게 매콤하게 볶은 요리.', phrase:'"눈물 콧물 다 나와도 멈출 수 없냥!"' },
  // 중식
  { name:'짜장면', emoji:'🍝', category:'중식', tags:['중식','혼밥','배달','면'], desc:'춘장을 볶아 만든 달콤 짭짤한 검은 소스의 국민 면요리.', phrase:'"짜장면이냐 짬뽕이냐, 그것이 문제냥!"' },
  { name:'짬뽕', emoji:'🍜', category:'중식', tags:['중식','혼밥','배달','면','국물','매운 음식'], desc:'해산물이 가득한 빨간 국물에 탱탱한 면발이 한가득.', phrase:'"오늘은 짬뽕으로 정했냥!"' },
  { name:'탕수육', emoji:'🍯', category:'중식', tags:['중식','배달','든든한 음식'], desc:'바삭한 튀김에 새콤달콤한 소스가 어우러진 중화요리의 대표.', phrase:'"부먹 vs 찍먹, 전쟁은 계속된다냥!"' },
  { name:'마라탕', emoji:'🌶️', category:'중식', tags:['중식','야식','배달','매운 음식','국물'], desc:'화끈한 마라 향신료에 각종 재료를 푹 끓인 중국 길거리 음식.', phrase:'"맵고 저린 게 중독이냥!"' },
  { name:'마라샹궈', emoji:'🥘', category:'중식', tags:['중식','야식','배달','매운 음식'], desc:'볶은 마라 향신료에 고기와 채소를 가득 볶아 먹는 요리.', phrase:'"입이 얼얼해도 손이 멈추지 않냥!"' },
  { name:'깐풍기', emoji:'🍗', category:'중식', tags:['중식','배달','야식','매운 음식'], desc:'바삭하게 튀긴 닭에 매콤 달콤 깐풍 소스를 입혀 완성.', phrase:'"튀김 옷 바사삭하냥!"' },
  { name:'양꼬치', emoji:'🍢', category:'중식', tags:['중식','야식','든든한 음식'], desc:'양고기를 꼬치에 꿰어 향신료와 함께 구운 중국식 꼬치.', phrase:'"양꼬치엔 칭따오냥!"' },
  { name:'딤섬', emoji:'🥟', category:'중식', tags:['중식','혼밥','가벼운 음식'], desc:'새우, 고기, 야채 등 다양한 소가 든 중국식 만두 모음.', phrase:'"대나무 찜통에서 나온 귀한 것이냥!"' },
  { name:'훠궈', emoji:'🍲', category:'중식', tags:['중식','국물','든든한 음식','매운 음식'], desc:'향긋한 육수에 각종 재료를 직접 넣어 익혀 먹는 중국 냄비 요리.', phrase:'"함께 먹어야 제맛인 것이냥!"' },
  { name:'북경오리', emoji:'🦆', category:'중식', tags:['중식','든든한 음식'], desc:'바삭한 껍질이 일품인 중국의 명물 요리. 춘권에 싸 먹어야 완성!', phrase:'"껍질이 바삭바삭 예술이냥!"' },
  // 일식
  { name:'초밥', emoji:'🍣', category:'일식', tags:['일식','혼밥','배달','가벼운 음식'], desc:'신선한 회를 올린 초밥 한 점에 입이 행복해지는 시간.', phrase:'"오마카세 가고 싶냥... 눈물냥..."' },
  { name:'돈카츠', emoji:'🍱', category:'일식', tags:['일식','혼밥','배달','든든한 음식','밥'], desc:'바삭한 빵가루 옷을 입은 두툼한 돼지고기 커틀릿.', phrase:'"소스 듬뿍 뿌려서 먹어야 제맛이냥!"' },
  { name:'라멘', emoji:'🍜', category:'일식', tags:['일식','혼밥','야식','배달','면','국물'], desc:'진한 육수에 쫀득한 면, 반숙 달걀까지. 최고의 면 요리!', phrase:'"챠슈 한 장 더 올려다오냥!"' },
  { name:'우동', emoji:'🍜', category:'일식', tags:['일식','혼밥','면','국물','가벼운 음식'], desc:'굵고 쫄깃한 면발에 담백한 국물. 속이 편안한 음식.', phrase:'"우동은 마음의 안식이냥!"' },
  { name:'오야코동', emoji:'🍳', category:'일식', tags:['일식','혼밥','배달','밥'], desc:'닭고기와 달걀이 함께하는 부모자식 덮밥. 포근한 맛!', phrase:'"달걀이 포슬포슬 완벽하냥!"' },
  { name:'규동', emoji:'🥩', category:'일식', tags:['일식','혼밥','배달','밥','든든한 음식'], desc:'달콤 짭짤한 소고기 조림이 밥 위에 수북이 올라가는 덮밥.', phrase:'"빠르고 맛있고 배부르냥!"' },
  { name:'야키토리', emoji:'🍢', category:'일식', tags:['일식','야식','배달'], desc:'닭꼬치를 간장 소스나 소금으로 구워 낸 일본 대표 주전부리.', phrase:'"꼬치 하나씩 집어 먹는 재미가 있냥!"' },
  { name:'나베', emoji:'🍲', category:'일식', tags:['일식','국물','든든한 음식'], desc:'다양한 재료를 넣어 끓이는 일본식 냄비 요리. 겨울엔 필수!', phrase:'"따뜻한 나베 앞에서 다 녹아내리냥!"' },
  { name:'타코야키', emoji:'🐙', category:'일식', tags:['일식','야식','혼밥','가벼운 음식'], desc:'문어가 들어간 동그란 다코야키. 겉바속촉의 대명사!', phrase:'"한 번에 입에 넣으면 뜨겁냥!"' },
  { name:'소바', emoji:'🍜', category:'일식', tags:['일식','혼밥','면','가벼운 음식'], desc:'메밀로 만든 가는 면. 냉소바와 온소바 둘 다 맛있냥!', phrase:'"소바는 후루룩 소리 내며 먹어야 진짜냥!"' },
  { name:'가라아게', emoji:'🍗', category:'일식', tags:['일식','야식','배달','든든한 음식'], desc:'간장 양념한 닭을 바삭하게 튀긴 일본식 닭튀김. 레몬 뿌려야냥!', phrase:'"맥주랑 함께라면 더 바삭해지냥!"' },
  { name:'텐동', emoji:'🍱', category:'일식', tags:['일식','혼밥','밥','든든한 음식'], desc:'바삭한 튀김을 달콤 짭짤한 소스와 함께 밥 위에 올린 덮밥.', phrase:'"새우 텐푸라 가장 위에 올려주냥!"' },
  // 양식
  { name:'피자', emoji:'🍕', category:'양식', tags:['양식','야식','배달','든든한 음식'], desc:'쫀득한 도우에 토마토소스, 치즈, 토핑이 가득한 이탈리아 음식.', phrase:'"치즈 늘어나는 게 예술이냥!"' },
  { name:'파스타', emoji:'🍝', category:'양식', tags:['양식','혼밥','배달','면'], desc:'알덴테로 삶은 면에 크림이든 토마토든 다 맛있는 이탈리아 국수.', phrase:'"포크로 돌돌 말아 먹어야 진짜냥!"' },
  { name:'스테이크', emoji:'🥩', category:'양식', tags:['양식','든든한 음식'], desc:'완벽하게 굽힌 소고기 스테이크. 미디엄레어가 진리!', phrase:'"고기는 피가 흘러야 맛있냥!"' },
  { name:'햄버거', emoji:'🍔', category:'양식', tags:['양식','혼밥','야식','배달','든든한 음식'], desc:'폭신한 번에 패티, 채소, 소스가 레이어드된 완벽한 한 끼.', phrase:'"두 손으로 꽉 잡아야 하는 햄버거가 진짜냥!"' },
  { name:'오므라이스', emoji:'🍳', category:'양식', tags:['양식','혼밥','배달','밥'], desc:'케첩 볶음밥을 달걀 오믈렛이 감싸 안은 아늑한 요리.', phrase:'"케첩으로 하트 그려달라냥!"' },
  { name:'카레', emoji:'🍛', category:'양식', tags:['양식','혼밥','배달','밥','든든한 음식'], desc:'향신료가 가득한 진한 카레 소스와 밥의 황금 조합.', phrase:'"카레는 이틀 째가 더 맛있냥!"' },
  { name:'리조또', emoji:'🍚', category:'양식', tags:['양식','혼밥','밥','가벼운 음식'], desc:'크리미한 파르메산 치즈와 쌀이 어우러진 이탈리아 밥 요리.', phrase:'"크림 향이 코끝을 간지럽힌냥!"' },
  { name:'샐러드', emoji:'🥗', category:'양식', tags:['양식','혼밥','가벼운 음식'], desc:'신선한 채소와 드레싱의 조화. 가볍게 먹고 싶을 때 최고!', phrase:'"오늘은 건강하게 먹어야 하냥... 아마도..."' },
  { name:'샌드위치', emoji:'🥪', category:'양식', tags:['양식','혼밥','가벼운 음식','배달'], desc:'식빵 사이에 원하는 재료를 마음껏 끼워 먹는 간편한 한 끼.', phrase:'"각도가 중요하냥! 45도로 잘라야 맛있냥!"' },
  { name:'수프', emoji:'🥣', category:'양식', tags:['양식','혼밥','가벼운 음식','국물'], desc:'크리미하고 따뜻한 크림수프는 춥고 지친 날 최고의 위로!', phrase:'"후후 불어가며 마셔야 하냥!"' },
  { name:'뇨끼', emoji:'🥔', category:'양식', tags:['양식','혼밥','밥'], desc:'감자로 만든 이탈리아 만두 같은 통통한 뇨끼에 크림소스가 착!', phrase:'"오동통 귀여운 게 맛도 좋냥!"' },
  { name:'타코', emoji:'🌮', category:'양식', tags:['양식','혼밥','배달','가벼운 음식'], desc:'또르티야에 고기, 살사, 아보카도를 가득 담은 멕시코 대표 음식.', phrase:'"손으로 들고 한 입에 냥!"' },
  { name:'클램차우더', emoji:'🍲', category:'양식', tags:['양식','혼밥','국물','가벼운 음식'], desc:'조개와 감자가 듬뿍 들어간 크리미한 미국식 스프.', phrase:'"빵 그릇에 담아주면 더 맛있냥!"' },
  // 디저트
  { name:'팥빙수', emoji:'🍧', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'곱게 간 얼음 위에 단팥, 떡, 과일이 올라가는 여름의 왕.', phrase:'"더위는 빙수 앞에 무릎 꿇어야 하냥!"' },
  { name:'케이크', emoji:'🎂', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'폭신한 시트에 생크림이 가득. 특별한 날의 단골 주인공!', phrase:'"촛불 끄고 소원 빌었냥?"' },
  { name:'마카롱', emoji:'🍬', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'바삭한 겉면과 촉촉한 속 필링. 한 입에 쏙 들어가는 프랑스 과자.', phrase:'"비싸도 먹을 수밖에 없냥!"' },
  { name:'와플', emoji:'🧇', category:'디저트', tags:['디저트','혼밥','야식','가벼운 음식'], desc:'격자무늬 바삭한 와플에 버터, 시럽, 과일을 올려 먹는 행복.', phrase:'"격자 칸마다 시럽을 채워야 하냥!"' },
  { name:'크레페', emoji:'🥞', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'얇디 얇은 반죽에 달콤한 필링을 넣어 돌돌 만 프랑스 디저트.', phrase:'"접어도 접어도 맛있냥!"' },
  { name:'타르트', emoji:'🥧', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'바삭한 타르트 시트에 커스터드와 과일이 올라간 정갈한 디저트.', phrase:'"예쁜 것도 먹기 아까우냥!"' },
  { name:'도넛', emoji:'🍩', category:'디저트', tags:['디저트','혼밥','야식','가벼운 음식'], desc:'글레이즈드부터 크림까지, 기분 올려주는 동그란 튀김 과자.', phrase:'"구멍 뚫린 데서 행복이 나오냥!"' },
  { name:'아이스크림', emoji:'🍦', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'달콤하고 차가운 아이스크림. 맛은 고민하지 말고 초코로 가냥!', phrase:'"녹기 전에 빨리 먹어야 하냥!"' },
  { name:'초코 퐁뒤', emoji:'🍫', category:'디저트', tags:['디저트','가벼운 음식'], desc:'진한 초콜릿 소스에 과일과 마시멜로를 찍어 먹는 달달한 파티 디저트.', phrase:'"초코에 모든 걸 담갔냥!"' },
  { name:'호떡', emoji:'🥞', category:'디저트', tags:['디저트','혼밥','야식','가벼운 음식'], desc:'쫄깃한 반죽 안에 흑설탕 시럽이 가득. 겨울 길거리의 낭만!', phrase:'"뜨거워도 참고 먹어야 하냥!"' },
  { name:'붕어빵', emoji:'🐟', category:'디저트', tags:['디저트','혼밥','야식','가벼운 음식'], desc:'바삭한 껍질 안에 팥소가 꽉 찬 국민 겨울 간식.', phrase:'"꼬리부터 먹을지 머리부터 먹을지 고민냥!"' },
  { name:'약과', emoji:'🍯', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'꿀과 참기름이 들어간 전통 한과. 요즘 MZ 세대도 사랑하냥!', phrase:'"할매니얼 감성이 최고냥!"' },
  { name:'딸기 케이크', emoji:'🍓', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'신선한 딸기와 생크림의 환상 조합. 비주얼부터 완벽한 케이크!', phrase:'"딸기는 많을수록 좋냥!"' },
  { name:'크림 브륄레', emoji:'🍮', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'표면을 그을린 카라멜을 깨뜨려 먹는 프랑스 디저트의 정수.', phrase:'"톡! 깨는 순간의 쾌감이냥!"' },
  { name:'티라미수', emoji:'🍰', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'에스프레소와 마스카포네 치즈가 만나는 이탈리아 디저트의 왕.', phrase:'"커피 향에 코가 먼저 행복해지냥!"' },
  // 카페
  { name:'아메리카노', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'진한 에스프레소에 물을 더한 단순하지만 완벽한 커피.', phrase:'"아아 vs 따아, 영원한 숙제냥!"' },
  { name:'카페라떼', emoji:'🥛', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'진한 에스프레소에 부드러운 스팀 밀크를 더한 부드러운 커피.', phrase:'"우유 거품이 입술에 닿으면 행복이냥!"' },
  { name:'카푸치노', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'에스프레소, 스팀 밀크, 풍성한 거품이 황금 비율로 만나는 커피.', phrase:'"거품 예쁘게 만들어주냥!"' },
  { name:'바닐라 라떼', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'달콤한 바닐라 시럽이 더해진 부드러운 라떼. 처음 카페 입문자에게 추천!', phrase:'"달달한 게 최고냥!"' },
  { name:'카라멜 마키아또', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'바닐라 라떼 위에 카라멜 드리즐을 뿌린 달콤한 커피.', phrase:'"카라멜 실 쫙 뿌려달라냥!"' },
  { name:'콜드브루', emoji:'🥤', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'차가운 물로 장시간 우려낸 부드럽고 깊은 맛의 커피.', phrase:'"진하고 부드러운 게 진짜 커피냥!"' },
  { name:'플랫화이트', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'진한 리스트레토에 벨벳같은 스팀 밀크를 더한 호주식 커피.', phrase:'"작지만 강한 것이 매력이냥!"' },
  { name:'말차 라떼', emoji:'🍵', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'고운 말차 파우더와 부드러운 우유가 만나는 쌉싸름한 그린 라떼.', phrase:'"초록색이면 다 건강할 것 같냥!"' },
  { name:'딸기 라떼', emoji:'🍓', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'새콤달콤한 딸기와 우유가 만나는 핑크빛 음료. 눈도 입도 즐겁냥!', phrase:'"비주얼이 반이냥!"' },
  { name:'흑임자 라떼', emoji:'🌰', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'고소한 흑임자를 갈아 넣은 우유 음료. 건강하게 달달한 한 잔!', phrase:'"할매 입맛도 트렌디하냥!"' },
  { name:'마시멜로 핫초코', emoji:'☕', category:'카페', tags:['카페','혼밥','야식','가벼운 음식'], desc:'따뜻한 진한 핫초코 위에 마시멜로가 둥둥. 포근한 겨울 음료.', phrase:'"마시멜로 녹는 걸 보면 힐링이냥!"' },
  { name:'레몬에이드', emoji:'🍋', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'상큼한 레몬즙에 탄산수를 더한 청량한 여름 음료.', phrase:'"한 모금에 더위가 도망가냥!"' },
  { name:'청포도 에이드', emoji:'🍇', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'연두빛 청포도 시럽에 탄산수를 더한 보석 같은 청량음료.', phrase:'"초록빛이 눈도 시원하게 해주냥!"' },
  { name:'자몽 에이드', emoji:'🍊', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'쌉싸름하고 달콤한 자몽이 탄산수 만나 화사하게 피어나는 에이드.', phrase:'"쓴맛이 매력이냥!"' },
  { name:'블루베리 에이드', emoji:'🫐', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'새파란 블루베리 시럽에 탄산수를 더한 예쁜 보라빛 에이드.', phrase:'"보라보라해서 더 맛있냥!"' },
  { name:'딸기 에이드', emoji:'🍓', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'달콤한 딸기 청에 탄산수를 더한 핑크빛 에이드.', phrase:'"딸기는 어디에 넣어도 최고냥!"' },
  { name:'수박 에이드', emoji:'🍉', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'시원한 수박즙에 탄산이 만나는 여름 한정 최애 에이드.', phrase:'"여름은 수박 에이드와 함께냥!"' },
  { name:'망고 에이드', emoji:'🥭', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'달콤하고 진한 망고 퓨레에 탄산수를 더한 열대 에이드.', phrase:'"열대 섬 여행 온 기분이냥!"' },
  { name:'패션후르츠 에이드', emoji:'🍹', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'새콤달콤 이국적인 패션후르츠 향이 터지는 노란 에이드.', phrase:'"한 모금에 여름 휴가 분위기냥!"' },
  { name:'키위 에이드', emoji:'🥝', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'상큼하게 새콤한 키위 시럽에 탄산수를 더한 초록빛 에이드.', phrase:'"키위가 이렇게 맛있을 줄 몰랐냥!"' },
  { name:'복숭아 에이드', emoji:'🍑', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'달콤한 복숭아향이 가득한 말랑말랑한 여름 에이드.', phrase:'"복숭아 에이드 한 잔이면 세상이 달콤해지냥!"' },
  { name:'오렌지 에이드', emoji:'🍊', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'상큼 달콤한 오렌지를 직접 짜서 만든 생기 넘치는 에이드.', phrase:'"비타민C 충전 완료냥!"' },
  { name:'라임 에이드', emoji:'🍋', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'쿨한 라임즙이 탄산수와 만나는 청량감 폭발 에이드.', phrase:'"새콤함이 머리까지 뚫리냥!"' },
  { name:'복숭아 아이스티', emoji:'🍑', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'달콤한 복숭아향이 가득한 차가운 아이스티.', phrase:'"복숭아향이 코끝에서 춤추냥!"' },
  { name:'버블티', emoji:'🧋', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'쫄깃한 타피오카 펄이 가득한 대만식 밀크티. 빨대로 쭉!', phrase:'"펄 개수 세면서 마시냥?"' },
  { name:'유자차', emoji:'🍊', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'향긋한 유자청을 물에 타서 마시는 겨울 대표 음료.', phrase:'"새콤달콤 향이 코를 간지럽히냥!"' },
  { name:'스무디', emoji:'🥤', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'신선한 과일과 요거트를 갈아 만든 걸쭉하고 시원한 음료.', phrase:'"건강함이 입으로 들어오냥!"' },
  { name:'타로 라떼', emoji:'🍠', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'보라색 타로 파우더와 우유가 만나는 달달하고 예쁜 라떼.', phrase:'"보라색이라 더 맛있냥!"' },
  { name:'에스프레소 통카', emoji:'🍫', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'에스프레소에 달콤한 통카 빈 시럽을 넣은 카페 시그니처.', phrase:'"카페 사장님 추천이면 믿어야 하냥!"' },
  { name:'크림 라떼', emoji:'🧁', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'진한 커피 위에 달달한 생크림이 수북이 올라간 비엔나커피 스타일.', phrase:'"크림이 많을수록 좋냥!"' },
  { name:'아인슈페너', emoji:'☕', category:'카페', tags:['카페','혼밥','가벼운 음식'], desc:'진한 아이스 아메리카노 위에 부드러운 생크림이 올라가는 오스트리아식 커피.', phrase:'"위아래 섞지 말고 그대로 마셔야 하냥!"' },
  { name:'파르페', emoji:'🍨', category:'디저트', tags:['디저트','혼밥','가벼운 음식'], desc:'그라놀라, 아이스크림, 과일, 소스가 층층이 쌓인 화려한 디저트.', phrase:'"예쁜 건 사진 먼저 찍어야 하냥!"' },
  { name:'밀크티 타피오카', emoji:'🧋', category:'디저트', tags:['디저트','혼밥','야식','가벼운 음식'], desc:'쫄깃한 타피오카 펄이 가득한 진한 밀크티. 버블티의 진수!', phrase:'"굵은 빨대로 펄을 쭉 빨아야 하냥!"' },
];

// ───── 상태 ─────
let activeFilters = new Set();
let currentResult = null;
let savedMenus = JSON.parse(localStorage.getItem('savedMenus') || '[]');
let isSpinning = false;

// ───── DOM 요소 ─────
const rouletteTrack = document.getElementById('rouletteTrack');
const rouletteWindow = rouletteTrack.closest('.roulette-window');
const rouletteBtn = document.getElementById('rouletteBtn');
const pickBtn = document.getElementById('pickBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveMenuBtn = document.getElementById('saveMenuBtn');
const savedListContainer = document.getElementById('savedListContainer');
const savedCountEl = document.getElementById('savedCount');
const toastEl = document.getElementById('toast');
const filterContainer = document.getElementById('filterContainer');

// ───── 초기화 ─────
function init() {
  renderTodayCard();
  renderSaved();
  setupFilters();
  setupEvents();
}

// ───── 필터 ─────
function setupFilters() {
  filterContainer.querySelectorAll('.tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      if (activeFilters.has(f)) {
        activeFilters.delete(f);
        btn.classList.remove('active');
      } else {
        activeFilters.add(f);
        btn.classList.add('active');
      }
    });
  });
}

function getFilteredFoods() {
  if (activeFilters.size === 0) return FOODS;
  return FOODS.filter(food => [...activeFilters].every(f => food.tags.includes(f)));
}

function pickRandom() {
  const pool = getFilteredFoods();
  if (pool.length === 0) return FOODS[Math.floor(Math.random() * FOODS.length)];
  return pool[Math.floor(Math.random() * pool.length)];
}

// ───── 오늘의 추천 ─────
function renderTodayCard() {
  const food = pickRandom();
  document.getElementById('todayEmoji').textContent = food.emoji;
  document.getElementById('todayCategory').textContent = food.category;
  document.getElementById('todayName').textContent = food.name;
  document.getElementById('todayDesc').textContent = food.desc;
  document.getElementById('todayPhrase').textContent = food.phrase;
  const tagsEl = document.getElementById('todayTags');
  tagsEl.innerHTML = food.tags.map(t => `<span class="mini-tag">#${t}</span>`).join('');
}

// ───── 룰렛 ─────
function spinRoulette() {
  if (isSpinning) return;
  isSpinning = true;
  rouletteBtn.disabled = true;
  pickBtn.disabled = true;

  const pool = getFilteredFoods();
  const result = pool[Math.floor(Math.random() * pool.length)];
  const allNames = pool.map(f => f.name);

  // 슬롯 항목 생성: 랜덤 이름들 + 마지막에 결과
  const fakeCount = 28;
  const items = [];
  for (let i = 0; i < fakeCount; i++) {
    items.push(allNames[Math.floor(Math.random() * allNames.length)]);
  }
  items.push(result.name);

  // DOM 세팅
  rouletteTrack.innerHTML = items.map((name, i) => {
    const isLast = i === items.length - 1;
    return `<div class="roulette-item${isLast ? ' highlight' : ''}">${name}</div>`;
  }).join('');

  const itemH = 60;
  let current = 0;
  const total = items.length - 1;

  // 속도: 처음엔 빠르게 → 점점 느리게
  function getDelay(i) {
    const progress = i / total;
    if (progress < 0.5) return 45;
    if (progress < 0.75) return 80;
    if (progress < 0.9) return 150;
    return 260;
  }

  function step() {
    current++;
    rouletteTrack.style.transition = `top ${getDelay(current)}ms ease`;
    rouletteTrack.style.top = `-${current * itemH}px`;

    if (current < total) {
      setTimeout(step, getDelay(current));
    } else {
      // 완료
      setTimeout(() => {
        isSpinning = false;
        rouletteBtn.disabled = false;
        pickBtn.disabled = false;
        currentResult = result;
        showModal(result);
      }, 600);
    }
  }

  rouletteTrack.style.position = 'relative';
  rouletteTrack.style.top = '0px';
  rouletteTrack.style.transition = 'none';
  setTimeout(step, 80);
}

// ───── 랜덤 추천 ─────
function pickRandom2() {
  if (isSpinning) return;
  currentResult = pickRandom();
  showModal(currentResult);
}

// ───── 모달 ─────
function showModal(food) {
  document.getElementById('resultEmoji').textContent = food.emoji;
  document.getElementById('resultCategory').textContent = food.category;
  document.getElementById('resultName').textContent = food.name;
  document.getElementById('resultDesc').textContent = food.desc;
  document.getElementById('resultPhrase').textContent = food.phrase;
  const tagsEl = document.getElementById('resultTags');
  tagsEl.innerHTML = food.tags.map(t => `<span class="mini-tag">#${t}</span>`).join('');
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

// ───── 저장 ─────
function saveMenu() {
  if (!currentResult) return;
  const already = savedMenus.find(m => m.name === currentResult.name);
  if (already) {
    showToast('이미 찜한 메뉴야냥! 🐾');
    return;
  }
  savedMenus.unshift({ ...currentResult });
  localStorage.setItem('savedMenus', JSON.stringify(savedMenus));
  renderSaved();
  closeModal();
  showToast(`${currentResult.name} 찜 완료냥! ❤️`);
}

function removeMenu(name) {
  const item = document.querySelector(`.saved-item[data-name="${CSS.escape(name)}"]`);
  if (item) {
    item.style.animation = 'none';
    item.style.transition = 'opacity 0.2s, transform 0.2s';
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    setTimeout(() => {
      savedMenus = savedMenus.filter(m => m.name !== name);
      localStorage.setItem('savedMenus', JSON.stringify(savedMenus));
      renderSaved();
    }, 200);
  }
}

function renderSaved() {
  savedCountEl.textContent = `(${savedMenus.length})`;
  if (savedMenus.length === 0) {
    savedListContainer.innerHTML = '<p class="empty-msg" id="emptyMsg">아직 찜한 메뉴가 없다냥 🐾</p>';
    return;
  }
  savedListContainer.innerHTML = savedMenus.map(food => `
    <div class="saved-item" data-name="${escapeHtml(food.name)}" data-testid="saved-item-${escapeHtml(food.name)}">
      <div class="saved-emoji">${food.emoji}</div>
      <div class="saved-info">
        <div class="saved-name">${escapeHtml(food.name)}</div>
        <div class="saved-sub">${escapeHtml(food.category)} · ${food.tags.slice(0,2).map(t=>'#'+t).join(' ')}</div>
      </div>
      <button class="remove-btn" data-name="${escapeHtml(food.name)}" data-testid="button-remove-${escapeHtml(food.name)}" title="삭제">✕</button>
    </div>
  `).join('');

  savedListContainer.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removeMenu(btn.dataset.name));
  });
}

// ───── 토스트 ─────
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

// ───── 유틸 ─────
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ───── 이벤트 ─────
function setupEvents() {
  rouletteBtn.addEventListener('click', spinRoulette);
  pickBtn.addEventListener('click', pickRandom2);
  closeModalBtn.addEventListener('click', closeModal);
  saveMenuBtn.addEventListener('click', saveMenu);
  modalBackdrop.addEventListener('click', e => { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// ───── 시작 ─────
init();
