-- 2026-12-10: the HRBP discussion after submission becomes optional, and guide texts no longer
-- name a fixed date (the original 11/30 date passed when go-live moved).
-- Wording only: no table, column or permission changes. The ASPIRATIONS update uses replace(),
-- so any other edits HR made in the console stay as they are.

update public.question_bank set
  title_zh = $gb$下一步（選擇性）：與 HRBP 討論$gb$,
  title_en = $gb$Optional next step: talk it through with your HRBP$gb$,
  guide_zh = $gb$提交已完成，HR 會確認內容。如果您希望進一步討論，可以與 HRBP 約 30–45 分鐘，一起確認三件事：
1. 優先行動：哪些關鍵人才需要先處理留任或發展？
2. 接班缺口：哪些關鍵職位沒有已就緒的接班人？要內部培養還是外部招募？
3. 發展計畫：計畫是否具體可行？需要哪些資源？

這一步不是必要流程。系統已經依你的資料整理好討論重點與團隊摘要，需要時可以列印帶到會議上。$gb$,
  guide_en = $gb$Your submission is complete and HR will review it. If you would like to go further, you can book 30–45 minutes with your HRBP to align on three things:
1. Priority actions: which key talents need retention or development action first?
2. Succession gaps: which critical roles lack a ready successor, and should you build internally or hire externally?
3. Development plans: are they specific and feasible, and what resources are needed?

This step is optional. The system has prepared discussion points and a team summary from your data, which you can print and bring if you meet.$gb$
where key = 'SUBMIT_HRBP';

update public.question_bank set
  guide_zh = replace(guide_zh, '建議在 11/30 前找 15 分鐘', '建議找 15 分鐘'),
  guide_en = replace(guide_en, 'Before 11/30, take 15 minutes', 'Take 15 minutes')
where key = 'ASPIRATIONS';
