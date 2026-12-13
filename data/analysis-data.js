window.GSAT_ANALYSIS_DATA = {
  meta: {
    yearsRange: "106–115 學年度（2017–2026）",
    totalExams: 10,
    totalVocabQs: 125,
    totalClozeQs: 125,
    totalFillInQs: 100,
    totalDiscourseQs: 21,
    totalReadingQs: 140,
    totalMixedSubQs: 19,
    totalTranslationQs: 20,
    totalEssayPrompts: 10,
    examStructureNote: "106–110 學年度為 99 課綱（詞彙 15、綜合測驗 15、文意選填 10、閱讀測驗 16，選擇題 72 分＋非選 28 分）；111–115 學年度為 108 課綱（詞彙 10、綜合測驗 10、文意選填 10、篇章結構 4、閱讀測驗 12，選擇 62 分＋混合 10 分＋非選 28 分）。"
  },

  grammarConcepts: [
    {
      id: "participles",
      title: "分詞構句與分詞片語修飾（V-ing / p.p.）",
      frequency: "極高頻｜近 10 年至少 18 次核心命題",
      years: ["106", "107", "108", "110", "111", "112", "113", "114", "115"],
      coreRule: "判斷修飾對象與動作為主動（V-ing）或被動（p.p.）；分詞構句需注意前後主詞一致，以及「完成式分詞 Having + p.p.」表動作先發生。",
      examples: [
        { year: "115 中譯英2", sentence: "They divide students into different groups based on their English ability...", note: "過去分詞片語 based on 修飾前置敘述" },
        { year: "114 Q12", sentence: "With their plan disrupted by the rain, the two dozen participants squeezed into the living room.", note: "With + O + O.C.(p.p.) 附帶狀況結構" },
        { year: "113 Q17", sentence: "Equipped with sticks or pea shooters, the human alarms would tour the streets...", note: "be equipped with 省略 be 形成分詞構句" },
        { year: "112 中譯英2", sentence: "...should be the goal pursued by all human beings.", note: "過去分詞片語後位修飾名詞 the goal" },
        { year: "110 Q28", sentence: "Having already shrunk by 85%..., Papua's glaciers will completely disappear...", note: "完成式分詞構句（主動 shrunk，非 Having been）" },
        { year: "110 Q20", sentence: "...the pills were placed in 40 bird feeders installed throughout the city.", note: "過去分詞片語後位修飾 feeders" },
        { year: "108 Q22", sentence: "...observed a traditional Filipino shirt woven together with the fibers...", note: "感官動詞受詞補語／過去分詞後位修飾" },
        { year: "107 Q24", sentence: "...sent to polluted waters to absorb the oil.", note: "過去分詞作前置形容詞（受污染的水域）" }
      ],
      pitfalls: [
        "110 Q28 陷阱：shrink 為不及物「縮小」，故選主動完成分詞 Having shrunk，切勿誤選 Having been shrunk。",
        "114 Q12 陷阱：with + O + p.p. / V-ing 結構中，plan 是被大雨打亂，故選 disrupted。"
      ]
    },
    {
      id: "discourse-transitions",
      title: "轉折語氣、因果與邏輯連接詞／副詞",
      frequency: "極高頻｜近 10 年綜合測驗與篇章結構必考（25+ 題）",
      years: ["106", "107", "108", "109", "110", "111", "112", "113", "114", "115"],
      coreRule: "學測克漏字特別常考「介系詞片語 vs. 連接詞」詞性切換（如 despite + N vs. although + S+V；due to / owing to + N vs. because + S+V），以及段落承轉副詞（thus, therefore, otherwise, accordingly, as such）。",
      examples: [
        { year: "115 Q19", sentence: "The small portions were designed to merely 'touch the heart,' ... and as such were first enjoyed as snacks.", note: "as such「正因如此／就其本身而言」" },
        { year: "115 Q11", sentence: "White rhinoceroses, it turns out, do the same thing...", note: "插入語 it turns out「結果發現」" },
        { year: "114 Q15", sentence: "The World Café was thus created.", note: "thus「因此」表總結因果" },
        { year: "112 Q15", sentence: "Despite decades of investigation, there is no consensus...", note: "Despite + 名詞片語（不可接子句或加 of）" },
        { year: "110 Q16", sentence: "...a visit to a major European city just would not be the same without encountering them.", note: "without + V-ing 隱含假設語氣" },
        { year: "109 Q19", sentence: "...substitutes for the hats and wigs that the cancer patients would otherwise use...", note: "otherwise「否則／原本會」" },
        { year: "108 Q25", sentence: "Due to its low cost, this innovative material is already being used...", note: "Due to + 名詞片語（表原因）" },
        { year: "107 Q21", sentence: "While this oil-absorbing feature might not always be so great..., it can be great...", note: "While 置句首表「雖然」讓步語氣" }
      ],
      pitfalls: [
        "Despite 絕不可接 of（錯誤：Despite of），Although 不可與 but 連用。",
        "otherwise、therefore、however 為副詞，不能直接連接兩個獨立子句（需用句號或分號隔開，或配合對等連接詞）。"
      ]
    },
    {
      id: "tense-aspect-modals",
      title: "時態、完成式與助動詞對過去的推測（Modal + have + p.p.）",
      frequency: "極高頻｜近 10 年共 14+ 題（含中譯英）",
      years: ["106", "107", "108", "109", "110", "111", "113", "114", "115"],
      coreRule: "掌握「Since + 過去時間點」搭配現在完成式／現在完成進行式；過去語境下的未來用 would + V；對過去事件的推測或假設用 could/would/must have + p.p.。",
      examples: [
        { year: "115 Q17", sentence: "But the culinary art of dim sum had yet to develop, for it was considered inappropriate...", note: "have yet to + V「尚未…」＋過去完成式背景" },
        { year: "114 Q11", sentence: "None of them had any idea they were about to create a social innovation that would spread rapidly...", note: "過去視角中的未來動向用 would + V" },
        { year: "113 Q16", sentence: "They could have used alarm clocks because adjustable alarms had been invented...", note: "could have + p.p.「當時原本可以使用（卻未用）」" },
        { year: "111 Q12", sentence: "Since the 1970s, book towns like Hay-on-Wye have been springing up all over the world.", note: "Since + 過去時間點配現在完成進行式" },
        { year: "111 Q17", sentence: "In the early days of aviation, plane windows used to be square in shape.", note: "used to + V 表「過去曾經（現在已非如此）」" },
        { year: "110 Q25", sentence: "If he was, the first bolt would have been enough.", note: "與過去事實相反的假設語氣結果子句" },
        { year: "115 / 108 / 107 / 106 中譯英", sentence: "...teachers have increased... / Since it began operating in 2007, ... has become...", note: "中譯英「已經／近年來／自從…以來」必考現在完成式" }
      ],
      pitfalls: [
        "区分 used to + V（過去常…）與 be used to + N/V-ing（習慣於…）以及 be used to + V（被用來…）。",
        "115 中譯英與 108 中譯英皆明確要求「現在完成式」，若寫成過去式會被扣 0.5 分。"
      ]
    },
    {
      id: "relative-noun-clauses",
      title: "關係子句（含介系詞 + which）與名詞子句（what / that）",
      frequency: "高頻｜10 題以上實戰測驗",
      years: ["106", "107", "108", "109", "110", "113", "114", "115"],
      coreRule: "關係代名詞前若出現介系詞，先行詞為物時只能用 which（不可用 that！）；關係副詞 where/when 相當於 in/at/on which，後面需接完整子句；what = the thing(s) that，本身已含先行詞。",
      examples: [
        { year: "113 Q12", sentence: "...environment of the stores to which they are assigned.", note: "assign A to B → the stores to which they are assigned（不可選 for that / in that）" },
        { year: "114 中譯英2", sentence: "Amazing things that appeared in science-fiction movies in the past are now becoming reality...", note: "關係子句與主要子句時態獨立判定（過去式 vs. 現在進行式）" },
        { year: "107 Q19", sentence: "During such breaks, the mind turns inward, where it can subconsciously puzzle over...", note: "where 非限定關係副詞用法（後面子句完整）" },
        { year: "107 Q26", sentence: "...know that they are dreaming and what they are dreaming of.", note: "複合受詞：that 子句＋what 名詞子句（dream of 的受詞）" },
        { year: "113 閱測 Q43", sentence: "The Icelandic project, from which this pioneering procedure emerged...", note: "from which 介系詞＋關代常見於科普閱讀長難句" }
      ],
      pitfalls: [
        "介系詞後絕不能接 that（例如 113 Q12 誘答選項 in that、for that 皆誤；in that 為連接詞「因為／在於」）。",
        "關係子句中的動詞時態依各自時間副詞決定，不一定與主要子句相同（114 中譯英官方特別點名）。"
      ]
    },
    {
      id: "voice-causative-ellipsis",
      title: "被動語態、使役／感官動詞與倒裝／省略結構",
      frequency: "高頻｜每年必出於克漏字與中譯英",
      years: ["106", "108", "109", "110", "112", "113", "114", "115"],
      coreRule: "注意助動詞被動（must be + p.p.）、感官動詞被動需還原為 be seen V-ing / to V、大考極愛測驗的代動詞省略（do/don't vs. are/aren't）及名詞替代詞（that / those）。",
      examples: [
        { year: "114 Q18", sentence: "One part of your balance-sensing system detects that your body is moving, but the other parts don't.", note: "代動詞 don't 代替 don't detect，不可選 aren't" },
        { year: "113 中譯英1", sentence: "...politicians can be seen visiting famous temples...", note: "感官動詞被動：be seen V-ing（正在造訪）" },
        { year: "112 Q18", sentence: "...with the absence of gravity in the outer space, our body fluids redistribute...", note: "此處為主動語態不及物用法「重新分布」" },
        { year: "110 Q30", sentence: "...if greenhouse gases are left unchecked and temperatures continue rising.", note: "leave + O + adj. 的被動：be left unchecked「被放任不管」" },
        { year: "110 中譯英2", sentence: "Therefore, traffic regulations must be strictly enforced...", note: "情態助動詞被動式 must be + adv. + p.p." },
        { year: "108 Q27", sentence: "The size of the food ... is magnified while that of their hand remains normal.", note: "that 替代前面出現的單數不可數名詞 the size" },
        { year: "106 中譯英1", sentence: "...Jade Mountain is often covered with thick snow, making the entire mountaintop shine...", note: "be covered with 被動＋使役動詞 make + O + 原形動詞" }
      ],
      pitfalls: [
        "代動詞題（如 114 Q18）要回頭找真正被省略的動詞類型（一般動詞用 do/does/did，be 動詞才用 is/are）。",
        "名詞比較替代：單數用 that，複數用 those（不可用 it 或 they 帶 of 片語）。"
      ]
    },
    {
      id: "agreement-uncountable-gerund",
      title: "主詞動詞單複數一致、動名詞主詞與不可數名詞",
      frequency: "極高頻｜大考中心閱卷評分報告連年點名失分重災區",
      years: ["106", "107", "108", "109", "110", "111", "112", "114", "115"],
      coreRule: "動名詞片語（V-ing...）或不定詞片語（To V...）作主詞時，動詞用單數；「A and B」若指單一概念或分別各為動作時須留意單複數；one of the + 最高級 + 複數名詞；常見不可數名詞絕不可加 s。",
      examples: [
        { year: "112 中譯英2", sentence: "Avoiding conflicts and ensuring world peace should be the goal...", note: "動名詞對等主詞 Avoiding ... and ensuring ..." },
        { year: "111 中譯英1", sentence: "Keeping/Raising a pet is not a short-term life experience, but a lifelong commitment...", note: "動名詞作主詞配單數動詞 is" },
        { year: "110 中譯英1", sentence: "According to news reports, more than a million people worldwide lose their lives... every year.", note: "every year 的 year 不可加 s；people 搭配複數動詞 lose" },
        { year: "108 中譯英1", sentence: "...the High Speed Rail has become one of the most convenient and fastest means of transportation...", note: "one of the + 最高級 + 複數名詞（means 單複數同形）" },
        { year: "107 中譯英1", sentence: "In recent years, there have been more and more super typhoons, which usually cause serious damage.", note: "damage 作「災害／損害」為不可數名詞，絕不可寫 damages！" },
        { year: "106 中譯英2", sentence: "Conquering Jade Mountain has always been one of the most difficult challenges...", note: "動名詞主詞配單數 has been；one of the ... 接複數名詞 challenges" }
      ],
      pitfalls: [
        "不可數名詞陷阱：damage（損害）、equipment（設備）、information（資訊）、evidence（證據，115 出現複數 evidences 屬古文／特定用法，學測寫作一律作不可數）、progress（進步）、advice（建議）、traffic（交通）。",
        "單複數一致：in recent years 要加 s，every year 不能加 s；stay indoors（在室內）要加 s。"
      ]
    },
    {
      id: "comparatives-superlatives",
      title: "比較級、最高級與「less A than B / more than」辨析",
      frequency: "中高頻｜歷屆測驗與翻譯高頻考點",
      years: ["106", "107", "108", "112", "114", "115"],
      coreRule: "熟悉 less A than B（與其說是 A 不如說是 B）、more than（不僅僅是）、no more than（僅僅）與 not more than（不超過）、以及倍數比較（five times as quickly as）。",
      examples: [
        { year: "115 Q14", sentence: "When all members in a group know what's going on with each other, it is less likely that they will fight.", note: "less likely「較不可能」" },
        { year: "115 閱測43", sentence: "...the north-on-top practice is less a rule and more a blip.", note: "less A and more B「與其說是規則，不如說是短暫插曲」" },
        { year: "114 中譯英1", sentence: "Human's imagination and creativity is the biggest/strongest driving force...", note: "最高級前加定冠詞 the，並留意單音節/多音節變化" },
        { year: "110 Q26-30", sentence: "...are thinning over five times as quickly compared to a few years ago.", note: "倍數比較：times + as + adv./adj. + as" },
        { year: "107 Q16", sentence: "...creativity is less a sign of rare genius than a natural human potential.", note: "less A than B「與其說是 A，不如說是 B」" }
      ],
      pitfalls: [
        "「less A than B」不是「A 比 B 少」，而是「與其說是 A，倒不如說是 B」（107 Q16 經典陷阱）。",
        "108 中譯英「最便利、最快速的」：convenient 最高級為 most convenient，fast 最高級為 fastest，不可寫 most fast。"
      ]
    }
  ],

  sentencePatterns: [
    {
      id: "not-a-but-b",
      pattern: "not A, but B / not only A, but (also) B",
      meaning: "並非 A，而是 B ／ 不僅 A，而且 B",
      years: ["107", "108", "109", "110", "111", "113", "115"],
      structure: "需維持 A 與 B 詞性及結構完全平行對稱（名詞對名詞、介系詞片語對介系詞片語、V-ing 對 V-ing）；not only 置句首時要倒裝。",
      example: "Keeping a pet is not a short-term life experience, but a lifelong commitment to animals.（111 中譯英1）"
    },
    {
      id: "with-o-oc",
      pattern: "With + O + O.C. (V-ing / p.p. / adj. / prep. phrase)",
      meaning: "隨著… ／ 在…的情況下（附帶狀況）",
      years: ["106", "107", "111", "114", "115"],
      structure: "表動作同時發生或因果背景。O 與受詞補語為主動關係用 V-ing，被動關係用 p.p.。",
      example: "With their plan disrupted by the rain, the two dozen participants squeezed into the living room.（114 Q12）"
    },
    {
      id: "one-of-the-superlative",
      pattern: "one of the + 最高級 + 複數名詞 (+ that + 複數動詞)",
      meaning: "最…的…之一",
      years: ["106", "108", "110", "111", "112", "114"],
      structure: "中譯英超級常考句型！後面名詞一定要用複數（除非單複數同形如 means），且「one of the…」作主詞時動詞用單數。",
      example: "Conquering Jade Mountain has always been one of the most difficult challenges for climbers.（106 中譯英2）"
    },
    {
      id: "so-such-that",
      pattern: "so + adj./adv. + that... / such + (a/an) + adj. + N + that...",
      meaning: "如此…以至於…",
      years: ["108", "109", "110", "115"],
      structure: "名詞前有形容詞與冠詞時用 such（如 115 Q1）；無名詞只修飾形容詞/副詞時用 so（如 108 Q12, 109 Q5）。",
      example: "The mayor has such a tight schedule that it takes weeks to arrange an interview with her.（115 Q1）"
    },
    {
      id: "prep-which",
      pattern: "名詞 + 介系詞 + which / whom + S + V",
      meaning: "介系詞片語提前的關係子句",
      years: ["110", "111", "113"],
      structure: "將原本動詞或形容詞搭配的介系詞（如 assign to, emerge from, compose for）移至關代前；關代只能用 which / whom。",
      example: "He invented an instrument for which both Mozart and Beethoven composed music.（110 閱測49）"
    },
    {
      id: "it-is-not-until",
      pattern: "It was not until + 時間/事件 + that + S + V",
      meaning: "直到…才…（強調句型）",
      years: ["107", "110", "112"],
      structure: "學測閱讀測驗常在「時間順序題」或「歷史演進題」出現，讀懂此句型才不會誤判時間先後。",
      example: "It was not until 1800... that its first residents, President John Adams and his wife, moved in.（107 閱測41）"
    },
    {
      id: "would-not-without",
      pattern: "S + would/could not + V + without + N / V-ing",
      meaning: "如果沒有…，就不會／不能…",
      years: ["109", "110", "111"],
      structure: "以介系詞片語 without 取代 if 條件子句，表達與事實相反或假設語氣。",
      example: "Without the services of a marine pilot, docking ships would be hazardous.（109 閱測45）"
    },
    {
      id: "while-enjoying-participle",
      pattern: "When / While + V-ing / p.p., S + V...",
      meaning: "當…的時候（連接詞保留的分詞構句）",
      years: ["109", "111", "112", "113", "115"],
      structure: "保留時間或讓步連接詞使語意更明確，常用於中譯英與作文開頭（如 While enjoying..., When faced with...）。",
      example: "While enjoying the joy brought by pets, we should not ignore the responsibility...（111 中譯英2）"
    },
    {
      id: "more-less-than",
      pattern: "A is less B than C / more than just...",
      meaning: "與其說 A 是 B，不如說是 C ／ 不僅僅是…",
      years: ["107", "115"],
      structure: "閱讀測驗推論題常測驗作者真正態度：否定前者（less），強調後者（than / more）。",
      example: "Creativity is less a sign of rare genius than a natural human potential.（107 Q16）"
    },
    {
      id: "have-yet-to",
      pattern: "S + have / has / had + yet to + V",
      meaning: "尚未…；還有待…",
      years: ["115"],
      structure: "等於 have not + p.p. + yet，但語氣更正式，為新聞與學測長篇閱讀愛用語法。",
      example: "But the culinary art of dim sum had yet to develop, for it was considered inappropriate...（115 Q17）"
    }
  ],

  phrases: [
    { phrase: "according to", count: 35, yearCount: 10, years: "106–115", meaning: "根據；依照（後接資料、研究或報導，不可接自己意見）", usage: "According to a new study / news reports（110 中譯英亦考出）" },
    { phrase: "such as", count: 32, yearCount: 10, years: "106–115", meaning: "例如（後接名詞或 V-ing 舉例，不加逗號直接列舉）", usage: "...reusable bottles, bamboo toothbrushes, and soy candles." },
    { phrase: "for example / for instance", count: 18, yearCount: 9, years: "106–115", meaning: "舉例來說（接完整句子，或作插入語）", usage: "閱讀與篇章結構判斷「總論→例證」關係的關鍵訊號字" },
    { phrase: "in fact", count: 14, yearCount: 8, years: "108–115", meaning: "事實上；其實（常表修正前文或進一步強調）", usage: "109 中譯英2「其實…」官方對應片語" },
    { phrase: "due to / owing to / because of", count: 25, yearCount: 9, years: "106–114", meaning: "因為；由於（介系詞片語，後接名詞或 V-ing）", usage: "108 Q25 Due to its low cost / 109 Q29 owing to post-holiday discontent" },
    { phrase: "not only ... but also", count: 9, yearCount: 7, years: "107–115", meaning: "不僅…而且…（平行連接與強調）", usage: "115 混合題文本、113 Q8、110 閱測、108 克漏字" },
    { phrase: "used to + V", count: 9, yearCount: 6, years: "108–114", meaning: "過去曾經／習慣（現在已不再）", usage: "111 Q17 plane windows used to be square in shape" },
    { phrase: "based on", count: 6, yearCount: 6, years: "106–114", meaning: "根據；以…為基礎", usage: "115 中譯英2「依英語能力」：based on their English ability" },
    { phrase: "despite / in spite of", count: 6, yearCount: 6, years: "107–114", meaning: "儘管；雖然（後接名詞，不可接子句）", usage: "112 Q15 Despite decades of investigation" },
    { phrase: "rather than / instead of", count: 11, yearCount: 7, years: "106–114", meaning: "而不是；而非（表取捨對比）", usage: "114 閱測、110 Q2、106 閱測" },
    { phrase: "associated with", count: 5, yearCount: 4, years: "109–115", meaning: "與…有關聯", usage: "115 篇章結構 smiling is associated with positive emotions" },
    { phrase: "lead to / result in / give rise to / bring about", count: 12, yearCount: 7, years: "106–114", meaning: "導致；引起；造成（皆為「因 → 果」）", usage: "114 Q14 gave rise to、112 中譯英1 lead to、110 Q6 brought about" },
    { phrase: "stem from / result from", count: 5, yearCount: 4, years: "108–115", meaning: "源自於；由…造成（皆為「果 → 因」，與 lead to 方向相反！）", usage: "115 篇章 stemmed partly from / 108 Q16 stems from" },
    { phrase: "cope with / deal with", count: 4, yearCount: 4, years: "108–115", meaning: "應對；處理；克服（困難或需求）", usage: "115 閱測 cope with customers' needs / 109 Q18 cope with the loss" },
    { phrase: "serve as / act as", count: 6, yearCount: 5, years: "107–113", meaning: "充當；作為…之用", usage: "108 Q21 serve as a substitute for leather / 110 Q39 serve as a powerful means" },
    { phrase: "engage in / take part in / participate in", count: 7, yearCount: 5, years: "106–115", meaning: "參與；從事", usage: "115 篇章 engage in / 111 混合題47A participating / 107 Q18 take part in" },
    { phrase: "prevent / protect / keep + O + from V-ing", count: 7, yearCount: 5, years: "109–115", meaning: "阻止／保護…免於…", usage: "115 Q10 prevent... from happening / 112 Q11-15 prevent them from touching" },
    { phrase: "regardless of", count: 2, yearCount: 2, years: "107–111", meaning: "不管；不顧（後接名詞或名詞子句）", usage: "107 Q30 regardless of who you are in real life" },
    { phrase: "let alone / not to mention", count: 3, yearCount: 3, years: "106–110", meaning: "更不用說（常接在否定句或極端對比後）", usage: "110 Q21 not to mention / 106 Q21 let alone" },
    { phrase: "by no means", count: 2, yearCount: 2, years: "107, 115", meaning: "絕不；一點也不（= not at all）", usage: "115 Q21 Taking a nap... is by no means unproductive" },
    { phrase: "other than / aside from / apart from", count: 5, yearCount: 4, years: "107–115", meaning: "除了…之外（other than 常表「非、除了」；aside from 可表「除了…還有」）", usage: "111 Q16 for reasons other than aesthetics / 113 中譯英2 Aside from" },
    { phrase: "turn out (to be)", count: 3, yearCount: 3, years: "107–115", meaning: "結果證明是；後來發現", usage: "115 Q11 it turns out / 109 Q26 turned out to be" },
    { phrase: "point to", count: 2, yearCount: 2, years: "110, 115", meaning: "指向；顯示；指出（證據或趨勢）", usage: "115 Q26 point to shorter naps / 110 Q37 point to an injury" },
    { phrase: "make do with / get rid of", count: 4, yearCount: 3, years: "106, 108, 112", meaning: "將就使用 ／ 擺脫；去除", usage: "106 Q22 make do with shoes that are too small" },
    { phrase: "spring up / date back to / trace back to", count: 7, yearCount: 6, years: "107–115", meaning: "如雨後春筍般湧現 ／ 追溯至…", usage: "115 綜合測驗 sprang up / 111 Q12 have been springing up / 109 Q26 dates back to" },
    { phrase: "stick to / abide by", count: 4, yearCount: 4, years: "109, 110, 112", meaning: "堅持；遵守（原則、規範、座右銘）", usage: "110 Q33 a motto to abide by / 109 中譯英2 stick to our own principles" },
    { phrase: "go to great lengths", count: 1, yearCount: 1, years: "108", meaning: "竭盡全力；不遺餘力（去達成某事）", usage: "108 Q19 people often go to great lengths to create elaborate hoaxes" },
    { phrase: "do the trick", count: 1, yearCount: 1, years: "112", meaning: "奏效；達到預期效果（112 混合題 50 考點！）", usage: "112 混合題50 ...a GreenBurger does the trick." }
  ],

  repeatedTestedWords: [
    { word: "remote", pos: "adj.", meaning: "偏遠的；遙遠的", years: "106(Q3正答), 107(Q49選項), 114(Q6選項)", level: "L3" },
    { word: "vacant", pos: "adj.", meaning: "空著的；無人居住的", years: "106(Q3選項), 114(Q6正答)", level: "L4" },
    { word: "precisely", pos: "adv.", meaning: "精確地；正好", years: "107(Q8選項), 108(Q18選項), 110(Q19選項)", level: "L4" },
    { word: "enormous", pos: "adj.", meaning: "巨大的；龐大的", years: "111(Q6選項), 114(Q7正答)", level: "L4" },
    { word: "offensive", pos: "adj.", meaning: "冒犯的；具攻擊性的", years: "110(Q27選項), 114(Q4正答)", level: "L4" },
    { word: "conventional", pos: "adj.", meaning: "傳統的；慣例的", years: "110(Q6選項), 112(Q12選項)", level: "L4" },
    { word: "apparently", pos: "adv.", meaning: "顯然地；看來似乎", years: "110(Q3選項), 113(Q10選項)", level: "L4" },
    { word: "credit", pos: "n./v.", meaning: "功勞；信用；歸功於", years: "107(Q10選項), 113(Q7正答)", level: "L3" },
    { word: "expose", pos: "v.", meaning: "揭露；使暴露於", years: "109(Q7選項), 112(Q7選項)", level: "L3" },
    { word: "remedy", pos: "n./v.", meaning: "補救辦法；療法", years: "109(Q27正答), 113(Q7選項)", level: "L4" },
    { word: "draft", pos: "n./v.", meaning: "草稿；草擬", years: "106(Q2選項), 114(Q5正答)", level: "L4" },
    { word: "harsh", pos: "adj.", meaning: "嚴厲的；刺耳的；惡劣的", years: "106(Q47選項), 115(Q10選項)", level: "L4" },
    { word: "barely", pos: "adv.", meaning: "幾乎不；勉強", years: "106(Q6正答), 109(Q13選項), 111(Q7題幹)", level: "L3" },
    { word: "prompt", pos: "v./adj.", meaning: "促使；迅速的", years: "106(Q40正答), 109(Q12選項)", level: "L4" },
    { word: "enclosed", pos: "v./adj.", meaning: "附上；圍住", years: "106(Q11正答), 112(Q9選項)", level: "L4" },
    { word: "disguised", pos: "v./adj.", meaning: "偽裝；掩飾", years: "106(Q13正答), 111(Q18選項)", level: "L4" },
    { word: "hollow", pos: "adj.", meaning: "空洞的；虛偽的", years: "107(Q4正答), 112(Q4選項)", level: "L4" },
    { word: "strike", pos: "v./n.", meaning: "突然襲擊；罷工；打擊", years: "111(Q9選項), 114(Q16正答)", level: "L3" },
    { word: "expectation", pos: "n.", meaning: "期待；預期", years: "113(Q15選項), 115(Q3選項)", level: "L3" },
    { word: "atmosphere", pos: "n.", meaning: "氣氛；大氣層", years: "113(Q4選項), 115(Q30正答)", level: "L3" },
    { word: "resource", pos: "n.", meaning: "資源", years: "107(Q22正答), 115(Q7選項)", level: "L3" },
    { word: "occupied", pos: "v./adj.", meaning: "佔領；忙碌的；使用中的", years: "107(Q49選項), 108(Q6選項)", level: "L3" },
    { word: "liberal", pos: "adj.", meaning: "慷慨的；自由開放的", years: "107(Q4選項), 108(Q2選項)", level: "L4" },
    { word: "demanding", pos: "adj.", meaning: "要求嚴格的；費力的", years: "107(Q7正答), 110(Q36正答)", level: "L4" },
    { word: "doubtful", pos: "adj.", meaning: "懷疑的；不確定的", years: "106(Q14選項), 107(Q52選項), 110(Q23選項)", level: "L3" },
    { word: "impress", pos: "v.", meaning: "使印象深刻", years: "107(Q10正答), 108(Q30選項)", level: "L3" },
    { word: "multiple", pos: "adj.", meaning: "多重的；多樣的", years: "112(Q12正答), 114(Q7選項)", level: "L4" },
    { word: "crash", pos: "v./n.", meaning: "墜毀；撞擊；暴跌", years: "114(Q16選項), 115(Q9選項)", level: "L3" }
  ],

  highFreqVocabulary: [
    { word: "environment / environmental", count: 15, years: 9, pos: "n./adj.", meaning: "環境／環境的", collocation: "protect the environment / environmental efficiency" },
    { word: "unique / uniqueness", count: 16, years: 8, pos: "adj./n.", meaning: "獨特的／獨特性", collocation: "be unique to / one of a kind（115混合題同義替換）" },
    { word: "experience", count: 14, years: 7, pos: "n./v.", meaning: "經驗；體驗", collocation: "life experience / experience discomfort" },
    { word: "effect / effective", count: 16, years: 8, pos: "n./adj.", meaning: "影響；效果／有效的", collocation: "have an effect on / cost-effective" },
    { word: "spread", count: 15, years: 7, pos: "v./n.", meaning: "傳播；蔓延；散開", collocation: "prevent the spread of / spread rapidly" },
    { word: "innovative / innovation", count: 10, years: 7, pos: "adj./n.", meaning: "創新的／創新", collocation: "social innovation（114 Q11）/ 115 混合題47正解" },
    { word: "significant / significance", count: 11, years: 7, pos: "adj./n.", meaning: "重大的；顯著的／意義", collocation: "of great significance / significantly" },
    { word: "behavior", count: 9, years: 5, pos: "n.", meaning: "行為；舉止", collocation: "aggressive behavior / animal behavior" },
    { word: "consumption / consume", count: 9, years: 6, pos: "n./v.", meaning: "消耗；攝取；消費", collocation: "a balanced consumption of（115 Q5）/ per capita" },
    { word: "preserve / preservation", count: 8, years: 6, pos: "v./n.", meaning: "保存；維護（原貌）", collocation: "well-preserved / preserve physical books" },
    { word: "restore / restoration", count: 7, years: 5, pos: "v./n.", meaning: "修復；恢復", collocation: "process of restoration（114 Q30）/ vision is restored" },
    { word: "threat / threaten", count: 8, years: 5, pos: "n./v.", meaning: "威脅／威脅要…", collocation: "pose an immediate threat to（110 Q27）" },
    { word: "impact", count: 9, years: 5, pos: "n./v.", meaning: "衝擊；影響", collocation: "environmental impact / negative impact on" },
    { word: "feature", count: 8, years: 5, pos: "n./v.", meaning: "特色；特徵／以…為特色", collocation: "distinctive feature / feature prominently" },
    { word: "abandoned / desert", count: 7, years: 5, pos: "v./adj.", meaning: "遺棄；放棄", collocation: "abandon the ship / deserted house（114 Q6）" },
    { word: "adapt / adaptive", count: 7, years: 5, pos: "v.", meaning: "適應；改編（切勿與 adopt 混淆）", collocation: "adapt to ever-changing environment（113 混合題48）" },
    { word: "emerge / emergence", count: 7, years: 5, pos: "v./n.", meaning: "浮現；興起／出現", collocation: "emerge from（113 Q2）/ emergence of" },
    { word: "efficient / efficiency", count: 8, years: 5, pos: "adj./n.", meaning: "有效率的／效率", collocation: "workplace efficiency（108 中譯英）" },
    { word: "sustainable / sustain", count: 5, years: 4, pos: "adj./v.", meaning: "永續的／維持", collocation: "sustainable rural development" },
    { phraseOrWord: "confine / restrict", word: "confine / restrict", count: 7, years: 5, pos: "v.", meaning: "限制；囚禁；侷限於", collocation: "confine animals（114 混合題48）/ restrictions（108 Q4）" }
  ],

  synonymGroups: [
    {
      concept: "引起；導致；造成",
      words: ["cause", "lead to", "result in", "bring about", "give rise to", "spark", "trigger", "provoke"],
      nuance: "cause / lead to / result in 最通用（112 中譯英）；bring about 常指促成重大改變（110 Q6）；give rise to 常接新現象或問題（114 Q14）；spark / trigger 表「點燃、觸發」（107 Q17, 111 閱測）；provoke 常帶挑釁或負面情緒。"
    },
    {
      concept: "巨大；大量；顯著的",
      words: ["enormous", "massive", "immense", "gigantic", "dramatic", "substantial", "considerable"],
      nuance: "enormous / immense 強調程度或數量極大（114 Q7 enormous courage）；massive 常指規模龐大（107 Q15 massive firestorm）；gigantic 偏具體體積巨大（114 Q7 誘答選項）；dramatic 指戲劇性或大幅度（115 Q28 dramatic benefits）。"
    },
    {
      concept: "忽略；忽視；遺漏",
      words: ["ignore", "neglect", "overlook", "disregard", "omit"],
      nuance: "111 中譯英2 官方並用 ignore / neglect / overlook：ignore 指「故意不理會」；neglect 指「疏忽照顧或責任」；overlook 指「沒注意到／俯瞰」（109 Q11, 106 Q23 選項）。"
    },
    {
      concept: "短暫的；暫時的",
      words: ["temporary", "short-term", "brief", "fleeting", "momentary"],
      nuance: "111 中譯英1 官方對應「短暫的」為 short-term / temporary；temporary 強調非永久（109 Q21, 112 考題出現 temporarily）；blip 在 115 Q45 考出等同 a temporary state「暫時狀態」。"
    },
    {
      concept: "堅持；遵守（原則／規定）",
      words: ["stick to", "abide by", "adhere to", "comply with", "persist in", "insist on"],
      nuance: "stick to 接原則、計畫（109 中譯英2）；abide by 接規定、座右銘（110 Q33）；insist on + N/V-ing 強調「堅稱／堅持要做」（108 Q32）；persist in 指持續不放棄。"
    },
    {
      concept: "空缺；空洞；荒廢的",
      words: ["vacant", "empty", "bare", "hollow", "deserted", "blank"],
      nuance: "學測詞彙題超高頻辨析組！vacant 指無人使用或職位空缺（114 Q6 vacant house / 115 Q3 vacancy）；bare 指「光禿禿的／貨架空無一物」（112 Q4）；hollow 指「中空的／空洞的承諾」（107 Q4）；blank 指「空白的紙或表情」。"
    },
    {
      concept: "顯然地；看來似乎",
      words: ["apparently", "evidently", "obviously", "supposedly", "seemingly"],
      nuance: "apparently / evidently 表示「依現有跡象看來顯然」（110 Q3, 113 Q10）；supposedly 表示「照理來說／據稱如此（常暗示其實不然）」（112 Q10 正解）。"
    },
    {
      concept: "阻礙；阻止；消除",
      words: ["prevent", "hinder", "halt", "cripple", "erase", "eliminate", "get rid of"],
      nuance: "halt 表「（計畫／進程）暫停或中止」（114 Q8 正解）；cripple 表「嚴重削弱／癱瘓經濟」（112 Q8 正解）；hinder 表「妨礙、阻撓」（115 閱測）；erase / eliminate 表「徹底抹除／消除」（109 Q11）。"
    },
    {
      concept: "確保；保障；促進",
      words: ["ensure", "guarantee", "secure", "enhance", "boost", "foster"],
      nuance: "ensure 後直接加名詞或 that 子句（112, 110 中譯英）；secure 作動詞表「取得／確保食物或安全」（113 混合題）；foster 表「培養（同理心等抽象特質）」（114 混合題50）。"
    },
    {
      concept: "偽裝；模仿；假裝",
      words: ["disguise", "camouflage", "pose as", "pretend", "imitate"],
      nuance: "disguise A as B 表「把 A 偽裝成 B」（106 Q13）；camouflage 指保護色或掩飾（106 閱測）；pose as + 身分 表「假扮成某身分」（113 Q11 正解）。"
    }
  ],

  confusableWords: [
    {
      pair: "principle vs. principal",
      meaning: "principle (n.) 原則、原理 ／ principal (adj./n.) 主要的；校長",
      examRef: "109 中譯英2「堅持自己的原則」stick to our principles；107 Q2 選項 principles",
      tip: "記法：pal（朋友）在學校裡 → principal 是校長；rule（規則）和 principle 字尾都是 -le → 原則。"
    },
    {
      pair: "ensure vs. insure vs. assure",
      meaning: "ensure 確保（事情發生）／ insure 保險 ／ assure 向（某人）保證",
      examRef: "112 中譯英2 ensure world peace、110 中譯英2 ensure the safety；109 Q8 insurance",
      tip: "句型關鍵：ensure + 事物/that；assure + 人 + of 事物；insure + 財產/生命（投保）。"
    },
    {
      pair: "adapt vs. adopt vs. adept",
      meaning: "adapt (v.) 適應、改編 ／ adopt (v.) 採用、領養 ／ adept (adj.) 熟練的",
      examRef: "113 混合題48 adapting to、114 Q36 adapted for、112 Q2 adopt a pose、108 Q16 adoption",
      tip: "記法：a-d-A-pt（adjust 調整 → 適應）；a-d-O-pt（option 選擇 → 採用、領養）。"
    },
    {
      pair: "preserve vs. reserve vs. conserve",
      meaning: "preserve 保存（使免受腐敗/破壞）／ reserve 預約、保留 ／ conserve 保育（節約資源）",
      examRef: "115 Q21-30 preserved、114 Q19 reserve seats、114 混合題 conserving endangered species",
      tip: "文物與食物保鮮用 preserve；訂位或保留權利用 reserve；水電與瀕危物種保育用 conserve。"
    },
    {
      pair: "affect vs. effect",
      meaning: "affect (v.) 影響 ／ effect (n.) 影響、效果；(v.) 使產生",
      examRef: "112 Q16-20 affects、111 Q4 side effects、106 Q27 actual effect",
      tip: "名詞寫 have an effect on；動詞寫 affect（直接接受詞，不加介系詞）。"
    },
    {
      pair: "acquire vs. require vs. inquire",
      meaning: "acquire 獲得、習得（知識/技能）／ require 要求、需要 ／ inquire 詢問、打聽",
      examRef: "115 Q25 acquired knowledge、107 Q2 requirements、113 綜合測驗 make inquiries",
      tip: "學測常考過去分詞作形容詞：acquired knowledge（習得的知識）。"
    },
    {
      pair: "sensitive vs. sensible",
      meaning: "sensitive (adj.) 敏感的、體貼的 ／ sensible (adj.) 明智的、合情理的",
      examRef: "114 混合題 sensitive to、112 Q14 sensitivity to、108 Q8 sensibly",
      tip: "注意：中文說「很敏感」是 sensitive；「很明理、很實際」才是 sensible！"
    },
    {
      pair: "economic vs. economical",
      meaning: "economic (adj.) 經濟（學）的 ／ economical (adj.) 節省的、划算的",
      examRef: "114 Q8 tough economic times、109 Q4 financial crisis",
      tip: "economic crisis（經濟危機）；economical car（省油實惠的車）。"
    },
    {
      pair: "respective vs. respectable vs. respectful",
      meaning: "respective 各自的 ／ respectable 值得尊敬的、體面的 ／ respectful 恭敬有禮的",
      examRef: "109 Q29 with respect to、113 中譯英2 show respect to",
      tip: "考試寫「展現尊重」用名詞 respect 或形容詞 respectful，切勿誤寫為 respective。"
    },
    {
      pair: "ceec_high_error_spelling（大考中心閱卷報告點名常錯拼字與文法）",
      meaning: "高頻必背正確拼字與詞性規範（中譯英／作文 0.5 分扣分地雷）",
      examRef: "106–110 學年度大考中心非選擇題閱卷評分原則官方統計",
      tip: "1. necessary（單 c 雙 s，勿寫 neccessary/necesary） 2. convenient / convenience（勿漏 i） 3. transportation 4. efficiency（名詞形，勿用形容詞 efficient 充當「職場效率」） 5. choice（名詞形，勿用動詞 choose） 6. emphasize / business（勿漏 i） 7. typhoons（字尾直接加 s，勿寫 typhones） 8. damage（不可數名詞，絕不可寫 damages） 9. stay indoors（副詞加 s） 10. every year（不加 s）/ in recent years（加 s）"
    }
  ]
};
