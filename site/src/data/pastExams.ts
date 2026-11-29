// Every past APCS 程式實作 problem that could be found on ZeroJudge
// (collected 2026-11-29 from ZeroJudge's own problem list: id, title and the
// source it states), plus the ones that only AA 競程's past-problem list has
// (apcs.aacpoj.com/past, read the same day). APCS does not publish past
// papers, so these are versions contributed by test takers; wording and test
// data may differ from the exam.
//
// Old format (until 2025-06): one paper of four problems, harder as the number
// goes up. New format (from 2025-10): four booklets of three problems each.

export interface PastProblem {
  slot: number;
  title: string;
  /** ZeroJudge problem id. */
  zj?: string;
  /** AA 競程 problem id, for problems that are not on ZeroJudge. */
  aa?: string;
}

export interface PastExam {
  /** YYYY-MM */
  exam: string;
  /** New format only: which official booklet. */
  booklet?: '初級' | '中級' | '中高級' | '高級';
  problems: PastProblem[];
  note?: string;
}

const p = (slot: number, title: string, zj: string): PastProblem => ({ slot, title, zj });
/** A problem that was only found on AA 競程. */
const q = (slot: number, title: string, aa: string): PastProblem => ({ slot, title, aa });

export const PAST_EXAMS: PastExam[] = [
  { exam: '2026-11', booklet: '高級', problems: [p(1, '建造堡壘', 't192'), p(2, '漫遊曼哈頓', 't193'), p(3, '切割相加', 't194')] },
  { exam: '2026-11', booklet: '中高級', problems: [q(1, '營火競賽', 'apcs202611mh1'), q(2, '火星探測資料', 'apcs202611mh2'), q(3, '考拉茲距離', 'apcs202611mh3')] },
  { exam: '2026-11', booklet: '中級', problems: [q(1, '商品比價', 'apcs202611m1'), q(2, '連線計分', 'apcs202611m2'), q(3, '轉動迷宮', 'apcs202611m3')] },
  { exam: '2026-10', booklet: '中級', problems: [q(1, '尋寶遊戲', 'apcs202610m1'), q(2, '字謎盤面產生器', 'apcs202610m2'), q(3, '運動積分', 'apcs202610m3')] },
  { exam: '2026-10', booklet: '初級', problems: [p(1, '食材採購', 't097'), p(2, '當個大老闆', 't098'), p(3, '數數遊戲', 't099')] },
  { exam: '2026-06', booklet: '中級', problems: [q(1, '學生成績計算', 'apcs202606m1'), q(2, '花圃區域選擇', 'apcs202606m2'), q(3, 'LED 螢幕偏移還原', 'apcs202606m3')] },
  {
    exam: '2026-06',
    booklet: '初級',
    problems: [q(1, '租金收益', 'apcs202606beginnerp1'), q(2, '磁磚拼貼', 'apcs202606beginnerp2'), q(3, '大眾運輸最省方案', 'apcs202606beginnerp3')],
  },
  { exam: '2026-03', booklet: '高級', problems: [p(1, '步道規劃', 's223'), p(2, '骨牌堆疊', 's224'), p(3, '貨物運送', 's225')] },
  { exam: '2026-03', booklet: '中高級', problems: [p(1, '比例分割', 's179'), p(2, '觀光旅遊', 's180'), p(3, '校運代表隊', 's181')] },
  { exam: '2026-01', booklet: '初級', problems: [p(1, '分糖果', 'r937'), p(2, '學習計劃', 'r938'), p(3, '猜拳', 'r939')] },
  { exam: '2025-11', booklet: '高級', problems: [p(1, '字母配對', 'r626'), p(2, '列印工廠', 'r627'), p(3, '翻來覆去', 'r628')] },
  { exam: '2025-10', booklet: '中級', problems: [p(1, '彗星撞擊', 'r488'), p(2, '航空拍照圖', 'r489'), p(3, '商品包裝地', 'r490')] },

  { exam: '2025-06', problems: [p(1, '小心陷阱', 'q836'), p(2, '轉盤得分', 'q837'), p(3, '貪心闖關', 'q838'), p(4, '分組遊戲', 'q839')] },
  { exam: '2025-01', problems: [p(1, '等紅綠燈', 'q181'), p(2, '字串操作', 'q182'), p(3, '重組問題', 'q183'), p(4, '分組開會', 'q184')] },
  { exam: '2024-10', problems: [p(1, '裝飲料', 'o711'), p(2, '蒐集寶石', 'o712'), p(3, '連鎖反應', 'o713'), p(4, '搭到終點', 'o714')] },
  { exam: '2024-06', problems: [p(1, '特技表演', 'o076'), p(2, '電子畫布', 'o077'), p(3, '缺字問題', 'o078'), p(4, '最佳選擇', 'o079')] },
  { exam: '2024-01', problems: [p(1, '遊戲選角', 'm931'), p(2, '蜜蜂觀察', 'm932'), p(3, '邏輯電路', 'm933'), p(4, '合併成本', 'm934')] },
  { exam: '2023-10', problems: [p(1, '機械鼠', 'm370'), p(2, '卡牌遊戲', 'm371'), p(3, '搬家', 'm372'), p(4, '投資遊戲', 'm373')] },
  { exam: '2023-06', problems: [p(1, '路徑偵測', 'k731'), p(2, '特殊位置', 'k732'), p(3, '磁軌移動序列', 'k733'), p(4, '開啟寶盒', 'k734')] },
  { exam: '2023-01', problems: [p(1, '程式考試', 'j605'), p(2, '造字程式', 'j606'), p(3, '先加後乘與函數', 'j607'), p(4, '機器出租', 'j608')] },
  { exam: '2022-10', problems: [p(1, '巴士站牌', 'i428'), p(2, '運貨站', 'j123'), p(3, '石窟探險', 'j124'), p(4, '蓋步道', 'j125')] },
  { exam: '2022-06', problems: [p(1, '數字遊戲', 'i399'), p(2, '字串解碼', 'i400'), p(3, '雷射測試', 'i401'), p(4, '內積', 'i402')] },
  { exam: '2022-01', problems: [p(1, '程式交易', 'h081'), p(2, '贏家預測', 'h082'), p(3, '數位占卜', 'h083'), p(4, '牆上海報', 'h084')] },
  { exam: '2021-11', problems: [p(1, '修補圍籬', 'g595'), p(2, '動線安排', 'g596'), p(3, '生產線', 'g597'), p(4, '真假子圖', 'g598')] },
  { exam: '2021-09', problems: [p(1, '七言對聯', 'g275'), p(2, '魔王迷宮', 'g276'), p(3, '幸運數字', 'g277'), p(4, '美食博覽會', 'g278')] },
  { exam: '2021-01', problems: [p(1, '購買力', 'f605'), p(2, '流量', 'f606'), p(3, '切割費用', 'f607'), p(4, '飛黃騰達', 'f608')] },
  { exam: '2020-10', problems: [p(1, '人力分配', 'f312'), p(2, '人口遷移', 'f313'), p(3, '勇者修煉', 'f314'), p(4, '低地距離', 'f315')] },
  { exam: '2020-07', problems: [p(1, '購物車', 'f579'), p(2, '骰子', 'f580'), p(3, '圓環出口', 'f581'), p(4, '病毒演化', 'f582')] },
  { exam: '2020-01', problems: [p(1, '猜拳', 'h026'), p(2, '矩陣總和', 'h027'), p(3, '砍樹', 'h028'), p(4, '貨物分配', 'h029')] },
  { exam: '2019-10', problems: [p(3, '傳送點', 'f166'), q(4, '刪除邊界', 'apcs201910p4')], note: '第 1、2 題找不到。' },
  {
    exam: '2019-06',
    problems: [p(1, '籃球比賽', 'e286'), p(2, '機器人的路徑', 'e287'), p(3, '互補CP', 'e288'), p(4, '美麗的彩帶', 'e289')],
    note: 'ZeroJudge 只標示出處為 APCS，考試月份是依其他考生的整理。',
  },
  {
    exam: '2019-02',
    problems: [q(2, '紅白彩帶', 'apcs201902p2'), p(3, '函數運算式求值', 'f640'), q(4, '帶著板凳排雞排的高人', 'apcs201902p4')],
    note: '第 1 題找不到。',
  },
  {
    exam: '2018-10',
    problems: [p(1, '最少相異字母', 'e313'), p(3, 'DF-expression', 'f637'), p(4, '置物櫃分配', 'e465')],
    note: '第 2 題找不到。',
  },
  { exam: '2018-06', problems: [q(1, '特殊編碼', 'apcs201806p1'), q(4, '反序數量', 'apcs201806p4')], note: '第 2、3 題找不到。' },
  { exam: '2018-02', problems: [p(3, '支點切割', 'f638'), q(4, '階梯數字', 'apcs201802p4')], note: '第 1、2 題找不到。' },
  { exam: '2017-10', problems: [p(1, '邏輯運算子', 'c461'), p(2, '交錯字串', 'c462'), p(3, '樹狀圖分析', 'c463'), p(4, '物品堆疊', 'c471')] },
  { exam: '2017-03', problems: [p(1, '秘密差', 'c290'), p(2, '小群體', 'c291'), p(3, '數字龍捲風', 'c292'), p(4, '基地台', 'c575')] },
  { exam: '2016-10', problems: [p(1, '三角形辨別', 'c294'), p(2, '最大和', 'c295'), p(3, '定時K彈', 'c296'), p(4, '棒球遊戲', 'c297')] },
  { exam: '2016-03', problems: [p(1, '成績指標', 'b964'), p(2, '矩陣轉換', 'b965'), p(3, '線段覆蓋長度', 'b966'), p(4, '血緣關係', 'b967')] },
];

/** Exams from this month on use one booklet per level instead of one paper for everyone. */
export const NEW_FORMAT_FROM = '2025-10';

export const PAST_PROBLEM_COUNT = PAST_EXAMS.reduce((n, e) => n + e.problems.length, 0);

export const zerojudgeUrl = (id: string) => `https://zerojudge.tw/ShowProblem?problemid=${id}`;
export const aacpojUrl = (id: string) => `https://apcs.aacpoj.com/problem/${id}`;

/** Where the original version of a problem can be read. */
export function externalLink(problem: PastProblem): { href: string; label: string } {
  return problem.zj
    ? { href: zerojudgeUrl(problem.zj), label: `ZeroJudge ${problem.zj}` }
    : { href: aacpojUrl(problem.aa!), label: 'AA 競程' };
}

/** Identifies one problem across the catalogue and this site's own problem pages. */
export const pastKey = (exam: string, booklet: string | undefined, slot: number) => `${exam}|${booklet ?? ''}|${slot}`;

export function examLabel(exam: string): string {
  const [y, m] = exam.split('-');
  return `${y} 年 ${Number(m)} 月`;
}
