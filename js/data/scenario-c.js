// 시나리오 C — 「주장의 거래」
// 숨은 진상: 주장 서동재가 인천 파도와 비밀 접촉 중이고, 에이전트 임세라가 그를 알선해 수수료를 노린다.
// 카르도소의 '인천 오퍼'는 에이전트가 지어낸 미끼. 단장은 주장 매각(3억)으로 예산 확보를 제안했다.

export const SCENARIO_C = {
  id: 'C',
  title: '주장의 거래',
  tagline: '8억의 이름 뒤에 숨은 3억의 거래',
  target: '에밀 카르도소',
  spoiler: '주장 서동재가 인천 파도 관계자와 비밀 접촉 중이며, 에이전트 임세라가 둘을 연결해 알선 수수료를 노린다. 카르도소의 "인천 오퍼"는 에이전트가 지어낸 미끼다. 단장 강태윤은 주장 매각(이적료 3억)으로 예산을 확보하려 했다. 주장의 이유는 아내 병원비. 신인 한도윤은 주장 공백을 메울 준비가 되어 있다.',
  intro: {
    title: '감독 취임 첫 아침',
    body: [
      '2월 27일, 토요일. 프리시즌 이적시장 마감까지 7일.',
      '한강 유나이티드 감독실 책상 위에 서류함이 놓여 있다. 이번 겨울 구단의 이적 예산은 12억 원.',
      '첫 장은 단장의 영입 보고서. 그 아래에, 평소에는 오지 않을 편지 한 장이 끼어 있다. 발신인 — 주장 서동재.'
    ]
  },

  clues: {
    c_reporter_track: { label: '기자: 주장 서동재가 인천 파도 관계자와 접촉하는 현장을 목격했다', full: '기자가 주장 서동재가 인천 파도 관계자와 만나는 현장을 목격했다고 했다.', topic: 'media', npc: 'reporter' },
    c_captain_fee: { label: '재무: 주장 이적료 3억이면 예산 확보 가능 — 다만 예산 규정상 별도 승인 필요', full: '재무는 주장의 이적료 3억이면 예산 확보가 가능하지만 별도 승인이 필요하다고 했다.', topic: 'budget', npc: 'finance' },
    c_director_plan: { label: '단장: 주장을 3억에 매각해 예산을 확보하자고 제안했다', full: '단장이 주장을 3억에 매각해 예산을 확보하자고 제안했다고 했다.', topic: 'transfer', npc: 'director' },
    c_rookie_ready: { label: '한도윤: 주장 공백을 메울 준비가 되어 있다 — 코치도 "준비됐다"고 확인', full: '한도윤은 주장 공백을 메울 준비가 되어 있고, 수석코치도 준비됐다고 확인했다.', topic: 'youth', npc: 'coach' },
    c_fans_split: { label: '팬 연합: 주장 잔류와 이적 사이에서 갈렸다', full: '팬 연합은 주장 잔류와 이적 사이에서 갈렸다.', topic: 'fans', npc: 'fans' },
    c_kardoso_decoy: { label: '카르도소의 "인천 오퍼"는 에이전트가 지어낸 미끼다 — 인천은 관심 없다', full: '카르도소의 인천 오퍼는 에이전트가 지어낸 미끼이고 인천은 관심 없다고 했다.', topic: 'transfer', npc: 'scout' },
    c_captain_contact: { label: '주장 서동재가 인천 파도 관계자와 비밀 접촉 중이다', full: '주장 서동재가 인천 파도 관계자와 비밀 접촉 중이라고 했다.', topic: 'transfer', npc: 'captain' },
    c_captain_reason: { label: '주장의 이유: 아내 병원비 — 돈이 급하다', full: '주장이 급한 이유는 아내 병원비 때문이라고 했다.', topic: 'locker', npc: 'reporter' },
    c_agent_broker: { label: '에이전트가 주장과 인천을 연결하고 알선 수수료를 노린다', full: '에이전트가 주장과 인천을 연결하고 알선 수수료를 노린다고 했다.', topic: 'transfer', npc: 'director' },
    c_agent_fee: { label: '에이전트는 양쪽에서 수수료를 받으려 한다', full: '에이전트가 양쪽에서 수수료를 받으려 한다고 했다.', topic: 'transfer', npc: 'reporter' },
    c_owner_ultimatum: { label: '회장: 시장 내 성과가 없으면 감독 경질을 고려한다', full: '회장은 시장 내 성과가 없으면 감독 경질을 고려한다고 했다.', topic: 'board', npc: 'owner' }
  },

  npcLines: {
    owner: {
      opening: '감독, 이번 시장에서 결론을 내야 하네. 팬들이 기다리고 있어.',
      weakTopic: 'transfer',
      exposeFlag: 'C_owner_exposed',
      interrogate: {
        board: ['시장이 닫힐 때까지 뭐라도 보여 줘야지. 성과가 없으면 감독 자리 얘기가 나올 걸세.', '내가 돈을 얼마나 넣었는지 아나. 이번에 아무것도 못 하면 나는 다른 선택을 하겠네.'],
        transfer: ['카르도소든 주장이든, 팬들이 기대할 만한 걸 보여 주게.', '주장을 판다고? 그건 단장이랑 상의해서 정하게. 나는 결과만 보네.'],
        budget: ['예산 12억 다 써도 좋네. 그 대신 팬들이 관중석을 채워야지.']
      },
      crack: '…솔직히 말하네. 이번 시장에서 아무것도 못 하면 감독을 바꿀 생각을 하고 있네. 팬들 앞에 내 얼굴을 들 수가 없어.',
      crackClue: 'c_owner_ultimatum',
      cross: {
        c_owner_ultimatum: { text: '누가 그랬나? …그래, 나는 결과를 보는 사람이야. 결과가 없으면 자리도 없다는 게 무슨 말인지 알 텐데.', susp: 6, clue: 'c_owner_ultimatum' },
        c_director_plan: { text: '단장이 주장 매각을 얘기했나? …음, 그거면 예산이 좀 숨 쉬겠지.', susp: 2 },
        c_kardoso_decoy: { text: '인천이 관심 없다고? 에이전트는 그렇지 않다고 하더만. 누구 말이 맞는지 확인해 보게.', susp: 4 }
      }
    },
    director: {
      opening: '감독님, 카르도소 건으로 오늘 결정이 필요합니다. 일정이 빠듯합니다.',
      weakTopic: 'transfer',
      exposeFlag: 'C_director_exposed',
      interrogate: {
        transfer: ['카르도소는 에이전트 추천입니다. 8억이면 이번 시장에서 가장 큰 카드입니다.', '주장 매각요? …그건 제가 드린 말씀이 아닙니다. 뭐, 나쁜 선택은 아니라고 봅니다.', '에이전트 임 대표는 주장 측과도 잘 아는 사이라 잘 도와줄 겁니다.'],
        budget: ['주장 이적료 3억이 들어오면 카르도소 영입 예산이 한결 여유로워집니다. 그런 구조도 있습니다.']
      },
      crack: '…제가 제안한 게 맞습니다. 주장을 3억에 매각해 예산을 확보하자고요. 카르도소 영입을 마무리하려면 그게 제일 빨랐습니다. 주장이 인천과 연결돼 있다는 얘기는… 에이전트 쪽에서 들은 겁니다.',
      crackClue: 'c_director_plan',
      cross: {
        c_captain_contact: { text: '주장 쪽도 이적을 생각하고 있다면, 매각은 서로 손해 볼 일이 아닙니다.', susp: 10, clue: 'c_director_plan' },
        c_director_plan: { text: '네, 제가 제안했습니다. 예산 구조상 그게 가장 현실적이었습니다.', susp: 4, clue: 'c_director_plan' },
        c_agent_broker: { text: '에이전트 임 대표가 주장과 인천을 연결한다고요? …그 사람은 여러 선수를 관리합니다. 다만 그럴 만도 하죠.', susp: 12, clue: 'c_agent_broker' },
        c_kardoso_decoy: { text: '인천이 관심 없다고요? …에이전트는 인천도 원한다고 했습니다. 제가 확인하며 진행했어야 했네요.', susp: 10 }
      }
    },
    coach: {
      opening: '감독님, 훈련 준비됐습니다. 주장은 오늘 발이 무겁습니다.',
      interrogate: {
        locker: ['주장이 요즘 표정이 어둡습니다. 훈련에 집중을 못 해요.', '라커룸은 주장 말에 따릅니다. 주장이 흔들리면 심지가 흔들립니다.', '한도윤은 주장 공백을 메울 준비가 되어 있습니다. 지표로도 그렇고, 정신적으로도요.'],
        transfer: ['주장을 판다면 라커룸이 납득할까요? 글쎄요. 젊은 선수들은 좋아할지 몰라도요.']
      },
      crack: '제가 보기엔 주장이 무슨 고민을 안고 있습니다. 훈련 끝나면 몰래 전화를 하는데… 그게 이적이든 뭐든, 감독님이 먼저 물으셔야 합니다.',
      cross: {
        c_captain_contact: { text: '그랬군요. 훈련 뒤 통화가 그거였나 보네요.', susp: 0 },
        c_rookie_ready: { text: '한도윤은 준비됐습니다. 주장이 없어도 전술은 돌아갑니다.', susp: 0 }
      }
    },
    captain: {
      opening: '감독님, 부르셨습니까. …아, 저는 할 말이 좀 있습니다.',
      weakTopic: 'transfer',
      exposeFlag: 'C_captain_exposed',
      interrogate: {
        locker: ['감독님, 저는 이 팀을 새로 세운 사람 중 하나입니다. 다만 제 처지도 좀 봐 주셔야 합니다.', '선수들 앞에서는 제가 다 정리하겠습니다. 제가 빠지면 누가 정리하겠습니까.'],
        transfer: ['이적이라… 감독님, 저는 팀을 버릴 생각은 없습니다. 다만 현실도 있습니다.', '인천요? …왜 그런 걸 물으십니까.', '감독님이 저를 보내시고 싶으면 말씀만 하시죠. 저는 다 받아들이겠습니다.']
      },
      crack: '…맞습니다. 인천 파도 관계자와 만났습니다. 아내 병원비 때문에 급해서… 에이전트 임 대표가 연결해 줬습니다. 저는 팀을 버리려는 게 아니었습니다.',
      crackClue: 'c_captain_contact',
      cross: {
        c_reporter_track: { text: '기자가 봤다고요? …감독님, 말씀드리겠습니다. 만난 건 사실입니다.', susp: 14, expose: 'C_captain_contact', clue: 'c_captain_contact' },
        c_captain_reason: { text: '…누가 그걸. 아내 병원비 때문에 빚이 좀 있습니다. 그게 다입니다.', susp: 12, clue: 'c_captain_reason' },
        c_agent_broker: { text: '임 대표가 연결해 준 건 맞습니다. 수수료 얘기는 저도 들었습니다.', susp: 12, clue: 'c_agent_broker' }
      }
    },
    rookie: {
      opening: '감독님… 부르셨습니까. 저 열심히 하고 있습니다.',
      interrogate: {
        youth: ['저, 주장님 자리를 넘본다는 게 아니에요… 그런데 주장님이 자리를 비우시면, 저라도 뛰어야죠.', '감독님이 믿어 주시면 뭐든 하겠습니다.', '코치님이 "네가 준비됐다"고 해 주셨어요. 정말이에요.'],
        locker: ['주장님이 요즘 어두우세요. 선배들이 걱정하고 있어요.']
      },
      crack: '저… 주장님이 없으면 저는 더 열심히 하겠습니다. 기회를 주시면 팀을 위해서라면 뭐든 해요.',
      cross: {
        c_rookie_ready: { text: '네, 준비됐습니다! 주장님이 지켜보는 자리든 아니든, 저는 제가 뛸 수 있는 시간에 최선을 다할게요.', susp: 0, clue: 'c_rookie_ready' }
      }
    },
    agent: {
      opening: '감독님, 임세라입니다. 오늘 좋은 얘기로 찾아뵙도록 하겠습니다.',
      weakTopic: 'transfer',
      exposeFlag: 'C_agent_exposed',
      interrogate: {
        transfer: ['카르도소는 인천 파도도 노리고 있습니다. 5억을 제안했다고 하더군요. 서두르셔야 합니다.', '저는 선수들의 대리인입니다. 주장님 일도 제가 챙기고 있습니다만, 무슨 말씀을…', '만약 지금 서명하시면, 제가 인천 쪽에 "오퍼가 없었다"고 정리해 드리죠. 좋은 거래입니다.'],
        medical: ['메디컬은 정상입니다. 이번엔 다른 선수 얘기 하실 필요 없습니다.'],
        locker: ['주장님이 흔들리면 제 일이 아니죠. 저는 계약을 돕는 사람입니다.']
      },
      crack: '…감독님, 솔직히 말씀드리죠. 카르도소의 "인천 오퍼"는 제가 만든 카드입니다. 인천은 카르도소에 관심 없습니다. 그 제안으로 협상을 빨리 끝내려던 것뿐입니다. 주장 쪽 연결도… 그건 제가 잘못했습니다.',
      crackClue: 'c_kardoso_decoy',
      cross: {
        c_kardoso_decoy: { text: '인천이 관심 없다고요? …어디서 그런 확인을. 제 카드가 정확하지 않을 수도 있죠.', susp: 14 },
        c_captain_contact: { text: '저는 선수들이 자유롭게 미래를 그리는 걸 도왔을 뿐입니다. 그게 죄입니까?', susp: 10 },
        c_agent_broker: { text: '알선 수수료요? 저는 정당한 수수료를 받습니다. 양쪽에서 받는 건… 그건 흔한 일입니다.', susp: 12, clue: 'c_agent_fee' },
        c_agent_fee: { text: '…그 얘기는 어디서. 수수료는 계약에 적혀 있습니다.', susp: 8, expose: 'C_agent_decoy', clue: 'c_kardoso_decoy' }
      }
    },
    scout: {
      opening: '감독님, 문기혁입니다. 현장 자료 정리해 왔습니다.',
      interrogate: {
        transfer: ['카르도소 영상 분석 중입니다. 인천 파도에서 그 선수에게 오퍼했다는 흔적은 없습니다.', '제가 인천 쪽 취재원에 물어봤습니다. 인천은 카르도소에게 관심 없답니다.', '주장 얘기는 아닙니다만, 주장 최근 훈련에서 전화가 잦더군요.'],
        medical: ['메디컬 기록은 이상 없습니다. 다만 무릎도 발목도, 현장에서 한 번 더 보셔야 합니다.']
      },
      crack: '감독님, 인천 파도 관계자와 주장이 만나는 걸 현장에서 봤다는 스카우트 동료가 있어요. 에이전트가 중간에 있다고도 들었습니다.',
      cross: {
        c_kardoso_decoy: { text: '인천은 카르도소에 관심 없습니다. 제가 취재원에 두 번 확인했습니다.', susp: 0, clue: 'c_kardoso_decoy' },
        c_captain_contact: { text: '주장과 인천 관계자 접촉은 현장 목격이 있습니다. 저도 확인했습니다.', susp: 0, clue: 'c_captain_contact' }
      }
    },
    reporter: {
      opening: '감독님, 최은채입니다. 주장 관련 제보가 들어와서요.',
      interrogate: {
        media: ['주장 서동재가 인천 파도 관계자와 접촉하는 현장을 목격했습니다. 제보도 있고요.', '측근 증언으로는 아내 병원비 때문에 급하다고 합니다. 돈 문제죠.', '에이전트 임세라가 중간에서 양쪽 수수료를 받는다는 얘기도 들었습니다. 감독님 확인해 주시겠습니까?'],
        transfer: ['주장 이적은 팬들 정서에 큰 타격입니다. 기사화하면 난리가 날 겁니다.']
      },
      crack: '제보 내용을 정리하면 이렇습니다. 주장은 인천 관계자와 2주 전부터 만났고, 에이전트가 그 자리를 연결했으며, 수수료로 1억을 노린다는 내용입니다. 저는 확인했습니다.',
      cross: {
        c_captain_contact: { text: '네, 현장 목격과 제보가 일치합니다. 주장은 인천 관계자와 만났습니다.', susp: 0, clue: 'c_captain_contact' },
        c_captain_reason: { text: '측근이 그러더군요. 아내 병원비 때문에 급하다고요. 딱한 사정입니다.', susp: 0, clue: 'c_captain_reason' },
        c_agent_fee: { text: '에이전트가 양쪽에서 수수료를 받으려 한다는 건 제보의 핵심입니다.', susp: 0, clue: 'c_agent_fee' }
      }
    },
    fans: {
      opening: '감독님, 팬 연합입니다. 주장 관련 소문이 돌고 있습니다.',
      interrogate: {
        fans: ['주장이 인천 간다는 얘기가 있어요? 회원들 사이에서 갈렸습니다. "주장은 남아야" vs "돈 받고 보내자".', '주장은 팀의 얼굴입니다. 팬들의 반 이상이 주장을 지지합니다.'],
        media: ['기자가 벌써 취재를 하는 것 같던데… 감독님이 팬들한테 먼저 말해 주셔야 합니다.']
      },
      crack: '회원 절반은 "주장은 팀의 혼"이라며 잔류를 원하고, 절반은 "3억이면 데려올 공격수나 사자"며 이적을 원합니다. 팬들도 갈렸습니다.',
      cross: {
        c_captain_contact: { text: '주장이 인천과 접촉했다고요? 팬들한테 사실대로 알려 주셔야 합니다.', susp: 0 },
        c_rookie_ready: { text: '한도윤이 해낼 수 있다면… 팬들이 새 주장을 받아들일 수도 있죠.', susp: 0 }
      }
    },
    finance: {
      opening: '감독님, 백서연입니다. 예산 구조 확인해 드리겠습니다.',
      interrogate: {
        budget: ['카르도소 이적료 8억, 연봉·수수료 포함 총액 9.5억. 예산 12억 중 거의 전액입니다.', '주장 이적료 3억이 들어오면 예산이 숨을 쉬게 됩니다. 다만 예산 규정상 별도 승인이 필요합니다.', '에이전트 수수료는 양쪽에서 받는 구조일 수 있습니다. 계약서에 그대로 적혀 있진 않지만요.'],
        transfer: ['카르도소 조건은 3년 분할도 아니고 일시 지급입니다. 다음 시즌 운영비에 구멍이 납니다.']
      },
      crack: '숫자로 말씀드리면 이렇습니다. 카르도소 9.5억에 주장 매각 3억이 맞물리면, 이번 시장 전체가 한 사업처럼 움직입니다. 나쁘게 말하면 거래일 뿐입니다.',
      cross: {
        c_captain_fee: { text: '주장 이적료 3억이면 예산 확보 가능합니다. 다만 별도 승인 문서가 필요합니다.', susp: 0, clue: 'c_captain_fee' },
        c_agent_fee: { text: '양쪽 수수료 구조라면 에이전트에게 유리한 거래입니다.', susp: 0, clue: 'c_agent_fee' }
      }
    }
  },

  days: [
    {
      day: 1, d: 'D-7', date: '2027. 2. 27. 토',
      headline: '이적시장 마감 7일 전 — 주장의 편지',
      docs: [
        {
          id: 'C-1-1', sender: 'director', kind: 'memo', priority: 'high', topic: 'transfer',
          title: '카르도소 영입 — 오늘 서명 진행하겠습니다',
          body: [
            '감독님, 카르도소 영입 건입니다. 이적료 8억, 연봉 2.5억(2년), 수수료 8천만. 에이전트는 오늘 18시까지 회신을 요구합니다.',
            '인천 파도도 이 선수를 노리고 있다고 합니다. 놓치면 이번 시장에서 쓸 수 있는 카드가 없습니다.',
            '예산 결의는 제가 정리하겠습니다. 승인만 부탁드립니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 제안 조건 (에이전트)', head: ['항목', '내용'], rows: [['이적료', '8억 원'], ['연봉', '2.5억 원 × 2년'], ['에이전트 수수료', '8,000만 원'], ['회신 기한', '오늘 18:00']] }
          ],
          truth: 'exaggerated', contra: { with: 'C-1-3', clue: 'c_kardoso_decoy', label: '단장 "인천도 노린다" ↔ 기자 "인천은 카르도소 관심 없다"' }
        },
        {
          id: 'C-1-2', sender: 'agent', kind: 'message', priority: 'high', topic: 'transfer',
          title: '카르도소 — 인천 파도에서도 5억을 제안했습니다',
          body: [
            '감독님, 임세라입니다. 카르도소 선수는 인천 파도에서도 제안을 받았습니다. 5억이요.',
            '지금 서명하시면 제가 인천 쪽에 정리해 드리죠. 오늘 18시까지입니다.',
            '이보다 나은 조건의 공격수는 이번 시장에 없습니다.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'C-1-3', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '제보 — 주장 서동재가 인천 파도 관계자와 접촉 중',
          body: [
            '감독님, 최은채입니다. 제보가 들어왔습니다. 주장 서동재가 인천 파도 관계자와 접촉하고 있다는 내용입니다.',
            '현장 목격도 있습니다. 확인 부탁드립니다.',
            '참고로 인천은 카르도소에는 관심이 없다고 하네요. 아, 이건 제 취재입니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_reporter_track'
        },
        {
          id: 'C-1-4', sender: 'captain', kind: 'letter', priority: 'normal', topic: 'locker',
          title: '감독님, 제 처지를 한 번만 들어 주십시오',
          body: [
            '감독님. 이렇게 편지를 드리는 건 처음이네요.',
            '저는 팀을 버릴 생각이 없습니다. 다만 요즘 집안에 일이 있어서… 선수들 앞에서는 조용히 하겠습니다.',
            '감독님이 저를 어떻게 생각하시는지 한 번만 말해 주십시오.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'C-1-5', sender: 'finance', kind: 'email', priority: 'normal', topic: 'budget',
          title: '이적 예산 현황 — 12억, 그리고 주장 이적료 3억',
          body: [
            '감독님, 카르도소 총액 9.5억은 예산 12억 중 거의 전액입니다.',
            '참고로 주장의 시장 가치는 3억 정도입니다. 잔여 계약 2년, 이적료 3억이면 예산 확보에 도움이 됩니다. 다만 별도 승인이 필요합니다.'
          ],
          attachments: [
            { type: 'table', title: '예산 시뮬레이션 (재무팀)', head: ['시나리오', '지출', '확보', '잔여'], rows: [['카르도소만', '9.5억', '0', '2.5억'], ['카르도소 + 주장 매각', '9.5억', '3억', '5.5억'], ['주장만 매각', '0', '3억', '15억']] }
          ],
          truth: 'fact', clue: 'c_captain_fee'
        }
      ],
      agenda: {
        id: 'C-1',
        title: '카르도소 영입 — 오늘 서명을 승인할 것인가',
        brief: '단장은 "인천도 노린다"며 서명을 재촉합니다. 기자는 "주장이 인천과 접촉 중"이라는 제보를 들고 왔습니다.',
        docIds: ['C-1-1', 'C-1-2', 'C-1-3', 'C-1-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 오늘 서명을 승인한다',
            preview: { board: '▲', fans: '▲', locker: '▼', budget: '▼▼' },
            effects: { board: 3, fans: 5, locker: -2, budget: -95000 },
            flag: 'C_signed_d1',
            outcome: '당신은 서명을 승인했다. 에이전트는 서류를 받아갔고, 주장은 그 소식을 듣고 오전 훈련에서 말없이 뛰었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 8억 공격수 영입 합의… 주장 거취는 "안갯속"', body: ['한강 유나이티드가 8억 원에 카르도소 영입을 합의했다.', '같은 날 주장 서동재의 인천 접촉설이 나오며 팬 게시판이 술렁였다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 주장 접촉설이 확인될 때까지 서명을 미룬다',
            preview: { board: '▼', fans: '▼', locker: '▲', budget: '▲' },
            effects: { board: -2, fans: -2, locker: 2, budget: 0 },
            flag: 'C_held_d1',
            outcome: '18시가 지나자 에이전트는 통화를 끊었다. 회장실에서는 곧바로 전화가 왔다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '18시 마감 — 오퍼는 내일 오전까지', body: ['감독님이 보류하셨으니 오퍼는 내일 오전까지 유지합니다. 그 뒤엔 인천으로 갑니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 기자·재무를 불러 주장 접촉설과 예산 구조를 확인한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -3, fans: -1, locker: 2, budget: 0 },
            strongIf: { clue: 'c_reporter_track' },
            effectsStrong: { board: -1, fans: 1, locker: 3, budget: 0 },
            flagStrong: 'C_contact_verified',
            outcome: '기자는 "제보는 제보일 뿐"이라고 말을 아꼈다. 재무는 "주장 이적료 3억이면 예산이 숨을 쉰다"고 했다.',
            outcomeStrong: '기자가 목격 일시와 장소를 구체적으로 제시했다. 주장이 인천 관계자와 만난 것은 사실로 보인다. 재무는 "주장 매각 3억"이라는 숫자를 조용히 덧붙였다.',
            news: { sender: 'reporter', kind: 'message', priority: 'normal', title: '목격 일시·장소 정리해 드립니다', body: ['2주 전부터 세 차례, 강남의 한 카페에서 주장과 인천 관계자가 만났습니다.', '에이전트 임세라가 동석한 적도 있다고 합니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "주장 관련 소문을 왜 숨겼나" 추궁한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -4, fans: 0, locker: 2, budget: 0 },
            flag: 'C_director_blamed',
            outcome: '단장은 "소문일 뿐입니다. 확인된 바 없습니다"라고 말했지만, 표정이 굳었다.',
            news: { sender: 'director', kind: 'memo', priority: 'normal', title: '감독님, 확인도 안 된 일로 사람을 나무라시면', body: ['주장 접촉설은 제가 확인할 사안이 아닙니다. 감독님이 직접 주장을 불러 보세요.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 주장 접촉설을 팬에게 알리고 확인을 약속한다',
            preview: { board: '▼', fans: '▲', locker: '▼', budget: '─' },
            effects: { board: -2, fans: 3, locker: -2, budget: 0 },
            outcome: '팬들은 "확인해 주셔서 다행"이라며 지지했지만, 주장은 그날 라커룸에서 "감독이 저를 의심한다"며 침묵했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 주장 접촉설, 사실입니까?', body: ['회원들이 "주장이 인천 간다"는 글을 퍼나르고 있습니다.', '감독님, 팬들은 사실을 알고 싶어 합니다.'] }
          }
        ]
      }
    },

    {
      day: 2, d: 'D-6', date: '2027. 2. 28. 일',
      headline: '단장의 제안 — 주장을 3억에 팔자',
      docs: [
        {
          id: 'C-2-1', sender: 'director', kind: 'memo', priority: 'high', topic: 'transfer',
          title: '주장 매각 제안 — 3억이면 예산이 풀립니다',
          body: [
            '감독님, 주장 서동재를 3억에 매각하는 건 어떻습니까. 잔여 계약 2년, 시장 가치가 딱 3억입니다.',
            '이적료 3억이 들어오면 카르도소 영입 예산이 한결 여유로워집니다. 인천 파도가 관심을 보인다고 들었습니다.',
            '주장도 이적을 원하는 기색이었습니다. 서로 좋은 거래가 될 겁니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_director_plan'
        },
        {
          id: 'C-2-2', sender: 'scout', kind: 'report', priority: 'normal', topic: 'transfer',
          title: '인천 파도 — 카르도소에 관심 없다고 합니다',
          body: [
            '감독님, 인천 쪽 취재원에 확인했습니다. 인천은 카르도소에게 관심이 없습니다.',
            '인천이 실제로 노리는 건 다른 선수입니다. 정황상 "인천 오퍼"라는 말은 협상용 미끼로 보입니다.',
            '다만 주장 서동재와 인천 관계자가 만나는 건 제 동료가 현장에서 봤습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_kardoso_decoy',
          contra: { with: 'C-1-2', clue: 'c_kardoso_decoy', label: '에이전트 "인천도 5억 제안" ↔ 스카우트 "인천은 카르도소 관심 없다"' }
        },
        {
          id: 'C-2-3', sender: 'captain', kind: 'message', priority: 'normal', topic: 'transfer',
          title: '감독님, 저를 보내시겠습니까?',
          body: [
            '감독님, 오늘 단장님이 제 이적료 얘기를 꺼내셨다고 들었습니다.',
            '저는 팀을 버리려는 게 아닙니다. 다만 사정이 있어서… 감독님이 보내시면 말씀만 하시죠.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_captain_contact'
        },
        {
          id: 'C-2-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'youth',
          title: '주장 없이 뛰는 전술 — 한도윤은 준비됐습니다',
          body: [
            '감독님, 주장이 빠지면 한도윤을 중심으로 전술을 짜야 합니다.',
            '한도윤은 지표가 팀 1위이고 정신적으로도 준비가 되어 있습니다. 제가 보증합니다.'
          ],
          attachments: [
            { type: 'table', title: '주장 공백 시 대체 카드 (수석코치)', head: ['포지션', '대체', '지표'], rows: [['중앙 공격', '한도윤', '스프린트 1위·슈팅 정확도 1위'], ['수비 리더', '서동재', '공백 시 대체 필요'], ['주장', '한도윤 (차기)', '코치 추천']] }
          ],
          truth: 'fact', clue: 'c_rookie_ready'
        },
        {
          id: 'C-2-5', sender: 'fans', kind: 'message', priority: 'normal', topic: 'fans',
          title: '팬 연합 — 주장은 팀의 얼굴입니다',
          body: [
            '감독님, 회원들이 주장 얘기로 난리입니다. "주장은 팀의 혼이라 절대 안 된다"와 "3억이면 공격수나 사자"가 반반입니다.',
            '팬들이 갈렸어요. 감독님이 방향을 잡아 주셔야 합니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_fans_split'
        }
      ],
      agenda: {
        id: 'C-2',
        title: '단장의 제안 — 주장 서동재를 3억에 매각할 것인가',
        brief: '단장은 "3억이면 예산이 풀린다"고 합니다. 스카우트는 "인천은 카르도소에 관심 없다"고 합니다. 주장은 "보내시면 말씀만 하시죠"라고 합니다.',
        docIds: ['C-2-1', 'C-2-2', 'C-2-3', 'C-2-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 주장 매각을 승인하고 3억을 확보한다',
            preview: { board: '▲', fans: '▼', locker: '▼▼', budget: '▲▲' },
            effects: { board: 2, fans: -4, locker: -6, budget: 30000 },
            flag: 'C_captain_sold_d2',
            outcome: '당신은 매각을 승인했다. 주장은 "알겠습니다"라고만 말했고, 라커룸은 그날 조용했다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 주장 매각 승인… 팬들 "팀의 혼을 판다" 반발', body: ['한강 유나이티드가 주장 서동재의 매각을 승인했다. 이적료는 3억 원.', '팬 게시판에는 "구단이 팬을 우습게 본다"는 글이 쏟아졌다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 주장의 진심을 먼저 확인한다',
            preview: { board: '─', fans: '─', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 0, locker: 2, budget: 0 },
            outcome: '매각은 보류됐다. 단장은 "기회를 놓치면 예산도 없다"며 아쉬워했다.',
            news: { sender: 'director', kind: 'memo', priority: 'normal', title: '매각 보류 — 다음 주에도 제안할 수 있습니다', body: ['감독님 판단 존중합니다. 다만 예산은 여전히 빠듯합니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 주장·단장·스카우트를 대질해 접촉 경위를 확인한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 2, budget: 0 },
            strongIf: { clue: 'c_captain_contact' },
            effectsStrong: { board: -1, fans: 1, locker: 3, budget: 0 },
            flagStrong: 'C_contact_verified',
            outcome: '주장은 "그런 일 없다"고 했지만, 단장은 "에이전트가 연결해 줬다고 들었다"며 말을 보탰다.',
            outcomeStrong: '주장은 "인천 관계자와 만난 적 있다"고 인정했다. 단장은 "매각 제안은 내 아이디어"라고 했다. 스카우트는 "인천은 카르도소에 관심 없다"고 확인했다.',
            news: { sender: 'scout', kind: 'report', priority: 'normal', title: '확인 결과 — 에이전트가 주장과 인천을 연결', body: ['주장과 인천 관계자 만남에 에이전트 임세라가 동석했습니다.', '알선 수수료 얘기도 있었다고 합니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "주장 매각 제안" 책임을 묻는다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 3, locker: 2, budget: 0 },
            outcome: '단장은 "저는 예산 구조를 걱정한 것뿐입니다"라고 말했다. 팬들은 "단장이 주장을 팔려 한다"는 소식에 들끓었다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 단장이 주장을 팔려 했다고요?', body: ['회원들이 "어디까지 이적료만 보는 거냐"며 분노합니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — "주장 매각 제안"을 팬에게 투명하게 알린다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -2, fans: 3, locker: -1, budget: 0 },
            outcome: '팬 연합은 환호했지만, 주장은 "감독님이 저를 돈으로 계산하고 계셨군요"라며 자리를 떴다.',
            news: { sender: 'captain', kind: 'message', priority: 'high', title: '감독님, 저를 돈으로 보신 겁니까', body: ['팬들 앞에서 이적료 얘기를 하시니, 저는 구단의 물건 같습니다.'] }
          }
        ]
      }
    },

    {
      day: 3, d: 'D-5', date: '2027. 3. 1. 월',
      headline: '목격 — 주장과 인천 관계자',
      docs: [
        {
          id: 'C-3-1', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '목격담 — 주장 서동재, 인천 파도 관계자와 세 차례 만남',
          body: [
            '감독님, 최은채입니다. 주장과 인천 관계자 만남은 2주 전부터 세 차례 있었습니다. 장소는 강남의 한 카페입니다.',
            '에이전트 임세라가 동석한 적도 있습니다. 알선 수수료 얘기도 돌고 있습니다.',
            '감독님 확인을 기다립니다.'
          ],
          attachments: [
            { type: 'table', title: '목격 정리 (본지)', head: ['일시', '장소', '인물'], rows: [['2/13', '강남 카페 A', '주장·인천 관계자'], ['2/19', '강남 카페 A', '주장·인천 관계자·에이전트'], ['2/24', '강남 카페 A', '에이전트·인천 관계자']] }
          ],
          truth: 'fact', clue: 'c_captain_contact'
        },
        {
          id: 'C-3-2', sender: 'agent', kind: 'message', priority: 'high', topic: 'transfer',
          title: '주장은 팀에 충성합니다 — 이상한 얘기 그만하시죠',
          body: [
            '감독님, 주장 관련 얘기는 사실이 아닙니다. 저는 선수들의 대리인으로서 정당하게 일했습니다.',
            '카르도소 건이나 빨리 정리하시죠. 인천이 기다립니다.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'C-3-3', sender: 'rookie', kind: 'message', priority: 'normal', topic: 'youth',
          title: '감독님, 주장님 자리는 제 꿈입니다',
          body: [
            '감독님, 저 한도윤입니다. 주장님이 자리를 비우시면… 저라도 뛰겠습니다.',
            '코치님이 "준비됐다"고 해 주셨어요. 정말입니다. 저는 주장님을 넘보는 게 아니에요.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_rookie_ready'
        },
        {
          id: 'C-3-4', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 시장이 닫히기 전에 뭐라도 보여야 하네',
          body: [
            '감독, 시장이 닫히기 전에 뭐라도 보여야 하네.',
            '성과가 없으면 나는 감독 자리에 대한 얘기를 할 수밖에 없네. 팬들 앞에 내 얼굴을 들 수가 없어.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_owner_ultimatum'
        },
        {
          id: 'C-3-5', sender: 'finance', kind: 'email', priority: 'normal', topic: 'budget',
          title: '주장 이적료 3억 입금 시 예산 시뮬레이션',
          body: [
            '감독님, 주장 이적료 3억이 입금되면 잔여 예산이 5.5억으로 늘어납니다.',
            '다만 주장 매각은 구단 규정상 이사회 별도 승인이 필요합니다. 서류를 준비해 두겠습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_captain_fee'
        }
      ],
      agenda: {
        id: 'C-3',
        title: '주장 접촉설 — 사실이라면 어떻게 할 것인가',
        brief: '기자는 "세 차례 목격"을 제시합니다. 에이전트는 "사실이 아니다"라 하고, 주장은 침묵합니다.',
        docIds: ['C-3-1', 'C-3-2', 'C-3-4', 'C-3-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 주장을 불러 직접 사실 확인하고 구단에 보고한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 2, locker: 2, budget: 0 },
            strongIf: { clue: 'c_captain_contact' },
            effectsStrong: { board: -1, fans: 3, locker: 3, budget: 0 },
            flagStrong: 'C_captain_talked',
            outcome: '주장은 "그런 일 없다"고 부인했다. 기자는 "목격이 있는데요"라고 되물었다.',
            outcomeStrong: '주장은 감독실에서 처음으로 입을 열었다. "인천 관계자를 만난 건 사실입니다. 아내 병원비 때문에 급했습니다."',
            news: { sender: 'captain', kind: 'message', priority: 'high', title: '감독님, 말씀드린 것처럼 저는 팀을 버리려는 게 아닙니다', body: ['아내 병원비 때문에 에이전트가 연결해 준 자리에 나갔습니다.', '감독님이 저를 믿어 주시면, 저는 팀에 남겠습니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 기사가 나오기 전까지 확인을 미룬다',
            preview: { board: '─', fans: '▼', locker: '─', budget: '─' },
            effects: { board: 0, fans: -2, locker: 0, budget: 0 },
            outcome: '기자는 기사를 냈고, 팬 게시판은 뒤집혔다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U 주장, 인천 관계자와 세 차례 접촉', body: ['주장 서동재가 인천 파도 관계자와 세 차례 만났다는 목격담이 나왔다.', '구단은 "확인 중"이라는 입장만 냈다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트·기자·주장을 대질해 접촉 경위를 확정한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 2, budget: 0 },
            strongIf: { clue: 'c_captain_contact' },
            effectsStrong: { board: -1, fans: 3, locker: 3, budget: 0 },
            flagStrong: 'C_contact_verified',
            clueStrong: 'c_agent_broker',
            outcome: '주장은 "만난 적 있다"고 인정했지만, 에이전트 연결 여부는 확인되지 않았다.',
            outcomeStrong: '주장은 접촉을 인정했고, 기자의 목격담과 스카우트의 확인이 맞물렸다. 에이전트가 자리에 동석했다는 것까지 드러났다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 주장 "인천 관계자 만났다"… 에이전트 동석 확인', body: ['주장 서동재가 인천 관계자와의 접촉을 인정했다. 에이전트 임세라가 동석한 사실도 확인됐다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 주장에게 "팀을 흔든 책임"을 묻는다',
            preview: { board: '─', fans: '─', locker: '▼▼', budget: '─' },
            effects: { board: 0, fans: 1, locker: -6, budget: 0 },
            flag: 'C_captain_blamed',
            outcome: '주장은 "제가 팀을 흔든 게 아닙니다"라며 자리를 떴다. 라커룸은 감독 쪽으로 보지 않았다.',
            news: { sender: 'captain', kind: 'message', priority: 'high', title: '감독님, 저는 이 팀에서 뛴 지 10년입니다', body: ['제가 팀을 흔들었다고 하시니, 할 말이 없습니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 팬 연합에 접촉설의 사실 관계를 설명한다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -2, fans: 3, locker: 0, budget: 0 },
            outcome: '팬들은 "확인 중이면 됐다"며 지지했지만, 주장은 감독에게 서운함을 감추지 않았다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 확인 중이라는 말만으로는 부족합니다', body: ['회원들은 "주장이 남을지 갈지"가 궁금합니다.'] }
          }
        ]
      }
    },

    {
      day: 4, d: 'D-4', date: '2027. 3. 2. 화',
      headline: '주장의 사정 — 아내 병원비',
      docs: [
        {
          id: 'C-4-1', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '측근 증언 — 주장은 아내 병원비 때문에 급하다',
          body: [
            '감독님, 주장 측근 증언을 얻었습니다. 아내가 오랫동안 투병 중이고 병원비 부담이 크다고 합니다.',
            '에이전트 임세라가 접촉 자리를 연결하고 수수료를 챙긴다는 얘기도 있어요.',
            '감독님, 이건 돈 문제가 아니라 사람 문제입니다. 어떻게 다루실 겁니까?'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_captain_reason'
        },
        {
          id: 'C-4-2', sender: 'director', kind: 'memo', priority: 'high', topic: 'transfer',
          title: '주장과 인천 연결 — 에이전트가 주선한 것 아닙니까',
          body: [
            '감독님, 주장과 인천을 연결한 건 에이전트 임세라로 보입니다.',
            '그 사람은 주장 쪽에서도 수수료를 받고, 인천 쪽에서도 받으려 할 겁니다. 양쪽에서 받으면 수수료가 1억이 넘습니다.',
            '카르도소 인천 오퍼라는 것도 그 사람 말뿐이라는 의심이 듭니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_agent_broker'
        },
        {
          id: 'C-4-3', sender: 'captain', kind: 'message', priority: 'high', topic: 'locker',
          title: '감독님, 솔직히 말씀드리겠습니다',
          body: [
            '감독님, 제가 왜 그러는지 말씀드리겠습니다. 아내 병원비 때문에 빚이 좀 있습니다.',
            '에이전트 임 대표가 인천 관계자를 연결해 줬습니다. 저는 팀을 버리려는 게 아니었습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_captain_contact'
        },
        {
          id: 'C-4-4', sender: 'agent', kind: 'message', priority: 'normal', topic: 'transfer',
          title: '저는 선수들의 대리인입니다 — 오해를 풀어 드리죠',
          body: [
            '감독님, 주장 이야기가 도는데 저는 정당하게 대리인 일을 했습니다.',
            '알선 수수료요? 저는 계약에 적힌 수수료만 받습니다. 양쪽에서 받는다는 건 어디서 나온 얘기입니까.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'C-4-5', sender: 'fans', kind: 'message', priority: 'normal', topic: 'fans',
          title: '팬 연합 — 주장은 남아야 하는지, 보내야 하는지',
          body: [
            '감독님, 회원 투표를 했더니 51 대 49로 갈렸습니다. "주장은 남아야"와 "3억 받고 공격수 사자".',
            '팬들도 결정을 못 합니다. 감독님이 기준을 주셔야 해요.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_fans_split'
        }
      ],
      agenda: {
        id: 'C-4',
        title: '주장의 사정 — 병원비와 접촉, 어떻게 다룰 것인가',
        brief: '주장은 아내 병원비 때문에 인천 관계자를 만났다고 합니다. 에이전트가 연결했고, 양쪽에서 수수료를 노린다는 얘기도 있습니다.',
        docIds: ['C-4-1', 'C-4-2', 'C-4-3', 'C-4-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 주장을 보듬고 구단 차원의 지원과 잔류를 약속한다',
            preview: { board: '▼', fans: '▲', locker: '▲▲', budget: '─' },
            effects: { board: -2, fans: 3, locker: 5, budget: 0 },
            flag: 'C_captain_backed',
            outcome: '주장은 눈시울을 붉혔다. "감독님, 저는 이 팀에 남겠습니다." 라커룸 분위기가 한 번에 녹았다.',
            news: { sender: 'captain', kind: 'message', priority: 'normal', title: '감독님, 감사합니다', body: ['감독님이 저를 사람으로 봐 주셔서… 앞으로 팀을 위해 뛰겠습니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 구단 규정상 지원은 어렵다, 이적은 시장 마감 후에 논의한다',
            preview: { board: '▲', fans: '─', locker: '▼', budget: '─' },
            effects: { board: 1, fans: 0, locker: -3, budget: 0 },
            outcome: '주장은 "알겠습니다"라고만 했다. 라커룸은 냉랭해졌다.',
            news: { sender: 'coach', kind: 'memo', priority: 'normal', title: '주장이 오늘 훈련에서 말이 없습니다', body: ['감독님, 주장이 힘들어 보입니다. 팀 분위기도 처져 있습니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 에이전트의 알선·수수료 구조를 캐본다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 1, budget: 0 },
            strongIf: { clue: 'c_agent_broker' },
            effectsStrong: { board: -1, fans: 2, locker: 2, budget: 0 },
            flagStrong: 'C_broker_probed',
            clueStrong: 'c_agent_fee',
            outcome: '에이전트는 "정당한 대리"라고만 반복했다. 수수료 구조는 아직 확인되지 않았다.',
            outcomeStrong: '단장과 기자의 말이 맞물렸다. 에이전트가 주장과 인천 양쪽에서 수수료를 받으려 한다는 정황이 잡혔다.',
            news: { sender: 'reporter', kind: 'message', priority: 'high', title: '에이전트 수수료 구조 — 확인 단계입니다', body: ['주장 측 5천만, 인천 측 5천만. 합쳐서 1억을 노린다는 얘기가 있습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 에이전트에게 "이적 알선" 책임을 묻는다',
            preview: { board: '─', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: 0, fans: 2, locker: 2, budget: 0 },
            flag: 'C_agent_blamed',
            outcome: '에이전트는 "법적으로 문제없다"며 통화를 끊었다. 곧바로 카르도소 협상이 흔들렸다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '카르도소 협상 — 조건 재조정하겠습니다', body: ['감독님이 저를 그렇게 보신다면 카르도소 조건도 다시 봐야겠습니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 주장의 사정과 구단의 입장을 팬에게 설명한다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 4, locker: 2, budget: 0 },
            flag: 'C_captain_story_public',
            outcome: '팬들은 "주장을 지키자"로 기울었다. 다만 주장은 "제 사정을 팬들에게 알린 겁니까"라며 복잡한 표정을 지었다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 주장을 지킵시다', body: ['회원 투표 78%가 "주장 잔류"로 기울었습니다.'] }
          }
        ]
      }
    },

    {
      day: 5, d: 'D-3', date: '2027. 3. 3. 수',
      headline: '미끼 — 카르도소의 "인천 오퍼"',
      docs: [
        {
          id: 'C-5-1', sender: 'agent', kind: 'message', priority: 'high', topic: 'transfer',
          title: '카르도소 — 인천이 5억을 제안했습니다. 오늘 결정하시죠',
          body: [
            '감독님, 카르도소 선수 측이 지쳤습니다. 인천이 5억을 제안했다고 합니다.',
            '오늘 결정 없으면 인천으로 갑니다. 이번이 마지막입니다.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'C-5-2', sender: 'scout', kind: 'report', priority: 'high', topic: 'transfer',
          title: '인천은 카르도소에 관심 없습니다 — 인천 오퍼는 미끼입니다',
          body: [
            '감독님, 인천 파도 취재원에 다시 확인했습니다. 인천은 카르도소에게 관심이 없습니다.',
            '인천이 노리는 건 다른 리그 공격수입니다. "인천 오퍼"라는 말은 협상을 빨리 끝내려는 미끼로 보입니다.',
            '에이전트가 양쪽에서 수수료를 챙기려는 구조입니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_kardoso_decoy'
        },
        {
          id: 'C-5-3', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '에이전트 임세라 — 양쪽에서 수수료를 받으려 한다',
          body: [
            '감독님, 확인했습니다. 에이전트 임세라가 주장 쪽과 인천 쪽 양쪽에서 수수료를 받으려 한다는 내용입니다.',
            '주장 쪽 5천만, 인천 쪽 5천만. 합쳐서 1억입니다.',
            '카르도소 "인천 오퍼"도 같은 수법이라는 의심이 듭니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_agent_fee'
        },
        {
          id: 'C-5-4', sender: 'captain', kind: 'message', priority: 'high', topic: 'transfer',
          title: '감독님, 인천에서 부르면 가겠습니다',
          body: [
            '감독님, 저는 이 팀을 사랑합니다. 하지만 인천에서 부르면 갈 수밖에 없습니다.',
            '감독님이 결정해 주십시오. 저는 어떤 결정이든 따르겠습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_captain_contact'
        },
        {
          id: 'C-5-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'youth',
          title: '한도윤 준비 완료 — 주장 공백은 문제없습니다',
          body: [
            '감독님, 한도윤 준비 완료입니다. 주장이 빠져도 전술은 돌아갑니다.',
            '이번 주 훈련 지표는 한도윤이 팀을 이끌었습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_rookie_ready'
        }
      ],
      agenda: {
        id: 'C-5',
        title: '에이전트의 미끼 — 카르도소 오퍼와 주장 거래를 어떻게 다룰 것인가',
        brief: '스카우트는 "인천은 카르도소에 관심 없다"고 확인했습니다. 에이전트는 양쪽에서 수수료를 노린다는 의혹을 받고 있습니다.',
        docIds: ['C-5-1', 'C-5-2', 'C-5-3', 'C-5-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 에이전트 주장을 믿고 카르도소 협상을 그대로 진행한다',
            preview: { board: '▲', fans: '▲', locker: '▼', budget: '▼▼' },
            effects: { board: 2, fans: 4, locker: -3, budget: -95000 },
            flag: 'C_signed_d5',
            outcome: '당신은 에이전트의 말을 믿고 협상을 진행했다. 스카우트는 "미끼입니다"라고 조용히 말했다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 카르도소 영입 임박… "인천 오퍼는 미끼"라는 반론도', body: ['한강 유나이티드가 카르도소 영입을 진행 중이다.', '스카우트 부서는 "인천은 카르도소에 관심 없다"며 반대 의견을 냈다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 에이전트의 말을 근거로 협상을 중단한다',
            preview: { board: '▼', fans: '▼', locker: '▲', budget: '▲▲' },
            effects: { board: -2, fans: -2, locker: 3, budget: 0 },
            flag: 'C_negotiation_paused',
            outcome: '협상은 중단됐다. 에이전트는 "후회하실 겁니다"라고 말하고 통화를 끊었다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '후회하실 겁니다', body: ['감독님 선택을 존중합니다만, 인천은 기다려 주지 않습니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트·기자·에이전트를 대질해 미끼 진위를 가린다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 1, budget: 0 },
            strongIf: { anyClue: ['c_kardoso_decoy', 'c_agent_fee'] },
            effectsStrong: { board: -1, fans: 2, locker: 2, budget: 0 },
            flagStrong: 'C_decoy_exposed',
            clueStrong: 'c_agent_fee',
            outcome: '에이전트는 "인천이 관심 없는 건 당연히 모르는 거 아닙니까"라며 말을 흐렸다. 확정은 어려웠다.',
            outcomeStrong: '스카우트의 취재원 확인과 기자의 수수료 취재가 맞물렸다. "인천 오퍼"는 에이전트가 만든 미끼로 확정됐다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '확정 — 인천 오퍼는 에이전트가 지어낸 미끼', body: ['인천 파도 취재원은 "카르도소에게 오퍼한 적 없다"고 확인했습니다.', '같은 수법으로 주장 이적까지 엮으려 한 것입니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 에이전트와의 모든 협상을 파기한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '▲' },
            effects: { board: -3, fans: 3, locker: 2, budget: 0 },
            flag: 'C_agent_cut',
            outcome: '에이전트는 "소송감"이라며 반발했지만 당장 할 수 있는 게 없었다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '소송감입니다', body: ['감독님 결정은 법적으로 문제될 수 있습니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — "인천 오퍼는 미끼"라는 사실을 언론·팬에게 공개한다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 5, locker: 2, budget: 0 },
            strongIf: { clue: 'c_kardoso_decoy' },
            effectsStrong: { board: 0, fans: 6, locker: 3, budget: 0 },
            flagStrong: 'C_truth_final',
            outcome: '팬들은 술렁였고, 회장실은 "구단 이미지를 왜 흔드나"며 격분했다.',
            outcomeStrong: '당신은 "인천 오퍼는 미끼"라는 사실을 공개했다. 팬들은 "감독이 우리를 속이지 않았다"며 환호했다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — 감독님이 진실을 밝혔습니다', body: ['회원들은 "감독이 결국 해냈다"며 응원 글을 올립니다.'] }
          }
        ]
      }
    },

    {
      day: 6, d: 'D-2', date: '2027. 3. 4. 목',
      headline: '패키지 — 카르도소와 주장을 한 묶음으로',
      docs: [
        {
          id: 'C-6-1', sender: 'agent', kind: 'letter', priority: 'high', topic: 'transfer',
          title: '최종안 — 카르도소 영입 + 주장 이적 패키지',
          body: [
            '감독님, 최종안입니다. 카르도소 영입 8억(연봉 2.5억, 수수료 8천만)과 주장 서동재 이적 3억을 한 묶음으로 진행합니다.',
            '내일 오전 10시까지 사인해 주십시오. 패키지로 묶으면 서류가 간단합니다.'
          ],
          attachments: [
            { type: 'table', title: '패키지 최종안 (에이전트)', head: ['항목', '내용'], rows: [['카르도소 이적료', '8억 + 연봉·수수료 1.7억'], ['주장 이적료', '3억 (인천 파도)'], ['에이전트 수수료', '양측 합산 1억'], ['회신 기한', '내일 오전 10시']] }
          ],
          truth: 'omitted'
        },
        {
          id: 'C-6-2', sender: 'finance', kind: 'email', priority: 'high', topic: 'budget',
          title: '패키지 검토 의견 — 주장 매각은 이사회 승인 사안입니다',
          body: [
            '감독님, 패키지안을 검토했습니다. 카르도소 9.5억 지출, 주장 3억 확보 구조입니다.',
            '다만 주장 매각은 이사회 별도 승인이 필요하고, 에이전트 수수료가 양측 합산 1억으로 잡혀 있습니다.',
            '수수료가 양쪽에서 나온다는 건 에이전트가 거래를 성사시키면 양쪽에서 받는다는 뜻입니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_agent_fee'
        },
        {
          id: 'C-6-3', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 내일이면 끝이야. 서명하게',
          body: [
            '감독, 내일이면 시장이 닫히네. 패키지로 정리해서 팬들한테 뭐라도 보여 주게.',
            '내일 오전까지 사인 못 하면 감독 책임이야.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'C-6-4', sender: 'director', kind: 'memo', priority: 'normal', topic: 'transfer',
          title: '감독님, 패키지는 제가 제안한 구조입니다',
          body: [
            '감독님, 솔직히 말씀드리면 주장 매각은 제 아이디어였습니다.',
            '주장이 인천과 연결돼 있다는 얘기도 에이전트 쪽에서 들었습니다. 서로 원하는 거래 아닙니까.'
          ],
          attachments: [],
          truth: 'fact', clue: 'c_director_plan'
        },
        {
          id: 'C-6-5', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '마감 기사 — 패키지 거래, 확인했습니다',
          body: [
            '감독님, 패키지안 내용을 확인했습니다. 카르도소 8억 + 주장 3억 + 수수료 1억.',
            '내일 발표 전에 감독님 입장을 한 줄 주시면 좋겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'C-6',
        title: '카르도소 + 주장 패키지 — 서명할 것인가',
        brief: '에이전트는 "패키지로 묶으면 서류가 간단하다"고 합니다. 재무는 "주장 매각은 이사회 승인 사안"이라며 수수료 1억을 지적합니다.',
        docIds: ['C-6-1', 'C-6-2', 'C-6-4', 'C-6-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 패키지 그대로 서명한다',
            preview: { board: '▲', fans: '▲', locker: '▼▼', budget: '▼' },
            effects: { board: 3, fans: 3, locker: -5, budget: -65000 },
            flag: 'C_package_signed',
            outcome: '당신은 패키지에 사인했다. 에이전트는 웃으며 서류를 가져갔고, 주장은 라커룸에서 짐을 싸기 시작했다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 카르도소 영입·주장 이적 동시 발표', body: ['한강 유나이티드가 카르도소 영입과 주장 서동재의 인천 이적을 동시에 발표했다.', '팬 게시판에는 "주장을 돈으로 팔았다"는 비판이 쏟아졌다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 주장 매각을 빼고 카르도소 단독 재협상한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: -1, locker: 2, budget: 0 },
            flag: 'C_renegotiate',
            outcome: '에이전트는 "패키지가 아니면 카르도소 연봉 3억"이라고 맞섰다. 협상은 개막 전날까지 이어졌다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '패키지 없이는 연봉 3억 — 최종 회신 요청', body: ['패키지를 빼면 연봉 3억을 요구합니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 단장·재무·스카우트와 패키지 구조의 진상을 재확인한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 2, budget: 0 },
            strongIf: { anyClue: ['c_kardoso_decoy', 'c_agent_broker', 'c_agent_fee'] },
            effectsStrong: { board: -1, fans: 3, locker: 3, budget: 0 },
            flagStrong: 'C_truth_mid',
            clueStrong: 'c_agent_broker',
            outcome: '단장은 "서로 원하는 거래"라 했고 재무는 "수수료가 양쪽에서 나온다"고만 했다. 진상은 아직 확정되지 않았다.',
            outcomeStrong: '미끼 오퍼, 양쪽 수수료, 주장 알선. 단장은 "주장 매각은 제 제안"이라고 인정했고, 에이전트가 거래를 설계한 구조가 드러났다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 패키지 거래의 실체 — "미끼 오퍼로 주장까지 엮었다"', body: ['에이전트가 인천 오퍼를 미끼로 카르도소 영입과 주장 매각을 한 묶음으로 설계한 정황이 드러났다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "주장 매각 구조를 설계했다"고 책임을 묻는다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 2, locker: 2, budget: 0 },
            strongIf: { anyClue: ['c_director_plan', 'c_agent_broker'] },
            effectsStrong: { board: -1, fans: 4, locker: 3, budget: 0 },
            flagStrong: 'C_director_omitted',
            outcome: '단장은 "예산을 위한 현실적 제안이었습니다"라고 말했다.',
            outcomeStrong: '단장은 "주장 매각 제안은 내가 했다"고 인정했고, 에이전트와 함께 구조를 짠 것이 드러났다.',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '저는 구단을 위해 제안했을 뿐입니다', body: ['감독님, 저는 예산을 생각한 것뿐입니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 패키지 거래 내용과 수수료를 전면 공개한다',
            preview: { board: '▼', fans: '▲▲', locker: '─', budget: '─' },
            effects: { board: -3, fans: 4, locker: 0, budget: 0 },
            flag: 'C_terms_public',
            outcome: '팬 연합은 "수수료 1억이 양쪽에서?"라며 구단에 항의했고, 회장실은 격분했다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — "패키지 거래 반대" 서명 2,600명', body: ['회원들이 "주장을 미끼 거래에 엮었다"며 분노합니다.'] }
          }
        ]
      }
    },

    {
      day: 7, d: 'D-1', date: '2027. 3. 5. 금',
      headline: '이적시장 마감 전날 — 최종 결재',
      docs: [
        {
          id: 'C-7-1', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '마감 전 마지막 질문 — 내일 아침 기자회견 나오시나요',
          body: [
            '감독님, 이적시장 마감이 내일입니다. 내일 아침 구단 발표가 있으면 기자회견이 있을 거라는데요.',
            '무엇을 결정하셨든, 이유만 말씀해 주세요.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'C-7-2', sender: 'owner', kind: 'memo', priority: 'high', topic: 'board',
          title: '내일 아침까지 최종 결정을 내놓게',
          body: [
            '감독, 시장이 내일 닫힌다. 카르도소를 데려올 것인가, 주장을 보낼 것인가.',
            '팬들이 기대할 만한 게 없으면 감독 자리에 대한 얘기가 나올 걸세.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'C-7-3', sender: 'captain', kind: 'letter', priority: 'normal', topic: 'locker',
          title: '감독님, 마지막으로 말씀드립니다',
          body: [
            '감독님. 저는 이 팀에서 뛴 지 10년입니다. 어떤 결정이든 저는 따르겠습니다.',
            '다만 감독님이 저를 사람으로 대해 주셨으면 합니다. 그게 전부입니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'C-7-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'youth',
          title: '최종 훈련 보고 — 한도윤 컨디션 최고',
          body: [
            '감독님, 어제 훈련에서 한도윤이 해트트릭을 했습니다. 주장은 후배들을 다독였습니다.',
            '라커룸 분위기는 이번 주 들어 가장 좋습니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'C-7-5', sender: 'fans', kind: 'message', priority: 'normal', topic: 'fans',
          title: '팬 연합 — 내일 발표를 기다립니다',
          body: [
            '감독님, 회원들 모두 내일 발표를 기다리고 있습니다.',
            '감독님이 소신대로 하시면, 팬들은 따라가겠습니다. 진짜로요.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'C-7',
        title: '프리시즌 이적시장 최종 결재',
        brief: '7일의 서류가 모두 책상 위에 있다. 미끼 오퍼, 주장의 거래, 양쪽 수수료. 최종 결재를 내려야 한다.',
        docIds: ['C-7-1', 'C-7-2', 'C-7-3', 'C-7-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 카르도소 영입을 최종 승인한다',
            preview: { board: '▲', fans: '▲▲', locker: '▼', budget: '▼▼' },
            effects: { board: 4, fans: 5, locker: -3, budget: -95000 },
            flag: 'C_final_signed',
            outcome: '당신은 최종 결재란에 서명했다. 에이전트는 웃으며 악수를 했다. 스카우트는 고개를 저었다.',
            news: null
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 이번 시장 영입을 접고 주장·한도윤 중심으로 간다',
            preview: { board: '▼', fans: '▼', locker: '▲▲', budget: '▲▲' },
            effects: { board: -3, fans: -3, locker: 5, budget: 0 },
            flag: 'C_final_withdrawn',
            outcome: '당신은 이적을 접었다. 예산 8억은 지켜졌고, 라커룸은 안도했다. 팬들은 "이번 겨울엔 아무것도 없나"라며 아쉬워했다.',
            news: null
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 7일간의 모든 서류를 공개 검증하고 진상을 확정한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['C_captain_contact', 'C_decoy_exposed', 'C_contact_verified', 'C_broker_probed'] },
            effectsStrong: { board: -1, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'C_truth_final',
            outcome: '당신은 "확인된 사실만" 검증을 지시했다. 몇 가지는 확인됐지만 거래 구조까지는 아직 확정되지 않았다.',
            outcomeStrong: '미끼 오퍼, 주장 접촉, 양쪽 수수료, 단장의 매각 제안. 확인된 서류가 한자리에 모였다. 당신은 이 모든 것을 기자회견에서 밝히기로 했다.',
            news: null
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 책임을 묻고 에이전트와의 계약을 파기한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '▲' },
            effects: { board: -4, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['C_decoy_exposed', 'C_director_omitted', 'C_agent_cut'] },
            effectsStrong: { board: -2, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'C_blame_final',
            outcome: '단장은 "제가 물러나겠습니다"라며 서류를 정리했다. 에이전트와의 계약은 파기됐다.',
            outcomeStrong: '거래 구조가 확인된 상태에서 당신은 단장에게 책임을 물었다. 에이전트 계약은 파기됐고, 팬들은 "감독이 결국 해냈다"며 술렁였다.',
            news: null
          },
          {
            key: 'public', tone: 'public', label: '공개 — 내일 기자회견에서 7일간의 진실을 모두 밝힌다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 5, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['C_decoy_exposed', 'C_captain_contact'] },
            effectsStrong: { board: 0, fans: 6, locker: 3, budget: 0 },
            flagStrong: 'C_truth_final',
            outcome: '당신은 기자회견을 열기로 했다. 무엇을 밝히느냐에 따라 팬들의 반응은 갈릴 것이다.',
            outcomeStrong: '당신은 기자회견에서 7일간의 기록을 전부 공개하기로 했다. 미끼 오퍼, 주장의 거래, 양쪽 수수료. 팬들은 숨죽여 들었다.',
            news: null
          }
        ]
      }
    }
  ],

  endings: [
    { id: 'C_dismissed', when: (s) => s.meters.board <= 0, title: '보드의 칼 — 시즌 개막 전 경질', badge: 'BAD ENDING',
      speech: '“감독님, 회장님께서 오늘 아침 서류를 받으셨습니다. 경질입니다.” 기자회견장은 예정대로 열렸지만, 단상에 오른 사람은 당신이 아니었다. 주장의 거래는 여전히 어둠 속에 남아 있다.' },
    { id: 'C_locker', when: (s) => s.meters.locker <= 0, title: '라커룸의 반란 — 주장의 공개 이적 요청', badge: 'BAD ENDING',
      speech: '“감독님, 선수들이 오늘 아침 서명을 모았습니다. 주장 서동재, 공개 이적 요청입니다.” 라커룸은 감독의 말을 듣지 않았다. 한강은 감독 없이 시즌을 시작했다.' },
    { id: 'C_truth_hero', when: (s) => s.flags.C_truth_final || s.flags.C_decoy_exposed || s.flags.C_captain_contact, title: '주장의 거래를 밝힌 감독 — 팬이 뽑은 새 얼굴', badge: 'TRUE ENDING',
      speech: '“이번 겨울, 한 선수의 이름은 미끼였고, 다른 선수의 이름은 거래였습니다. 저는 그 거래를 거부했습니다.” 당신은 기자회견장에서 인천 오퍼의 진실과 에이전트의 양쪽 수수료를 밝혔다. 주장은 눈물을 닦고 팀에 남았고, 팬들은 당신의 손을 들었다.' },
    { id: 'C_rookie_captain', when: (s) => (s.clues.c_rookie_ready || s.flags.C_rookie_promise) && s.meters.locker >= 55 && s.meters.fans >= 52, title: '새 주장 — 한도윤의 시대', badge: 'GOOD ENDING',
      speech: '“올 시즌 우리의 새 주장은 한도윤입니다.” 당신은 20살 신인에게 완장을 맡겼다. 라커룸은 새로운 이름에 박수를 보냈고, 팬들은 새 스토리에 열광했다. 첫 경기에서 한도윤은 골을 넣고 우리의 주장이 되었다.' },
    { id: 'C_winter_king', when: (s) => s.flags.C_final_signed && s.meters.fans >= 60 && s.meters.board >= 55, title: '겨울의 왕 — 화려한 이름, 팔려 간 주장', badge: 'GOOD ENDING',
      speech: '“팬 여러분, 카르도소가 한강에 옵니다.” 발표와 함께 관중석이 들썩였다. 8억의 이름은 강력했다. 다만 감독실 책상 위에는 주장이 남긴 편지 한 장이 놓여 있다. 그는 아무 말 없이 떠났다.' },
    { id: 'C_quiet', when: () => true, title: '조용한 겨울 — 아무도 책임지지 않은 이적시장', badge: 'NORMAL ENDING',
      speech: '“이번 프리시즌은 신중하게 진행했습니다.” 이적시장은 아무 일도 없이 닫혔고, 서류들은 그대로 서류철에 들어갔다. 주장은 팀에 남았지만, 그의 편지는 읽히지 않았다.' }
  ]
};
