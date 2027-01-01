<img src="logo.svg" alt="판도라: 한성시" width="420">

# 판도라: 한성시

서울 지리를 축약한 가상의 도시를 배경으로 한 3D 오픈월드 범죄 액션 게임입니다. 브라우저에서 바로 실행됩니다.

## 실행

`index.html`을 브라우저에서 엽니다. Three.js와 글꼴을 CDN에서 받으므로 인터넷 연결이 필요합니다. 사람 모델은 옆에 있는 `people.js`, 차 모델은 `cars.js`, 버스 모델은 `buses.js`, 공항 작업차는 `gse.js`에서 읽습니다.

## 고치기

`index.html`은 자동으로 만들어지는 파일입니다. `src`를 고친 뒤 다시 만드세요.

```
node build.mjs
```

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 인물, 대사, 임무, 보상 | `src/js/16-story.js` |
| 거리의 사람, 손님, 가게 주인과의 대화 | `src/js/16b-chat.js` |
| 컷신 카메라, 몸짓, 임무 시작과 끝 연출, 슬로 모션 | `src/js/19b-cinema.js` |
| 부스터, 묘기 보너스, 거리 사건 | `src/js/19c-action.js` |
| 거리 사건 더 (손님, 산모, 음주운전, 뺑소니, 돈가방, 강아지, 길거리 공연 등 17가지) | `src/js/19d-events.js` |
| 돌아다닐 때 구석 3D 지도 (V 키) | `src/js/13b-map3d.js` |
| 휴대폰 가로 화면(안쪽 창)과 버튼 배치 | `src/page-top.html` |
| 운전 도움 (`driveIn`), 오토바이에서 날아가는 세기 (`EJECT`) | `src/js/11-player.js` |
| 지명, 도로, 강, 산 | `src/js/04-geography.js` |
| 건물, 특별한 장소 | `src/js/07-buildings.js` |
| 차체와 바퀴 모델, 재질, 그래픽 품질 | `src/js/07b-models.js` |
| 탈것 성능과 물리 | `src/js/08-vehicles.js` |
| 자동차 차체, 문, 실내 | `src/js/07b-models.js` |
| 오토바이와 스쿠터 모형, 헬멧 | `src/js/08b-bikes.js` |
| 휴대폰 앱, 메시지, 전화 대사, 뉴스 | `src/js/16c-phone.js` |
| 연세대학교, 서울대학교 | `src/js/07-campus.js` (배치 자료는 `03b-snu-map.js`, `03c-yonsei-map.js`) |
| 서울역: 옛 역사, KTX 역사, 승강장, 광장 | `src/js/07-c-seoul-station.js` (대합실은 `07-city.js`) |
| 서울역 열차와 부산 당일치기 | `src/js/16f-station.js` |
| 한강 다리 | `src/js/05b-bridge.js` |
| 전철 철교, 한강 배, 탐조등 | `src/js/06b-river.js` |
| 고층 빌딩과 고층 아파트 모양 | `src/js/07c-grand.js` |
| 언덕(`HILL`), 고가도로(길 이름 뒤 `h`), 맵 크기 | `src/js/04-geography.js`, `src/js/01-core.js` |
| 가까운 건물만 짓기(`later`), 거리별 감추기(`LODR`) | `src/js/03-scene.js` |
| 서울대 배치 자료(공식 캠퍼스맵을 보고 옮김) | `src/js/03b-snu-map.js` |
| 도로표지(방향, 도로명, 속도·주차금지 등) | `src/js/05-signs.js` |
| 상가와 빌라 양식, 옥상, 난간, 큰 창 | `src/js/07-a-lowrise.js` |
| 추가 차종 26종 (제원·차체·덧붙임) | `src/js/07b2-morecars.js` |
| 경희대, 서강대, 한양대, 국립중앙박물관, 국회 건물 | `src/js/07-campus2.js` |
| 명지대 인문캠퍼스와 둘레 골목, 아파트 | `src/js/07-c-myongji.js` |
| 코엑스, 스타필드 코엑스몰, 별마당도서관, 무역센터 블록 | `src/js/07-c-coex.js`, 2층 바닥은 `src/js/04-geography.js`의 `twAt` |
| 역 이름에 들어간 대학교 13곳(건국·광운·서울교대·동국·성신·한성·숙명·총신·숭실·중앙·세종·동덕·시립) | `src/js/07-c-unis.js`, 자료 `src/js/03e-uni-map.js`, 공용 틀 `src/js/07-c-0kit.js`, 변환 `tools/uni/convert.py` |
| 현대자동차·기아 양재 본사와 로비 전시차 | `src/js/07-c-hyundai.js`, 전시차 `07-g-parking.js`의 `hqStep` |
| 국립4·19민주묘지 | `src/js/07-c-419.js` |
| 일감호와 와우도, 홍예교 | `src/js/07-c-0lake.js` |
| 당산철교와 당산역, 2호선 전동차 | `src/js/06b2-dangsan.js`, `src/js/07-c-dangsan.js` |
| 63빌딩(금빛 탑, 별관 미술관, 전망층) | `src/js/07-b2-63.js` |
| 한국외대 서울캠퍼스와 이문동(길, 골목, 아파트) | `src/js/06e-hufs.js`, `07-c-hufs.js` |
| 홍제천, 백련시장 | `src/js/06d-hongje.js`, `07-c-hongje.js`, `07-c-baekryeon.js` |
| 위 여섯 곳의 배치 자료 (© OpenStreetMap contributors, ODbL) | `src/js/03d-campus-maps.js` |
| 청계천 물길과 청계광장 | `src/js/06c-cheong.js`(자리, 높이), `07-c-cheong.js`(그림) |
| 롯데월드, 매직아일랜드, 석촌호수, 남대문경찰서 | `src/js/07-c-lotte.js`, 움직이는 놀이기구 `07-g-lotte.js` |
| 주차장 | `src/js/07-e-parking.js`, `src/js/07-g-parking.js` |
| 북촌한옥마을 | `src/js/07-c-bukchon.js`, `src/js/03e-bukchon-map.js` |
| 지하철 음악 | `src/js/17b-subway-music.js` |
| 저장 | `src/js/15-save.js` |
| 버전 번호 | `src/js/01-core.js`의 `VER` |
| 김포공항 비행기의 운항과 출발 안내판 | `src/js/16e-air.js` |
| 가게, 대학 건물, 공항의 실내 | `src/js/07-city.js`의 `room2` |
| 실제 명소의 위치와 모양 | `src/js/07-buildings.js`의 '실제 명소' |
| 홍대와 이태원 거리, 김포공항, 한강공원, 추가 명소, 지하철역, 중앙 정류장, 가게 실내 | `src/js/07-city.js` |
| 건물 채우기, 숲, 이름표, 지도 그림 | `src/js/07-fill.js` |
| 창틀, 실외기 같은 건물 부품 | `src/js/07z-detail.js` |
| 창문 속 실내와 가게 진열창 | `src/js/03b-facade.js` |
| 가게 이용, 버스 타기, 공연 | `src/js/16d-life.js` |
| 지하철: 승강장, 열차, 노선도 앱 | `src/js/16g-subway.js` |
| 지하철 노선 자료(역 이름, 순서, 위치) | `src/js/04b-subway-data.js` |
| 교통과 경찰 | `src/js/10-traffic-police.js` |
| 버스 노선, 정류장에서 타고 내리는 사람 | `src/js/10b-bus.js` |
| 버스 정류장 쉼터, 표지 기둥, 도착 전광판, 길가 정류장 자리 | `src/js/05e-busstop.js`, `src/js/07-d-busstop.js`, 가운데 차로는 `07-city.js` |
| 전동킥보드, 불법주차, 꼬리물기, 무단횡단 | `src/js/08c-kick.js` |
| 경복궁과 광화문 | `src/js/07-c-gyeongbok.js` (광화문 건물은 `05c-korean.js`의 `gwanghwa`) |
| 홍대 / 신촌 / 상암 방송국 | `src/js/07-c-hongdae.js` / `07-c-sinchon.js` / `07-c-dmc.js` (건물 윤곽과 녹지 `03f-dmc-map.js`, 오픈스트리트맵) |
| 명소 정문과 표지석 | `src/js/07-d-front.js` |
| 상표 패러디 간판 | `src/js/05d-brands.js`, `03-scene.js`의 `SHP` |
| 지하철 입구 기둥 | `src/js/05-signs.js`의 `subPole` |
| 대학 과잠(옷 모형과 그림, 학교별 색) | `src/js/09a-jacket.js`, `09b-varsity.js` |
| 큰 지도 | `src/js/16e-map.js` |
| 메인 메뉴, 일시정지, 설정 항목, 조작법 | `src/js/20b-menu.js` |
| 시작할 때 나오는 인트로 | `src/js/20c-intro.js` |
| 주유소 짓기, 기름 넣기와 폭발 | `src/js/07-f-gas.js`, `src/js/14b-gas.js` |
| 추가 승용차, 작업차, 버스 | `src/js/07b2-morecars.js` |
| 사람 모델 (`people.js`) | 입히고 움직이기 `src/js/09-people.js`, 만들기 `tools/people` (Microsoft Rocketbox, MIT. `tools/people/LICENSE-Rocketbox.md`) |
| 경적, 전조등 | `src/js/17c-horn-lamp.js` |
| 김포공항 비행장, 관제탑, 작업차 모양과 제원 (`GSK`) | `src/js/07-airfield.js` |
| 여의도 파크원, IFC, LG트윈타워와 멀리서도 보이는 건물 묶음 (`skyl`) | `src/js/07-b-yeouido.js` |
| 작업차 움직임과 타기, 지게발, 출입문, 관제탑 승강기 | `src/js/16e-air2.js` |
| 시내버스 모델 (`buses.js`) | 입히기, 실내, 접이문 `src/js/07b4-buses.js`, 만들기 `tools/cars/bus.mjs` |
| 공항 작업차 모델 (`gse.js`) | 입히기, 안내차·계단차·벨트로더 `src/js/07b5-gse.js`, 길과 기사 `src/js/16e-air2.js`, 만들기 `tools/cars/gse.mjs` |
| 차 모델 (`cars.js`) | 입히기 `src/js/07b3-realcars.js`, 만들기 `tools/cars` (실제 차 모형. 만든 사람과 이용 조건은 `tools/cars/CREDITS.md`) |
| 걷고 달리는 발 (디딘 발을 바닥에 고정) | `src/js/09a-gait.js` |
| 풀과 들꽃 (물가, 숲 바닥, 잔디 등 자리에 맞춰 심기) | `src/js/07a-ecotope.js` |
| 청와대 | `src/js/07-c-bluehouse.js` |
| 전역조명, 물가 빛무늬, 화면 물방울 | `src/js/03-scene.js`, `src/js/12-particles.js` |
| 로고와 아이콘 (`logo.svg`, `word.svg`, `icon.svg`을 만든다) | `tools/logo.py`, 글자 윤곽은 `tools/logo-glyphs.json` (Alfa Slab One 글꼴, SIL OFL) |
| 첫 화면 표지 칸 그림 (게임 장면을 만화풍으로 바꾼 것) | `src/art/` |
| 남산과 남산서울타워, 산길, 케이블카 | `src/js/07-c-namsan.js` |
| 용산역 | `src/js/07-c-yongsan.js` |
| 화면 구성과 스타일 | `src/page-top.html` |

`src/js`의 파일은 번호 순서대로 이어져 하나의 스크립트가 됩니다. 파일을 따로 실행할 수는 없습니다.

## 음악

- 메뉴: [Thug Street](https://opengameart.org/content/thug-street), KarateStudios (CC0 1.0). 반복되게 자르고 저음을 다듬었다
- 인트로: 50 Over The Speed Limit, HoliznaCC0 (CC0 1.0), [OpenGameArt](https://opengameart.org)의 Retro Wave 모음에서

## 데이터 출처

- 지하철역 좌표: [nemorize](https://gist.github.com/nemorize/ac5f39ff62b6bf82dc496d10c69b2b46) (CC0 1.0)
- 지하철 노선과 역 위치, 영문 이름: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [korea-mcp](https://www.npmjs.com/package/korea-mcp)(MIT)가 정리한 자료에서 골라 `src/js/04b-subway-data.js`에 담았다
- 명지대 건물 윤곽, 둘레 골목과 아파트, 홍제천 물길: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 국립4·19민주묘지의 경계, 연못, 길: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 현대자동차그룹 본사의 자리, 윤곽, 높이: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 코엑스 블록의 건물 윤곽과 층수: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 대학교 13곳의 건물 윤곽, 길, 운동장, 일감호: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 당산철교 선형과 당산역 승강장 배치: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 63빌딩 평면과 높이: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 한국외대 건물 윤곽과 층수, 길, 운동장, 이문동 골목: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL 1.0
- 한강과 하천 물길: [southkorea/seoul-maps](https://github.com/southkorea/seoul-maps) (Apache 2.0)의 행정구역 경계에서 추출해 단순화
- 3D 렌더링: [Three.js](https://threejs.org) r128 (MIT)
