# 확인 방법

2026-12-24부터 쓰는 절차다. 이전 엔진의 기록은 QA-update.md 아래쪽에 있다.

| 명령(저장소 루트) | 확인하는 것 |
|---|---|
| `node tests/static-check.cjs` | 문법, 중복 id, 대표 주소, 공유 이미지 크기, three.js 라이선스 |
| `node tests/play-check.cjs` | 일시정지·종료·다시 하기·결과 사진·공유 링크 재현·건너뛰기·8판 뒤 메모리·모션 줄이기·WebGL 없는 기기 |
| `node tests/button-check.cjs` | 네 게임의 대기·경기·결과 화면에서 보이는 단추를 모두 눌러 오류가 나는지 |
| `node tests/fair.mjs coin` / `tread` | 입력 순서별 당첨 분포(카이제곱, 5% 기준) |
| `node tests/fair-new.mjs pin 5000 "2,3,6" "last,first"` / `claw` | 네온 핀볼과 인형뽑기의 입력 순서별 당첨 분포. 판을 다시 짜는 과정까지 포함한다 |
| `node tests/sim-pin.mjs "2,3,6,8" 80` / `sim-claw.mjs` | 경기 길이, 막힘, 막대에 튕긴 횟수, 돌발 장치 횟수 |
| `node tests/glare.cjs pin` / `claw` / `coin` / `tread` | 경기 화면의 밝기와 번쩍임. 하얗게 뜨는 면적 1% 이하, 화면의 5% 넘게 번쩍이는 횟수 0이면 PASS |
| `node tests/sim-coin.mjs 400 24 last,first base,alt 3,4,5,6,8` | 경기 길이와 끝나기 직전 예측 확률 |
| `node tests/sim-tread.mjs 400 24 first,last base 3,4,6,8` | 위와 같음(러닝머신) |

play-check에는 playwright와 Chrome이 필요하다. 화면을 바꾸면 390×844, 375×667, 320×568, 844×390, 1440×900에서 대기·경기·사건·결승·결과를 눈으로 확인한다.

자동 시험은 소프트웨어로 그린 화면에서 돈다. 실제 휴대폰의 끊김, 발열, 소리와 카카오톡 공유는 따로 확인한다.
