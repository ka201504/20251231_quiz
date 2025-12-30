"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Trophy,
  RotateCcw,
  ChevronRight,
  Info,
  Globe,
  Star,
  BookOpen
} from "lucide-react";

// --- Types ---
type Difficulty = "初級" | "中級";
type QuestionCount = 5 | 10;

interface HeritageQuiz {
  id: number;
  name: string;
  location: string;
  persona: string;
  feedback: string;
  options: string[];
  correctAnswer: string;
}

// --- Enriched Data ---
const QUIZ_DATA: Record<Difficulty, HeritageQuiz[]> = {
  "初級": [
    {
      id: 1,
      name: "モン・サン・ミシェル",
      location: "フランス",
      persona: "「私は海に浮かぶ修道院。潮が満ちれば孤島となり、潮が引けば砂の道が現れる。フランスの最も美しい景色の一つと呼ばれているんだ。」",
      feedback: "かつては難攻不落の要塞や監獄としても使われていました。大天使ミカエルの告げによって建てられたという伝説があります。",
      options: ["モン・サン・ミシェル", "サグラダ・ファミリア", "ケルン大聖堂", "マチュ・ピチュ"],
      correctAnswer: "モン・サン・ミシェル"
    },
    {
      id: 2,
      name: "ギザのピラミッド",
      location: "エジプト",
      persona: "「私は砂漠にそびえる黄金の三角形。4500年もの間、王の眠りを守り続けてきた。巨大な石を積み上げた、世界で最も有名な巨大墳墓だよ。」",
      feedback: "クフ王のピラミッドは、19世紀にエッフェル塔が建つまで、世界で最も高い建造物でした。その建設方法は未だに多くの謎に包まれています。",
      options: ["マチュ・ピチュ", "チチェン・イッツァ", "ギザのピラミッド", "アンコール・ワット"],
      correctAnswer: "ギザのピラミッド"
    },
    {
      id: 3,
      name: "アンコール・ワット",
      location: "カンボジア",
      persona: "「私は密林に眠る巨大な寺院。クメール王国の栄華を今に伝え、石の壁には美しい女神たちが舞い踊っている。カンボジアの誇りそのものさ。」",
      feedback: "世界最大級の宗教建造物としてギネス記録にも載っています。実は、江戸時代の日本人が訪れた際に残した『落書き』が今も残っているんですよ。",
      options: ["ボロブドゥール", "アンコール・ワット", "カジュラーホ", "ポロンナルワ"],
      correctAnswer: "アンコール・ワット"
    },
    {
      id: 4,
      name: "マチュ・ピチュ",
      location: "ペルー",
      persona: "「私は雲の上の失われた都市。アンデス山脈の険しい頂に、インカの人々が石を積んで作り上げた神秘の場所だよ。下界からは決して見えないんだ。」",
      feedback: "標高2,430mに位置するこの都市がなぜ放棄されたのか、正確な理由は解明されていません。精密な石積み技術は、現代でも感嘆の的です。",
      options: ["マチュ・ピチュ", "ナスカの地上絵", "テオティワカン", "メサ・ヴェルデ"],
      correctAnswer: "マチュ・ピチュ"
    },
    {
      id: 5,
      name: "サグラダ・ファミリア",
      location: "スペイン",
      persona: "「私はバルセロナの空へと伸びる、森のような教会。天才ガウディが設計し、140年以上経った今もなお、私の体は完成を目指して作り続けられているんだ。」",
      feedback: "ガウディの没後100年にあたる2026年の完成を目指しています。完成すれば、世界で最も高い教会になる予定です。",
      options: ["ノートルダム大聖堂", "ドゥオーモ", "サグラダ・ファミリア", "サン・ピエトロ大聖堂"],
      correctAnswer: "サグラダ・ファミリア"
    },
    {
      id: 6,
      name: "万里の長城",
      location: "中国",
      persona: "「私は山々を越えてどこまでも続く、巨大な石の龍。外敵の侵入を防ぐために作られた、人類史上最も長い建造物だよ。全長は2万キロを超えるんだ。」",
      feedback: "「宇宙から肉眼で見える唯一の建造物」と言われることがありますが、実際にはNASAが否定しています。それほどまでに壮大なスケールである、という例えですね。",
      options: ["グレート・ジンバブエ", "万里の長城", "ハドリアヌスの長城", "兵馬俑"],
      correctAnswer: "万里の長城"
    },
    {
      id: 7,
      name: "コロッセオ",
      location: "イタリア",
      persona: "「私はローマのシンボル、円形の巨大闘技場。かつては剣闘士たちが命懸けで戦い、5万人もの観衆が歓喜の声を上げていた場所なんだ。」",
      feedback: "床に水を張って『海戦』を再現する演出も行われていました。地下には猛獣をアリーナへ送り込む複雑なエレベーター装置も存在していました。",
      options: ["パルテノン神殿", "コロッセオ", "フォロ・ロマーノ", "パンテオン"],
      correctAnswer: "コロッセオ"
    },
    {
      id: 8,
      name: "タージ・マハル",
      location: "インド",
      persona: "「私は愛の証で作られた、純白の大理石の墓廟。皇帝が愛する妻のために、世界中から宝物を集めて建設した、世界で最も美しいお墓と言われているわ。」",
      feedback: "完全に左右対称に見えますが、皇帝自身の墓が妻の隣に置かれたことで、唯一そこだけが非対称になっています。四隅の塔は倒壊時に本体を傷つけないよう、わずかに外側に傾いています。",
      options: ["タージ・マハル", "フマユーン廟", "レッド・フォート", "アンベール城"],
      correctAnswer: "タージ・マハル"
    },
    {
      id: 9,
      name: "自由の女神像",
      location: "アメリカ",
      persona: "「私は右手に自由の松明を掲げ、左手には独立宣言の書を持っている。ニューヨークの港で、希望を抱いて海を渡る人々をずっと見守ってきたんだ。」",
      feedback: "フランスからアメリカ独立100周年を記念して贈られました。実は外装は薄い銅板でできており、時間の経過とともに酸化して現在の緑色になりました。",
      options: ["自由の女神像", "コルコバードのキリスト像", "スフィンクス", "リンカーン記念館"],
      correctAnswer: "自由の女神像"
    },
    {
      id: 10,
      name: "シドニー・オペラハウス",
      location: "オーストラリア",
      persona: "「私は海に開いた貝殻、あるいは風をはらんだ帆船。シドニーの港で、独創的な美しさを持つ20世紀の建築傑作として称えられているんだ。」",
      feedback: "屋根はスウェーデン製の特別なセラミックタイル100万枚以上で覆われています。設計者のヨーン・ウッツォンは、完成を見ることなくこの世を去りました。",
      options: ["エッフェル塔", "ビルバオ・グッゲンハイム美術館", "シドニー・オペラハウス", "ブルジュ・ハリファ"],
      correctAnswer: "シドニー・オペラハウス"
    }
  ],
  "中級": [
    {
      id: 11,
      name: "モン・サン・ミシェル",
      location: "フランス",
      persona: "「私の体は監獄として穢されたこともあるわ。けれど大天使が夢枕に現れ、司教の額を指で突いたあの日から、聖地としての宿命を背負っている。潮に閉ざされた孤独な王冠なのよ。」",
      feedback: "フランス革命期には監獄として使われましたが、現在は河口ダムの建設により、かつての潮の満ち引きによる景観を取り戻しています。",
      options: ["モン・サン・ミシェル", "サン・ガルガノ修道院", "メテオラ", "カッパドキア"],
      correctAnswer: "モン・サン・ミシェル"
    },
    {
      id: 12,
      name: "ギザのピラミッド",
      location: "エジプト",
      persona: "「私の高さと底辺の比率は、宇宙の摂理である『円周率』の2倍を示唆している。石材の中には『ホットスポット』と呼ばれる謎の熱分布さえ秘めている。単なる墓ではない、幾何学の結晶なのさ。」",
      feedback: "数学的に円周率πが組み込まれているという説がありますが、これが意図的か偶然かは解明されていません。近年の赤外線調査で謎の空洞も複数発見されています。",
      options: ["ギザのピラミッド", "ウシュマル", "テオティワカン", "パレンケ"],
      correctAnswer: "ギザのピラミッド"
    },
    {
      id: 13,
      name: "アンコール・ワット",
      location: "カンボジア",
      persona: "「西を向いて建つ私は、死と再生の象徴。異国のサムライが『祇園精舎』と信じて残した追悼の墨文字は、今も私の肌に刻まれている。ヒンドゥーと仏教、二つの祈りを飲み込んできたのさ。」",
      feedback: "江戸時代初期の武士、森本一房が父の供養のために訪れ、壁に落書きを残しました。彼はここを日本で伝え聞くインドの聖地だと信じていたのです。",
      options: ["パガン遺跡", "アユタヤ", "アンコール・ワット", "ボロブドゥール"],
      correctAnswer: "アンコール_ワット"
    },
    {
      id: 14,
      name: "マチュ・ピチュ",
      location: "ペルー",
      persona: "「私が世界に見つかる100年前、福島の地から来た一人の日本人が、私の麓に村を作っていたことを知っているかしら？ 皇帝が去った後、私は彼とその家族に守られていたのよ。」",
      feedback: "福島県出身の野内与吉氏は1917年にペルーへ渡り、マチュ・ピチュ村の発展に尽力しました。彼は初代村長として尊敬を集め、村の基礎を築きました。",
      options: ["マチュ・ピチュ", "ナスカ", "テオティワカン", "ティワナク"],
      correctAnswer: "マチュ・ピチュ"
    },
    {
      id: 15,
      name: "サグラダ・ファミリア",
      location: "スペイン",
      persona: "「私の産みの親は車にはねられた際、あまりに質素な身なりゆえに放っておかれた。けれど彼の魂は、森のように枝分かれする私の柱の中に宿っている。神の急がない時間を、私は生きているのさ。」",
      feedback: "アントニ・ガウディは1926年、路面電車にはねられて亡くなりました。彼の設計思想は複雑を極め、図面が戦火で失われた後も、残された模型から建設が引き継がれています。",
      options: ["カサ・ミラ", "サグラダ・ファミリア", "グエル公園", "カサ・バトリョ"],
      correctAnswer: "サグラダ・ファミリア"
    },
    {
      id: 16,
      name: "万里の長城",
      location: "中国",
      persona: "「私は単なる壁ではない。のろし台と兵舎が連結された、巨大な情報の神経網だ。始皇帝の夢から始まり、何代もの王朝が石を積み足した。宇宙から見えるという伝説さえ、私の影の深さゆえの幻想だよ。」",
      feedback: "万里の長城は防御壁であると同時に、迅速な通信と輸送を行う軍事インフラでした。現在観光で見られる美しい壁の多くは、明の時代に整備されたものです。",
      options: ["万里の長城", "アイト・ベン・ハドゥ", "デシュト・エ・ルト", "ハトラ"],
      correctAnswer: "万里の長城"
    },
    {
      id: 17,
      name: "コロッセオ",
      location: "イタリア",
      persona: "「私の地下には複雑な舞台装置があり、猛獣をエレベーターで地上へ放り出した。かつてはアリーナを巨大な水槽へと変え、船同士の海戦さえ演じたこともある。娯楽という名の狂気が、私の壁に染み付いているわ。」",
      feedback: "これら模擬海戦は『ナウマキア』と呼ばれ、非常に贅沢な見世物でした。客席には日差しを遮るための巨大な可動式天蓋（ヴェラールム）も設置されていました。",
      options: ["コロッセオ", "エピダウロス", "ポンペイ", "カルタゴ"],
      correctAnswer: "コロッセオ"
    },
    {
      id: 18,
      name: "タージ・マハル",
      location: "インド",
      persona: "「私の対岸には、同じ形の黒い大理石の墓が作られるはずだった。孤独な皇帝の夢は、息子による幽閉によって潰えたけれど。川を挟んだ愛の対話は、今も未完のまま続いているのよ。」",
      feedback: "シャー・ジャハーンは自分用の黒いタージ・マハルを計画していましたが、息子の反逆により幽閉され、計画は幻となりました。現在はヤムナー川を挟んだ庭園の跡地だけが残っています。",
      options: ["タージ・マハル", "ファテープル・シークリー", "サールナート", "クトゥブ・ミナール"],
      correctAnswer: "タージ・マハル"
    },
    {
      id: 19,
      name: "ストーンヘンジ",
      location: "イギリス",
      persona: "「鉄も車輪もなかった時代、人々は数百キロ先から私を構成する石を運んできた。夏至の朝、太陽がヒール・ストーンと重なる瞬間、私は天と地を繋ぐ時計になる。誰も私の本当の声を聴いた者はいないけれど。」",
      feedback: "紀元前3000年〜西暦2000年頃にかけて作られたとされています。青色の石（ブルーストーン）はウェールズから運ばれたことが判明していますが、その目的は墓領、天文台、癒やしの聖地など諸説あります。",
      options: ["ストーンヘンジ", "カルナック列石", "ゴーベクリ・テペ", "ジャイアンツ・コーズウェー"],
      correctAnswer: "ストーンヘンジ"
    },
    {
      id: 20,
      name: "アルハンブラ宮殿",
      location: "スペイン",
      persona: "「私はイスラムの光。『赤い城』と呼ばれ、精緻な装飾と噴水の水音が宮廷を美しく彩る。キリスト教徒に鍵を渡したあの日、王は涙を流して私を振り返ったそうよ。」",
      feedback: "1492年のグラナダ陥落により、ナスル朝の王ボアブディルからスペイン王国に引き渡されました。内部の『ライオンのパティオ』などは、イスラム建築の最高傑作の一つとされます。",
      options: ["コーロドバのメスキータ", "アルハンブラ宮殿", "セビリャ聖堂", "ヘネラリフェ"],
      correctAnswer: "アルハンブラ宮殿"
    }
  ]
};

const normalize = (s: string) => s.replace(/・/g, '_').replace(/\s/g, '_');

export default function Home() {
  const [gameState, setGameState] = useState<"start" | "quiz" | "result">("start");
  const [difficulty, setDifficulty] = useState<Difficulty>("初級");
  const [questionCount, setQuestionCount] = useState<QuestionCount>(5);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [questions, setQuestions] = useState<HeritageQuiz[]>([]);

  const startQuiz = () => {
    const pool = QUIZ_DATA[difficulty];
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, questionCount);
    setQuestions(shuffled);
    setGameState("quiz");
    setCurrentIdx(0);
    setScore(0);
  };

  const handleAnswer = (option: string) => {
    if (showFeedback) return;
    const q = questions[currentIdx];
    const normalizedSelected = normalize(option);
    const normalizedCorrect = normalize(q.correctAnswer);
    const correct = normalizedSelected === normalizedCorrect || option === q.name;

    setSelectedOption(option);
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setIsCorrect(null);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setGameState("result");
    }
  };

  // --- Screens ---

  const StartScreen = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto flex flex-col items-center gap-6 p-4 md:p-8"
    >
      <div className="text-center space-y-4">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block p-4 rounded-3xl bg-white/5 border border-white/10 mb-2 shadow-2xl"
        >
          <Globe className="w-12 h-12 text-blue-400" />
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tighter mincho bg-gradient-to-b from-white via-blue-100 to-white/40 bg-clip-text text-transparent">
          AI世界遺産連想クイズ
        </h1>
        <p className="text-blue-200/50 mincho italic text-sm md:text-base px-4">
          「私は誰でしょう？」AIが擬人化した遺産たちの声。
        </p>
      </div>

      <div className="w-full space-y-6 mt-2">
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <Sparkles className="w-3 h-3" /> 難易度
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["初級", "中級"] as Difficulty[]).map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`py-4 rounded-2xl text-sm transition-all duration-500 glass hover:bg-white/10 ${difficulty === d ? "ring-2 ring-blue-500 bg-blue-500/20 text-white" : "text-white/40"
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <Star className="w-3 h-3" /> 問題数
          </label>
          <div className="grid grid-cols-2 gap-3">
            {([5, 10] as QuestionCount[]).map((n) => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={`py-4 rounded-2xl text-sm transition-all duration-500 glass hover:bg-white/10 ${questionCount === n ? "ring-2 ring-blue-500 bg-blue-500/20 text-white" : "text-white/40"
                  }`}
              >
                {n}問
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="w-full py-5 mt-4 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white font-bold text-lg transition-all shadow-xl hover:shadow-blue-500/30 active:scale-95 flex items-center justify-center gap-2"
        >
          探索を始める <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );

  const QuizScreen = () => {
    const q = questions[currentIdx];
    return (
      <motion.div
        key={currentIdx}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="w-full max-w-2xl px-4 py-2 md:py-6 flex flex-col gap-3 md:gap-6 h-full max-h-[95dvh]"
      >
        <div className="flex justify-between items-center text-blue-300/40 text-[10px] md:text-xs font-bold tracking-widest px-1 shrink-0">
          <span className="bg-white/5 py-1 px-3 rounded-full">QUESTION {currentIdx + 1} / {questions.length}</span>
          <span className="flex items-center gap-1 bg-blue-500/10 py-1 px-3 rounded-full text-blue-400"><Trophy className="w-3 h-3" /> SCORE {score}</span>
        </div>

        <div className="glass p-5 md:p-10 rounded-[1.2rem] md:rounded-[1.5rem] relative group shadow-2xl shrink-0">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 via-indigo-500 to-transparent" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-base md:text-2xl mincho leading-[1.5] md:leading-[1.7] text-white text-center italic"
          >
            {q.persona}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 overflow-y-auto custom-scrollbar pr-1">
          <AnimatePresence mode="wait">
            {!showFeedback ? (
              q.options.map((opt, i) => (
                <motion.button
                  key={opt}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.08)" }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleAnswer(opt)}
                  className="glass p-3 md:p-5 rounded-xl md:rounded-2xl text-sm md:text-base text-white/80 transition-all border border-white/5 hover:border-white/20 text-left mincho flex items-start group"
                >
                  <span className="text-blue-500 mr-3 font-mono text-xs opacity-40 group-hover:opacity-100 transition-opacity">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </motion.button>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="col-span-full"
              >
                <div className={`p-4 md:p-6 rounded-[1.2rem] md:rounded-[1.5rem] glass border-2 ${isCorrect ? "border-emerald-500/40 bg-emerald-500/5" : "border-rose-500/40 bg-rose-500/5"} shadow-2xl`}>
                  <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <div className={`p-2 md:p-3 rounded-xl ${isCorrect ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
                      {isCorrect ? <Sparkles className="w-5 h-5 md:w-6 md:h-6" /> : <Info className="w-5 h-5 md:w-6 md:h-6" />}
                    </div>
                    <div>
                      <h3 className="text-base md:text-xl font-bold mincho">{isCorrect ? "正解です" : "おしい…"}</h3>
                      <p className="text-white/50 text-[10px] md:text-xs">正解は『{q.name}』でした</p>
                    </div>
                  </div>

                  <div className="bg-white/5 p-3 md:p-5 rounded-xl space-y-1 md:space-y-2 border border-white/10 group">
                    <p className="text-[9px] text-blue-400 font-bold flex items-center gap-2 uppercase tracking-widest">
                      <BookOpen className="w-2.5 h-2.5" /> AIの記録
                    </p>
                    <p className="text-white/90 text-xs md:text-sm leading-relaxed mincho italic">
                      「{q.feedback}」
                    </p>
                  </div>

                  <button
                    onClick={nextQuestion}
                    className="mt-4 md:mt-6 w-full py-3 md:py-4 rounded-xl bg-white text-slate-900 font-extrabold hover:bg-white/90 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 text-sm md:text-base"
                  >
                    {currentIdx + 1 === questions.length ? "終着点へ" : "次の遺産へ"} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  };

  const ResultScreen = () => {
    const percentage = (score / questions.length) * 100;
    const getMessage = () => {
      if (percentage === 100) return "あなたは遺産たちの真の友です。その知識、畏敬に値します。";
      if (percentage >= 80) return "遺産たちの声が、あなたにははっきりと届いているようですね。";
      if (percentage >= 60) return "世界はまだ、あなたに語りたいことがたくさんあるようです。";
      return "旅はまだ始まったばかり。遺産たちの声に耳を傾けてみましょう。";
    };

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg mx-auto flex flex-col items-center text-center gap-6 md:gap-8 p-6 md:p-10"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-10 border-2 border-dashed border-white/5 rounded-full"
          />
          <div className="glass w-40 h-40 md:w-56 md:h-56 rounded-full flex flex-col items-center justify-center border-4 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
            <span className="text-[8px] md:text-[10px] text-blue-400 uppercase tracking-[0.3em] mb-1 font-black">Score Card</span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl md:text-7xl font-black text-white">{score}</span>
              <span className="text-white/30 text-lg md:text-xl">/ {questions.length}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:space-y-4">
          <h2 className="text-2xl md:text-4xl mincho font-bold bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
            巡礼の結末
          </h2>
          <p className="text-sm md:text-lg text-blue-100/60 mincho italic leading-relaxed px-4">
            {getMessage()}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mt-4 md:mt-6">
          <button
            onClick={() => setGameState("start")}
            className="glass p-4 md:p-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all text-white/70 font-bold text-sm md:text-base"
          >
            <RotateCcw className="w-4 h-4 md:w-5 md:h-5" /> 最初から
          </button>
          <button
            onClick={startQuiz}
            className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 md:p-5 rounded-2xl flex items-center justify-center gap-2 hover:from-blue-500 hover:to-indigo-600 transition-all text-white font-black shadow-xl text-sm md:text-base"
          >
            再挑戦
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#020617] selection:bg-blue-500/30">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/10 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)]" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === "start" && <StartScreen key="start" />}
        {gameState === "quiz" && <QuizScreen key="quiz" />}
        {gameState === "result" && <ResultScreen key="result" />}
      </AnimatePresence>

      <footer className="absolute bottom-4 w-full text-center">
        <p className="text-white/10 text-[8px] md:text-[10px] tracking-[0.4em] uppercase font-bold">
          &copy; 2025 AI World Heritage Quiz / Antigravity Design
        </p>
      </footer>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
