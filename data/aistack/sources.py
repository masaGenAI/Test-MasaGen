# AIスタック図解・クイズの出典台帳（2026-12-01・02 と 2026-12-07 に本文で確認した事実だけを載せる）
# status: "verified"（一次情報の本文で確認） / "verified-secondary"（一次情報を引用した報道で確認）
#         / "unfetched"（サイトが取得を拒否。標準番号など変わらない事実のみに使う）
SOURCES = {
    "a16z23": dict(
        name=["a16z「Who Owns the Generative AI Platform?」", "a16z, \"Who Owns the Generative AI Platform?\""],
        date="2023-01-19", url="https://a16z.com/who-owns-the-generative-ai-platform/", status="verified",
        facts=["3層（Applications / Models / Infrastructure）", "生成AIの総収益の10〜20%がクラウドへ",
               "アプリ企業は売上の20〜40%を推論・顧客別ファインチューニングに支出", "アプリ企業の粗利率は多くが50〜60%、一部は90%"]),
    "a16z24": dict(
        name=["a16z「LLMflation」（Guido Appenzeller）", "a16z, \"LLMflation\" (Guido Appenzeller)"],
        date="2024-11-12", url="https://a16z.com/llmflation-llm-inference-cost/", status="verified",
        facts=["同一性能の推論コストは年10分の1", "3年で1,000分の1",
               "MMLU 42相当：2021年11月 GPT-3 60ドル/100万トークン → 2024年11月 Llama 3.2 3B 0.06ドル"]),
    "sequoia24": dict(
        name=["Sequoia「AI's $600B Question」（David Cahn）", "Sequoia, \"AI's $600B Question\" (David Cahn)"],
        date="2024-06-20", url="https://www.sequoiacap.com/article/ais-600b-question/", status="verified",
        facts=["NVIDIAの売上ランレート予測×2（DC総コスト）×2（利用者側の粗利50%）＝必要な年間の最終AI売上6,000億ドル"]),
    "cma23": dict(
        name=["英CMA「AI Foundation Models: Initial report」", "UK CMA, \"AI Foundation Models: Initial report\""],
        date="2023-09-18", url="https://www.gov.uk/government/publications/ai-foundation-models-initial-report",
        url2="https://www.cliffordchance.com/content/dam/cliffordchance/briefings/2024/02/ai_foundation_models.pdf",
        status="verified-secondary",
        facts=["基盤モデル開発の主要な投入物：データ・計算資源・専門人材（原則では資本も）"]),
    "menlo25": dict(
        name=["Menlo Ventures「2025: The State of Generative AI in the Enterprise」", "Menlo Ventures, \"2025: The State of Generative AI in the Enterprise\""],
        date="2025-12-09", url="https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/", status="verified",
        facts=["2025年 企業生成AI支出370億ドル（2024年115億ドルの3.2倍）", "アプリ層190億ドル・インフラ層180億ドル",
               "コーディング40億ドル（部門別73億ドルの約55%）", "垂直型35億ドル（医療約15億ドル）",
               "LLM APIシェア Anthropic 40%・OpenAI 27%・Google 21%", "インフラ層の既存大手シェア56%"]),
    "menlo26": dict(
        name=["Menlo Ventures「2026: The State of Enterprise AI」", "Menlo Ventures, \"2026: The State of Enterprise AI\""],
        date="2026-11-03", url="https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/", status="verified",
        facts=["導入（使う）1,768億ドル（2026年9月時点、2025年330億ドルの5.4倍）・開発（作る）1,025億ドル",
               "導入1.70ドル：開発1ドル", "ラボ3社で導入支出の69%（1,227億ドル）",
               "LLM APIシェア Anthropic 55%・OpenAI 31%・Google 9%", "オープンソース：トークン約19%・支出約4%",
               "OpenRouterのトークンの80%がエージェント", "計画1.9倍→実績4.7倍（平均）、中央値は1.8倍→2.2倍",
               "アプリ層773億ドル（コーディング340億ドル＋チャット250億ドルで76%）", "インフラ層995億ドル（AIネイティブ90%）",
               "Claude Code＋Codex 240億ドル（コーディングの70%）、それ以外のコーディング市場は2.9倍の101億ドル",
               "ラボのファーストパーティアプリ計400億ドル（うち企業版Claude・ChatGPT・Gemini 155億ドル＝チャット・生産性支出の62%）", "フロンティアモデル支出シェア35%→63%",
               "AnthropicとOpenAIで3大クラウド売上の25%超（推計）", "学習データ・評価・RL環境153億ドル"]),
    "gartner26": dict(
        name=["Gartner 世界AI支出予測（2026年9月）", "Gartner worldwide AI spending forecast (Sep 2026)"],
        date="2026-09-16",
        url="https://www.gartner.com/en/newsroom/press-releases/2026-09-16-gartner-forecasts-worldwide-ai-spending-to-grow-49-point-5-percent-in-2026",
        url2="https://thejournal.com/articles/2026/09/21/gartner-worldwide-ai-spending-to-reach-2-67-trillion-in-2026.aspx",
        status="verified-secondary",
        facts=["2026年2.67兆ドル（+49.5%、2025年約1.79兆ドル）", "インフラ1兆4,840億ドル（約56%）", "サービス5,765億ドル",
               "ソフトウェア4,616億ドル", "AIエージェント・アシスタント292億ドル", "生成AIモデル283億ドル"]),
    "bain25": dict(
        name=["Bain「Technology Report 2025」プレスリリース", "Bain, Technology Report 2025 press release"],
        date="2025-09-23",
        url="https://www.bain.com/about/media-center/press-releases/20252/$2-trillion-in-new-revenue-needed-to-fund-ais-scaling-trend---bain--companys-6th-annual-global-technology-report/",
        status="verified",
        facts=["2030年までに世界のAI計算需要の増分は200GW（約半分が米国）", "2030年に年2兆ドルの売上が必要",
               "約5,000億ドルの設備投資（David Crawford）", "AIによる節約を含めても年8,000億ドル不足"]),
    "iea25": dict(
        name=["IEA「Energy and AI」", "IEA, \"Energy and AI\""],
        date="2025-04-10", url="https://www.iea.org/reports/energy-and-ai/executive-summary",
        url2="https://www.scientificamerican.com/article/ai-will-drive-doubling-of-data-center-energy-demand-by-2030/",
        status="verified",
        facts=["2024年 データセンター電力約415TWh（世界の約1.5%）", "2030年 約945TWh（Base Case、3%弱、日本の現在の総消費をやや上回る）",
               "2035年 約1,200TWh", "2024年 AI向けサーバーはDC電力の約15%（サーバー電力の24%）"]),
    "nv_fy26": dict(
        name=["NVIDIA 2026年度第4四半期決算（SEC 8-K）", "NVIDIA Q4 FY2026 results (SEC 8-K)"],
        date="2026-02-25", url="https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-fourth-quarter-and-fiscal-2026",
        url2="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000019/q4fy26pr.htm", status="verified",
        facts=["2026年度売上2,159億ドル（+65%）", "2026年度GAAP粗利率71.1%（第4四半期は2026年1月25日終了）", "第4四半期データセンター売上623億ドル"]),
    "nv_q3fy27": dict(
        name=["NVIDIA 2027年度第3四半期決算（プレスリリース）", "NVIDIA Q3 FY2027 results (press release)"],
        date="2026-11-17", url="https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027",
        url2="https://www.techpowerup.com/354965/nvidia-reports-q3-2026-earnings-of-usd-115-8-billion",
        status="verified",
        facts=["売上1,158億ドル（前年比+103%）", "データセンター売上1,076億ドル（前年比+110%）", "GAAP粗利率74.8%",
               "第4四半期見通し1,300億ドル±3%", "Hugging Faceの買収合意を発表"]),
    "epoch26": dict(
        name=["Epoch AI「Can AI companies become profitable?」", "Epoch AI, \"Can AI companies become profitable?\""],
        date="2026-01-28", url="https://epoch.ai/gradient-updates/can-ai-companies-become-profitable", status="verified",
        facts=["OpenAIの「GPT-5期」（2025年8〜12月）の全サービスの粗利率は約30%（推論などの計算費を原価とした推計）",
               "同期間の売上は約60億ドル、推論の計算費は約40億ドル（推計）", "Anthropicも同程度の粗利率を報告している"]),
    "iconiq26": dict(
        name=["ICONIQ「2026 State of AI Report: The Builder's Economy」", "ICONIQ, \"2026 State of AI Report: The Builder's Economy\""],
        date="2026-07", url="https://www.iconiq.com/growth/reports/state-of-ai-2026", status="verified",
        facts=["AI製品の粗利率：2025年45%→2026年見通し53%→2027年見通し59%",
               "2026年第2四半期に、AI製品を作るソフトウェア企業の経営層約300人を調査（北米87%・欧州13%）",
               "回答企業の約3分の2が水平型・垂直型のAIアプリを開発（垂直型だけで43%）"]),
    "cp_hbm": dict(
        name=["Counterpoint Research「Global DRAM and HBM Market Share」", "Counterpoint Research, Global DRAM and HBM Market Share"],
        date="2026-09-02", url="https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share", status="verified",
        facts=["HBM売上シェア 2026年第2四半期：SK hynix 50%・Samsung 33%・Micron 18%", "2025年第2四半期：64%・15%・21%"]),
    "ms_ai": dict(
        name=["Microsoft Learn「AI agent shared responsibility」", "Microsoft Learn, AI agent shared responsibility"],
        date="2026-08-26", url="https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility-ai-agent", status="verified",
        facts=["AIプラットフォーム／AIアプリケーション／AI利用の3層を継承", "エージェント層：オーケストレーション／ツールとアクション／メモリと状態",
               "SaaS→PaaS→IaaSの順に顧客の責任が増える", "データ・ID・アクセス管理・利用ポリシーと行為の説明責任は常に顧客",
               "信頼境界：利用者→エージェント→ツール→他のエージェント"]),
    "aiguide": dict(
        name=["総務省・経済産業省「AI事業者ガイドライン（第1.2版）」", "MIC & METI, AI Guidelines for Business (v1.2)"],
        date="2026-03-31", url="https://www.soumu.go.jp/main_content/001064279.pdf",
        url2="https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html", status="verified",
        # 2026-12-01 は第1.1版（2025-03-28）で確認。2026-12-07 に第1.2版の本編で、下の4つの事実が同じであることを確かめ直した
        facts=["AI開発者・AI提供者・AI利用者の3主体", "AI利用者＝事業活動においてAIシステム・サービスを利用する事業者",
               "業務外利用者＝事業活動以外でAIを利用する者、または便益を受け損失を被りうる者", "1つの事業者が複数の役割を兼ねうる",
               "第1.2版は2026年3月31日に総務省・経済産業省が公表（第1.1版は2025年3月28日）"]),
    "nist_rmf": dict(
        name=["NIST AI Risk Management Framework", "NIST AI Risk Management Framework"],
        date="2023-01-26", url="https://www.nist.gov/itl/ai-risk-management-framework", status="verified",
        facts=["AI RMF 1.0 公開 2023-01-26", "Govern・Map・Measure・Manage", "生成AIプロファイル（NIST-AI-600-1）2024-07-26"]),
    "iso42001": dict(
        name=["ISO/IEC 42001:2023（AIマネジメントシステム）", "ISO/IEC 42001:2023 (AI management systems)"],
        date="2023-12", url="https://www.iso.org/standard/81230.html", status="unfetched",
        facts=["AIマネジメントシステムの要求事項（組織の仕組みの規格）"]),
    "mcp_aaif": dict(
        name=["Anthropic「MCPの寄贈とAgentic AI Foundationの設立」", "Anthropic, Donating MCP and establishing the Agentic AI Foundation"],
        date="2025-12-09", url="https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation",
        status="verified",
        facts=["MCPをLinux Foundation傘下のAgentic AI Foundation（AAIF）へ寄贈", "AAIF共同設立：Anthropic・Block・OpenAI",
               "支援：Google・Microsoft・AWS・Cloudflare・Bloomberg", "goose（Block）とAGENTS.md（OpenAI）も創設プロジェクト"]),
    "a2a_aaif": dict(
        name=["Forbes「Agent2Agent Joins The Agentic AI Foundation Alongside MCP」", "Forbes, Agent2Agent Joins The Agentic AI Foundation Alongside MCP"],
        date="2026-08-19", url="https://www.forbes.com/sites/janakirammsv/2026/08/19/agent2agent-joins-the-agentic-ai-foundation-alongside-mcp/",
        status="verified-secondary",
        facts=["A2AはGoogleが2025年4月に公開", "2025年6月にLinux Foundationのプロジェクトへ", "2026年8月17日にAAIF参加を発表"]),
    "meti_cloud": dict(
        name=["経済産業省「クラウドプログラムの供給確保計画を認定」", "METI, approval of cloud-program supply plans"],
        date="2024-04-19", url="https://www.meti.go.jp/press/2024/04/20240419002/20240419002.html", status="verified",
        facts=["2024年4月に5件・最大725億円", "さくらインターネット約501億円・KDDI約102.4億円・ハイレゾ約77.0億円・RUTILEA/AI福島約25.6億円・GMO約19.3億円"]),
    "sb_cloud": dict(
        name=["ソフトバンク「経済産業省の供給確保計画の認定」", "SoftBank, METI approval of supply plan"],
        date="2024-05-10", url="https://www.softbank.jp/corp/news/press/sbkk/2024/20240510_01/", status="verified",
        facts=["助成上限421億円", "約1,500億円を投じ2024〜2025年度に構築", "計算処理能力25エクサフロップス（既存0.7の約37倍）"]),
    "rapidus26": dict(
        name=["EE Times Japan「Rapidusに2026年度は最大6315億円を支援」", "EE Times Japan on FY2026 Rapidus support"],
        date="2026-04-13", url="https://eetimes.itmedia.co.jp/ee/articles/2604/13/news082.html", status="verified-secondary",
        facts=["2026年度の研究開発支援 上限6,315億円（前工程5,141億円・後工程1,174億円）", "研究開発支援の累計2兆3,540億円"]),
    "idc_jp26": dict(
        name=["IDC Japan「国内AI市場は今後4年で約3倍に成長」", "IDC Japan blog on domestic AI spending"],
        date="2026-03-18",
        url="https://www.idc.com/resource-center/blog/%E5%9B%BD%E5%86%85ai%E5%B8%82%E5%A0%B4%E3%81%AF%E4%BB%8A%E5%BE%8C4%E5%B9%B4%E3%81%A7%E7%B4%843%E5%80%8D%E3%81%AB%E6%88%90%E9%95%B7%EF%BC%9A-2029%E5%B9%B4%E3%81%AE%E5%9B%BD%E5%86%85ai%E5%B8%82%E5%A0%B4%E6%94%AF%E5%87%BA%E9%A1%8D%E3%81%AF7%E5%85%86%E5%86%86%E3%81%AB%E8%BF%AB%E3%82%8B/",
        status="verified",
        facts=["国内AI市場支出 2025年2兆3,725億円→2029年6兆8,897億円（2.9倍、CAGR 36.0%）", "2029年に国内IT市場の20%",
               "PoCで期待効果が得られなかった経験のある企業が6割"]),
    "idc_jp25": dict(
        name=["IDC Japan「国内AIシステム市場予測を発表」", "IDC Japan, domestic AI systems market forecast"],
        date="2025-05-01", url="https://www.idc.com/resource-center/press-releases/%e5%9b%bd%e5%86%85ai%e3%82%b7%e3%82%b9%e3%83%86%e3%83%a0%e5%b8%82%e5%a0%b4%e4%ba%88%e6%b8%ac%e3%82%92%e7%99%ba%e8%a1%a8/",
        status="verified",
        facts=["2024年1兆3,412億円（+56.5%）→2029年4兆1,873億円（CAGR 25.6%）"]),
    "idc_jpinfra25": dict(
        name=["IDC Japan「国内AIインフラストラクチャ市場の実績と予測」", "IDC Japan, domestic AI infrastructure market"],
        date="2025-06-19",
        url="https://www.idc.com/resource-center/press-releases/%e5%9b%bd%e5%86%85ai%e3%82%a4%e3%83%b3%e3%83%95%e3%83%a9%e3%82%b9%e3%83%88%e3%83%a9%e3%82%af%e3%83%81%e3%83%a3%e5%b8%82%e5%a0%b4%e3%81%ae%e5%ae%9f%e7%b8%be%e3%81%a8%e4%ba%88%e6%b8%ac%e3%82%92%e7%99%ba/",
        status="verified",
        facts=["定義：AIの学習・推論に使うサーバーとストレージ", "2024年4,950億円（+120.0%）"]),
    "ntt25": dict(
        name=["NTT「tsuzumi 2」発表資料", "NTT, tsuzumi 2 announcement"],
        date="2025-10-20", url="https://group.ntt/jp/newsrelease/2025/10/20/pdf/251020ab.pdf", status="verified",
        facts=["生成AI関連受注 2024年度436億円・2025年度見通し1,500億円（第1四半期670億円）"]),
    "acn25": dict(
        name=["Accenture 2025会計年度 財務ハイライト", "Accenture fiscal 2025 financial highlights"],
        date="2025-10", url="https://www.accenture.com/en/about/company/integrated-reporting-financial", status="verified",
        facts=["2025会計年度（2025年8月31日終了）売上697億ドル（+7%）", "生成AI・エージェントAIの売上は前年の3倍の27億ドル"]),
    "acn_q1fy26": dict(
        name=["Accenture 2026会計年度第1四半期決算（SEC 8-K）", "Accenture Q1 FY2026 results (SEC 8-K)"],
        date="2025-12-18", url="https://www.sec.gov/Archives/edgar/data/1467373/000146737325000221/q1fy26earnings8-kexhibit.htm",
        status="verified", facts=["Advanced AIの新規受注22億ドル（2025年11月30日終了の四半期）"]),
    # ---- 2026-12-07 追加：利用者の資料「AIビジネスの構造と利益プールの偏在（詳細版）」の照合で、出典の本文で確かめた事実 ----
    "iea26": dict(
        name=["IEA「Key Questions on Energy and AI」", "IEA, \"Key Questions on Energy and AI\""],
        date="2026-04", url="https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary",
        status="verified-secondary",
        note="iea.org はボット確認（403）で本文を開けず、検索エンジンに載ったIEAの要旨の本文で確認（2026-12-07）：'doubling from 485 TWh in 2025 to 950 TWh in 2030'",
        facts=["データセンター電力 2025年約485TWh→2030年約950TWh（約2倍）"]),
    "epoch26b": dict(
        name=["Epoch AI「The plunging price of thought」", "Epoch AI, \"The plunging price of thought\""],
        date="2026-09-22", url="https://epoch.ai/publications/the-plunging-price-of-thought", status="verified",
        facts=["一定の性能を得る費用は2023年以降、四半期あたり約47%下がった（年13分の1）",
               "対象は数学・自然科学・ゲームの5つのベンチマークで、一定の性能に達する費用（トークン単価ではない）",
               "数学は四半期50〜52%、ゲーム系のパズルは39〜43%の低下"]),
    "tsmc_q3_26": dict(
        name=["TSMC 2026年第3四半期決算（SEC 6-K）", "TSMC Q3 2026 results (SEC 6-K)"],
        date="2026-10-15", url="https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26e_withguidancexfinal.htm",
        status="verified",
        facts=["2026年第3四半期の売上467.2億ドル（前年比+41.2%）", "粗利率66.4%・営業利益率58.7%・純利益率51.1%",
               "2nmがウエハー売上の8%、3nmが33%"]),
    "skh_q3_26": dict(
        name=["SK hynix 2026年第3四半期決算", "SK hynix Q3 2026 results"],
        date="2026-10", url="https://news.skhynix.com/q3-2026-business-results/",
        url2="https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil",
        status="verified",
        note="会社のニュースルームの本文（'operating margin of 80 percent'）で照合役が確認（2026-12-07）。売上104.6兆ウォン・営業利益83.3兆ウォンから計算すると79.7%",
        facts=["2026年第3四半期（7〜9月）の営業利益率80%（売上104.6兆ウォン・営業利益83.3兆ウォン）"]),
    "avgo_q3fy26": dict(
        name=["Broadcom 2026年度第3四半期決算（SEC 8-K）", "Broadcom Q3 FY2026 results (SEC 8-K)"],
        date="2026-09-02", url="https://www.sec.gov/Archives/edgar/data/1730168/000173016826000076/avgo-08022026x8kxex99.htm",
        status="verified",
        facts=["AI半導体売上167億ドル（前年比+221%、前四半期比+54%）、2026年8月2日終了の四半期",
               "第4四半期のAI半導体売上見通し217億ドル（前年比+236%）"]),
    "amzn_q3_26": dict(
        name=["Amazon 2026年第3四半期 四半期報告書（SEC 10-Q）", "Amazon Q3 2026 Form 10-Q"],
        date="2026-10-30", url="https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm",
        status="verified",
        facts=["AWSの売上459.84億ドル・営業利益177.73億ドル（営業利益率38.7%、2026年7〜9月）",
               "1年超の契約で未計上の約束は約5,780億ドル（2026年9月30日、Amazon全体、加重平均の残存期間6.1年）"]),
    "goog_q3_26": dict(
        name=["Alphabet 2026年第3四半期決算（SEC 8-K・10-Q）", "Alphabet Q3 2026 results (SEC 8-K, 10-Q)"],
        date="2026-10-29", url="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm",
        url2="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm", status="verified",
        facts=["Google Cloudの売上307.09億ドル・営業利益111.21億ドル（営業利益率36.2%、2026年7〜9月）",
               "前年同期のGoogle Cloudは売上151.57億ドル・営業利益35.94億ドル（23.7%）",
               "受注残（revenue backlog）5,677億ドル、うちGoogle Cloud 5,608億ドル（2026年9月30日）"]),
    "msft_q1fy27": dict(
        name=["Microsoft 2027年度第1四半期 四半期報告書（SEC 10-Q）", "Microsoft Q1 FY2027 Form 10-Q"],
        date="2026-10-28", url="https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm",
        status="verified",
        facts=["商業部分の残存履行義務6,770億ドル（2026年9月30日、加重平均の期間約2.3年）",
               "残存履行義務の約30%を12か月以内に売上として計上する見込み"]),
    "orcl_q1fy27": dict(
        name=["Oracle 2027年度第1四半期決算（SEC 8-K）", "Oracle Q1 FY2027 results (SEC 8-K)"],
        date="2026-09-10", url="https://www.sec.gov/Archives/edgar/data/1341439/000119312526387905/orcl-ex99_1.htm",
        status="verified",
        facts=["残存履行義務（RPO）6,640億ドル（前年比+2,090億ドル、2026年8月31日）", "OCI（IaaS）売上74億ドル（前年比+121%）"]),
    "crwv_q3_26": dict(
        name=["CoreWeave 2026年第3四半期 四半期報告書（SEC 10-Q）", "CoreWeave Q3 2026 Form 10-Q"],
        date="2026-11-12", url="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm",
        status="verified",
        facts=["2026年7〜9月の売上の約30%と約24%が上位2社（ほかに10%以上の顧客なし）"]),
    "srv_life": dict(
        name=["各社のSEC提出書類：サーバー・ネットワーク機器の耐用年数", "Company SEC filings: useful lives of servers and network equipment"],
        date="2026", url="https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1018724&type=10-K",
        urls={"Amazon 10-K（2025年度）": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1018724&type=10-K",
              "Alphabet 10-K（2025年度）": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1652044&type=10-K",
              "Meta 10-K（2025年度）": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1326801&type=10-K",
              "Microsoft 10-K（2025年度）": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=789019&type=10-K",
              "CoreWeave 10-K（2025年度）": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1769628&type=10-K",
              "Oracle 10-Q（2026年8月31日）": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm"},
        status="verified",
        facts=["Amazon：2025年1月1日から一部のサーバー・ネットワーク機器を6年から5年に短縮（AI・機械学習の技術進歩が速いため）",
               "Meta：2025年1月から大半のサーバー・ネットワーク資産を5.5年に延長（2025年の減価償却費29.2億ドル減）",
               "Alphabet：サーバー・ネットワーク機器は通常6年", "Microsoft：サーバー・ネットワーク機器は2〜6年",
               "CoreWeave：データセンターの計算機器を2023年1月に5年から6年へ", "Oracle：主にサーバー・ネットワーク機器で、見積耐用年数6年"]),
    "anth_424b4": dict(
        name=["Anthropic 目論見書（SEC 424B4、2026年11月18日付）", "Anthropic prospectus (SEC 424B4, dated 18 Nov 2026)"],
        date="2026-11-18", url="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
        status="verified",
        facts=["売上 2024年3.86億ドル・2025年45.85億ドル・2026年1〜9月332.42億ドル（前年同期25.45億ドル）",
               "2026年1〜9月の売上原価48.12億ドル。売上原価のほぼ全てが顧客向けの処理の計算・インフラ費",
               "研究開発費（2026年1〜9月192.40億ドル）は主にモデル開発・研究・社内利用の計算・インフラ費",
               "計算・インフラ費の総額は2026年1〜9月188.08億ドル（売上の57%）", "2026年1〜9月の営業損失12.60億ドル",
               "会社は粗利率を開示していない。（売上−売上原価）÷売上＝85.5%は本タブの計算"]),
    "eu_omnibus": dict(
        name=["欧州委員会「AI Omnibus enters into force」", "European Commission, \"AI Omnibus enters into force\""],
        date="2026-07-27", url="https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force", status="verified",
        facts=["高リスクAI（附属書III）の規則は2027年12月2日から適用", "製品に組み込まれた高リスクAI（附属書I）の規則は2028年8月2日から適用"]),
    # 2026-12-21：9層＋横断7軸への組み替えで、公開の出典の本文で確かめた事実
    "occto26": dict(
        name=["電力広域的運営推進機関「全国及び供給区域ごとの需要想定（2026年度）」", "OCCTO, Demand Forecast for FY2026"],
        date="2026-01-21", url="https://www.occto.or.jp/assets/news/juyousoutei/260121_juyousoutei_r1.pdf", status="verified",
        facts=["2034年度、データセンター・半導体工場の新増設による最大需要電力（送電端・全国計）の個別計上は+716万kW（2035年度は+762万kW、全国の4.63%）", "2035年度、データセンター・半導体工場の新増設による需要電力量の個別計上は合計+568億kWh（全国の6.71%）", "上の個別計上のうちデータセンター分の需要電力量は2035年度494億kWh（半導体工場分は74億kWh）", "前回想定と比べ、主にデータセンターで事業者の工事延期・遅延や設計変更により、運転開始や最終需要規模への到達が後ろ倒しになった"]),
    "trendforce_3q26": dict(
        name=["TrendForce プレスリリース（2026年第3四半期 ファウンドリ上位10社売上）", "TrendForce press release: Global Top Ten Foundry Revenue, 3Q26"],
        date="2026-12-10", url="https://www.trendforce.com/presscenter/news/20261210-13349.html", status="verified",
        facts=["2026年第3四半期のファウンドリ上位10社の売上合計は609.4億ドル（前期比+13.9%、過去最高）", "TSMCの売上は前期比+16.2%の467億ドル超、市場シェア74%", "Samsung Foundryは売上34.3億ドル、シェア5.4%で2位", "SMICは売上31.9億ドル、シェア5.1%で3位", "UMCは売上23.2億ドル、シェア3.7%で4位", "GlobalFoundriesは売上約19億ドル、世界市場の3%で5位"]),
    "rapidus_delay": dict(
        name=["TrendForce News（日経・ロイターの報道を引用）", "TrendForce News, citing Nikkei and Reuters"],
        date="2026-12-14", url="https://www.trendforce.com/news/2026/12/14/news-rapidus-advances-600mm-panel-level-packaging-unveils-prototype-with-eight-hbm-stacks-reportedly-from-micron/", status="verified-secondary",
        facts=["ラピダスは当初、すべての先端品の量産を2027年度後半に始める予定だった（日経の報道）", "一部の最先端品の生産は、2029年3月期（2028年度）以降に延期された（日経の報道。AIの進展で顧客の要求仕様が厳しくなったため）", "全顧客の要求を満たす設計キット（PDK）を目指す方針から、段階的な生産計画に切り替えた（ロイター、同社広報の話）", "車載・ロボット向けの標準2nm PDKは早ければ2027年初め、AIデータセンター向けの高性能版は2028年ごろの見込み（日経の報道）"]),
    "capex_msft26": dict(
        name=["Microsoft FY26 第3四半期 決算説明会（記録）", "Microsoft FY26 Q3 earnings call transcript"],
        date="2026-04-29", url="https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q3", status="verified",
        facts=["Microsoftは2026暦年の設備投資を約1,900億ドルと見込む（2026年4月29日の決算説明会）", "そのうち約250億ドルは部品価格の上昇の影響"]),
    "capex_meta26": dict(
        name=["Meta「Meta Reports First Quarter 2026 Results」", "Meta Reports First Quarter 2026 Results"],
        date="2026-04-29", url="https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-First-Quarter-2026-Results/default.aspx", status="verified",
        facts=["Metaは2026年の設備投資（ファイナンスリースの元本返済を含む）を1,250〜1,450億ドルと見込む（従来は1,150〜1,350億ドル）", "Metaの2026年1〜3月期の設備投資（同定義）は198.4億ドル"]),
    "crwv_q3_26pr": dict(
        name=["CoreWeave 2026年第3四半期決算 プレスリリース（SEC 8-K 別紙99.1）", "CoreWeave Q3 2026 results press release (Form 8-K Ex.99.1)"],
        date="2026-11-10", url="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm", status="verified",
        facts=["2026年第3四半期（2026年9月30日終了の3か月）売上36.61億ドル（前年同期13.65億ドル）", "同四半期のGAAP営業利益2.07億ドル（前年同期0.52億ドル）、営業利益率6%", "同四半期の支払利息（純額）8.46億ドル（前年同期3.10億ドル）", "同四半期の純損失7.09億ドル（前年同期1.10億ドル）", "受注残（revenue backlog：残存履行義務＋確定契約で将来計上見込みの額）約1,325億ドル（2026年9月30日時点）"]),
    "nv_q3fy27_oi": dict(
        name=["NVIDIA 2027年度第3四半期決算（プレスリリース）", "NVIDIA Q3 fiscal 2027 results press release"],
        date="2026-11-17", url="https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027", status="verified",
        facts=["2027年度第3四半期（2026年10月25日終了）の売上1,158億ドル（前四半期比+20%・前年比+103%）", "同四半期のGAAP営業利益775億ドル（前年同期360億ドル）。売上1,158.44億ドルに対し営業利益率は約66.9%（計算値）", "同四半期のGAAP粗利率74.8%（非GAAP 74.9%）", "2027年度第4四半期（追加の1週を含む）の売上見通し1,300億ドル±3%", "同第4四半期の粗利率見通しはGAAP・非GAAPとも71.0〜72.0%"]),
    "acn_q4fy26": dict(
        name=["Accenture 2026会計年度第4四半期決算（SEC 8-K 別紙）", "Accenture Q4 FY2026 results (Form 8-K exhibit)"],
        date="2026-10-01", url="https://www.sec.gov/Archives/edgar/data/1467373/000146737326000037/q4fy26earnings8-kexhibit.htm", status="verified",
        facts=["2026会計年度第4四半期（2026年6〜8月、8月31日終了）の売上187億ドル（ドル建て+6%・現地通貨建て+7%）", "同四半期のGAAP営業利益28.6億ドル（前年同期20.5億ドルから+40%）", "同四半期のGAAP営業利益率15.3%（前年同期比+370bp）", "2026会計年度通期のGAAP営業利益率15.4%（調整後15.8%）"]),
    "ntt_tsuzumi2": dict(
        name=["ITmedia AI＋「NTT、独自のAIモデル『tsuzumi 2』発表」", "ITmedia AI+, NTT announces tsuzumi 2"],
        date="2025-10-20", url="https://www.itmedia.co.jp/aiplus/articles/2510/20/news101.html", status="verified-secondary",
        facts=["NTTは2025年10月20日に大規模言語モデル「tsuzumi 2」を発表した", "tsuzumi 2のパラメータ数は300億（前世代tsuzumiは70億）", "NVIDIAのGPU「A100 40GB」1基で動作する"]),
    "pfn_plamo3": dict(
        name=["ITmedia AI＋「国産フルスクラッチAI『PLaMo 3.0 Prime』提供開始」", "ITmedia AI+, PFN launches PLaMo 3.0 Prime"],
        date="2026-06-22", url="https://www.itmedia.co.jp/aiplus/article/2606/22/2000000113/", status="verified-secondary",
        facts=["Preferred Networksは2026年6月22日に「PLaMo 3.0 Prime」の提供開始を発表した（フルスクラッチ開発の国産モデル）", "ReasoningモデルとNon-reasoningモデルを用意し、APIまたはオンプレミスで提供する", "コンテキスト長を3月のβ版の6万4000トークンから25万6000トークン（256k）に拡大した", "API料金（Standardプラン）は100万トークンあたり入力60円・出力250円（12万8000トークンまで）"]),
    "geniac_p4": dict(
        name=["日経クロステック「経産省の『GENIAC』第4期に16件採択」", "Nikkei xTECH, GENIAC phase 4 selects 16 projects"],
        date="2026-06-08", url="https://xtech.nikkei.com/atcl/nxt/column/18/00001/11804/", status="verified-secondary",
        facts=["GENIAC第4期で16件のプロジェクトを採択（経産省とNEDOが2026年6月4日に公表）", "第4期の採択にはSakana AI・Preferred Networks・KDDI・ABEJA・メルカリ・Sansanなど16社が含まれる"]),
    "geniac_p3": dict(
        name=["日経クロステック「鍵は軽量・業界特化、GENIAC第3期」", "Nikkei xTECH, GENIAC phase 3"],
        date="2025-07-30", url="https://xtech.nikkei.com/atcl/nxt/column/18/00001/10950/", status="verified-secondary",
        facts=["GENIAC第3期で24件の開発テーマを採択（2025年7月15日発表）"]),
    "wiz_close": dict(
        name=["Google「Google completes acquisition of Wiz」", "Google: Google completes acquisition of Wiz"],
        date="2026-03-11", url="https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/wiz-acquisition/", status="verified",
        facts=["Google は2026年3月11日に Wiz の買収完了を発表した"]),
    "wiz_deal": dict(
        name=["Google「Google announces agreement to acquire Wiz」", "Google: Google announces agreement to acquire Wiz"],
        date="2025-03-18", url="https://blog.google/company-news/inside-google/company-announcements/google-agreement-acquire-wiz/", status="verified",
        facts=["Google は2025年3月18日、Wiz を320億ドル（クロージング調整あり・全額現金）で買収する最終契約を発表した"]),
    "eu_aia_dates": dict(
        name=["EU AI Act 第113条（artificialintelligenceact.eu 掲載）", "EU AI Act Article 113 (artificialintelligenceact.eu)"],
        date="2024-07-12", url="https://artificialintelligenceact.eu/article/113/", status="verified-secondary",
        facts=["AI法は原則として2026年8月2日から適用される", "第I章・第II章（総則〔AIリテラシーの第4条を含む〕・禁止慣行の第5条）は2025年2月2日から適用", "第V章（汎用AIモデル）などは2025年8月2日から適用（第101条を除く）"]),
    "eu_aia_fines": dict(
        name=["EU AI Act 第99条（artificialintelligenceact.eu 掲載）", "EU AI Act Article 99 (artificialintelligenceact.eu)"],
        date="2024-07-12", url="https://artificialintelligenceact.eu/article/99/", status="verified-secondary",
        facts=["禁止慣行（第5条）違反の制裁金は最大3,500万ユーロか前年度の世界年間売上高の7%の高いほう", "その他の事業者等の義務違反は最大1,500万ユーロか世界売上高の3%の高いほう", "当局への不正確・誤解を招く情報提供は最大750万ユーロか世界売上高の1%の高いほう"]),
    "bis_h200": dict(
        name=["米連邦官報「Revision to License Review Policy for Advanced Computing Commodities」（BIS、FR Doc 2026-00789）", "Federal Register: Revision to License Review Policy for Advanced Computing Commodities (BIS)"],
        date="2026-01-15", url="https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm", status="verified",
        facts=["BIS は中国・マカオ向けの一部先端半導体の輸出許可審査を「原則不許可」から「個別審査」に改めた", "対象は TPP 21,000 未満かつ DRAM 総帯域 6,500GB/s 未満の製品で、NVIDIA H200 や AMD MI325X が例", "規則の施行日は2026年1月15日"]),
    # 2026-12-21（2回目）：ネットワークの許可を足して確かめた事実
    "cp_hbm_q3": dict(
        name=["The Korea Times「SK・サムスンのHBMシェア差が1桁に縮小」（Counterpoint Research の数字を引用）", "The Korea Times: Gap between SK, Samsung in HBM market share narrows to single digits (citing Counterpoint Research)"],
        date="2026-12-13", url="https://koreatimes.co.kr/business/tech-science/20261213/gap-between-sk-samsung-in-hbm-market-share-narrows-to-single-digits", status="verified-secondary",
        facts=["Counterpoint Research によると、2026年第3四半期の世界HBM市場（売上高ベース）のシェアは SK hynix 44%、Samsung 35%、Micron 21%", "1年前（2025年第3四半期）は SK hynix 56%、Samsung 23%で、SK hynix は12ポイント低下、Samsung は12ポイント上昇した", "Samsung の1年前のシェアは23%（12ポイント上昇して35%）", "首位と2位の差は1年前の33ポイントから9ポイントに縮まった", "Counterpoint は、2027年から各社のHBM売上に占めるHBM4の比率が2桁になると予測している"]),
    "techinsights_q3_26": dict(
        name=["TechInsights「世界クラウド市場、第3四半期に1,677億ドル・成長率55%」（Synergy Research Group）", "TechInsights: Global Cloud Market Reaches $167.7 Billion in Q3 as Growth Hits 55%"],
        date="2026-10-30", url="https://www.techinsights.com/blog/global-cloud-market-q3-2026-growth", status="verified",
        facts=["2026年第3四半期の世界のクラウドインフラサービス支出（企業支出、推計）は1,677億ドルで、前年同期比55%増（Synergy Research Group 調べ）", "市場の成長率は12四半期連続で上昇した", "2026年第3四半期のシェアは Amazon 26%で首位", "Microsoft のシェアは19%、Google は16%（両社とも Amazon より高い成長率）", "AI専用のクラウドサービスが市場全体の約3分の1を占める", "IaaS・PaaS は第3四半期に59%伸びた。IaaS・PaaS・ホステッドプライベートクラウドを含む直近12か月の売上は5,580億ドル（推計）", "米国が世界市場の44%を占める最大の市場で、主要国で最も成長率が高い"]),
    "tel_ctdev": dict(
        name=["シェアードリサーチ「東京エレクトロン（8035）」企業レポート", "Shared Research: Tokyo Electron (8035) company report"],
        date="2026-12-07", url="https://sharedresearch.jp/ja/companies/8035", status="verified-secondary",
        facts=["東京エレクトロンはコータ/デベロッパ（フォトレジストの塗布・現像装置）で世界市場シェア91%（2025年暦年、同社調べ）", "東京エレクトロンは売上高で世界第4位の半導体製造装置メーカー"]),
    "tel_euv_ctdev_ir": dict(
        name=["東京エレクトロン 統合報告書2026（英語版）", "Tokyo Electron Integrated Report 2026"],
        date="2026-09-01", url="https://www.tel.com/ir/library/ar/g4alje00000000pq-att/ir2026_all_en.pdf", status="verified",
        facts=["東京エレクトロンは EUV 露光用のコータ/デベロッパでシェア100%（同社推計）", "同社の製品群は各分野で上位の市場シェアを持つとし、シェアの数値は同社推計と注記している"]),
    "capex4_26": dict(
        name=["Tom's Hardware「Google・Microsoft・Meta・Amazon の2026年の設備投資は7,250億ドル、前年比77%増」", "Tom's Hardware: Google, Microsoft, Meta, and Amazon capex spending to hit $725 billion in 2026, up 77% from last year"],
        date="2026-04-30", url="https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion", status="verified-secondary",
        facts=["Google・Amazon・Microsoft・Meta の2026年の設備投資計画は合計7,250億ドルで、前年（過去最高の4,100億ドル）から77%増（第1四半期決算を Financial Times が集計）", "Microsoft は2026暦年の設備投資を1,900億ドルとした（アナリスト予想平均1,520億ドル）。うち250億ドルはメモリ等の部品価格上昇による", "Meta は通期見通しを100億ドル引き上げ、1,450億ドルを上回る幅とした", "Alphabet は設備投資見通しを50億ドル引き上げ、最大1,900億ドルとした"]),
    "ntt_ai_orders": dict(
        name=["NTT「2025年度 第3四半期決算について」（決算説明資料）", "NTT, Inc.: FY2025 Q3 Financial Results presentation"],
        date="2026-02-05", url="https://www.group.ntt/jp/newsrelease/2026/02/05/pdf/260205aa.pdf", status="verified",
        facts=["NTT グループ全体の AI ビジネスの受注額は、2025年度第3四半期まで（2025年4〜12月）で1,478億円", "NTT は純国産 LLM tsuzumi の開発・提供に加え、グローバルの主要 LLM にも対応した AI 導入支援を進めている"]),
    "fujitsu_uvance": dict(
        name=["富士通「2025年度 決算概要」（2026年4月28日、東証適時開示）", "Fujitsu: FY2025 Financial Results Summary (TSE disclosure, April 28, 2026)"],
        date="2026-04-28", url="https://www2.jpx.co.jp/disc/67020/140120260428512997.pdf", status="verified",
        facts=["富士通の Uvance の売上収益は2025年度で7,093億円、前年比+47%（2024年度は4,828億円、増加率46.9%）", "2025年度のサービスソリューションの売上収益は2兆3,469億円（前年比+4.5%）", "2025年度のモダナイゼーションの売上収益は2,497億円（前年比+24%）"]),
    "rapidus_reuters": dict(
        name=["Reuters「日本のラピダス、一部の先端半導体の生産開始を延期」（The Star 掲載の配信記事）", "Reuters: Japan's Rapidus delays production start for some cutting-edge chips (as carried by The Star)"],
        date="2026-12-03", url="https://www.thestar.com.my/tech/tech-news/2026/12/03/japan039s-rapidus-delays-production-start-for-some-cutting-edge-chips", status="verified-secondary",
        facts=["ラピダスは2026年12月3日、一部の先端半導体の量産開始を2029年3月期（2028年度）以降に延期したと発表した。AIの進歩で顧客がより高い仕様を求めるようになったため", "すべての顧客要件を満たすプロセスデザインキットを目指していたが、段階的な生産計画に切り替えた。一部の品目は2028年3月期に生産し、他はさらに時間がかかる（広報担当者）", "ラピダスは2022年設立で、150億ドルの政府支援を受けているが、商業生産はまだ始めていない。北海道で2ナノの半導体の生産を目指す"]),
    "jp_ai_law_cao": dict(
        name=["内閣府 New Wave「AI法 全面施行 －次なるフェーズへ－」ほか内閣府 AI 戦略のページ", "Cabinet Office of Japan: AI Act fully in force – toward the next phase (and related CAO AI strategy pages)"],
        date="2025-10-03", url="https://www.cao.go.jp/press/new_wave/20251003.html", status="verified",
        facts=["AI法（人工知能関連技術の研究開発及び活用の推進に関する法律）は令和7年（2025年）6月4日に公布・一部施行された", "AI法は2025年9月1日に、AI戦略本部の設置に係る規定等も含めて全面施行された", "AI法は令和7年法律第53号で、第19条に基づき2025年9月1日に内閣総理大臣を本部長とする人工知能戦略本部が内閣に設置された（内閣府科学技術・イノベーション 2025年9月1日のお知らせ）", "AI戦略本部の初会合は2025年9月12日に開かれた", "人工知能基本計画（最初の版）は令和7年（2025年）12月23日に閣議決定された（内閣府「人工知能基本計画」ページ）", "人工知能基本計画は令和8年（2026年）7月14日に改めて閣議決定され、2025年12月23日の版は「過去の人工知能基本計画」とされている", "AI指針（人工知能関連技術の研究開発及び活用の適正性確保に関する指針）は令和7年（2025年）12月19日に人工知能戦略本部が決定した（閣議決定ではなく本部決定）"]),
    "gartner26_seg": dict(
        name=["IT Leaders「2026年の世界AI支出は前年比49.5％増、AIインフラやAIエージェントへの投資が加速─ガートナー」（Gartner 2026年9月16日発表の表を転載）", "IT Leaders (Impress): Gartner worldwide AI spending forecast, Sep 2026 (reproduces Gartner's segment table)"],
        date="2026-09-18", url="https://it.impress.co.jp/articles/-/29814", status="verified-secondary",
        facts=["Gartner は2026年9月16日、2026年の世界AI支出を2兆6,705億ドル（前年比49.5%増）と予測した（1月予測2兆5,200億ドル、5月予測2兆5,900億ドルから上方修正）", "AIインフラ（AI向けIaaS・サーバー・ネットワーク・半導体・デバイス）は2026年1兆4,844億ドルで総額の過半（2025年9,819億ドル→約51%増は表からの算出、2027年1兆9,777億ドル）", "AIサイバーセキュリティは2025年259.2億ドル→2026年513.5億ドル→2027年860.0億ドル（2026年は約1.98倍＝約98%増、表からの算出）", "AIデータは2025年8.26億ドル→2026年31.26億ドル→2027年64.8億ドル（2026年は約278%増、表からの算出）", "生成AIモデルの2026年成長率予測は117%（5月時点110%から引き上げ）。金額は2025年130.2億ドル→2026年282.7億ドル→2027年516.2億ドル", "AIエージェント・アシスタントは2025年164.8億ドル→2026年292.2億ドル→2027年654.7億ドル（2026年は約77%増、表からの算出）", "AIソフトウェアは2025年2,881.7億ドル→2026年4,616.4億ドル→2027年6,563.5億ドル（2026年は約60%増、表からの算出）", "AIサービスは2025年4,340.5億ドル→2026年5,764.8億ドル→2027年7,456.6億ドル（2026年は約33%増、表からの算出）", "データサイエンス・機械学習向けAI基盤は2025年194.1億ドル→2026年264.4億ドル→2027年355.5億ドル（2026年は約36%増、表からの算出）", "AIアプリケーション開発基盤の2026年成長率予測は39%（5月時点28%から引き上げ）。金額は2025年68.9億ドル→2026年95.4億ドル→2027年124.8億ドル"]),
    "ai_pc26": dict(
        name=["ITPro「…PC sales are set to drop by 10% in 2026 as enterprises stretch out device lifetimes」（Gartner 2026年2月26日予測の報道）", "ITPro: Gartner memory-cost forecast coverage (Feb 2026)"],
        date="2026-02-27", url="https://www.itpro.com/hardware/this-is-the-lowest-level-of-device-shipments-witnessed-in-over-a-decade-memory-cost-increases-have-reached-a-critical-level-pc-sales-are-set-to-drop-by-10-percent-in-2026-as-enterprises-stretch-out-device-lifetimes", status="verified-secondary",
        facts=["Gartner（2026年2月26日の予測）は、AI PCの価格上昇により、AI PCの市場浸透率50%到達が2028年にずれ込むとした"]),
    "pc_mem26": dict(
        name=["Tom's Hardware「2026 will bring sharpest PC declines in over a decade — PC shipments to fall 10.4%」", "Tom's Hardware: 2026 will bring sharpest PC declines in over a decade"],
        date="2026-03-03", url="https://www.tomshardware.com/tech-industry/2026-will-bring-sharpest-pc-declines-in-over-a-decade", status="verified-secondary",
        facts=["Gartner（2026年2月26日）によると、PCの部材コスト（BOM）に占めるメモリの比率は2025年の16%から2026年に23%へ上がる", "同予測では、DRAMとSSDを合わせた価格が2026年末までに130%上昇するとした", "同予測では、2026年の世界PC出荷は前年比10.4%減、スマートフォン出荷は8.4%減", "同予測では、PC価格は前年比17%上昇"]),
    "lenovo_4q25": dict(
        name=["DQ India「Global PC shipments rise 9.3% in Q4 and 9.1% in 2025…: Gartner」（Gartner 2026年1月の速報表を転載）", "DQ India: Global PC shipments rise 9.3% in Q4 and 9.1% in 2025 (Gartner preliminary tables)"],
        date="2026-01-21", url="https://www.dqindia.com/news/global-pc-shipments-rise-93-in-q4-and-91-in-2025-on-higher-demand-windows-11-upgrade-gartner-11017724", status="verified-secondary",
        facts=["Gartner の速報値で、2025年第4四半期の Lenovo のPC出荷は1,943.7万台、シェア27.2%（前年同期26.0%）で首位", "同じく速報値で、2025年通年の Lenovo のPC出荷は7,356.7万台、シェア27.2%（2024年25.3%）", "2025年第4四半期の世界PC出荷は7,150万台で前年同期比9.3%増、2025年通年は2.7億台超で9.1%増（Gartner 速報）"]),
    "mck_soa25": dict(
        name=["IDM「McKinsey: Few Organisations Fully Scaling AI Despite Uptake」（McKinsey『The state of AI in 2025』の報道）", "IDM: McKinsey: Few Organisations Fully Scaling AI Despite Uptake"],
        date="2025-11-06", url="https://idm.net.au/node/15415", status="verified-secondary",
        facts=["McKinsey『The state of AI in 2025』では、回答者の88%が少なくとも1つの業務機能でAIを定常的に使っている（2024年は78%）", "AIハイパフォーマー（AIによるEBIT影響が5%以上かつ『大きな価値』と回答）は回答者の約6%", "回答者の62%が少なくともAIエージェントを試しており、23%は社内のどこかでエージェントの規模拡大（スケーリング）に入っている", "調査は2025年6月25日〜7月29日、105か国の1,993人が回答"]),
    "mck_compute": dict(
        name=["CorCom（Corriere Comunicazioni）「AI e investimenti nei data center: 7 trilioni di dollari entro il 2030 secondo McKinsey」（McKinsey『The cost of compute』の報道）", "Corriere Comunicazioni: coverage of McKinsey 'The cost of compute: A $7 trillion race to scale data centers'"],
        date="2025-05-30", url="https://www.corrierecomunicazioni.it/?p=321016", status="verified-secondary",
        facts=["McKinsey は、AI向けデータセンターに2030年までに5.2兆ドルの投資が必要と試算（基準シナリオ）。別に従来IT向けに1.5兆ドル", "シナリオ幅は、需要加速で追加205GW・7.9兆ドル、抑制で78GW・3.7兆ドル（基準は5.2兆ドル）", "5.2兆ドルのうち builders（土地・資材・用地開発）は約8,000億ドル（約15%、算出）", "energizers（発電・送電、冷却・電気設備）は約1.3兆ドル（約25%、算出）", "technology developers（チップ・計算ハードウェア）は3.1兆ドル超（約60%、算出）", "モデルやソフト基盤をつくる AI architects は、計算能力だけの支出を切り分けにくいため試算に含めていない"]),
    "aisec_ma_pan": dict(
        name=["Palo Alto Networks「Palo Alto Networks Announces Intent to Acquire Protect AI…」", "Palo Alto Networks press release: Intent to Acquire Protect AI"],
        date="2025-04-28", url="https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-announces-intent-to-acquire-protect-ai--a-game-changing-security-for-ai-company", status="verified",
        facts=["Palo Alto Networks は2025年4月28日、AI/MLのセキュリティ企業 Protect AI を買収する最終合意を発表した", "買収は同社の2026会計年度第1四半期までに完了する見込みとした（発表時点）"]),
    "aisec_ma_cp": dict(
        name=["Check Point「Check Point Acquires Lakera to Deliver End-to-End AI Security for Enterprises」", "Check Point press release: Check Point Acquires Lakera"],
        date="2025-09-16", url="https://www.checkpoint.com/press-releases/check-point-acquires-lakera-to-deliver-end-to-end-ai-security-for-enterprises/", status="verified",
        facts=["Check Point は2025年9月16日、エージェント型AI向けセキュリティの Lakera を買収する合意を発表した", "取引は2025年第4四半期に完了する見込みとした（発表時点）"]),
    "aisec_ma_s1": dict(
        name=["SiliconANGLE「SentinelOne acquires AI security startup Prompt Security」", "SiliconANGLE: SentinelOne acquires AI security startup Prompt Security"],
        date="2025-08-05", url="https://siliconangle.com/2025/08/05/sentinelone-acquires-ai-security-startup-prompt-security/", status="verified-secondary",
        facts=["SentinelOne は2025年8月5日、生成AI利用のセキュリティを担う Prompt Security の買収計画を発表した", "金額は非開示。Globes は評価額を2.5億〜3億ドルと報道（報道値）"]),
    "aisec_ma_cs": dict(
        name=["CrowdStrike「CrowdStrike to Acquire Pangea to Secure Every Layer of Enterprise AI」", "CrowdStrike press release: CrowdStrike to Acquire Pangea"],
        date="2025-09-16", url="https://www.crowdstrike.com/en-us/press-releases/crowdstrike-to-acquire-pangea-to-secure-every-layer-of-enterprise-ai/", status="verified",
        facts=["CrowdStrike は2025年9月16日（Fal.Con 2025）、AIセキュリティの Pangea を買収する最終合意を発表した", "買収で Falcon プラットフォームに AI Detection and Response（AIDR）を加えるとした"]),
    "aisec_ma_f5": dict(
        name=["F5「F5 to acquire CalypsoAI to bring advanced AI guardrails to large enterprises」", "F5 press release: F5 to acquire CalypsoAI"],
        date="2025-09-11", url="https://www.f5.com/company/news/press-releases/f5-to-acquire-calypsoai-to-bring-advanced-ai-guardrails-to-large-enterprises", status="verified",
        facts=["F5 は2025年9月11日、企業向けAIセキュリティの CalypsoAI（ダブリン）を買収すると発表した", "買収対価は1.8億ドルで、主に現金でまかなう", "F5 の2025会計年度第4四半期（2025年9月30日まで）に完了する見込みとした（発表時点）"]),
}

# 300問化で一次資料の本文から追加で確かめた事実（2026-12-02）
EXTRA_FACTS = {"sequoia24": ["データセンターの総所有コストのうちGPUは半分で、残り半分は電力・建物・非常用発電機など", "GPUは総所有コストの半分で、残りは電力・建屋・非常用発電機など", "GPU計算は時間単位で計るコモディティ化が進み、価格決定力が弱い", "次世代チップの登場で旧世代の償却が早まり、H100の3〜4年後の価値は過大評価されている", "GPU計算の価格下落は長期の革新と新興企業に良く、過剰投資の害は主に投資家に及ぶ"], "nv_q3fy27": ["第4四半期（2027年度）の粗利率見通しはGAAP・非GAAPとも71.0〜72.0%", "Vera Rubin NVL72は同社史上最速の製品の立ち上がり", "第4四半期の見通しは、中国向けデータセンター計算の売上を前提にしていない", "DSX PODは、パートナーがモジュール式コンテナ内で組み上げ検証して納めるAIファクトリーの参照設計", "オーストラリアで2027年までに最大2ギガワットのDSX AIファクトリー構築を計画"], "nv_fy26": ["第4四半期（2026年1月25日終了）のGAAP粗利率75.0%", "2026年度の通期GAAP粗利率は71.1%で、2025年度の75.0%から3.9ポイント低下", "CoreWeaveとは2030年までに5ギガワット超のAIファクトリーの構築を加速", "Rubinプラットフォームは、Blackwellと比べて推論のトークン費用を最大10分の1に下げるとした", "2026年度通期のデータセンター売上は1,937億ドル"], "a16z23": ["モデル学習の費用の大半はAWS・GCP・Azureの3大クラウドに支払われる（Oracleなどが追い上げ）", "アプリ企業の粗利率が低めになる主因はモデル推論のコスト", "モデルをサービスとして使えば、少人数で素早く試せ、提供者を替えられる。自前学習は守りやすいが資本が重く機動力が落ちる"], "menlo26": ["企業のコード活動は前年比5倍。Lovable単独で月+3,200万リポジトリ（GitHub全体は+2,400万）", "平均と中央値の差は、少数のパワーユーザーが支出の大半を占めて急伸したことによる", "AI支出の増分の55%は新規予算、22%がソフトウェア予算（うち13%は既存大手のAI化、9%がAIネイティブへ移行）", "フロンティア各社が小型モデルを80%以上値下げしても、小型の閉じたモデルのトークン・シェアは29%から13%に低下（オープンモデルが仕事を奪った）", "オープンソースのトークン量は閉じたモデルより速く伸び、多くはFireworksやModalなどの推論クラウドで動く", "コーディングで新興企業が既存のGitHub Copilotに勝ったのは、モデルの進歩を製品へ素早く変える開発速度による", "医療は垂直型で首位を保ち、診療の場の臨床ツールが成長を牽引した"], "iconiq26": ["AI製品の売上比率：2025年32%→2026年見通し42%→2027年見通し約53%", "品質保証は事後対応が中心：ユーザーの指摘67%・モデル監視63%、先回りの敵対的テスト21%", "データ保護のガードレールはほぼ普及する一方、プロンプトインジェクション検知は44%、データ流出防止は38%", "AI製品の1回あたりの採算が改善した要因は、推論コストの管理、モデルのルーティング改善、売上増によるコスト効率", "従量課金は35%→42%、成果連動は18%→23%（半年）。平均1.7の価格モデルを組み合わせる", "エージェント連鎖では、1回10セントで見積もった業務が、再試行と自己修正で1.5ドルを超えた例がある", "社内生産性向けAI支出は対売上比で2025年11%→2026年16%→2027年19%へ向かい、多くの企業が実際の費用を過小に見積もっている", "トークン数は成功の指標として不適切（行動を歪める）。コストセンターへの配賦やサイクルタイムが代わりになる"], "ms_ai": ["コード実行と閲覧のツールにはサンドボックス化と外部への通信の制御を適用する", "エージェントは人が各ステップを承認せずに動き、リクエスト・レスポンス型のAIには無い責任が生じる"], "nist_rmf": ["AI RMFは任意利用を前提とした枠組み"], "epoch26": ["Epoch AIは粗利益の原価を推論の計算費のみ（約40億ドル）とし、収益分配は除いた", "GPT-5の直前4か月の研究開発費（約50億ドル）が、4か月の稼働期間の粗利益（約20億ドル）を上回った", "最先端モデルは急速に陳腐化する設備のようなもので、競合や後継に置き換えられる前に価値を回収する必要がある", "販売・マーケティング費は売上より緩やかにしか増えないので、成長中の企業では粗利率が長期の採算のより良い目安になる"]}
for _k, _v in EXTRA_FACTS.items():
    SOURCES[_k]["facts"] = SOURCES[_k]["facts"] + _v
