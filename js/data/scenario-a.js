// 시나리오 A — 「결측된 메디컬」
// 숨은 진상: 단장이 스카우트 원문(발목 재발 이력)을 읽고도 회장에게 요약본만 올려 영입을 밀어붙였다.
// 예산 동결 해제 결의서는 미접수, '예산 유용' 제보는 팬게시판 오독에서 시작됐다.

export const SCENARIO_A = {
  id: 'A',
  title: '결측된 메디컬',
  tagline: '"예산은 풀렸다"는 말의 뒷면',
  target: '에밀 카르도소',
  spoiler: '단장 강태윤은 스카우트 원문 보고서(발목 재발·수술 이력)를 받고도, 회장에게는 에이전트가 만든 요약 카드만 올렸다. 재무팀에는 동결 해제 결의서가 접수되지 않았고, 12억 중 실제 집행 여유는 8억(1인 이적료 상한 7억)뿐이다. 기자의 "예산 유용" 제보는 팬게시판에서 재무표를 잘못 읽은 스크린샷이 출처다. 예산 중 2억은 회장이 지인에게서 구두로 빌린 단기 차입금이다.',
  intro: {
    title: '감독 취임 첫 아침',
    body: [
      '2월 27일, 토요일. 프리시즌 이적시장 마감까지 7일.',
      '한강 유나이티드 감독실 책상 위에 서류함이 놓여 있다. 창단 12년 차, 지난 시즌 8팀 중 6위. 이번 겨울 구단이 배정한 이적 예산은 12억 원. 회장은 "팬들이 원하는 공격수를 데려오라"고 했다.',
      '첫 아침부터 서류들이 서로 다른 말을 하고 있다.'
    ]
  },

  clues: {
    a_budget_frozen: { label: '재무 이사: 동결 해제 결의서 미접수 — 구두 승인만으로는 집행 불가', full: '재무 이사는 예산 동결 해제 결의서가 아직 재무팀에 접수되지 않았다고 했다. 구두 승인만으로는 집행할 수 없다고 했다.', topic: 'budget', npc: 'finance' },
    a_medical_ankle: { label: '스카우트: 카르도소는 2026시즌 발목 재발로 22경기 결장·2022년 수술 이력', full: '스카우트는 카르도소가 2026시즌 발목 재발로 22경기 결장했고 2022년 수술 이력이 있다고 보고했다.', topic: 'medical', npc: 'scout' },
    a_agent_omission: { label: '에이전트 요약 카드에만 발목 이력이 없다 — 원문과 요약본이 다르다', full: '스카우트 원문에는 발목 이력이 있는데 에이전트가 만든 요약 카드에는 빠져 있다. 원문과 요약본이 다르다.', topic: 'medical', npc: 'scout' },
    a_quota: { label: '재무 이사: 12억 중 집행 여유 8억 — 1인 이적료 상한 7억 규정', full: '재무 이사는 12억 중 4억은 연봉·운영 예약이라 실제 집행 여유는 8억이고, 1인 이적료 상한은 7억 규정이라고 했다.', topic: 'budget', npc: 'finance' },
    a_captain_grumble: { label: '주장 서동재: 신인 편애·노장 홀대 불만이 라커룸에 퍼졌다', full: '주장은 신인만 밀어준다는 불만이 라커룸에 퍼져 있다고 했다.', topic: 'locker', npc: 'captain' },
    a_rookie_bonus: { label: '한도윤 계약: 출전 15경기 시 보너스 1억 조항 — 출전이 밀리면 이적 고민', full: '한도윤의 계약에는 출전 15경기 시 보너스 1억 조항이 있고, 출전이 밀리면 이적을 고민한다고 했다.', topic: 'youth', npc: 'rookie' },
    a_rookie_offer: { label: '한도윤: 인천 파도 2군 코치에게서 접촉을 받았다', full: '한도윤은 인천 파도 2군 코치에게서 접촉을 받았다고 했다.', topic: 'youth', npc: 'rookie' },
    a_owner_loan: { label: '예산 중 2억은 회장이 지인에게서 구두로 빌린 단기 차입금(문서 없음)', full: '예산 중 2억은 회장이 지인에게서 구두로 빌린 단기 차입금이고 문서가 없다고 했다.', topic: 'board', npc: 'finance' },
    a_reporter_source: { label: '기자의 "예산 유용" 제보 출처는 재무표를 오독한 팬게시판 스크린샷', full: '기자의 예산 유용 제보는 재무표를 잘못 읽은 팬게시판 스크린샷에서 시작됐다고 했다.', topic: 'media', npc: 'fans' },
    a_contract_trap: { label: '계약 특약: 6개월 내 방출 시 위약금 3억 — 에이전트가 발목을 알고 있다는 증거', full: '에이전트의 최종안에는 6개월 내 방출 시 위약금 3억 조항과 메디컬 이의 제기 금지 특약이 있다. 발목을 안다는 뜻이다.', topic: 'transfer', npc: 'scout' },
    a_director_admit: { label: '단장: 스카우트 원문을 받고도 회장에게는 요약본만 올렸다', full: '단장은 스카우트 원문을 받고도 회장에게는 요약본만 올렸다고 실토했다.', topic: 'transfer', npc: 'director' }
  },

  npcLines: {
    owner: {
      opening: '감독, 이른 아침부터 무슨 일인가. 이적은 잘 돌아가고 있겠지?',
      interrogate: {
        budget: ['예산? 내가 구두로 승인했네. 서류는 아랫사람들이 채우는 거야.', '돈 걱정은 재무에나 하게. 나는 결과를 묻는 사람이야.'],
        board: ['내가 이 구단에 얼마나 넣었는지 아나? 이번 시장이 마지막 기회일세.', '경질? 허허, 감독이 먼저 성적을 내야 그 얘기도 나오는 거지.'],
        transfer: ['감독이 직접 나서는 건가? 좋아, 빨리 끝내게. 팬들이 기다린다고.']
      },
      crack: '…차입 얘기는 어디서 들었나. 내가 개인적으로 잠깐 빌린 돈일세. 이적 성공하면 갚으면 되잖아. 이 얘기, 밖에 나가면 안 되네. 알겠나?',
      cross: {
        a_owner_loan: { text: '재무가 그걸 감독에게 말했나? …내가 빌린 2억은 내 문제야. 기사에 나가면 감독, 나는 책임을 묻겠네.', susp: 10, clue: 'a_owner_loan' },
        a_budget_frozen: { text: '결의서? 그건 서류 하나 빠진 거지 무슨 큰일인가. 감독은 이적만 생각하게.', susp: 4 }
      }
    },
    director: {
      opening: '감독님, 부르셨습니까? 카르도소 건은 제가 잘 챙기고 있습니다.',
      weakTopic: 'medical',
      exposeFlag: 'A_director_exposed',
      interrogate: {
        budget: ['예산은 회장님께서 구두로 승인해 주셨습니다. 서류는 제가 오늘 안에 챙기겠습니다.', '결의서요? 절차는 제가 회장실과 조율 중입니다. 감독님은 이적만 집중하시죠.', '재무팀이 아직 접수하지 않았다는 건 알고 있습니다만, 그건 시간 문제입니다.'],
        medical: ['메디컬은 에이전트 측에서 정리해서 보내 줬습니다. 이상 없다고 확인받았습니다.', '발목은 오래된 얘기입니다. 지난 시즌에도 거의 뛰었습니다.', '원문 보고서요? 음… 요약본과 큰 차이는 없을 겁니다.'],
        transfer: ['오늘 저녁 18시가 에이전트 측 마감입니다. 회장님도 빨리 끝내라고 하십니다.', '조건은 나쁘지 않습니다. 이적료 8억, 연봉 2.5억. 이 정도면 잘 잡은 겁니다.']
      },
      crack: '…아, 아닙니다. 제가 원문을 받긴 했습니다. 그런데 회장님께는 요약본만 올렸습니다. 회장님이 발목 얘기를 듣고 바로 접으실까 봐… 제 욕심이었습니다.',
      crackClue: 'a_director_admit',
      cross: {
        a_budget_frozen: { text: '재무 이사 말씀은… 그런데 회장님 구두 승인은 분명히 있었습니다. 서류 철은 제가 오늘 안으로 끝내겠습니다.', susp: 8 },
        a_medical_ankle: { text: '스카우트가 그런 보고를 했습니까? 저는 에이전트가 준 종합 카드만 보고했습니다. …그게 정식 메디컬인 줄 알았습니다.', susp: 14, clue: 'a_agent_omission' },
        a_agent_omission: { text: '…감독님, 잠깐만요. 그건 제가 정리해서 다시 보고드리겠습니다.', susp: 18, expose: 'A_director_omitted', clue: 'a_director_admit' },
        a_quota: { text: '7억 상한요? 그건… 회장님 개인 승인으로 넘길 수 있다고 들었습니다.', susp: 6 },
        a_contract_trap: { text: '방출 조항은 일반적인 조항입니다… 위약금 3억이요? 그건 제가 자세히 못 봤습니다.', susp: 15, expose: 'A_director_omitted', clue: 'a_director_admit' },
        a_director_admit: { text: '…네. 제가 누락했습니다. 회장님께는 죄송하지만 감독님께는 사실대로 말씀드리겠습니다.', susp: 5, expose: 'A_director_omitted' }
      },
      crossTopic: {
        medical: { text: '그 보고는 제가 직접 받았습니다만… 정식 메디컬은 에이전트가 준 카드가 맞습니다.', susp: 6 }
      }
    },
    coach: {
      opening: '감독님, 훈련 30분 남았습니다. 용건만 짧게 하시죠.',
      weakTopic: 'locker',
      exposeFlag: 'A_coach_exposed',
      interrogate: {
        locker: ['주장이 어제 미팅에서 그랬습니다. "신인이 예쁜 강아지 보듯 한다"고요. 선수들 다 들었습니다.', '감독님, 라커룸은 말로 안 됩니다. 누구 편인지 보여 주셔야 해요.', '주장은 베테랑이고, 한도윤은 재능입니다. 둘 다 전술에 필요해요.'],
        transfer: ['카르도소요? 현장에서 한 번도 못 봤습니다. 영상만으로 판단하시면 안 됩니다.', '지난 시즌 결장이 많다는 얘기, 스카우트가 보고했을 텐데요.']
      },
      crack: '감독님이 물으셔서 말하는 겁니다. 주장은 감독님이 아니라 단장이 있는 자리를 못마땅해합니다. 신인 밀어주는 게 단장 작품인 줄 압니다.',
      cross: {
        a_captain_grumble: { text: '그 말은 맞습니다. 다만 주장의 진짜 불만은 따로 있어요. 감독님이 오기 전부터 밀린 거지요.', susp: 2 },
        a_medical_ankle: { text: '저도 발목 얘기는 들었습니다. 훈련장에서 본 몸 상태는 괜찮았는데, 기록은 서류가 말하겠죠.', susp: 0 }
      }
    },
    captain: {
      opening: '감독님, 부르셨습니까. 선수들 앞에서는 조용히 하겠습니다. 여기선 편하게 말하죠.',
      weakTopic: 'locker',
      exposeFlag: 'A_captain_exposed',
      interrogate: {
        locker: ['감독님이 오시고 신인만 예뻐하시니, 10년 뛴 선수들이 뭐가 됩니까.', '제가 다 말하지 않아도 라커룸 분위기는 압니다. 감독님이 선수들 앞에서 말 한 번 해 주셔야겠습니다.', '한도윤은 재능 있죠. 하지만 지금 이 팀을 버티게 하는 건 옛날부터 뛴 사람들입니다.'],
        youth: ['한도윤? 재능은 인정합니다. 근데 20살이 주장 자리를 넘보면 제가 가만있을 줄 압니까.', '애초에 신인 계약에 출전 보너스 1억이라니, 선수들이 수군거립니다.']
      },
      crack: '…솔직히 말할게요. 제가 아내 병원비 때문에 힘든 건 사실입니다. 다른 데서 접촉이 온 것도… 아니, 그건 아닙니다. 그냥 감독님이 밀어내는 줄 알았습니다.',
      cross: {
        a_captain_grumble: { text: '그건 제가 한 말 맞습니다. 감독님이 신인만 예뻐하는 줄 알았으니까요.', susp: 0 },
        a_rookie_bonus: { text: '출전 15경기 보너스요? 처음 듣습니다… 선수들이 아는 건 어디서 난 걸까요.', susp: 3 },
        a_rookie_offer: { text: '그 애가 접촉을 받았다고요? …제가 그랬다면 팀에 남겠습니까. 애는 애고 저는 저입니다.', susp: 5 }
      }
    },
    rookie: {
      opening: '감독님… 부르셨습니까. 저, 뭐 좀 잘못했나요?',
      weakTopic: 'youth',
      exposeFlag: 'A_rookie_exposed',
      interrogate: {
        youth: ['저, 저는 그냥 감독님이 시키는 대로… 출전 15경기 채우면 보너스가 걸려 있어요. 그 얘기를 하면 안 되는 건가요?', '기회만 주시면요… 정말 뭐든 하겠습니다.', '주장님께서… 아, 아닙니다. 아무것도 아닙니다.'],
        locker: ['주장님은 무섭지만, 저는 존경해요. 저는 그냥 열심히 하고 싶은데…'],
        transfer: ['카르도소 선수요? 영상 봤어요. 대단하시더라고요… 저는 아직 멀었죠.']
      },
      crack: '…사실이에요. 인천 파도 2군 코치님이 제 번호를 갖고 계셔서 연락이 왔어요. 출전 시간 얘기하시더라고요. 근데 저는 한강에 남고 싶어요. 감독님만 기회 주시면요.',
      crackClue: 'a_rookie_offer',
      cross: {
        a_rookie_bonus: { text: '그, 그 조항… 아시는군요. 15경기 못 채우면 보너스는 없어요. 그래서 더 불안해요.', susp: 2 },
        a_rookie_offer: { text: '누가 말했어요? …아, 아니, 그냥… 그런 얘기가 있었어요. 죄송합니다.', susp: 8, clue: 'a_rookie_offer' },
        a_captain_grumble: { text: '주장님이 그렇게 말씀하셨을 거예요. 저는… 분위기 맞추려고 한 것뿐인데.', susp: 3 }
      }
    },
    agent: {
      opening: '감독님, 안녕하세요. 임세라입니다. 통화는 짧게 하시죠, 저희 선수 시간이 없습니다.',
      weakTopic: 'medical',
      exposeFlag: 'A_agent_exposed',
      interrogate: {
        medical: ['메디컬은 완벽합니다. 지난 시즌 풀 시즌을 뛰었습니다.', '발목이요? 그런 얘기는 어디서 들으셨습니까. 제가 가진 보고서에는 이상 소견이 없습니다.', '재검사요? 선수가 동의하지 않으면 못 합니다. 다른 구단에 가면 됩니다.'],
        transfer: ['18시까지가 기한입니다. 지금 결정하시죠.', '이적료 8억, 연봉 2.5억, 수수료 10%. 싸게 드리는 겁니다.', '인천 파도에서도 관심을 보였습니다. 솔직히 말씀드리는 겁니다.'],
        budget: ['지급 조건은 회장님과 구두로 정리하기로 했습니다. 서류는 나중에 맞추면 되잖아요.']
      },
      crack: '…감독님, 서류라는 건 만드는 사람 마음입니다. 선수는 정상이고, 저는 정상 서류를 드렸습니다. 그 이상은 말할 게 없습니다.',
      cross: {
        a_medical_ankle: { text: '스카우트 보고서요? 저... 현장 사람 기록은 참고용일 뿐입니다. 제 서류가 공식입니다.', susp: 10 },
        a_contract_trap: { text: '그 조항은 표준입니다. 감독님이 계약서를 너무 안 보시네요.', susp: 8 },
        a_quota: { text: '상한 규정은 구단 내부 문제 아닙니까. 저는 8억을 원합니다.', susp: 4 }
      }
    },
    scout: {
      opening: '감독님, 문기혁입니다. 보고서는 원본 그대로 보셔야 합니다.',
      interrogate: {
        medical: ['제가 원문을 두 번 보냈습니다. 2025시즌 31경기 3결장, 발목. 2026시즌 12경기 22결장, 발목 재발. 2022년 수술 기록도 있습니다.', '에이전트가 준 카드에는 이 내용이 빠져 있습니다. 제가 만든 문서가 아닙니다.', '현장에서 봤을 때도 움직임이 무거웠습니다. 거짓말은 안 합니다.'],
        transfer: ['이 선수를 8억에요? 현장 기준으로는 5억도 과합니다.']
      },
      crack: '제가 사실만 말씀드리면, 요약본은 에이전트 측이 만든 선수 카드입니다. 단장실이 그걸 회장님 보고로 쓴 것 같습니다.',
      cross: {
        a_agent_omission: { text: '그렇습니다. 원문은 제가 따로 보관 중입니다. 필요하시면 다시 보내 드리죠.', susp: 0, clue: 'a_agent_omission' },
        a_medical_ankle: { text: '네, 그대로입니다. 2026시즌 22경기 결장, 발목 재발입니다.', susp: 0 }
      }
    },
    reporter: {
      opening: '감독님, 취재 중입니다. 성함만 잠깐… 아, 이미 알고 있죠. 질문 드릴게요.',
      weakTopic: 'media',
      exposeFlag: 'A_reporter_exposed',
      interrogate: {
        media: ['제보를 받았습니다. 구단 내부에서 예산 일부가 쓰임새 없이 사라졌다는 내용입니다.', '감독님만 진실을 말해 주시면 됩니다. 확인만 해 주시면 기사 안 나갑니다.', '제보 출처? 밝힐 수 없습니다. 마감은 오늘 밤입니다.'],
        board: ['회장님 관련 얘기도 들었습니다만, 확인되면 씁니다.'],
        budget: ['예산 동결이니 유용이니, 서류가 엇갈린다는 것 아닙니까.']
      },
      crack: '…사실은 제보 캡처가 팬게시판에서 돌고 있는 재무표 스크린샷이었습니다. 출처를 확인했어야 했는데 마감이… 솔직히 특종 욕심이었습니다.',
      crackClue: 'a_reporter_source',
      cross: {
        a_reporter_source: { text: '팬게시판 캡처라니… 그건 제가 확인할 얘기입니다. 하지만 출처가 그렇다면 기사를 다시 봐야죠.', susp: 0, clue: 'a_reporter_source' },
        a_owner_loan: { text: '회장실 차입이요? 그건 제가 확인했는지 안 했는지… 확인되면 기사에 쓸 수 있습니다.', susp: 4 },
        a_budget_frozen: { text: '동결 문서와 결의서 미접수… 그거면 기사 각도가 달라집니다.', susp: 0 }
      }
    },
    fans: {
      opening: '감독님, 팬 연합 고만수입니다. 회원 3천 명의 목소리를 전하러 왔습니다.',
      weakTopic: 'media',
      exposeFlag: 'A_fans_exposed',
      interrogate: {
        fans: ['팬 채팅방에 벌써 도는 얘기예요. 카르도소 온다느니, 예산을 횡령했다느니.', '우리 팬들은 감독님을 믿고 싶어요. 근데 구단이 투명하지 않으면 못 참습니다.', '회원들이 벌써 현수막 얘기 하고 있습니다.'],
        media: ['아, 그 스크린샷이요? 제가 재무표를 좀 잘못 읽었습니다… 회원한테 보내다 보니 퍼졌네요.'],
        budget: ['재무표에 2억이 어쩌고 적혀 있던데, 그러니 팬들이 난리죠.']
      },
      crack: '…맞습니다. 스크린샷은 제가 게시판에 올렸어요. 재무표의 동결 4억을 “사라진 2억”으로 잘못 읽은 겁니다. 기자한테도 그 얘기가 간 것 같습니다. 제 잘못이에요.',
      crackClue: 'a_reporter_source',
      cross: {
        a_reporter_source: { text: '네… 제가 잘못 읽었습니다. 회원들한테 팩트로 다시 정정하겠습니다.', susp: 0, clue: 'a_reporter_source' },
        a_quota: { text: '8억이 실제로 쓸 수 있는 돈이었고 4억은 운영 예약이라고요? 그럼 더더욱 팬들한테 설명해 주셔야 합니다.', susp: 0 }
      }
    },
    finance: {
      opening: '감독님, 백서연입니다. 확인하실 숫자가 있으시면 말씀하세요.',
      interrogate: {
        budget: ['현재 상태로는 집행 불가입니다. 동결 해제 결의서가 재무팀에 접수되지 않았습니다. 구두 승인은 회계 근거가 아닙니다.', '12억 중 4억은 연봉·운영 예약분입니다. 실제 집행 여유는 8억, 1인 이적료 상한은 7억 규정입니다.', '8억 이적료는 규정 초과입니다. 회장 개인 승인이든 뭐든 문서가 있어야 합니다.'],
        board: ['그 2억은 장부상 잡혀 있지 않습니다. 회장실에서 따로 관리하는 구두 차입금으로 알고 있습니다.', '회계는 구두를 인정하지 않습니다. 감독님.'],
        transfer: ['카르도소 이적료를 지급하려면 결의서와 상한 승인 두 가지가 필요합니다. 둘 다 없습니다.']
      },
      crack: '제가 확인한 것은 세 가지입니다. 결의서 미접수, 1인 상한 7억 초과, 그리고 회장실 구두 차입금 2억. 세 가지 다 문서가 없습니다.',
      cross: {
        a_owner_loan: { text: '네. 회장실 차입금 2억입니다. 일정표에 따로 잡혀 있죠. 문서는 없습니다.', susp: 0, clue: 'a_owner_loan' },
        a_quota: { text: '12억 중 4억은 운영 예약분. 1인 이적료 상한 7억입니다. 8억은 규정 초과입니다.', susp: 0 },
        a_budget_frozen: { text: '결의서는 아직 재무팀 문서함에 없습니다. 접수된 적이 없어요.', susp: 0 }
      }
    }
  },

  days: [
    // ───────────────────────── D-7 · Day 1
    {
      day: 1, d: 'D-7', date: '2027. 2. 27. 토',
      headline: '이적시장 마감 7일 전 — 첫 아침',
      docs: [
        {
          id: 'A-1-1', sender: 'director', kind: 'memo', priority: 'high', topic: 'transfer',
          title: '에밀 카르도소 영입 건 — 오늘 서명 진행하겠습니다',
          body: [
            '감독님, 새벽에 에이전트 측에서 연락이 왔습니다. 카르도소 영입 건, 회장님 구두 승인까지 받아 두었으니 오늘 서명만 마무리하면 됩니다.',
            '이적료 8억, 연봉 2.5억(2년), 에이전트 수수료 10%. 지난 시즌 6위인 우리가 프리시즌에 이 정도 공격수를 잡는 건 흔치 않습니다. 에이전트 측은 오늘 18시까지 회신을 요구합니다.',
            '예산 결의서는 제가 오늘 안으로 정리하겠습니다. 감독님은 승인만 해 주시면 됩니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 영입 조건 (에이전트 제안)', head: ['항목', '금액·조건'], rows: [['이적료', '8억 원'], ['연봉', '2.5억 원 × 2년'], ['에이전트 수수료', '8,000만 원 (10%)'], ['회신 기한', '오늘 18:00']] },
            { type: 'note', text: '※ 회장님 구두 승인 완료(단장 확인). 결의서는 추후 접수 예정.' }
          ],
          truth: 'exaggerated', clue: null,
          contra: { with: 'A-1-2', clue: 'a_budget_frozen', label: '단장 "예산 확보·서명만" ↔ 재무 "결의서 미접수·집행 불가"' }
        },
        {
          id: 'A-1-2', sender: 'finance', kind: 'email', priority: 'high', topic: 'budget',
          title: '8억 지출 결의 미접수 — 예산은 아직 동결 상태입니다',
          body: [
            '감독님, 재무팀 백서연입니다. 어제 오후 기준으로 예산 동결 해제 결의서가 재무팀에 접수되지 않았습니다.',
            '규정상 구두 승인만으로는 집행할 수 없습니다. 이적료 지급 전에 결의서 접수가 선행되어야 합니다.',
            '단장실에 두 번 문의했지만 "오늘 정리하겠다"는 답변만 받았습니다. 감독님 결재로 진행하시기 전에 확인 부탁드립니다.'
          ],
          attachments: [
            { type: 'table', title: '2027 프리시즌 이적 예산 현황 (재무팀)', head: ['항목', '금액', '상태'], rows: [['배정 예산', '12억 원', '확정'], ['연봉·운영 예약', '4억 원', '사용 제한'], ['동결 해제 결의', '—', '미접수'], ['1인 이적료 상한', '7억 원', '구단 규정']] }
          ],
          truth: 'fact', clue: 'a_budget_frozen'
        },
        {
          id: 'A-1-3', sender: 'scout', kind: 'report', priority: 'normal', topic: 'medical',
          title: '카르도소 현장 보고 — 발목 이력 재확인 요청',
          body: [
            '감독님, 문기혁입니다. 지난주 현지 취재 내용을 보고드립니다.',
            '카르도소는 2026시즌 12경기 출전에 22경기 결장. 부상 부위는 발목 재발입니다. 2022년에도 같은 부위 수술 이력이 있습니다.',
            '제가 지난주 보낸 원문 보고서와 달리, 단장실에서 회장님께 올라간 문서는 요약본이라고 들었습니다. 그 요약본에는 발목 이력이 없습니다. 원문을 다시 확인해 주십시오.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 최근 3시즌 출전·부상 이력 (현장 조사)', head: ['시즌', '출전', '결장', '부상 부위'], rows: [['2024', '28', '6', '허벅지'], ['2025', '31', '3', '발목'], ['2026', '12', '22', '발목 재발 (수술 2022)']] }
          ],
          truth: 'fact', clue: 'a_medical_ankle',
          contra: { with: 'A-1-4', clue: 'a_agent_omission', label: '스카우트 "발목 22경기 결장" ↔ 에이전트 "완벽한 컨디션"' }
        },
        {
          id: 'A-1-4', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '카르도소 선수 오퍼 — 오늘 18시까지 회신 부탁드립니다',
          body: [
            '감독님, 임세라입니다. 카르도소 선수의 메디컬 상태는 완벽합니다. 지난 시즌 풀 시즌을 소화했습니다.',
            '발목? 오래된 얘기이고 지금은 문제없습니다. 저희가 준비한 선수 카드에 소견이 다 적혀 있습니다.',
            '오늘 18시까지 회신이 없으면 인천 파도 쪽 제안을 검토하겠습니다. 서두르시죠.'
          ],
          attachments: [
            { type: 'note', text: '첨부: 선수 요약 카드(에이전트 작성) — 메디컬 특이사항 없음 / 최근 시즌 출전 "풀 시즌" 표기' }
          ],
          truth: 'false'
        },
        {
          id: 'A-1-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '라커룸 분위기 보고 — 주장 서동재가 불만을 드러냈습니다',
          body: [
            '감독님, 오전 미팅에서 서동재 주장이 선수들 앞에서 이렇게 말했습니다. "새 감독이 신인만 예쁜 강아지 보듯 한다."',
            '주장은 베테랑이고 라커룸에서 말을 모읍니다. 오늘 훈련 전에 선수들 앞에서 한마디 해 주셔야 합니다.',
            '전술적으로는 한도윤을 쓰는 게 맞습니다. 하지만 라커룸은 사람이 하는 겁니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_captain_grumble'
        },
        {
          id: 'A-1-6', sender: 'fans', kind: 'message', priority: 'low', topic: 'fans',
          title: '팬 연합 회장 — 카르도소 소문 사실인가요?',
          body: [
            '감독님, 팬 연합 고만수입니다. 회원 채팅방이 난리입니다. "카르도소 온다"는 얘기가 돌고 있어요.',
            '사실이면 회원 3천 명에게 티켓 배너를 올리겠습니다. 아니라면 빨리 정리해 주셔야 팬들이 헛기대 안 하죠.',
            '팬들은 화려한 이름 하나를 기다리고 있습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-1',
        title: '에밀 카르도소 영입 — 오늘 서명을 승인할 것인가',
        brief: '단장은 "예산 확보 완료, 오늘 18시 마감"이라 하고, 재무는 "결의서 미접수"라며, 스카우트는 "발목 이력"을 보고합니다. 서류가 서로 다른 말을 합니다.',
        docIds: ['A-1-1', 'A-1-2', 'A-1-3', 'A-1-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 오늘 서명을 승인한다',
            preview: { board: '▲', fans: '▲', locker: '▼', budget: '▼▼' },
            effects: { board: 3, fans: 6, locker: -2, budget: -80000 },
            flag: 'A_signed_d1',
            outcome: '당신은 서명을 승인했다. 에이전트는 서류를 받아갔고, 재무팀은 결의서 없는 지출에 대해 세 번째 문의를 남겼다. 수석코치는 "발목은 확인하셨습니까"라고 조용히 물었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 유나이티드, 8억 공격수 영입 합의… 발표는 이틀 뒤', body: ['한강 유나이티드가 8억 원의 이적료로 외국인 공격수 에밀 카르도소를 영입하는 데 합의한 것으로 확인됐다.', '구단 관계자는 "회장님이 직접 승인한 카드"라고 말했다. 재무팀 내부에서는 결의서 미접수에 대한 우려가 나온다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 재무 결의서가 접수될 때까지 서명을 미룬다',
            preview: { board: '▼', fans: '▼', locker: '─', budget: '▲' },
            effects: { board: -2, fans: -2, locker: 1, budget: 0 },
            flag: 'A_held_d1',
            outcome: '18시를 넘기자 에이전트는 통화를 끊었다. 단장은 "기회를 놓쳤다"며 안타까워했고, 회장실에서는 곧바로 전화가 왔다. "감독이 결재를 못 하는 견가?"',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '18시 마감 — 에이전트 측이 통화를 끊었습니다', body: ['감독님이 보류를 지시해 서명이 미뤄졌습니다. 에이전트는 "내일 오전이 마지막"이라고 했습니다.', '회장실에서 "감독이 결재를 머뭇거린다"는 얘기가 나옵니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 재무 이사와 단장을 교차 대질한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -3, fans: -1, locker: 1, budget: 0 },
            strongIf: { clue: 'a_budget_frozen' },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'A_director_pressured',
            outcome: '단장은 "오늘 안으로 서류를 끝내겠다"고만 반복했다. 재무 이사는 "결의서가 없는 한 집행 불가"라고 한 줄로 끝냈다. 아직 진상은 드러나지 않았다.',
            outcomeStrong: '재무 이사가 결의서 미접수 사실을 문서로 확인해 줬다. 단장은 얼굴이 굳은 채 "구두 승인은 분명 있었다"고 말하고 자리를 떴다. 회장실은 불쾌해했다.',
            news: { sender: 'finance', kind: 'email', priority: 'normal', title: '교차 대질 결과 — 결의서 미접수 확인서 첨부', body: ['감독님 지시로 단장님과 교차 대질을 진행했습니다. 결의서는 현재까지 미접수임을 다시 확인합니다.', '해당 확인서를 첨부합니다. 지출 전 반드시 결의 절차를 밟아 주십시오.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 책임을 묻고 서류 누락을 지시한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -4, fans: -1, locker: 2, budget: 0 },
            flag: 'A_director_blamed_d1',
            outcome: '단장은 "제가 다 감당하겠습니다"라며 고개를 숙였다. 회장실에서는 "감독이 실무자 기를 죽인다"는 불만이 흘러나왔다.',
            news: { sender: 'owner', kind: 'memo', priority: 'high', title: '감독, 단장을 나무랐다고 들었네', body: ['내 사람을 내 앞에서 혼내는 건 나를 혼내는 것과 같네.', '이적이 틀어지면 그 책임은 감독이 지게. 다음부터는 사람을 아껴 쓰게.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 영입 조건을 팬에게 먼저 공개하고 여론을 묻는다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -1, fans: 3, locker: 0, budget: 0 },
            outcome: '팬 반응은 갈렸다. 일부는 투명함에 환호했고, 일부는 "발표도 전에 조건부터 공개하느냐"고 비판했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 조건 공개 확인했습니다, 그런데…', body: ['감독님이 조건을 먼저 공개해 주신 건 좋습니다. 다만 회원 절반은 "발표도 전에 조건부터?"라며 의아해합니다.', '팬들이 궁금한 건 조건이 아니라 — 저 선수가 정말 우리에게 맞느냐입니다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-6 · Day 2
    {
      day: 2, d: 'D-6', date: '2027. 2. 28. 일',
      headline: '재검사 요구 — 서류의 실체가 드러나기 시작한다',
      docs: [
        {
          id: 'A-2-1', sender: 'owner', kind: 'memo', priority: 'high', topic: 'board',
          title: '감독, 이적은 왜 아직 안 끝났나',
          body: [
            '감독, 어제도 오늘도 서류만 들여다보고 있다고 들었네. 내가 그렇게 구두로 승인해 줬는데 무슨 문제가 있나?',
            '팬들이 원한다고 들었다. 이번 시장에서 실패하면 나는 감독에게 책임을 묻겠네.',
            '내가 돈을 얼마나 넣었는지 알 텐데. 결과로 말하게.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'A-2-2', sender: 'finance', kind: 'report', priority: 'normal', topic: 'budget',
          title: '예산 집행 한도 상세 — 12억의 실체',
          body: [
            '감독님, 어제 문의하신 12억 예산의 실제 집행 가능 범위입니다.',
            '총 배정 12억 중 4억은 연봉·운영 예약분으로 잡혀 있습니다. 실제 집행 여유는 8억이고, 구단 규정상 1인 이적료 상한은 7억입니다.',
            '8억 이적료는 상한을 1억 초과합니다. 규정 예외 승인 문서가 없으면 지급할 수 없습니다.'
          ],
          attachments: [
            { type: 'table', title: '이적 예산 집행 한도 (2027 프리시즌)', head: ['항목', '금액', '비고'], rows: [['배정 예산', '12억', ''], ['연봉·운영 예약', '4억', '사용 제한'], ['집행 가능', '8억', ''], ['1인 이적료 상한', '7억', '구단 규정 제11조'], ['이번 건 초과분', '1억', '예외 승인 필요']] }
          ],
          truth: 'fact', clue: 'a_quota'
        },
        {
          id: 'A-2-3', sender: 'scout', kind: 'letter', priority: 'normal', topic: 'medical',
          title: '원문 보고서 — 회장님 보고에 쓰인 요약본은 제 것이 아닙니다',
          body: [
            '감독님. 한 가지 꼭 말씀드려야겠습니다.',
            '회장님께 올라간 "선수 요약 카드"는 제 원문 보고서가 아닙니다. 에이전트 측이 만든 카드로 보입니다. 원문에는 있는 발목 이력이 그 카드에는 빠져 있습니다.',
            '제 원문은 두 번 보냈습니다. 2022년 발목 수술, 2026년 재발로 22경기 결장. 이 기록이 사라진 경위는 제가 알 수 없습니다.'
          ],
          attachments: [
            { type: 'note', text: '원문 보고서(3쪽) 별첨 — 단장실 수신 2회 확인. 수신 일시: 2/24 09:12, 2/25 17:40.' }
          ],
          truth: 'fact', clue: 'a_agent_omission',
          contra: { with: 'A-1-4', clue: 'a_agent_omission', label: '스카우트 원문 "발목 이력 있음" ↔ 에이전트 카드 "특이사항 없음"' }
        },
        {
          id: 'A-2-4', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '메디컬 재검은 시간 낭비입니다',
          body: [
            '감독님, 어제 보류하셨다며요. 선수는 어제 훈련에서 2골을 넣었습니다. 컨디션 최상입니다.',
            '지금 재검사를 걸면 다른 구단으로 갑니다. 인천 파도는 재검 없이도 된다고 합니다.',
            '18시. 기다리겠습니다. 오늘을 넘기면 저도 감독님을 못 챙겨 드립니다.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'A-2-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '오전 훈련 — 주장과 신인 사이가 예사롭지 않습니다',
          body: [
            '감독님, 오늘 전술 연습에서 주장이 한도윤에게 "그 발재간으로 2부에서 통할 줄 아나"라고 했습니다. 한도윤은 아무 말도 못 하고 훈련을 마쳤습니다.',
            '주장의 불만은 어제 전해 드린 그대로입니다. 선수들 앞에서 감독님이 정리해 주셔야 할 것 같습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_captain_grumble'
        }
      ],
      agenda: {
        id: 'A-2',
        title: '카르도소 메디컬 — 독립 재검사를 요구할 것인가',
        brief: '에이전트 카드에는 "특이사항 없음", 스카우트 원문에는 "발목 재발·22경기 결장". 어느 쪽을 믿을 것인가.',
        docIds: ['A-2-1', 'A-2-2', 'A-2-3', 'A-2-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 독립 기관 메디컬 재검사를 즉시 요구한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 2, budget: 0 },
            strongIf: { clue: 'a_medical_ankle' },
            effectsStrong: { board: -1, fans: 2, locker: 2, budget: 0 },
            flagStrong: 'A_medical_forced',
            outcome: '에이전트는 "선수 동의가 있어야"라며 시간을 벌었다. 재검 일정은 잡히지 않은 채 하루가 갔다.',
            outcomeStrong: '재검에서 발목 재발 이력과 수술 흔적이 확인됐다. 에이전트는 "선수 동의가 있어야"라며 말을 바꿨다. 스카우트 보고서가 맞았다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '독립 재검 결과 — 발목 재발 이력 확인', body: ['독립 기관 재검에서 카르도소의 2022년 발목 수술 흔적과 2026년 재발 이력이 확인됐습니다.', '에이전트가 제출한 선수 카드에는 이 내용이 없습니다. 원문과 대조해 주십시오.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 단장의 설명을 더 들어 보고 결정한다',
            preview: { board: '▲', fans: '▼', locker: '─', budget: '─' },
            effects: { board: 1, fans: -1, locker: 0, budget: 0 },
            outcome: '단장은 "요약본과 원문이 큰 차이 없다"고 설명했다. 재검은 미뤄졌고, 에이전트는 마감 시각을 다시 통보해 왔다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '재검 없이 진행하시는 걸로 알겠습니다', body: ['감독님이 보류하셨으니 재검 없이 진행하는 것으로 알겠습니다.', '서명 마감은 내일 저녁입니다. 그때까지 조건은 유지됩니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트 원문과 에이전트 카드를 문서 대조한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 1, budget: 0 },
            strongIf: { clue: 'a_agent_omission' },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'A_doc_compared',
            outcome: '문서 대조는 원문 3쪽과 카드 1장의 차이를 확인했지만, 누가 카드를 만들었는지는 확정하지 못했다.',
            outcomeStrong: '원문과 카드를 나란히 놓자 차이가 확연했다. 단장이 회장실에 올린 문서는 에이전트 카드였다. 회장실은 "내가 속았나"며 조용해졌다.',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '문서 대조 결과에 대하여 — 해명 드립니다', body: ['대조 결과는 확인했습니다. 다만 요약본은 실무 편의를 위한 것이었고, 누락은 의도가 아니었습니다.', '감독님, 이 건은 조용히 정리하는 것이 모두에게 좋습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 에이전트에게 허위 보고 책임을 추궁한다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: 0, fans: 2, locker: 0, budget: 0 },
            flag: 'A_agent_blamed',
            outcome: '에이전트는 "법적으로 문제없다"며 통화를 끊었다. 곧바로 인천 파도 접근설이 흘러나왔다.',
            news: { sender: 'reporter', kind: 'article', priority: 'normal', title: '한강 U, 에이전트에 "허위 보고" 주장… 협상 파열음', body: ['한강 유나이티드가 카르도소 측 에이전트에게 허위 보고를 문제 삼은 것으로 알려졌다.', '에이전트 측은 "구단이 협상을 망치고 있다"며 반발했다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 메디컬 논란을 언론에 공개한다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -3, fans: 4, locker: 0, budget: 0 },
            flag: 'A_medical_public',
            outcome: '기자 최은채는 흥미를 보였고, 회장실은 전화를 세 번 걸었다. "구단 이미지를 왜 흔드나."',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '"발목 이력 숨겼나" 한강 U 영입 논란 — 팬들 두 편으로', body: ['한강 유나이티드의 공격수 영입 논란에 발목 부상 이력 은폐 의혹이 더해졌다.', '팬 게시판에는 "사고 치기 전에 걸러야"와 "감독이 편애한다"는 글이 섞여 올라왔다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-5 · Day 3
    {
      day: 3, d: 'D-5', date: '2027. 3. 1. 월',
      headline: '라커룸 갈등 — 주장과 신인, 누구 편을 들 것인가',
      docs: [
        {
          id: 'A-3-1', sender: 'captain', kind: 'letter', priority: 'high', topic: 'locker',
          title: '감독님, 선수들 앞에서 말씀 한 번 해 주셔야겠습니다',
          body: [
            '감독님. 제가 이렇게 편지를 드리는 건 처음이네요.',
            '신인만 밀어주신다는 불만이 라커룸에 퍼졌습니다. 10년 넘게 팀을 지킨 선수들이 "우리는 뭔가"라고 합니다. 어제 훈련 뒤에도 선수 셋이 저한테 왔습니다.',
            '감독님이 선수들 앞에서 한 번만 정리해 주시면 됩니다. 하지만 그 전에 — 감독님이 정말 신인만 바라보고 계신 건지 저는 알고 싶습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_captain_grumble'
        },
        {
          id: 'A-3-2', sender: 'rookie', kind: 'message', priority: 'normal', topic: 'youth',
          title: '감독님… 저, 뭐라도 해야 하나요?',
          body: [
            '감독님, 저 한도윤입니다. 주장님께 훈련 때 혼났어요. 제가 뭐를 잘못한 걸까요…',
            '제 계약에 출전 15경기 채우면 보너스 1억 원이 걸려 있어요. 근데 요즘 주장님 눈치 보면, 저 출전이 밀리는 건가 싶어서요.',
            '감독님만 기회 주시면… 저 정말 열심히 할게요.'
          ],
          attachments: [
            { type: 'table', title: '한도윤 선수 계약 요약 (2027 시즌)', head: ['항목', '내용'], rows: [['계약 형태', '신인 2년차'], ['연봉', '4,000만 원'], ['출전 보너스', '시즌 15경기 출전 시 1억 원'], ['이적 협의', '계약 2년 차 종료 전 접촉 시 위약금 없음']] }
          ],
          truth: 'fact', clue: 'a_rookie_bonus'
        },
        {
          id: 'A-3-3', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '주장 기용 문제 — 전술적으로는 신인을 써야 합니다',
          body: [
            '감독님, 솔직히 말합니다. 지금 전술에는 한도윤이 필요합니다. 주장은 체력이 떨어졌고, 스피드 대결에서 밀립니다.',
            '라커룸은 주장 편에 서 달라고 하지만, 그거 들어주면 우리는 또 6위입니다.',
            '기용은 감독님이 정하시되, 결정의 이유는 선수들에게 분명히 말해 주세요.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-3-4', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '취재 요청: 라커룸 내분설',
          body: [
            '감독님, 최은채입니다. 선수 두 명한테 제보를 받았습니다. "감독이 신인만 편애하고 주장을 홀대한다"는 내용입니다.',
            '감독님 답변을 한 줄만 주시면 기사에 담겠습니다. 기사가 나가면 팬 여론이 어떻게 될지 아시겠죠?'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-3-5', sender: 'fans', kind: 'message', priority: 'low', topic: 'fans',
          title: '팬 게시판 — "주장 서동재를 내보내라"는 글이 올라왔습니다',
          body: [
            '감독님, 팬 게시판에 게시글이 200개 넘게 달린 글이 있어요. 제목이 "주장 서동재, 벤치로".',
            '보내 달라는 글도 있지만, 반대로 "감독이 주장을 밀어낸다"는 글도 절반입니다. 팬들이 편이 갈려 있어요.',
            '뭐라도 결정이 나야 팬들도 방향을 잡죠.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-3',
        title: '라커룸 갈등 — 주장 서동재와 신인 한도윤을 어떻게 다룰 것인가',
        brief: '주장은 "감독이 신인만 예뻐한다"며 선수들의 신뢰를 걸고 있습니다. 한도윤은 출전 15경기 보너스가 걸린 계약으로 불안해합니다.',
        docIds: ['A-3-1', 'A-3-2', 'A-3-3', 'A-3-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 주장을 선발로 유지하고 신인은 교체로만 쓴다',
            preview: { board: '─', fans: '▼', locker: '▲', budget: '─' },
            effects: { board: 0, fans: -2, locker: 5, budget: 0 },
            flag: 'A_captain_backed',
            outcome: '주장은 "그렇게 해 주시면 선수들 앞에서 제가 정리하겠습니다"라며 고개를 끄덕였다. 한도윤은 훈련 내내 말이 없었다.',
            news: { sender: 'coach', kind: 'memo', priority: 'normal', title: '한도윤 훈련 태도 — 표정이 어둡습니다', body: ['감독님, 한도윤이 오늘 훈련 내내 말이 없었습니다. 출전 얘기를 꺼내지 않았습니다.', '이대로 두면 겨울에 다른 데서 데려갈지 모릅니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 둘을 따로 불러 대화하고 결정한다',
            preview: { board: '─', fans: '─', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 0, locker: 2, budget: 0 },
            outcome: '두 선수는 각자 할 말을 했다. 갈등은 가라앉았지만 아무것도 정해지지 않았다.',
            news: { sender: 'captain', kind: 'message', priority: 'normal', title: '이야기 잘 들었습니다 — 그런데 선발은요?', body: ['감독님, 어제 말씀은 잘 들었습니다. 그런데 선수들이 묻습니다. "그래서 다음 경기 누가 나오냐"고요.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 주장의 불만이 어디서 시작됐는지 캐본다',
            preview: { board: '─', fans: '─', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 0, locker: 3, budget: 0 },
            strongIf: { clue: 'a_rookie_bonus' },
            effectsStrong: { board: 0, fans: 1, locker: 4, budget: 0 },
            flagStrong: 'A_locker_cleared',
            outcome: '주장은 "그냥 선수들이 그런다고 해서"라며 말을 흐렸다. 불만의 뿌리는 다른 데 있을 수도 있다.',
            outcomeStrong: '주장은 사실 "신인 계약에 1억 보너스가 걸렸다"는 말을 선수들 사이에서 들었다고 했다. 감독의 편애가 아니라 구단의 계약 구조가 갈등의 씨앗이었다.',
            news: { sender: 'rookie', kind: 'message', priority: 'normal', title: '감독님… 선수들이 제 보너스 얘기를 해요', body: ['감독님, 선배들이 제 출전 보너스 1억 얘기를 합니다. 저는 그런 조건을 원한 게 아닌데…', '그냥 뛰고 싶을 뿐이에요.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 주장의 불신 발언을 징계한다',
            preview: { board: '▲', fans: '─', locker: '▼▼', budget: '─' },
            effects: { board: 1, fans: 0, locker: -6, budget: 0 },
            flag: 'A_captain_punished',
            outcome: '주장은 벤치에서 징계를 받아들였지만, 라커룸은 얼어붙었다. 선수들 앞에서 감독을 망신시킨 벌이었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 주장 징계… "라커룸 냉각" 우려', body: ['한강 유나이티드가 주장 서동재에게 징계를 내렸다. 라커룸 내부에서는 "감독이 권위로 누른다"는 말이 흐른다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 선발 원칙을 선수단과 팬 앞에 공개한다',
            preview: { board: '─', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 2, locker: 2, budget: 0 },
            flag: 'A_principle_public',
            outcome: '당신은 전체 미팅에서 "기용은 훈련 성적순"이라고 못 박았다. 주장은 고개를 끄덕였고, 한도윤의 눈이 커졌다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 기용 원칙 공개에 반응이 갈립니다', body: ['"원칙은 좋다"는 글이 대다수지만, "주장을 보호해야지"라는 글도 적지 않습니다.', '팬들은 다음 경기 명단을 기다립니다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-4 · Day 4
    {
      day: 4, d: 'D-4', date: '2027. 3. 2. 화',
      headline: '"예산 유용" 제보 — 기사 초안이 날아왔다',
      docs: [
        {
          id: 'A-4-1', sender: 'reporter', kind: 'article', priority: 'high', topic: 'media',
          title: '[초안] 한강 U, 예산 유용 의혹… 8억 중 2억 행방 "설왕설래"',
          body: [
            '감독님, 기사 초안입니다. 제보에 따르면 구단 이적 예산 일부가 쓰임새 없이 사라졌다는 내용입니다.',
            '24시간 안에 감독님 답변을 주시면 반영하겠습니다. 답변이 없으면 초안대로 나갑니다.',
            '구단 관계자 여러 명이 제보에 이름을 걸었습니다.'
          ],
          attachments: [
            { type: 'note', text: '제보 첨부: 구단 재무표로 보이는 표 스크린샷(해상도 낮음). "동결 4억" 항목 옆에 손글씨로 "2억?" 메모.' }
          ],
          truth: 'exaggerated'
        },
        {
          id: 'A-4-2', sender: 'finance', kind: 'email', priority: 'high', topic: 'board',
          title: '확인 요청하신 "2억"의 출처 — 회장실 단기 차입금입니다',
          body: [
            '감독님, 문의하신 재무표의 "2억" 항목은 이적 예산 내역이 아닙니다.',
            '회장실이 지인에게서 구두로 빌린 단기 차입금 2억 원입니다. 장부에는 비공식 메모로만 잡혀 있고 차입 계약서는 없습니다.',
            '이적 예산 12억과는 별개 계좌이지만, 만기가 프리시즌 직후입니다. 회장실에서 반환을 서두르고 있습니다.'
          ],
          attachments: [
            { type: 'table', title: '수상한 "2억" 항목 추적', head: ['항목', '내역', '문서'], rows: [['출처', '회장실 구두 차입', '없음'], ['용도', '이적 예산 보충 명목', '메모만'], ['만기', '프리시즌 개막 직후', '없음'], ['관련', '이적 예산 12억과 별도 계좌', '—']] }
          ],
          truth: 'fact', clue: 'a_owner_loan'
        },
        {
          id: 'A-4-3', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '차입 얘기는 밖으로 나가면 안 되네',
          body: [
            '감독, 재무가 쓸데없는 걸 파고들었다며 연락이 왔네.',
            '그 2억은 내가 개인적으로 잠깐 빌린 돈일세. 이적이 성공하면 갚으면 되잖아. 기사에 내보내면 나는 책임을 묻겠네.',
            '감독이 알겠다고만 하면 기자 쪽은 내가 정리하겠네.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_owner_loan'
        },
        {
          id: 'A-4-4', sender: 'fans', kind: 'message', priority: 'normal', topic: 'media',
          title: '팬 연합 — 회원들이 재무표 스크린샷을 보고 화가 났습니다',
          body: [
            '감독님, 어제 회원 한 명이 게시판에 "구단 재무표"라며 스크린샷을 올렸습니다. "동결 4억" 옆에 "2억?" 메모가 있는 거예요.',
            '회원들이 이걸 "예산 2억이 사라졌다"로 읽고 난리가 났습니다. 댓글 400개가 달렸어요.',
            '감독님이 직접 해명해 주셔야 합니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-4-5', sender: 'director', kind: 'memo', priority: 'normal', topic: 'media',
          title: '기자 제보 출처 — 팬 연합 쪽으로 들립니다',
          body: [
            '감독님, 기자에게 확인해 보니 제보 캡처가 팬게시판에서 돌고 있는 스크린샷이라고 합니다.',
            '회장실 차입 얘기는 저도 처음 듣습니다. 감독님, 이 건은 회장실에서 조용히 정리하는 게 좋겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-4',
        title: '기자 제보 "예산 유용" — 어떻게 대응할 것인가',
        brief: '기자 초안은 "8억 중 2억 행방불명". 재무 이사는 "그 2억은 회장실 구두 차입금"이라고 합니다. 회장은 "밖으로 내지 마라"고 합니다.',
        docIds: ['A-4-1', 'A-4-2', 'A-4-3', 'A-4-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 기자에게 해명 보도자료를 제출한다',
            preview: { board: '▲', fans: '▼', locker: '─', budget: '─' },
            effects: { board: 2, fans: -2, locker: 0, budget: 0 },
            outcome: '보도자료에는 "예산 유용은 사실이 아니며, 일부 항목은 회장실 별도 관리"라고 적었다. 기자는 "그럼 별도 관리가 뭡니까"라고 되물었다.',
            news: { sender: 'reporter', kind: 'message', priority: 'high', title: '보도자료 확인 — "별도 관리"가 뭡니까?', body: ['감독님, 보도자료는 받았습니다. 다만 "회장실 별도 관리"라는 표현은 해명이 아니라 확인 요청 대상입니다.', '오늘 중 한 줄만 더 주세요. 아니면 "해명 거부"로 씁니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 답변을 미루고 근거 자료를 더 모은다',
            preview: { board: '▼', fans: '▼', locker: '─', budget: '─' },
            effects: { board: -2, fans: -2, locker: 0, budget: 0 },
            outcome: '기자는 마감을 넘겼다며 초안을 그대로 내보냈다. 제목에는 "해명 없음"이 붙었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[속보] 한강 U 예산 의혹 기사 게재 — 구단 "해명 없음"', body: ['구단은 기자 문의에 답변하지 않았다. 기사에는 "회장실 별도 관리"라는 표현과 함께 의혹이 그대로 실렸다.'], }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 재무 이사·팬 연합·기자를 교차 대질해 제보 출처를 추적한다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -2, fans: 1, locker: 0, budget: 0 },
            strongIf: { clue: 'a_owner_loan' },
            effectsStrong: { board: -1, fans: 4, locker: 0, budget: 0 },
            flagStrong: 'A_leak_solved',
            outcome: '재무 이사는 "그 2억은 제가 처리하는 항목이 아니다"라며 말을 아꼈다. 기자는 "출처는 못 밝힌다"고 했다.',
            outcomeStrong: '팬 연합 회장이 "스크린샷은 제가 잘못 읽어 올렸다"고 인정했다. 기자는 제보의 근거가 팬게시판 캡처였음을 확인했다. 오해는 풀렸지만, 회장실 차입금 2억은 결국 드러났다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 게시판에 정정문을 올렸습니다', body: ['감독님, 회원들에게 "예산 유용은 오해였다"고 정정문을 올렸습니다. 댓글 반응이 좋습니다.', '다만 회원들이 묻습니다. "그럼 회장님 차입금 2억은 뭐냐"고요.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 제보 대응 실패 책임을 묻는다',
            preview: { board: '▼', fans: '─', locker: '─', budget: '─' },
            effects: { board: -3, fans: 0, locker: 0, budget: 0 },
            outcome: '단장은 "제보가 팬게시판에서 온 건 저도 나중에 알았습니다"라고 말했다. 회장실은 "또 사람을 나무란다"며 불쾌해했다.',
            news: { sender: 'director', kind: 'memo', priority: 'normal', title: '감독님 지적은 새겨듣겠습니다만', body: ['다만 제보의 출처를 제가 통제할 수는 없습니다.', '회장실에서 "감독이 실무진을 자꾸 문책한다"는 말씀이 나왔습니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 팬 연합에 재무표 원문을 공개하고 설명한다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -1, fans: 3, locker: 0, budget: 0 },
            outcome: '팬 연합 회장은 원문을 봤지만 "어디에 2억이 적혀 있냐"며 더 캐물었다. 일부는 납득, 일부는 더 의심했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 원문은 봤습니다만, 2억 얘기가 계속 돕니다', body: ['회원 절반은 "투명하다"며 칭찬했고, 절반은 "2억이 어디 있느냐"고 물습니다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-3 · Day 5
    {
      day: 5, d: 'D-3', date: '2027. 3. 3. 수',
      headline: '신인 한도윤의 이적 요청 — 그리고 팬 연합의 사과',
      docs: [
        {
          id: 'A-5-1', sender: 'rookie', kind: 'letter', priority: 'high', topic: 'youth',
          title: '감독님, 다른 구단에서 연락이 왔습니다',
          body: [
            '감독님, 저 한도윤입니다. 이렇게 편지로 드리는 건 정말 죄송한데, 말로 하면 자꾸 울컥해서요.',
            '인천 파도 2군 코치님이 제 번호를 갖고 계셔서 연락이 오셨어요. "출전 시간 보장해 주겠다"고 하셨어요.',
            '저는 한강에 있고 싶어요. 그런데 제 출전 15경기 보너스도 걸려 있고, 주장님 눈치도 보이고… 감독님이 저를 어떻게 생각하시는지 한 번만 말해 주세요.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_rookie_offer'
        },
        {
          id: 'A-5-2', sender: 'fans', kind: 'message', priority: 'normal', topic: 'media',
          title: '팬 연합 회장 — 어제 스크린샷은 제가 잘못 읽었습니다',
          body: [
            '감독님, 고만수입니다. 얼굴 들 자리가 없네요. 재무표의 "동결 4억"을 제가 "사라진 2억"으로 잘못 읽었습니다.',
            '회원들에게는 제가 직접 정정문을 올리겠습니다. 그런데 기자랑 이야기하다 보니 그 스크린샷이 넘어갔어요. 제 불찰입니다.',
            '팬들이 오해를 풀 수 있게, 감독님이 공식으로 한 번만 말해 주십시오.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_reporter_source'
        },
        {
          id: 'A-5-3', sender: 'agent', kind: 'message', priority: 'high', topic: 'transfer',
          title: '카르도소 건 — 선수 측이 지쳤습니다. 오늘 결정 없으면 인천으로 갑니다',
          body: [
            '감독님, 같은 얘기 반복하게 만들어 죄송합니다. 선수 측이 지쳤습니다.',
            '오늘 결정 없으면 인천 파도로 보내겠습니다. 그쪽은 재검 요구가 없어서 편하다고 하네요.',
            '18시. 이번이 마지막입니다.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'A-5-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'youth',
          title: '한도윤은 올 시즌 주전감입니다',
          body: [
            '감독님, 훈련 지표를 보십시오. 20미터 스프린트 팀 1위, 슈팅 정확도 1위, 수비 가담 거리도 상위입니다.',
            '주장이 신경 쓰이신다면 제가 중간에서 정리하겠습니다. 하지만 한도윤을 놓치면 이번에 우리는 아무것도 얻는 게 없습니다.'
          ],
          attachments: [
            { type: 'table', title: '프리시즌 훈련 지표 상위 3인 (수석코치)', head: ['항목', '1위', '2위', '3위'], rows: [['20m 스프린트', '한도윤', '고민서', '박태호'], ['슈팅 정확도', '한도윤', '에밀 후보 없음', '김재훈'], ['수비 가담', '서동재', '한도윤', '이동현']] }
          ],
          truth: 'fact'
        },
        {
          id: 'A-5-5', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '예산 의혹 기사 마감 — 답변 없으면 초안대로 나갑니다',
          body: [
            '감독님, 최은채입니다. 오늘 밤 마감입니다. 답변이 없으면 초안대로 내보내겠습니다.',
            '참고로 팬 연합 쪽에서 "제가 잘못 읽었다"는 얘기가 돌고 있어요. 제보의 출처가 그쪽이었나요?'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-5',
        title: '한도윤의 이적 요청 — 신인을 어떻게 다룰 것인가',
        brief: '한도윤은 인천 파도 2군 코치에게서 접촉을 받았습니다. 수석코치는 "올 시즌 주전감"이라 하고, 주장은 그의 출전을 탐탁지 않게 봅니다.',
        docIds: ['A-5-1', 'A-5-2', 'A-5-3', 'A-5-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 출전 15경기 보장과 주전 경쟁을 약속한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -1, fans: 3, locker: 2, budget: 0 },
            flag: 'A_rookie_promise',
            outcome: '한도윤은 "감독님… 정말이에요?"라며 울먹였다. 주장은 "그럼 저는 언제 나옵니까"라고 조용히 물었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'normal', title: '한강 U, 신인 한도윤 “주전 경쟁” 약속… 팬들 환호', body: ['한강 유나이티드가 신인 공격수 한도윤에게 출전 기회를 보장하는 방침을 정했다.', '팬 게시판에는 "이제야 뭘 좀 한다"는 반응이 이어졌다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 시즌 준비가 끝난 뒤 결정한다',
            preview: { board: '─', fans: '▼', locker: '▼', budget: '─' },
            effects: { board: 0, fans: -1, locker: -2, budget: 0 },
            outcome: '한도윤은 고개를 끄덕였지만, 에이전트가 아닌 신인 본인이 직접 인천 파도 2군 코치와 통화했다는 얘기가 그날 오후 들렸다.',
            news: { sender: 'coach', kind: 'memo', priority: 'high', title: '한도윤, 오늘 훈련 후 인천 쪽 인사와 통화한 듯합니다', body: ['감독님, 한도윤이 훈련 뒤 누군가와 통화하며 울었습니다. 이대로 두면 겨울이 아니라 다음 주에 떠날 겁니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 인천 파도 접촉이 정식 오퍼인지 확인한다',
            preview: { board: '─', fans: '─', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 0, locker: 1, budget: 0 },
            strongIf: { clue: 'a_rookie_offer' },
            effectsStrong: { board: 0, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'A_rookie_verified',
            outcome: '접촉은 확인할 수 없었지만, 한도윤의 말은 흔들리지 않았다. 그는 그저 기회를 기다리고 있었다.',
            outcomeStrong: '인천 파도 2군 코치는 공식 오퍼가 아닌 "단순 안부"라고 부인했다. 한도윤은 "저는 한강에 남고 싶다"고 다시 말했다.',
            news: { sender: 'rookie', kind: 'message', priority: 'normal', title: '감독님, 저는 한강에 남겠습니다', body: ['확인까지 해 주셔서 감사해요. 저는 한강에서 뛰겠습니다. 감독님 믿을게요.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 이적 요청 시도에 책임을 묻는다',
            preview: { board: '─', fans: '▼', locker: '▼▼', budget: '─' },
            effects: { board: 0, fans: -2, locker: -5, budget: 0 },
            outcome: '한도윤은 울면서 나갔다. 라커룸에서는 "감독이 애한테 뭘 그렇게 하냐"는 말이 돌았다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 신인 "울고 나갔다"… 라커룸 동요', body: ['한도윤이 감독 면담 뒤 눈물을 보였다는 목격 담이 나왔다. 선수들 사이에서 감독에 대한 불만이 커지고 있다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 신인 육성 계획을 팬 앞에 발표한다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: 0, fans: 3, locker: 1, budget: 0 },
            outcome: '당신은 "한도윤은 한강의 미래"라고 공개했다. 팬들은 환호했고, 주장은 "미래는 지금을 지키는 사람들이 만드는 건데"라고 혼잣말했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 신인 육성 발표 환영합니다', body: ['"감독님이 드디어 뭘 보여주셨다"는 반응이 많습니다.', '한 가지, 주장에 대한 말도 함께 해 주셨으면 합니다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-2 · Day 6
    {
      day: 6, d: 'D-2', date: '2027. 3. 4. 목',
      headline: '에이전트 최종안 — 특약 조항, 그리고 마지막 카드',
      docs: [
        {
          id: 'A-6-1', sender: 'agent', kind: 'letter', priority: 'high', topic: 'transfer',
          title: '카르도소 계약 최종안 — 방출 조항 1억, 비밀유지 특약 포함',
          body: [
            '감독님, 마지막 조건입니다. 이 내용으로 내일 오전까지 사인해 주십시오.',
            '이적료 8억(4억 분할), 연봉 2.5억, 에이전트 수수료 8천만. 그리고 특약 두 가지 — 6개월 내 방출 시 위약금 3억, 메디컬 관련 이의 제기 금지 조항입니다.',
            '표준 조항입니다. 급할수록 꼼꼼히 보셔야겠지만요.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 최종 제안 (에이전트)', head: ['조항', '내용'], rows: [['이적료', '8억 (3년 분할)'], ['연봉', '2.5억 × 2년'], ['방출 조항', '6개월 내 방출 시 위약금 3억'], ['메디컬 특약', '메디컬 관련 이의 제기 금지'], ['회신 기한', '내일 오전 10시']] }
          ],
          truth: 'omitted'
        },
        {
          id: 'A-6-2', sender: 'finance', kind: 'email', priority: 'high', topic: 'transfer',
          title: '계약서 검토 의견 — 비밀유지 특약과 방출 위약금은 위험합니다',
          body: [
            '감독님, 최종안을 검토했습니다. 결론부터 말씀드리면 서명하시면 안 됩니다.',
            '메디컬 이의 제기 금지 조항은 선수 부상 이력을 다툴 수 없게 만듭니다. 방출 조항의 위약금 3억은 예산 한도를 넘습니다.',
            '에이전트가 왜 이 조항을 넣었는지 생각해 보십시오. 그는 선수의 몸에 대해 뭔가 알고 있습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_contract_trap'
        },
        {
          id: 'A-6-3', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 내일이면 끝이야. 서명하게',
          body: [
            '감독, 애먼 조항 가지고 뭘 그렇게 고민하나. 내가 다 알아서 하라고 했잖나.',
            '내일 오전까지 사인 못 하면 감독 책임이다. 내가 팬들한테 뭐라고 말하겠나.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'A-6-4', sender: 'scout', kind: 'report', priority: 'normal', topic: 'medical',
          title: '방출 조항 1억? 아닙니다 — 위약금 3억은 에이전트가 발목을 안다는 증거입니다',
          body: [
            '감독님, 최종안을 봤습니다. 6개월 내 방출 시 위약금 3억 — 이건 정상 조항이 아닙니다.',
            '발목 재발 이력이 있는 선수에게 이런 조항을 넣는 건, "재발해도 우리 책임 아니다"라는 뜻입니다. 에이전트는 발목을 알고 있습니다.',
            '스카우트로서 마지막으로 말씀드립니다. 이 조항에 서명하시면 나중에 발목이 터져도 구단이 3억을 더 냅니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'a_contract_trap'
        },
        {
          id: 'A-6-5', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '마감 기사 — 특약 내용을 확인했습니다',
          body: [
            '감독님, 최종 계약안 내용을 확인했습니다. "메디컬 이의 제기 금지"에 "방출 위약금 3억"이라니, 이거 기사로 쓸 만합니다.',
            '내일 아침 발표 전에 감독님 입장을 한 줄 주시면 좋겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-6',
        title: '카르도소 최종 계약 — 비밀유지 특약 포함, 서명할 것인가',
        brief: '최종안에는 6개월 내 방출 시 위약금 3억, 메디컬 이의 제기 금지 조항이 들어 있습니다. 재무와 스카우트는 "서명하지 말라"고 합니다.',
        docIds: ['A-6-1', 'A-6-2', 'A-6-4', 'A-6-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 최종안 그대로 서명한다',
            preview: { board: '▲', fans: '▲▲', locker: '▼', budget: '▼▼' },
            effects: { board: 2, fans: 4, locker: -2, budget: -80000 },
            flag: 'A_signed_d6',
            outcome: '당신은 최종안에 사인했다. 에이전트는 웃으며 서류를 가져갔고, 재무 이사는 말없이 서류철을 덮었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 카르도소 계약 체결… 특약 조항 논란은 계속', body: ['한강 유나이티드가 카르도소와 2년 계약을 체결했다. 다만 "메디컬 이의 제기 금지" 특약에 대한 내부 반발이 남아 있다.', '스카우트 부서는 "발목 이력이 조항에 반영됐다"고 주장했다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 특약을 빼는 조건으로 재협상한다',
            preview: { board: '▼', fans: '─', locker: '─', budget: '─' },
            effects: { board: -2, fans: -1, locker: 0, budget: 0 },
            flag: 'A_renegotiate',
            outcome: '에이전트는 "특약 없이는 연봉 3억"이라고 맞섰다. 협상은 개막 전날까지 이어졌다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '특약 제거 시 연봉 3억 — 최종 회신 요청', body: ['특약을 빼는 대신 연봉 3억, 이적료 8억을 요구합니다. 이게 마지막입니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트·재무와 특약 조항의 진상(발목 이력)을 재확인한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 1, budget: 0 },
            strongIf: { clue: 'a_contract_trap' },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'A_trap_exposed',
            outcome: '스카우트는 "이 조항 자체가 이상하다"고 했지만, 에이전트가 발목을 알고 있다는 증거는 아직 확인되지 않았다.',
            outcomeStrong: '스카우트와 재무가 나란히 확인했다. 방출 위약금 3억 조항은 발목 재발 이력을 전제로 한 것이다. 에이전트는 "표준"이라고만 했다. 진상이 문서로 굳어졌다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '특약 조항 분석 보고 — 발목 리스크를 전제한 계약', body: ['위약금 3억 조항은 발목 재발 리스크를 구단에 전가하는 구조입니다.', '원문 보고서와 대조하면, 에이전트가 발목 이력을 알고 조항을 설계했음이 확실합니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 원문 누락 책임을 추궁하고 경위를 쓴다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 2, locker: 2, budget: 0 },
            strongIf: { anyClue: ['a_agent_omission', 'a_medical_ankle'] },
            effectsStrong: { board: -1, fans: 4, locker: 3, budget: 0 },
            flagStrong: 'A_director_omitted',
            clueStrong: 'a_director_admit',
            outcome: '단장은 "요약본은 실무 편의였습니다. 누락은 제가 한 게 아닙니다"라고 말끝을 흐렸다.',
            outcomeStrong: '스카우트 원문과 에이전트 카드를 나란히 놓자 단장은 입을 열었다. "제가 원문을 받고도 회장님께 요약본만 올렸습니다." 진상이 공개됐다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 단장 "발목 이력 누락… 회장에 요약본만 올렸다"', body: ['한강 유나이티드 단장이 스카우트 원문 보고서를 회장에게 올리지 않은 것으로 확인됐다.', '구단 내부에서는 "누가 무엇을 알고 있었나"에 대한 조사 요구가 나왔다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 계약 조건과 특약을 전면 공개한다',
            preview: { board: '▼', fans: '▲▲', locker: '─', budget: '─' },
            effects: { board: -3, fans: 4, locker: 0, budget: 0 },
            flag: 'A_terms_public',
            outcome: '특약 내용이 공개되자 팬 연합은 "이런 계약은 안 된다"며 구단에 항의했다. 회장실은 "감독이 판을 다 뒤집는다"며 격분했다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — "이런 특약은 안 됩니다" 구단에 항의문', body: ['회원 3천 명 중 2,700명이 "특약 철회" 서명에 이름을 올렸습니다.', '감독님, 팬들은 감독님 편입니다.'] }
          }
        ]
      }
    },

    // ───────────────────────── D-1 · Day 7
    {
      day: 7, d: 'D-1', date: '2027. 3. 5. 금',
      headline: '이적시장 마감 전날 — 최종 결재',
      docs: [
        {
          id: 'A-7-1', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '마감 전 마지막 질문 — 내일 아침 기자회견 나오시나요',
          body: [
            '감독님, 이적시장 마감이 내일입니다. 내일 아침 구단 발표가 있으면 기자회견이 있을 거라는데요.',
            '감독님이 직접 나와서 말씀해 주시면 제 기사도 정리됩니다. 무엇을 결정하셨든, 이유만 말씀해 주세요.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-7-2', sender: 'owner', kind: 'memo', priority: 'high', topic: 'board',
          title: '내일 아침까지 최종 결정을 내놓게',
          body: [
            '감독, 시장이 내일 닫힌다. 카르도소를 데려올 것인가, 말 것인가. 내일 아침까지 결론을 내놓게.',
            '내가 바라는 건 하나야 — 팬들이 뭐라도 기대할 만한 것을 가져오는 것. 그게 아니라면 감독 자리에 대한 얘기가 나올 걸세.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'A-7-3', sender: 'director', kind: 'memo', priority: 'normal', topic: 'transfer',
          title: '감독님, 최종 결정만 남았습니다',
          body: [
            '감독님, 그동안 벌어진 일은 모두 제 부덕입니다. 다만 마지막 한 가지만 말씀드립니다.',
            '카르도소를 데려오지 않으면 이번 시장에서 우리는 아무 공격수도 얻지 못합니다. 데려오면 조건이 있습니다.',
            '어느 쪽이든 감독님이 결정하시면 따르겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-7-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '최종 훈련 보고 — 한도윤 컨디션 최고, 주장도 자리 잡았습니다',
          body: [
            '감독님, 어제 훈련에서 한도윤이 해트트릭을 했습니다. 주장은 후배들을 다독였습니다.',
            '라커룸 분위기는 이번 주 들어 가장 좋습니다. 내일 결정만 잘 내리시면 됩니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'A-7-5', sender: 'fans', kind: 'message', priority: 'normal', topic: 'fans',
          title: '팬 연합 — 내일 발표를 기다립니다',
          body: [
            '감독님, 회원들 모두 내일 발표를 기다리고 있습니다. 어떤 결정이든 팬들은 이유를 알고 싶어 합니다.',
            '감독님이 소신대로 하시면, 팬들은 따라가겠습니다. 진짜로요.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'A-7',
        title: '프리시즌 이적시장 최종 결재',
        brief: '7일의 서류가 모두 책상 위에 있다. 카르도소를 데려올 것인가, 거르고 전력으로 갈 것인가, 아니면 진상을 끝까지 밝혀 팬 앞에 세울 것인가.',
        docIds: ['A-7-1', 'A-7-2', 'A-7-3', 'A-7-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 카르도소 영입을 최종 승인한다',
            preview: { board: '▲', fans: '▲▲', locker: '▼', budget: '▼▼' },
            effects: { board: 4, fans: 5, locker: -2, budget: -80000 },
            flag: 'A_final_signed',
            outcome: '당신은 최종 결재란에 서명했다. 에이전트는 웃으며 악수를 했다. 스카우트는 조용히 고개를 저었다.',
            news: null
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 이번 시장 영입을 접고 한도윤 중심으로 간다',
            preview: { board: '▼', fans: '▼', locker: '▲', budget: '▲▲' },
            effects: { board: -3, fans: -3, locker: 4, budget: 0 },
            flag: 'A_final_withdrawn',
            outcome: '당신은 이적을 접었다. 예산 8억은 지켜졌고, 라커룸은 안도했다. 팬들은 "이번 겨울엔 아무것도 없나"라며 아쉬워했다.',
            news: null
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 7일간의 모든 서류를 공개 검증하고 진상을 확정한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['A_director_omitted', 'A_trap_exposed', 'A_doc_compared', 'A_medical_forced'] },
            effectsStrong: { board: -1, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'A_truth_final',
            outcome: '당신은 "확인된 사실만" 검증을 지시했다. 몇 가지는 확인됐지만, 단장의 누락까지는 아직 확정되지 않았다.',
            outcomeStrong: '확인된 서류가 한자리에 모였다. 발목 이력 누락, 특약의 의미, 결의서 미접수, 그리고 2억 차입금. 당신은 이 모든 것을 기자회견에서 밝히기로 했다.',
            news: null
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 책임을 묻고 에이전트와의 계약을 파기한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '▲' },
            effects: { board: -4, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['A_director_omitted'] },
            effectsStrong: { board: -2, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'A_blame_final',
            outcome: '단장은 "제가 물러나겠습니다"라고 말하며 책상 위 서류를 정리했다. 에이전트와의 계약은 파기됐다.',
            outcomeStrong: '진상이 확인된 상태에서 당신은 단장에게 책임을 물었다. 단장은 물러섰고, 에이전트와의 계약은 파기됐다. 팬들은 "감독이 결국 해냈다"며 술렁였다.',
            news: null
          },
          {
            key: 'public', tone: 'public', label: '공개 — 내일 기자회견에서 7일간의 진실을 모두 밝힌다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 5, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['A_director_omitted', 'A_trap_exposed'] },
            effectsStrong: { board: 0, fans: 6, locker: 3, budget: 0 },
            flagStrong: 'A_truth_final',
            outcome: '당신은 기자회견을 열기로 했다. 무엇을 밝히느냐에 따라 팬들의 반응은 갈릴 것이다.',
            outcomeStrong: '당신은 기자회견에서 7일간의 기록을 전부 공개하기로 했다. 누가 무엇을 누락했고, 어떤 조항이 왜 위험했는지. 팬들은 숨죽여 들었다.',
            news: null
          }
        ]
      }
    }
  ],

  endings: [
    {
      id: 'A_dismissed', when: (s) => s.meters.board <= 0,
      title: '보드의 칼 — 시즌 개막 전 경질',
      badge: 'BAD ENDING',
      speech: '“감독님, 회장님께서 오늘 아침 서류를 받으셨습니다. 경질입니다. …7일 동안 수고 많으셨습니다.” 기자회견장은 예정대로 열렸지만, 단상에 오른 사람은 당신이 아니었다. 회장실은 “팬들이 원하는 걸 가져오지 못했다”고만 말했다. 발목 이력은 여전히 요약본 속에 묻혀 있다.'
    },
    {
      id: 'A_locker', when: (s) => s.meters.locker <= 0,
      title: '라커룸의 반란 — 주장의 공개 이적 요청',
      badge: 'BAD ENDING',
      speech: '“감독님, 선수들이 오늘 아침 서명을 모았습니다. 주장 서동재, 공개 이적 요청입니다.” 라커룸은 감독의 말을 듣지 않았다. 7일간의 결재 기록은 벽에 걸린 명단보다 힘이 없었다. 시즌 개막을 앞두고, 한강 유나이티드는 감독 없이 훈련을 시작했다.'
    },
    {
      id: 'A_truth_hero', when: (s) => s.flags.A_truth_final || s.flags.A_director_omitted || s.flags.A_trap_exposed,
      title: '진실의 값 — 팬이 뽑은 새 얼굴',
      badge: 'TRUE ENDING',
      speech: '“7일 동안 서류는 서로 다른 말을 했습니다. 저는 어느 쪽이 아니라, 확인된 사실을 믿기로 했습니다.” 당신은 기자회견장에서 발목 이력 누락과 특약의 의미를 차례로 밝혔다. 회장은 끝까지 불편해했지만, 팬들은 당신의 손을 들었다. 이적시장의 마지막 날, 한강은 ‘돈으로 산 이름’이 아니라 ‘진실을 밝힌 감독’을 얻었다.'
    },
    {
      id: 'A_rookie_era', when: (s) => s.flags.A_rookie_promise && s.meters.locker >= 55 && s.meters.fans >= 52,
      title: '소년에서 주장으로 — 한도윤의 겨울',
      badge: 'GOOD ENDING',
      speech: '“올 시즌 우리의 새 얼굴은 한도윤입니다.” 당신은 8억의 이름을 거르고, 20살 신인에게 기회를 주었다. 라커룸은 안도했고, 팬들은 새로운 스토리에 열광했다. 7일 뒤, 한도윤은 첫 경기에서 골을 넣었다. 감독실 책상 위에는 그날의 스포츠 신문 한 장이 놓여 있다.'
    },
    {
      id: 'A_winter_king', when: (s) => s.flags.A_final_signed && s.meters.fans >= 60 && s.meters.board >= 55,
      title: '겨울의 왕 — 화려한 이름, 남겨진 숙제',
      badge: 'GOOD ENDING',
      speech: '“팬 여러분, 카르도소가 한강에 옵니다.” 발표와 함께 관중석이 들썩였다. 8억의 이름은 예상대로 강력했다. 다만 메디컬 서류 한 장이 여전히 당신의 책상 서랍에 놓여 있다. 발목에 이상이 생기는 날, 이 이름의 값이 다시 계산될 것이다.'
    },
    {
      id: 'A_quiet', when: () => true,
      title: '조용한 겨울 — 아무도 책임지지 않은 이적시장',
      badge: 'NORMAL ENDING',
      speech: '“이번 프리시즌은 신중하게 진행했습니다.” 이적시장은 아무 일도 없이 닫혔고, 책상 위 서류들은 그대로 서류철에 들어갔다. 회장은 만족하지 않았고, 팬들은 이유를 알고 싶어 했다. 감독실의 7일은 그렇게 조용히 지나갔다.'
    }
  ]
};
