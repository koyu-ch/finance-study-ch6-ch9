const chapters = {
  ch6: {number:'06', title:'折現現金流量評價', en:'Discounted Cash Flow Valuation', scope:'依目前上傳的第 6 章投影片整理，涵蓋 6F-4～6F-73 的主要觀念。', source:'Ch6.pdf（77 頁投影片，含插頁）；CH6.pdf（79 頁原文教材）', units:[
    ['timeline','多筆現金流與時間軸','PDF p.4–18／6F-4～6F-18','先把每筆錢移到同一個時點','終值將每筆現金流往目標點複利，現值則往 t=0 折現。期末才存入的錢，在當期期末的生息期數是零。',[String.raw`\mathrm{FV}_T = \sum_{i=0}^{T} \mathrm{CF}_i(1+r)^{T-i}`, String.raw`\mathrm{PV}_0 = \sum_{i=0}^{T}\frac{\mathrm{CF}_i}{(1+r)^i}`],'今天存 100、一年後再存 100，年利率 8%，第二年末是 100×1.08²＋100×1.08＝224.64。','兩年後才收到的 100，按 8% 折回今天是 100÷1.08²＝85.73。','已知第三年末餘額，第四年沒有新存款，如何求第四年末餘額？','把第三年末餘額乘以 1+r 一次。延長目標時點只增加生息期間。'],
    ['annuity','普通年金與期初年金','PDF p.19–42／6F-19～6F-40','第一筆款項在哪個時點？','等額且等間隔、只有固定期數的現金流是年金。普通年金第一筆在 t=1，期初年金第一筆在 t=0。同一評價時點下，期初年金每筆比普通年金早一期。',[String.raw`\mathrm{PVA} = C\frac{1-(1+r)^{-n}}{r}`, String.raw`\mathrm{FVA} = C\frac{(1+r)^n-1}{r}`, String.raw`\text{期初年金值} = \text{普通年金值}\times(1+r)`],'每月末可付 632，月利率 1%、共 48 期，可借 632[1−1.01^−48]/0.01，約 23,999.54。','同樣每期付 100，共三期。今天就付第一筆是期初年金，下期末才付第一筆是普通年金。','利率為零時，普通年金與期初年金的現值各是多少？','兩者都是 C×n。利率為零時把各筆金額直接加總。'],
    ['growth','永續年金與成長現金流','PDF p.43–51／6F-41～6F-48','固定多久？每期金額會不會變？','永續年金沒有最後一期。成長年金依固定 g 成長但只付 n 期。永續成長的標準公式需要 r>g。各公式使用下一期現金流 C₁。',[String.raw`\mathrm{PV}_{\text{平準永續}}=\frac{C_1}{r}`, String.raw`\mathrm{PV}_{\text{成長永續}}=\frac{C_1}{r-g}`, String.raw`\mathrm{PV}_{\text{成長年金}}=C_1\frac{1-\left(\frac{1+g}{1+r}\right)^n}{r-g}`],'明年先付 100，之後每年成長 2%，折現率 7%，永續現值是 100÷(0.07−0.02)＝2,000。','如果只付三筆，就用三筆折現或成長年金公式。r=g 時，成長年金的每筆現值均為 C₁/(1+r)。','題目給的是剛支付的股利 D₀，如何放進成長永續公式？','先求 D₁=D₀(1+g)，再除以 r−g。'],
    ['rates','APR、EAR 與期間換算','PDF p.52–65／6F-49～6F-62','同樣的報價利率，每年真的付一樣多嗎？','先確認利率是名目年率 APR、有效年率 EAR，還是每期利率。代入公式時，利率和現金流的期間必須一致。',[String.raw`r_{\text{每期}}=\frac{\mathrm{APR}}{m}`, String.raw`\mathrm{EAR}=\left(1+\frac{\mathrm{APR}}{m}\right)^m-1`, String.raw`\mathrm{EAR}_{\text{連續複利}}=e^{\mathrm{APR}}-1`],'APR 12%、每月複利，每月利率 1%，EAR 約 12.68%。','如果給的是 EAR 12%，等值月利率是 1.12^(1/12)−1，約 0.949%。','每月存款共四年，利率給 APR 8%、每月複利。代入什麼 r 與 n？','r=0.08÷12，n=48。'],
    ['loans','貸款種類與攤還','PDF p.66–74；6F-63～6F-70 及 Bullet Payment 插頁','每一期的付款有多少拿去還本金？','純折價貸款到期一次付清；只付息貸款平時付息、到期還本金；攤還貸款按期減本金。固定付款與固定本金是兩種不同的攤還方式。',[String.raw`\text{當期利息}=\text{期初餘額}\times r`, String.raw`\text{償還本金}=\text{付款}-\text{當期利息}`, String.raw`\text{期末餘額}=\text{期初餘額}-\text{償還本金}`],'借 5,000、五年、年利率 9%，每年期末固定付約 1,285.46。第一年利息 450、本金約 835.46，期末餘額約 4,164.54。','同一筆借款若每年固定還本金 1,000，第一年合計付 1,450；第二年利息降為 360。','固定付款的貸款，為何後期每次還的本金比較多？','本金餘額下降後利息變少；付款固定，所以剩下的本金部分變多。']
  ]},
  ch9: {number:'09',title:'淨現值與投資評估',en:'Net Present Value and Other Investment Criteria',scope:'依 12 月 7 日新增的 69 頁投影片整理，新增 IRR 的限制、MIRR 三種方法及獲利指數。',source:'Ch9.pdf（更新版投影片，PDF p.1–69；中途有插頁，依 PDF 頁碼對照）；CH9.pdf（原文教材）',units:[
    ['npv','淨現值 NPV','p.4–10','這項投資會增加多少價值？','用與風險相應的要求報酬率折現未來現金流，再計入 t=0 投資成本。獨立專案 NPV>0 可接受，NPV<0 則拒絕，NPV=0 表示恰好達要求報酬率。',[String.raw`\mathrm{NPV}=\mathrm{CF}_0+\sum_{t=1}^{n}\frac{\mathrm{CF}_t}{(1+r)^t}`],'投影片 p.8：−165,000、63,120、70,800、91,080，折現率 12%，NPV 約 12,627.41。','假設今天投入 100，一年後收回 105，要求報酬率 10%，NPV 約 −4.55。','Excel 的 NPV 函數從第一期折現。今天的初始投資怎麼放？','先用 NPV 算 t=1 起的現金流，再加上 t=0 的負現金流。'],
    ['payback','普通回收期','p.11–18','原始投入幾年才能收回？','逐期累計未折現現金流，找到收回初始成本的時點，再與事先設定的門檻比較。普通回收期忽略時間價值及回收後的現金流。',[String.raw`\text{回收期}=\text{已滿期數}+\frac{\text{剩餘未回收金額}}{\text{下一期現金流}}`],'投影片 p.13：第二年末還差 31,080，第三年現金流 91,080，回收期約 2.34 年。若門檻是 2 年則拒絕。','兩案前兩年現金流相同且都已回收；第三年收入不同時，兩案仍可能有相同回收期。','若現金嚴格只在第三年末一次入帳，何時才實際收回？','第三年末。小數年回收期是期內比例估算。'],
    ['discounted','折現回收期','p.19–25','把時間價值算進去，多久回本？','先把每期現金流折回 t=0，再累計到收回原始投入，並與回收期門檻比較。此方法仍忽略回收之後的現金流。',[String.raw`\text{累積折現現金流}_k=\sum_{t=1}^{k}\frac{\mathrm{CF}_t}{(1+r)^t}`],'投影片 p.23：同一專案的折現回收期約 2.81 年，長於普通回收期約 2.34 年。','投入 100，未來兩年年末各收到 55，以 10% 折現的兩筆合計約 95.45。專案期限內未達折現回收。','如果到最後一期累積折現現金流仍小於投入成本，該如何報告？','在題目所給的專案期間內沒有折現回收。'],
    ['aar','平均會計報酬率 AAR','p.26–30','會計淨利相對於帳面投資有多高？','本講義用平均淨利除以平均帳面價值，與指定門檻比較。平均帳面價值受折舊影響。AAR 使用會計數值，也未折現。',[String.raw`\mathrm{AAR}=\frac{\text{平均會計淨利}}{\text{平均帳面價值}}`],'投影片 p.28：平均淨利 15,340、平均帳面價值 72,000，AAR 約 21.31%，低於 25% 門檻。','若平均淨利 20、平均帳面價值 80，AAR 為 25%；不能用此比率反推出 NPV。','可否把平均現金流量拿來代替平均淨利？','本講義口徑應使用會計淨利及帳面價值。'],
    ['irr','內部報酬率 IRR','p.31–35','折現率升到多少時，淨現值剛好是零？','IRR 是令 NPV=0 的折現率。在先投入、往後皆為正流入的獨立投資案，IRR 高於要求報酬率時接受。',[String.raw`0=\mathrm{CF}_0+\sum_{t=1}^{n}\frac{\mathrm{CF}_t}{(1+\mathrm{IRR})^t}`],'投影片 p.35：−165,000、63,120、70,800、91,080，IRR 約 16.13%，高於要求報酬率 12%。','投入 100、一年後收回 110 的 IRR 為 10%；若要求 12%，NPV 約 −1.79。','如何在 NPV 與折現率圖上找到 IRR？','找 NPV 曲線穿過水平零線時對應的折現率。'],
    ['irr-limits','IRR 的限制與 NPV 比較','PDF p.36–53','為什麼 IRR 較高的專案不一定比較好？','現金流多次改變正負號時，NPV 曲線可能多次穿過零線。只能二選一時，投資規模或收款時點不同也可能讓 IRR 和 NPV 排名衝突。以適用的要求報酬率比較 NPV，判斷哪個方案創造較多價值。',[String.raw`\mathrm{NPV}_A(r_\ast)=\mathrm{NPV}_B(r_\ast)`, String.raw`\mathrm{NPV}_{A-B}(r_\ast)=0`],'投影片 PDF p.42–43：以 20% 折現為負、30% 為正、40% 又為負，顯示中間至少有兩次穿越零線。','今天借入 100、一年後還 130，IRR 是 30%，代表借款成本。用 20% 折現，NPV＝100−130/1.2，約 −8.33。','只能選一個專案，A 的 IRR 較高，但 B 在要求報酬率下的正 NPV 較高。該選誰？','選 B。以本案要求報酬率計算，B 創造的現值較多。'],
    ['mirr','修正內部報酬率 MIRR','PDF p.54–57／投影片 9-53～9-56','把不同時點的收支搬到哪裡，才能算出一個等值報酬率？','IRR 直接用原始現金流找 NPV=0 的利率。MIRR 先用指定的利率移動現金流，再對調整後的現金流求 IRR。先學綜合法：支出折回今天，收入累積到最後一期，再問「今天的總投入，要每期成長多少才會變成期末總收入？」',[String.raw`\mathrm{MIRR}=\left(\frac{\mathrm{FV}_{\text{流入}}}{\left|\mathrm{PV}_{\text{流出}}\right|}\right)^{1/n}-1`],'教學例：t=0 投入 100、t=1 收 100、t=2 支出 25、t=3 收 50。兩種利率均為 10%。① 支出現值＝100＋25÷1.1²≈120.66。② 收入終值＝100×1.1²＋50＝171。③ 120.66×(1+MIRR)³＝171，所以 MIRR 約 12.32%。','只把再投資率改為 0%。支出現值仍約 120.66，收入終值變成 100＋50＝150。期末收到的錢不用再生息。','t=0 到 t=3 有四筆現金流，為什麼開三次方？t=2 的支出要搬去哪？','時間軸有三個間隔。綜合法把 t=2 的支出折回 t=0，因此除以 (1+融資利率)²。'],
    ['pi','獲利指數與投資準則','PDF p.58–68','每投入一元，可以換到多少現值？','獲利指數 PI 把未來現金流現值與期初投資相比。單一專案若只有期初投入，PI>1 對應正 NPV。只能擇一時，按 NPV 比較創造的總價值。實務上常並看 NPV、IRR 和回收期，各回答不同問題。',[String.raw`\mathrm{PI}=\frac{\text{未來現金流現值}}{\text{初始投資}}`, String.raw`\mathrm{NPV}=\text{未來現金流現值}-\text{初始投資}`],'投入 100，未來現金流現值 120，PI＝1.2，NPV＝20。','投入 500，未來現金流現值 550，PI＝1.1，NPV＝50。如果與前案互斥且都可負擔，第二案創造較多價值。','PI 等於 1 代表什麼？','未來現金流現值恰好補足投資成本，因此 NPV＝0。']
  ]},
  ch10: {number:'10',title:'資本投資決策',en:'Making Capital Investment Decisions',scope:'已收到原文教材，課堂投影片待補。',source:'CH10.pdf（69 頁原文教材）',units:[]}
};

const vocabulary = {
  timeline: ['Multiple Cash Flows and Timelines', [
    ['現金流量', 'cash flow (CF)'], ['多筆現金流', 'multiple cash flows'],
    ['時間軸', 'timeline'], ['現值', 'present value (PV)'], ['終值', 'future value (FV)'],
    ['折現', 'discounting'], ['複利累積', 'compounding'], ['期末', 'end of period']
  ]],
  annuity: ['Ordinary Annuity and Annuity Due', [
    ['年金', 'annuity'], ['等額現金流', 'level cash flows'], ['普通年金', 'ordinary annuity'],
    ['期初年金', 'annuity due'], ['年金現值', 'present value of an annuity (PVA)'],
    ['年金終值', 'future value of an annuity (FVA)'], ['期初', 'beginning of period']
  ]],
  growth: ['Perpetuities and Growing Cash Flows', [
    ['永續年金', 'perpetuity'], ['成長永續年金', 'growing perpetuity'],
    ['成長年金', 'growing annuity'], ['成長率', 'growth rate (g)'],
    ['折現率', 'discount rate (r)'], ['剛支付的股利', 'dividend just paid (D₀)'],
    ['下一期股利', 'next-period dividend (D₁)']
  ]],
  rates: ['APR, EAR, and Rate Conversions', [
    ['名目年利率', 'annual percentage rate (APR)'], ['報價利率', 'quoted interest rate'],
    ['有效年利率', 'effective annual rate (EAR)'], ['每期利率', 'periodic interest rate'],
    ['複利頻率', 'compounding frequency'], ['連續複利', 'continuous compounding']
  ]],
  loans: ['Loan Types and Amortization', [
    ['純折價貸款', 'pure discount loan'], ['只付息貸款', 'interest-only loan'],
    ['攤還貸款', 'amortized loan'], ['貸款攤還', 'loan amortization'],
    ['本金', 'principal'], ['期初餘額', 'beginning balance'], ['期末餘額', 'ending balance'],
    ['固定付款', 'fixed payment'], ['固定本金償還', 'fixed principal repayment'],
    ['到期一次付款', 'bullet payment']
  ]],
  npv: ['Net Present Value (NPV)', [
    ['淨現值', 'net present value (NPV)'], ['初始投資', 'initial investment'],
    ['要求報酬率', 'required return'], ['折現率', 'discount rate'],
    ['現金流入', 'cash inflow'], ['現金流出', 'cash outflow'],
    ['獨立專案', 'independent project']
  ]],
  payback: ['Payback Period', [
    ['普通回收期', 'payback period'], ['回收期法則', 'payback rule'],
    ['回收期門檻', 'payback cutoff'], ['累計現金流', 'cumulative cash flow'],
    ['未折現現金流', 'undiscounted cash flows'], ['貨幣時間價值', 'time value of money']
  ]],
  discounted: ['Discounted Payback Period', [
    ['折現回收期', 'discounted payback period'], ['折現現金流', 'discounted cash flow (DCF)'],
    ['累計折現現金流', 'cumulative discounted cash flow'], ['要求報酬率', 'required return']
  ]],
  aar: ['Average Accounting Return (AAR)', [
    ['平均會計報酬率', 'average accounting return (AAR)'], ['平均會計淨利', 'average net income'],
    ['平均帳面價值', 'average book value'], ['折舊', 'depreciation'],
    ['最低報酬門檻', 'target cutoff rate']
  ]],
  irr: ['Internal Rate of Return (IRR)', [
    ['內部報酬率', 'internal rate of return (IRR)'], ['要求報酬率', 'required return'],
    ['淨現值曲線', 'NPV profile'], ['傳統型現金流', 'conventional cash flows']
  ]],
  'irr-limits': ['IRR Limitations and NPV Comparison', [
    ['非傳統型現金流', 'nonconventional cash flows'], ['多重內部報酬率', 'multiple IRRs'],
    ['互斥專案', 'mutually exclusive projects'], ['交叉利率', 'crossover rate'],
    ['差額現金流', 'incremental cash flows'], ['投資型專案', 'investing-type project'],
    ['融資型專案', 'financing-type project']
  ]],
  mirr: ['Modified Internal Rate of Return (MIRR)', [
    ['修正內部報酬率', 'modified internal rate of return (MIRR)'],
    ['折現法', 'discounting approach'], ['再投資法', 'reinvestment approach'],
    ['綜合法', 'combination approach'], ['融資利率', 'finance rate (financing rate)'],
    ['再投資利率', 'reinvestment rate'], ['負現金流的現值', 'present value of negative cash flows'],
    ['正現金流的終值', 'future value of positive cash flows'], ['期數', 'number of periods']
  ]],
  pi: ['Profitability Index and Investment Criteria', [
    ['獲利指數', 'profitability index (PI)'], ['效益成本比', 'benefit–cost ratio'],
    ['初始投資', 'initial investment'], ['資本預算', 'capital budgeting'],
    ['投資評估準則', 'investment criteria']
  ]]
};
