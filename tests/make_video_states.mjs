// 소개 영상 녹화용 게임 상태 생성 (라이브 사이트 localStorage에 주입)
import fs from 'node:fs';
import path from 'node:path';
import { createGame, markRead, toggleFlag, applyDecision, advanceDay, addClue, todayDocs, scenarioOf } from '../js/core.js';

const OUT = '/workspace/work/comon-gaffers-inbox/video/states';
fs.mkdirSync(OUT, { recursive: true });

function saveState(name, S) { fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(S)); }

function readAndFlagAll(S) {
  for (const d of todayDocs(S)) {
    markRead(S, d.id);
    if (d.contra || d.clue) toggleFlag(S, d.id);
  }
}

// 1) D1 (씬3: 문서 대조)
{
  const S = createGame({ scenarioId: 'A', seed: '20261230-A-VIDE', mode: 'full' });
  saveState('d1_clean', S);
}

// 2) D1 + 단서 확보 (씬4: 대화 / 씬5: 결재)
{
  const S = createGame({ scenarioId: 'A', seed: '20261230-A-VIDE', mode: 'full' });
  markRead(S, 'A-1-1'); markRead(S, 'A-1-2'); toggleFlag(S, 'A-1-1'); toggleFlag(S, 'A-1-2');
  markRead(S, 'A-1-3'); toggleFlag(S, 'A-1-3');
  markRead(S, 'A-1-5');
  addClue(S, 'a_medical_ankle', '문서 확인');
  markRead(S, 'A-1-4'); toggleFlag(S, 'A-1-4');
  saveState('d1_clues', S);
}

// 3) 7일차 아침 (씬6: 엔딩 → 새 회차)
{
  const S = createGame({ scenarioId: 'A', seed: '20261230-A-VIDE', mode: 'full' });
  const plan = ['reinvestigate', 'reinvestigate', 'public', 'reinvestigate', 'approve', 'blame'];
  for (let d = 0; d < 6; d++) {
    readAndFlagAll(S);
    applyDecision(S, plan[d]);
    advanceDay(S);
  }
  saveState('d7_final', S);
}

console.log('states written:', fs.readdirSync(OUT).join(', '));
