// 시나리오 B — 「위조된 메디컬」
// 숨은 진상: 에이전트가 메디컬 판독문을 위조(무릎 연골 3급 손상 은폐). 회장은 직접 에이전트와 접촉해 지명 영입을 지시했고,
// 단장은 의심했지만 회장 지시에 밀려 덮었다. 스카우트가 현장에서 무릎 이상을 포착했다.

export const SCENARIO_B = {
  id: 'B',
  title: '위조된 메디컬',
  tagline: '두 장의 판독문, 한 명의 에이전트',
  target: '에밀 카르도소',
  spoiler: '에이전트 임세라가 검사기관을 직접 지정하고 메디컬 판독문을 위조했다. 원본에는 "무릎 연골 3급 손상"이 있고, 구단에 제출된 문서에는 "정상"으로 적혀 있다. 회장 윤태건은 에이전트와 직접 통화해 지명 영입을 지시했고, 단장 강태윤은 무릎 이상을 의심했지만 회장 지시에 밀려 덮었다. 계약은 3년 분할 지급·위약금 2배 조항으로 총액 9.5억, 사실상 예산 전액을 소진한다.',
  intro: {
    title: '감독 취임 첫 아침',
    body: [
      '2월 27일, 토요일. 프리시즌 이적시장 마감까지 7일.',
      '한강 유나이티드 감독실 책상 위에 서류함이 놓여 있다. 이번 겨울 구단의 이적 예산은 12억 원.',
      '첫 장은 단장이 올린 영입 보고서. 두 번째 장은 스카우트의 현장 보고. 두 문서가 같은 선수를 두고 정반대를 말한다.'
    ]
  },

  clues: {
    b_knee_history: { label: '스카우트: 카르도소는 2025년 무릎 연골 손상 이력, 2026시즌 후반 교체 출전', full: '스카우트는 카르도소에게 2025년 무릎 연골 손상 이력이 있고 2026시즌 후반에는 교체로만 출전했다고 보고했다.', topic: 'medical', npc: 'scout' },
    b_medical_two: { label: '메디컬 판독문이 두 장 — 검사소 원본은 "무릎 연골 3급 손상", 제출본은 "정상"', full: '메디컬 판독문이 두 장 있다. 검사소 원본에는 무릎 연골 3급 손상, 구단에 제출된 문서에는 정상이라고 적혀 있다.', topic: 'medical', npc: 'reporter' },
    b_reporter_docs: { label: '기자: 원본 판독문 "무릎 연골 3급 손상"을 입수했다', full: '기자가 원본 판독문을 입수했고 거기에는 무릎 연골 3급 손상이라고 적혀 있다고 했다.', topic: 'media', npc: 'reporter' },
    b_inspection_site: { label: '검사기관은 에이전트가 지정 — 구단 주치의 검진은 건너뛰었다', full: '검사기관은 에이전트가 직접 지정한 곳이고 구단 주치의 검진은 건너뛰었다고 했다.', topic: 'medical', npc: 'scout' },
    b_agent_forged: { label: '에이전트가 검사 일자와 판독문을 바꿔치기했다', full: '에이전트가 검사 일자와 판독문을 바꿔치기했다고 했다.', topic: 'medical', npc: 'scout' },
    b_owner_direct: { label: '회장이 에이전트와 직접 통화해 카르도소 영입을 지시했다', full: '회장이 에이전트와 직접 통화해 카르도소 영입을 지시했다고 했다.', topic: 'board', npc: 'owner' },
    b_director_knew: { label: '단장은 무릎 이상을 의심했지만 회장 지시로 덮었다', full: '단장은 무릎 이상을 의심했지만 회장 지시로 덮었다고 했다.', topic: 'board', npc: 'director' },
    b_split_clause: { label: '이적료 3년 분할 + 위약금 2배 조항 — 재발 시 구단이 2배 부담', full: '이적료 3년 분할 지급 조건과 위약금 2배 조항이 있다. 무릎이 재발하면 구단이 2배를 부담한다.', topic: 'transfer', npc: 'finance' },
    b_total_cost: { label: '연봉·수수료 포함 총액 9.5억 — 예산 12억 중 사실상 전액 소진', full: '이적료·연봉·수수료를 합치면 총액 9.5억으로 예산 12억 중 사실상 전액을 소진한다.', topic: 'budget', npc: 'finance' },
    b_captain_doubt: { label: '주장: 부상 이력 있는 선수를 데려오면 라커룸이 납득하지 못한다', full: '주장은 부상 이력이 있는 선수를 데려오면 라커룸이 납득하지 못한다고 했다.', topic: 'locker', npc: 'captain' },
    b_rookie_promise: { label: '한도윤: 주전 기회를 약속받으면 잔류하겠다', full: '한도윤은 주전 기회를 약속받으면 한강에 남겠다고 했다.', topic: 'youth', npc: 'rookie' }
  },

  npcLines: {
    owner: {
      opening: '감독, 카르도소는 내가 직접 찍은 선수일세. 잘 좀 마무리하게.',
      weakTopic: 'transfer',
      exposeFlag: 'B_owner_exposed',
      interrogate: {
        transfer: ['내가 에이전트와 직접 통화했네. 좋은 선수야. 감독은 서류만 챙기게.', '메디컬? 에이전트가 알아서 했겠지. 나는 결과만 보네.', '이 건이 틀어지면 감독 자리 얘기가 나올 걸세.'],
        medical: ['무릎? 무슨 무릎. 에이전트가 정상이라고 했네.', '검사기관이 어디든 결과가 정상이면 되는 거 아닌가.'],
        board: ['내가 구단주일세. 내가 찍은 선수를 못 데려오겠다면 감독이 할 말이 있나?']
      },
      crack: '…그래, 내가 에이전트와 직접 통화해 "카르도소로 가자"고 했네. 회장이 지명한 선수인데 감독이 왜 그리 시시덕거리나. 무릎은… 그건 나도 모르지.',
      crackClue: 'b_owner_direct',
      cross: {
        b_owner_direct: { text: '누가 그러던가? …그래, 내가 직접 지시했네. 그게 그렇게 큰 죄인가.', susp: 6, clue: 'b_owner_direct' },
        b_medical_two: { text: '판독문이 두 장? 에이전트가 준 게 정식이지. 감독은 남의 말에 너무 흔들리네.', susp: 8 },
        b_knee_history: { text: '스카우트가 그런 걸 어떻게 아나. 현장에서 본 게 다 맞다는 법은 없지.', susp: 5 }
      }
    },
    director: {
      opening: '감독님, 카르도소 건은 회장님 직접 지시입니다. 제가 챙기고 있습니다.',
      weakTopic: 'medical',
      exposeFlag: 'B_director_exposed',
      interrogate: {
        medical: ['메디컬은 정상 판독문을 받았습니다. 에이전트가 지정한 검사기관입니다.', '무릎 이력이요? 스카우트가 뭘 보고했는지는 모르겠지만, 공식 문서는 정상입니다.', '희한하네요. 감독님은 왜 자꾸 메디컬을 파고드시는지.'],
        transfer: ['회장님이 직접 지시하셨습니다. 저는 그 지시를 실무로 옮기는 중입니다.', '3년 분할 조건은 에이전트 측 요구입니다. 저도 조항이 마음에 들지는 않습니다만…'],
        budget: ['총액 9.5억이면 예산 안에 들어옵니다. 남는 돈이 거의 없지만요.']
      },
      crack: '…솔직히 말씀드립니다. 저도 무릎이 이상하다는 걸 느꼈습니다. 그런데 회장님이 직접 지시하셔서… 제가 덮었습니다. 회장님께는 말씀하지 마십시오.',
      crackClue: 'b_director_knew',
      cross: {
        b_knee_history: { text: '그 보고서를 보긴 했습니다. 다만 에이전트가 지정한 검사기관 판독문이 공식이라고 들었습니다.', susp: 12 },
        b_medical_two: { text: '두 장이요? …제가 받은 건 한 장입니다. 나머지 한 장은 어디서 나온 겁니까.', susp: 16, clue: 'b_director_knew' },
        b_inspection_site: { text: '주치의 검진이 빠졌다는 건… 제가 실무적으로 챙겼어야 했는데 그랬습니다.', susp: 14, expose: 'B_director_knew', clue: 'b_director_knew' },
        b_owner_direct: { text: '회장님이 직접 지시하신 건 맞습니다… 저는 거역할 수 없었습니다.', susp: 8 }
      },
      crossTopic: {
        medical: { text: '공식 문서는 정상입니다. 그 이상은 제가 아는 게 없습니다.', susp: 5 }
      }
    },
    coach: {
      opening: '감독님, 훈련 준비됐습니다. 용건만 짧게요.',
      interrogate: {
        medical: ['무릎? 훈련 영상에서 봤습니다. 방향 전환할 때 무게가 실리지 않더군요.', '한 번 다친 무릎은 돌아옵니다. 나는 그게 제일 무서워요.', '감독님, 이적 선수 몸은 한 번이라도 직접 봐야 합니다.'],
        locker: ['주장이 "부상 이력 있는 애 데려와서 뭐 하게요"라고 했습니다. 선수들이 납득을 못 해요.']
      },
      crack: '제가 본 건 영상입니다만, 무릎은 완벽하게 돌아온 게 아닙니다. 그건 분명합니다.',
      cross: {
        b_knee_history: { text: '스카우트 보고가 맞습니다. 영상으로도 보입니다. 오른쪽 무릎이요.', susp: 0 },
        b_medical_two: { text: '두 장이요? 그럼 현장에서 본 것과 정상 판독문이 맞을 리가 없죠.', susp: 2 }
      }
    },
    captain: {
      opening: '감독님, 부르셨습니까.',
      interrogate: {
        locker: ['부상 이력 있는 선수께 8억을 쓰면, 선수들이 뭐라고 하겠습니까.', '감독님이 직접 몸 상태를 확인하세요. 우리는 그 사람과 뛰어야 합니다.', '한도윤은 성실합니다. 기회를 주시면 팀에 보탬이 되죠.'],
        medical: ['무릎 이력이 있으면 저는 반대입니다. 그게 솔직한 말입니다.']
      },
      crack: '제가 왜 이렇게 말하는지 아십니까. 작년에 동료 하나가 부상 이력 있는 선수 영입에 밀려 팀을 떠났습니다. 그래서입니다.',
      cross: {
        b_knee_history: { text: '그 이력이면 저는 반대표입니다. 라커룸도 같습니다.', susp: 0 },
        b_split_clause: { text: '위약금 2배요? 그런 조항을 받아들이면 구단이 감당하겠다는 뜻입니까.', susp: 2 }
      }
    },
    rookie: {
      opening: '감독님… 부르셨습니까.',
      interrogate: {
        youth: ['저, 저는 그냥 기회를 주시면 최선을 다하겠습니다.', '카르도소 선수가 오시면 저는 후보가 되겠죠… 그럼 제 계약 보너스는…'],
        transfer: ['영상은 봤어요. 대단한 선수죠… 저 같은 사람은 기회가 없겠죠.']
      },
      crack: '저는… 감독님이 주전으로 써 주시면 한강에 남고 싶어요. 다른 데 전화는 왔지만 거절했어요.',
      cross: {
        b_knee_history: { text: '아, 그거… 훈련장에서 들었어요. 무릎이 안 좋다고요.', susp: 2 }
      }
    },
    agent: {
      opening: '감독님, 반갑습니다. 임세라입니다. 서류는 다 준비되어 있습니다.',
      weakTopic: 'medical',
      exposeFlag: 'B_agent_exposed',
      interrogate: {
        medical: ['판독문은 정상입니다. 검사기관도 공식 기관입니다.', '무릎? 초기 단계의 가벼운 자극이 있었지만 완치됐습니다. 판독문에 나와 있습니다.', '의심하시면 명예훼손입니다. 저는 서류를 드렸습니다.'],
        transfer: ['3년 분할에 위약금 조항이 붙습니다. 시장에서는 흔한 조건이죠.', '오늘 서명하시면 선수는 바로 팀에 합류합니다.']
      },
      crack: '…감독님, 그 판독문은 제가 다시 받은 겁니다. 검사기관에 사정이 있어서 날짜를… 아니, 저는 정상 문서를 드렸습니다. 그 이상은 말할 게 없습니다.',
      crackClue: 'b_agent_forged',
      cross: {
        b_medical_two: { text: '두 장이요? 어디서 나온 문서인지 모르겠네요. 공식은 제가 드린 한 장뿐입니다.', susp: 14 },
        b_agent_forged: { text: '…그 문서는 초안입니다. 명예훼손으로 갈 겁니다.', susp: 20, expose: 'B_agent_forged', clue: 'b_agent_forged' },
        b_inspection_site: { text: '검사기관은 제가 잘 아는 곳입니다. 구단 주치의까지 필요합니까?', susp: 6 },
        b_knee_history: { text: '스카우트는 영상만 본 사람 아닙니까. 판독문이 더 정확합니다.', susp: 5 }
      }
    },
    scout: {
      opening: '감독님, 문기혁입니다. 현장 보고와 문서가 다릅니다.',
      interrogate: {
        medical: ['2025년 무릎 연골 손상, 2026시즌 후반 교체 출전만 9경기. 이게 현장 기록입니다.', '검사기관은 에이전트가 지정한 곳이었습니다. 구단 주치의 검진은 없었습니다.', '검사 일자가 바뀐 흔적이 있습니다. 판독문의 서명 일자와 접수 일자가 안 맞습니다.'],
        transfer: ['감독님, 이 선수 무릎은 한 번 터졌습니다. 8억은 과합니다.']
      },
      crack: '제가 확인한 건 이겁니다. 에이전트가 검사 일자와 판독문을 바꿔치기했습니다. 원본은 제가 따로 보관합니다.',
      cross: {
        b_knee_history: { text: '네, 그대로입니다. 2025년 무릎 연골 손상, 2026년 후반 교체 출전 9경기.', susp: 0 },
        b_medical_two: { text: '그렇습니다. 원본은 손상, 제출본은 정상. 두 장의 서명 일자가 다릅니다.', susp: 0, clue: 'b_agent_forged' },
        b_inspection_site: { text: '검사기관은 에이전트가 정했습니다. 구단 주치의 검진 기록은 없습니다.', susp: 0 }
      }
    },
    reporter: {
      opening: '감독님, 최은채입니다. 제보가 들어와서요.',
      interrogate: {
        media: ['메디컬 판독문 두 장을 입수했습니다. 하나는 정상, 하나는 무릎 연골 3급 손상입니다.', '어느 쪽이 진짜인지 감독님이 확인해 주셔야 기사가 섭니다.', '마감은 내일 아침입니다.'],
        medical: ['판독문 원본에 마스킹 처리된 이름이 한 곳 있어요. 그게 어디서 나온 문서인지 감독님은 아실 겁니다.']
      },
      crack: '원본 판독문은 "무릎 연골 3급 손상"입니다. 검사 일자는 2월 20일. 구단에 제출된 문서와 다른 날짜입니다.',
      cross: {
        b_medical_two: { text: '네, 두 장입니다. 원본 쪽은 무릎 연골 3급 손상이죠.', susp: 0, clue: 'b_medical_two' },
        b_agent_forged: { text: '바꿔치기라면 이건 단순한 이적 기사가 아닙니다. 특종이죠.', susp: 0 },
        b_inspection_site: { text: '검사기관이 에이전트 지정이라니… 원본이 왜 따로 나왔는지 설명이 됩니다.', susp: 0 }
      }
    },
    fans: {
      opening: '감독님, 팬 연합입니다. 카르도소 영입 소식, 기다리고 있습니다.',
      interrogate: {
        fans: ['무릎? 발목? 팬들은 "아픈 선수 데려와서 뭐 하냐"고 벌써 걱정합니다.', '팬들은 이름보다 "우리에게 맞는 선수"를 원합니다.'],
        media: ['기자들이 문의를 많이 합니다. 저희도 확인된 것만 알려 주고 싶어요.']
      },
      crack: '회원들 사이에서 벌써 "무릎 이상 있는 선수면 반대"라는 글이 오릅니다. 저도 감독님 의견을 듣고 싶습니다.',
      cross: {
        b_knee_history: { text: '그 이력이면 팬들 반응이 좋지 않습니다. 팬들은 정직한 구단을 원합니다.', susp: 0 },
        b_medical_two: { text: '그런 문서가 두 장이라니… 감독님이 팬들 앞에서 설명해 주셔야 합니다.', susp: 0 }
      }
    },
    finance: {
      opening: '감독님, 백서연입니다. 계약 구조 검토했습니다.',
      interrogate: {
        budget: ['이적료 8억에 연봉 2.5억, 수수료 8천만. 총액 9.5억입니다. 예산 12억 중 사실상 전액이죠.', '3년 분할 지급 조건은 결국 매년 3억 가까이 나간다는 뜻입니다.'],
        transfer: ['위약금 2배 조항입니다. 무릎이 재발하면 구단이 이적료의 2배를 부담합니다.', '이 조항은 무릎 이상을 전제하지 않으면 들어갈 이유가 없습니다.']
      },
      crack: '숫자로 말씀드리면, 위약금 2배 조항과 3년 분할은 재발 리스크를 구단에 전가하는 구조입니다. 에이전트는 무릎을 알고 있습니다.',
      cross: {
        b_split_clause: { text: '위약금 2배, 3년 분할. 이 조합은 재발 시 구단이 2배를 냅니다.', susp: 0, clue: 'b_split_clause' },
        b_total_cost: { text: '총액 9.5억입니다. 12억 중 사실상 전액이 소진됩니다.', susp: 0 },
        b_medical_two: { text: '판독문이 두 장이라면 지출 결의를 멈추셔야 합니다.', susp: 0 }
      }
    }
  },

  days: [
    {
      day: 1, d: 'D-7', date: '2027. 2. 27. 토',
      headline: '이적시장 마감 7일 전 — 서로 다른 두 보고서',
      docs: [
        {
          id: 'B-1-1', sender: 'director', kind: 'memo', priority: 'high', topic: 'transfer',
          title: '카르도소 영입 — 회장님 직접 지시 사안입니다',
          body: [
            '감독님, 회장님께서 직접 지시하신 카르도소 영입 건입니다. 메디컬 검사는 완료되었고 판독문은 정상입니다.',
            '이적료 8억(3년 분할), 연봉 2.5억(2년), 수수료 8천만. 에이전트는 오늘 18시까지 회신을 요구합니다.',
            '회장님 지시 사안이니 오늘 서명 승인 부탁드립니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 제안 조건 (에이전트)', head: ['항목', '내용'], rows: [['이적료', '8억 원 (3년 분할)'], ['연봉', '2.5억 원 × 2년'], ['에이전트 수수료', '8,000만 원'], ['회신 기한', '오늘 18:00']] },
            { type: 'note', text: '첨부: 메디컬 판독문(정상) — 검사기관 S프리미어, 접수 2/21.' }
          ],
          truth: 'exaggerated', contra: { with: 'B-1-2', clue: 'b_knee_history', label: '단장 "메디컬 정상" ↔ 스카우트 "무릎 연골 손상 이력"' }
        },
        {
          id: 'B-1-2', sender: 'scout', kind: 'report', priority: 'high', topic: 'medical',
          title: '현장 보고 — 카르도소 무릎, 이상 징후가 있습니다',
          body: [
            '감독님, 문기혁입니다. 지난주 현지에서 봤습니다.',
            '2025년 무릎 연골 손상 이력이 있고, 2026시즌 후반에는 교체로만 9경기를 뛰었습니다. 방향 전환 동작에서 무게가 실리지 않았습니다.',
            '단장실에 보낸 판독문(정상)과 제가 본 몸 상태가 다릅니다. 구단 주치의 검진은 없었던 걸로 압니다. 확인 부탁드립니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 최근 2시즌 출전·부상', head: ['시즌', '선발', '교체', '부상'], rows: [['2025', '21', '7', '무릎 연골 손상 (결장 10)'], ['2026', '8', '9', '무릎 관리 (교체 9경기)']] }
          ],
          truth: 'fact', clue: 'b_knee_history'
        },
        {
          id: 'B-1-3', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '메디컬 검사 완료 — 정상 판독문 제출합니다',
          body: [
            '감독님, 임세라입니다. 카르도소 메디컬 검사는 완료되었고 판독문은 정상입니다.',
            '검사기관은 S프리미어로 제가 지정했습니다. 공식 기관이고 문제없습니다.',
            '18시까지 회신 부탁드립니다. 오늘이 지나면 인천 파도 쪽으로 갑니다.'
          ],
          attachments: [{ type: 'note', text: '첨부: 판독문 사본 — "무릎: 특이소견 없음 / 검사일 2/20"' }],
          truth: 'false', contra: { with: 'B-1-4', clue: 'b_inspection_site', label: '에이전트 "검사기관 지정 완료" ↔ 재무 "주치의 검진 미실시"' }
        },
        {
          id: 'B-1-4', sender: 'finance', kind: 'email', priority: 'normal', topic: 'budget',
          title: '카르도소 총액 9.5억 — 예산 12억 중 사실상 전액입니다',
          body: [
            '감독님, 이적료 8억에 연봉 2.5억(2년간 5억 중 2.5억), 수수료 8천만을 합치면 총액 9.5억입니다.',
            '예산 12억 중 사실상 전액이 소진됩니다. 3년 분할 조건이라는 점도 눈여겨보셔야 합니다.',
            '추가로 구단 주치의 검진 기록이 없습니다. 검사기관이 에이전트 지정이라면 재확인이 필요합니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 총액 산출 (재무팀)', head: ['항목', '금액'], rows: [['이적료', '8억 (3년 분할)'], ['연봉 1년차', '2.5억'], ['에이전트 수수료', '0.8억'], ['총액', '9.5억 / 12억']] }
          ],
          truth: 'fact', clue: 'b_total_cost'
        },
        {
          id: 'B-1-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'medical',
          title: '훈련 영상 검토 — 무릎이 마음에 걸립니다',
          body: [
            '감독님, 카르도소 경기 영상을 30분 봤습니다. 방향 전환할 때 오른쪽 무릎에 무게가 실리지 않습니다.',
            '한 번 다친 무릎은 다시 옵니다. 영입하시려면 구단 주치의 검진은 필수입니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'B-1',
        title: '카르도소 영입 — 오늘 서명을 승인할 것인가',
        brief: '단장은 "회장 지시, 메디컬 정상"이라 하고, 스카우트와 수석코치는 "무릎 이상"을 보고합니다. 재무는 "총액 9.5억, 주치의 검진 없음"입니다.',
        docIds: ['B-1-1', 'B-1-2', 'B-1-3', 'B-1-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 오늘 서명을 승인한다',
            preview: { board: '▲', fans: '▲', locker: '▼', budget: '▼▼' },
            effects: { board: 3, fans: 5, locker: -2, budget: -80000 },
            flag: 'B_signed_d1',
            outcome: '당신은 서명을 승인했다. 에이전트는 서류를 받아갔고, 수석코치는 "무릎은 확인하셨습니까"라고 조용히 물었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 8억 공격수 영입 합의… "회장 직권"', body: ['한강 유나이티드가 8억 원에 카르도소 영입을 합의했다.', '구단 관계자는 "회장님이 직접 지시한 카드"라고 말했다. 주치의 검진은 없었다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 구단 주치의 검진이 끝날 때까지 서명을 미룬다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '▲' },
            effects: { board: -2, fans: -1, locker: 2, budget: 0 },
            flag: 'B_held_d1',
            outcome: '에이전트는 "주치의 검진은 시간 낭비"라며 거부했고, 회장실에서는 "감독이 일을 그르친다"는 말이 흘러나왔다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '주치의 검진은 받을 수 없습니다', body: ['검사기관 판독문이 이미 있습니다. 추가 검진은 선수 측이 동의하지 않습니다.', '내일까지 회신 없으면 인천으로 갑니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트와 재무를 불러 문서를 대조한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -3, fans: -1, locker: 2, budget: 0 },
            strongIf: { clue: 'b_knee_history' },
            effectsStrong: { board: -1, fans: 1, locker: 3, budget: 0 },
            flagStrong: 'B_doc_compared',
            outcome: '두 사람은 "확인해 보겠다"고만 했다. 스카우트는 "판독문 서명 일자가 이상하다"고 덧붙였다.',
            outcomeStrong: '스카우트의 현장 기록과 재무의 검진 미실시 확인이 맞물렸다. 단장은 "검사기관은 에이전트가 정했다"며 말을 아꼈다.',
            news: { sender: 'scout', kind: 'report', priority: 'normal', title: '대조 결과 — 검사기관은 에이전트 지정, 주치의 검진 없음', body: ['판독문의 서명 일자와 접수 일자가 다릅니다.', '스카우트는 원본 판독문을 따로 확보해 두었다고 보고했습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "왜 주치의 검진을 빼먹었나" 추궁한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -4, fans: 0, locker: 2, budget: 0 },
            flag: 'B_director_blamed',
            outcome: '단장은 "회장님 지시라서 제가 손댈 수 없는 부분이었습니다"라고 말했다. 회장실은 곧바로 전화를 걸었다.',
            news: { sender: 'owner', kind: 'memo', priority: 'high', title: '감독, 내 지시 사안을 왜 흔드나', body: ['카르도소는 내가 찍은 선수일세. 단장을 나무라면 나를 나무라는 거야.', '이 건은 내가 결정한다. 감독은 승인만 하게.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — "무릎 이력 확인 중"이라며 팬에게 투명하게 알린다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -1, fans: 3, locker: 0, budget: 0 },
            outcome: '팬 반응은 갈렸다. "확인하고 데려와라"는 반응이 많았지만, 회장실은 "발표도 전에 흔든다"며 불쾌해했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — "무릎 확인 중" 공지 확인했습니다', body: ['"정직하다"는 글이 대다수지만, "빨리 데려오라"는 글이 절반입니다.', '팬들은 결정만 기다립니다.'] }
          }
        ]
      }
    },

    {
      day: 2, d: 'D-6', date: '2027. 2. 28. 일',
      headline: '검사기관 — 에이전트가 정했다',
      docs: [
        {
          id: 'B-2-1', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 카르도소는 내가 직접 통화한 선수일세',
          body: [
            '감독, 에이전트와는 내가 직접 통화했네. 카르도소는 내가 찍은 선수야.',
            '메디컬은 에이전트가 알아서 했겠지. 감독은 승인만 하게.',
            '이 건 틀어지면 내가 감독 자리를 얘기할 걸세.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_owner_direct'
        },
        {
          id: 'B-2-2', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '검사기관은 제가 잘 아는 곳입니다',
          body: [
            '감독님, 검사기관은 S프리미어로 제가 지정했습니다. 구단 주치의까지 필요합니까?',
            '판독문은 정상이고, 혹시 무슨 얘기가 돌아도 공식 문서는 제가 드린 한 장뿐입니다.',
            '오늘 마감입니다.'
          ],
          attachments: [],
          truth: 'false', clue: 'b_inspection_site'
        },
        {
          id: 'B-2-3', sender: 'scout', kind: 'report', priority: 'normal', topic: 'medical',
          title: '검사 일자와 접수 일자가 안 맞습니다',
          body: [
            '감독님, 판독문 사본을 보니 서명 일자는 2/20인데 접수 일자는 2/21로 되어 있습니다.',
            '제가 현장에서 받은 메모에는 2/18 검사였다고 적혀 있습니다. 날짜가 바뀐 흔적이 있습니다.',
            '원본 판독문은 검사기관에 서면 요청을 해 두었습니다.'
          ],
          attachments: [
            { type: 'table', title: '판독문 날짜 대조', head: ['문서', '검사일', '서명일', '접수일'], rows: [['제출 판독문(정상)', '2/18', '2/20', '2/21'], ['현장 메모', '2/18', '—', '—'], ['원본(요청 중)', '2/18', '2/20', '—']] }
          ],
          truth: 'fact'
        },
        {
          id: 'B-2-4', sender: 'finance', kind: 'report', priority: 'high', topic: 'transfer',
          title: '계약 조항 검토 — 3년 분할, 위약금 2배',
          body: [
            '감독님, 최종안 조항을 검토했습니다. 이적료는 3년 분할 지급, 6개월 내 방출 시 위약금은 이적료의 2배입니다.',
            '무릎이 재발하면 구단이 2배를 부담합니다. 이 조항은 무릎 이상을 전제하지 않으면 들어갈 이유가 없습니다.',
            '또한 총액 9.5억은 예산 12억 중 사실상 전액입니다.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 최종안 조항 요약', head: ['조항', '내용', '리스크'], rows: [['지급', '3년 분할', '매년 3억 가까이'], ['방출 위약금', '이적료의 2배', '재발 시 구단 2배 부담'], ['총액', '9.5억', '예산 전액 소진']] }
          ],
          truth: 'fact', clue: 'b_split_clause'
        },
        {
          id: 'B-2-5', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '메디컬 관련 제보가 들어왔습니다',
          body: [
            '감독님, 최은채입니다. 카르도소 메디컬 관련 제보를 받았습니다. 판독문이 두 장이라는 내용입니다.',
            '확인만 해 주시면 기사로 쓰겠습니다. 감독님 답변을 기다립니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'B-2',
        title: '주치의 독립 검진 — 요구할 것인가',
        brief: '에이전트는 "판독문 정상, 추가 검진 불가"라 하고, 스카우트는 "검사 일자가 바뀌었다"고 합니다. 회장은 "내가 직접 통화한 선수"라고 합니다.',
        docIds: ['B-2-1', 'B-2-2', 'B-2-3', 'B-2-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 구단 주치의 독립 검진을 즉시 요구한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 2, budget: 0 },
            strongIf: { clue: 'b_inspection_site' },
            effectsStrong: { board: -1, fans: 1, locker: 3, budget: 0 },
            flagStrong: 'B_medical_forced',
            outcome: '에이전트는 "선수 동의가 없다"며 검진을 거부했다. 회장실은 "무슨 소란인가"라며 언짢아했다.',
            outcomeStrong: '주치의 검진이 강행됐다. 검진 결과지는 "무릎 연골 손상 소견"이었다. 에이전트가 지정한 검사기관 판독문과 정면으로 충돌했다.',
            news: { sender: 'coach', kind: 'memo', priority: 'high', title: '주치의 검진 결과 — 무릎 연골 손상 소견', body: ['주치의 검진에서 무릎 연골 손상 소견이 나왔습니다.', '에이전트가 제출한 판독문(정상)과 다릅니다. 원본과 대조가 필요합니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 에이전트 측 설명을 더 들어 본다',
            preview: { board: '▲', fans: '─', locker: '─', budget: '─' },
            effects: { board: 1, fans: 0, locker: 0, budget: 0 },
            outcome: '에이전트는 "판독문은 정상이고 검사기관은 공식"이라고 반복했다. 검진은 미뤄졌다.',
            news: { sender: 'agent', kind: 'message', priority: 'normal', title: '판독문은 정상, 공식 기관입니다', body: ['검진은 어렵습니다. 판독문을 믿으십시오.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트·재무와 판독문 날짜·기관을 재확인한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 1, budget: 0 },
            strongIf: { clue: 'b_inspection_site' },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'B_doc_compared',
            outcome: '문서 대조는 날짜 불일치를 확인했지만, 누가 날짜를 바꿨는지는 아직 확정되지 않았다.',
            outcomeStrong: '검사기관은 에이전트가 지정했고, 구단 주치의 검진은 없었으며, 판독문 날짜가 바뀐 흔적까지 확인됐다. 단장은 "제가 챙겼어야 했습니다"라고 말했다.',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '검진 누락 — 제 실무 부덕입니다', body: ['주치의 검진을 챙기지 못한 건 제 잘못입니다. 다만 회장님 지시 사안이라 제가 판단할 수 없었습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 에이전트에게 "주치의 검진을 거부한 책임"을 묻는다',
            preview: { board: '─', fans: '▲', locker: '─', budget: '─' },
            effects: { board: 0, fans: 2, locker: 0, budget: 0 },
            flag: 'B_agent_blamed',
            outcome: '에이전트는 "법적으로 문제없다"며 통화를 끊었다. 곧바로 인천 파도 접근설이 흘러나왔다.',
            news: { sender: 'reporter', kind: 'article', priority: 'normal', title: '한강 U, 에이전트에 "검진 거부" 지적… 협상 파열음', body: ['한강 유나이티드가 카르도소 측 에이전트에게 주치의 검진을 거부했다고 지적했다.', '에이전트 측은 "구단이 협상을 망치고 있다"고 반발했다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 메디컬 의혹을 언론에 공개한다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -3, fans: 4, locker: 0, budget: 0 },
            flag: 'B_medical_public',
            outcome: '기자 최은채는 흥미를 보였고, 회장실은 전화를 세 번 걸었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[속보] "무릎 이력 숨겼나" 한강 U 영입 논란', body: ['카르도소의 무릎 이력 은폐 의혹이 제기됐다.', '구단은 "판독문은 정상"이라는 입장만 냈다.'] }
          }
        ]
      }
    },

    {
      day: 3, d: 'D-5', date: '2027. 3. 1. 월',
      headline: '판독문 두 장 — 기자가 움직였다',
      docs: [
        {
          id: 'B-3-1', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '메디컬 판독문 두 장을 입수했습니다 — 하나는 "무릎 연골 3급 손상"',
          body: [
            '감독님, 최은채입니다. 판독문 두 장을 입수했습니다. 한 장은 "무릎 연골 3급 손상", 다른 한 장은 "정상"입니다.',
            '두 장의 검사 일자가 다릅니다. 어느 쪽이 구단에 제출된 문서인지 확인해 주십시오.',
            '이건 단순 이적 기사가 아닙니다.'
          ],
          attachments: [
            { type: 'table', title: '입수한 판독문 대조 (기자)', head: ['문서', '소견', '검사일', '비고'], rows: [['문서 A', '무릎 연골 3급 손상', '2/18', '원본 추정'], ['문서 B', '특이소견 없음', '2/20', '구단 제출본']] }
          ],
          truth: 'fact', clue: 'b_medical_two'
        },
        {
          id: 'B-3-2', sender: 'captain', kind: 'message', priority: 'normal', topic: 'locker',
          title: '감독님, 선수들이 납득을 못 합니다',
          body: [
            '감독님, 라커룸에 무릎 얘기가 돌고 있습니다. 부상 이력 있는 선수에게 8억을 쓰면 선수들이 뭐라고 하겠습니까.',
            '감독님이 직접 몸 상태를 확인하시고, 선수들 앞에서 설명해 주셔야 합니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_captain_doubt'
        },
        {
          id: 'B-3-3', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '판독문 두 장은 초안과 최종본일 뿐입니다',
          body: [
            '감독님, 판독문 두 장 얘기 들었습니다. 그건 초안과 최종본입니다. 초안에 오류가 있어서 수정한 겁니다.',
            '원본이니 뭐니 하는 문서는 출처가 의심스럽습니다. 공식 문서는 제가 드린 한 장입니다.',
            '명예훼손이 될 수 있는 얘기는 조심하시죠.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'B-3-4', sender: 'rookie', kind: 'message', priority: 'normal', topic: 'youth',
          title: '감독님… 카르도소 선수 오시면 저는요?',
          body: [
            '감독님, 저 한도윤입니다. 카르도소 선수가 오시면 저는 후보가 되겠죠…?',
            '감독님이 주전으로 써 주시면 저는 한강에 남고 싶어요. 다른 데서 전화가 왔지만 거절했어요.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_rookie_promise'
        },
        {
          id: 'B-3-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '전술 준비 — 카르도소가 오면 한도윤은 교체로 밀립니다',
          body: [
            '감독님, 카르도소가 오면 한도윤은 교체로 밀립니다. 지금 훈련 지표는 한도윤이 팀 1위인데도요.',
            '무릎이 안 좋은 선수에게 주전을 줄 거면, 저는 전술을 다시 짜야 합니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'B-3',
        title: '판독문 두 장 — 기자가 원본을 들고 왔다',
        brief: '기자는 "무릎 연골 3급 손상" 원본을 입수했다고 합니다. 에이전트는 "초안과 최종본"이라 하고, 주장은 "선수들이 납득 못 한다"고 합니다.',
        docIds: ['B-3-1', 'B-3-2', 'B-3-3', 'B-3-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 기자에게 "원본 판독문 확인 요청"을 정식으로 맡긴다',
            preview: { board: '▼', fans: '▲', locker: '─', budget: '─' },
            effects: { board: -2, fans: 2, locker: 0, budget: 0 },
            strongIf: { clue: 'b_medical_two' },
            effectsStrong: { board: -1, fans: 3, locker: 1, budget: 0 },
            flagStrong: 'B_reporter_backed',
            outcome: '기자는 원본을 검사기관에 확인하겠다고 했다. 에이전트는 "언론 플레이"라며 반발했다.',
            outcomeStrong: '기자는 원본 판독문의 검사 일자가 2/18임을 확인해 줬다. 구단 제출본(2/20)과 다르다. 기사는 내일 아침 나간다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 카르도소 "무릎 연골 3급 손상" 판독문 원본… 구단 제출본과 날짜 달라', body: ['원본 판독문은 2/18 검사에 "무릎 연골 3급 손상", 구단 제출본은 2/20 "정상"이다.', '구단은 아직 입장을 내놓지 않았다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — "확인 중"이라며 답변을 미룬다',
            preview: { board: '─', fans: '▼', locker: '─', budget: '─' },
            effects: { board: 0, fans: -2, locker: 0, budget: 0 },
            outcome: '기자는 "답변이 없으면 원본 기사로 간다"고 통보했다. 에이전트는 조용해졌다.',
            news: { sender: 'reporter', kind: 'message', priority: 'high', title: '답변 없으면 원본 기사 나갑니다', body: ['마감은 오늘 밤입니다. 감독님 한 줄만 주셔도 됩니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트에게 원본 판독문과 제출본을 대조시킨다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 1, budget: 0 },
            strongIf: { clue: 'b_medical_two' },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'B_medical_verified',
            clueStrong: 'b_agent_forged',
            outcome: '스카우트는 원본을 요청 중이라고 했다. 아직 누가 문서를 바꿨는지는 확인되지 않았다.',
            outcomeStrong: '대조 결과, 제출본의 검사 일자와 판독문이 원본과 다르다. 검사기관 관계자에 따르면 제출본은 에이전트가 다시 받아 간 문서다. 위조의 흔적이 잡혔다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '대조 결과 — 제출본은 에이전트가 다시 받아 간 문서', body: ['원본은 "무릎 연골 3급 손상", 제출본은 "정상"이며 서명 일자도 다릅니다.', '검사기관은 "에이전트가 재발급을 요청했다"고 확인했습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "판독문 확인 소홀" 책임을 묻는다',
            preview: { board: '▼', fans: '─', locker: '─', budget: '─' },
            effects: { board: -3, fans: 0, locker: 1, budget: 0 },
            outcome: '단장은 "회장님 지시 사안이라 제가 판단할 수 없었습니다"라고만 말했다.',
            news: { sender: 'director', kind: 'memo', priority: 'normal', title: '제 처지도 이해해 주십시오', body: ['회장님이 직접 지시하신 건에 제가 뭘 어떻게 할 수 있겠습니까.', '감독님이 회장님께 직접 말씀하시는 게 빠릅니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 팬 연합에 "판독문 두 장" 사실을 알리고 검증을 약속한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 3, locker: 2, budget: 0 },
            flag: 'B_issue_public',
            outcome: '팬들은 "정직하게 알려 줘서 다행"이라며 지지했다. 회장실은 "감독이 또 판을 흔든다"며 격분했다.',
            news: { sender: 'fans', kind: 'message', priority: 'normal', title: '팬 연합 — 검증 약속 환영합니다', body: ['회원들은 감독님이 먼저 알려 준 걸 신뢰합니다. 하지만 판독문이 두 장이라니 불안하네요.'] }
          }
        ]
      }
    },

    {
      day: 4, d: 'D-4', date: '2027. 3. 2. 화',
      headline: '회장의 지시, 단장의 침묵',
      docs: [
        {
          id: 'B-4-1', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 내가 에이전트와 직접 통화해 지시했네',
          body: [
            '감독, 더 이상 이 건을 흔들지 말게. 나는 에이전트와 직접 통화해 "카르도소로 가자"고 지시했네.',
            '감독은 승인만 하게. 무릎 얘기는 내가 에이전트에게 확인했네. 정상이라고 하더군.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_owner_direct'
        },
        {
          id: 'B-4-2', sender: 'director', kind: 'memo', priority: 'normal', topic: 'medical',
          title: '감독님, 저도 마음이 편치 않습니다',
          body: [
            '감독님, 솔직히 말씀드리면 저도 무릎이 이상하다는 걸 느꼈습니다.',
            '그런데 회장님이 직접 지시하셔서 제가 덮었습니다. 회장님께는 말씀하지 마십시오.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_director_knew'
        },
        {
          id: 'B-4-3', sender: 'finance', kind: 'email', priority: 'high', topic: 'budget',
          title: '지출 결의 보류 요청 — 판독문이 두 장이라면 서명 불가입니다',
          body: [
            '감독님, 판독문이 두 장이라는 보도를 봤습니다. 재무팀은 확인 전 결의를 보류하겠습니다.',
            '총액 9.5억은 예산 12억 중 사실상 전액이며, 위약금 2배 조항은 재발 시 구단이 2배를 부담하는 구조입니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_split_clause'
        },
        {
          id: 'B-4-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '라커룸 — 한도윤을 중심으로 전술을 준비하겠습니다',
          body: [
            '감독님, 주장이 "무릎 안 좋은 선수 데려오면 납득 못 한다"고 했습니다.',
            '저는 카르도소가 안 오면 한도윤을 중심으로 전술을 짜겠습니다. 그게 팀에 더 낫습니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'B-4-5', sender: 'agent', kind: 'message', priority: 'high', topic: 'transfer',
          title: '감독님, 회장님과 통화하셨습니까? 오늘 서명하셔야 합니다',
          body: [
            '감독님, 회장님께서 직접 지시하셨다고 들었습니다. 오늘 서명하시면 됩니다.',
            '판독문 얘기는 그만하시죠. 회장님도 정상이라고 확인하셨습니다.'
          ],
          attachments: [],
          truth: 'false'
        }
      ],
      agenda: {
        id: 'B-4',
        title: '회장의 지시 — 누구에게 책임을 물을 것인가',
        brief: '회장이 직접 에이전트와 통화해 지시한 사실이 드러났습니다. 단장은 "의심했지만 덮었다"고 합니다. 재무는 "지출 결의 보류"를 요청했습니다.',
        docIds: ['B-4-1', 'B-4-2', 'B-4-3', 'B-4-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 회장 지시를 따르고 오늘 서명한다',
            preview: { board: '▲', fans: '▲', locker: '▼', budget: '▼▼' },
            effects: { board: 3, fans: 4, locker: -3, budget: -80000 },
            flag: 'B_signed_d4',
            outcome: '당신은 회장의 지시대로 서명했다. 에이전트는 웃으며 서류를 가져갔고, 수석코치는 고개를 저었다.',
            news: { sender: 'coach', kind: 'memo', priority: 'high', title: '한도윤, 오늘 훈련 불참… 마음이 상한 듯합니다', body: ['한도윤이 오늘 훈련에 얼굴을 비치지 않았습니다.', '선수들 사이에서 "감독은 회장 말만 듣는다"는 말이 돕니다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 회장과 단장 사이에 누구 말이 맞는지 더 확인한다',
            preview: { board: '▼', fans: '─', locker: '─', budget: '▲' },
            effects: { board: -2, fans: 0, locker: 0, budget: 0 },
            outcome: '회장은 "내 말이 안 들리나"라며 전화를 끊었다. 단장은 아무 말도 하지 않았다.',
            news: { sender: 'owner', kind: 'message', priority: 'high', title: '감독, 내 말이 안 들리나', body: ['내가 지시한 건을 감독이 계속 붙잡고 늘어지면 나는 다른 방법을 쓰겠네.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 회장·단장·스카우트를 교차 대질해 판독문 진위를 가린다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 1, locker: 1, budget: 0 },
            strongIf: { anyClue: ['b_director_knew', 'b_inspection_site', 'b_medical_two'] },
            effectsStrong: { board: -2, fans: 3, locker: 2, budget: 0 },
            flagStrong: 'B_truth_mid',
            outcome: '각자 말이 엇갈렸다. 회장은 "통화했다", 단장은 "지시에 따랐다", 스카우트는 "문서가 이상하다"고만 했다.',
            outcomeStrong: '단장이 "무릎이 이상하다는 걸 알았다"고 말했고, 회장은 "에이전트와 직접 통화했다"고 인정했다. 판독문 두 장의 진위가 회장 지시와 맞물렸다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U 내부 "회장이 직접 지시… 단장은 덮었다"', body: ['구단 내부에서 회장이 직접 영입을 지시하고, 단장이 무릎 이상을 알면서 덮었다는 증언이 나왔다.', '구단은 확인해 줄 수 없다고 했다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "알고도 덮었다" 책임을 묻는다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -4, fans: 2, locker: 2, budget: 0 },
            strongIf: { clue: 'b_director_knew' },
            effectsStrong: { board: -3, fans: 4, locker: 3, budget: 0 },
            flagStrong: 'B_director_omitted',
            outcome: '단장은 "저는 회장님 지시에 따른 것뿐"이라며 책임을 회피했다.',
            outcomeStrong: '단장은 "무릎 이상을 알고 있었고, 회장 지시로 덮었다"고 인정했다. 회장실은 곧바로 전화를 걸어 "감독이 판을 뒤집는다"고 했다.',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '제가 덮은 건 회장님 지시 때문이었습니다', body: ['감독님, 저는 회장님 지시를 거역할 수 없었습니다.', '이 건은 회장님께 직접 말씀하셔야 합니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 회장 지시·단장 침묵·판독문 두 장을 팬에게 알린다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 5, locker: 2, budget: 0 },
            flag: 'B_owner_exposed',
            outcome: '팬 연합은 "회장이 직접 지시했다"는 말에 술렁였고, 회장실은 "감독이 구단을 팔았다"며 격분했다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — 회장 지시설에 회원들 반응이 뜨겁습니다', body: ['"구단주가 직접 나서서 아픈 선수를 데려오라 했다"는 말에 회원들이 분노합니다.', '감독님, 팬들은 감독님 편입니다.'] }
          }
        ]
      }
    },

    {
      day: 5, d: 'D-3', date: '2027. 3. 3. 수',
      headline: '원본 판독문 — 바꿔치기의 흔적',
      docs: [
        {
          id: 'B-5-1', sender: 'reporter', kind: 'article', priority: 'high', topic: 'media',
          title: '[단독] 원본 판독문 "무릎 연골 3급 손상" — 제출본과 검사일자가 다르다',
          body: [
            '감독님, 기사가 나갔습니다. 원본 판독문은 2/18 검사에 "무릎 연골 3급 손상", 구단 제출본은 2/20 "정상"입니다.',
            '검사기관에 확인한 결과, 제출본은 에이전트 측이 재발급을 요청한 문서였습니다.',
            '구단 답변을 요청했습니다.'
          ],
          attachments: [
            { type: 'table', title: '판독문 대조 (본지 입수)', head: ['구분', '검사일', '소견', '발급 경로'], rows: [['원본', '2/18', '무릎 연골 3급 손상', '검사기관 원본'], ['제출본', '2/20', '특이소견 없음', '에이전트 재발급 요청']] }
          ],
          truth: 'fact', clue: 'b_reporter_docs'
        },
        {
          id: 'B-5-2', sender: 'agent', kind: 'message', priority: 'high', topic: 'medical',
          title: '위조라니요 — 초안일 뿐입니다. 명예훼손입니다',
          body: [
            '감독님, 기사 내용은 사실이 아닙니다. 판독문은 초안과 최종본일 뿐이고 위조가 아닙니다.',
            '검사기관에 사정이 있어서 재발급한 것입니다. 정상 문서가 공식입니다.',
            '이런 얘기가 계속 나오면 선수 측도 대응을 달리합니다.'
          ],
          attachments: [],
          truth: 'false'
        },
        {
          id: 'B-5-3', sender: 'scout', kind: 'report', priority: 'high', topic: 'medical',
          title: '검사 일자·판독문 바꿔치기 확인 — 제출본은 에이전트가 다시 받은 문서입니다',
          body: [
            '감독님, 검사기관에 서면으로 확인했습니다. 제출본은 에이전트가 2/20에 재발급 요청한 문서입니다.',
            '원본은 "무릎 연골 3급 손상", 제출본은 "특이소견 없음". 같은 검사로 나올 수 없는 결과입니다.',
            '이건 위조입니다. 판독문과 검사 일자를 바꿔치기한 겁니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_agent_forged'
        },
        {
          id: 'B-5-4', sender: 'captain', kind: 'message', priority: 'normal', topic: 'locker',
          title: '감독님, 선수들 앞에서 말씀해 주셔야 합니다',
          body: [
            '감독님, 기사 보고 선수들이 난리가 났습니다. 부상 이력 있는 선수한테 8억을 쓰면 안 되죠.',
            '감독님이 선수들 앞에서 결정을 말씀해 주셔야 라커룸이 납득합니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'B-5-5', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'youth',
          title: '한도윤 중심 전술 준비 — 준비는 되어 있습니다',
          body: [
            '감독님, 카르도소가 안 오면 한도윤 중심 전술을 바로 돌릴 수 있습니다.',
            '훈련 지표는 한도윤이 팀 1위입니다. 그의 잔류 약속만 받으시면 됩니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_rookie_promise'
        }
      ],
      agenda: {
        id: 'B-5',
        title: '위조 의혹 — 에이전트의 판독문 바꿔치기, 어떻게 대응할 것인가',
        brief: '검사기관이 "제출본은 에이전트가 재발급 요청한 문서"라고 확인했습니다. 에이전트는 "초안일 뿐"이라며 명예훼손을 운운합니다.',
        docIds: ['B-5-1', 'B-5-2', 'B-5-3', 'B-5-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 검사기관 확인서를 근거로 에이전트 계약을 즉시 해지한다',
            preview: { board: '▲', fans: '▲', locker: '▲', budget: '▲▲' },
            effects: { board: 2, fans: 4, locker: 3, budget: 0 },
            strongIf: { clue: 'b_agent_forged' },
            effectsStrong: { board: 3, fans: 5, locker: 4, budget: 0 },
            flagStrong: 'B_agent_cut',
            outcome: '에이전트는 "계약 해지는 소송감"이라며 반발했지만, 검사기관 확인서가 나오자 말을 줄였다.',
            outcomeStrong: '검사기관 확인서를 근거로 계약이 해지됐다. 에이전트는 "초안을 최종본으로 착각했다"고 변명했다. 진상이 문서로 굳어졌다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '한강 U, 카르도소 계약 해지… 검사기관 "판독문 재발급 확인"', body: ['한강 유나이티드가 카르도소 측과의 계약을 해지했다.', '검사기관은 "에이전트가 판독문을 재발급 요청했다"고 확인했다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 에이전트의 해명을 기다린다',
            preview: { board: '─', fans: '▼', locker: '─', budget: '─' },
            effects: { board: 0, fans: -2, locker: 0, budget: 0 },
            outcome: '에이전트는 닷새째 해명을 미뤘다. 회장실은 "빨리 정리하라"며 재촉했다.',
            news: { sender: 'agent', kind: 'message', priority: 'normal', title: '해명 자료 준비 중입니다', body: ['정리되는 대로 드리겠습니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 검사기관·스카우트·단장을 대질해 위조 경위를 확정한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 1, locker: 1, budget: 0 },
            strongIf: { clue: 'b_agent_forged' },
            effectsStrong: { board: -1, fans: 2, locker: 2, budget: 0 },
            flagStrong: 'B_forgery_proven',
            clueStrong: 'b_agent_forged',
            outcome: '대질은 "서류상 이상하다"는 데서 멈췄다. 검사기관 확인서는 아직 받지 못했다.',
            outcomeStrong: '검사기관이 서면으로 확인했다 — 원본은 손상, 제출본은 에이전트가 재발급 요청. 같은 검사에서 나올 수 없는 두 결과다. 위조가 확정됐다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '위조 확정 — 같은 검사에서 두 결과는 나올 수 없습니다', body: ['검사기관 확인서를 첨부합니다. 원본은 손상, 제출본은 정상 판독.', '에이전트의 재발급 요청 기록이 남아 있습니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 회장에게 "직접 지시한 책임"을 묻는다',
            preview: { board: '▼▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -5, fans: 3, locker: 2, budget: 0 },
            flag: 'B_owner_blamed',
            outcome: '회장은 "감독이 나를 문책하겠다고?"라며 자리에서 일어섰다. 회장실 분위기는 최악이 됐다.',
            news: { sender: 'owner', kind: 'memo', priority: 'high', title: '감독, 각오하시게', body: ['내가 직접 지시한 건을 두고 감독이 나를 문책하겠다고 했네.', '이 건이 끝나면 감독 자리에 대한 얘기가 나올 걸세.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 검사기관 확인서와 함께 위조 의혹을 전면 공개한다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 5, locker: 2, budget: 0 },
            strongIf: { clue: 'b_agent_forged' },
            effectsStrong: { board: 0, fans: 6, locker: 3, budget: 0 },
            flagStrong: 'B_truth_final',
            outcome: '당신은 "확인 중"이라고만 밝혔다. 팬들은 더 알고 싶어 했고, 기자들은 더 파고들었다.',
            outcomeStrong: '당신은 검사기관 확인서를 공개했다. 원본과 제출본이 다르고, 에이전트가 재발급을 요청했다는 사실까지. 팬들은 숨죽여 들었다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — 감독님이 진실을 공개했습니다', body: ['회원들이 "감독이 결국 해냈다"며 응원 글을 올립니다.', '회장실은 아직 입장을 내놓지 않고 있습니다.'] }
          }
        ]
      }
    },

    {
      day: 6, d: 'D-2', date: '2027. 3. 4. 목',
      headline: '최종 계약안 — 위약금 2배 조항, 그리고 마지막 카드',
      docs: [
        {
          id: 'B-6-1', sender: 'agent', kind: 'letter', priority: 'high', topic: 'transfer',
          title: '카르도소 최종안 — 위약금 2배 조항 포함, 내일 오전까지',
          body: [
            '감독님, 최종 조건입니다. 이적료 8억(3년 분할), 연봉 2.5억, 수수료 8천만.',
            '그리고 6개월 내 방출 시 위약금 2배 조항입니다. 표준 조건이고 급할수록 꼼꼼히 보셔야겠지만요.',
            '내일 오전까지 사인해 주십시오.'
          ],
          attachments: [
            { type: 'table', title: '카르도소 최종 제안 (에이전트)', head: ['조항', '내용'], rows: [['이적료', '8억 (3년 분할)'], ['연봉', '2.5억 × 2년'], ['방출 위약금', '이적료의 2배'], ['총액', '9.5억'], ['회신 기한', '내일 오전 10시']] }
          ],
          truth: 'omitted'
        },
        {
          id: 'B-6-2', sender: 'finance', kind: 'email', priority: 'high', topic: 'transfer',
          title: '최종안 검토 의견 — 위약금 2배, 서명하지 마십시오',
          body: [
            '감독님, 최종안은 위약금 2배 조항에 3년 분할까지 붙어 있습니다.',
            '무릎이 재발하면 구단이 이적료의 2배를 부담합니다. 총액 9.5억은 예산 전액입니다.',
            '이 조항은 무릎 이상을 전제하지 않으면 들어가지 않습니다. 에이전트는 무릎을 알고 있습니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_split_clause'
        },
        {
          id: 'B-6-3', sender: 'owner', kind: 'message', priority: 'high', topic: 'board',
          title: '감독, 내일이면 끝이야. 서명하게',
          body: [
            '감독, 내일이면 시장이 닫히네. 서류 가지고 뭘 그렇게 고민하나.',
            '내일 오전까지 사인 못 하면 감독 책임이다.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'B-6-4', sender: 'scout', kind: 'report', priority: 'normal', topic: 'medical',
          title: '위약금 2배는 에이전트가 무릎을 안다는 증거입니다',
          body: [
            '감독님, 위약금 2배 조항은 재발 리스크를 구단에 두 배로 전가하는 구조입니다.',
            '에이전트가 무릎을 모른다면 이런 조항을 넣을 이유가 없습니다. 서명하시면 나중에 구단이 2배를 냅니다.'
          ],
          attachments: [],
          truth: 'fact', clue: 'b_split_clause'
        },
        {
          id: 'B-6-5', sender: 'reporter', kind: 'message', priority: 'normal', topic: 'media',
          title: '마감 기사 — 위약금 2배 조항, 확인했습니다',
          body: [
            '감독님, 최종안에 위약금 2배 조항이 들어 있다고 확인했습니다. 이거 기사로 쓸 만합니다.',
            '내일 발표 전에 감독님 입장을 한 줄 주시면 좋겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'B-6',
        title: '카르도소 최종안 — 위약금 2배 조항 포함, 서명할 것인가',
        brief: '최종안은 이적료 3년 분할·방출 위약금 2배·총액 9.5억. 재무와 스카우트는 "서명하지 말라"고 합니다. 회장은 "내일까지 서명하라"고 합니다.',
        docIds: ['B-6-1', 'B-6-2', 'B-6-4', 'B-6-5'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 최종안 그대로 서명한다',
            preview: { board: '▲', fans: '▲▲', locker: '▼', budget: '▼▼' },
            effects: { board: 2, fans: 4, locker: -3, budget: -95000 },
            flag: 'B_signed_d6',
            outcome: '당신은 최종안에 사인했다. 에이전트는 웃으며 서류를 가져갔고, 재무 이사는 말없이 서류철을 덮었다.',
            news: { sender: 'reporter', kind: 'article', priority: 'high', title: '[단독] 한강 U, 카르도소 계약 체결… 위약금 2배 조항 논란', body: ['한강 유나이티드가 위약금 2배 조항을 포함해 카르도소와 계약을 체결했다.', '재무팀은 "재발 시 구단이 2배를 부담한다"며 우려를 표했다.'] }
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 위약금 조항을 빼는 조건으로 재협상한다',
            preview: { board: '▼', fans: '─', locker: '─', budget: '─' },
            effects: { board: -2, fans: -1, locker: 0, budget: 0 },
            flag: 'B_renegotiate',
            outcome: '에이전트는 "조항 없이는 연봉 3억"이라고 맞섰다. 협상은 개막 전날까지 이어졌다.',
            news: { sender: 'agent', kind: 'message', priority: 'high', title: '조항 제거 시 연봉 3억 — 최종 회신 요청', body: ['조항을 빼는 대신 연봉 3억, 총액 10.3억을 요구합니다. 이게 마지막입니다.'] }
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 스카우트·재무와 조항의 진상(무릎 이력)을 재확인한다',
            preview: { board: '▼', fans: '─', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 0, locker: 1, budget: 0 },
            strongIf: { anyClue: ['b_agent_forged', 'b_medical_two'] },
            effectsStrong: { board: -1, fans: 1, locker: 2, budget: 0 },
            flagStrong: 'B_trap_exposed',
            clueStrong: 'b_agent_forged',
            outcome: '스카우트는 "이 조항 자체가 이상하다"고 했지만, 위조의 확증은 아직 없다.',
            outcomeStrong: '원본 판독문과 제출본의 차이, 재발급 요청 기록, 위약금 2배 조항. 세 가지가 맞물려 에이전트의 위조가 확정됐다.',
            news: { sender: 'scout', kind: 'report', priority: 'high', title: '조항 분석 — 위조된 판독문과 위약금 2배가 짝을 이룹니다', body: ['위약금 2배 조항은 위조된 판독문(정상)과 함께 넣은 장치입니다.', '에이전트가 무릎을 알고 있었다는 증거입니다.'] }
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 "무릎 이상을 알고도 덮었다" 책임을 묻는다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 2, locker: 2, budget: 0 },
            strongIf: { anyClue: ['b_director_knew', 'b_inspection_site'] },
            effectsStrong: { board: -1, fans: 4, locker: 3, budget: 0 },
            flagStrong: 'B_director_omitted',
            outcome: '단장은 "회장님 지시에 따른 것"이라며 말끝을 흐렸다.',
            outcomeStrong: '단장은 "무릎 이상을 알고 있었고 회장 지시로 덮었다"고 인정했다. 위조된 판독문을 회장에게 올린 것도 단장이었다.',
            news: { sender: 'director', kind: 'memo', priority: 'high', title: '저는 회장님 지시를 거역할 수 없었습니다', body: ['감독님, 저는 회장님 지시대로 움직였습니다. 판독문이 위조인 줄은 저도 몰랐습니다.'] }
          },
          {
            key: 'public', tone: 'public', label: '공개 — 위약금 2배 조항과 위조 의혹을 전면 공개한다',
            preview: { board: '▼', fans: '▲▲', locker: '─', budget: '─' },
            effects: { board: -3, fans: 4, locker: 0, budget: 0 },
            flag: 'B_terms_public',
            outcome: '팬 연합은 "이런 계약은 안 된다"며 구단에 항의했고, 회장실은 격분했다.',
            news: { sender: 'fans', kind: 'message', priority: 'high', title: '팬 연합 — "위약금 2배 조항 철회" 서명 2,700명', body: ['회원 3천 명 중 2,700명이 "특약 철회·위조 수사" 서명에 이름을 올렸습니다.'] }
          }
        ]
      }
    },

    {
      day: 7, d: 'D-1', date: '2027. 3. 5. 금',
      headline: '이적시장 마감 전날 — 최종 결재',
      docs: [
        {
          id: 'B-7-1', sender: 'reporter', kind: 'message', priority: 'high', topic: 'media',
          title: '마감 전 마지막 질문 — 내일 아침 기자회견 나오시나요',
          body: [
            '감독님, 이적시장 마감이 내일입니다. 내일 아침 구단 발표가 있으면 기자회견이 있을 거라는데요.',
            '무엇을 결정하셨든, 이유만 말씀해 주세요.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'B-7-2', sender: 'owner', kind: 'memo', priority: 'high', topic: 'board',
          title: '내일 아침까지 최종 결정을 내놓게',
          body: [
            '감독, 시장이 내일 닫힌다. 카르도소를 데려올 것인가, 말 것인가.',
            '내가 바라는 건 하나야 — 팬들이 뭐라도 기대할 만한 것. 그게 아니면 감독 자리에 대한 얘기가 나올 걸세.'
          ],
          attachments: [],
          truth: 'exaggerated'
        },
        {
          id: 'B-7-3', sender: 'director', kind: 'memo', priority: 'normal', topic: 'transfer',
          title: '감독님, 최종 결정만 남았습니다',
          body: [
            '감독님, 그동안 벌어진 일은 모두 제 부덕입니다. 마지막 한 가지만 말씀드립니다.',
            '카르도소를 데려오지 않으면 이번 시장에서 우리는 아무것도 얻지 못합니다.',
            '어느 쪽이든 감독님이 결정하시면 따르겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'B-7-4', sender: 'coach', kind: 'memo', priority: 'normal', topic: 'locker',
          title: '최종 훈련 보고 — 한도윤 컨디션 최고',
          body: [
            '감독님, 어제 훈련에서 한도윤이 해트트릭을 했습니다. 주장은 후배들을 다독였습니다.',
            '라커룸 분위기는 이번 주 들어 가장 좋습니다.'
          ],
          attachments: [],
          truth: 'fact'
        },
        {
          id: 'B-7-5', sender: 'fans', kind: 'message', priority: 'normal', topic: 'fans',
          title: '팬 연합 — 내일 발표를 기다립니다',
          body: [
            '감독님, 회원들 모두 내일 발표를 기다리고 있습니다. 어떤 결정이든 팬들은 이유를 알고 싶어 합니다.',
            '감독님이 소신대로 하시면, 팬들은 따라가겠습니다.'
          ],
          attachments: [],
          truth: 'fact'
        }
      ],
      agenda: {
        id: 'B-7',
        title: '프리시즌 이적시장 최종 결재',
        brief: '7일의 서류가 모두 책상 위에 있다. 위조된 판독문, 위약금 2배 조항, 회장의 직접 지시. 최종 결재를 내려야 한다.',
        docIds: ['B-7-1', 'B-7-2', 'B-7-3', 'B-7-4'],
        options: [
          {
            key: 'approve', tone: 'yes', label: '윤허 — 카르도소 영입을 최종 승인한다',
            preview: { board: '▲', fans: '▲▲', locker: '▼', budget: '▼▼' },
            effects: { board: 4, fans: 5, locker: -3, budget: -95000 },
            flag: 'B_final_signed',
            outcome: '당신은 최종 결재란에 서명했다. 에이전트는 웃으며 악수를 했다. 수석코치는 고개를 저었다.',
            news: null
          },
          {
            key: 'hold', tone: 'hold', label: '보류 — 이번 시장 영입을 접고 한도윤 중심으로 간다',
            preview: { board: '▼', fans: '▼', locker: '▲', budget: '▲▲' },
            effects: { board: -3, fans: -3, locker: 5, budget: 0 },
            flag: 'B_final_withdrawn',
            outcome: '당신은 이적을 접었다. 예산 9.5억은 지켜졌고, 라커룸은 안도했다. 팬들은 "이번 겨울엔 아무것도 없나"라며 아쉬워했다.',
            news: null
          },
          {
            key: 'reinvestigate', tone: 'call', label: '재조사 — 7일간의 모든 서류를 공개 검증하고 진상을 확정한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '─' },
            effects: { board: -3, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['B_agent_forged', 'B_forgery_proven', 'B_truth_mid', 'B_director_omitted'] },
            effectsStrong: { board: -1, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'B_truth_final',
            outcome: '당신은 "확인된 사실만" 검증을 지시했다. 몇 가지는 확인됐지만 위조까지는 아직 확정되지 않았다.',
            outcomeStrong: '판독문 위조, 회장의 직접 지시, 단장의 침묵, 위약금 2배 조항. 확인된 서류가 한자리에 모였다. 당신은 이 모든 것을 기자회견에서 밝히기로 했다.',
            news: null
          },
          {
            key: 'blame', tone: 'blame', label: '문책 — 단장에게 책임을 묻고 에이전트와의 계약을 파기한다',
            preview: { board: '▼', fans: '▲', locker: '▲', budget: '▲' },
            effects: { board: -4, fans: 3, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['B_agent_forged', 'B_forgery_proven', 'B_director_omitted'] },
            effectsStrong: { board: -2, fans: 5, locker: 3, budget: 0 },
            flagStrong: 'B_blame_final',
            outcome: '단장은 "제가 물러나겠습니다"라며 서류를 정리했다. 에이전트와의 계약은 파기됐다.',
            outcomeStrong: '위조가 확인된 상태에서 당신은 단장에게 책임을 물었다. 에이전트 계약은 파기됐고, 팬들은 "감독이 결국 해냈다"며 술렁였다.',
            news: null
          },
          {
            key: 'public', tone: 'public', label: '공개 — 내일 기자회견에서 7일간의 진실을 모두 밝힌다',
            preview: { board: '▼', fans: '▲▲', locker: '▲', budget: '─' },
            effects: { board: -2, fans: 5, locker: 2, budget: 0 },
            strongIf: { anyFlag: ['B_agent_forged', 'B_forgery_proven'] },
            effectsStrong: { board: 0, fans: 6, locker: 3, budget: 0 },
            flagStrong: 'B_truth_final',
            outcome: '당신은 기자회견을 열기로 했다. 무엇을 밝히느냐에 따라 팬들의 반응은 갈릴 것이다.',
            outcomeStrong: '당신은 기자회견에서 7일간의 기록을 전부 공개하기로 했다. 위조된 판독문, 회장의 지시, 위약금 2배 조항. 팬들은 숨죽여 들었다.',
            news: null
          }
        ]
      }
    }
  ],

  endings: [
    { id: 'B_dismissed', when: (s) => s.meters.board <= 0, title: '보드의 칼 — 시즌 개막 전 경질', badge: 'BAD ENDING',
      speech: '“감독님, 회장님께서 오늘 아침 서류를 받으셨습니다. 경질입니다.” 기자회견장은 예정대로 열렸지만, 단상에 오른 사람은 당신이 아니었다. 위조된 판독문은 여전히 서류철 속에 묻혀 있다.' },
    { id: 'B_locker', when: (s) => s.meters.locker <= 0, title: '라커룸의 반란 — 주장의 공개 이적 요청', badge: 'BAD ENDING',
      speech: '“감독님, 선수들이 오늘 아침 서명을 모았습니다. 주장 서동재, 공개 이적 요청입니다.” 부상 이력 있는 선수를 데려오려 한 결정에 라커룸은 등을 돌렸다. 한강은 감독 없이 시즌을 시작했다.' },
    { id: 'B_truth_hero', when: (s) => s.flags.B_truth_final || s.flags.B_agent_forged || s.flags.B_forgery_proven, title: '위조를 이긴 감독 — 팬이 뽑은 새 얼굴', badge: 'TRUE ENDING',
      speech: '“7일 동안 두 장의 판독문이 서로 다른 말을 했습니다. 저는 원본을 믿었습니다.” 당신은 기자회견장에서 위조된 판독문과 회장의 직접 지시, 위약금 2배 조항을 차례로 밝혔다. 회장은 끝내 불편해했지만 팬들은 당신의 손을 들었다. 한강은 ‘돈으로 산 이름’이 아니라 ‘진실을 밝힌 감독’을 얻었다.' },
    { id: 'B_rookie_era', when: (s) => s.clues.b_rookie_promise && s.meters.locker >= 55 && s.meters.fans >= 52, title: '소년에서 주장으로 — 한도윤의 겨울', badge: 'GOOD ENDING',
      speech: '“올 시즌 우리의 새 얼굴은 한도윤입니다.” 당신은 8억의 이름을 거르고 20살 신인에게 기회를 주었다. 라커룸은 안도했고 팬들은 새 스토리에 열광했다. 7일 뒤 한도윤은 첫 경기에서 골을 넣었다.' },
    { id: 'B_winter_king', when: (s) => s.flags.B_final_signed && s.meters.fans >= 60 && s.meters.board >= 55, title: '겨울의 왕 — 화려한 이름, 남겨진 숙제', badge: 'GOOD ENDING',
      speech: '“팬 여러분, 카르도소가 한강에 옵니다.” 발표와 함께 관중석이 들썩였다. 8억의 이름은 예상대로 강력했다. 다만 두 장의 판독문 중 한 장은 여전히 서랍 속에 있다. 무릎이 터지는 날, 이 이름의 값이 다시 계산될 것이다.' },
    { id: 'B_quiet', when: () => true, title: '조용한 겨울 — 아무도 책임지지 않은 이적시장', badge: 'NORMAL ENDING',
      speech: '“이번 프리시즌은 신중하게 진행했습니다.” 이적시장은 아무 일도 없이 닫혔고, 두 장의 판독문은 서류철에 그대로 들어갔다. 회장은 만족하지 않았고, 팬들은 이유를 알고 싶어 했다.' }
  ]
};
