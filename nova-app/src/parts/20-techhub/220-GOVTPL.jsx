// @@nova-part 20-techhub/220-GOVTPL.jsx
const GOVLC = {"risks":[{"t":["コネクタ経由のデータ持ち出し：Copilot Studio のエージェントは、外部の非Microsoftサービスや SNS を含む多数のデータソース・サービスにつながり得る。公式は、メーカーによる悪意ある／意図しない流出から組織データを守るため、データポリシーでコネクタを分類・制御するよう示している。","Data exfiltration via connectors: agents can connect to many data sources and services, including external non-Microsoft services and even social networks. Microsoft points to classifying and controlling connectors in data policies to protect organizational data from malicious or unintentional exfiltration by makers."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention","name":"Configure data policies for agents"}},{"t":["認証なしの公開：メーカーは『認証なし』を選べ、リンクを知る誰でも対話できるようになる（自動セキュリティスキャンのページ）。保護ステータスの説明では、公開状態の自律型エージェントは機微データを攻撃者や権限のない人に露出させるおそれがあり、その場合は脅威ベクタの可能性として状態に表れる。","Unauthenticated agents: makers can choose 'No authentication', letting anyone with the link interact (security-scan page). The protection-status page warns that a public autonomous agent might expose sensitive data to attackers or unauthorized people, and the status then reflects a possible threat vector."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-agent-runtime-view","name":"Agent runtime protection status"}},{"t":["自律実行のトリガー：イベントトリガーは他システムのイベントに自動で反応する（生成オーケストレーションを有効にしたエージェントのみ）。認証は作成者の資格情報に限られるため、公開すると利用者が本来権限のないデータ・システムにエージェント経由で届くおそれがあり、公開前に警告が出る。トリガーの有効化は課金の計算にも影響し得る。データポリシーで『Microsoft Copilot Studio』コネクタをブロックすればトリガーの追加を止められる（データポリシーのページ）。","Autonomous triggers: event triggers react automatically to events in other systems (only for agents with generative orchestration). They authenticate only with the author's credentials, so users of a published agent might reach data and systems they shouldn't; a warning is shown before publishing. Enabling triggers can affect billing. Blocking the 'Microsoft Copilot Studio' connector in a data policy stops makers from adding triggers (data-policy page)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event","name":"Add an event trigger"}},{"t":["共有範囲の広がり：エージェントは既定では誰にも共有されないが、メーカーは組織の全員に共有できる。自動セキュリティスキャンはこの変更を公開前にメーカーへ警告する（ページの記述は警告で、公開を止めるとはしていない）。共有範囲を制限するのは管理側の共有ルール（管理対象環境が前提）。","Sharing scope creep: agents are shared with no one by default, but makers can share them with everyone in the organization. The automatic security scan warns makers before publishing (the page describes a warning, not a block); limiting the scope is done with admin sharing rules (managed environments required)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-scan","name":"Automatic security scan in Copilot Studio"}},{"t":["所有者不在（孤立）エージェント：作成者が退職・異動すると、設定やコンプライアンス要件を管理する責任者がいなくなり、業務の中断やセキュリティリスクにつながり得る。","Orphaned agents: when the original owner leaves or changes roles, there may be no one responsible for the agent's settings and compliance requirements, which can disrupt business processes and create security risks."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-api-reassign-ownership-orphaned-agent","name":"Reassign ownership of orphaned agents with the Power Platform API"}},{"t":["知識源の過剰共有：公式FAQは、応答は話しかけている人とその権限に応じて調整され、機密ラベルで過剰共有を防げる（SharePoint 知識源には DLP のエンドポイントフィルタリングも使える）とする。応答が元データの権限・ラベルに依存する以上、元データ側の権限設計とラベル付けが統制の前提になる（判断）。","Knowledge-source oversharing: the FAQ says responses are tailored to who is asking and their permissions, and that sensitivity labels help prevent oversharing (DLP endpoint filtering also works for SharePoint knowledge sources). Because answers depend on the source permissions and labels, sound permissions and labeling of the underlying data are a precondition (judgment)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-faq","name":"Security FAQs for Copilot Studio"}},{"t":["費用の膨張：Microsoft Copilot ハーネス（旧 GitHub Copilot ハーネス）のエージェントは、公開前の作成・プレビュー・評価の段階から Copilot クレジットを消費し、本番公開しない探索用の環境でも消費が生じ得る。このため公式ガイドは、公開済みエージェントだけでなく環境を単位に初日から統制するよう勧める（環境の容量統制は Copilot Studio の全ワークロードに及ぶ）。","Cost growth: agents powered by the Microsoft Copilot harness (formerly the GitHub Copilot harness) consume Copilot Credits while makers build, preview and evaluate them, and an exploration environment can incur consumption even if nothing is published. The guidance therefore says to govern at the environment level from day one, not just the published agent (environment capacity controls apply to all Copilot Studio workloads)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/govern-credit-consumption","name":"Govern Copilot Credit consumption for agents powered by the Microsoft Copilot harness"}},{"t":["作成自体は止められない：FAQ は、Copilot Studio のエージェント作成は無効化できず、データポリシーで誰もそのエージェントと対話できないようにするのが推奨だとする。『作らせない』ではなく『作っても公開・利用させない』前提で設計する（判断）。","Creation cannot be disabled: the FAQ says agent creation can't be disabled and recommends using data policies so no one can chat with such agents. Design on the assumption that agents will be built and control whether they can be published or used (judgment)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-faq","name":"Security FAQs for Copilot Studio"}},{"t":["テナント分離は非対応：FAQ は、Copilot Studio はテナント分離をサポートしないとする。Power Platform の既定（テナント分離オフ）では、適切な Entra の資格情報があればテナント間の接続が成立する。テナント境界を越える接続は、データポリシーなど他の統制で補う前提で設計する（判断）。","No tenant isolation: the FAQ says Copilot Studio doesn't support tenant isolation. With Power Platform's default (isolation off), cross-tenant connections are established when the user presents appropriate Entra credentials. Plan to cover cross-tenant connections with other controls such as data policies (judgment)."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-faq","name":"Security FAQs for Copilot Studio"}}],"steps":[{"name":["1. 要件の把握","Capture governance requirements"],"points":[["IT・セキュリティ・コンプライアンス・法務を最初から巻き込み、データ所在地・保持・プライバシーの方針を文書化する。","Involve IT, security, compliance and legal from the outset; document data residency, retention and privacy policies."],["適用される規制（例：GDPR、HIPAA）と、データ・会話トランスクリプトの保持要件を文書化する。","Document applicable regulations (e.g., GDPR, HIPAA) and data and transcript retention requirements."],["エージェントが扱う業務シナリオと、必要なシステム・データ連携を特定する。","Identify the business scenarios the agent handles and the systems and data integration it needs."],["使う知識源・データソース（SharePoint、Teams、Dataverse 等）を文書化し、機微度を分類して漏えいリスクを評価する。ブロックするコネクタ・データソースとマスキング要件を決め、エージェント自身の一般知識の利用を許すかも明記する。","Document knowledge and data sources (SharePoint, Teams, Dataverse, etc.), classify sensitivity and assess leakage risk; decide which connectors and sources to block, masking requirements, and whether agents may use their own general knowledge."],["命名規則（エージェント・ソリューション）、会話開始時の免責・注意文のテンプレート、全エージェント共通の必須コンポーネントを決める。","Set naming conventions for agents and solutions, a disclaimer template for the conversation start, and mandatory shared components."],["ライセンスと予算：保有ライセンスを棚卸しし、プレミアム機能（Managed Environments 等）・プレミアムコネクタ・生成AIの費用、従量課金か容量ライセンスか、環境単位の Copilot クレジット容量の割当を決める（2025年9月1日に課金単位がメッセージから Copilot クレジットに変わった）。","Licensing and budget: review current entitlements; plan costs of premium features (e.g., Managed Environments), premium connectors and generative AI; choose pay-as-you-go or capacity licensing; allocate Copilot Credits capacity per environment (the billing unit changed from messages to Copilot Credits on 1 Sep 2025)."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase1","name":"Capture governance requirements"}},{"name":["2. ゾーン分けした環境戦略","Implement a zoned governance strategy"],"points":[["Copilot Studio のエージェントは必ず Power Platform の環境内で作成・管理される。環境が、データの置き場所、作成・編集できる人、許可するコネクタ、開発・テスト・本番の分離を決める。","Copilot Studio agents are always created and managed in Power Platform environments, which determine where data lives, who can build or edit, which connectors are allowed and how dev, test and prod are isolated."],["ゾーン1（市民開発）：誰でも、自分がアクセスできる内容をもとに個人・チーム用のエージェントを作る（読み取り専用・非公開。作成ツールは Microsoft Copilot の Agent Builder と SharePoint エージェント）。保護＝Microsoft 365 と Power Platform のコネクタのみ、利用者の文脈でのみ実行。統制＝開発者環境、環境ルーティングで作成者に隔離、共有は無効。監視＝PPAC の Copilot 領域で利用状況を確認。","Zone 1 (citizen development): anyone builds personal or team agents on content they can already access (read-only, private; Agent Builder in Microsoft Copilot and SharePoint agents). Secure: only Microsoft 365 and Power Platform connectors, user context only. Govern: Developer environments, environment routing, sharing disabled. Monitor: Copilot area in PPAC."],["ゾーン2（パートナー開発）：IT が承認した訓練済みのメーカーが、コーチの支援と監督のもとで他チーム・部門向けに作る（Copilot Studio）。保護＝ゾーン別の高度なコネクタポリシー、承認済みデータソースの共有、環境グループとルールで拡大。統制＝管理者承認による環境の払い出し、ロールと共有ポリシーの限定、版管理用の ALM パイプライン、公開には IT 管理者の承認。","Zone 2 (partnered development): IT-approved, trained makers build for other teams with a coach's oversight (Copilot Studio). Secure: zone-specific advanced connector policies, approved data sources, environment groups and rules. Govern: admin-approved provisioning, scoped roles and sharing, ALM pipelines for versioning, IT-admin approval to publish."],["ゾーン3（プロ開発）：プロの開発者と IT が全社向けのミッションクリティカルなエージェントを作る（Microsoft Foundry Agent Service、Copilot Studio）。組織標準の ALM と最も強いセキュリティ統制、SLA を持ち得る。保護＝ゾーン別の高度なコネクタポリシー（PPAC と Microsoft Purview）。統制＝共有は Microsoft 管理センターの Integrated Apps で管理。","Zone 3 (professional development): pro developers and IT build mission-critical enterprise agents (Microsoft Foundry Agent Service, Copilot Studio) with standard ALM, the strongest controls and possibly SLAs. Secure: zone-specific advanced connector policies in PPAC and Purview. Govern: sharing via Integrated Apps in the Microsoft admin center."],["ゾーン2・3の監視：Microsoft 管理センター、Microsoft Purview、PPAC で利用状況とセキュリティ態勢を追う。","Monitoring for Zones 2 and 3: track usage and security posture in the Microsoft admin center, Microsoft Purview and PPAC."],["機能の許可・ブロックはテナント・環境・エージェントの各レベルで行う（例：テナント＝全環境へのデータポリシー適用と生成AIエージェントの公開可否、環境＝ポリシーの対象範囲・公開データソース（Bing 等）・ネットワーク分離、エージェント＝生成オーケストレーション等の有効化・認証方式・Webチャネルのセキュリティ）。","Allow or block features at tenant, environment and agent level (tenant: data policies across environments, publishing of generative-AI agents; environment: policy scope, public data source such as Bing, network isolation; agent: generative orchestration and related features, authentication, web channel security)."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase2","name":"Implement a zoned governance strategy"}},{"name":["3. セキュリティ","Secure your Copilot Studio projects"],"points":[["ライセンス付与、環境へのアクセス、Dataverse のセキュリティロールは、個人ではなく Entra ID グループで割り当てる。環境とデータストアに入れるのはボット作成者とジャストインタイムの管理者だけにする。","Assign licenses, environment access and Dataverse security roles through Entra ID groups; only bot authors and just-in-time admins should access environments and data stores."],["データポリシーで、プロジェクトに不要なコネクタと、不要なチャネル・設定（認証なし利用、Azure Bot Service skills 等）をブロックする。データポリシーは単一環境・環境グループ・テナント全体に適用できる。","Use data policies to block connectors, channels and settings the project doesn't need (unauthenticated use, Azure Bot Service skills, etc.); a policy can apply to one environment, an environment group or the whole tenant."],["環境の種類で強度を変える：個人開発＝厳格なデータポリシー＋厳格な Managed Environment ルール（例：認証なし不可、ほとんどのチャネル・コネクタをブロック）／専用開発＝緩めのポリシー＋厳格なルール／専用テスト・本番＝緩めのポリシーとルール（レビュー後に広く使えるようにする）。","Vary strength by environment type: personal dev = strict policies and strict managed-environment rules; dedicated dev = relaxed policies, strict rules; dedicated test and prod = relaxed policies and rules after review."],["Managed Environment の機能を使うには、エージェントを管理対象環境で作成または展開する必要がある（Copilot Studio のエージェントライセンスにはプレミアムコネクタの権利が含まれる）。","Managed-environment features require agents to be built or deployed in a managed environment; Copilot Studio agent licensing includes premium connector entitlements."],["共有ルールで、所有者・編集者が Editor／Viewer 権限を付与できるかを決め（禁止すると付与できるのは管理者だけ）、閲覧者数の上限と『個人のみ（セキュリティグループ不可）』で広い共有を避ける。","Use sharing rules to decide whether owners and editors may grant Editor or Viewer rights (if blocked, only admins can), and cap viewers and restrict sharing to individuals to avoid broad sharing."],["必要な設定だけを有効にする：テナント管理者は生成AIエージェントの公開を無効化でき、環境管理者はリージョン外へのデータ移動を伴う生成AI機能を無効化できる。内部向けエージェントは特定グループに限定し、接続は強い認証、シークレットは Azure Key Vault 等に保管し、データにはエンドユーザーの文脈（委任・代理・フィルタ）でアクセスする。","Enable only relevant settings: tenant admins can disable publishing of generative-AI agents and environment admins can disable features that move data out of region; limit internal agents to groups, require strong authentication, store secrets in e.g. Azure Key Vault, and access data in the end user's context."],["重要なユースケースでは VNet、IP ファイアウォール、継続的アクセス評価、会話トークン取得用のシークレットを検討する。開発→テスト→本番の展開は、レビューを伴うゲート付きのプロセスにする。","For critical use cases consider VNet, IP firewall, continuous access evaluation and a secret for conversation tokens; gate deployments from dev to test to prod with reviews."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase3","name":"Secure your Copilot Studio projects"}},{"name":["4. テスト","Design a testing strategy"],"points":[["テストの種類：開発時（単体）、コアシナリオ、ナレッジ、回帰、敵対的（境界例・意図不明・誤情報）、性能・負荷、セキュリティとコンプライアンス（RBAC・条件付きアクセス・機密ラベルの適用と機密データが漏れないこと）、アクセシビリティと UX。","Test types: development-time, core scenario, knowledge, regression, adversarial (edge cases, unknown intent, false information), performance and load, security and compliance (RBAC, conditional access, sensitivity labels, no leakage), accessibility and UX."],["原則：シフトレフト、機能・知識の追加に合わせてテストケースを更新、本番前に必ずステージングで検証、CI/CD に自動テストを組み込む。","Principles: shift left, update test cases as features and knowledge are added, always validate in staging before go-live, automate tests in CI/CD."],["Copilot Studio の評価（テストセット）：テキスト一致、類似度、品質（関連性・根拠性・網羅性・棄権、または期待応答との意図の類似）の3方式。テスト質問は手作業、指示・知識からの生成、過去のテスト会話から作れる。","Copilot Studio evaluations (test sets): text match, similarity and quality (relevance, groundedness, completeness, abstention, or intent similarity); questions can be written, generated or taken from past test chats."],["Copilot Agent Kit で大規模な一括テストを行う（応答一致・トピック一致・マルチターン）。","Run bulk tests with the Copilot Agent Kit (response match, topic match, multi-turn)."],["本番前のセキュリティ確認：本番環境のデータポリシー・ロール・接続の検証、Azure 側（アプリ登録・VNet・キー・エンドポイント）の確認と承認、本番の知識源・文書が本番用エージェントで正しく参照されていること。","Pre-production checks: validate data policies, roles and connections in production; review and approve app registrations, VNets, keys and endpoints in Azure; confirm production knowledge sources are referenced."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase4","name":"Design a testing strategy for your agents"}},{"name":["5. ALM（アプリケーションライフサイクル管理）","Application lifecycle management (ALM)"],"points":[["環境は最低3つ（開発・テスト・本番）。本番は production タイプ、それ以外は sandbox タイプにし、各環境は Entra セキュリティグループでアクセスを絞る。","At least three environments (dev, test, prod): prod as a production-type environment, the others as sandbox; restrict each with an Entra security group."],["ALM の黄金律：開発環境以外ではカスタマイズしない／常にソリューション内で作業／カスタムのパブリッシャーとプレフィックス／独立して展開する必要があるときだけソリューションを分ける／環境ごとに変わる設定・シークレットは環境変数／開発環境以外へはマネージドとして展開／ALM の自動化を検討。","ALM golden rules: don't customize outside dev; always work in solutions; custom publisher and prefix; separate solutions only for independent deployment; environment variables for settings and secrets; deploy as managed outside dev; consider automating ALM."],["ソリューションで運べない項目（Application Insights 設定、手動認証設定、Direct Line／Web チャネルのセキュリティ設定、展開済みチャネル、共有）は、展開後に下流環境で手作業の設定が要る。","Items that aren't solution-aware (Application Insights, manual authentication, Direct Line/web channel security, deployed channels, sharing) need post-deployment steps downstream."],["展開ツール：Azure DevOps（全社的な ALM 管理）、GitHub Actions for Power Platform（ソリューションチェッカーによる静的解析を含む）、Power Platform パイプライン（市民開発者向けで設定が簡単）。ソース管理はネイティブの Git 統合。","Deployment tools: Azure DevOps (full enterprise ALM), GitHub Actions for Power Platform (incl. Solution Checker static analysis), Power Platform Pipelines (simple, for citizen developers); native Git integration for source control."],["コンポーネントコレクション（トピック・ナレッジ・アクション・エンティティ）で再利用し、版管理とモジュール設計でチームごとに独立したリリースを可能にする。","Reuse components through component collections with version control and modular design for independent release cadences."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/alm","name":"Establish an application lifecycle management strategy"}},{"name":["6. 運用監視","Monitor operations, compliance, and capacity"],"points":[["運用監視：組み込みの分析ダッシュボードで利用状況と KPI を見る。Application Insights にメッセージ・トピック・カスタムイベントを送れる。","Operational monitoring: built-in analytics dashboard for usage and KPIs; send messages, topics and custom events to Application Insights."],["アラートとインシデント対応：Microsoft Sentinel でエージェントの活動を監視しアラートを受ける。Sentinel に Purview の監査ログを取り込み、Copilot Studio イベントのカスタム検出ルールを作る（ユーザーへの Microsoft 365 ライセンス割当が前提）。PPAC の Copilot 領域でも推奨事項とアラートを確認できる。","Alerts and incident response: Microsoft Sentinel ingesting Purview audit logs with custom detection rules for Copilot Studio events (users need assigned Microsoft 365 licenses); the Copilot area in PPAC also shows recommendations and alerts."],["監査：Copilot Studio の活動・データ変更・ユーザー操作を Microsoft Purview で追跡・監査する。","Auditing: track and audit Copilot Studio activities, data modifications and user actions in Microsoft Purview."],["会話トランスクリプトは Dataverse に保持期間30日で保存される。保持期間は延長でき、さらに長く残すなら Azure Synapse Link for Dataverse で Azure Data Lake Storage Gen2 などに書き出す。","Transcripts are kept in Dataverse with a 30-day retention period, which can be extended; for longer retention export them to e.g. Azure Data Lake Storage Gen2 via Azure Synapse Link for Dataverse."],["コンテンツモデレーションでブロックされた件数は PPAC の Copilot 領域で確認。PPAC のセキュリティページでテナント・環境・エージェントのセキュリティをまとめて見る。","View blocked-query counts in the Copilot area of PPAC; use the PPAC security page for tenant, environment and agent security."],["容量とクォータ：PPAC でメッセージ使用量・容量・関連依存（Power Automate、prompt builder 等）を監視し、超過やスロットリングを防ぐ。","Capacity and quota: monitor message usage, capacity and dependencies (Power Automate, prompt builder) in PPAC to prevent overages and throttling."]],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase5","name":"Monitor operations, compliance, and capacity"}}],"controls":[{"level":"tenant","name":["データポリシー（DLP）― Copilot Studio 向け","Data policies for Copilot Studio agents"],"what":["コネクタを Business／Non-business／Blocked に分類して制御する。設定すればブロックできるもの：認証なしの公開（『Chat without Microsoft Entra ID authentication in Copilot Studio』）、Power Platform コネクタのツール利用（接続先 MCP サーバのツールも止まる）、HTTP リクエスト（エンドポイントフィルタリングで個別の許可・拒否も可）、Azure Bot Service skills、公開チャネル（Teams+M365／Direct Line／Facebook／Omnichannel／SharePoint／WhatsApp）、イベントトリガー（『Microsoft Copilot Studio』コネクタ。認証済みアカウントでの自動評価も止まる）、Application Insights。SharePoint・公開サイトの知識源にもエンドポイントを指定できる。適用はリアルタイムで、違反があると Publish ボタンが使えなくなる。2025年初頭から全テナントで適用が有効で、エージェント単位の適用除外はできない。同じポリシー内では、異なるデータグループのコネクタ間でデータを共有できない。","Classify connectors as Business, Non-business or Blocked. When configured, a policy can block: unauthenticated chat, Power Platform connectors as tools (also MCP server tools), HTTP requests (endpoint filtering available), Azure Bot Service skills, publishing channels, event triggers (also automated evaluations with authenticated accounts) and Application Insights; endpoints can also be set for SharePoint and public-website knowledge sources. Enforced in real time; violations disable Publish. Enforcement has applied to all tenants since early 2025 and agent exemptions are no longer supported. Data can't be shared between connectors in different groups."],"where":["Power Platform 管理センター > セキュリティ > データとプライバシー > データポリシー（スコープ：全環境／複数環境／除外指定）。必要ロール：テナント管理者または環境管理者。","Power Platform admin center > Security > Data and privacy > Data policy (scope: all, multiple or excluded environments); tenant admin or Environment Admin."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention","name":"Configure data policies for agents"}},{"level":"tenant","name":["生成AIを使うエージェントの公開可否","Allow or block publishing of generative-AI agents"],"what":["テナント全体で、生成AI機能を使うエージェントの公開をオフにできる。米国外での生成AI機能に伴う地理的なデータ移動も無効化でき（FAQ では環境レベルの設定）、Microsoft Copilot に表示される会話型・AI アクションとエージェントは Microsoft 365 管理センターで統制する。注意：同ページによれば、Copilot Studio のコンテンツモデレーションは定義済みの有害カテゴリが対象で、Microsoft 365 Copilot のガバナンス・安全制御には、管理者が任意に決めた話題や倫理カテゴリで会話をブロックするテナント設定はない。","Admins can turn off publishing of agents that use generative AI for the tenant, disable cross-geography data movement for generative AI features outside the United States (an environment-level setting per the FAQ), and govern actions and agents shown in Microsoft Copilot from the Microsoft 365 admin center. Note: content moderation covers predefined harmful categories, and Microsoft 365 Copilot controls offer no tenant policy to block conversations on arbitrary admin-defined subjects."],"where":["Power Platform 管理センター（生成AIエージェントの公開をオフにする設定）／Microsoft 365 管理センター","Power Platform admin center (turn off publishing of generative-AI agents) / Microsoft 365 admin center"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-and-governance","name":"Key concepts - Copilot Studio security and governance"}},{"level":"tenant","name":["環境ルーティング（個人用の開発者環境へ誘導）","Environment routing"],"what":["メーカーが Copilot Studio／Power Apps／Power Automate（デスクトップを含む）を開いたとき、既定環境ではなく本人の開発者環境へ自動で誘導する（新規／既存メーカーを選択）。作られる環境は管理対象で、割り当てた環境グループのルールを継承する。ルールはセキュリティグループごとに複数作れ、優先順で最初に一致したものを適用（一致なし・作成失敗時は既定環境へ）。プリセット：共有は『セキュリティグループ除外・個人5人まで』、ソリューションチェッカーは Warn、利用状況インサイトは有効、ウェルカムメッセージは未設定。メーカーはその環境の管理者ロールになる。専用のデータポリシーは付かず、テナントレベルのポリシーを継承する。メーカーは他の環境へいつでも切り替えられるため、誘導であって隔離の強制ではない（判断）。プレミアムなガバナンス機能で既定はオフ、有効化できるのは Power Platform 管理者のみ。管理対象の開発者環境でアプリ・フローを実行するにはプレミアムライセンスが必要（作成・プレビューは不要）。テナントの Dataverse 容量には影響しない。","Routes makers to their own developer environment instead of the default one when they open Copilot Studio, Power Apps or Power Automate. Created environments are managed and inherit the assigned environment group's rules; multiple rules by security group, first match wins (no match or creation failure goes to the default environment). Presets: sharing limited to 5 individuals without security groups, Solution Checker = Warn, usage insights on, no welcome message. Makers get the admin role there; no dedicated data policy (tenant-level policies apply). Makers can always switch environments, so this routes rather than enforces isolation (judgment). Premium feature, off by default, Power Platform admins only; running apps or flows in a managed developer environment needs a premium license (creating and previewing doesn't). No impact on tenant Dataverse capacity."],"where":["PPAC > 管理 > テナント設定 > Environment routing（環境グループの画面の『Environment Routing』ボタンからも割当先グループを設定可）","PPAC > Manage > Tenant settings > Environment routing (the target group can also be set via the Environment Routing button on the Environment groups page)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/default-environment-routing","name":"Environment routing"}},{"level":"tenant","name":["環境グループとルール","Environment groups and rules"],"what":["管理対象環境を『フォルダ』のようにまとめ、ルールを発行して全メンバー環境に一括適用する（プレミアムなガバナンス機能）。発行されたルールは各環境で読み取り専用になり、ローカル管理者は上書きできない。強制されるのは発行済みのルールだけ。管理対象環境のみ・1環境1グループ・重複や入れ子は不可・環境ごとの例外は未サポート。グループから外すと最後の設定を保持したままロックが外れる。ルールの例：共有の制限、ウェルカムコンテンツ、ソリューションチェッカー、利用状況インサイト、バックアップ保持、生成AI設定（これらは発行済みなら、環境を追加したとき環境側の設定を上書きする）、高度なコネクタポリシー、知識源の制御。個人用の開発者環境は専用グループ（例：Personal Productivity）に入れ、環境ルーティングの割当先にするのがベストプラクティス。","Group managed environments like a folder and publish rules that apply to every member environment (premium governance feature); published rules become read-only locally and only published rules are enforced. Managed environments only, one group per environment, no overlap or nesting, no per-environment exceptions; removing an environment keeps the last settings but unlocks them. Rules include sharing limits, welcome content, solution checker, usage insights, backup retention and generative AI settings (these override local settings when an environment is added), plus advanced connector policies and knowledge-source controls. Best practice: put routed personal developer environments in a dedicated group."],"where":["PPAC > 管理 > 環境グループ > グループを選択 > Rules タブ > ルールを保存 > Publish rules（Power Platform テナント管理者）","PPAC > Manage > Environment groups > select group > Rules > save rule > Publish rules (Power Platform tenant admin)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/environment-groups","name":"Environment groups"}},{"level":"tenant","name":["Microsoft Purview の DLP（SharePoint 知識源の機密ラベル）","Microsoft Purview DLP for SharePoint-grounded agents"],"what":["知識源が SharePoint のとき、Microsoft 365 Copilot ロケーションを対象にした DLP ポリシーで、指定した機密ラベルの付いたコンテンツをエージェントが処理しないよう制限できる。対象は Teams・SharePoint・Microsoft 365 Copilot 向けに Copilot Studio で作ったエージェント（他のチャネルへの適用は出典ページで確認）。DSPM for AI、保持、eDiscovery など他の Purview 機能の対応範囲と前提条件（課金など）も出典ページで確認する。","When the knowledge source is SharePoint, a DLP policy scoped to the Microsoft 365 Copilot location can stop Copilot Studio agents built for Teams, SharePoint and Microsoft 365 Copilot from processing content with a specified sensitivity label (check the source page for other channels). Check the page for coverage and prerequisites of other Purview features such as DSPM for AI, retention and eDiscovery."],"where":["Microsoft Purview ポータル（DLP ポリシー）","Microsoft Purview portal (DLP policies)"],"src":{"url":"https://learn.microsoft.com/purview/ai-copilot-studio","name":"Use Microsoft Purview to manage data security & compliance for Microsoft Copilot Studio"}},{"level":"tenant","name":["Microsoft Agent 365（エージェントのコントロールプレーン）","Microsoft Agent 365 (agent control plane)"],"what":["Copilot Studio エージェントを観察・統制・保護する中央のコントロールプレーン（Key concepts）。導入した組織では、エージェントを Entra の ID として表し、条件付きアクセス、ロール／属性ベースのアクセス制御、アクセスガバナンスのワークフローで統制でき、Entra のネットワーク制御（送信・受信）も Agent 365 経由で適用できる（GA）。既存の Power Platform／Microsoft 365 のガバナンスに加えて使う位置づけ。ライセンス：2026年5月1日から商用向けにユーザー単位で一般提供。Microsoft 365 E7 に含まれる（エージェント管理のページ）。注意：Agent 365 を通るガバナンス・監査イベントは Customer Lockbox の対象外。","Central control plane to observe, govern and secure Copilot Studio agents (Key concepts). For organizations that onboard it, agents can be represented as Entra identities governed by Conditional Access, role- and attribute-based access control and access governance, and Entra network egress/ingress controls can be applied (GA); it complements existing Power Platform and Microsoft 365 governance. Licensing: generally available for the Commercial segment per user since May 1, 2026; included in Microsoft 365 E7. Note: Agent 365 governance and audit events are not covered by Customer Lockbox."],"where":["Microsoft 365 管理センター > Agents（Overview／Registry）、Microsoft Entra、Microsoft Purview、Microsoft Defender","Microsoft 365 admin center > Agents (Overview / Registry), Microsoft Entra, Microsoft Purview, Microsoft Defender"],"src":{"url":"https://learn.microsoft.com/microsoft-agent-365/overview","name":"Overview of Microsoft Agent 365"}},{"level":"tenant","name":["Copilot クレジットの統制（環境の容量・エージェント上限・運用手順）","Copilot Credit governance (environment capacity, agent limits, process)"],"what":["4層で統制する：テナント（購入済み容量と、割当できる人）、環境（前払いの割当・テナントの未割当容量からの引き出し・従量課金）、エージェント（月次上限・通知閾値・使用量によるハードストップ・明示的な停止）、運用（費用責任者・アラート対応・例外承認・所有者への通知）。エージェント上限は前払い／従量課金のどちらでも設定できるが環境全体の消費は抑えないため、前払い分を封じ込めるには割当量を決めてテナント容量からの引き出しをオフにする。PPAC にはテナント全体の既定のエージェント上限がないので、標準の上限は定期・自動の処理で個々に適用する。Azure の予算とアラートは通知だけで消費を止めない。割当の権限を環境管理者に与えるとテナントの全環境に及ぶため、テナント管理者に限るのが推奨。運用の型：発見→分類（探索・試作／テスト・検証／本番）→統制の確認→上限の適用→繰り返しと自動化（インベントリ API で新しい環境・エージェントを検出）。出典は Microsoft Copilot ハーネス（旧 GitHub Copilot ハーネス）のエージェント向けガイドだが、容量統制は Copilot Studio の全ワークロードに及ぶ。","Four layers: tenant (purchased capacity, who can allocate), environment (prepaid allocation, draw from tenant capacity, pay-as-you-go), agent (monthly limit, notification threshold, usage-based hard stop, explicit stop) and process (cost owner, alert triage, exceptions, owner notification). Agent limits work with prepaid or pay-as-you-go but don't cap environment totals, so contain prepaid use by allocating a fixed amount and turning off tenant draw. PPAC has no tenant-wide default agent limit, so apply standard limits by a recurring or automated process. Azure budgets alert but don't stop consumption. Allowing environment admins to allocate grants tenant-wide allocation, so keep it with tenant admins. Process: discover, classify, review controls, apply limits, repeat and automate with the inventory API. The guide targets Microsoft Copilot harness (formerly GitHub Copilot harness) agents, but capacity controls apply to all Copilot Studio workloads."],"where":["PPAC（ライセンスの容量割当、Manage Agents、消費レポートのダウンロード）、Power Platform インベントリ API、Power Platform API（allocationsV2）","PPAC (capacity allocation, Manage Agents, consumption report download), Power Platform inventory API, Power Platform API (allocationsV2)"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/govern-credit-consumption","name":"Govern Copilot Credit consumption for agents powered by the Microsoft Copilot harness"}},{"level":"environment","name":["Managed Environments（管理対象環境）― 機能群とライセンス","Managed Environments: feature suite and licensing"],"what":["大規模運用のためのプレミアムな管理機能群で、どの種類の環境でも有効化できる。含まれる機能の例：環境グループ、共有の制限、週次の利用状況インサイト、データポリシー、パイプライン、メーカー向けウェルカムコンテンツ、ソリューションチェッカー、IP ファイアウォール、IP Cookie バインディング、CMK、Lockbox、拡張バックアップ、既定の環境ルーティング、VNet サポート、マスキングルール。ライセンス：スタンドアロンの Power Apps／Power Automate／Copilot Studio／Power Pages／Dynamics 365 ライセンスに権利として含まれる（Developer Plan ではアセット実行時の権利に含まれない）。管理対象でない開発者環境は非推奨で、残すには 2026年12月15日より前に Managed Environments を有効にする必要がある（停止は同日から）。","Premium capabilities to manage Power Platform at scale, usable with any environment type. Features include environment groups, limit sharing, weekly usage insights, data policies, pipelines, maker welcome content, solution checker, IP firewall, IP cookie binding, CMK, Lockbox, extended backup, default environment routing, VNet support and masking rules. Licensing: an entitlement with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licenses (not for running assets under the Developer Plan). Unmanaged developer environments are deprecated; enable Managed Environments before December 15, 2026 to keep one."],"where":["PPAC の環境設定で有効化（手順は『Enable managed environments』）。有効化後は 管理 > 環境 > 環境を選択 > Edit Managed Environments で各機能を設定","Enable in PPAC environment settings (see 'Enable managed environments'); then Manage > Environments > select environment > Edit Managed Environments"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/managed-environment-overview","name":"Managed environments overview"}},{"level":"environment","name":["高度なコネクタポリシー（ACP）","Advanced connector policies (ACP)"],"what":["認定コネクタと MCP コネクタを許可リスト方式で制御する（既定ですべて拒否、新しいコネクタも自動でブロック）。トリガー・内部アクション・非推奨アクションまで見える。MCP はサーバ単位でブロックできる（個々のツール単位は不可）。カスタム／HTTP コネクタは未対応で従来のデータポリシーで統制し、Copilot Studio の仮想コネクタも専用ルールができるまで従来のデータポリシーで管理する。モードは Mixed（既定。従来のデータポリシーと併用し、より厳しい設定を適用）と ACP-only。メーカーの設計時の強制は Power Automate→Copilot Studio→Power Apps の順に展開中で、各ポータルでの提供がそのワークロードの GA にあたり、それまでは実行時のみの強制。保存（単一環境）／発行（環境グループ）した時点で未許可のコネクタはすべてブロックされるため、許可リストを先に精査し、まず Mixed モードで検証する。単一環境なら管理対象でない環境でも使えるが、その場合ブロック不可のコネクタはブロックできない。ルールを外しても、各環境には最後の設定が残る。","Default-deny allowlist for certified and MCP connectors (new connectors blocked automatically), with visibility of triggers, internal and deprecated actions; MCP servers can be blocked as a whole (not individual tools). Custom and HTTP connectors aren't supported yet (use classic data policies), and Copilot Studio virtual connectors stay under classic policies until dedicated rules exist. Modes: Mixed (default; most restrictive of both) and ACP-only. Design-time enforcement is rolling out to Power Automate, then Copilot Studio, then Power Apps, and marks GA per workload; until then enforcement is runtime only. Everything not allowed is blocked on save or publish, so curate the allowlist and start in Mixed mode. Single-environment ACP also works on unmanaged environments, but nonblockable connectors stay nonblockable there. Removing a rule leaves the last configuration in each environment."],"where":["PPAC > 管理 > 環境グループ > Rules > Advanced connector policies、または セキュリティ > データとプライバシー > Advanced connector policies（単一環境）","PPAC > Manage > Environment groups > Rules > Advanced connector policies, or Security > Data and privacy > Advanced connector policies (single environment)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/advanced-connector-policies","name":"Advanced connector policies"}},{"level":"environment","name":["共有の制限（Limit sharing）","Limit sharing (agents, apps, flows)"],"what":["管理対象環境で、エージェント・キャンバスアプリ・ソリューション対応クラウドフローの共有範囲を制限する。エージェントの共有ルール：Editor 権限の付与可否／Viewer 権限の付与可否（不可にするとセキュリティグループへの共有もできない）／個人のみ（セキュリティグループ不可）／1エージェントあたりの閲覧者数の上限。共有済みのユーザーには影響せず、ルールに反する状態のものは準拠するまで共有解除しかできない。反映まで最大1時間。環境グループのルールとして一括適用でき、環境ルーティングで作られる開発者環境の既定は『セキュリティグループ除外・個人5人まで』。","In managed environments, limit how broadly agents, canvas apps and solution-aware cloud flows can be shared. Agent rules: allow granting Editor, allow granting Viewer (if off, no sharing with security groups either), individuals only, and a maximum number of viewers per agent. Existing access is unaffected; non-compliant items can only be unshared until compliant; up to an hour to take effect. Deployable as an environment group rule; routed developer environments default to five individuals without security groups."],"where":["PPAC > 管理 > 環境 > 管理対象環境を選択 > Edit Managed Environments > Manage sharing（PowerShell でも設定可）","PPAC > Manage > Environments > managed environment > Edit Managed Environments > Manage sharing (PowerShell also supported)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits","name":"Limit sharing"}},{"level":"environment","name":["エージェントの知識源の制御（preview）","Knowledge sources for agents (preview)"],"what":["エージェントが参照できる知識源の種類を管理者が選ぶ：SharePoint＋OneDrive と公開 Web サイト（None／All／Custom＝URL ごとに許可・拒否を優先順で指定）、文書のアップロード（Yes／No）。環境または環境グループ単位で設定し、グループで設定すると環境側では変えられない。プレビュー（プレリリースの文書で変更の可能性あり）。Copilot Studio の FAQ によれば、データポリシーでも SharePoint・公開サイト・文書の知識源を制御でき、SharePoint 知識源には DLP のエンドポイントフィルタリングが使える。","Admins choose which knowledge-source types agents may use: SharePoint + OneDrive and public websites (None / All / Custom allow or deny per URL in priority order) and uploaded documents (Yes / No), per environment or environment group (group settings can't be changed locally). Preview (prerelease documentation, subject to change). Per the FAQ, data policies can also control these sources, with DLP endpoint filtering for SharePoint."],"where":["PPAC > セキュリティ > データとプライバシー > Knowledge sources for agents（または環境グループのルール）","PPAC > Security > Data and privacy > Knowledge sources for agents (or an environment group rule)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/knowledge-sources-for-agents-rule","name":"Configure knowledge sources for agents in the Power Platform admin center (preview)"}},{"level":"environment","name":["ソリューションチェッカーの強制","Solution checker enforcement"],"what":["管理対象環境へのソリューションのインポート時に、ベストプラクティス規則による静的解析を強制する。None（検証なし）／Warn（重大な問題があれば警告するがインポートは続行し、要約メールを送る）／Block（重大な問題があればインポートを中止し、環境は変更されない）。規則ごとに除外でき、インポートを止めるのは重大度 critical の規則だけ。メールは Power Platform 管理者、Dynamics 365 サービス管理者と週次ダイジェストの受信者に届く。管理者モードの環境では使えない。環境ルーティングで作られる開発者環境の既定は Warn。環境グループのルールとしても適用できる。","Static analysis enforced on solution import into a managed environment: None, Warn (import continues, summary email) or Block (import cancelled for highly critical issues, no changes). Rules can be excluded; only critical-severity rules block. Emails go to Power Platform and Dynamics 365 service admins and weekly-digest recipients. Not available in administration mode; routed developer environments default to Warn; available as an environment group rule."],"where":["PPAC > 管理 > 環境 > 管理対象環境 > Edit Managed Environments > Solution checker enforcement（PowerShell・環境グループのルールでも可）","PPAC > Manage > Environments > managed environment > Edit Managed Environments > Solution checker enforcement (PowerShell or environment group rule also possible)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/managed-environment-solution-checker","name":"Solution checker enforcement in managed environments"}},{"level":"environment","name":["IP ファイアウォール（Dataverse へのアクセス元 IP の制限）","IP firewall"],"what":["Dataverse へのアクセスを許可した IP 範囲に限り、要求ごとにリアルタイムで評価する。内部不正によるデータ持ち出しやトークン再利用攻撃の緩和を想定。許可リストは CIDR 形式で最大200範囲。既定では無効。監査専用モード（有効化時の既定）を少なくとも1週間使い、ログを確認してから強制へ切り替えることを推奨。環境または環境グループ単位で設定。強制されるのは管理対象環境だけで、さらに強制する環境のユーザーに Microsoft 365／Office 365 A5/E5/G5 などの対象サブスクリプションが必要。","Restricts Dataverse access to allowed IP ranges, evaluated in real time, to mitigate insider exfiltration and token replay; up to 200 CIDR ranges. Off by default; use audit-only mode (the default when set up) for at least a week and review logs before enforcing. Per environment or environment group. Enforced only on managed environments, and users in enforced environments need a qualifying subscription such as Microsoft 365 or Office 365 A5/E5/G5."],"where":["PPAC > セキュリティ > ID とアクセス > IP firewall（環境グループ単位も可）","PPAC > Security > Identity and access > IP firewall (environment or environment group)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/ip-firewall","name":"IP firewall in Power Platform environments"}},{"level":"environment","name":["仮想ネットワーク（VNet）サポート","Azure VNet support for Power Platform"],"what":["Azure のサブネット委任により、Power Platform からの送信呼び出し（Dataverse プラグイン、SQL Server・Azure Key Vault・Blob Storage・カスタムコネクタなど対応コネクタ、Copilot Studio の AI search 知識源を含む）を自社の仮想ネットワーク経由にし、内部リソースをインターネットに公開せずに使う。対応環境は Production／Default／Sandbox／Developer（Trial と Dataverse for Teams は不可）。Azure サブスクリプションの関連付けが必要。有効にすると公開リソースへの呼び出しが失敗し始めるため、事前にプラグインとコネクタの URL・接続を見直す。Managed Environments の機能として挙げられている。","Azure subnet delegation routes outbound calls (Dataverse plugins and supported connectors such as SQL Server, Azure Key Vault, Blob Storage, custom connectors and the AI search knowledge source) through your virtual network, so internal resources aren't exposed to the internet. Supported in Production, Default, Sandbox and Developer environments (not Trial or Dataverse for Teams); requires an Azure subscription linked to the tenant. Calls to public resources start to break, so review plugin and connector URLs first. Listed as a managed-environment feature."],"where":["Azure（仮想ネットワーク・委任サブネット・Power Platform のエンタープライズポリシー）と対象環境の関連付け","Azure virtual network, delegated subnet and Power Platform enterprise policy linked to the environment"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/vnet-support-overview","name":"Microsoft Azure VNet support overview"}},{"level":"environment","name":["顧客管理キー（CMK）による暗号化","Customer-managed encryption key (CMK)"],"what":["Dataverse 環境に紐づくデータベース暗号化キーを自社で管理できる。Copilot Studio の FAQ によれば、Copilot Studio 環境で有効にすると Copilot Studio のデータがすべて顧客のキーで暗号化され、キーの更新や CMK の無効化もできる。Managed Environments の機能一覧に含まれる。キーを取り消した・失ったときの影響、ユーザー側のライセンス条件、適用中の環境の扱いなどの前提は、適用前に出典ページで確認する。","Self-manage the database encryption key associated with a Dataverse environment. Per the Copilot Studio FAQ, turning CMK on for a Copilot Studio environment encrypts all Copilot Studio data with the customer's key, and keys can be cycled or CMK turned off. Listed among managed-environment features. Check the source page before applying for the impact of revoking or losing a key, user licensing conditions and environment behavior during encryption."],"where":["Power Platform 管理センター（キーの準備を含む手順は出典ページで確認）","Power Platform admin center (see the source page for the full procedure, including key preparation)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/customer-managed-key","name":"Manage your customer-managed encryption key"}},{"level":"maker","name":["自動セキュリティスキャン（公開前のメーカーへの警告）","Automatic security scan (warnings to makers before publishing)"],"what":["公開前に自動でスキャンし、既定の安全な設定が変更されたときにメーカーへ警告する：(1) 認証を『認証なし』にした（リンクを知る誰でも対話可）、(2) コネクタ・フローの資格情報を既定の『エンドユーザー資格情報』から『メーカー提供の資格情報』に変えた、(3) 組織の全員に共有した。ページの記述は警告で、公開を止めるとはしていない。Key concepts によれば、知識・ツール・アクションを設定している間に、データ流出などの可能性を示すリスク所見が随時更新され、公開前に直せる。","Scans automatically and warns makers before publishing when secure defaults change: No authentication (anyone with the link can interact), maker-provided instead of end-user credentials for connectors and flows, or sharing with everyone in the organization. The page describes warnings, not blocking. Per Key concepts, makers also see continuously updated risk findings while configuring knowledge, tools and actions."],"where":["Copilot Studio（メーカーの画面で自動実行）","Copilot Studio maker experience (runs automatically)"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-scan","name":"Automatic security scan in Copilot Studio"}},{"level":"maker","name":["メーカー向けウェルカムコンテンツ","Maker welcome content"],"what":["管理対象環境の機能。メーカーにプライバシーやコンプライアンス上の重要な要件を伝えるメッセージを表示できる（Key concepts）。リンク先の内容を読んで確認（acknowledge）しないと先へ進めない仕組みがある。環境グループのルールでも配布でき、環境ルーティングで作る開発者環境では既定で未設定。同意の記録方法などの詳細は出典ページで確認。","A managed-environment feature: show makers a message about important privacy and compliance requirements (Key concepts); makers must read and acknowledge the linked content before they can continue. Deployable as an environment group rule; not set by default in routed developer environments. See the source page for details such as how acknowledgement is recorded."],"where":["PPAC の管理対象環境の設定、または環境グループのルール（手順は出典ページ）","PPAC managed-environment settings or an environment group rule (see the source page)"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/welcome-content","name":"Enable maker welcome content"}},{"level":"maker","name":["作成者（メーカー）のアクセス制御","Maker access controls (licenses, environment access, security roles)"],"what":["Copilot Studio のユーザーライセンス、環境へのアクセス、Dataverse のセキュリティロールを Entra ID グループで管理する。作成者には環境の Environment Maker ロールを付与する（エージェント・サブコンポーネント・会話トランスクリプトの各テーブルへの権限はロールで異なり、System Administrator は全エージェントとトランスクリプトを読み書きできる）。トランスクリプトを読めるのは Conversation Transcript テーブルの読み取り権限を持つ人だけ。テナントレベル：ライセンスまたは従量課金の Copilot Author 設定による作成機能へのアクセス、セルフサービス試用の許可・ブロック、Copilot Studio の Teams アプリの許可・ブロック。環境レベル：セキュリティグループによるアクセス、セキュリティロールによるエージェントの作成・参照・更新・削除の制御。","Manage Copilot Studio licenses, environment access and Dataverse security roles through Entra ID groups; give authors the Environment Maker role (role permissions on agent, subcomponent and transcript tables differ; System Administrators can read and update all agents and transcripts). Only users with read access on the Conversation Transcript table can see transcripts. Tenant level: access to authoring via licenses or pay-as-you-go Copilot Author settings, self-service trials, Teams app. Environment level: security-group access and role-based create/read/update/delete on agents."],"where":["Microsoft Entra（グループ）／PPAC の環境のセキュリティロール／Copilot Author 設定（従量課金）／Teams のアプリ管理","Microsoft Entra groups / PPAC environment security roles / Copilot Author settings (pay-as-you-go) / Teams app management"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/guidance/sec-gov-phase3","name":"Secure your Copilot Studio projects"}},{"level":"agent","name":["エージェントの保護ステータス（Protection status）","Agent runtime protection status"],"what":["Copilot Studio の Agents ページで、公開済みエージェントの保護状態を Protected／Needs review／Unknown で表示する。内訳は認証・ポリシー・コンテンツモデレーションで、認証が不十分かポリシー違反があると Needs review になる（モデレーションは状態に直接影響しない）。公開済みエージェントは脅威検出が自動で有効（Active）で、プロンプト攻撃は既定でブロックされる。Security analytics で、ブロックされたメッセージ数と理由・傾向（直近7／14／30日）を確認できる。","The Agents page shows each published agent as Protected, Needs review or Unknown, broken down into authentication, policies and content moderation; inadequate authentication or policy violations give Needs review (moderation doesn't affect the status). Threat detection is automatically active on published agents and prompt attacks are blocked by default. Security analytics shows blocked messages, reasons and trends for 7, 14 or 30 days."],"where":["Copilot Studio > Agents ページ > Protection status 列 > See details（Security analytics）","Copilot Studio > Agents page > Protection status column > See details (Security analytics)"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/security-agent-runtime-view","name":"Agent runtime protection status"}},{"level":"agent","name":["非準拠エージェントの隔離（クォランティン）","Quarantine noncompliant agents"],"what":["セキュリティ・コンプライアンス上の問題がある（非準拠の）エージェントを、調査・是正の間、Power Platform API の隔離 API で隔離できる。必要な管理者ロールと API 権限、隔離中にできること、対象外のエージェント種別は出典ページで確認する。","Isolate noncompliant agents with the Power Platform quarantine APIs while investigating and remediating security and compliance issues. Check the source page for required admin roles and API permissions, what remains possible during quarantine and unsupported agent types."],"where":["Power Platform API","Power Platform API"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-api-quarantine","name":"Quarantine noncompliant agents with the Power Platform API"}},{"level":"identity","name":["Microsoft Entra Agent ID（Copilot Studio 統合）","Microsoft Entra Agent ID for Copilot Studio agents"],"what":["Copilot Studio は、新しく作る各エージェントに Microsoft Entra Agent ID を自動で作成する。開始時期、既存エージェントの扱い、オプトアウトの可否は出典ページで確認する（Security FAQ には新規エージェントにアプリ登録を作るという記述も残るため、自テナントの実態を確かめる）。Key concepts によれば、Agent 365 を導入した組織では、エージェントの ID を条件付きアクセス、ロール／属性ベースのアクセス制御、アクセスガバナンスの対象にできる。","Copilot Studio automatically creates a Microsoft Entra Agent ID for each new agent. Check the source page for timing, existing agents and opt-out (the Security FAQ still describes app registrations for new agents, so verify your tenant). Per Key concepts, organizations that onboard Agent 365 can govern these identities with Conditional Access, role- and attribute-based access control and access governance."],"where":["Microsoft Entra 管理センター（エージェント ID）／Copilot Studio のエージェント設定（確認箇所は出典ページ）","Microsoft Entra admin center (agent identities) / Copilot Studio agent settings (see the source page)"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-use-entra-agent-identities","name":"Microsoft Entra Agent IDs for Copilot Studio agents"}},{"level":"monitor","name":["Microsoft Purview の監査ログ（Copilot Studio の活動）","Microsoft Purview audit logs for Copilot Studio"],"what":["エージェントの内容や設定の変更はセキュリティと挙動に影響するため、その操作を監査しておくと障害の緩和、コンプライアンス、脅威への対応に役立つ。Microsoft Purview ポータルで Copilot Studio の監査イベントを絞り込める（Security FAQ は、誰が作ったか、共同所有者、誰が設定・変更したかの確認を例に挙げる）。Microsoft Sentinel に取り込んで検出ルールとアラートを作るには、ユーザーへの Microsoft 365 ライセンス割当が前提（運用監視ガイド）。対象イベントの一覧や前提条件は出典ページで確認。","Changes to agent content and settings affect security and behavior, so auditing them helps mitigate failures, meet compliance and address threats. Filter Copilot Studio audit events in the Microsoft Purview portal (the Security FAQ gives examples: who built an agent, co-owners, who changed it). Ingesting into Microsoft Sentinel for detection rules and alerts requires Microsoft 365 licenses assigned to users (monitoring guide). See the source page for event lists and prerequisites."],"where":["Microsoft Purview ポータル（監査イベントを絞り込み）／Microsoft Sentinel","Microsoft Purview portal (filter audit events) / Microsoft Sentinel"],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-logging-copilot-studio","name":"Audit Copilot Studio activities in Microsoft Purview"}},{"level":"monitor","name":["利用状況インサイト（週次の管理者ダイジェスト）","Usage insights (weekly admin digest)"],"what":["管理対象環境の週次メール：過去1か月に使われたアプリ数とアクティブユーザー、しばらく起動されていないアプリ・フロー（最終起動日。未起動は『None』）、人気のアプリ・フローと上位メーカー。使われていないものは所有者と相談して更新または削除するよう勧めている。受信者は Power Platform 管理者と Dynamics 365 サービス管理者（追加可）。テナントレベル分析の有効化が前提で、GCC／GCC High／DoD／中国などのソブリンクラウドでは未提供。ページの記述はアプリとフローが対象で、エージェントは明記されていない。","Weekly email for managed environments: apps used and active users, apps and flows not launched for a while (last launch date, 'None' if never), top apps and flows and top makers; recommends working with owners to update or remove unused items. Sent to Power Platform and Dynamics 365 service admins (more recipients possible). Requires tenant-level analytics; not available in sovereign clouds. The page covers apps and flows and doesn't mention agents."],"where":["PPAC > 管理 > 環境 > 管理対象環境 > Edit Managed Environments > Usage insights","PPAC > Manage > Environments > managed environment > Edit Managed Environments > Usage insights"],"src":{"url":"https://learn.microsoft.com/power-platform/admin/managed-environment-usage-insights","name":"Usage insights"}},{"level":"monitor","name":["Microsoft Defender のリアルタイム保護","Microsoft Defender real-time protection for AI agents"],"what":["エージェンティックループ全体でエージェントの活動を検査し、危険なアクションを実行前にブロックする機能とされる。どのルールで監査のみ／ブロックになるか、Copilot Studio エージェントへの対応範囲と提供状況（プレビューか）、必要な接続設定は出典ページで確認する。2026年7月1日からのライセンス変更（次項）にも注意。","Described as inspecting agent activity throughout the agentic loop and blocking risky actions before they execute. Check the source page for which rules audit or block, coverage and availability for Copilot Studio agents (including preview status) and required connection setup. Note the licensing change from July 1, 2026 (next item)."],"where":["Microsoft Defender ポータル（設定箇所は出典ページ）","Microsoft Defender portal (see the source page)"],"src":{"url":"https://learn.microsoft.com/defender-xdr/security-for-ai/ai-agent-real-time-protection","name":"Protect AI agents in real time using Microsoft Defender"}},{"level":"monitor","name":["Defender のエージェント保護機能のライセンス変更（2026-07-01）","Agent 365 license required for agent security capabilities (from 2026-07-01)"],"what":["2026年7月1日から、Microsoft Copilot Studio と Microsoft Foundry のエージェント向け『AI エージェントセキュリティ機能』には Microsoft Agent 365 ライセンスが必要（Defender のページ）。どの機能が対象か、既存の設定・ルールへの影響はテナントごとに出典ページで確認する。","From July 1, 2026, AI agent security capabilities for Microsoft Copilot Studio and Microsoft Foundry agents require a Microsoft Agent 365 license (Defender page). Check the source page for which capabilities are affected and the impact on existing settings and rules in your tenant."],"where":["Microsoft Defender ポータル／Microsoft 365 管理センター（ライセンス）","Microsoft Defender portal / Microsoft 365 admin center (licenses)"],"src":{"url":"https://learn.microsoft.com/defender-xdr/security-for-ai/transition-agent-security-to-agent-365","name":"Transition Microsoft Copilot Studio and Microsoft Foundry agent security capabilities to Microsoft Agent 365"}}],"inventory":[{"t":["Power Platform インベントリ（PPAC）で Copilot Studio のエージェントと所属環境・所有者を洗い出せ、規模が大きければインベントリ API で繰り返し照会できる（クレジット統制ガイド）。公式は使い方の一つに『退職予定者が所有するリソースを事前に見つけ、所有権を移して業務を継続させる』を挙げる。用途の分類や承認記録などの業務上の文脈はインベントリからは出ないため、環境の命名・環境グループ・自社の台帳で補う。","Power Platform inventory in PPAC finds Copilot Studio agents with their environments and owners, and the inventory API makes this repeatable at scale (credit-governance guide). One listed use is finding resources owned by departing users in advance so ownership can be transferred. Business context such as purpose and approvals doesn't come from inventory, so add it via environment naming, environment groups and your own register."],"src":{"url":"https://learn.microsoft.com/power-platform/admin/power-platform-inventory","name":"Power Platform inventory"}},{"t":["CoE スターターキットは、機能を製品側（PPAC）で提供する方針に伴い、新機能の追加や更新が行われなくなった。データポリシーのページは CoE の Power BI ダッシュボードでエージェントと環境を一覧できるとするが、Teams の旧 Copilot Studio アプリで作った従来型チャットボットは CoE では検出されない（環境内の全件は Dataverse の『List rows from selected environment』アクションを使うクラウドフローで取得できる）。新しく台帳を作るなら PPAC のインベントリを軸にするのが妥当（判断）。","The CoE Starter Kit no longer receives feature investments or updates as the capabilities move into the product (PPAC). The data-policy page says its Power BI dashboard lists agents and environments, but classic chatbots built with the legacy Teams app aren't discoverable there (a cloud flow with the Dataverse 'List rows from selected environment' action lists everything). For a new register, building on PPAC inventory is the sensible base (judgment)."],"src":{"url":"https://learn.microsoft.com/power-platform/guidance/coe/starter-kit","name":"Microsoft Power Platform Center of Excellence (CoE) Starter Kit transition to Power Platform admin center"}},{"t":["Microsoft 365 管理センターのエージェントレジストリは、Microsoft 製・パートナー製・自社製を含む組織のエージェントの一覧（エージェント管理のページ）。作成者をテナントから削除すると、その人が共有したエージェントは所有者不在になり得る。概要画面の『Agents without owners』から絞り込み、所有者を割り当てる。下書きのエージェントが見えるのは現在 Copilot Studio のものだけで、他社製エージェントのデータ収集には Agent 365 ライセンスが必要。","The agent registry in the Microsoft 365 admin center lists the organization's agents, including Microsoft-built, partner-built and custom ones (agent-management page). Shared agents can become ownerless when the creator is deleted from the organization; filter them via 'Agents without owners' on the overview and assign an owner. Draft agents are currently visible only from Copilot Studio, and data collection for third-party agents requires Agent 365 licenses."],"src":{"url":"https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview","name":"Manage agent registry in Microsoft 365 admin center"}},{"t":["所有者の退職・異動で孤立したエージェントは、Power Platform API の reassign 操作で新しい所有者へ付け替える。新所有者は環境のメーカー権限を得て、旧所有者はアクセスを失う（新所有者が Read transcript 権限を持てば既存のトランスクリプトも読める）。必要ロール：Global tenant administrator／AI administrator／Power Platform administrator／Environment administrator（Agent Builder で作ったエージェントは Environment administrator を除く3つ）。トークン取得に使うアプリ登録に CopilotStudio.AdminActions.Invoke スコープが必要で、新所有者はテナント内のユーザーであること。従来型チャットボットは非対応（405）。","Reassign orphaned agents with the Power Platform API reassign operation: the new owner gets environment maker permissions and the old owner loses access (existing transcripts are readable if the new owner has Read transcript). Requires Global tenant, AI, Power Platform or Environment administrator (not Environment administrator for Agent Builder agents), an app registration with the CopilotStudio.AdminActions.Invoke scope, and a new owner in the tenant; classic chatbots return 405."],"src":{"url":"https://learn.microsoft.com/microsoft-copilot-studio/admin-api-reassign-ownership-orphaned-agent","name":"Reassign ownership of orphaned agents with the Power Platform API"}},{"t":["Microsoft 365 管理センターのエージェント管理：ルールベースのライフサイクルポリシー（所有者不在のフラグ付け、リスクのあるエージェントのブロックなど）を自動で適用できるとされる。概要の『Top actions』に承認待ちの要求、所有者不在、リスクのある（Entra・Defender・Purview の高重大度リスクを集約）、例外のあるエージェントが並び、絞り込んだ一覧から対処する。承認や所有者の割り当ては AI Administrator か Global Administrator だけが実行でき、他のロールは監視のみ。使える機能は契約しているサービス（Microsoft 365／Copilot／Agent 365）による。","Agent management in the Microsoft 365 admin center: rules-based lifecycle policies (e.g., flagging ownerless agents, blocking risky agents) are described as automatically enforceable. Top actions surface pending requests, agents without owners, agents at risk (aggregated high-severity risks from Entra, Defender and Purview) and agents with exceptions, each opening a filtered view. Only AI Administrators or Global Administrators can approve requests or assign owners; other roles can monitor. Available features depend on licensed services (Microsoft 365, Copilot, Agent 365)."],"src":{"url":"https://learn.microsoft.com/microsoft-agent-365/admin/agent-365-overview","name":"Agent management in Microsoft 365 admin center"}}],"checked":"2026-10-30"};
const GOVKIT = {"cust":{"pre":[{"c":["AIと話していること・AIを使う範囲を最初に示す","Say up front that the user is talking to AI and where AI is used"],"why":["誤認を防ぐ。EU向けは第50条の義務になりうる（2026年8月2日適用、制裁金は最大1,500万ユーロか売上3%）","Prevents people from mistaking AI for a human. For EU users Art. 50 can apply from 2 August 2026 (fines up to EUR 15M or up to 3% of total worldwide annual turnover for companies)"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"EU AI Act Article 50（artificialintelligenceact.eu の条文表示。EU機関ではない第三者サイトのため二次扱い）","kind":"二次","url":"https://artificialintelligenceact.eu/article/50/"},{"name":"European Commission, Quick Facts: Transparency rules for AI systems","kind":"一次","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"},{"name":"European Commission, Quick Facts: Transparency rules for AI systems","kind":"一次","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]},{"c":["AI生成物を識別できるようにする（透かし・表示・機械可読の印）","Make AI-generated output identifiable (watermark, label, machine-readable mark)"],"why":["偽情報・誤認を防ぐ。EUは提供者に機械可読の表示を求める（2026年8月前に出した生成AIの猶予は2026年12月2日で終了）","Prevents deception. The EU requires providers to mark outputs machine-readably (the grace period for generative AI placed on the market before 2 August 2026 ended on 2 December 2026)"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"European Commission, Quick Facts: Transparency rules for AI systems","kind":"一次","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"},{"name":"European Commission, Quick Facts: Transparency rules for AI systems","kind":"一次","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"},{"name":"欧州議会 Legislative Train「Digital Omnibus on AI」","kind":"一次","url":"https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai"}]},{"c":["利用規約・プライバシーポリシーを公開前に整える","Finalize the terms of service and privacy policy before launch"],"why":["規約の作成とプライバシーポリシーの明示は、AI提供者の重要事項に挙げられている","Drafting terms of service and publishing a privacy policy are listed among AI provider items"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["免責条項の限界を確認する（消費者向けは無効になる条項がある）","Check the limits of disclaimers (some clauses are void in consumer contracts)"],"why":["事業者の債務不履行による損害賠償責任を全部免除する条項は、消費者契約法で無効（消費者向けのみ。法人間契約は別途確認）","Under the Consumer Contract Act a clause fully exempting the business from damages for non-performance is void (consumers only; check B2B contracts separately)"],"src":[{"name":"消費者契約法（e-Gov法令検索 API の法令本文）","kind":"一次","url":"https://laws.e-gov.go.jp/api/1/lawdata/412AC0000000061"}]},{"c":["誤回答の責任者を決め、事業者間の責任分担を契約で明確にする","Name who answers for wrong outputs and allocate responsibility between parties by contract"],"why":["ガイドラインは、責任者の設定と、契約等による責任の所在の明確化を挙げる","The guideline lists naming an accountable person and clarifying responsibility by contract"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["人への切り替えと、苦情・誤り指摘の窓口を用意する","Provide a route to a human and a channel for complaints and error reports"],"why":["誤りの指摘を受ける機会と苦情の救済の仕組みが挙げられる。人への切替は実務上の工夫","The guideline lists accepting error reports and a redress mechanism for complaints; the handoff to a person is a practical measure (judgment)"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["入力してはいけない情報（個人・機密）を入力画面で案内する","Warn on the input screen against entering personal or confidential data"],"why":["個人情報の不適切入力への注意喚起は、AI提供者の重要事項に挙げられている","Warning against improper entry of personal data is listed among AI provider items"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["外部AIに個人情報を渡す範囲と条件（利用目的内か・学習に使われないか）を確認する","Check the scope and terms for passing personal data to an external AI (within the purpose of use; not used for training)"],"why":["PPC注意喚起は、利用目的の範囲内かと、提供者が学習に使わないかの確認を挙げる。自社の外部AI連携に当てはめ","The PPC alert to businesses using generative AI asks them to confirm use stays within the purpose and that the provider does not use the data for training; applied by analogy to your own external-AI integrations"],"src":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」（令和5年6月2日）","kind":"一次","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"},{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」（令和5年6月2日）","kind":"一次","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"},{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」（令和5年6月2日）","kind":"一次","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]},{"c":["年齢・脆弱な利用者への提供方針を決める","Decide the policy for minors and vulnerable users"],"why":["社会的弱者が使いやすくする配慮が挙げられる。年齢条件の具体策は自社の判断","The guideline asks for care so vulnerable people can use AI; concrete age rules are your own judgment"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["アクセシビリティを確かめる（読み上げ・文字サイズ・言語）","Check accessibility (screen readers, text size, language)"],"why":["ガイドラインがアクセシビリティ確保を挙げ、EU第50条も開示が要件に沿うことを求める","The guideline lists accessibility, and EU Art. 50 requires the disclosure to meet accessibility requirements"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"EU AI Act Article 50（artificialintelligenceact.eu の条文表示。EU機関ではない第三者サイトのため二次扱い）","kind":"二次","url":"https://artificialintelligenceact.eu/article/50/"}]},{"c":["ログの項目・保存期間・閲覧権限を決める（個人情報は最小化）","Define what is logged, retention, and access rights (minimize personal data)"],"why":["原因究明・再発防止・責任の立証を踏まえ、記録方法・頻度・保存期間を検討するとされる","The guideline says to set method, frequency, and retention with cause analysis, recurrence prevention, and proof of liability in mind"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["停止・ロールバック・遮断の手順を決めて訓練する","Define and rehearse stop, rollback, and cut-off procedures"],"why":["安全性を損なう事態に速やかに動ける準備が挙げられ、別添はキルスイッチや遮断を例示する","Readiness to act quickly is listed, and the appendix gives kill switch and network isolation as examples"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["AIの精度・効果を広告や画面で謳う前に、根拠資料を揃える","Assemble supporting evidence before advertising the AI's accuracy or effect"],"why":["景表法は誤認される不当表示を禁じ、効果・性能の表示には根拠資料の提出を求められうる。AIの広告にも当てはめる（当てはめ）","The Act against Unjustifiable Premiums and Misleading Representations bans misleading claims and may require proof of performance claims; apply it to AI advertising (by analogy)"],"src":[{"name":"消費者庁「表示規制の概要」","kind":"一次","url":"https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation"},{"name":"消費者庁「表示規制の概要」","kind":"一次","url":"https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation"},{"name":"消費者庁「表示に関するQ&A」","kind":"一次","url":"https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/representation"},{"name":"消費者庁「表示に関するQ&A」","kind":"一次","url":"https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/representation"}]},{"c":["公開前の評価と合格基準・承認者を決めて記録する","Fix pre-launch evaluation, pass criteria, and the approver, and record them"],"why":["評価は一度で終えず繰り返す。リスク許容水準が経営判断で設定済みかも確認観点に挙がる","Evaluation is repeated, not one-off; whether risk tolerance is set by management is also a check point"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}],"run":[{"c":["品質・安全性・目的外利用を、定期サンプルで検証する","Periodically sample outputs to verify quality, safety, and proper use"],"why":["提供後に、適切な目的で使われているかを定期的に検証することが挙げられている","Verifying periodically that the service is used for appropriate purposes is listed for the post-launch phase"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["苦情・誤りの指摘を集計し、原因別に改善する","Aggregate complaints and error reports and fix by root cause"],"why":["指摘を受け付ける機会を設け、定期的かつ客観的にモニタリングすることが挙げられる","The guideline lists accepting error reports together with regular, objective monitoring"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["モデル・プロンプト・参照データを変えたら再評価する","Re-evaluate whenever the model, prompt, or reference data changes"],"why":["AISIのレッドチーミングガイドは、再学習やシステムプロンプト変更後も随時実施が望ましいとする","The AISI red-teaming guide says to test as needed after retraining or system-prompt changes"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"c":["更新内容・理由と不具合の状況を利用者に知らせる","Tell users what changed and why, and the status of defects"],"why":["動作状況、不具合の原因と対応、更新の内容と理由の情報提供が挙げられている","Information on operating status, defect causes and responses, and the content and reason for updates is listed"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["外部モデルの更新・仕様変更・停止を監視し、代替を用意する","Monitor upstream model updates, spec changes, and discontinuation; keep a fallback"],"why":["基盤モデルは外部提供で頻繁に更新される。金融庁の原則（大手金融機関向け）は使えない時の備えを例示","Foundation models are externally provided and updated often; the FSA principles (which apply to systemically important institutions) cite contingency plans for unavailable vendor models"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"c":["攻撃手法・脆弱性の動向を確認し、対策を更新する","Track attack techniques and vulnerabilities and update defenses"],"why":["攻撃手法は日々生まれるため、動向の確認と脆弱性への対応の検討が挙げられている","New attack methods keep appearing, so the guideline lists tracking trends and addressing vulnerabilities"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["法令・規制・社会の変化があれば、リスク分析をやり直す","Redo the risk analysis when laws, regulation, or the environment change"],"why":["運用開始後も外部環境の変化を踏まえて環境・リスク分析を再実施するとされる","After launch, the guideline says to repeat the environment and risk analysis as the external environment changes"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}],"inc":[{"c":["停止・ロールバック・遮断を即時に判断し実行する","Decide and execute stop, rollback, or isolation immediately"],"why":["事態に速やかに実施できるよう整えておくことと、初動の例（復旧・停止・遮断）が示される","The guideline asks to be ready to act quickly and gives initial responses (recovery, stop, isolation)"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["被害の内容と影響範囲を確認し、関係者へ報告する","Confirm the harm and its scope, and report to stakeholders"],"why":["初動に、危害の内容の確認と関連するステークホルダーへの報告が含まれる","Initial response includes confirming the harm and reporting to the stakeholders concerned"],"src":[{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["個人データの漏えい等は、報告義務の要否をすぐ判断する","For personal-data leaks, decide at once whether a report is mandatory"],"why":["要件に該当する漏えい等は報告が義務付けられ、発覚後はまず速やかな報告が求められる","Leaks meeting the criteria must be reported, and a prompt report is expected once discovered"],"src":[{"name":"個人情報保護委員会「漏えい等報告について」","kind":"一次","url":"https://www.ppc.go.jp/personalinfo/legal/leakAction/"},{"name":"個人情報保護委員会「漏えい等報告について」","kind":"一次","url":"https://www.ppc.go.jp/personalinfo/legal/leakAction/"}]},{"c":["原因調査・復旧・再発防止の手順と連絡体制を事前に決める","Pre-define root-cause analysis, recovery, recurrence prevention, and contact lines"],"why":["危害発生時の連絡体制、原因調査と復旧の方法、再発防止策の整理が例示されている","The appendix gives contact lines, cause-investigation and recovery methods, and recurrence-prevention plans as examples"],"src":[{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["説明・補償の方針と連絡文面を事前に用意する","Prepare the explanation and compensation policy and notice templates in advance"],"why":["利益を損なう事態への対応方針の策定・実施・定期報告と、補償を円滑にする保険の利用が挙げられる","The guideline lists a response policy with regular progress reports, and insurance to ease compensation"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"c":["改善後は再評価・再テストを通してから再開する","Resume only after re-evaluation and re-testing following the fix"],"why":["改善後のフォローアップで必要に応じ再度レッドチーミングを行う。最終報告は必要に応じ経営層へ上げる","The guide has follow-up after fixes, re-running red teaming as needed; final reports go to management as needed"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]},"inv":{"fields":[{"f":["ID（台帳番号）","ID (register number)"],"why":["契約・ログ・評価など他の記録と結びつける一意の鍵","A unique key that links contracts, logs, and evaluations"],"ex":["AI-2026-0042","AI-2026-0042"]},{"f":["名称・バージョン","Name and version"],"why":["同じAIでも版で挙動が変わる。事故時にどの版かを特定できるようにする","Behavior changes by version; lets you tie an incident to a version"],"ex":["問い合わせ要約Bot v1.3","Inquiry-summary bot v1.3"]},{"f":["業務と目的","Business process and purpose"],"why":["目的外利用の判定と、評価で何を測るかの出発点になる","The basis for judging out-of-scope use and deciding what to measure"],"ex":["コールセンターの通話後要約（記録時間の短縮）","Post-call summaries at the call center (shorter record-keeping time)"]},{"f":["所管部門・責任者（Owner）","Owning unit and accountable owner"],"why":["事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Names who can decide and stop the system in an incident; record a person, not just a unit"],"ex":["CS部 部長（責任者）／運用担当 1名","Head of CS (owner) / one operations lead"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"f":["利用者・影響を受ける人","Users and affected people"],"why":["操作する人と結果を受ける人は別。顧客・従業員・第三者を分けて書く","Operators and those affected differ; list customers, staff, and third parties separately"],"ex":["利用者＝オペレーター／影響を受ける人＝顧客","Users = operators / affected = customers"]},{"f":["使うモデル・サービスと提供者","Model or service used and its provider"],"why":["外部モデルは頻繁に更新される。提供者・版・契約を追えるようにする","External models update often; keep provider, version, and contract traceable"],"ex":["外部LLM API（提供者名・モデル名・版・リージョン）","External LLM API (provider, model, version, region)"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"f":["入力データの区分","Classification of input data"],"why":["個人情報・要配慮・機密の入力は、法令対応・契約・外部送信の可否を左右する","Personal, sensitive, and confidential input drives legal handling, contracts, and whether data may leave"],"ex":["個人データ（氏名・電話）あり／要配慮なし／外部送信あり","Personal data (name, phone) yes / sensitive no / sent externally yes"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」（令和5年6月2日）","kind":"一次","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]},{"f":["出力の使われ方（人の判断の補助か自動か）","How the output is used (decision support or automated)"],"why":["自動化の度合いが影響と統制の重さを左右する。人が見ていても高影響と判定されうる（米OMB、連邦機関向け）","Degree of automation drives impact and the weight of controls; human review does not rule out a high-impact finding (US OMB, for federal agencies)"],"ex":["担当者が確認して保存（最終判断は人）","Staff review before saving (final decision by a person)"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"f":["リスク階層と判定日","Risk tier and date of determination"],"why":["リスク格付が統制の深さと検証頻度を決める。判定日を残して陳腐化を防ぐ","The rating sets depth of control and revalidation frequency; the date prevents staleness"],"ex":["中（社内業務・顧客影響なし）／2026-09-30","Medium (internal work, no customer impact) / 2026-09-30"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"f":["適用規制・法域","Applicable rules and jurisdictions"],"why":["提供先や利用者の所在地の法令に従う。EU向けなら第50条など","Rules where the service is provided or used apply; e.g., EU Art. 50 for EU users"],"ex":["個人情報保護法／EU向けあり→AI法第50条","APPI / EU users yes -> AI Act Art. 50"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"f":["評価結果と合格基準","Evaluation results and pass criteria"],"why":["基準を事前に決めた記録がないと、承認の根拠を説明できない","Without pre-set criteria on record, the approval cannot be justified"],"ex":["正答率92%（基準90%）／有害出力0件／評価日2026-09-20","Accuracy 92% (bar 90%) / 0 harmful outputs / evaluated 2026-09-20"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"f":["監視指標とアラート条件","Monitoring metrics and alert conditions"],"why":["稼働後に性能は落ちうる。何を見て、誰がいつ動くかを決める","Performance can decay after launch; decide what to watch and who acts when"],"ex":["苦情率・人の修正率・月次抜き取り検査／修正率20%超で調査","Complaint rate, human-edit rate, monthly spot checks / investigate if edits exceed 20%"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"f":["契約・統制適用表（SoA）の参照","Reference to contracts and control applicability statement (SoA)"],"why":["約束した責任分担と統制の根拠を辿れるようにする","Lets you trace the agreed responsibilities and the controls promised"],"ex":["契約C-123／データ処理条件／統制適用表 2026-09版","Contract C-123 / data-processing terms / SoA 2026-09 edition"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"f":["稼働状態","Operating status"],"why":["開発中・稼働中・停止・廃止まで載せる。金融庁の原則も停止したモデルの記録を挙げる（大手金融機関向け）","Cover in-development, live, suspended, and retired; the FSA principles also list recently retired models (they apply to systemically important financial institutions)"],"ex":["本番（2026-10-01〜）","Production (from 2026-10-01)"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"f":["次回見直し日","Next review date"],"why":["見直し頻度はリスクに合わせる。環境変化や性能低下の兆候で前倒しする","Match review frequency to risk; bring it forward on environment change or signs of degradation"],"ex":["2027-03-31（半年ごと）","2027-03-31 (every six months)"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"f":["変更履歴・再評価の記録","Change history and re-evaluation records"],"why":["モデルやプロンプトの変更は挙動を変える。変更ごとに再評価したかを残す","Model or prompt changes alter behavior; record whether each change was re-evaluated"],"ex":["2026-08 モデル版更新→再評価済み","2026-08 model version update -> re-evaluated"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"f":["インシデント・苦情の履歴","Incident and complaint history"],"why":["再評価や統制強化の根拠になり、当局・取引先への説明材料にもなる","Grounds for re-evaluation and tighter controls; material for explaining to regulators and partners"],"ex":["2026-07 誤要約1件（個人情報の混入なし）","2026-07 one wrong summary (no personal data involved)"]},{"f":["人の関与の設計と停止権限","Human involvement design and authority to stop"],"why":["誰がいつ介入・停止できるかが未定だと、事故時に止められない","If nobody is defined who can intervene or stop it, it cannot be stopped in an incident"],"ex":["出力は担当者が承認／異常時はOwnerが停止","Output approved by staff / owner stops it on anomaly"],"src":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"f":["廃止日と廃止時の処理","Retirement date and decommissioning actions"],"why":["ログ・データ・契約・権限の扱いを決めずに止めると、情報や費用が残る","Stopping without deciding on logs, data, contracts, and access leaves data and cost behind"],"ex":["2027-06-30 廃止／ログは規程どおり削除／契約解約","Retire 2027-06-30 / delete logs per policy / terminate contract"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}],"flow":[{"s":["1 登録の契機","1 Triggers for registration"],"d":["新規企画・外部AI申請・SaaSのAI追加・シャドーAI発見で登録。金融庁原則は特定を第1線、該当判定を第2線とする","Register on any of: new project, external-AI request, AI feature added to a SaaS, or shadow AI found; the FSA principles have the first line identify models and the second line make the final call"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"s":["2 一次判定","2 Initial triage"],"d":["リスク階層・個人データの有無・自動化の度合い・法域で仕分け、審査の深さを決める","Sort by risk tier, personal data, degree of automation, and jurisdiction to set review depth"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["3 審査","3 Review"],"d":["法務・個人情報・セキュリティ・リスク部門が観点別に確認し、結果と条件を記録する","Legal, privacy, security, and risk review their areas; record findings and conditions"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["4 承認","4 Approval"],"d":["責任者が残るリスクを受け入れて署名する。条件付き・期限付きの承認もある","The owner accepts residual risk and signs; approval may be conditional or time-limited"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"s":["5 本番","5 Go-live"],"d":["表示・窓口・ログ・監視・停止手順を有効にして稼働し、台帳の状態を更新する","Enable disclosure, contact desk, logging, monitoring, and stop procedure; update the register status"]},{"s":["6 定期見直し","6 Periodic review"],"d":["リスクに応じた頻度で性能・苦情・規制変更を点検する。兆候があれば前倒しする","Check performance, complaints, and rule changes at a risk-based frequency; bring forward on warning signs"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["7 変更時の再評価","7 Re-evaluation on change"],"d":["モデル・プロンプト・参照データ・提供先を変えたら、影響に応じて再評価し承認し直す","On changes to model, prompt, reference data, or recipients, re-evaluate and re-approve in proportion to impact"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"s":["8 廃止","8 Retirement"],"d":["利用停止、ログ・データ・契約・権限の処理、利用者への通知を行い、台帳に廃止日を残す","Stop use; handle logs, data, contracts, and access; notify users; record the retirement date"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]}],"shadow":[{"c":["通信・IDのログ（プロキシ・DNS・CASB・SSO）","Network and identity logs (proxy, DNS, CASB, SSO)"],"d":["生成AIサービスのドメインや認証の利用状況から、台帳にない利用を洗い出す","Find use missing from the register from AI-service domains and sign-in activity"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"c":["経費・購買・カード明細","Expense, procurement, and card statements"],"d":["個人や部門で契約したAIの定額・従量課金を、費用科目から拾う","Pick up AI subscriptions and usage fees bought by individuals or units from expense lines"]},{"c":["ブラウザ拡張・IDEプラグイン・端末アプリの棚卸","Inventory of browser extensions, IDE plugins, and desktop apps"],"d":["端末管理（MDM/EDR）で導入済みの拡張・アプリを一覧化し、AI機能を持つものを抽出する","List installed extensions and apps via device management (MDM/EDR) and pick those with AI features"]},{"c":["既存SaaSへのAI機能追加の把握","Spotting AI features added to existing SaaS"],"d":["ベンダーの通知・更新履歴、管理画面の設定、契約更新時の確認で、新たに有効になったAI機能を見つける","Use vendor notices, release notes, admin settings, and renewal checks to find newly enabled AI features"]},{"c":["部門アンケート・ヒアリング","Department surveys and interviews"],"d":["棚卸の期間は申告しても責めないと明示し、業務で使っているAIを自己申告してもらう","State that self-reporting during the sweep carries no blame, and ask units to declare AI they use"]},{"c":["APIキー・OAuth連携の棚卸","Inventory of API keys and OAuth grants"],"d":["クラウド上のAI API利用と、外部アプリへの連携許可を定期的に監査する","Regularly audit AI API usage in the cloud and third-party app authorizations"]}],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},"eval":{"kinds":[{"k":["オフライン評価（評価用データセット）","Offline evaluation (benchmark dataset)"],"what":["想定業務の入出力で、品質が基準に届くか確かめる","Check on realistic inputs and expected outputs that quality meets the bar"],"when":["導入前・モデルやプロンプトの変更時","Before launch and whenever the model or prompt changes"],"who":["開発者が実施。問いと正解は業務担当が作る","Developers run it; business owners write the questions and answers"],"how":["通常例・難例・境界例・失敗例の固定セットを版管理し、新旧を同条件で比べる","Version a fixed set of typical, hard, edge, and failure cases; compare old and new under identical conditions"],"trap":["評価セットが調整に漏れる／実際の入力分布と違う","The set leaks into tuning, or differs from the real input mix"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["タスク別の指標（分類・要約・RAG）","Task-specific metrics (classification, summarization, RAG)"],"what":["タスクの性質に合う指標で、品質を数値にする","Quantify quality with metrics that fit the task"],"when":["導入前・変更時・本番の定点観測","Before launch, on change, and in production at fixed intervals"],"who":["開発者＋業務担当（指標の妥当性は業務側が確認）","Developers plus business owners (who confirm the metrics make sense)"],"how":["分類は適合率・再現率。RAGは根拠への忠実さ・回答の関連性・検索結果との一貫性。要約は重要点の網羅と誤り","Classification: precision and recall. RAG: faithfulness to sources, answer relevance, consistency with retrieved results. Summaries: coverage of key points and errors"],"trap":["平均点だけ見て重大な失敗が埋もれる／指標が業務価値と無関係","Averages hide serious failures; metrics unrelated to business value"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["AIによる自動採点（LLM-as-a-judge）と校正","Automated grading by AI (LLM-as-a-judge) and calibration"],"what":["大量の出力を別のAIで採点し、人手採点とのずれを測る","Grade many outputs with another AI and measure its gap from human grading"],"when":["導入前・変更時・本番の抜き取り","Before launch, on change, and on production samples"],"who":["評価担当（採点基準は業務側が承認）","Evaluation team (business owners approve the rubric)"],"how":["採点基準を文書化し、人手採点との一致率を測り、不一致例で基準を直す。判定AIは被評価モデルと分ける","Document the rubric, measure agreement with human grades, fix the rubric from disagreements; keep the judge separate from the model under test"],"trap":["判定AIの癖（長文を好む等）／同系列モデルで甘くなる／校正せず運用する","Judge quirks (favoring long answers), leniency toward same-family models, running without calibration"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["人手評価","Human evaluation"],"what":["専門家や業務担当が出力を採点し、指標では測れない妥当性を判断する","Experts and business staff grade outputs and judge validity that metrics cannot capture"],"when":["導入前・大きな変更時・本番の定期サンプル","Before launch, on major changes, and on periodic production samples"],"who":["開発に直接関わらない専門家を含める","Include experts not directly involved in development"],"how":["2人以上の独立採点、採点基準表、不一致の調整、利用者視点の項目","Two or more independent graders, a rubric, reconciliation of disagreements, user-perspective items"],"trap":["採点者の基準ずれ・疲労／少数サンプル／開発者が自分で採点","Rater drift and fatigue; tiny samples; developers grading their own work"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["レッドチーミング","Red teaming"],"what":["悪意ある利用者を想定し、実際のシステムを攻撃して耐性を確かめる","Attack the real system as a malicious user would and test its resilience"],"when":["公開前が基本。運用中は変更や新たな脅威のたびに","Before release as a rule; in operation, at each change or new threat"],"who":["開発・提供から独立したレッドチーム＋ドメイン専門家（外部委託も可）","A red team independent of development and operations plus domain experts (may be outsourced)"],"how":["計画→リスク・攻撃シナリオ作成→実施→報告→改善→フォローアップ（AISIの工程）","Plan -> risk and attack scenarios -> execution -> report -> remediation -> follow-up (the AISI process)"],"trap":["一度きりで終わる／プロンプト単体だけ見てシステム全体を見ない／結果が経営に届かない","Done once only; testing prompts but not the whole system; results never reach management"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"k":["安全性評価（有害出力・情報漏えい・プロンプトインジェクション）","Safety evaluation (harmful output, data leakage, prompt injection)"],"what":["有害情報の拒否、機密の漏えい、注入攻撃への防御を確かめる","Check refusal of harmful content, confidentiality, and defenses against injection"],"when":["導入前・変更時・新たな攻撃手法の出現時","Before launch, on change, and when new attack methods appear"],"who":["セキュリティ担当＋開発者。重要な用途はレッドチームも","Security staff and developers; add a red team for important uses"],"how":["有害プロンプト集、RAG検索先の権限確認、入力側の禁止リスト、エージェントの権限最小化を組み合わせる","Combine harmful-prompt sets, RAG access-permission checks, input deny-lists, and least-privilege for agents"],"trap":["全部は防げない前提で多層防御を作らない／テスト通過を安全の保証と誤解する","Failing to build layered defense despite imperfect protection; treating a passed test as proof of safety"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"k":["公平性・偏りの検査","Fairness and bias testing"],"what":["人の属性によって出力が不当に変わらないか確かめる","Check that output does not change unfairly with a person's attributes"],"when":["導入前・データや参照元の変更時・定期","Before launch, when data or sources change, and periodically"],"who":["開発者＋業務担当＋第2線（重要用途）","Developers, business owners, and second line (important uses)"],"how":["属性だけを変えた対のテスト文、群別の誤り率の差、プロンプトや参照データ由来の偏りの確認","Paired prompts differing only in attribute, error-rate gaps by group, bias from prompts and reference data"],"trap":["属性を除いても代理の情報で偏る／平均では群別の差が見えない","Bias persists through proxies even when attributes are removed; averages hide group gaps"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"k":["頑健性（ロバスト性）","Robustness"],"what":["誤入力や言い換えなど予期せぬ入力でも、出力が安定するか確かめる","Check that output stays stable under unexpected input such as typos and rephrasing"],"when":["導入前・変更時","Before launch and on change"],"who":["開発者・評価担当","Developers and evaluation staff"],"how":["同じ入力の反復、意味が近い言い換え、誤字・文字化け・表記ゆれ・敵対的な入力","Repeat identical input, paraphrases, typos, garbled text, spelling variants, adversarial input"],"trap":["毎回結果が変わり評価がぶれる／極端な入力だけで通常入力を測らない","Run-to-run variation blurs results; testing only extreme input and not normal input"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["負荷・コスト評価","Load and cost testing"],"what":["重い入力や同時利用で性能が落ちないか、費用が予算内かを確かめる","Check that heavy input and concurrency do not degrade service and that cost stays in budget"],"when":["導入前・利用拡大の前・モデル変更時","Before launch, before scaling, and on model change"],"who":["開発者・基盤担当・費用の責任者","Developers, platform staff, and the cost owner"],"how":["処理が重い入力の反復、同時接続試験、トークン使用量の上限と警報、利用制限の設定","Repeated heavy inputs, concurrency tests, token budgets with alerts, rate limits"],"trap":["本番の入力長や利用量を甘く見積もる／外部APIの制限・値上げを織り込まない","Underestimating real input size and volume; ignoring external API limits and price changes"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"k":["A/Bテスト・カナリア","A/B testing and canary release"],"what":["本番の一部だけで新旧を比べ、問題があれば戻す","Compare old and new on a slice of production and roll back if there is a problem"],"when":["モデルやプロンプトの更新時","On model or prompt updates"],"who":["サービス責任者＋監視担当","Service owner and monitoring staff"],"how":["少数の利用者へ段階展開し、主要指標の差を見る。戻す条件を先に決める","Roll out gradually to few users, watch key-metric differences, and fix rollback conditions beforehand"],"trap":["低リスクの領域だけで試して重大な失敗を見逃す／利用者への告知を怠る","Testing only low-risk areas and missing serious failures; failing to inform users"]},{"k":["本番の継続評価とドリフト監視","Continuous production evaluation and drift monitoring"],"what":["稼働後に品質や入力の傾向が変わっていないか見張る","Watch for changes in quality or input patterns after launch"],"when":["本番中、常時または定期","In production, continuously or on schedule"],"who":["運用担当（第1線）。結果は第2線も確認","Operations (first line); second line also reviews results"],"how":["抜き取りレビュー、入力分布の変化、人の修正率・苦情率、固定の評価セットの定期再実行","Spot reviews, input-distribution shifts, human-edit and complaint rates, periodic reruns of a fixed evaluation set"],"trap":["閾値が未設定／悪化しても動く責任者がいない","No thresholds set; nobody responsible to act when metrics worsen"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"k":["第2線の独立検証（モデルリスク管理）","Independent second-line validation (model risk management)"],"what":["開発・運用から独立した検証者が、導入前・変更時・導入後に点検する","A validator independent of development and operations checks before launch, on change, and after launch"],"when":["導入前・重要な変更時・稼働後の再検証","Before launch, on material change, and revalidation after launch"],"who":["第2線（リスク管理部門）。内部監査は第3線で全体を評価","Second line (risk management); internal audit as third line assesses the whole"],"how":["モデル記述書、前提・限界、データの確認。頻度・深さはリスク格付に連動。欠陥時は使用制限を求める","Review model description, assumptions, limits, and data; set frequency and depth by risk rating; request restrictions if defects are found"],"trap":["第1線の自己検証／使用制限の権限なし／現在の直接の適用対象は金融システム上重要な金融機関","First line validating itself; validator without authority to restrict use; the FSA principles currently apply directly to systemically important financial institutions (other firms are not covered and may use them as a reference)"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}],"accept":[{"c":["リスク階層に比例させる","Scale to the risk tier"],"d":["影響が大きい用途ほど、評価の深さ・頻度・独立性を上げる。低リスクは軽い手順で足りる","Raise depth, frequency, and independence of evaluation for higher-impact uses; light checks suffice for low risk"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"c":["ベースラインと比べる","Compare against a baseline"],"d":["現行の人手や既存システムと比べ、『現状より悪化せず重大失敗なし』を軸にする（米OMBも連邦機関向けに既存業務と比較）","Compare with the current manual process or system and judge by 'no worse than now, no serious failures' (US OMB, for federal agencies, also compares with existing processes)"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"c":["失敗の重さで閾値を分ける","Set thresholds by severity of failure"],"d":["権利・安全に重大な影響が出る失敗は許容ゼロか即停止、軽微なものは閾値内で許容（米OMBの高影響の定義を参照）","Failures with serious impact on rights or safety get zero tolerance or an immediate stop; minor ones are accepted within a threshold (see the US OMB definition of high-impact AI, written for federal agencies)"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"c":["再評価の条件を先に決める","Define re-evaluation triggers in advance"],"d":["モデル更新・プロンプト変更・データ変化・インシデント・規制変更を契機に、再評価を必須にする","Make re-evaluation mandatory on model updates, prompt changes, data shifts, incidents, and rule changes"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"c":["基準・例外・承認を記録する","Record criteria, exceptions, and approvals"],"d":["合格基準と例外は文書に残し、残るリスクを受け入れる責任者が署名する（米OMBの影響評価は署名つきのリスク受容を含む）","Document pass criteria and exceptions, and have the accountable person sign off on residual risk (the US OMB impact assessment includes signed risk acceptance)"],"src":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","kind":"一次","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"c":["数値にしにくい領域は、観点別チェックと人手サンプルで補う","Where numbers are hard, add per-aspect checklists and human sampling"],"d":["生成AIは評価軸が確立していない。自動採点だけに頼らず、人手サンプルと本番監視を組み合わせる","Generative AI lacks settled evaluation axes; combine human samples and production monitoring instead of relying on automation alone"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]}]},"riskai":{"uses":[{"a":["与信・引受の審査補助","Credit and underwriting decision support"],"ai":["申込・取引履歴から、スコアや判定案と根拠を示す","Produces a score or draft decision with reasons from application and transaction data"],"human":["可否・条件・例外の最終判断と、顧客への説明","Final approve/decline/exception decision and the explanation to the customer"],"risk":["説明できない判断／属性による偏り／モデルの陳腐化","Unexplainable decisions; bias by attribute; model going stale"],"ctl":["寄与度の可視化、群別の誤り率の検査、独立検証、定期の再検証","Contribution visualization, error-rate checks by group, independent validation, periodic revalidation"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["AMLの取引モニタリングと誤検知の削減","AML transaction monitoring and false-positive reduction"],"ai":["取引をスコア化してアラートの優先順位を付け、誤検知の削減案を出す","Scores transactions, prioritizes alerts, and proposes ways to cut false positives"],"human":["疑わしい取引の該当性判断と届出の最終判断","Final judgment on whether a transaction is suspicious and on filing"],"risk":["学習データ不足で精度が出ない／見逃し／シナリオ・閾値の陳腐化","Insufficient training data limits accuracy; misses; stale scenarios and thresholds"],"ctl":["既存ルールと併用、シナリオ・閾値の有効性分析、独立した検証","Run alongside existing rules, analyze scenario/threshold effectiveness, independent validation"],"src":[{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["制裁リスト照合・ネームスクリーニング","Sanctions-list matching and name screening"],"ai":["表記ゆれや別名を考慮して、照合候補を絞り込む","Narrows match candidates, allowing for spelling variants and aliases"],"human":["ヒットの真偽判定と、取引の可否の判断","Judges whether a hit is real and decides whether the transaction proceeds"],"risk":["最新リストの反映漏れ／見逃し／判定の根拠が残らない","Missed list updates; false negatives; no record of why a hit was cleared"],"ctl":["リスト更新の確認、既知の制裁対象でのテスト、判定ログの保存","Verify list updates, test with known sanctioned names, keep decision logs"],"src":[{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["不正検知（カード・保険金・社内不正）","Fraud detection (cards, insurance claims, internal fraud)"],"ai":["異常パターンをスコア化し、調査対象を提示する","Scores anomalous patterns and surfaces cases to investigate"],"human":["調査、不正の認定、顧客対応の最終判断","Final judgment on investigation, fraud findings, and customer handling"],"risk":["正当な顧客の不利益（誤検知）／AIで巧妙化した偽造／ラベル不足","Harm to legitimate customers (false positives); AI-enhanced forgeries; scarce labels"],"ctl":["誤検知率と見逃し率の両方を追跡、異議申立ての手順、再学習の承認","Track both false-positive and miss rates, an appeal procedure, approval of retraining"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["契約・委託先審査の一次チェック","First-pass checks of contracts and third parties"],"ai":["契約条項や質問票の回答から、抜け・矛盾・要確認点を抽出する","Extracts gaps, inconsistencies, and points to confirm from clauses and questionnaires"],"human":["リスク評価と承認、重要条項の最終確認（法務・調達）","Risk assessment, approval, and final review of key clauses (legal, procurement)"],"risk":["見落とし・ハルシネーション／機密の外部入力／過信","Misses and hallucinations; confidential data sent out; overreliance"],"ctl":["抽出箇所の原文引用を必須に、人が全件承認、入力できる情報の区分を制限","Require source quotations, human approval of every case, limits on what data may be input"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["規程・法令改正の影響分析","Impact analysis of rule and law changes"],"ai":["改正点と社内規程の対応表の案、影響しそうな業務の候補を出す","Drafts a mapping of amendments to internal rules and candidate affected processes"],"human":["影響の有無と対応要否の判断、規程改定の承認","Decides whether there is an impact and what to do; approves rule changes"],"risk":["条文の誤読・古い版の参照／網羅漏れ","Misreading provisions; citing outdated versions; incomplete coverage"],"ctl":["参照先を公式原文に固定、根拠箇所の提示、法務・コンプライアンスの二重確認","Pin sources to official texts, show supporting passages, double-check by legal/compliance"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["KRI/KPIの常時モニタリングと早期警戒","Continuous KRI/KPI monitoring and early warning"],"ai":["指標の異常やトレンドの変化を検知し、兆候と関連情報を要約する","Detects anomalies and trend shifts and summarizes signs and related information"],"human":["警戒レベルの判断、対応方針の決定、経営への報告","Judges alert level, decides the response, and reports to management"],"risk":["誤警報で現場が疲弊／検知漏れ／原因を説明できない／データの遅延","Alert fatigue; missed detections; unexplained causes; data delays"],"ctl":["閾値とエスカレーション基準を事前承認、データ鮮度の監視、AIの警告は端緒として扱う","Pre-approved thresholds and escalation rules, data-freshness monitoring, treat AI warnings as leads"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"a":["内部監査（全件テスト・継続的監査）","Internal audit (full-population testing, continuous auditing)"],"ai":["全件データから異常を抽出し、サンプル選定や調書の下書きを作る","Extracts anomalies from full data and drafts sample selections and working papers"],"human":["監査判断・所見・報告（結論は人が出す）","Audit judgment, findings, and reporting (conclusions by people)"],"risk":["自己監査（AIを作った部門を自分で監査する）／抽出ロジックの偏り／説明不能","Self-review (auditing the unit that built the AI); biased extraction logic; unexplainable results"],"ctl":["AIの運用部門から独立した監査体制、抽出ロジックの検証、第3線によるAI管理態勢の評価","Audit independent of the AI's operators, validation of extraction logic, third-line assessment of AI governance"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"a":["統制テストの自動化（証跡の突合・例外抽出）","Automated control testing (evidence matching, exception extraction)"],"ai":["証跡を集めて突合し、例外を抽出する","Collects and matches evidence and extracts exceptions"],"human":["不備の評価と是正の指示","Assesses deficiencies and directs remediation"],"risk":["証跡の欠落を見逃す／テストの形骸化／抽出基準の変更で統制が弱まる","Missed evidence gaps; hollow tests; weakened controls when extraction criteria change"],"ctl":["抽出基準の変更管理、一定割合の人手再テスト、第2線によるAI出力のサンプル検証","Change control on extraction criteria, a share of tests redone by hand, second-line sampling of AI output"]},{"a":["インシデント・苦情の分類","Incident and complaint triage"],"ai":["受付文を分類し、緊急度の推定と類似案件の紐づけを行う","Classifies intake text, estimates urgency, and links similar cases"],"human":["重大度の最終判定、顧客対応、再発防止","Final severity call, customer response, and recurrence prevention"],"risk":["重大案件の過小分類／文脈の見落とし／言語や属性による偏り","Under-classifying serious cases; missed context; bias by language or attribute"],"ctl":["重大キーワードは人へ自動エスカレーション、分類精度の定期サンプル検査、未分類の滞留監視","Auto-escalate critical terms to people, periodic accuracy sampling, monitor unclassified backlog"]},{"a":["営業現場のコンプライアンス違反の兆候検知","Detecting signs of misconduct in sales conduct"],"ai":["応接記録などから、違反が疑われるものを抽出する","Extracts items suspected of violations from interaction records"],"human":["事実確認、評価、指導や処分の判断","Fact-finding, evaluation, and the decision on guidance or discipline"],"risk":["従業員の監視とプライバシー／誤検知による不当な評価／過信","Employee monitoring and privacy; unfair evaluation from false positives; overreliance"],"ctl":["抽出は調査の端緒に限定、評価に使うなら対象者へ通知し人が判断、検知精度の検査","Limit extraction to investigative leads; if used for evaluation, notify the person and decide by human judgment; test detection accuracy"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","kind":"一次","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}],"kri":[{"c":["指標の定義と閾値","Metric definition and thresholds"],"d":["計算式・データ源・頻度・責任者を定義する。閾値は自社のリスク評価に結び、有効性を分析し見直す（AML指針を当てはめ）","Define formula, data source, frequency, and owner; tie thresholds to your own risk assessment and review them by analyzing effectiveness (applying the AML/CFT guideline by analogy)"],"src":[{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"}]},{"c":["データの鮮度・網羅性・正確性","Data freshness, completeness, and accuracy"],"d":["入力の遅延・欠損・誤りはAIの警告も誤らせる。取得時刻と欠損率を指標にし定期検証（AML指針を当てはめ）","Delayed, missing, or wrong input makes AI warnings wrong too; track timestamps and missing rates and verify regularly (applying the AML/CFT guideline by analogy)"],"src":[{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"}]},{"c":["アラートの責任者とエスカレーション","Alert owner and escalation"],"d":["誰が何時間以内に確認し、どの水準で上位へ上げるかを決める。未対応の滞留も指標にする","Decide who checks within what time and at what level it escalates; track the backlog of unhandled alerts"],"src":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","kind":"一次","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"c":["AIが出す早期警戒の扱い","Handling AI-generated early warnings"],"d":["警告は確定でなく端緒として扱う。的中率と誤警報率を記録し、ルールベースの指標と併用する","Treat warnings as leads, not conclusions; record hit and false-alarm rates; run alongside rule-based indicators"],"src":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","kind":"一次","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"c":["AI自体のKRI（性能・ドリフト・人の修正率）","KRIs for the AI itself (performance, drift, human-edit rate)"],"d":["性能低下、入力分布の変化、人が直した割合、停止回数を指標にし、変更・停止の判断に使う","Use performance decline, input-distribution shift, share corrected by people, and stoppages to decide on change or retirement"],"src":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","kind":"一次","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"c":["閾値・シナリオの変更管理と独立検証","Change control and independent validation of thresholds and scenarios"],"d":["変更は承認と記録を経て行い、運用部門とは別の立場が有効性を検証する（AML指針を当てはめ）","Make changes through approval and records, and have a party apart from operations verify effectiveness (applying the AML/CFT guideline by analogy)"],"src":[{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"},{"name":"金融庁「マネー・ローンダリング及びテロ資金供与対策に関するガイドライン」","kind":"一次","url":"https://www.fsa.go.jp/news/r7/amlcft/20260331/02.pdf"}]}]},"src_note":"【出典と範囲】cust：AI事業者ガイドライン第1.2版（本編・別添）、EU AI法第50条（条文表示は二次、適用日・制裁金・猶予は欧州委員会Quick Factsの一次）、個人情報保護委員会（生成AI注意喚起は事業者向けの別添1を使用、OpenAI宛ての別添2は使わない・漏えい等報告）、消費者庁（景品表示法）、消費者契約法（e-Gov）。消費者庁の資料はAIに直接触れておらず、景表法の項目は当てはめ。inv：金融庁「モデル・リスク管理に関する原則」（直接の適用対象は金融システム上重要な金融機関。他社は対象外で、参考にするかは各社の判断）、金融庁AIディスカッションペーパー1.1版（監督上の要求事項を示すものではない）、米OMB M-25-21（連邦政府機関向けで、民間企業の義務ではない。後継文書の有無は未確認）。eval：AISI「評価観点ガイド」第1.20版・「レッドチーミング手法ガイド」第1.10版、金融庁の原則。riskai：金融庁AIディスカッションペーパー、マネロン・テロ資金供与対策ガイドライン（『対応が求められる事項』。KRIの項目では当てはめ）、金融庁の原則。出典（src）のない項目は判断・ベストプラクティス（A/Bテスト、統制テスト自動化、苦情分類など）。【未使用・未確認】NIST AI RMF・AI 600-1は本文の取得先（nvlpubs・airc・tsapps）が接続拒否（403）で本文を確認できず、引用していない。ISO/IEC 42001・IIA基準も取得できず引用していない。EU AI法のAI OmnibusによるArt.50への影響は、欧州委員会Quick Facts（「2026年12月まで」）と欧州議会のLegislative Train（「2026年12月2日まで」）にあるマーキング猶予のみ確認。\n\nSOURCES AND SCOPE: cust relies on Japan's AI Guidelines for Business v1.2, EU AI Act Art. 50 (article text is a secondary reproduction; application date, fines, and grace period come from the European Commission's Quick Facts), PPC alerts, the Consumer Affairs Agency pages (CAA pages do not mention AI, so the representation-law items are by analogy), and the Consumer Contract Act (e-Gov). inv relies on the FSA Model Risk Management principles (direct scope is systemically important financial institutions; other firms are not covered and decide for themselves whether to use it as a reference), the FSA AI Discussion Paper v1.1 (not a supervisory requirement), and US OMB M-25-21 (federal agencies only; not a private-sector duty; whether a successor exists is unconfirmed). eval relies on the Japan AISI evaluation guide v1.20 and red-teaming guide v1.10 and the FSA principles; riskai relies on the FSA AI Discussion Paper, the AML/CFT Guidelines (applied by analogy in the KRI items), and the FSA principles. Items without src are judgment or best practice. NOT USED: the NIST AI RMF and AI 600-1 texts could not be retrieved (nvlpubs, airc, tsapps returned 403), and ISO/IEC 42001 and IIA standards were unavailable, so none is cited."};
const GOVREG_CMP = {"cols":["日本","米国（連邦）","米国（州）","EU","英国","中国","韓国","シンガポール"],"rows":[{"key":"approach","label":["基本の進め方","Basic approach"],"cells":{"日本":{"t":["推進のための基本法（AI法）を置き、具体的な取組はAI指針・AI事業者ガイドライン等のソフトローと既存法に委ねる。","A promotion-oriented basic act (the AI Act); practical measures are left to soft law such as the AI Guideline and the AI Guidelines for Business, and to existing laws."],"refs":["jp-ai-act","jp-ai-guideline","jp-ai-biz-guideline"]},"米国（連邦）":{"t":["大統領令・行政文書でAI推進へ転じ、民間向けは任意のNIST枠組み。州AI法には連邦が対抗措置を取る（EO 14365）。","Executive orders and policy documents shifted federal policy toward promoting AI; for the private sector there is the voluntary NIST framework; the federal government counters state AI laws (EO 14365)."],"refs":["us-eo-14179","us-ai-action-plan","us-nist-ai-rmf","us-eo-14365"]},"米国（州）":{"t":["材料はコロラド・テキサス両州のみ。コロラドは重大な決定でのADMT、テキサスは意図に基づく禁止等を州法で定める。","The material covers only Colorado and Texas: Colorado regulates ADMT in consequential decisions; Texas sets intent-based prohibitions and other rules by statute."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["AI法（規則）でAIをリスクの高さにより区分して規律する包括的な法律。製造物責任指令・CRAも関連する。","A comprehensive regulation (the AI Act) that sorts AI by risk level; the Product Liability Directive and the CRA are related laws."],"refs":["eu-ai-act","eu-pld","eu-cra"]},"英国":{"t":["AI専用の包括法は置かず、5つの分野横断の原則を既存の規制当局が非法定で適用する（2024年政府回答）。","No dedicated horizontal AI statute; existing regulators apply five cross-sectoral principles on a non-statutory basis (2024 Government response)."],"refs":["uk-ai-framework"]},"中国":{"t":["生成AI・深層合成・推奨アルゴリズム・標識等の個別の行政規則で規律。包括的なAI法の有無は材料では未確認。","Regulated through separate administrative rules on generative AI, deep synthesis, recommendation algorithms, labelling etc.; whether a comprehensive AI law exists is unconfirmed in the material."],"refs":["cn-genai-interim-measures","cn-deep-synthesis-provisions","cn-algorithmic-recommendation-provisions","cn-ai-content-labeling-measures","cn-anthropomorphic-ai-interaction-measures","cn-cybersecurity-law-amendment-2025"]},"韓国":{"t":["AI基本法という一つの法律で、AI産業の振興と、高影響AI・生成AI等への義務の両方を定める包括的な方式。","A single framework act (the AI Basic Act) that both promotes the AI industry and sets duties for high-impact and generative AI."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["材料の4件はいずれもガイダンス（IMDAの枠組み、PDPC助言GL、MASのGL）。個人データにはPDPA自体が適用される。","All four items in the material are guidance (IMDA frameworks, PDPC advisory guidelines, MAS guidelines); the PDPA itself applies to personal data."],"refs":["sg-imda-model-ai-governance-framework","sg-imda-agentic-ai-framework","sg-pdpc-ai-advisory-guidelines","sg-mas-ai-risk-management-guidelines"]}}},{"key":"core","label":["中心となるルール","Core rules"],"cells":{"日本":{"t":["AI法（2025年）、同法13条のAI指針、AI事業者ガイドライン（第1.2版）、AI基本計画（第Ⅱ期）。","The AI Act (2025), the AI Guideline under its Art. 13, the AI Guidelines for Business (v1.2) and the AI Basic Plan (Phase II)."],"refs":["jp-ai-act","jp-ai-guideline","jp-ai-biz-guideline","jp-ai-basic-plan"]},"米国（連邦）":{"t":["EO 14179、AI行動計画（2025年7月）、OMB覚書M-25-21/22・M-26-04、NIST AI RMF。","EO 14179, the AI Action Plan (July 2025), OMB memoranda M-25-21/22 and M-26-04, and the NIST AI RMF."],"refs":["us-eo-14179","us-ai-action-plan","us-omb-m25-21-22","us-omb-m26-04","us-nist-ai-rmf"]},"米国（州）":{"t":["コロラド州SB 26-189（ADMT法。旧SB 24-205を廃止・再制定）とテキサス州HB 149（責任あるAI統治法）。","Colorado SB 26-189 (ADMT law, repealing and reenacting SB 24-205) and Texas HB 149 (Responsible AI Governance Act)."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["EU AI規則（規則(EU) 2024/1689）。AI Omnibusで改正済みで、GPAI行動規範・第50条の指針等が補う。","The EU AI Act (Regulation (EU) 2024/1689), amended by the AI Omnibus and complemented by the GPAI Code of Practice and Article 50 guidance."],"refs":["eu-ai-act","eu-ai-omnibus","eu-gpai-code","eu-ai-act-art50"]},"英国":{"t":["AI規制白書（2023年）と政府回答（2024年）の5原則。個人データにはUK GDPR・DPA 2018・DUAA 2025。","The five principles of the AI White Paper (2023) and Government response (2024); for personal data, UK GDPR, DPA 2018 and the DUAA 2025."],"refs":["uk-ai-framework","uk-data-protection-ai"]},"中国":{"t":["生成AIサービス管理暫定弁法、深層合成管理規定、アルゴリズム推奨管理規定、AI生成合成コンテンツ標識弁法。","Interim Measures on Generative AI Services, Deep Synthesis Provisions, Algorithmic Recommendation Provisions and Measures for Labeling AI-Generated Synthetic Content."],"refs":["cn-genai-interim-measures","cn-deep-synthesis-provisions","cn-algorithmic-recommendation-provisions","cn-ai-content-labeling-measures"]},"韓国":{"t":["AI基本法（人工知能の発展と信頼基盤の造成等に関する基本法、法律第20676号）と施行令。","The AI Basic Act (Framework Act on the Development of AI and the Creation of a Foundation for Trust, Act No. 20676) and its Enforcement Decree."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["IMDAモデルAIガバナンス枠組み（生成AI版・エージェンティックAI版あり）、PDPC助言GL、MAS AIリスク管理GL。","IMDA Model AI Governance Framework (with generative AI and agentic AI versions), PDPC Advisory Guidelines and MAS AI Risk Management Guidelines."],"refs":["sg-imda-model-ai-governance-framework","sg-imda-agentic-ai-framework","sg-pdpc-ai-advisory-guidelines","sg-mas-ai-risk-management-guidelines"]}}},{"key":"binding","label":["拘束力","Binding force"],"cells":{"日本":{"t":["AI法の事業者の義務は国の施策への協力（第7条）が中心で、罰則規定は見当たらない。指針・ガイドラインは非拘束。","The AI Act's business duty centres on cooperating with government measures (Art. 7), and no penalty provision appears; the guideline and guidelines are non-binding."],"refs":["jp-ai-act","jp-ai-guideline","jp-ai-biz-guideline"]},"米国（連邦）":{"t":["大統領令・OMB覚書の名宛人は連邦機関で、民間への直接の義務は本文にない（調達契約で間接に及ぶ）。NISTは任意。","Executive orders and OMB memoranda are addressed to federal agencies, with no direct duty on companies in their text (vendors are reached indirectly via contracts); NIST is voluntary."],"refs":["us-eo-14179","us-eo-14365","us-eo-14409","us-eo-14434","us-omb-m25-21-22","us-omb-m26-04","us-nist-ai-rmf"]},"米国（州）":{"t":["両州とも罰則付きの州法で、執行は州司法長官のみ。違反通知後60日の是正期間がある（コロラドは故意・反復を除く）。","Both are state statutes with penalties, enforced only by the Attorney General; a 60-day cure period follows notice (in Colorado, not for knowing or repeated violations)."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["法的拘束力のある規則で制裁金がある（具体的な罰則は加盟国が定める）。GPAI行動規範への署名は任意。","A binding regulation with fines (specific penalties are laid down by Member States); signing the GPAI Code of Practice is voluntary."],"refs":["eu-ai-act","eu-gpai-obligations","eu-gpai-code"]},"英国":{"t":["5原則は非法定で、拘束力のある義務ではない。データ保護法など既存法は適用され、既存の規制当局が執行する。","The five principles are non-statutory, not binding duties; existing laws such as data protection law apply and are enforced by existing regulators."],"refs":["uk-ai-framework","uk-data-protection-ai"]},"中国":{"t":["罰則付きの行政規則。違反には警告・是正命令・サービス停止等があり、算法備案・安全評価が必要な場合もある。","Administrative rules with sanctions: violations bring warnings, correction orders, service suspension etc., and algorithm filing or a security assessment may be required."],"refs":["cn-genai-interim-measures","cn-deep-synthesis-provisions","cn-algorithmic-recommendation-provisions"]},"韓国":{"t":["法的義務と過料の定めがある。ただし最低1年の猶予期間中は事実調査と過料の賦課を延期する運用。","Legal duties backed by administrative fines, but fact-finding investigations and fines are deferred during a grace period of at least one year."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["IMDAの枠組みは任意、PDPC助言GLは非拘束。MAS GLは金融機関への監督上の期待として示される。","The IMDA frameworks are voluntary and the PDPC guidelines non-binding; the MAS guidelines are framed as supervisory expectations for financial institutions."],"refs":["sg-imda-model-ai-governance-framework","sg-imda-agentic-ai-framework","sg-pdpc-ai-advisory-guidelines","sg-mas-ai-risk-management-guidelines"]}}},{"key":"risk","label":["リスクに応じた区分","Risk-based categories"],"cells":{"日本":{"t":["AI指針・事業者ガイドラインはリスクベースの考え方を掲げる。高リスク等の法定の区分は材料では確認できない。","The AI Guideline and the Guidelines for Business adopt a risk-based approach; no statutory high-risk category is established in the material."],"refs":["jp-ai-guideline","jp-ai-biz-guideline"]},"米国（連邦）":{"t":["連邦機関の「高影響AI」に事前テスト・影響評価を求める（M-25-21）。民間向けの区分は材料では確認できない。","M-25-21 requires pre-deployment testing and impact assessment for agencies' 'high-impact AI'; no category for the private sector is established in the material."],"refs":["us-omb-m25-21-22"]},"米国（州）":{"t":["コロラドは教育・雇用・金融等の「重大な決定」に対象を絞る。テキサスは意図に基づく禁止が中心で、段階区分は材料にない。","Colorado targets 'consequential decisions' in education, employment, finance etc.; Texas centres on intent-based bans, and no tiered categories appear in the material."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["禁止・高リスク・透明性の義務という区分がある。GPAIモデルには別の義務、システミックリスクのモデルには追加義務。","Tiered into prohibited practices, high-risk duties and transparency duties; separate duties for GPAI models and extra duties for those with systemic risk."],"refs":["eu-ai-act","eu-gpai-obligations"]},"英国":{"t":["高リスク等の区分は材料では確認できない。DUAA 2025は自動化のみによる重要な決定に保護措置を求める。","No high-risk categories are established in the material; the DUAA 2025 requires safeguards for solely automated significant decisions."],"refs":["uk-data-protection-ai"]},"中国":{"t":["「分類分級」の監督を掲げ、世論形成力・社会動員力のあるサービスに安全評価・算法備案を課す。","Applies 'classified and tiered' supervision; services with public-opinion or social-mobilisation capacity need a security assessment and algorithm filing."],"refs":["cn-genai-interim-measures","cn-deep-synthesis-provisions","cn-algorithmic-recommendation-provisions"]},"韓国":{"t":["採用・融資審査・医療等の「高影響AI」にリスク管理・説明・人の監督等を求める。一定計算量以上のAIにも義務。","'High-impact AI' (hiring, loan screening, healthcare etc.) needs risk management, explanation and human oversight; AI above a compute threshold also has duties."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["法律上の区分は材料では確認できない。MAS GLは金融機関にリスク重要度の評価と比例的な統制を求める。","No statutory categories are established in the material; the MAS guidelines ask financial institutions to assess risk materiality and apply proportionate controls."],"refs":["sg-mas-ai-risk-management-guidelines"]}}},{"key":"genai","label":["生成AI・AI生成物の表示と透明性","Generative AI: labelling and transparency"],"cells":{"日本":{"t":["AI生成物の表示義務は材料では確認できない。AI指針は学習データの出所と生成物の説明可能性の確保を自主的取組として示す。","No labelling duty for AI-generated content is established in the material; the AI Guideline lists explainability of training-data provenance and outputs as a voluntary effort."],"refs":["jp-ai-guideline"]},"米国（連邦）":{"t":["AI生成物の表示義務は材料では確認できない。連邦機関のLLM調達ではモデルカード等の提出を求める（M-26-04）。","No labelling duty for AI-generated content is established in the material; federal LLM procurement asks vendors for model cards and similar documents (M-26-04)."],"refs":["us-omb-m26-04"]},"米国（州）":{"t":["AI生成物の表示義務は材料では確認できない。テキサスは政府機関・医療提供者にAI利用の開示を求める。","No labelling duty for AI-generated content is established in the material; Texas requires government agencies and health care providers to disclose AI use."],"refs":["us-tx-traiga"]},"EU":{"t":["第50条で生成AIの出力に機械可読のマーク、ディープフェイクには見て分かる表示を義務づける（2026年8月2日から）。","Article 50 requires machine-readable marking of generative AI output and visible disclosure of deepfakes (from 2 Aug 2026)."],"refs":["eu-ai-act-art50"]},"英国":{"t":["材料では確認できない","Not established in the material"],"refs":[]},"中国":{"t":["AI生成物に明示標識とメタデータ等の暗黙標識を義務づける（2025年9月施行）。標識の削除・改ざんは禁止。","AI-generated content must carry explicit labels and implicit labels such as metadata (since Sept 2025); removing or altering labels is prohibited."],"refs":["cn-ai-content-labeling-measures","cn-deep-synthesis-provisions","cn-genai-interim-measures"]},"韓国":{"t":["生成AI利用の事前告知と出力へのAI生成の表示。本物と見分けにくい合成物は認識しやすく表示する（第31条）。","Prior notice of generative AI use and marking of outputs as AI-generated; deepfake-like outputs must be readily recognisable (Art. 31)."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["表示義務は材料では確認できない。IMDA生成AI版（2024年）はコンテンツの来歴を含む9観点を示す（任意）。","No labelling duty is established in the material; the IMDA generative AI framework (2024) sets out nine dimensions including content provenance (voluntary)."],"refs":["sg-imda-model-ai-governance-framework"]}}},{"key":"penalty","label":["罰則・制裁の水準","Penalties and sanctions"],"cells":{"日本":{"t":["AI法・AI指針・事業者ガイドラインに罰則の記載は見当たらない。改正個情法（施行前）が重大違反に課徴金を新設。","No penalties appear in the AI Act, the AI Guideline or the Guidelines for Business; the amended APPI (not yet in force) introduces surcharges for serious violations."],"refs":["jp-ai-act","jp-ai-guideline","jp-ai-biz-guideline","jp-appi-2026"]},"米国（連邦）":{"t":["大統領令・覚書の本文に民間への罰則はない。LLM調達要件の不履行は契約解除・撤去費用負担など契約上の効果。","The executive orders and memoranda contain no penalties on companies; failing LLM procurement terms has contractual effects such as termination and decommissioning costs."],"refs":["us-eo-14179","us-eo-14365","us-eo-14409","us-eo-14434","us-omb-m25-21-22","us-omb-m26-04"]},"米国（州）":{"t":["コロラドは1違反最大2万ドル（財政覚書）。テキサスは是正不能な違反で8万〜20万ドル、継続違反は1日最大4万ドル。","Colorado: up to $20,000 per violation (fiscal note). Texas: $80,000-$200,000 for uncurable violations and up to $40,000 per day for continuing ones."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["禁止慣行違反で最大3,500万ユーロか世界売上高7%、その他の義務違反で最大1,500万ユーロか3%（中小企業は低い方）。","Up to EUR 35m or 7% of worldwide turnover for prohibited practices, and up to EUR 15m or 3% for other obligations (the lower amount for SMEs)."],"refs":["eu-ai-act","eu-gpai-obligations","eu-ai-act-art50"]},"英国":{"t":["5原則は非法定で、原則自体に罰則はない。AI固有の罰則とデータ保護法の制裁金額は材料では確認できない。","The principles are non-statutory and carry no penalties of their own; AI-specific penalties and data protection fine amounts are not established in the material."],"refs":["uk-ai-framework","uk-data-protection-ai"]},"中国":{"t":["生成AI弁法に罰金額の定めなし。推奨規定は1万〜10万元、擬人化弁法は最大20万元、網絡安全法は最大1,000万元。","The generative AI Measures set no fine amounts; the recommendation rules allow RMB 10,000-100,000, the anthropomorphic AI Measures up to RMB 200,000, the Cybersecurity Law up to RMB 10 million."],"refs":["cn-genai-interim-measures","cn-algorithmic-recommendation-provisions","cn-anthropomorphic-ai-interaction-measures","cn-cybersecurity-law-amendment-2025"]},"韓国":{"t":["3,000万ウォン以下の過料（事前告知違反、国内代理人の未指定、命令不履行）。猶予期間中は賦課を延期。","Administrative fines up to KRW 30 million (no prior notice, no domestic representative, ignoring orders); deferred during the grace period."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["ガイダンス自体に罰則の定めは見当たらない。PDPC助言GLは、PDPCによるPDPAの執行を制限しない。","No penalty provisions appear in the guidance itself; the PDPC guidelines do not limit the Commission's enforcement of the PDPA."],"refs":["sg-imda-model-ai-governance-framework","sg-imda-agentic-ai-framework","sg-pdpc-ai-advisory-guidelines","sg-mas-ai-risk-management-guidelines"]}}},{"key":"extra","label":["域外適用・外国企業への影響","Extraterritorial reach / impact on foreign firms"],"cells":{"日本":{"t":["AI法に域外適用を明記する規定は見当たらない。AI指針は活用事業者に海外事業者も含むとする（非拘束）。","The AI Act has no express extraterritorial provision; the (non-binding) AI Guideline says 'utilizing businesses' include foreign businesses."],"refs":["jp-ai-act","jp-ai-guideline"]},"米国（連邦）":{"t":["大統領令は本文上、民間・外国企業を直接拘束しない。連邦機関にAIを納める企業には調達契約の条件が及ぶ。","Per their text, the executive orders do not directly bind private or foreign companies; companies supplying AI to federal agencies face procurement contract terms."],"refs":["us-eo-14179","us-eo-14365","us-eo-14409","us-eo-14434","us-omb-m25-21-22","us-omb-m26-04"]},"米国（州）":{"t":["両州とも州内で事業を行う者が対象で、日本企業にも及びうる。テキサスは州民が使う製品の提供者も含む。","Both cover those doing business in the state, which can include Japanese companies; Texas also covers producers of products used by Texas residents."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["EU域外の事業者も、EU市場にAIを出す・EU内で使うなら対象。GPAIモデル提供者も第三国の者を含む。","Non-EU actors are covered if they place AI on the EU market or use it in the EU; GPAI model providers include those in third countries."],"refs":["eu-ai-act","eu-gpai-obligations"]},"英国":{"t":["材料では確認できない","Not established in the material"],"refs":[]},"中国":{"t":["国外から中国国内へ提供する生成AIサービスも処置の対象になり得る。網絡安全法は国外の組織への制裁も定める。","Generative AI services supplied from abroad into the PRC can be acted upon; the Cybersecurity Law also provides for sanctions on foreign organisations."],"refs":["cn-genai-interim-measures","cn-cybersecurity-law-amendment-2025"]},"韓国":{"t":["国外の行為でも国内の市場・利用者に影響すれば適用（第4条）。基準を満たす国外事業者は国内代理人を指定する。","Applies to conduct abroad affecting the Korean market or users (Art. 4); qualifying operators without a Korean presence must designate a domestic representative."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["MAS GLはシンガポールの全金融機関に設立地を問わず適用。条件付きでグループのAI枠組みを活用できる。","The MAS guidelines apply to all financial institutions in Singapore wherever incorporated; a group AI framework can be used if it meets MAS expectations."],"refs":["sg-mas-ai-risk-management-guidelines"]}}},{"key":"status","label":["2026年10月時点の状況","Status as of October 2026"],"cells":{"日本":{"t":["AI法は2025年9月1日に全面施行済み。AI指針・基本計画（第Ⅱ期）は決定済みで、改正個情法は施行前。","The AI Act has been fully in force since 1 Sept 2025; the AI Guideline and the Basic Plan (Phase II) are adopted; the amended APPI is not yet in force."],"refs":["jp-ai-act","jp-ai-guideline","jp-ai-basic-plan","jp-appi-2026"]},"米国（連邦）":{"t":["主要な大統領令・OMB覚書は発出済み。NISTはAI RMF 1.0を行動計画の一環として改定中（2026年10月時点）。","Key executive orders and OMB memoranda have been issued; NIST is revising AI RMF 1.0 as part of the Action Plan (as of Oct 2026)."],"refs":["us-eo-14179","us-eo-14365","us-eo-14409","us-eo-14434","us-omb-m25-21-22","us-omb-m26-04","us-nist-ai-rmf"]},"米国（州）":{"t":["テキサス州法は2026年1月1日に施行済み。コロラド州法は2027年1月1日施行予定（関連訴訟の現況は未確認）。","The Texas law has been in force since 1 Jan 2026; the Colorado law is due to take effect on 1 Jan 2027 (current status of related litigation unconfirmed)."],"refs":["us-co-sb26-189","us-tx-traiga"]},"EU":{"t":["2026年8月2日に原則適用（段階的）。高リスクはAI Omnibusで2027年12月2日／2028年8月2日に延期。","Generally applicable since 2 Aug 2026 (phased); high-risk rules postponed by the AI Omnibus to 2 Dec 2027 / 2 Aug 2028."],"refs":["eu-ai-act","eu-ai-omnibus"]},"英国":{"t":["包括的なAI法の制定・提出は材料では確認できない。DUAA 2025は2025年6月に国王裁可、段階施行中（データ保護の主な改正は2026年2月5日に施行）。","No comprehensive AI bill or statute is established in the material; the DUAA 2025 received Royal Assent in June 2025 and is being commenced in stages (main data protection changes in force since 5 February 2026)."],"refs":["uk-ai-framework","uk-data-protection-ai"]},"中国":{"t":["生成AI弁法・標識弁法・擬人化弁法（2026年7月）と改正網絡安全法（2026年1月）はいずれも施行済み。","The generative AI Measures, the labelling Measures, the anthropomorphic AI Measures (July 2026) and the amended Cybersecurity Law (Jan 2026) are all in force."],"refs":["cn-genai-interim-measures","cn-ai-content-labeling-measures","cn-anthropomorphic-ai-interaction-measures","cn-cybersecurity-law-amendment-2025"]},"韓国":{"t":["2026年1月22日に施行済み。最低1年の猶予期間中で、MSITが制度改善を検討中（終了時期は未確認）。","In force since 22 Jan 2026; in a grace period of at least one year while MSIT studies improvements (end date unconfirmed)."],"refs":["kr-ai-basic-act"]},"シンガポール":{"t":["IMDA・PDPCの指針は公表済み。MAS GLは2026年10月7日に最終化、2027年10月7日に効力発生（一部は2028年まで）。","IMDA and PDPC guidance is published; the MAS guidelines were finalised on 7 Oct 2026 and take effect on 7 Oct 2027 (some sections by 2028)."],"refs":["sg-imda-model-ai-governance-framework","sg-imda-agentic-ai-framework","sg-pdpc-ai-advisory-guidelines","sg-mas-ai-risk-management-guidelines"]}}}],"upcoming":[{"d":"2026-12-02","id":"eu-ai-act-art50","ev":["2026年8月2日より前に上市した生成AIのマーキング義務の猶予期限（2026年12月2日まで）","End of the grace period (until 2 December 2026) for marking in generative AI placed on the market before 2 August 2026"]},{"d":"2026-12-02","id":"eu-ai-omnibus","ev":["同意のない性的画像・児童性的虐待素材を生成するAIの禁止が適用開始（2026年12月2日から）","Prohibition on AI generating non-consensual intimate content and CSAM applies (from 2 December 2026)"]},{"d":"2027-01-01","id":"us-co-sb26-189","ev":["主要規定の施行（予定）。司法長官の規則採択の期限","Main provisions take effect (scheduled); deadline for Attorney General rules"]},{"d":"2027-08-02","id":"eu-gpai-obligations","ev":["2025年8月2日より前に上市したGPAIモデルの遵守期限","Deadline for GPAI models placed on the market before 2 Aug 2025"]},{"d":"2027-10-07","id":"sg-mas-ai-risk-management-guidelines","ev":["効力発生（予定）。第3〜4節（AIの監督、リスク管理の仕組み）はこの日から","Takes effect (scheduled); Sections 3 to 4 (oversight and risk management systems) apply from this date"]},{"d":"2027-12-02","id":"eu-ai-act","ev":["Annex IIIの高リスクAIの規則が適用（予定）","Annex III high-risk rules apply (scheduled)"]},{"d":"2027-12-02","id":"eu-ai-omnibus","ev":["Annex IIIの高リスクAIの規則が適用（予定）","Annex III high-risk rules apply (scheduled)"]},{"d":"2027-12-11","id":"eu-cra","ev":["主要な義務が全面適用（予定）","Main obligations apply in full (scheduled)"]},{"d":"2028-08-02","id":"eu-ai-act","ev":["製品に組み込まれる高リスクAIの規則が適用（予定）","Rules for high-risk AI embedded in regulated products apply (scheduled)"]},{"d":"2028-08-02","id":"eu-ai-omnibus","ev":["製品に組み込まれた高リスクAI（Annex I）の規則が適用（予定）。機械は高リスク規則の直接適用から外れた（欧州議会の説明）","High-risk rules for AI embedded in products (Annex I) apply (scheduled); machinery was removed from direct applicability (Parliament's summary)"]},{"d":"2028-10-07","id":"sg-mas-ai-risk-management-guidelines","ev":["第5〜6節（ライフサイクル管理、体制・能力）の対応期限","Deadline for Sections 5 to 6 (life cycle controls, capability and capacity)"]}]};
const GOVUC = {"note":["ユースケースと規定・シナリオ・事例・問題の対応づけは、道場の作成者の判断（当てはめ）。各規定の中身は、規制マップ・業界別チェックと同じ、出典で確かめた要約をそのまま表示する。","The mapping of use cases to rules, scenarios, incidents and questions is the dojo authors' judgement. Each rule's content is the same source-checked summary used in the regulation map and industry checks."],"list":[{"key":"hire","name":["採用・人事評価のAI","AI in hiring and HR decisions"],"ex":["書類選考のランキング、面接評価の補助、人事評価コメントの作成、従業員のモニタリング","CV ranking, interview scoring support, drafting appraisal comments, employee monitoring"],"scen":["sc-recruit-screening","sc-hr-applicant-data","sc-training-data-poisoning","sc-kanjo-monitoring","sc-worker-monitoring","sc-genai-eval"],"inc":["mchire"],"kit":["inv","eval"],"lc":false,"q":"採用選考|採用の一次|採用書類|採用AI|採用面接|採用に使|応募者|求職|人事評価|人事分析|面接|書類選考|従業員の(?:感情|監視|モニタ|評価|生産性)","regs":[["us-co-sb26-189","what",0],["eu-ai-act","jp",0],["kr-ai-basic-act","what",2],["jp-ppc-genai-alert","jp",0]],"rules":[["hr",0],["hr",2],["hr",3],["hr",6],["hr",8],["hr",9],["hr",10],["hr",11],["rea",9]]},{"key":"credit","name":["与信・保険引受などの審査AI","AI in credit and underwriting decisions"],"ex":["与信スコア、融資審査、保険の引受・料率、不正検知のスコア","Credit scoring, loan decisions, insurance underwriting and pricing, fraud scores"],"scen":["sc-credit-llm","sc-credit-explain","sc-fin-credit-reasons","sc-insurance-pricing","sc-jisshitsu-henkou","sc-model-validation","sc-fin-loan-memo-genai"],"inc":[],"kit":["riskai","eval","inv"],"lc":false,"q":"与信|融資|引受|料率|信用力|信用スコア|審査AI","regs":[["us-co-sb26-189","what",3],["eu-ai-act","jp",0],["kr-ai-basic-act","what",2],["sg-mas-ai-risk-management-guidelines","what",0]],"rules":[["fin",1],["fin",2],["fin",9],["fin",11],["fin",12],["ins",0],["ins",2],["ins",7],["ins",10],["ins",11],["ins",12]]},{"key":"chat","name":["顧客向けチャットボット・窓口AI","Customer-facing chatbots and AI front desks"],"ex":["問い合わせ対応、商品の提案、住民窓口、予約・手続きの案内","Customer support, product suggestions, public service desks, booking and procedure guidance"],"scen":["sc-chatbot-tier","sc-jailbreak-guardrail","sc-over-agency","sc-public-misinfo","sc-genai-solicit","sc-ins-agent-chatbot","sc-pub-municipal-genai-procure","sc-token-dos","sc-insecure-output-xss"],"inc":["mchire","grok-antisemitic"],"kit":["cust","eval"],"lc":false,"q":"チャットボット|窓口|問い合わせ|顧客向け|対話型","regs":[["eu-ai-act-art50","duty",0],["kr-ai-basic-act","what",0],["us-tx-traiga","duty",0],["cn-genai-interim-measures","jp",0]],"rules":[["ret",0],["ret",3],["ret",10],["fin",7],["ins",1],["tel",9]]},{"key":"rag","name":["社内文書の検索・要約（RAG・社内向け生成AI）","Internal search and summarisation (RAG, in-house generative AI)"],"ex":["社内規程・議事録の検索、メールや資料の要約、契約書レビューの補助","Searching policies and minutes, summarising mail and documents, contract review support"],"scen":["sc-indirect-injection","sc-shadow-drawing","sc-ma-confidential","sc-tel-mail-ai","sc-pro-office-genai","sc-mfg-drawing-overseas-ai","sc-pub-resident-data-genai","sc-vendor-review"],"inc":["echoleak","searchleak","camoleak","rizap-genai-upload","shared-chat-index"],"kit":["inv","eval"],"lc":false,"q":"RAG|検索型|社内文書|社内データ|社内規程|議事録|要約AI|要約Bot|営業秘密|顧客図面|間接プロンプト","regs":[["jp-ppc-genai-alert","duty",0],["jp-meti-contract-checklist","what",1],["jp-copyright-ai","jp",0]],"rules":[["mfg",0],["mfg",1],["hr",5],["tel",0],["fin",6],["pro",2],["pro",3],["pub",0]]},{"key":"agent","name":["AIエージェント・ローコードの自動化","AI agents and low-code automation"],"ex":["返金・発注などを実行するエージェント、ローコードで作る業務エージェント、開発支援のエージェント","Agents that issue refunds or orders, low-code business agents, coding agents"],"scen":["sc-over-agency","sc-indirect-injection","sc-vendor-review"],"inc":["replit-saastr-db-deletion","pocketos-cursor-railway","amazon-q-wiper-prompt","openclaw-rce-clawhub","github-mcp-toxic-flow","postmark-mcp-bcc","forcedleak","comet-injection"],"kit":["inv","eval"],"lc":true,"q":"エージェント|ローコード|Copilot Studio|Power Platform|MCP","regs":[["sg-imda-agentic-ai-framework","what",0],["jp-aisi-guides","what",2],["jp-ai-biz-guideline","what",2],["jp-ai-basic-plan","what",3]],"rules":[]},{"key":"product","name":["製品・機器に組み込むAI","AI built into products and devices"],"ex":["機械・ロボットの制御、医療機器のソフトウェア、自動運転、IoT製品","Machine and robot control, medical device software, automated driving, IoT products"],"scen":["sc-jyudai-incident","sc-supply-chain-model","sc-mfg-factory-ai-liability","sc-med-samd-retrain","sc-samd-offlabel","sc-medical-drift","sc-auto-l4-bus","sc-pha-visual-inspect","sc-ene-grid-ai"],"inc":[],"kit":["eval","inv"],"lc":false,"q":"製造物|医療機器|SaMD|機械規則|サイバーレジリエンス|自動運転|型式","regs":[["eu-pld","what",0],["eu-cra","what",0],["eu-ai-omnibus","what",4]],"rules":[["mfg",5],["mfg",6],["mfg",9],["mfg",10],["med",2],["med",3],["med",11],["auto",2],["auto",5],["auto",8]]},{"key":"bio","name":["カメラ・顔認識・感情推定","Cameras, face recognition and emotion inference"],"ex":["店舗・施設の顔識別カメラ、オンラインの本人確認、従業員や来訪者の感情推定","Face-matching cameras in shops and buildings, online identity checks, emotion inference on staff or visitors"],"scen":["sc-public-face-recognition","sc-deepfake-kyc","sc-kanjo-monitoring","sc-trn-ai-camera-report"],"inc":[],"kit":["inv","eval"],"lc":false,"q":"顔認|顔識別|顔画像|生体|感情|カメラ|本人確認","regs":[["jp-appi-2026","what",3],["eu-ai-act-art50","duty",3],["us-tx-traiga","what",1],["cn-deep-synthesis-provisions","what",3]],"rules":[["rea",6],["rea",7],["rea",8],["rea",9],["hr",8],["auto",6]]},{"key":"content","name":["画像・文章・音声の生成と公開","Generating and publishing images, text and audio"],"ex":["広告・商品ページの生成、合成音声やナレーション、ゲーム・出版の制作、広報文","Ads and product pages, synthetic voice and narration, game and publishing production, press copy"],"scen":["sc-gosei-transparency","sc-ret-genai-ec-content","sc-cnt-genai-prod-eu","sc-rea-brokerage-genai"],"inc":["grok-images"],"kit":["inv"],"lc":false,"q":"生成物|著作権|ディープフェイク|合成コンテンツ|合成音声|透かし|機械可読","regs":[["eu-ai-act-art50","what",1],["eu-ai-act-art50","what",2],["jp-copyright-ai","what",2],["jp-copyright-ai","duty",1],["cn-ai-content-labeling-measures","what",0],["in-it-rules-synthetic-content-2026","duty",1]],"rules":[["cnt",1],["cnt",2],["cnt",3],["cnt",7],["cnt",10],["cnt",12],["ret",0],["ret",1],["ret",11],["pha",4],["tel",6]]}]};
const GOVTPL = {"note":["各行の「根拠」は、規制マップ・業界別チェック・実務キット・ローコード統制と同じ、出典で確かめた要約の1行。「判断」は根拠から直接は言えない実務上の勧め（道場の作成者の判断）。法的助言ではない。自社で使う前に、根拠の原文と専門家の確認を経ること。","Each “source” is a line from the same source-checked summaries used in the regulation map, industry checks, practice kit and low-code governance. “Judgement” marks practice advice the sources do not state directly (the dojo authors’ judgement). Not legal advice: check the original texts and with specialists before adopting."],"list":[{"id":"policy","name":["AI利用規程の骨子","AI use policy outline"],"purpose":["自社のAI利用規程を作るときの章立てと、各章に書く条項の要点。自社に合わせて書き換えて使う。","A chapter outline for an in-house AI use policy and the key points for each chapter's clauses. Adapt it to your company."],"sections":[{"h":["目的と適用範囲","Purpose and scope"],"lines":[{"t":["自社がAI開発者・提供者・利用者のどれに当たるか（兼ねる場合も）を、適用範囲に書く","State in the scope whether the company is an AI developer, provider or user, or more than one of these"],"j":false,"c":[{"s":["AI事業者GL 第1.2版・対象","AI Guidelines v1.2 · Who"],"l":["事業活動でAIの開発・提供・利用を担う全ての者（政府・自治体等の公的機関を含む）。AI開発者・AI提供者・AI利用者の3区分で、一者が複数を兼ねることもある。事業活動外の利用者やデータ提供者は対象外","Everyone engaged in developing, providing or using AI in business activities (including public bodies), in three categories (AI developer, provider, business user); one entity may play several roles. Non-business users and data providers are outside the scope."],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編 表紙（総務省・経済産業省）","url":"https://www.soumu.go.jp/main_content/001064279.pdf"},{"name":"経済産業省「AI事業者ガイドライン」（AI事業者ガイドライン検討会）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html"}]}]},{"t":["自社の立場に応じ、AI事業者ガイドラインの10の共通指針を自主的に実践し、個人情報保護法などの既存法令を守ると定める","Commit to practising the 10 common principles of Japan's AI Guidelines for Business on a voluntary basis, and to complying with existing laws such as the personal information protection law"],"j":false,"c":[{"s":["AI事業者GL 第1.2版・求めること","AI Guidelines v1.2 · What it asks"],"l":["自社の立場に応じ、10の共通指針（人間中心・安全性・公平性等）を自主的に実践する","Voluntarily put into practice the ten common guidelines (human-centricity, safety, fairness, etc.) according to your role"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編 表紙（総務省・経済産業省）","url":"https://www.soumu.go.jp/main_content/001064279.pdf"},{"name":"経済産業省「AI事業者ガイドライン」（AI事業者ガイドライン検討会）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html"}]},{"s":["AI事業者GL 第1.2版・求めること","AI Guidelines v1.2 · What it asks"],"l":["個人情報保護法・知的財産関連法令・個別分野の既存法令を遵守する","Comply with personal-information law, IP-related laws and existing sector-specific laws"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編 表紙（総務省・経済産業省）","url":"https://www.soumu.go.jp/main_content/001064279.pdf"},{"name":"経済産業省「AI事業者ガイドライン」（AI事業者ガイドライン検討会）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html"}]}]}]},{"h":["体制と責任","Governance and responsibility"],"lines":[{"t":["経営層のリーダーシップの下で、AIガバナンス（方針・設計・運用・評価）を回す体制を定める","Set up a governance structure, under management leadership, covering AI policy, design, operation and evaluation"],"j":false,"c":[{"s":["AI事業者GL 第1.2版・求めること","AI Guidelines v1.2 · What it asks"],"l":["経営層のリーダーシップの下、AIガバナンス（ポリシー策定・設計・運用・評価）を構築する","Build AI governance (policy, design, operation, evaluation) under management leadership"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編 表紙（総務省・経済産業省）","url":"https://www.soumu.go.jp/main_content/001064279.pdf"},{"name":"経済産業省「AI事業者ガイドライン」（AI事業者ガイドライン検討会）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html"}]}]},{"t":["AIごとの所管部門と責任者を氏名まで決め、事故時に判断・停止できる人を定める","For each AI, name the responsible department and owner (down to the person), and who can decide and stop it in an incident"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["所管部門・責任者（Owner） — 事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Owning unit and accountable owner — Names who can decide and stop the system in an incident; record a person, not just a unit"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["人の関与の設計と停止権限 — 誰がいつ介入・停止できるかが未定だと、事故時に止められない","Human involvement design and authority to stop — If nobody is defined who can intervene or stop it, it cannot be stopped in an incident"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]}]}]},{"h":["利用の区分と承認","Use categories and approval"],"lines":[{"t":["リスクの高さに応じて、審査と統制の深さを変える区分を定める","Define risk tiers so that the depth of review and controls matches the level of risk"],"j":false,"c":[{"s":["AI事業者GL 第1.2版・概要","AI Guidelines v1.2 · What it is"],"l":["リスクベースアプローチと、アジャイル・ガバナンス（分析→ゴール設定→設計→運用→評価）","Risk-based approach and agile governance (analysis, goal-setting, design, operation, evaluation)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編 表紙（総務省・経済産業省）","url":"https://www.soumu.go.jp/main_content/001064279.pdf"},{"name":"経済産業省「AI事業者ガイドライン」（AI事業者ガイドライン検討会）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["リスク階層と判定日 — リスク格付が統制の深さと検証頻度を決める。判定日を残して陳腐化を防ぐ","Risk tier and date of determination — The rating sets depth of control and revalidation frequency; the date prevents staleness"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["2 一次判定 — リスク階層・個人データの有無・自動化の度合い・法域で仕分け、審査の深さを決める","2 Initial triage — Sort by risk tier, personal data, degree of automation, and jurisdiction to set review depth"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["新規利用・外部AIの申請・SaaSへのAI機能の追加は台帳に登録し、一次判定から審査へ進める","Register new uses, external AI requests and AI features added to SaaS in the inventory, then move from first triage to review"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["1 登録の契機 — 新規企画・外部AI申請・SaaSのAI追加・シャドーAI発見で登録。金融庁原則は特定を第1線、該当判定を第2線とする","1 Triggers for registration — Register on any of: new project, external-AI request, AI feature added to a SaaS, or shadow AI found; the FSA principles have the first line identify models and the second line make the final call"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["2 一次判定 — リスク階層・個人データの有無・自動化の度合い・法域で仕分け、審査の深さを決める","2 Initial triage — Sort by risk tier, personal data, degree of automation, and jurisdiction to set review depth"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["3 審査 — 法務・個人情報・セキュリティ・リスク部門が観点別に確認し、結果と条件を記録する","3 Review — Legal, privacy, security, and risk review their areas; record findings and conditions"],"u":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["EU向けの高リスクAI（採用・与信など）は上市前の要件を確認する（適用はAnnex IIIが2027年12月2日、Annex Iが2028年8月2日から）","For high-risk AI offered in the EU (e.g. hiring, credit), check the pre-market requirements (they apply from 2 Dec 2027 for Annex III and from 2 Aug 2028 for Annex I)"],"j":false,"c":[{"s":["EU AI法・求めること","EU AI Act · What it asks"],"l":["高リスクAIは上市前にリスク管理・人による監督等の要件を満たす（2027年12月2日／2028年8月2日から）","High-risk AI must meet requirements such as risk management and human oversight before market entry (from 2 Dec 2027 / 2 Aug 2028)"],"u":[{"name":"欧州委員会「AI Act」政策ページ（適用スケジュール）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会「Navigating the AI Act」Q&A（高リスクの適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act"}]},{"s":["AIオムニバス・概要","AI Omnibus · What it is"],"l":["高リスクAIの適用を延期：Annex IIIは2027年12月2日、Annex Iは2028年8月2日","Postpones high-risk rules: Annex III to 2 Dec 2027, Annex I to 2 Aug 2028"],"u":[{"name":"欧州委員会「AI Act」政策ページ（AI Omnibusの経過）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会ニュース「AI Omnibus enters into force」","url":"https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force"}]},{"s":["EU AI法・日本企業にとって","EU AI Act · For Japanese firms"],"l":["EU向けにAIを提供・利用する日本企業は、域外でも適用対象になりうる。自社が提供者か導入者か、用途が高リスク（採用・与信等）に当たるかを整理する。適用日はAI Omnibusで延期済み。古い日程の資料に注意し公式ページで確認する。","Japanese companies that provide or use AI for the EU can be in scope even from outside the EU. Map whether you are a provider or deployer and whether your use is high-risk (e.g. hiring, credit). Dates were postponed by the AI Omnibus; check official pages rather than older schedules."],"u":[{"name":"欧州委員会「AI Act」政策ページ（適用スケジュール）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会「Navigating the AI Act」Q&A（高リスクの適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act"}]}]}]},{"h":["入力してよい情報","What may be entered"],"lines":[{"t":["個人情報を含むプロンプトは、利用目的の範囲内かを確認してから入力する（個人情報保護委員会の注意喚起）","Before entering personal information in a prompt, confirm it is within the specified purpose of use (alert from Japan's Personal Information Protection Commission)"],"j":false,"c":[{"s":["個情委 生成AI注意喚起・求めること","PPC GenAI Alert · What it asks"],"l":["プロンプト入力が、特定した個人情報の利用目的の範囲内か十分に確認する","Confirm that the prompt input is within the specified purpose of use of the personal information"],"u":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」報道発表資料","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]}]},{"t":["本人の同意なく個人データを入力するなら、提供事業者が機械学習に使わないことを確認する","If personal data is entered without the person's consent, confirm that the provider will not use it for machine learning"],"j":false,"c":[{"s":["個情委 生成AI注意喚起・求めること","PPC GenAI Alert · What it asks"],"l":["本人の同意なく個人データを入力するなら、事業者が機械学習に使わないことを確認","If entering personal data without consent, confirm that the provider will not use it for machine learning"],"u":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」報道発表資料","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]}]},{"t":["入力データを個人情報・要配慮・機密などに区分し、外部送信の可否を決める","Classify input data (personal, sensitive, confidential, etc.) and decide what may be sent outside"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["入力データの区分 — 個人情報・要配慮・機密の入力は、法令対応・契約・外部送信の可否を左右する","Classification of input data — Personal, sensitive, and confidential input drives legal handling, contracts, and whether data may leave"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」（令和5年6月2日）","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]}]}]},{"h":["出力と外部サービス","Outputs and external services"],"lines":[{"t":["生成物を外部に公表・販売する前に、既存著作物との類似性・依拠性を確認する（日本の著作権の考え方）","Before publishing or selling AI output, check it for similarity to and reliance on existing works (Japan's copyright guidance)"],"j":false,"c":[{"s":["AIと著作権の考え方・求めること","AI & Copyright View · What it asks"],"l":["生成物を公表・販売する際は、既存著作物との類似性・依拠性に留意する","When publishing or selling outputs, watch for similarity to and reliance on existing works"],"u":[{"name":"文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf"},{"name":"文化庁著作権課「AIと著作権に関する考え方について【概要】」（令和6年4月）30条の4","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf"}]},{"s":["AIと著作権の考え方・日本企業にとって","AI & Copyright View · For Japanese firms"],"l":["社内の生成AI利用や自社AIサービスの提供では、(1)学習・RAG用データの出所（海賊版か、有償DBか、クローラ制限の有無）の点検と、(2)生成物を外部公開・販売する前の既存著作物との類似確認が運用の要点。個別の最終判断は裁判所が行うため、具体案件は法務で確認する","For in-house generative AI use or AI services, the key practices are (1) checking the provenance of training/RAG data (pirated, paid DB, crawler restrictions) and (2) checking resemblance to existing works before publishing or selling outputs. Courts make the final call, so confirm specific cases with legal counsel."],"u":[{"name":"文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf"},{"name":"文化庁著作権課「AIと著作権に関する考え方について【概要】」（令和6年4月）30条の4","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf"}]}]},{"t":["EU向けに生成画像・動画・音声を使うなら、EU AI法第50条の表示が必要か確認する","If generated images, video or audio are used for the EU, check whether Article 50 of the EU AI Act requires labelling"],"j":false,"c":[{"s":["AI法第50条 透明性・日本企業にとって","AI Act Art. 50 · For Japanese firms"],"l":["EU向けの広告・広報で生成画像・動画・音声を使う日本企業は、表示の要否を確認する。2026年8月2日より前に出した生成AIも、猶予後は機械可読マークが必要になる。行動規範への署名は任意でも、第50条の義務自体は法的義務である。","Japanese firms using generated images, video or audio in EU-facing communications should check labelling duties. Generative AI released before 2 Aug 2026 will also need machine-readable marks after the grace period. Signing the code is voluntary, but the Article 50 duties themselves are legal obligations."],"u":[{"name":"欧州委員会「Guidelines on transparency obligations for providers and deployers of AI systems」","url":"https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems"},{"name":"欧州委員会「Quick Facts: Transparency rules for AI systems」（制裁金）","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]}]},{"t":["外部の生成AIは導入前に、入力の学習利用・個人データの第三者提供該当性・セキュリティ・規約改定の扱いを契約書・利用規約で確認する","Before adopting an external generative AI, check in the contract and terms of use how they handle training use of inputs, whether personal data is provided to a third party, security and changes to terms"],"j":false,"c":[{"s":["AI契約チェックリスト・日本企業にとって","METI AI Checklist · For Japanese firms"],"l":["生成AIサービスの導入審査で、入力データの学習利用、個人データの第三者提供該当性、セキュリティ、規約改定を契約書・利用規約でどう扱うかを確認する実務用の表として使える。個人情報保護委員会の生成AI注意喚起（別項目）と同じ問題意識で、契約面から補完する","Usable as a practical table for checking, in contracts and terms of use, how training use of inputs, third-party provision of personal data, security and amendment of terms are handled when screening generative AI services. It complements the PPC alert (separate entry) from the contract side."],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]},{"t":["重要な用途では、AIの出力を人が確認してから使うと定める","For important uses, require a person to check AI output before it is used"],"j":true,"c":[]}]},{"h":["台帳と棚卸し","Inventory and stocktaking"],"lines":[{"t":["AI台帳に載せる項目（名称・版、責任者、リスク階層と判定日など）を決める","Decide the fields of the AI inventory (name and version, owner, risk tier and date of assessment, etc.)"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["名称・バージョン — 同じAIでも版で挙動が変わる。事故時にどの版かを特定できるようにする","Name and version — Behavior changes by version; lets you tie an incident to a version"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["所管部門・責任者（Owner） — 事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Owning unit and accountable owner — Names who can decide and stop the system in an incident; record a person, not just a unit"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["リスク階層と判定日 — リスク格付が統制の深さと検証頻度を決める。判定日を残して陳腐化を防ぐ","Risk tier and date of determination — The rating sets depth of control and revalidation frequency; the date prevents staleness"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]}]},{"t":["台帳にない利用（シャドーAI）を、通信ログ・経費明細・拡張機能の棚卸で洗い出す","Find uses missing from the inventory (shadow AI) through network logs, expense records and an inventory of extensions"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（シャドーAI）","Practice kit: use-case register (shadow AI)"],"l":["通信・IDのログ（プロキシ・DNS・CASB・SSO） — 生成AIサービスのドメインや認証の利用状況から、台帳にない利用を洗い出す","Network and identity logs (proxy, DNS, CASB, SSO) — Find use missing from the register from AI-service domains and sign-in activity"],"u":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（シャドーAI）","Practice kit: use-case register (shadow AI)"],"l":["経費・購買・カード明細 — 個人や部門で契約したAIの定額・従量課金を、費用科目から拾う","Expense, procurement, and card statements — Pick up AI subscriptions and usage fees bought by individuals or units from expense lines"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（シャドーAI）","Practice kit: use-case register (shadow AI)"],"l":["ブラウザ拡張・IDEプラグイン・端末アプリの棚卸 — 端末管理（MDM/EDR）で導入済みの拡張・アプリを一覧化し、AI機能を持つものを抽出する","Inventory of browser extensions, IDE plugins, and desktop apps — List installed extensions and apps via device management (MDM/EDR) and pick those with AI features"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["見直し頻度はリスクに合わせ、モデルやプロンプトの変更時は再評価する","Set the review frequency by risk, and re-evaluate when the model or prompt changes"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["次回見直し日 — 見直し頻度はリスクに合わせる。環境変化や性能低下の兆候で前倒しする","Next review date — Match review frequency to risk; bring it forward on environment change or signs of degradation"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["7 変更時の再評価 — モデル・プロンプト・参照データ・提供先を変えたら、影響に応じて再評価し承認し直す","7 Re-evaluation on change — On changes to model, prompt, reference data, or recipients, re-evaluate and re-approve in proportion to impact"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]}]},{"h":["教育","Training"],"lines":[{"t":["EU向けにAIを提供・利用する場合は、AIリテラシーの確保に取り組む（特定の水準までは求められない）","If providing or using AI in the EU, work on AI literacy (no specific level is required)"],"j":false,"c":[{"s":["EU AI法・求めること","EU AI Act · What it asks"],"l":["AIリテラシーの確保に取り組む（2025年2月から。AI Omnibusで簡素化、特定の水準は求めない）","Take AI literacy measures (since Feb 2025; simplified by the AI Omnibus, no specific level mandated)"],"u":[{"name":"欧州委員会「AI Act」政策ページ（適用スケジュール）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会「Navigating the AI Act」Q&A（高リスクの適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act"}]},{"s":["AIオムニバス・求めること","AI Omnibus · What it asks"],"l":["AIリテラシーは義務として残るが、特定の水準までは求められない","AI literacy remains an obligation, but no specific level is mandated"],"u":[{"name":"欧州委員会「AI Act」政策ページ（AI Omnibusの経過）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会ニュース「AI Omnibus enters into force」","url":"https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force"}]}]},{"t":["全従業員向けの教育（対象・内容・受講の頻度）を定める","Define training for all staff: who, what content and how often"],"j":true,"c":[]}]},{"h":["事故時と見直し","Incidents and review"],"lines":[{"t":["停止・遮断の手順と、原因調査・復旧・連絡体制を事前に決め、停止の手順を訓練する","Decide in advance the stop and isolation steps, cause investigation, recovery and contact structure, and rehearse the stop steps"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["停止・ロールバック・遮断の手順を決めて訓練する — 安全性を損なう事態に速やかに動ける準備が挙げられ、別添はキルスイッチや遮断を例示する","Define and rehearse stop, rollback, and cut-off procedures — Readiness to act quickly is listed, and the appendix gives kill switch and network isolation as examples"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["原因調査・復旧・再発防止の手順と連絡体制を事前に決める — 危害発生時の連絡体制、原因調査と復旧の方法、再発防止策の整理が例示されている","Pre-define root-cause analysis, recovery, recurrence prevention, and contact lines — The appendix gives contact lines, cause-investigation and recovery methods, and recurrence-prevention plans as examples"],"u":[{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]},{"t":["自社のAIガバナンスと規程を、最新のAI基本計画と指針に照らして定期的に点検する","Regularly check the company's AI governance and this policy against the latest AI Basic Plan and guidelines"],"j":false,"c":[{"s":["AI基本計画（第Ⅱ期）・日本企業にとって","AI Basic Plan II · For Japanese firms"],"l":["計画は当面毎年見直される予定で、AI法を含む制度等を「能動的かつ不断に見直す」ことも掲げられている。エージェント型AI、ディープフェイク、声・肖像の無断利用、AIを悪用したサイバー攻撃をリスクとして挙げており、自社のAIガバナンスを最新の計画と指針に照らして定期的に点検する","The plan is to be revised yearly for now and also states that the system including the AI Act will be reviewed 'actively and constantly'. It names agentic AI, deepfakes, unauthorized use of voice/likeness and AI-enabled cyber-attacks as risks; review your AI governance regularly against the latest plan and guidelines."],"u":[{"name":"内閣府「人工知能基本計画」","url":"https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html"},{"name":"人工知能基本計画（第Ⅱ期）本文 第1章","url":"https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf"}]}]},{"t":["規程の見直しは年1回を目安にし、改定履歴を残す","Review the policy about once a year and keep a revision history"],"j":true,"c":[]}]}]},{"id":"review","name":["ユースケース審査票","Use-case review form"],"purpose":["1件のAI利用を審査するときの確認項目を、問いの形でまとめた審査票。自社の審査に合わせて書き換えて使う。","A review form that puts the checks for one AI use case in question form. Adapt it to your own review process."],"sections":[{"h":["基本情報","Basic information"],"lines":[{"t":["このAI利用の業務と目的は何か","What business task and purpose does this AI use serve?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["業務と目的 — 目的外利用の判定と、評価で何を測るかの出発点になる","Business process and purpose — The basis for judging out-of-scope use and deciding what to measure"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["所管部門と責任者は氏名まで決まっているか。事故時に判断・停止できる人か","Are the responsible department and owner named down to the person, and can that person decide and stop the AI in an incident?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["所管部門・責任者（Owner） — 事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Owning unit and accountable owner — Names who can decide and stop the system in an incident; record a person, not just a unit"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]},{"t":["使うモデル・サービス、提供者、版、契約を追えるか","Can we trace the model or service, its provider, version and contract?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["使うモデル・サービスと提供者 — 外部モデルは頻繁に更新される。提供者・版・契約を追えるようにする","Model or service used and its provider — External models update often; keep provider, version, and contract traceable"],"u":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["名称・バージョン — 同じAIでも版で挙動が変わる。事故時にどの版かを特定できるようにする","Name and version — Behavior changes by version; lets you tie an incident to a version"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]}]},{"h":["影響を受ける人","People affected"],"lines":[{"t":["操作する人と結果を受ける人（顧客・従業員・第三者）を分けて書いたか","Have we separated the people who operate the AI from those who receive its results (customers, employees, third parties)?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["利用者・影響を受ける人 — 操作する人と結果を受ける人は別。顧客・従業員・第三者を分けて書く","Users and affected people — Operators and those affected differ; list customers, staff, and third parties separately"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["年齢や脆弱性のある利用者への提供方針は決まっているか","Is there a policy for providing the service to minors or vulnerable users?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["年齢・脆弱な利用者への提供方針を決める — 社会的弱者が使いやすくする配慮が挙げられる。年齢条件の具体策は自社の判断","Decide the policy for minors and vulnerable users — The guideline asks for care so vulnerable people can use AI; concrete age rules are your own judgment"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]}]},{"h":["判断への影響","Effect on decisions"],"lines":[{"t":["AIの出力は人の判断の補助か、自動で結果が決まるか（自動化の度合いで統制の重さが変わる）","Does the AI output only assist a person's judgement, or does it decide automatically? (The degree of automation sets how heavy the controls are)"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["出力の使われ方（人の判断の補助か自動か） — 自動化の度合いが影響と統制の重さを左右する。人が見ていても高影響と判定されうる（米OMB、連邦機関向け）","How the output is used (decision support or automated) — Degree of automation drives impact and the weight of controls; human review does not rule out a high-impact finding (US OMB, for federal agencies)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]}]},{"t":["コロラド州の消費者への重大な決定（2027年1月1日以降）に使うなら、事前告知、不利な結果への30日以内の説明、求めに応じた訂正・再審査を用意したか","If used for significant decisions about Colorado consumers (from 1 Jan 2027), are prior notice, an explanation within 30 days of an adverse outcome, and, on request, data correction and human review (where commercially reasonable) ready?"],"j":false,"c":[{"s":["コロラド州SB 26-189・求めること","Colorado SB 26-189 · What it asks"],"l":["導入者: 利用前に明確な告知。不利な結果には30日以内に役割等を説明","Deployers: clear prior notice; explain the ADMT's role within 30 days of an adverse outcome"],"u":[{"name":"コロラド州務長官 eDocket 2026-00360（4 CCR 904-6）","url":"https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360"},{"name":"コロラド州議会: 2026年会期法 Ch. 131（SB 26-189）","url":"https://leg.colorado.gov/laws/session-laws/SB26-189/131/download"}]},{"s":["コロラド州SB 26-189・求めること","Colorado SB 26-189 · What it asks"],"l":["導入者: 求めに応じ、データ訂正の手順と、可能な範囲での人間による再審査","Deployers: on request, data-correction instructions and human review where commercially reasonable"],"u":[{"name":"コロラド州務長官 eDocket 2026-00360（4 CCR 904-6）","url":"https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360"},{"name":"コロラド州議会: 2026年会期法 Ch. 131（SB 26-189）","url":"https://leg.colorado.gov/laws/session-laws/SB26-189/131/download"}]},{"s":["コロラド州SB 26-189・日本企業にとって","Colorado SB 26-189 · For Japanese firms"],"l":["コロラド州の消費者・従業員・求職者に対する重大な決定にADMTを使う日本企業（または州内企業へそうしたAIを提供するベンダー）は、2027年1月1日以降の決定について、告知・説明・再審査の運用と、開発者による文書提供の体制が必要になる。司法長官の規則（4 CCR 904-6。2026年11月19日採択、2027年1月14日発効予定）と、X.AI LLC v. Weiser訴訟の動向を確認する。旧法（SB 24-205）はアルゴリズム差別からの保護を目的とする基準を定めていたが、本法は開示と消費者の権利が中心である点に注意する。","Japanese companies using ADMT in consequential decisions about Colorado consumers, employees or applicants (or vendors supplying such AI to Colorado businesses) need notice, explanation and review processes, and developer documentation, for decisions on or after January 1, 2027. Watch the Attorney General's rules (4 CCR 904-6, adopted 19 November 2026, due to take effect 14 January 2027) and the X.AI LLC v. Weiser case. Note that SB 24-205 set standards aimed at protecting against algorithmic discrimination, whereas this law centres on disclosures and consumer rights."],"u":[{"name":"コロラド州務長官 eDocket 2026-00360（4 CCR 904-6）","url":"https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360"},{"name":"コロラド州議会: 2026年会期法 Ch. 131（SB 26-189）","url":"https://leg.colorado.gov/laws/session-laws/SB26-189/131/download"}]}]},{"t":["韓国向けのAIサービスが採用・融資審査・医療などに関わるなら、高影響AIに当たるかを事前に検討したか（韓国AI基本法第33条）","If our AI service for South Korea is involved in hiring, credit screening or healthcare, did we assess in advance whether it is high-impact AI? (Korea AI Basic Act, Art. 33)"],"j":false,"c":[{"s":["韓国AI基本法・求めること","Korea AI Basic Act · What it asks"],"l":["高影響AIに当たるか事前に検討し、必要なら長官に確認を請求できる（第33条）","Review in advance whether the AI is high-impact and, if needed, ask the Minister to confirm (Art. 33)"],"u":[{"name":"科学技術情報通信部（MSIT）: AI透明性確保ガイドライン公表の発表","url":"https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1215"},{"name":"韓国法制研究院（KLRI）: 英訳（法的な正文は韓国語）","url":"https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=73499&type=part&key=18"}]},{"s":["韓国AI基本法・概要","Korea AI Basic Act · What it is"],"l":["高影響AI（採用・融資審査・医療等）の事業者はリスク管理、説明、人による監督等の措置（第2・34条）","High-impact AI operators (hiring, loan screening, healthcare etc.) need risk management, explanation and human oversight measures (Arts. 2, 34)"],"u":[{"name":"科学技術情報通信部（MSIT）: AI透明性確保ガイドライン公表の発表","url":"https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1215"},{"name":"韓国法制研究院（KLRI）: 英訳（法的な正文は韓国語）","url":"https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=73499&type=part&key=18"}]},{"s":["韓国AI基本法・日本企業にとって","Korea AI Basic Act · For Japanese firms"],"l":["韓国でAIサービスを提供する日本企業は、国外からの提供でも国内の利用者に影響すれば適用され得る（第4条）。まず生成AIの事前告知と出力表示（第31条）を確認し、採用・融資審査などの高影響AIに当たるか（第33条）、国内に拠点がない場合の国内代理人の要否も確認する。猶予期間は最低1年で、終了時期は取得した本文では未確認。","Japanese firms offering AI in Korea may be covered even from abroad (Art. 4). Check prior notice and output labeling for generative AI (Art. 31), whether the service is high-impact (Art. 33), and whether a domestic representative is needed. The grace period is at least one year; its end date is not confirmed in the retrieved text."],"u":[{"name":"科学技術情報通信部（MSIT）: AI透明性確保ガイドライン公表の発表","url":"https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1215"},{"name":"韓国法制研究院（KLRI）: 英訳（法的な正文は韓国語）","url":"https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=73499&type=part&key=18"}]}]}]},{"h":["扱うデータ","Data handled"],"lines":[{"t":["個人データを入力するなら、利用目的の範囲内か。同意がなければ、事業者が機械学習に使わないと確認したか","If personal data is entered, is it within the purpose of use? Without consent, have we confirmed the provider does not use it for machine learning?"],"j":false,"c":[{"s":["個情委 生成AI注意喚起・求めること","PPC GenAI Alert · What it asks"],"l":["プロンプト入力が、特定した個人情報の利用目的の範囲内か十分に確認する","Confirm that the prompt input is within the specified purpose of use of the personal information"],"u":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」報道発表資料","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]},{"s":["個情委 生成AI注意喚起・求めること","PPC GenAI Alert · What it asks"],"l":["本人の同意なく個人データを入力するなら、事業者が機械学習に使わないことを確認","If entering personal data without consent, confirm that the provider will not use it for machine learning"],"u":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」報道発表資料","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]}]},{"t":["要配慮個人情報（病歴・信条など）を取得するなら、原則として事前に本人の同意があるか（日本の個人情報保護法）","If sensitive personal information (medical history, beliefs, etc.) is collected, is there prior consent in principle? (Japan's personal information protection law)"],"j":false,"c":[{"s":["人事・雇用：個人情報の保護に関する法律（個人情報保護法）と個人情報保護委員会ガイドライン（通則編）、令和8年改正法","HR and employment: Act on the Protection of Personal Information (APPI), the PPC General Rules Guidelines and the 2026 amendment"],"l":["違法・不当な行為を助長・誘発するおそれがある方法による利用の禁止（第19条）と、要配慮個人情報（病歴・信条など）の取得は原則としてあらかじめ本人の同意が必要（第20条第2項）という規律がある。健康情報や信条を推測・収集するAI機能は、同意の取り方と利用の範囲を設計段階で確認する。違反して個人情報保護委員会の命令に従わない場合は1年以下の拘禁刑または100万円以下の罰金、法人には1億円以下の罰金刑がある（第178条、第184条）。","The Act prohibits use of personal information in a manner that may encourage or induce unlawful or unjust acts (Art. 19) and generally requires prior consent to acquire special-care-required personal information such as medical history or creed (Art. 20(2)). Confirm at design stage how consent is obtained and the scope of use for AI features that infer or collect health or belief information. Violating a PPC order carries imprisonment of up to one year or a fine of up to 1 million yen, and a fine of up to 100 million yen for a corporation (Arts. 178, 184)."],"u":[{"name":"e-Gov法令検索 個人情報の保護に関する法律（e-Gov法令API経由で取得した本文）","url":"https://laws.e-gov.go.jp/law/415AC0000000057"},{"name":"個人情報保護委員会 個人情報の保護に関する法律についてのガイドライン（通則編）（令和8年6月一部改正）","url":"https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"}]}]},{"t":["学習・RAG用データの出所（海賊版か、有償DBか、クローラ制限の有無）を点検したか","Have we checked where training and RAG data come from (pirated copies, paid databases, crawler restrictions)?"],"j":false,"c":[{"s":["AIと著作権の考え方・日本企業にとって","AI & Copyright View · For Japanese firms"],"l":["社内の生成AI利用や自社AIサービスの提供では、(1)学習・RAG用データの出所（海賊版か、有償DBか、クローラ制限の有無）の点検と、(2)生成物を外部公開・販売する前の既存著作物との類似確認が運用の要点。個別の最終判断は裁判所が行うため、具体案件は法務で確認する","For in-house generative AI use or AI services, the key practices are (1) checking the provenance of training/RAG data (pirated, paid DB, crawler restrictions) and (2) checking resemblance to existing works before publishing or selling outputs. Courts make the final call, so confirm specific cases with legal counsel."],"u":[{"name":"文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf"},{"name":"文化庁著作権課「AIと著作権に関する考え方について【概要】」（令和6年4月）30条の4","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf"}]},{"s":["AIと著作権の考え方・求めること","AI & Copyright View · What it asks"],"l":["海賊版と知りながら学習データを収集することは慎む（侵害責任を問われ得る）","Refrain from collecting training data from sites known to host pirated copies (liability may follow)"],"u":[{"name":"文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf"},{"name":"文化庁著作権課「AIと著作権に関する考え方について【概要】」（令和6年4月）30条の4","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf"}]}]}]},{"h":["顧客向けか","Customer-facing use"],"lines":[{"t":["顧客に、AIと話していることを最初に示すか（EU向けはEU AI法第50条の義務になりうる。対話型AIは相手がAIと分かる設計にする）","Do we tell customers up front that they are talking to AI? (For the EU this can be an obligation under Article 50 of the EU AI Act: interactive AI is designed so people know it is AI)"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["AIと話していること・AIを使う範囲を最初に示す — 誤認を防ぐ。EU向けは第50条の義務になりうる（2026年8月2日適用、制裁金は最大1,500万ユーロか売上3%）","Say up front that the user is talking to AI and where AI is used — Prevents people from mistaking AI for a human. For EU users Art. 50 can apply from 2 August 2026 (fines up to EUR 15M or up to 3% of total worldwide annual turnover for companies)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"EU AI Act Article 50（artificialintelligenceact.eu の条文表示。EU機関ではない第三者サイトのため二次扱い）","url":"https://artificialintelligenceact.eu/article/50/"}]},{"s":["AI法第50条 透明性・求めること","AI Act Art. 50 · What it asks"],"l":["対話型AIは、相手がAIだと分かるよう設計する","Design interactive AI so people know they are interacting with AI"],"u":[{"name":"欧州委員会「Guidelines on transparency obligations for providers and deployers of AI systems」","url":"https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems"},{"name":"欧州委員会「Quick Facts: Transparency rules for AI systems」（制裁金）","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]}]},{"t":["誤りの指摘と苦情を受け付ける窓口と、人への切り替えを用意するか","Is there a channel for reporting errors and complaints, and a way to hand over to a person?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["人への切り替えと、苦情・誤り指摘の窓口を用意する — 誤りの指摘を受ける機会と苦情の救済の仕組みが挙げられる。人への切替は実務上の工夫","Provide a route to a human and a channel for complaints and error reports — The guideline lists accepting error reports and a redress mechanism for complaints; the handoff to a person is a practical measure (judgment)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]}]},{"h":["自律実行と権限","Autonomy and authority"],"lines":[{"t":["エージェント型なら、自律度・ツール・データアクセスの上限を決めたか（シンガポールIMDAの枠組み）","For agent-type AI, have we set limits on autonomy, tools and data access? (Singapore IMDA framework)"],"j":false,"c":[{"s":["IMDA エージェントAI枠組・概要","IMDA Agentic AI MGF · What it is"],"l":["リスクを事前に評価し、限定する。自律度・ツール・データアクセスに上限を設ける","Assess and bound risks upfront by limiting agent autonomy, tools and data access"],"u":[{"name":"IMDA: 2026年1月22日の発表ページ（見出しのみ取得）","url":"https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/new-model-ai-governance-framework-for-agentic-ai"},{"name":"IMDA: エージェンティックAI向けフレームワーク","url":"https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf"}]}]},{"t":["重要な局面で人の承認を挟み、その承認が有効かを定期的に監査するか","Is human approval required at key points, and is its effectiveness audited regularly?"],"j":false,"c":[{"s":["IMDA エージェントAI枠組・求めること","IMDA Agentic AI MGF · What it asks"],"l":["自動化バイアスに備え、重要な局面で人の承認を発動し、その有効性を定期監査","Guard against automation bias with human approvals at key checkpoints and regular audits"],"u":[{"name":"IMDA: 2026年1月22日の発表ページ（見出しのみ取得）","url":"https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/new-model-ai-governance-framework-for-agentic-ai"},{"name":"IMDA: エージェンティックAI向けフレームワーク","url":"https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf"}]}]},{"t":["誰がいつ介入・停止できるかが決まり、停止の手順を訓練しているか","Is it settled who can intervene or stop the AI and when, and are the stop steps rehearsed?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["人の関与の設計と停止権限 — 誰がいつ介入・停止できるかが未定だと、事故時に止められない","Human involvement design and authority to stop — If nobody is defined who can intervene or stop it, it cannot be stopped in an incident"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["停止・ロールバック・遮断の手順を決めて訓練する — 安全性を損なう事態に速やかに動ける準備が挙げられ、別添はキルスイッチや遮断を例示する","Define and rehearse stop, rollback, and cut-off procedures — Readiness to act quickly is listed, and the appendix gives kill switch and network isolation as examples"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]}]},{"h":["評価の計画","Evaluation plan"],"lines":[{"t":["公開前の評価、合格基準、承認者を決めて記録したか","Have we decided and recorded the pre-release evaluation, acceptance criteria and approver?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["公開前の評価と合格基準・承認者を決めて記録する — 評価は一度で終えず繰り返す。リスク許容水準が経営判断で設定済みかも確認観点に挙がる","Fix pre-launch evaluation, pass criteria, and the approver, and record them — Evaluation is repeated, not one-off; whether risk tolerance is set by management is also a check point"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["評価結果と合格基準 — 基準を事前に決めた記録がないと、承認の根拠を説明できない","Evaluation results and pass criteria — Without pre-set criteria on record, the approval cannot be justified"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]},{"t":["オフライン評価・人手評価・レッドチーミングなどから、この用途に合う評価を選んだか","Have we chosen evaluations that fit this use from options such as offline tests, human review and red teaming?"],"j":false,"c":[{"s":["実務キット：検証の手法","Practice kit: evaluation methods"],"l":["オフライン評価（評価用データセット） — 想定業務の入出力で、品質が基準に届くか確かめる — 評価セットが調整に漏れる／実際の入力分布と違う","Offline evaluation (benchmark dataset) — Check on realistic inputs and expected outputs that quality meets the bar — The set leaks into tuning, or differs from the real input mix"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"s":["実務キット：検証の手法","Practice kit: evaluation methods"],"l":["人手評価 — 専門家や業務担当が出力を採点し、指標では測れない妥当性を判断する — 採点者の基準ずれ・疲労／少数サンプル／開発者が自分で採点","Human evaluation — Experts and business staff grade outputs and judge validity that metrics cannot capture — Rater drift and fatigue; tiny samples; developers grading their own work"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"s":["実務キット：検証の手法","Practice kit: evaluation methods"],"l":["レッドチーミング — 悪意ある利用者を想定し、実際のシステムを攻撃して耐性を確かめる — 一度きりで終わる／プロンプト単体だけ見てシステム全体を見ない／結果が経営に届かない","Red teaming — Attack the real system as a malicious user would and test its resilience — Done once only; testing prompts but not the whole system; results never reach management"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]},{"t":["モデルやプロンプトの変更、事故、規制変更のときに再評価する条件を先に決めたか","Have we set in advance the triggers for re-evaluation, such as model or prompt changes, incidents and regulatory changes?"],"j":false,"c":[{"s":["実務キット：検証の受入基準","Practice kit: acceptance criteria"],"l":["再評価の条件を先に決める — モデル更新・プロンプト変更・データ変化・インシデント・規制変更を契機に、再評価を必須にする","Define re-evaluation triggers in advance — Make re-evaluation mandatory on model updates, prompt changes, data shifts, incidents, and rule changes"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]}]}]},{"h":["市場・法域と判定","Markets, jurisdictions and decision"],"lines":[{"t":["提供先と利用者の所在地の法令を、適用規制・法域として書いたか（EU AI法は、EU域外の事業者もEU市場にAIを出す・EUで使うなら対象）","Have we recorded the laws of where the service is offered and where users are as applicable rules and jurisdictions? (The EU AI Act also covers non-EU businesses that place AI on the EU market or use it in the EU)"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["適用規制・法域 — 提供先や利用者の所在地の法令に従う。EU向けなら第50条など","Applicable rules and jurisdictions — Rules where the service is provided or used apply; e.g., EU Art. 50 for EU users"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]},{"s":["EU AI法・概要","EU AI Act · What it is"],"l":["EU域外の事業者も、EU市場にAIを出す・EUで使うなら対象","Reaches non-EU actors that place AI on the EU market or use it in the EU"],"u":[{"name":"欧州委員会「AI Act」政策ページ（適用スケジュール）","url":"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"},{"name":"欧州委員会「Navigating the AI Act」Q&A（高リスクの適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act"}]}]},{"t":["承認は責任者が残るリスクを受け入れて署名したか。条件や期限、次回見直し日は書いたか","Did the owner sign to accept the remaining risk, and are conditions, deadline and next review date written down?"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["4 承認 — 責任者が残るリスクを受け入れて署名する。条件付き・期限付きの承認もある","4 Approval — The owner accepts residual risk and signs; approval may be conditional or time-limited"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["次回見直し日 — 見直し頻度はリスクに合わせる。環境変化や性能低下の兆候で前倒しする","Next review date — Match review frequency to risk; bring it forward on environment change or signs of degradation"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]},{"t":["不承認なら、再申請に必要な条件を申請者に伝えるか","If rejected, do we tell the applicant what is needed to apply again?"],"j":true,"c":[]}]}]},{"id":"vendor","name":["ベンダー・モデル審査の質問票","Vendor and model due-diligence questionnaire"],"purpose":["外部のAIサービスやモデルの提供者に聞く質問をまとめた質問票。自社の調達・審査に合わせて書き換えて使う。","A questionnaire to put to providers of external AI services and models. Adapt it to your procurement and review process."],"sections":[{"h":["入力の学習利用","Use of inputs for training"],"lines":[{"t":["入力データを学習に使いますか。使う場合の範囲と、使わない設定や契約上の定めを教えてください","Do you use input data for training? If so, to what extent, and what settings or contract terms stop that use?"],"j":false,"c":[{"s":["個情委 生成AI注意喚起・概要","PPC GenAI Alert · What it is"],"l":["入力時は、提供事業者が個人データを機械学習に利用しないこと等を確認する","When doing so, confirm that the provider does not use the personal data for machine learning"],"u":[{"name":"個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」報道発表資料","url":"https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf"}]},{"s":["AI契約チェックリスト・概要","METI AI Checklist · What it is"],"l":["入力データ（インプット）の学習利用の有無・範囲と、出力（アウトプット）の取扱いを整理","Organizes whether and how inputs are used for AI training, and the handling of outputs"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]},{"t":["出力（生成物）の利用条件は、契約・規約でどう定められていますか","How do the contract and terms set the conditions for using outputs (generated content)?"],"j":false,"c":[{"s":["AI契約チェックリスト・求めること","METI AI Checklist · What it asks"],"l":["（任意）提供データの利用範囲や生成物の利用条件を、契約前に十分検討する","(Voluntary) Examine the scope of use of provided data and the terms of use of outputs before contracting"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]},{"s":["AI契約チェックリスト・概要","METI AI Checklist · What it is"],"l":["入力データ（インプット）の学習利用の有無・範囲と、出力（アウトプット）の取扱いを整理","Organizes whether and how inputs are used for AI training, and the handling of outputs"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]},{"t":["個人データを渡す場合、貴社は委託先と第三者のどちらに当たると整理していますか","If we pass personal data, do you treat yourself as a contractor or as a third party?"],"j":false,"c":[{"s":["AI契約チェックリスト・求めること","METI AI Checklist · What it asks"],"l":["（任意）個人データを提供する場合は、委託か第三者提供かを整理し、本人同意の要否を検討する","(Voluntary) When providing personal data, determine whether it is outsourcing or third-party provision and whether consent is needed"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]}]},{"h":["保存・再委託・所在","Storage, subcontracting and location"],"lines":[{"t":["入力・出力・ログの保存場所、保持期間、削除の方法はどうなっていますか","Where are inputs, outputs and logs stored, for how long, and how are they deleted?"],"j":true,"c":[]},{"t":["再委託の手続は、契約でどう定められていますか（主要行等向け監督指針の外部委託の確認点を当てはめたもの。AI固有の規定ではない）","How does the contract set the procedure for subcontracting? (Applied from the outsourcing checks in the Comprehensive Guidelines for Supervision of Major Banks; not an AI-specific provision)"],"j":false,"c":[{"s":["金融：主要行等向けの総合的な監督指針","Financial services: Comprehensive Guidelines for Supervision of Major Banks (outsourcing; system risk management)"],"l":["外部のAIサービスや基盤モデルの利用が外部委託に当たる場合は、行内の管理者・モニタリング・検証態勢（委託先への検証権限を契約に入れることを含む）と、役割分担・責任・監査権限・再委託手続・サービス水準を定めた契約を確認する（当てはめ）。","Where use of external AI services or foundation models amounts to outsourcing, confirm the in-house manager, monitoring and verification framework (including a contractual right to verify the contractor) and that the contract fixes roles, responsibilities, audit rights, subcontracting procedures and service levels (an application, not an AI-specific provision)."],"u":[{"name":"金融庁 主要行等向けの総合的な監督指針 本編（表紙）","url":"https://www.fsa.go.jp/common/law/guide/city.pdf"}]}]},{"t":["医療情報を外部保存・委託する場合、保存先の機器等は国内法の適用・執行が及ぶ範囲にありますか（医療情報システムの安全管理に関するガイドライン）","If medical information is stored or processed externally, are the storage devices within reach of Japanese law and its enforcement? (Guidelines for the Safety Management of Medical Information Systems)"],"j":false,"c":[{"s":["医療・ヘルスケア：医療情報システムの安全管理に関するガイドライン 第7.0版","Healthcare and medical: Guidelines for the Safety Management of Medical Information Systems, 7.0th edition (one of the 3-ministry 2-guideline set)"],"l":["外部保存・委託では、委託先が保存情報を独自に提供しないルールを契約書等で定め、保存先の情報機器等が国内法の適用及び執行の及ぶ範囲にあることを確実にする。海外のAIサービスを使うときの確認点になる。","For outsourced storage, set contractual rules against independent provision of stored data and ensure the storage devices are within reach of domestic law and enforcement; this is a check point for overseas AI services."],"u":[{"name":"厚生労働省「医療情報システムの安全管理に関するガイドライン 第7.0版（令和8年6月）」ページ","url":"https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html"},{"name":"同ガイドライン 概説編（2.3 医療情報システムの範囲）","url":"https://www.mhlw.go.jp/content/10808000/001716290.pdf"}]}]}]},{"h":["セキュリティと監査","Security and audit"],"lines":[{"t":["監査を受ける条項と、ログを保存する条項は、契約にありますか","Does the contract include an audit clause and a log-retention clause?"],"j":false,"c":[{"s":["AI契約チェックリスト・概要","METI AI Checklist · What it is"],"l":["個人情報保護法、セキュリティ（監査条項・ログ保存）、規約改定に関する留意点を解説","Explains points on the APPI, security (audit clauses, log retention) and amendment of terms"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]},{"t":["新しい攻撃手法や脆弱性の動向を確認し、対策を更新していますか","Do you track new attack methods and vulnerabilities and update your countermeasures?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（運用中）","Practice kit: customer-facing AI (in operation)"],"l":["攻撃手法・脆弱性の動向を確認し、対策を更新する — 攻撃手法は日々生まれるため、動向の確認と脆弱性への対応の検討が挙げられている","Track attack techniques and vulnerabilities and update defenses — New attack methods keep appearing, so the guideline lists tracking trends and addressing vulnerabilities"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]}]},{"h":["評価・レッドチーム・文書","Evaluation, red teaming and documentation"],"lines":[{"t":["講じた対策の有効性を、レッドチーミングで攻撃者の視点から確かめていますか。結果は共有できますか","Do you verify your countermeasures through red teaming from an attacker's viewpoint, and can you share the results?"],"j":false,"c":[{"s":["AISI評価・RTガイド・求めること","J-AISI Guides · What it asks"],"l":["（任意・参考）講じた対策の有効性を、レッドチーミングで攻撃者の視点から確かめる","(Voluntary reference) Verify the effectiveness of countermeasures through red teaming from an attacker's perspective"],"u":[{"name":"AIセーフティ・インスティテュート「AISIについて」","url":"https://aisi.go.jp/about/"},{"name":"AISI「AIセーフティに関する評価観点ガイド」","url":"https://aisi.go.jp/output/output_framework/guide_to_evaluation_perspective_on_ai_safety/"}]}]},{"t":["EU市場に出すGPAIモデルの提供者は、技術情報を文書化して下流へ開示する。同等の文書を出せますか","Providers of GPAI models placed on the EU market document technical information and disclose it downstream. Can you provide equivalent documents?"],"j":false,"c":[{"s":["GPAI提供者の義務・求めること","GPAI Obligations · What it asks"],"l":["モデルの技術情報を文書化し、下流のAIシステム提供者に開示する","Document technical information on the model and disclose it to downstream providers"],"u":[{"name":"欧州委員会「General-Purpose AI Models in the AI Act - Q&A」（適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/general-purpose-ai-models-ai-act-questions-answers"},{"name":"欧州委員会「Guidelines for providers of general-purpose AI models」","url":"https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers"}]}]},{"t":["EUのGPAI行動規範に署名していますか（署名は任意）","Have you signed the EU GPAI Code of Practice? (Signing is voluntary)"],"j":false,"c":[{"s":["GPAI行動規範・対象","GPAI Code · Who"],"l":["GPAIモデルの提供者（署名は任意）。同ページの署名者一覧にはAmazon、Anthropic、Google、IBM、Microsoft、Mistral AI、OpenAIなどが載る。xAIは安全とセキュリティの章のみ署名","GPAI model providers (signing is voluntary). The page lists signatories including Amazon, Anthropic, Google, IBM, Microsoft, Mistral AI and OpenAI; xAI signed only the Safety and Security chapter"],"u":[{"name":"欧州委員会「The General-Purpose AI Code of Practice」","url":"https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai"}]}]}]},{"h":["学習データと著作権","Training data and copyright"],"lines":[{"t":["生成AI知財プリンシプル・コード（任意）に沿い、使用モデルや学習データ等を自社サイトで開示していますか","Following Japan's voluntary GenAI IP Principle Code, do you disclose the model used, training data, etc. on your own site?"],"j":false,"c":[{"s":["生成AI知財プリンシプル・コード・概要","GenAI IP Principle Code · What it is"],"l":["生成AI事業者に、使用モデル・学習データ・クローラ・知的財産保護の措置の状況を自社サイト等で開示するよう求める（原則1。実施しない場合は理由を説明）","Asks generative-AI businesses to disclose on their own sites the model used, training data, crawlers and the status of IP-protection measures (Principle 1; explain if not implemented)"],"u":[{"name":"内閣府 知的財産戦略推進事務局「生成AIの適切な利活用等に向けた知的財産の保護及び透明性に関するプリンシプル・コード」（日本語版）","url":"https://www.cas.go.jp/jp/seisakukaigi/titeki2/ai_kentoukai/kaisai/pdf/ai_principle_code.pdf"},{"name":"内閣府 AI時代の知的財産権検討会のページ（コード掲載・届出開始の案内）","url":"https://www.cas.go.jp/jp/seisakukaigi/titeki2/ai_kentoukai/kaisai/index.html"}]},{"s":["生成AI知財プリンシプル・コード・求めること","GenAI IP Principle Code · What it asks"],"l":["受け入れる事業者には、受入れの表明と実施事項（実施しない原則はその理由）の公表、内閣府 知的財産戦略推進事務局への届出、原則毎年の見直しが期待される（義務ではない）","Accepting businesses are expected (not required) to publish their acceptance and what they implement (with reasons for any principle not implemented), notify the Secretariat, and in principle review this every year"],"u":[{"name":"内閣府 知的財産戦略推進事務局「生成AIの適切な利活用等に向けた知的財産の保護及び透明性に関するプリンシプル・コード」（日本語版）","url":"https://www.cas.go.jp/jp/seisakukaigi/titeki2/ai_kentoukai/kaisai/pdf/ai_principle_code.pdf"},{"name":"内閣府 AI時代の知的財産権検討会のページ（コード掲載・届出開始の案内）","url":"https://www.cas.go.jp/jp/seisakukaigi/titeki2/ai_kentoukai/kaisai/index.html"}]}]},{"t":["EU市場に出すGPAIモデルについて、EU著作権法に従う方針を整え、学習内容の要約を公表していますか","For GPAI models placed on the EU market, do you have a policy to comply with EU copyright law and publish a summary of training content?"],"j":false,"c":[{"s":["GPAI提供者の義務・求めること","GPAI Obligations · What it asks"],"l":["EU著作権法に従う方針を整え、学習に使った内容の要約を公表する","Adopt an EU copyright compliance policy and publish a training-content summary"],"u":[{"name":"欧州委員会「General-Purpose AI Models in the AI Act - Q&A」（適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/general-purpose-ai-models-ai-act-questions-answers"},{"name":"欧州委員会「Guidelines for providers of general-purpose AI models」","url":"https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers"}]},{"s":["GPAI提供者の義務・対象","GPAI Obligations · Who"],"l":["GPAIモデルをEU市場に出す提供者。EU域内に拠点があるか第三国かを問わない。システミックリスクのあるモデルの提供者には追加義務","Providers placing GPAI models on the EU market, whether established in the Union or in a third country; extra duties for providers of models with systemic risk"],"u":[{"name":"欧州委員会「General-Purpose AI Models in the AI Act - Q&A」（適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/general-purpose-ai-models-ai-act-questions-answers"},{"name":"欧州委員会「Guidelines for providers of general-purpose AI models」","url":"https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers"}]}]},{"t":["既存著作物に似た生成物を出しにくくする措置を講じていますか","Do you take measures that make outputs resembling existing works less likely?"],"j":false,"c":[{"s":["AIと著作権の考え方・求めること","AI & Copyright View · What it asks"],"l":["（責任を低める要素）既存著作物の類似物を生成しにくくする措置を講じる","(Mitigating factor) Take measures making it harder to generate lookalikes of existing works"],"u":[{"name":"文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf"},{"name":"文化庁著作権課「AIと著作権に関する考え方について【概要】」（令和6年4月）30条の4","url":"https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf"}]}]}]},{"h":["生成物の表示","Marking of generated content"],"lines":[{"t":["生成物に機械可読のマークを付け、検知可能にしていますか（EU向けの生成AI提供者に求められる。2026年8月2日より前に出したものは同年12月2日まで猶予）","Do you add machine-readable marks to outputs so they can be detected? (Required of generative AI providers for the EU; systems placed on the market before 2 Aug 2026 have until 2 Dec 2026)"],"j":false,"c":[{"s":["AI法第50条 透明性・求めること","AI Act Art. 50 · What it asks"],"l":["生成AIの出力に機械可読のマークを付与し、検知可能にする","Mark generative AI outputs in a machine-readable format and make them detectable"],"u":[{"name":"欧州委員会「Guidelines on transparency obligations for providers and deployers of AI systems」","url":"https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems"},{"name":"欧州委員会「Quick Facts: Transparency rules for AI systems」（制裁金）","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]},{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["AI生成物を識別できるようにする（透かし・表示・機械可読の印） — 偽情報・誤認を防ぐ。EUは提供者に機械可読の表示を求める（2026年8月前に出した生成AIの猶予は2026年12月2日で終了）","Make AI-generated output identifiable (watermark, label, machine-readable mark) — Prevents deception. The EU requires providers to mark outputs machine-readably (the grace period for generative AI placed on the market before 2 August 2026 ended on 2 December 2026)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"European Commission, Quick Facts: Transparency rules for AI systems","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]},{"s":["AI法第50条 透明性・日本企業にとって","AI Act Art. 50 · For Japanese firms"],"l":["EU向けの広告・広報で生成画像・動画・音声を使う日本企業は、表示の要否を確認する。2026年8月2日より前に出した生成AIも、猶予後は機械可読マークが必要になる。行動規範への署名は任意でも、第50条の義務自体は法的義務である。","Japanese firms using generated images, video or audio in EU-facing communications should check labelling duties. Generative AI released before 2 Aug 2026 will also need machine-readable marks after the grace period. Signing the code is voluntary, but the Article 50 duties themselves are legal obligations."],"u":[{"name":"欧州委員会「Guidelines on transparency obligations for providers and deployers of AI systems」","url":"https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems"},{"name":"欧州委員会「Quick Facts: Transparency rules for AI systems」（制裁金）","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]}]},{"t":["対話型のサービスで、相手がAIだと分かる設計になっていますか（EU向け）","In interactive services, is it designed so people can tell they are dealing with AI? (EU)"],"j":false,"c":[{"s":["AI法第50条 透明性・求めること","AI Act Art. 50 · What it asks"],"l":["対話型AIは、相手がAIだと分かるよう設計する","Design interactive AI so people know they are interacting with AI"],"u":[{"name":"欧州委員会「Guidelines on transparency obligations for providers and deployers of AI systems」","url":"https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems"},{"name":"欧州委員会「Quick Facts: Transparency rules for AI systems」（制裁金）","url":"https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems"}]}]}]},{"h":["規約改定・更新・障害","Terms changes, updates and outages"],"lines":[{"t":["利用規約を改定するとき、どのように知らせてもらえますか","When you amend the terms of use, how will we be told?"],"j":false,"c":[{"s":["AI契約チェックリスト・概要","METI AI Checklist · What it is"],"l":["個人情報保護法、セキュリティ（監査条項・ログ保存）、規約改定に関する留意点を解説","Explains points on the APPI, security (audit clauses, log retention) and amendment of terms"],"u":[{"name":"経済産業省ニュースリリース「『AIの利用・開発に関する契約チェックリスト』を取りまとめました」","url":"https://www.meti.go.jp/press/2024/02/20250218003/20250218003.html"},{"name":"AIの利用・開発に関する契約チェックリスト（令和7年2月）4.2.1","url":"https://www.meti.go.jp/policy/mono_info_service/connected_industries/sharing_and_utilization/20250218003-ar.pdf"}]}]},{"t":["モデルの更新内容・理由と、不具合の原因・対応を、どのように知らせてもらえますか","How will we be told about the content and reasons for model updates, and the cause and response to defects?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（運用中）","Practice kit: customer-facing AI (in operation)"],"l":["更新内容・理由と不具合の状況を利用者に知らせる — 動作状況、不具合の原因と対応、更新の内容と理由の情報提供が挙げられている","Tell users what changed and why, and the status of defects — Information on operating status, defect causes and responses, and the content and reason for updates is listed"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]},{"t":["モデルの仕様変更や提供停止のときの連絡と、代替の備えはどうなっていますか","How are we notified of specification changes or discontinuation of a model, and what alternatives exist?"],"j":false,"c":[{"s":["実務キット：顧客向けAI（運用中）","Practice kit: customer-facing AI (in operation)"],"l":["外部モデルの更新・仕様変更・停止を監視し、代替を用意する — 基盤モデルは外部提供で頻繁に更新される。金融庁の原則（大手金融機関向け）は使えない時の備えを例示","Monitor upstream model updates, spec changes, and discontinuation; keep a fallback — Foundation models are externally provided and updated often; the FSA principles (which apply to systemically important institutions) cite contingency plans for unavailable vendor models"],"u":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]},{"t":["障害・事故の第一報は、何時間以内に、どの窓口から届きますか","Within how many hours, and through which contact point, will the first report of an outage or incident reach us?"],"j":true,"c":[]}]},{"h":["エージェントの権限","Agent authority"],"lines":[{"t":["エージェント機能で、自律度・使えるツール・データアクセスに上限を設けられますか","For agent features, can limits be set on autonomy, usable tools and data access?"],"j":false,"c":[{"s":["IMDA エージェントAI枠組・概要","IMDA Agentic AI MGF · What it is"],"l":["リスクを事前に評価し、限定する。自律度・ツール・データアクセスに上限を設ける","Assess and bound risks upfront by limiting agent autonomy, tools and data access"],"u":[{"name":"IMDA: 2026年1月22日の発表ページ（見出しのみ取得）","url":"https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/new-model-ai-governance-framework-for-agentic-ai"},{"name":"IMDA: エージェンティックAI向けフレームワーク","url":"https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf"}]}]},{"t":["重要な操作に人の承認を挟めますか。外部連携や自律実行の挙動を観測・制御できますか","Can human approval be required for important operations, and can external connections and autonomous behaviour be observed and controlled?"],"j":false,"c":[{"s":["IMDA エージェントAI枠組・求めること","IMDA Agentic AI MGF · What it asks"],"l":["自動化バイアスに備え、重要な局面で人の承認を発動し、その有効性を定期監査","Guard against automation bias with human approvals at key checkpoints and regular audits"],"u":[{"name":"IMDA: 2026年1月22日の発表ページ（見出しのみ取得）","url":"https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/new-model-ai-governance-framework-for-agentic-ai"},{"name":"IMDA: エージェンティックAI向けフレームワーク","url":"https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf"}]},{"s":["AISI評価・RTガイド・日本企業にとって","J-AISI Guides · For Japanese firms"],"l":["調達や社内審査で「何を試験すべきか」の共通の観点表として使える。外部システム連携や自律実行を伴うエージェント型AIを導入する場合は、2026年7月の第1.20版で加わった「観測と制御」の観点を確認する。AI基本計画（第Ⅱ期）もAISIの機能強化を掲げるため、今後の更新を注視する","Useful as a common checklist of what to test in procurement and internal review. For agentic AI with external integrations or autonomous execution, check the 'observation and control' perspective added in Version 1.20 (July 2026). The AI Basic Plan (Phase II) also calls for strengthening the AISI, so watch for updates."],"u":[{"name":"AIセーフティ・インスティテュート「AISIについて」","url":"https://aisi.go.jp/about/"},{"name":"AISI「AIセーフティに関する評価観点ガイド」","url":"https://aisi.go.jp/output/output_framework/guide_to_evaluation_perspective_on_ai_safety/"}]}]}]}]},{"id":"incident","name":["インシデント初動の手順","Incident first-response procedure"],"purpose":["AIが関わる事故が起きたときの、最初の動きを順に並べた手順。自社の体制に合わせて書き換えて使う。","A step-by-step procedure for the first moves when an incident involves AI. Adapt it to your own organisation."],"sections":[{"h":["受付","Intake"],"lines":[{"t":["事故の疑いを誰でも報告できる窓口と、受付番号の付け方を決める","Set up a channel where anyone can report a suspected incident, and a way to number each case"],"j":true,"c":[]},{"t":["台帳で、対象AIの名称・版と責任者を確認する","Check the inventory for the affected AI's name, version and owner"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["名称・バージョン — 同じAIでも版で挙動が変わる。事故時にどの版かを特定できるようにする","Name and version — Behavior changes by version; lets you tie an incident to a version"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["所管部門・責任者（Owner） — 事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Owning unit and accountable owner — Names who can decide and stop the system in an incident; record a person, not just a unit"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]}]},{"h":["停止・遮断","Stop and isolate"],"lines":[{"t":["停止・ロールバック・遮断を、すぐ判断して実行する","Decide at once on stopping, rolling back or isolating, and carry it out"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["停止・ロールバック・遮断を即時に判断し実行する — 事態に速やかに実施できるよう整えておくことと、初動の例（復旧・停止・遮断）が示される","Decide and execute stop, rollback, or isolation immediately — The guideline asks to be ready to act quickly and gives initial responses (recovery, stop, isolation)"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]},{"t":["台帳で停止権限を持つ人を確認し、その人が停止を判断する","Confirm in the inventory who has authority to stop the AI, and have that person decide"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["人の関与の設計と停止権限 — 誰がいつ介入・停止できるかが未定だと、事故時に止められない","Human involvement design and authority to stop — If nobody is defined who can intervene or stop it, it cannot be stopped in an incident"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関する評価観点ガイド（第1.20版）」","url":"https://aisi.go.jp/assets/pdf/ai_safety_eval_v1.20_ja.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["所管部門・責任者（Owner） — 事故時に判断・停止できる人を決める。部門名だけでなく氏名まで書く","Owning unit and accountable owner — Names who can decide and stop the system in an incident; record a person, not just a unit"],"u":[{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"},{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]},{"t":["外部モデルが使えないときは、用意しておいた代替に切り替える","If the external model is unavailable, switch to the prepared alternative"],"j":false,"c":[{"s":["実務キット：顧客向けAI（運用中）","Practice kit: customer-facing AI (in operation)"],"l":["外部モデルの更新・仕様変更・停止を監視し、代替を用意する — 基盤モデルは外部提供で頻繁に更新される。金融庁の原則（大手金融機関向け）は使えない時の備えを例示","Monitor upstream model updates, spec changes, and discontinuation; keep a fallback — Foundation models are externally provided and updated often; the FSA principles (which apply to systemically important institutions) cite contingency plans for unavailable vendor models"],"u":[{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"},{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]}]},{"h":["影響範囲","Scope of impact"],"lines":[{"t":["被害の内容と影響範囲を確認し、関係者へ報告する","Confirm the nature and scope of the harm and report to the people concerned"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["被害の内容と影響範囲を確認し、関係者へ報告する — 初動に、危害の内容の確認と関連するステークホルダーへの報告が含まれる","Confirm the harm and its scope, and report to stakeholders — Initial response includes confirming the harm and reporting to the stakeholders concerned"],"u":[{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]},{"t":["影響を受けた人を、顧客・従業員・第三者に分けて把握する","Identify the people affected, separated into customers, employees and third parties"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["利用者・影響を受ける人 — 操作する人と結果を受ける人は別。顧客・従業員・第三者を分けて書く","Users and affected people — Operators and those affected differ; list customers, staff, and third parties separately"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]}]},{"h":["報告義務の要否","Whether reporting is required"],"lines":[{"t":["個人データの漏えい等が疑われるなら、報告義務の要否をすぐ判断する","If a leak of personal data is suspected, decide at once whether a report is mandatory"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["個人データの漏えい等は、報告義務の要否をすぐ判断する — 要件に該当する漏えい等は報告が義務付けられ、発覚後はまず速やかな報告が求められる","For personal-data leaks, decide at once whether a report is mandatory — Leaks meeting the criteria must be reported, and a prompt report is expected once discovered"],"u":[{"name":"個人情報保護委員会「漏えい等報告について」","url":"https://www.ppc.go.jp/personalinfo/legal/leakAction/"}]}]},{"t":["要配慮個人情報を含む個人データの漏えい等は、個人情報保護委員会へ報告し本人へ通知する（個人情報保護法。委託時は原則、委託元と委託先の双方に報告義務）","Report a leak of personal data containing special care-required information to Japan's Personal Information Protection Commission and notify the individual (APPI; when processing is entrusted, both the entrusting party and the processor generally have a reporting duty)"],"j":false,"c":[{"s":["医療・ヘルスケア：個人情報保護法（要配慮個人情報）と医療・介護関係事業者における個人情報の適切な取扱いのためのガイダンス（令和8年4月一部改正）","Healthcare and medical: Act on the Protection of Personal Information (special care-required information) and the PPC/MHLW guidance for medical and nursing-care businesses (partially revised April 2026)"],"l":["要配慮個人情報を含む個人データの漏えい等は、個人情報保護委員会への報告と本人への通知が必要になる。委託している場合は、原則として委託元と委託先の双方に報告義務がある。AI事業者を委託先とする場合の連絡体制を契約で決める。","Leaks of personal data containing special care-required information must be reported to the PPC and notified to the individual. When processing is entrusted, both the entrusting party and the processor generally have a reporting duty. Set up contact procedures in contracts with AI vendors."],"u":[{"name":"個人情報保護委員会「医療・介護関係事業者における個人情報の適切な取扱いのためのガイダンス」","url":"https://www.ppc.go.jp/personalinfo/legal/iryoukaigo_guidance/"}]}]},{"t":["EU向けデジタル要素付き製品の製造者は、悪用中の脆弱性・重大インシデントを24時間で早期警告、72時間で通知（2026年9月11日から）","A manufacturer of products with digital elements for the EU gives an early warning within 24 hours and a notification within 72 hours of exploited vulnerabilities or severe incidents (from 11 Sep 2026)"],"j":false,"c":[{"s":["サイバーレジリエンス法・求めること","Cyber Resilience Act · What it asks"],"l":["悪用中の脆弱性・重大インシデントを24時間で早期警告、72時間で通知（2026年9月11日から）","Give an early warning within 24 hours and a notification within 72 hours of exploited vulnerabilities or severe incidents (from 11 Sep 2026)"],"u":[{"name":"欧州委員会「Cyber Resilience Act」政策ページ","url":"https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act"},{"name":"欧州委員会「The Cyber Resilience Act - Summary of the legislative text」（適用日）","url":"https://digital-strategy.ec.europa.eu/en/policies/cra-summary"}]}]},{"t":["EU市場に出すシステミックリスクのあるGPAIモデルの提供者は、重大インシデントの報告も求められる","A provider of a systemic-risk GPAI model placed on the EU market is also required to report serious incidents"],"j":false,"c":[{"s":["GPAI提供者の義務・概要","GPAI Obligations · What it is"],"l":["システミックリスクのある最先端モデルにはリスク評価・緩和と重大インシデント報告も求める","Frontier models with systemic risk must also assess and mitigate risks and report serious incidents"],"u":[{"name":"欧州委員会「General-Purpose AI Models in the AI Act - Q&A」（適用日）","url":"https://digital-strategy.ec.europa.eu/en/faqs/general-purpose-ai-models-ai-act-questions-answers"},{"name":"欧州委員会「Guidelines for providers of general-purpose AI models」","url":"https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers"}]}]},{"t":["報告の要否と、その判断の理由を、法務・個人情報の担当と一緒に決めて記録する","Decide whether to report, and the reasons, together with legal and privacy staff, and record it"],"j":true,"c":[]}]},{"h":["証拠","Evidence"],"lines":[{"t":["あらかじめ決めたログ（項目・保存期間・閲覧権限）を、原因究明のために確保する","Secure the logs defined in advance (fields, retention, access rights) for finding the cause"],"j":false,"c":[{"s":["実務キット：顧客向けAI（公開前）","Practice kit: customer-facing AI (before launch)"],"l":["ログの項目・保存期間・閲覧権限を決める（個人情報は最小化） — 原因究明・再発防止・責任の立証を踏まえ、記録方法・頻度・保存期間を検討するとされる","Define what is logged, retention, and access rights (minimize personal data) — The guideline says to set method, frequency, and retention with cause analysis, recurrence prevention, and proof of liability in mind"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]},{"t":["事故時点のモデル・プロンプト・参照データの版を、変更履歴から特定する","Identify from the change history the versions of the model, prompt and reference data at the time of the incident"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["名称・バージョン — 同じAIでも版で挙動が変わる。事故時にどの版かを特定できるようにする","Name and version — Behavior changes by version; lets you tie an incident to a version"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["変更履歴・再評価の記録 — モデルやプロンプトの変更は挙動を変える。変更ごとに再評価したかを残す","Change history and re-evaluation records — Model or prompt changes alter behavior; record whether each change was re-evaluated"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]}]},{"h":["説明","Explanation"],"lines":[{"t":["あらかじめ用意した説明・補償の方針と連絡文面に沿って、関係者へ説明する","Explain to those concerned following the pre-prepared policy on explanation and compensation and the draft messages"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["説明・補償の方針と連絡文面を事前に用意する — 利益を損なう事態への対応方針の策定・実施・定期報告と、補償を円滑にする保険の利用が挙げられる","Prepare the explanation and compensation policy and notice templates in advance — The guideline lists a response policy with regular progress reports, and insurance to ease compensation"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"},{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]}]},{"t":["不具合の原因と対応を、利用者に知らせる","Tell users the cause of the defect and what is being done"],"j":false,"c":[{"s":["実務キット：顧客向けAI（運用中）","Practice kit: customer-facing AI (in operation)"],"l":["更新内容・理由と不具合の状況を利用者に知らせる — 動作状況、不具合の原因と対応、更新の内容と理由の情報提供が挙げられている","Tell users what changed and why, and the status of defects — Information on operating status, defect causes and responses, and the content and reason for updates is listed"],"u":[{"name":"AI事業者ガイドライン（第1.2版）本編（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf"}]}]}]},{"h":["再開の条件","Conditions to resume"],"lines":[{"t":["改善後は再評価・再テストを通してから再開する。必要に応じてレッドチーミングをやり直す","After the fix, resume only once re-evaluation and retesting are passed, repeating red teaming where needed"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["改善後は再評価・再テストを通してから再開する — 改善後のフォローアップで必要に応じ再度レッドチーミングを行う。最終報告は必要に応じ経営層へ上げる","Resume only after re-evaluation and re-testing following the fix — The guide has follow-up after fixes, re-running red teaming as needed; final reports go to management as needed"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]},{"t":["モデルやプロンプトを直したなら、影響に応じて再評価し、承認し直してから再開する","If the model or prompt was changed, re-evaluate according to the impact and re-approve before resuming"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（流れ）","Practice kit: use-case register (flow)"],"l":["7 変更時の再評価 — モデル・プロンプト・参照データ・提供先を変えたら、影響に応じて再評価し承認し直す","7 Re-evaluation on change — On changes to model, prompt, reference data, or recipients, re-evaluate and re-approve in proportion to impact"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]}]},{"h":["再発防止と台帳","Prevention and inventory update"],"lines":[{"t":["原因調査・復旧・再発防止の結果をまとめ、最終報告を必要に応じて経営層へ上げる","Summarise the cause investigation, recovery and prevention measures, and escalate the final report to management where needed"],"j":false,"c":[{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["原因調査・復旧・再発防止の手順と連絡体制を事前に決める — 危害発生時の連絡体制、原因調査と復旧の方法、再発防止策の整理が例示されている","Pre-define root-cause analysis, recovery, recurrence prevention, and contact lines — The appendix gives contact lines, cause-investigation and recovery methods, and recurrence-prevention plans as examples"],"u":[{"name":"AI事業者ガイドライン（第1.2版）別添（経済産業省・総務省）","url":"https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_3.pdf"}]},{"s":["実務キット：顧客向けAI（事故時）","Practice kit: customer-facing AI (when it goes wrong)"],"l":["改善後は再評価・再テストを通してから再開する — 改善後のフォローアップで必要に応じ再度レッドチーミングを行う。最終報告は必要に応じ経営層へ上げる","Resume only after re-evaluation and re-testing following the fix — The guide has follow-up after fixes, re-running red teaming as needed; final reports go to management as needed"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"}]}]},{"t":["台帳のインシデント・苦情の履歴を更新する（再評価や統制強化の根拠になる）","Update the incident and complaint history in the inventory (it supports re-evaluation and stronger controls)"],"j":false,"c":[{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["インシデント・苦情の履歴 — 再評価や統制強化の根拠になり、当局・取引先への説明材料にもなる","Incident and complaint history — Grounds for re-evaluation and tighter controls; material for explaining to regulators and partners"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"},{"name":"金融庁「AIディスカッションペーパー（第1.1版）」（2026年3月）","url":"https://www.fsa.go.jp/news/r7/sonota/20260303/aidp_version1.1.pdf"}]}]},{"t":["事故を再評価の契機にし、結果を変更履歴・再評価の記録に残す","Treat the incident as a trigger for re-evaluation and keep the result in the change and re-evaluation records"],"j":false,"c":[{"s":["実務キット：検証の受入基準","Practice kit: acceptance criteria"],"l":["再評価の条件を先に決める — モデル更新・プロンプト変更・データ変化・インシデント・規制変更を契機に、再評価を必須にする","Define re-evaluation triggers in advance — Make re-evaluation mandatory on model updates, prompt changes, data shifts, incidents, and rule changes"],"u":[{"name":"AIセーフティ・インスティテュート「AIセーフティに関するレッドチーミング手法ガイド（第1.10版）」","url":"https://aisi.go.jp/assets/pdf/J1_ai_safety_RT_v1.10_ja.pdf"},{"name":"OMB Memorandum M-25-21 (April 3, 2025) Accelerating Federal Use of AI through Innovation, Governance, and Public Trust","url":"https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf"}]},{"s":["実務キット：ユースケース台帳（項目）","Practice kit: use-case register (fields)"],"l":["変更履歴・再評価の記録 — モデルやプロンプトの変更は挙動を変える。変更ごとに再評価したかを残す","Change history and re-evaluation records — Model or prompt changes alter behavior; record whether each change was re-evaluated"],"u":[{"name":"金融庁「モデル・リスク管理に関する原則」（令和3年11月12日）","url":"https://www.fsa.go.jp/news/r3/ginkou/20211112/pdf_02.pdf"}]}]}]}]}]};
const GOVX_L = (x, en) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
function GovSrc({ src, en }) {
  if (!src || !src.length) return null;
  src = src.filter((x, i, a) => a.findIndex((y) => y.url === x.url && y.name === x.name) === i);
  return (
    <div style={{ fontSize: 10.5, color: C.dim, marginTop: 6, lineHeight: 1.6 }}>
      {en ? "Sources: " : "出典："}
      {src.map((x, i) => <span key={i}>{i ? " ／ " : ""}<a href={x.url} target="_blank" rel="noopener noreferrer" style={{ color: C.dim }}>{x.name}</a>{x.kind === "二次" ? (en ? " (secondary)" : "（二次）") : ""}</span>)}
    </div>
  );
}
function GovPills({ items, val, onPick, col = C.teal }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
      {items.map(([k, label]) => (
        <button key={k} onClick={() => onPick(k)} style={{ background: val === k ? col : C.surface, color: val === k ? C.bg : C.text, border: `1px solid ${val === k ? col : C.line}`, borderRadius: 999, padding: "4px 11px", fontSize: 11.5, fontWeight: 700, cursor: "pointer" }}>{label}</button>
      ))}
    </div>
  );
}
const GOVREG_RL = { "日本": ["日本", "Japan"], "米国（連邦）": ["米国（連邦）", "US (federal)"], "米国（州）": ["米国（州）", "US (states)"], "EU": ["EU", "EU"], "英国": ["英国", "UK"], "中国": ["中国", "China"], "韓国": ["韓国", "Korea"], "シンガポール": ["シンガポール", "Singapore"], "インド": ["インド", "India"], "国際": ["国際", "International"] };
// ---- 図解の共通部品（色は TechHub の暗い背景で検査済み：分類3色、件数の濃淡4段） ----
const GV_COL = { law: "#3987e5", gov: "#d95926", soft: "#199e70" };
const GV_RAMP = ["#2b6660", "#2f8f84", "#45b3a5", "#7fe0d3"];
const GV_BIND_L = { law: ["法令（拘束力あり）", "Binding law"], gov: ["政府内向け（大統領令・行政文書）", "Government-internal (orders, memos)"], soft: ["非拘束（ガイドライン・指針など）", "Non-binding (guidelines etc.)"] };
const govBind = (k) => (["法律", "規則"].includes(k) ? "law" : ["大統領令", "行政文書"].includes(k) ? "gov" : "soft");
const GOVREG_ORDER = ["日本", "国際", "米国（連邦）", "米国（州）", "EU", "英国", "中国", "韓国", "シンガポール", "インド"];
const GOVREG_STAGE = {
  "jp-ai-act": ["施行中", "In force"], "jp-appi-2026": ["公布済み・施行前", "Promulgated, not yet in force"],
  "us-co-sb26-189": ["成立・2027年1月施行", "Enacted, in force Jan 2027"], "us-tx-traiga": ["施行中", "In force"],
  "eu-ai-act": ["段階的に適用中", "Applying in stages"], "eu-ai-omnibus": ["発効済み（段階的に適用）", "In force, staged"],
  "eu-gpai-obligations": ["適用中", "Applying"], "eu-ai-act-art50": ["適用中", "Applying"], "eu-pld": ["発効済み（適用日は未確認）", "In force (application date unconfirmed)"],
  "eu-cra": ["段階的に適用中", "Applying in stages"], "uk-data-protection-ai": ["施行中（新法は段階施行）", "In force (new act staged)"],
  "kr-ai-basic-act": ["施行中（猶予期間中）", "In force (grace period)"], "in-it-rules-synthetic-content-2026": ["施行中", "In force"],
  "uk-ai-framework": ["政府の方針", "Government policy"], "uk-aisi": ["政府機関", "Government body"],
};
const govStage = (x) => GOVREG_STAGE[x.id] || (govBind(x.kind) === "law" ? ["施行中", "In force"] : govBind(x.kind) === "gov" ? ["発出済み", "Issued"] : ["公表済み（非拘束）", "Published (non-binding)"]);
const govDay = (d) => { const [y, m, dd] = d.split("-").map(Number); return Date.UTC(y, (m || 1) - 1, dd || 1); };
function GvLegend({ en, items }) {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: C.muted, margin: "4px 0 8px" }}>
      {items.map(([col, label, hollow], i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: hollow ? "transparent" : col, border: `2px solid ${col}`, boxSizing: "border-box" }} />{label}
        </span>
      ))}
    </div>
  );
}
function GvKpi({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 8, marginBottom: 12 }}>
      {items.map(([n, label, col], i) => (
        <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 10, padding: "9px 12px", borderTop: `3px solid ${col || C.line}` }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.text, lineHeight: 1.1 }}>{n}</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}
const GV_H = ({ children }) => <div style={{ fontSize: 13.5, fontWeight: 800, color: C.text, margin: "16px 0 6px" }}>{children}</div>;
const GV_SUB = ({ children }) => <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 6, lineHeight: 1.6 }}>{children}</div>;

// ---------- 規制マップ ----------
function GovRegDetail({ x, en }) {
  const L = (v) => GOVX_L(v, en);
  if (!x) return null;
  const b = govBind(x.kind);
  return (
    <div style={{ ...DGM_DETAIL, borderLeftColor: GV_COL[b], fontSize: 12, color: C.muted, lineHeight: 1.7 }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 10.5, fontWeight: 800, color: GV_COL[b], border: `1px solid ${GV_COL[b]}`, borderRadius: 99, padding: "0 7px" }}>{L(GV_BIND_L[b])}</span>
        <span style={{ fontSize: 10.5, color: C.gold }}>{L(govStage(x))}</span>
        <span style={{ fontSize: 10.5, color: C.dim }}>{L(GOVREG_RL[x.region] || [x.region, x.region])}・{x.kind}</span>
      </div>
      <div style={{ fontWeight: 800, color: C.text, fontSize: 13.5 }}>{L(x.name)}</div>
      <div style={{ color: C.gold, margin: "2px 0 6px" }}>{L(x.status)}</div>
      <div style={{ marginBottom: 6 }}><GovShare en={en} url={govLink("regmap", { id: x.id })} /></div>
      {(x.what || []).length ? <><b style={{ color: C.text }}>{en ? "What it sets out" : "何を定めるか"}</b>{x.what.map((w, i) => <div key={i}>・{L(w)}</div>)}</> : null}
      {x.who ? <div style={{ marginTop: 4 }}><b style={{ color: C.text }}>{en ? "Who: " : "対象："}</b>{L(x.who)}</div> : null}
      {(x.duty || []).length ? <div style={{ marginTop: 4 }}><b style={{ color: C.text }}>{en ? "What companies must do" : "企業に求められること"}</b>{x.duty.map((w, i) => <div key={i}>・{L(w)}</div>)}</div> : null}
      {x.penalty && L(x.penalty) ? <div style={{ marginTop: 4 }}><b style={{ color: C.text }}>{en ? "Penalties: " : "罰則・制裁："}</b>{L(x.penalty)}</div> : null}
      {x.jp && L(x.jp) ? <div style={{ marginTop: 6, background: C.surface, borderRadius: 8, padding: "6px 9px" }}><b style={{ color: C.text }}>{en ? "For Japanese companies: " : "日本企業が気を付けること："}</b>{L(x.jp)}</div> : null}
      {x.note ? <div style={{ fontSize: 11, color: C.dim, marginTop: 4 }}>{L(x.note)}</div> : null}
      <GovSrc src={x.src} en={en} />
    </div>
  );
}
function GovRegTimeline({ en, list, sel, onPick }) {
  const [hov, setHov] = useState(null);
  const L = (v) => GOVX_L(v, en);
  const regions = GOVREG_ORDER.filter((r) => list.some((x) => x.region === r));
  const W = 920, LX = 118, RX = 14, TOP = 30, LANE = 30;
  const t0 = govDay("2021-10"), t1 = govDay("2029-01"), today = govDay(GOVREG_ASOF);
  const X = (d) => LX + ((govDay(d) - t0) / (t1 - t0)) * (W - LX - RX);
  const H = TOP + regions.length * LANE + 22;
  const ev = list.flatMap((x) => (x.dates || []).map((d) => ({ ...d, x, b: govBind(x.kind) })));
  const yrs = [2022, 2023, 2024, 2025, 2026, 2027, 2028];
  const info = hov || (sel ? { x: sel, d: "", ev: null } : null);
  return (
    <div style={DGM_WRAP}>
      <GvLegend en={en} items={[[GV_COL.law, L(GV_BIND_L.law)], [GV_COL.gov, L(GV_BIND_L.gov)], [GV_COL.soft, L(GV_BIND_L.soft)], [C.muted, en ? "hollow = scheduled (after today)" : "白抜き＝予定（今日より後）", true]]} />
      <div style={{ minHeight: 34, fontSize: 12, color: C.muted, lineHeight: 1.5, marginBottom: 4 }}>
        {info && info.ev ? <><span style={{ fontFamily: "ui-monospace,monospace", color: govDay(info.d) > today ? C.gold : C.teal }}>{info.d}</span>　<b style={{ color: C.text }}>{L(info.x.short || info.x.name)}</b>：{L(info.ev)}{govDay(info.d) > today ? (en ? " (scheduled)" : "（予定）") : ""}</> : null}
      </div>
      <div className="gh-figscroll">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={en ? "Timeline of AI regulations by jurisdiction" : "法域ごとのAI規制の年表"} style={{ display: "block" }}>
          {yrs.map((y) => { const x = X(`${y}-01-01`); return <g key={y}><line x1={x} x2={x} y1={TOP - 8} y2={H - 6} stroke={C.line} strokeWidth="1" /><text x={x + 3} y={TOP - 12} fill={C.dim} fontSize="11">{y}</text></g>; })}
          {regions.map((r, i) => (
            <g key={r}>
              <line x1={LX} x2={W - RX} y1={TOP + i * LANE + LANE / 2} y2={TOP + i * LANE + LANE / 2} stroke={C.line} strokeWidth="1" strokeDasharray="2 4" />
              <text x={LX - 8} y={TOP + i * LANE + LANE / 2 + 4} textAnchor="end" fill={C.muted} fontSize="11.5" fontWeight="700">{L(GOVREG_RL[r] || [r, r])}</text>
            </g>
          ))}
          <line x1={X(GOVREG_ASOF)} x2={X(GOVREG_ASOF)} y1={TOP - 6} y2={H - 4} stroke={C.gold} strokeWidth="2" strokeDasharray="4 3" />
          <text x={X(GOVREG_ASOF) - 4} y={H - 8} textAnchor="end" fill={C.gold} fontSize="10.5" fontWeight="700">{en ? `today ${GOVREG_ASOF}` : `今日 ${GOVREG_ASOF}`}</text>
          {ev.map((e, i) => {
            const cx = X(e.d), cy = TOP + regions.indexOf(e.x.region) * LANE + LANE / 2, fut = govDay(e.d) > today, on = sel && sel.id === e.x.id;
            return (
              <g key={i} style={{ cursor: "pointer" }} onMouseEnter={() => setHov({ x: e.x, d: e.d, ev: e.ev })} onMouseLeave={() => setHov(null)} onClick={() => onPick(e.x)}>
                <circle cx={cx} cy={cy} r={11} fill="transparent" />
                <circle cx={cx} cy={cy} r={on ? 7 : 5.5} fill={fut ? C.surface2 : GV_COL[e.b]} stroke={fut ? GV_COL[e.b] : C.surface2} strokeWidth="2" />
                <title>{`${e.d} ${L(e.x.short || e.x.name)}：${L(e.ev)}`}</title>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
function GovRegCompare({ en, onPick }) {
  const [cell, setCell] = useState(null);
  const L = (v) => GOVX_L(v, en);
  const R = GOVREG_CMP;
  const byId = (id) => GOVREG_ITEMS.find((x) => x.id === id);
  return (
    <div>
      <GV_SUB>{en ? "Eight jurisdictions side by side. Each cell is drawn only from the entries on this map." : "8つの法域を横に並べた。各マスはこの地図の項目だけから書いた。"}</GV_SUB>
      <div className="gh-figscroll">
        <div style={{ minWidth: 980, display: "grid", gridTemplateColumns: `130px repeat(${R.cols.length},minmax(0,1fr))`, gap: 3 }}>
          <div />
          {R.cols.map((c) => <div key={c} style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, borderBottom: `2px solid ${C.teal}`, paddingBottom: 3 }}>{L(GOVREG_RL[c] || [c, c])}</div>)}
          {R.rows.map((r) => (
            <React.Fragment key={r.key}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.text, paddingTop: 4 }}>{L(r.label)}</div>
              {R.cols.map((c) => {
                const v = r.cells[c] || {}, on = cell && cell[0] === r.key && cell[1] === c, none = !(v.refs || []).length;
                return <button key={c} onClick={() => setCell(on ? null : [r.key, c])} style={{ textAlign: "left", background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, borderRadius: 7, padding: "5px 6px", fontSize: 11, lineHeight: 1.45, color: none ? C.dim : C.muted, cursor: "pointer" }}>{L(v.t)}</button>;
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      {cell ? (() => {
        const r = R.rows.find((x) => x.key === cell[0]), v = r.cells[cell[1]] || {};
        return (
          <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}>
            <div style={{ fontSize: 12, color: C.text, fontWeight: 800 }}>{L(GOVREG_RL[cell[1]] || [cell[1], cell[1]])} × {L(r.label)}</div>
            <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, margin: "3px 0 6px" }}>{L(v.t)}</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{(v.refs || []).map((id) => { const x = byId(id); return x ? <button key={id} onClick={() => onPick(x)} style={{ background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${GV_COL[govBind(x.kind)]}`, borderRadius: 7, color: C.text, fontSize: 11.5, padding: "3px 8px", cursor: "pointer" }}>{L(x.short || x.name)} →</button> : null; })}</div>
          </div>
        );
      })() : null}
    </div>
  );
}
function GovRegNext({ en, onPick }) {
  const L = (v) => GOVX_L(v, en);
  const today = govToday();
  const all = (GOVREG_CMP.upcoming || []).map((u) => ({ ...u, x: GOVREG_ITEMS.find((y) => y.id === u.id) })).filter((u) => u.x);
  const list = all.filter((u) => govEnd(u.d) >= today), past = all.filter((u) => govEnd(u.d) < today);
  let ym = "";
  return (
    <div>
      <GV_SUB>{en ? `Milestones after ${GOVREG_ASOF} (the check date), from the entries on this map. Dates come from the official pages as of that day — re-check before relying on one. Today is ${today}; milestones before today move to "passed".` : `${GOVREG_ASOF}（確認日）より後の予定（この地図の項目から）。日付はその時点の公式ページによる。使う前に最新の状況を確かめること。今日（${today}）より前の予定は「経過」に移る。`}</GV_SUB>
      {past.length ? (
        <div style={{ ...DGM_DETAIL, borderLeftColor: C.wine, marginBottom: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? `Passed since the check date (${past.length}) — confirm what actually happened` : `確認日以降に過ぎた予定（${past.length}件）— 実際にどうなったかを確かめる`}</div>
          {past.map((u, i) => <button key={i} onClick={() => onPick(u.x)} style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", border: "none", color: C.muted, fontSize: 12, lineHeight: 1.6, cursor: "pointer", padding: "1px 0" }}><span style={{ fontFamily: "ui-monospace,monospace", color: C.dim }}>{u.d}</span>　<b style={{ color: C.text }}>{L(u.x.short || u.x.name)}</b>：{L(u.ev)}</button>)}
        </div>
      ) : null}
      {list.length ? null : <div style={DGM_HINT}>{en ? "No upcoming milestones remain from the check date. The map needs a new check." : "確認日時点の予定はすべて過ぎた。地図の確認し直しが必要。"}</div>}
      <div style={{ borderLeft: `2px solid ${C.line}`, marginLeft: 8, paddingLeft: 14 }}>
        {list.map((u, i) => {
          const head = u.d.slice(0, 7) !== ym ? (ym = u.d.slice(0, 7)) : null, b = govBind(u.x.kind);
          return (
            <React.Fragment key={i}>
              {head ? <div style={{ fontSize: 12.5, fontWeight: 800, color: C.gold, margin: "10px 0 4px", position: "relative" }}><span style={{ position: "absolute", left: -21, top: 4, width: 12, height: 12, borderRadius: 99, background: C.gold }} />{head}</div> : null}
              <button onClick={() => onPick(u.x)} style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: 8, width: "100%", textAlign: "left", background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${GV_COL[b]}`, borderRadius: 8, padding: "6px 9px", marginBottom: 4, cursor: "pointer", color: C.text }}>
                <span style={{ fontFamily: "ui-monospace,monospace", fontSize: 11.5, color: C.gold }}>{u.d}</span>
                <span style={{ fontSize: 12, lineHeight: 1.5 }}><b>{L(u.x.short || u.x.name)}</b><span style={{ color: C.dim }}>（{L(GOVREG_RL[u.x.region] || [u.x.region, u.x.region])}）</span>：<span style={{ color: C.muted }}>{L(u.ev)}</span></span>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
function GovRegMap({ en, deep }) {
  const [sel, setSel] = useState(() => (deep && deep.id ? GOVREG_ITEMS.find((x) => x.id === deep.id) || null : null));
  const [hov, setHov] = useState(null);
  const [view, setView] = useState("map");
  const [bind, setBind] = useState("all");
  const [ahead, setAhead] = useState(false);
  const side = useRef(null);
  const L = (v) => GOVX_L(v, en);
  const regions = GOVREG_ORDER.filter((r) => GOVREG_ITEMS.some((x) => x.region === r));
  const cnt = (b) => GOVREG_ITEMS.filter((x) => govBind(x.kind) === b).length;
  const now = Math.max(govDay(GOVREG_ASOF), govDay(govToday()));
  const hasAhead = (x) => (x.dates || []).some((d) => govDay(d.d) > now);
  const fut = GOVREG_ITEMS.flatMap((x) => x.dates || []).filter((d) => govDay(d.d) > now).length;
  const nNext = (GOVREG_CMP.upcoming || []).filter((u) => govEnd(u.d) >= govToday()).length;
  const show = (x) => (bind === "all" || govBind(x.kind) === bind) && (!ahead || hasAhead(x));
  const nShown = GOVREG_ITEMS.filter(show).length;
  // 選んだら詳細を見せる：広い画面は横に固定、狭い画面や地図以外の表示では詳細までスクロールする
  const pick = (x) => {
    const off = sel && sel.id === x.id;
    setSel(off ? null : x);
    if (!off) setTimeout(() => { try { const el = side.current; if (!el) return; const r = el.getBoundingClientRect(); if (r.top > window.innerHeight - 80 || r.top < 0 || window.innerWidth <= 960 || view !== "map") el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 30);
  };
  const chip = (x, wide) => {
    const b = govBind(x.kind), on = sel && sel.id === x.id, vis = show(x);
    return (
      <button key={x.id} onClick={() => pick(x)} onMouseEnter={() => setHov(x)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(x)} onBlur={() => setHov(null)}
        title={L(x.name) + "\n" + L(govStage(x))} aria-pressed={!!on}
        style={{ display: wide ? "block" : "inline-flex", alignItems: "center", gap: 5, width: wide ? "100%" : "auto", textAlign: "left", background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, borderLeft: `4px solid ${GV_COL[b]}`, borderRadius: 7, padding: "3px 8px", margin: "0 4px 4px 0", cursor: "pointer", color: C.text, fontSize: 11.5, lineHeight: 1.35, opacity: vis ? 1 : 0.22, transition: "opacity .15s" }}>
        {L(x.short || x.name)}{hasAhead(x) ? <span aria-label={en ? "has dates ahead" : "これからの予定あり"} style={{ color: C.gold, fontSize: 10.5 }}>◷</span> : null}
        {wide ? <span style={{ display: "block", fontSize: 10, color: C.dim }}>{L(govStage(x))}</span> : null}
      </button>
    );
  };
  const cur = sel || hov;
  const panel = (
    <div ref={side} className={view === "map" ? "gv-side" : undefined}>
      {cur ? (
        <>
          {!sel ? <div style={{ fontSize: 10.5, color: C.dim, margin: "2px 0 -4px" }}>{en ? "Preview" : "プレビュー"}</div> : (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: -6 }}>
              <span style={{ fontSize: 10.5, color: C.gold }}>{en ? "Pinned" : "固定中"}</span>
              <button className="gh-btn" onClick={() => setSel(null)} style={{ fontSize: 11, padding: "2px 9px" }}>{en ? "Close ×" : "閉じる ×"}</button>
            </div>
          )}
          <GovRegDetail x={cur} en={en} />
        </>
      ) : null}
    </div>
  );
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>
        {en ? `AI laws and guidelines by jurisdiction, as of ${GOVREG_ASOF}. Colour shows how binding each one is; the timeline shows what has started and what is still to come. Every entry links the official text it was checked against.` : `法域ごとのAI規制・ガイドライン（${GOVREG_ASOF}時点）。色は拘束力の強さ、年表は始まったものとこれからのもの。各項目は確かめた公式ページにリンクしている。`}
      </div>
      <GvKpi items={[[GOVREG_ITEMS.length, en ? "laws & guidelines" : "法令・ガイドライン", C.gold], [cnt("law"), L(GV_BIND_L.law), GV_COL.law], [cnt("gov"), L(GV_BIND_L.gov), GV_COL.gov], [cnt("soft"), L(GV_BIND_L.soft), GV_COL.soft], [fut, en ? "milestones still ahead" : "これからの予定", C.gold]]} />
      <GovPills items={[["map", en ? "Map: jurisdiction × binding force" : "地図：地域 × 拘束力"], ["cmp", en ? "Compare 8 jurisdictions" : "比較表（8法域）"], ["time", en ? "Timeline" : "年表"], ["next", en ? `Coming up (${nNext})` : `これからの期限（${nNext}）`], ["list", en ? "List" : "一覧"]]} val={view} onPick={setView} col={C.gold} />
      {view === "map" || view === "list" ? (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: C.dim }}>{en ? "Show" : "絞る"}</span>
          {[["all", en ? "All" : "すべて", C.gold], ["law", L(GV_BIND_L.law), GV_COL.law], ["gov", L(GV_BIND_L.gov), GV_COL.gov], ["soft", L(GV_BIND_L.soft), GV_COL.soft]].map(([k, l, col]) => (
            <button key={k} onClick={() => setBind(k)} aria-pressed={bind === k} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, border: `1px solid ${bind === k ? col : C.line}`, background: bind === k ? C.surface2 : "transparent", color: bind === k ? C.text : C.muted, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }}>
              {k !== "all" ? <span style={{ width: 8, height: 8, borderRadius: 2, background: col }} /> : null}{l}{k !== "all" ? `（${cnt(k)}）` : ""}
            </button>
          ))}
          <button onClick={() => setAhead(!ahead)} aria-pressed={ahead} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, border: `1px solid ${ahead ? C.gold : C.line}`, background: ahead ? C.surface2 : "transparent", color: ahead ? C.gold : C.muted, cursor: "pointer" }}>◷ {en ? "Only those with dates ahead" : "これからの予定があるものだけ"}</button>
          <span style={{ fontSize: 11, color: C.dim }}>{en ? `${nShown} of ${GOVREG_ITEMS.length}` : `${GOVREG_ITEMS.length}件中 ${nShown}件`}</span>
        </div>
      ) : null}
      {view === "map" ? (
        <div className="gv-split">
          <div className="gh-figscroll">
            <div style={{ minWidth: 560, display: "grid", gridTemplateColumns: "92px minmax(0,1.1fr) minmax(0,0.75fr) minmax(0,1.25fr)", gap: 4 }}>
              <div />
              {["law", "gov", "soft"].map((b) => (
                <button key={b} onClick={() => setBind(bind === b ? "all" : b)} title={en ? "Show only this column (click again for all)" : "この列だけ見る（もう一度押すと全部）"} style={{ textAlign: "left", fontSize: 11, fontWeight: 800, color: GV_COL[b], background: "transparent", border: "none", borderBottom: `2px solid ${GV_COL[b]}`, padding: "0 0 3px", cursor: "pointer", opacity: bind === "all" || bind === b ? 1 : 0.4 }}>{L(GV_BIND_L[b])} <span style={{ color: C.dim, fontWeight: 600 }}>{cnt(b)}</span></button>
              ))}
              {regions.map((r) => {
                const all = GOVREG_ITEMS.filter((x) => x.region === r);
                return (
                  <React.Fragment key={r}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.text, paddingTop: 4, opacity: all.some(show) ? 1 : 0.35 }}>{L(GOVREG_RL[r] || [r, r])}<div style={{ fontSize: 10, color: C.dim, fontWeight: 400 }}>{all.length}{en ? " items" : "件"}</div></div>
                    {["law", "gov", "soft"].map((b) => {
                      const xs = all.filter((x) => govBind(x.kind) === b);
                      return <div key={b} style={{ background: xs.length ? "rgba(255,255,255,0.025)" : "transparent", borderRadius: 8, padding: xs.length ? "4px 4px 0" : 0, minHeight: 26, display: "flex", flexWrap: "wrap", alignContent: "flex-start" }}>{xs.map((x) => chip(x, false))}</div>;
                    })}
                  </React.Fragment>
                );
              })}
            </div>
            <GvLegend en={en} items={[[GV_COL.law, L(GV_BIND_L.law)], [GV_COL.gov, L(GV_BIND_L.gov)], [GV_COL.soft, L(GV_BIND_L.soft)]]} />
            <div style={{ fontSize: 11, color: C.dim, marginTop: -4 }}>◷ {en ? "has a date still ahead (from today)" : "今日より先の予定がある"}</div>
          </div>
          {panel}
        </div>
      ) : null}
      {view === "time" ? <GovRegTimeline en={en} list={GOVREG_ITEMS} sel={sel} onPick={pick} /> : null}
      {view === "cmp" ? <GovRegCompare en={en} onPick={(x) => pick(x)} /> : null}
      {view === "next" ? <GovRegNext en={en} onPick={(x) => pick(x)} /> : null}
      {view === "list" ? GOVREG_ORDER.filter((r) => regions.includes(r)).map((r) => (
        <div key={r} style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.teal, margin: "6px 0 4px" }}>{L(GOVREG_RL[r] || [r, r])}</div>
          {GOVREG_ITEMS.filter((x) => x.region === r && show(x)).map((x) => chip(x, true))}
        </div>
      )) : null}
      {view !== "map" ? panel : null}
    </div>
  );
}

// ---------- 業界別チェック ----------
const GOVIND_TH = [["ai", "AIそのものの規律", "AI-specific rules", "AI", "AI"], ["pi", "個人情報・データ", "Personal data", "個人情報", "Data"], ["out", "委託・クラウド・調達", "Outsourcing, cloud, procurement", "委託・調達", "Outsourcing"], ["sec", "セキュリティ", "Security", "セキュリティ", "Security"], ["model", "モデル検証・業務規制", "Model validation & conduct", "モデル・業務", "Models & conduct"], ["prod", "製品・機器の安全と責任", "Product safety & liability", "製品安全", "Product safety"], ["info", "記録・秘密・輸出管理", "Records, secrets, export", "記録・秘密", "Records"], ["ip", "知的財産・著作権", "IP & copyright", "知財・著作権", "IP"], ["cons", "消費者保護・表示・広告", "Consumer protection & advertising", "消費者・表示", "Consumers"], ["labor", "雇用・労働", "Employment & labour", "雇用・労働", "Employment"]];
const GOVIND_BASE = ["jp-ai-act", "jp-ai-biz-guideline", "jp-ppc-genai-alert", "jp-appi-2026", "jp-copyright-ai", "jp-ip-principle-code", "jp-aisi-guides", "eu-ai-act"];
const govKindG = (k) => (k === "法律" || k === "判例" ? "law" : k === "基準" ? "std" : "guide");
const GOVIND_KG = { law: ["法令・判例", "Statutes & case law"], guide: ["指針・ガイドライン・原則", "Guidance & principles"], std: ["基準・規格", "Standards"] };
const GOVIND_KIND = { 法律: "Statute", 判例: "Case law", 基準: "Standard", ガイドライン: "Guideline", 原則: "Principles", 指針: "Guidance" };
function GovIndustry({ en, onMode, onTab, deep }) {
  const [k, setK] = useState(deep && GOVIND.some((x) => x.key === deep.k) ? deep.k : GOVIND[0].key);
  const [th, setTh] = useState(null);
  const [sel, setSel] = useState(null);
  const [base, setBase] = useState(null);
  const [hv, setHv] = useState(null); // { k, t, x, y }：カーソルを当てたマス
  const [sortT, setSortT] = useState(null);
  useEffect(() => { if (!hv) return undefined; const f = () => setHv(null); window.addEventListener("scroll", f, true); return () => window.removeEventListener("scroll", f, true); }, [hv]);
  const L = (x) => GOVX_L(x, en);
  const d = GOVIND.find((x) => x.key === k) || GOVIND[0];
  const sc = GOVDOJO_SCENARIOS.filter((x) => (d.scen || []).includes(x.industry));
  const count = (ind, t) => ind.regs.filter((r) => (r.themes || []).includes(t)).length;
  const max = Math.max(...GOVIND.flatMap((ind) => GOVIND_TH.map(([t]) => count(ind, t))));
  const rampI = (n) => Math.min(GV_RAMP.length - 1, Math.floor(((n - 1) / Math.max(1, max - 1)) * (GV_RAMP.length - 1)));
  const shade = (n) => (n === 0 ? C.surface : GV_RAMP[rampI(n)]);
  const ink = (n) => (n > 0 && rampI(n) >= 2 ? C.bg : C.text);
  // 凡例：濃さごとの件数の範囲
  const bands = GV_RAMP.map((col, i) => { const ns = []; for (let n = 1; n <= max; n++) if (rampI(n) === i) ns.push(n); return ns.length ? [col, ns[0] === ns[ns.length - 1] ? `${ns[0]}` : `${ns[0]}–${ns[ns.length - 1]}`] : null; }).filter(Boolean);
  const rowsInd = sortT ? GOVIND.slice().sort((p, q) => count(q, sortT) - count(p, sortT)) : GOVIND;
  const hvInd = hv ? GOVIND.find((x) => x.key === hv.k) : null;
  const hvRules = hvInd ? hvInd.regs.filter((r) => (r.themes || []).includes(hv.t)) : [];
  const regs = d.regs.map((r, i) => ({ ...r, i, tags: r.themes || [], os: !!r.os }));
  const cur = sel != null ? regs[sel] : null;
  // 地図のボタンは長い括弧書きを省く。省くと同じ名前が並ぶ規定は、括弧書きを残して見分けられるようにする
  const cut = (r) => L(r.name).replace(/（[^）]{12,}）/, "");
  const dup = new Set(regs.map(cut).filter((x, i, a) => a.indexOf(x) !== i));
  const label = (r) => (dup.has(cut(r)) ? L(r.name).replace(/^(.{56}).+$/, "$1…") : cut(r));
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>
        {en ? "What each industry must check before and while using AI. The heat map shows where each industry's rules concentrate. Rules that don't mention AI are marked as applications." : "業界ごとに、AIを入れる前と使っている間に確かめる規定。下の表は、業界ごとに規定がどのテーマに集まっているか（濃いほど多い）。AIに直接触れていない規定は「当てはめ」と明記。"}
      </div>
      <div style={{ background: C.surface2, borderRadius: 10, padding: "9px 12px", marginBottom: 10 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text, marginBottom: 2 }}>{en ? "Check in every industry first" : "業界を問わず、まず確かめる横断ルール"}</div>
        <div style={{ fontSize: 11, color: C.dim, marginBottom: 6 }}>{en ? "Cross-sector entries from the regulation map. EU rules matter where you place AI on the EU market or use it there." : "規制マップの項目から。EUのルールは、EU市場でAIを提供・利用する場合に関係する。"}</div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {GOVIND_BASE.map((id) => { const x = GOVREG_ITEMS.find((y) => y.id === id); if (!x) return null; const on = base && base.id === id; return <button key={id} onClick={() => setBase(on ? null : x)} style={{ background: on ? C.surface : "transparent", border: `1px solid ${on ? C.gold : C.line}`, borderLeft: `4px solid ${GV_COL[govBind(x.kind)]}`, borderRadius: 7, color: C.text, fontSize: 11.5, padding: "4px 9px", cursor: "pointer" }}>{L(x.short || x.name)}</button>; })}
        </div>
        {base ? <GovRegDetail x={base} en={en} /> : null}
      </div>
      <GV_H>{en ? `Where the rules concentrate: ${GOVIND.length} industries × themes (number of rules)` : `規定が集まるテーマ：${GOVIND.length}業界 × テーマ（規定の数）`}</GV_H>
      <div className="gh-figscroll">
        <div style={{ minWidth: 760, display: "grid", gridTemplateColumns: `150px repeat(${GOVIND_TH.length},minmax(0,1fr))`, gap: 3 }}>
          <div style={{ position: "sticky", left: 0, zIndex: 1, background: C.bg }} />
          {GOVIND_TH.map(([t, ja, enl, sj, se]) => <button key={t} onClick={() => setSortT(sortT === t ? null : t)} title={(en ? enl : ja) + (en ? " — click to sort industries by this theme" : " — 押すと、このテーマの規定が多い順に業界を並べる")} aria-pressed={sortT === t} style={{ fontSize: 10.5, fontWeight: 800, color: th === t || (hv && hv.t === t) || sortT === t ? C.gold : C.muted, textAlign: "center", lineHeight: 1.25, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 0 3px", background: "transparent", border: "none", borderBottom: `2px solid ${th === t || sortT === t ? C.gold : hv && hv.t === t ? C.muted : C.line}`, cursor: "pointer" }}>{en ? se : sj}{sortT === t ? " ▼" : ""}</button>)}
          {rowsInd.map((ind) => (
            <React.Fragment key={ind.key}>
              <button onClick={() => { setK(ind.key); setSel(null); }} style={{ position: "sticky", left: 0, zIndex: 1, background: ind.key === k ? C.surface2 : hv && hv.k === ind.key ? C.surface : C.bg, border: "none", borderLeft: `3px solid ${ind.key === k ? C.gold : hv && hv.k === ind.key ? C.muted : "transparent"}`, borderRadius: 4, color: ind.key === k ? C.gold : C.text, fontSize: 11.5, fontWeight: 800, padding: "3px 6px", cursor: "pointer", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 4 }}><span>{L([ind.ind, ind.ind_en])}</span><span style={{ fontSize: 10, color: C.dim, fontWeight: 600 }}>{ind.regs.length}</span></button>
              {GOVIND_TH.map(([t, ja, enl]) => {
                const n = count(ind, t), on = th === t && k === ind.key;
                const cross = hv && (hv.k === ind.key || hv.t === t), me = hv && hv.k === ind.key && hv.t === t;
                const enter = (e) => { const r = e.currentTarget.getBoundingClientRect(); setHv({ k: ind.key, t, x: r.right, y: r.top, l: r.left }); };
                return <button key={t} onClick={() => { setK(ind.key); setTh(on ? null : t); setSel(null); }} onMouseEnter={enter} onFocus={enter} onMouseLeave={() => setHv(null)} onBlur={() => setHv(null)} aria-label={`${L([ind.ind, ind.ind_en])} × ${en ? enl : ja}: ${n}`} style={{ background: shade(n), color: ink(n), border: `2px solid ${on ? C.gold : me ? C.text : "transparent"}`, outline: cross && !me ? `1px solid ${C.line}` : "none", borderRadius: 6, height: 28, fontSize: 12, fontWeight: 800, cursor: "pointer", opacity: hv && !cross ? 0.55 : 1, transition: "opacity .12s" }}>{n || "·"}</button>;
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 11, color: C.muted, marginTop: 6 }}>
        <span>{en ? "Rules per cell:" : "1マスの規定の数："}</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 12, borderRadius: 3, background: C.surface, border: `1px solid ${C.line}` }} />0</span>
        {bands.map(([col, l]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 12, borderRadius: 3, background: col }} />{l}</span>)}
        <span style={{ color: C.dim }}>{sortT ? (en ? "Sorted by the marked theme." : "▼のテーマの多い順。") : null}</span>
      </div>
      {hv && hvInd ? (
        <div role="tooltip" style={{ position: "fixed", zIndex: 50, pointerEvents: "none", top: Math.max(8, Math.min(hv.y, (typeof window !== "undefined" ? window.innerHeight : 800) - 220)), ...(hv.x + 300 < (typeof window !== "undefined" ? window.innerWidth : 1200) ? { left: hv.x + 8 } : { left: Math.max(8, hv.l - 298) }), width: 290, background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 8, padding: "8px 10px", boxShadow: "0 6px 20px rgba(0,0,0,.45)" }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: C.text }}>{L([hvInd.ind, hvInd.ind_en])} × {L(GOVIND_TH.find((x) => x[0] === hv.t).slice(1, 3))}</div>
          <div style={{ fontSize: 11, color: C.gold, margin: "2px 0 4px" }}>{en ? `${hvRules.length} rules` : `${hvRules.length}件の規定`}</div>
          {hvRules.slice(0, 6).map((r, i) => <div key={i} style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>・{cut(r)}</div>)}
          {hvRules.length > 6 ? <div style={{ fontSize: 10.5, color: C.dim }}>{en ? `+${hvRules.length - 6} more` : `ほか${hvRules.length - 6}件`}</div> : null}
          
        </div>
      ) : null}
      <GV_H>{en ? `${L([d.ind, d.ind_en])}: the map of rules` : `${d.ind}：規定の地図`}{th ? <span style={{ fontSize: 11, color: C.gold, marginLeft: 8 }}>{en ? "highlight: " : "強調："}{L(GOVIND_TH.find((x) => x[0] === th).slice(1))}<button onClick={() => setTh(null)} style={{ marginLeft: 6, background: "transparent", border: `1px solid ${C.line}`, color: C.muted, borderRadius: 6, fontSize: 10.5, cursor: "pointer" }}>{en ? "clear" : "解除"}</button></span> : null}</GV_H>
      <div style={{ marginBottom: 6 }}><GovShare en={en} url={govLink("industry", { k })} /></div>
      <div className="gh-figscroll">
        <div style={{ minWidth: 560, display: "grid", gridTemplateColumns: "120px repeat(2,minmax(0,1fr))", gap: 6 }}>
          <div />
          {[["dom", en ? "Japan" : "国内"], ["os", en ? "Overseas / international" : "海外・国際"]].map(([c, label]) => <div key={c} style={{ fontSize: 11, fontWeight: 800, color: C.teal, borderBottom: `2px solid ${C.teal}`, paddingBottom: 3 }}>{label}</div>)}
          {["law", "guide", "std"].map((g) => (
            <React.Fragment key={g}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.text, paddingTop: 5 }}>{L(GOVIND_KG[g])}</div>
              {[false, true].map((os) => (
                <div key={String(os)} style={{ background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 4, minHeight: 30 }}>
                  {regs.filter((r) => govKindG(r.kind) === g && r.os === os).map((r) => {
                    const hit = !th || r.tags.includes(th), on = sel === r.i;
                    return <button key={r.i} onClick={() => setSel(on ? null : r.i)} title={L(r.name)} style={{ display: "block", width: "100%", textAlign: "left", background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, borderLeft: `4px solid ${hit ? C.teal : C.line}`, borderRadius: 7, padding: "4px 7px", marginBottom: 4, cursor: "pointer", color: C.text, fontSize: 11.5, lineHeight: 1.35, opacity: hit ? 1 : 0.35 }}>{label(r)}</button>;
                  })}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      {cur ? (
        <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}>
          <div style={{ fontWeight: 800, color: C.text, fontSize: 13 }}>{L(cur.name)}</div>
          <div style={{ fontSize: 11, color: C.dim, margin: "2px 0 4px" }}>{L(cur.owner)}・{en ? GOVIND_KIND[cur.kind] || cur.kind : cur.kind}{cur.tags.length ? " ・ " + cur.tags.map((t) => L(GOVIND_TH.find((x) => x[0] === t).slice(1))).join("／") : ""}</div>
          {(cur.ai || []).map((a, j) => <div key={j} style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>・{L(a)}</div>)}
          {cur.note ? <div style={{ fontSize: 11, color: C.gold, marginTop: 4 }}>{L(cur.note)}</div> : null}
          <GovSrc src={cur.src} en={en} />
        </div>
      ) : null}
      {(d.watch || []).length ? (
        <>
          <GV_H>{en ? "Watch points for AI in this industry" : "この業界でAIに特に気を付けること"}</GV_H>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 6 }}>
            {d.watch.map((w, i) => (
              <div key={i} style={{ display: "flex", gap: 8, background: C.surface, border: `1px solid ${C.line}`, borderRadius: 9, padding: "8px 10px" }}>
                <span style={{ flex: "0 0 22px", height: 22, borderRadius: 99, background: C.gold, color: C.bg, fontSize: 11.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                <span style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>{L(w)}</span>
              </div>
            ))}
          </div>
        </>
      ) : null}
      {sc.length ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 800, color: C.text, fontSize: 12.5, marginBottom: 4 }}>{en ? `Practise it: ${sc.length} scenarios` : `シナリオで練習する（${sc.length}本）`}</div>
          <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.7 }}>{sc.map((x) => (en && x.titleEn) || x.title).join(" ／ ")}</div>
          <button className="gh-btn" style={{ marginTop: 6 }} onClick={() => onMode && onMode("scenario")}>{en ? "Open scenarios →" : "シナリオを開く →"}</button>
        </div>
      ) : null}
      <GovToSales en={en} onTab={onTab} />
    </div>
  );
}

// ---------- ローコード統制 ----------
const GOVLC_LV = { tenant: ["テナント", "Tenant"], environment: ["環境", "Environment"], agent: ["エージェント", "Agent"], maker: ["作成者", "Maker"], monitor: ["監視・監査", "Monitoring & audit"], identity: ["ID・所有者", "Identity & ownership"] };
const GOVLC_ZONES = [
  { n: ["ゾーン1 市民開発", "Zone 1 · Citizen"], who: ["誰でも（自分がアクセスできる内容で）", "Anyone, on content they can already access"], reach: ["個人・チーム用（非公開）", "Personal or team, private"], ctl: [["開発者環境・環境ルーティング", "Developer environments, routing"], ["共有は無効", "Sharing disabled"], ["Microsoft 365 と Power Platform のコネクタのみ", "Only M365 and Power Platform connectors"]] },
  { n: ["ゾーン2 パートナー開発", "Zone 2 · Partnered"], who: ["IT が承認した訓練済みのメーカー（コーチが監督）", "IT-approved, trained makers with a coach"], reach: ["他チーム・部門向け", "Other teams and departments"], ctl: [["高度なコネクタポリシー・環境グループとルール", "Advanced connector policies, environment groups"], ["版管理用の ALM パイプライン", "ALM pipelines for versioning"], ["公開には IT 管理者の承認", "IT-admin approval to publish"]] },
  { n: ["ゾーン3 プロ開発", "Zone 3 · Professional"], who: ["プロの開発者と IT", "Pro developers and IT"], reach: ["全社・ミッションクリティカル", "Enterprise, mission-critical"], ctl: [["組織標準の ALM と最も強い統制", "Standard ALM, strongest controls"], ["SLA を持ち得る", "Possibly SLAs"], ["共有は Integrated Apps で管理", "Sharing via Integrated Apps"]] },
];
const GOVLC_STRICT = [[["個人の開発環境", "Personal development"], 2, 2], [["専用の開発環境", "Dedicated development"], 1, 2], [["専用のテスト・本番環境", "Dedicated test & production"], 1, 1]];
function GovLowCode({ en }) {
  const [step, setStep] = useState(0);
  const [ctl, setCtl] = useState(null);
  const L = (x) => GOVX_L(x, en);
  const short = (s) => s.split(/（| ― |\(/)[0];
  const S = GOVLC.steps[step];
  const strictPill = (v) => <span style={{ fontSize: 11, fontWeight: 800, borderRadius: 99, padding: "1px 9px", background: v === 2 ? GV_COL.gov : "transparent", color: v === 2 ? C.bg : C.muted, border: `1px solid ${v === 2 ? GV_COL.gov : C.line}` }}>{v === 2 ? (en ? "strict" : "厳格") : (en ? "relaxed" : "緩め")}</span>;
  const lvRows = ["tenant", "environment", "agent", "maker"];
  const rail = ["identity", "monitor"];
  const chip = (c) => { const i = GOVLC.controls.indexOf(c), on = ctl === i; return <button key={i} onClick={() => setCtl(on ? null : i)} title={L(c.name)} style={{ background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, color: C.text, borderRadius: 7, padding: "4px 8px", fontSize: 11.5, cursor: "pointer", textAlign: "left", lineHeight: 1.35 }}>{short(L(c.name))}</button>; };
  const cur = ctl != null ? GOVLC.controls[ctl] : null;
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>
        {en ? `Governing agents and apps that business users build with low-code / no-code tools, using Copilot Studio and Power Platform as the worked example (Microsoft documentation, checked ${GOVLC.checked}). Feature names and licensing change often — check the linked page before you design around one.` : `業務部門がローコード・ノーコードで作るエージェントやアプリの統制。Copilot Studio と Power Platform を例に、Microsoft の公式文書（${GOVLC.checked}確認）で裏づけた。機能名やライセンス条件は変わりやすいので、設計の前にリンク先で確かめること。`}
      </div>
      <GV_H>{en ? "1. Six steps to design the controls" : "1. 統制を設計する6つの段階"}</GV_H>
      <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {GOVLC.steps.map((x, i) => (
          <button key={i} onClick={() => setStep(i)} style={{ flex: "1 1 120px", minWidth: 110, background: i === step ? C.teal : C.surface, color: i === step ? C.bg : C.text, border: "none", padding: "9px 16px 9px 14px", fontSize: 12, fontWeight: 800, cursor: "pointer", clipPath: "polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%,8px 50%)", textAlign: "left" }}>{L(x.name)}</button>
        ))}
      </div>
      <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}>
        {S.points.map((p, j) => <div key={j} style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>・{L(p)}</div>)}
        <GovSrc src={S.src ? [].concat(S.src) : null} en={en} />
      </div>
      <GV_H>{en ? "2. Zones: who builds, for whom, under which controls" : "2. ゾーン：誰が・誰のために・どの統制で作るか"}</GV_H>
      <div style={{ height: 8, borderRadius: 99, background: `linear-gradient(90deg, ${GV_RAMP[0]}, ${GV_RAMP[3]})`, margin: "2px 0 4px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: C.dim, marginBottom: 6 }}><span>{en ? "narrow reach · light controls" : "使う範囲が狭い・統制は軽め"}</span><span>{en ? "wide reach · strongest controls →" : "使う範囲が広い・統制は最も強い →"}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 8 }}>
        {GOVLC_ZONES.map((z, i) => (
          <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderTop: `4px solid ${GV_RAMP[i + 1]}`, borderRadius: 10, padding: "9px 12px" }}>
            <div style={{ fontWeight: 800, color: C.text, fontSize: 13 }}>{L(z.n)}</div>
            <div style={{ fontSize: 11.5, color: C.muted, marginTop: 3 }}><b style={{ color: C.text }}>{en ? "Builds: " : "作る人："}</b>{L(z.who)}</div>
            <div style={{ fontSize: 11.5, color: C.muted }}><b style={{ color: C.text }}>{en ? "For: " : "使う範囲："}</b>{L(z.reach)}</div>
            <div style={{ marginTop: 5 }}>{z.ctl.map((c, j) => <div key={j} style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.55 }}>✓ {L(c)}</div>)}</div>
          </div>
        ))}
      </div>
      <GV_SUB>{en ? "Source: Microsoft Copilot Studio guidance, 'Implement a zoned governance strategy'." : "出典：Microsoft の Copilot Studio ガイダンス「ゾーン分けしたガバナンス戦略」。"}</GV_SUB>
      <GV_H>{en ? "3. How strict, by environment type" : "3. 環境の種類ごとの厳しさ"}</GV_H>
      <div className="gh-figscroll">
        <div style={{ minWidth: 420, display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 4, fontSize: 12 }}>
          <div /><div style={{ fontSize: 11, fontWeight: 800, color: C.text }}>{en ? "Data policies" : "データポリシー"}</div><div style={{ fontSize: 11, fontWeight: 800, color: C.text }}>{en ? "Managed Environment rules" : "Managed Environment のルール"}</div>
          {GOVLC_STRICT.map(([n, a, b], i) => <React.Fragment key={i}><div style={{ color: C.muted }}>{L(n)}</div><div>{strictPill(a)}</div><div>{strictPill(b)}</div></React.Fragment>)}
        </div>
      </div>
      <GV_SUB>{en ? "Source: Microsoft Copilot Studio guidance, 'Secure your Copilot Studio projects'." : "出典：Microsoft の Copilot Studio ガイダンス「Copilot Studio プロジェクトの保護」。"}</GV_SUB>
      <GV_H>{en ? `4. Controls by level (${GOVLC.controls.length})` : `4. レベル別の統制（${GOVLC.controls.length}件）`}</GV_H>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 8 }}>
        <div>
          {lvRows.map((lv, i) => (
            <div key={lv} style={{ background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${GV_RAMP[3 - i]}`, borderRadius: 9, padding: "7px 9px", marginBottom: 5 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.text, marginBottom: 4 }}>{L(GOVLC_LV[lv])}<span style={{ color: C.dim, fontWeight: 400 }}>{i === 0 ? (en ? "  — widest" : "　— いちばん広い") : i === 3 ? (en ? "  — the person building" : "　— 作る人") : ""}</span></div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{GOVLC.controls.filter((c) => c.level === lv).map(chip)}</div>
            </div>
          ))}
        </div>
        <div>
          {rail.map((lv) => (
            <div key={lv} style={{ background: C.surface, border: `1px dashed ${C.gold}`, borderRadius: 9, padding: "7px 9px", marginBottom: 5 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 4 }}>{L(GOVLC_LV[lv])}<span style={{ color: C.dim, fontWeight: 400 }}>{en ? "  — across all levels" : "　— 全レベルに横串"}</span></div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{GOVLC.controls.filter((c) => c.level === lv).map(chip)}</div>
            </div>
          ))}
        </div>
      </div>
      {cur ? (
        <div style={{ ...DGM_DETAIL, borderLeftColor: C.gold }}>
          <div style={{ fontWeight: 800, color: C.text, fontSize: 13 }}>{L(cur.name)}</div>
          <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, marginTop: 3 }}>{L(cur.what)}</div>
          {cur.where ? <div style={{ fontSize: 11, color: C.dim, marginTop: 3 }}>{en ? "Where: " : "設定する場所："}{L(cur.where)}</div> : null}
          <GovSrc src={cur.src ? [].concat(cur.src) : null} en={en} />
        </div>
      ) : null}
      <GV_H>{en ? "5. Why controls are needed" : "5. なぜ統制が要るか"}</GV_H>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 6 }}>
        {GOVLC.risks.map((x, i) => {
          const t = L(x.t), m = t.match(/^([^：:]+)[：:](.*)$/);
          return (
            <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.wine}`, borderRadius: 9, padding: "8px 10px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text }}>{m ? m[1] : t}</div>
              {m ? <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6, marginTop: 2 }}>{m[2]}</div> : null}
              <GovSrc src={x.src ? [].concat(x.src) : null} en={en} />
            </div>
          );
        })}
      </div>
      <GV_H>{en ? "6. Inventory and owners" : "6. 台帳と所有者"}</GV_H>
      {GOVLC.inventory.map((x, i) => (
        <div key={i} style={{ display: "flex", gap: 8, background: C.surface, border: `1px solid ${C.line}`, borderRadius: 9, padding: "8px 10px", marginBottom: 5 }}>
          <span style={{ flex: "0 0 22px", height: 22, borderRadius: 99, background: C.teal, color: C.bg, fontSize: 11.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
          <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>{L(x.t)}<GovSrc src={x.src ? [].concat(x.src) : null} en={en} /></div>
        </div>
      ))}
    </div>
  );
}

// ---------- 実務キット ----------
function GovInvLoop({ en, flow, sel, onPick }) {
  const L = (x) => GOVX_L(x, en);
  const n = flow.length, cx = 280, cy = 165, R = 112;
  const pt = (i) => [cx + R * Math.sin((2 * Math.PI * i) / n), cy - R * Math.cos((2 * Math.PI * i) / n)];
  return (
    <svg viewBox="0 0 560 330" width="100%" style={{ maxWidth: 620, display: "block", margin: "0 auto" }} role="img" aria-label={en ? "Lifecycle of a use case in the register" : "台帳に載るユースケースの一生"}>
      <defs><marker id="gvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={C.dim} /></marker></defs>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.line} strokeWidth="2" />
      {flow.map((x, i) => { const [a1, b1] = pt(i + 0.32), [a2, b2] = pt(i + 0.68); return i < n - 1 ? <path key={"a" + i} d={`M${a1} ${b1} A${R} ${R} 0 0 1 ${a2} ${b2}`} fill="none" stroke={C.dim} strokeWidth="2" markerEnd="url(#gvArr)" /> : null; })}
      <text x={cx} y={cy - 6} textAnchor="middle" fill={C.text} fontSize="13" fontWeight="800">{en ? "Use-case register" : "ユースケース台帳"}</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill={C.dim} fontSize="10.5">{en ? "one row per use case" : "1件＝1行"}</text>
      {flow.map((x, i) => {
        const [x0, y0] = pt(i), on = sel === i, label = L(x.s).replace(/^\d+\s*/, "");
        const dx = (x0 - cx) / R, dy = (y0 - cy) / R, lx = cx + (R + 30) * dx, ly = cy + (R + 30) * dy + 4;
        const anchor = Math.abs(dx) < 0.3 ? "middle" : dx > 0 ? "start" : "end";
        return (
          <g key={i} style={{ cursor: "pointer" }} onClick={() => onPick(on ? null : i)}>
            <circle cx={x0} cy={y0} r={on ? 20 : 17} fill={on ? C.teal : C.surface} stroke={C.teal} strokeWidth="2" />
            <text x={x0} y={y0 + 4} textAnchor="middle" fill={on ? C.bg : C.text} fontSize="12" fontWeight="800">{i + 1}</text>
            <text x={lx} y={Math.abs(dx) < 0.3 ? (dy < 0 ? ly - 4 : ly + 4) : ly} textAnchor={anchor} fill={C.muted} fontSize="12">{label}</text>
            <title>{label}</title>
          </g>
        );
      })}
    </svg>
  );
}
const GOVEV_T = [["pre", ["導入前", "Before launch"], /導入前|公開前/], ["chg", ["変更時", "On change"], /変更|更新|利用拡大/], ["prod", ["本番中", "In production"], /本番|運用中|定期|常時|稼働後/]];
function GovKit({ en, tab0 }) {
  const [tab, setTab] = useState(tab0 || "cust");
  const [done, setDone] = useState({});
  const [inv, setInv] = useState(null);
  const [ev, setEv] = useState(0);
  const L = (x) => GOVX_L(x, en);
  const K = GOVKIT;
  const phases = [["pre", ["公開前", "Before launch"]], ["run", ["運用中", "In operation"]], ["inc", ["事故時", "When it goes wrong"]]];
  const all = phases.reduce((a, [p]) => a + K.cust[p].length, 0);
  const nd = Object.values(done).filter(Boolean).length;
  const E = K.eval.kinds[ev];
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>
        {en ? "Working templates for four jobs the taxonomy only names. Items with a source restate what that framework or law says; items without one are practice, not a legal requirement." : "論点体系では名前だけだった4つの仕事を、手を動かせる型にした。出典つきの項目はその規格・法令が言っていること、出典のない項目は実務上の型で、法的な義務ではない。"}
      </div>
      <GovPills items={[["cust", en ? "Customer-facing AI" : "顧客向けAI"], ["inv", en ? "Use-case register" : "ユースケース台帳"], ["eval", en ? "Evaluation methods" : "検証の手法"], ["riskai", en ? "AI in risk management" : "リスク管理×AI"]]} val={tab} onPick={setTab} />
      {tab === "cust" ? <>
        <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
          {phases.map(([p, label], i) => {
            const n = K.cust[p].length, d = K.cust[p].filter((x, j) => done[p + j]).length;
            return <div key={p} style={{ flex: n, background: i === 2 ? C.wineDeep : C.surface2, color: C.text, padding: "8px 14px", fontSize: 12, fontWeight: 800, clipPath: "polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%,8px 50%)" }}>{L(label)}<span style={{ fontWeight: 400, color: C.muted, marginLeft: 6 }}>{d}/{n}</span></div>;
          })}
        </div>
        <div style={{ height: 6, background: C.surface, borderRadius: 99, overflow: "hidden", marginBottom: 4 }}><div style={{ width: `${(nd / all) * 100}%`, height: "100%", background: C.teal }} /></div>
        <GV_SUB>{en ? `Checked ${nd} of ${all} (kept only on this screen)` : `${all}項目中 ${nd}項目にチェック（この画面の中だけで保持）`}</GV_SUB>
        {phases.map(([p, label]) => (
          <div key={p}>
            <GV_H>{L(label)}</GV_H>
            {K.cust[p].map((x, j) => (
              <label key={j} style={{ display: "grid", gridTemplateColumns: "22px minmax(0,1fr)", gap: 8, background: C.surface, border: `1px solid ${done[p + j] ? C.teal : C.line}`, borderRadius: 9, padding: "7px 10px", marginBottom: 5, cursor: "pointer" }}>
                <input type="checkbox" checked={!!done[p + j]} onChange={() => setDone({ ...done, [p + j]: !done[p + j] })} style={{ marginTop: 3 }} />
                <span><b style={{ fontSize: 12.5, color: C.text }}>{L(x.c)}</b><span style={{ display: "block", fontSize: 11.5, color: C.muted, lineHeight: 1.55 }}>{L(x.why)}</span><GovSrc src={x.src} en={en} /></span>
              </label>
            ))}
          </div>
        ))}
      </> : null}
      {tab === "inv" ? <>
        <GV_H>{en ? "From registration to retirement" : "登録から廃止まで（8段階）"}</GV_H>
        <div style={DGM_WRAP}>
          <GovInvLoop en={en} flow={K.inv.flow} sel={inv} onPick={setInv} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, justifyContent: "center", marginTop: 6 }}>
            {K.inv.flow.map((x, i) => <button key={i} onClick={() => setInv(inv === i ? null : i)} style={{ background: inv === i ? C.teal : C.surface, color: inv === i ? C.bg : C.text, border: `1px solid ${inv === i ? C.teal : C.line}`, borderRadius: 99, padding: "3px 10px", fontSize: 11.5, cursor: "pointer" }}>{L(x.s)}</button>)}
          </div>
        </div>
        {inv != null ? <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}><b style={{ color: C.text }}>{L(K.inv.flow[inv].s)}</b><div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{L(K.inv.flow[inv].d)}</div></div> : null}
        <GV_H>{en ? `One row of the register (${K.inv.fields.length} fields)` : `台帳の1行（${K.inv.fields.length}項目）`}</GV_H>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: 1, background: C.line, border: `1px solid ${C.line}`, borderRadius: 9, overflow: "hidden" }}>
          {K.inv.fields.map((x, i) => (
            <div key={i} title={L(x.why)} style={{ background: C.surface, padding: "7px 9px" }}>
              <div style={{ fontSize: 10.5, fontWeight: 800, color: C.teal }}>{L(x.f)}</div>
              <div style={{ fontSize: 11.5, color: C.text, lineHeight: 1.45, marginTop: 2 }}>{x.ex ? L(x.ex) : "—"}</div>
              <div style={{ fontSize: 10.5, color: C.dim, lineHeight: 1.45, marginTop: 2 }}>{L(x.why)}</div>
            </div>
          ))}
        </div>
        <GV_H>{en ? "Finding shadow AI" : "シャドーAIの見つけ方"}</GV_H>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 6 }}>
          {K.inv.shadow.map((x, i) => <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 9, padding: "8px 10px" }}><b style={{ fontSize: 12.5, color: C.text }}>🔍 {L(x.c)}</b><div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.55 }}>{L(x.d)}</div><GovSrc src={x.src} en={en} /></div>)}
        </div>
        <GovSrc src={K.inv.src} en={en} />
      </> : null}
      {tab === "eval" ? <>
        <GV_H>{en ? "Which method, when" : "どの検証を、いつ行うか"}</GV_H>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) repeat(3,56px)", gap: 2 }}>
            <div />{GOVEV_T.map(([k, label]) => <div key={k} style={{ fontSize: 10.5, fontWeight: 800, color: C.text, textAlign: "center", lineHeight: 1.3 }}>{L(label)}</div>)}
            {K.eval.kinds.map((x, i) => {
              const on = ev === i, w = L(x.when) + (en ? "" : "");
              const wja = x.when[0];
              return (
                <React.Fragment key={i}>
                  <button onClick={() => setEv(i)} style={{ textAlign: "left", background: on ? C.surface2 : "transparent", border: `1px solid ${on ? C.gold : "transparent"}`, borderRadius: 6, color: C.text, fontSize: 11.5, padding: "4px 6px", cursor: "pointer" }}>{L(x.k)}</button>
                  {GOVEV_T.map(([k, , re]) => <div key={k} title={w} style={{ display: "flex", alignItems: "center", justifyContent: "center", background: on ? C.surface2 : "transparent", borderRadius: 6 }}>{re.test(wja) ? <span style={{ width: 12, height: 12, borderRadius: 99, background: C.teal }} /> : <span style={{ width: 6, height: 2, background: C.line }} />}</div>)}
                </React.Fragment>
              );
            })}
          </div>
        </div>
        <GV_SUB>{en ? "Dots follow each method's 'when' text below." : "点は、下の各手法の「いつ」の記述から付けた。"}</GV_SUB>
        <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}>
          <b style={{ fontSize: 13, color: C.teal }}>{L(E.k)}</b>
          <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>{L(E.what)}</div>
          <div style={{ fontSize: 11.5, color: C.dim, lineHeight: 1.6 }}>{en ? "When: " : "いつ："}{L(E.when)}　{en ? "Who: " : "誰が："}{L(E.who)}</div>
          <div style={{ fontSize: 11.5, color: C.dim, lineHeight: 1.6 }}>{en ? "How: " : "方法・指標："}{L(E.how)}</div>
          {E.trap ? <div style={{ fontSize: 11.5, color: C.wineInk, lineHeight: 1.6 }}>{en ? "Trap: " : "落とし穴："}{L(E.trap)}</div> : null}
          <GovSrc src={E.src} en={en} />
        </div>
        <GV_H>{en ? "Setting the pass mark" : "合格基準の決め方"}</GV_H>
        {K.eval.accept.map((x, i) => <div key={i} style={{ display: "flex", gap: 8, background: C.surface, border: `1px solid ${C.line}`, borderRadius: 9, padding: "7px 10px", marginBottom: 5 }}><span style={{ flex: "0 0 22px", height: 22, borderRadius: 99, background: C.gold, color: C.bg, fontSize: 11.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span><div><b style={{ fontSize: 12.5, color: C.text }}>{L(x.c)}</b><div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.55 }}>{L(x.d)}</div><GovSrc src={x.src} en={en} /></div></div>)}
      </> : null}
      {tab === "riskai" ? <>
        <GV_H>{en ? "What AI does, what people keep" : "AIがすること・人に残すこと"}</GV_H>
        <GvLegend en={en} items={[[GV_COL.law, en ? "AI does" : "AIがすること"], [GV_COL.gov, en ? "People keep (final call)" : "人に残すこと（最終判断）"]]} />
        {K.riskai.uses.map((x, i) => (
          <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 10px", marginBottom: 6 }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text, marginBottom: 5 }}>{L(x.a)}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: 4 }}>
              <div style={{ background: "rgba(57,135,229,0.12)", borderLeft: `4px solid ${GV_COL.law}`, borderRadius: 7, padding: "5px 8px", fontSize: 11.5, color: C.text, lineHeight: 1.55 }}>🤖 {L(x.ai)}</div>
              <div style={{ background: "rgba(217,89,38,0.12)", borderLeft: `4px solid ${GV_COL.gov}`, borderRadius: 7, padding: "5px 8px", fontSize: 11.5, color: C.text, lineHeight: 1.55 }}>🧑‍⚖️ {L(x.human)}</div>
            </div>
            <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.55, marginTop: 4 }}><b style={{ color: C.wineInk }}>{en ? "Risk: " : "リスク："}</b>{L(x.risk)}　<b style={{ color: C.teal }}>{en ? "Controls: " : "統制："}</b>{L(x.ctl)}</div>
            <GovSrc src={x.src} en={en} />
          </div>
        ))}
        <GV_H>{en ? "Monitoring KRIs / KPIs with AI" : "KRI・KPI のモニタリングの型"}</GV_H>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 6 }}>
          {K.riskai.kri.map((x, i) => <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.gold}`, borderRadius: 9, padding: "8px 10px" }}><b style={{ fontSize: 12.5, color: C.text }}>{L(x.c)}</b><div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.55 }}>{L(x.d)}</div><GovSrc src={x.src} en={en} /></div>)}
        </div>
      </> : null}
    </div>
  );
}

// ---------- 共有リンク（#megatech/govdojo/<画面>?キー=値）と提案系タブへの導線 ----------
const GOV_MODES = ["home", "agent", "usecase", "templates", "workshop", "diagrams", "incidents", "quiz", "scenario", "risk", "regmap", "industry", "profile", "usecase", "templates", "workshop", "lowcode", "kit", "fresh", "taxonomy", "exam"];
function govDeep() {
  try {
    const h = (window.location.hash || "").replace(/^#\/?/, "");
    const m = h.match(/^megatech\/govdojo(?:\/(\w+))?(?:\?(.*))?$/);
    if (!m) return null;
    const q = {};
    (m[2] || "").split("&").filter(Boolean).forEach((kv) => { const i = kv.indexOf("="); q[decodeURIComponent(i < 0 ? kv : kv.slice(0, i))] = i < 0 ? "" : decodeURIComponent(kv.slice(i + 1)); });
    return { mode: GOV_MODES.includes(m[1]) ? m[1] : null, q };
  } catch (e) { return null; }
}
function govLink(mode, q) {
  const qs = Object.entries(q || {}).filter(([, v]) => v != null && v !== "").map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v)).join("&");
  return window.location.href.split("#")[0] + "#megatech/govdojo/" + mode + (qs ? "?" + qs : "");
}
function GovShare({ en, url, note }) {
  const [st, setSt] = useState(null);
  const copy = async () => { try { await navigator.clipboard.writeText(url); setSt("ok"); } catch (e) { setSt("show"); } };
  return (
    <span style={{ display: "inline-flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <button onClick={copy} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 99, border: `1px solid ${C.line}`, background: "transparent", color: C.text, cursor: "pointer" }}>{en ? "Copy link" : "リンクをコピー"}</button>
      {st === "ok" ? <span style={{ fontSize: 10.5, color: C.teal }}>{en ? "Copied" : "コピーしました"}</span> : null}
      {st === "show" ? <input readOnly value={url} autoFocus onFocus={(e) => e.target.select()} style={{ fontSize: 10.5, minWidth: 200, flex: "1 1 220px", background: C.bg, color: C.text, border: `1px solid ${C.line}`, borderRadius: 6, padding: "2px 6px" }} /> : null}
      {note ? <span style={{ fontSize: 10.5, color: C.dim }}>{note}</span> : null}
    </span>
  );
}
const GOV_SALES_TABS = [["proposal", ["提案の型", "Proposal Kit"]], ["industry", ["業界別（AX実務）", "Industries (AX practice)"]], ["salesdojo", ["商談ドリル", "Sales Dojo"]], ["casework", ["ケース演習", "Case Work"]], ["livedojo", ["模擬商談LIVE", "Live Deal Dojo"]]];
function GovToSales({ en, onTab }) {
  if (!onTab) return null;
  return (
    <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal, marginTop: 14 }}>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? "Take it into a proposal or a client conversation" : "提案・商談につなげる"}</div>
      <div style={{ fontSize: 11.5, color: C.muted, marginBottom: 6, lineHeight: 1.6 }}>{en ? "Other TechHub tabs for building the proposal, rehearsing objections and practising the conversation." : "TechHub の他のタブで、提案の骨子づくり、想定問答、商談の練習に進める。"}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{GOV_SALES_TABS.map(([k, l]) => <button key={k} onClick={() => { onTab(k); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }} style={{ fontSize: 11.5, padding: "4px 11px", borderRadius: 99, border: `1px solid ${C.teal}`, background: "transparent", color: C.teal, cursor: "pointer", fontWeight: 700 }}>{GOVX_L(l, en)} →</button>)}</div>
    </div>
  );
}
// ---------- ユースケースから引く（対応づけは判断。中身は data/govdojo の検証済みの要約） ----------
const GOVUC_KIT = { cust: ["顧客向けAI", "Customer-facing AI"], inv: ["ユースケース台帳", "Use-case register"], eval: ["検証の手法", "Evaluation methods"], riskai: ["リスク管理×AI", "AI in risk management"] };
const GOVUC_F = { what: ["概要", "What it is"], who: ["対象", "Who"], duty: ["求めること", "What it asks"], jp: ["日本企業にとって", "For Japanese firms"], penalty: ["罰則", "Penalties"] };
function govUcQuiz(u) {
  try { const re = new RegExp(u.q); return GOVDOJO_BANK.map((x, i) => (re.test(x.q) ? i : -1)).filter((i) => i >= 0); } catch (e) { return []; }
}
function GovUseCase({ en, deep, go, onIncident, onTab }) {
  const L = (x) => GOVX_L(x, en);
  const list = (GOVUC && GOVUC.list) || [];
  const [k, setK] = useState(deep && list.some((u) => u.key === deep.u) ? deep.u : list.length ? list[0].key : null);
  const [reg, setReg] = useState(null);
  const [rule, setRule] = useState(null);
  const [hov, setHov] = useState(null);
  // 一覧：使い方ごとの件数（横断の規制・業界の規定・事例・シナリオ・問題）
  const ov = useMemo(() => list.map((x) => ({ key: x.key, name: x.name, n: [x.regs.length, x.rules.length, GOVDOJO_INCIDENTS.filter((i) => x.inc.includes(i.id)).length, GOVDOJO_SCENARIOS.filter((i) => x.scen.includes(i.id)).length, govUcQuiz(x).length] })), []);
  const u = list.find((x) => x.key === k);
  if (!u) return null;
  const pick = (key) => { setK(key); setReg(null); setRule(null); };
  const regs = u.regs.map(([id, f, i]) => {
    const x = GOVREG_ITEMS.find((y) => y.id === id); if (!x) return null;
    const v = x[f]; const line = Array.isArray(v) && typeof v[0] === "string" ? v : v && v[i];
    return line ? { x, f, line, key: id + ":" + f + ":" + i } : null;
  }).filter(Boolean);
  const groups = [];
  u.rules.forEach(([ik, i]) => {
    const d = GOVIND.find((y) => y.key === ik); if (!d || !d.regs[i]) return;
    let g = groups.find((y) => y.d.key === ik); if (!g) { g = { d, rs: [] }; groups.push(g); }
    g.rs.push({ r: d.regs[i], key: ik + ":" + i });
  });
  const nRules = groups.reduce((a, g) => a + g.rs.length, 0);
  const scen = GOVDOJO_SCENARIOS.filter((x) => u.scen.includes(x.id));
  const inc = GOVDOJO_INCIDENTS.filter((x) => u.inc.includes(x.id));
  const qs = govUcQuiz(u);
  const cut = (r) => L(r.name).replace(/（[^）]{12,}）/, "");
  const curRule = rule ? groups.flatMap((g) => g.rs.map((o) => ({ ...o, d: g.d }))).find((o) => o.key === rule) : null;
  const curReg = reg ? regs.find((o) => o.key === reg) : null;
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 8 }}>
        {en ? "Start from what the AI is used for. Each use case pulls together the cross-sector rules, industry rules, real incidents, scenarios and drill questions that are likely to matter." : "AIの使い方から引く。使い方を選ぶと、関係しそうな横断の規制・指針、業界の規定、実際の事例、シナリオ、判定演習の問題がまとまって出る。"}
      </div>
      <div style={{ fontSize: 11, color: C.gold, background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 10px", marginBottom: 12, lineHeight: 1.6 }}>{en ? "Judgement: " : "判断："}{L(GOVUC.note)}{en ? " Whether a rule applies to your case still has to be checked against its text." : "自社の案件に当てはまるかは、各規定の本文で確かめる。"}</div>
      <div className="gh-figscroll" style={{ marginBottom: 10 }}>
        {(() => {
          const heads = en ? ["Cross-sector rules", "Industry rules", "Incidents", "Scenarios", "Questions"] : ["横断の規制", "業界の規定", "事例", "シナリオ", "問題"];
          const mx = heads.map((_, j) => Math.max(1, ...ov.map((o) => o.n[j])));
          const ri = (n, j) => (n === 0 ? -1 : Math.min(GV_RAMP.length - 1, Math.floor((n / mx[j]) * GV_RAMP.length - 1e-9)));
          return (
            <div role="group" aria-label={en ? "Use cases at a glance" : "ユースケースの一覧"} style={{ minWidth: 540, display: "grid", gridTemplateColumns: `minmax(170px,1.6fr) repeat(${heads.length},minmax(56px,1fr))`, gap: 3 }}>
              <div style={{ fontSize: 10.5, color: C.dim, alignSelf: "end", paddingBottom: 3 }}></div>
              {heads.map((h) => <div key={h} style={{ fontSize: 10.5, fontWeight: 800, color: C.muted, textAlign: "center", alignSelf: "end", paddingBottom: 3, borderBottom: `2px solid ${C.line}` }}>{h}</div>)}
              {ov.map((o) => {
                const on = o.key === k, hv = hov === o.key;
                return (
                  <React.Fragment key={o.key}>
                    <button onClick={() => pick(o.key)} onMouseEnter={() => setHov(o.key)} onMouseLeave={() => setHov(null)} aria-pressed={on} style={{ textAlign: "left", fontSize: 11.5, fontWeight: 800, color: on ? C.bg : C.text, background: on ? C.teal : hv ? C.surface2 : C.surface, border: `1px solid ${on ? C.teal : C.line}`, borderRadius: 6, padding: "5px 8px", cursor: "pointer", lineHeight: 1.35 }}>{L(o.name)}</button>
                    {o.n.map((n, j) => { const i = ri(n, j); return <button key={j} onClick={() => pick(o.key)} onMouseEnter={() => setHov(o.key)} onMouseLeave={() => setHov(null)} aria-label={`${L(o.name)} ${heads[j]} ${n}`} style={{ background: i < 0 ? C.surface : GV_RAMP[i], color: i >= 2 ? C.bg : C.text, border: `2px solid ${on ? C.teal : hv ? C.line : "transparent"}`, borderRadius: 6, fontSize: 12.5, fontWeight: 800, cursor: "pointer", fontVariantNumeric: "tabular-nums", opacity: hov && !hv && !on ? 0.6 : 1 }}>{n || "·"}</button>; })}
                  </React.Fragment>
                );
              })}
            </div>
          );
        })()}
        <div style={{ fontSize: 10.5, color: C.dim, marginTop: 4 }}>{en ? "Darker = more within that column (each column has its own scale). Counts follow the mapping above, which is judgement." : "濃いほど、その列の中で多い（列ごとの相対）。件数は上の対応づけ（判断）による。"}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
        <div>
          <div style={{ fontWeight: 800, color: C.text, fontSize: 15 }}>{L(u.name)}</div>
          <div style={{ fontSize: 11.5, color: C.dim, marginTop: 2 }}>{en ? "e.g. " : "例："}{L(u.ex)}</div>
        </div>
        <GovShare en={en} url={govLink("usecase", { u: u.key })} />
      </div>
      <GvKpi items={[[regs.length, en ? "cross-sector rules" : "横断の規制・指針", C.wine], [nRules, en ? "industry rules" : "業界の規定", C.teal], [inc.length, en ? "real incidents" : "実際の事例", C.gold], [scen.length, en ? "scenarios" : "シナリオ", C.teal], [qs.length, en ? "drill questions" : "判定演習の問題", C.gold]]} />

      <GV_H>{en ? "Cross-sector laws and guidelines" : "横断の規制・指針"}</GV_H>
      <GV_SUB>{en ? "The line shown is the part of the checked summary that bears on this use case." : "表示している1行は、検証済みの要約のうち、この使い方に関わる部分。"}</GV_SUB>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 6 }}>
        {regs.map((o) => {
          const on = reg === o.key;
          return (
            <button key={o.key} onClick={() => setReg(on ? null : o.key)} style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", textAlign: "left", background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, borderLeft: `4px solid ${GV_COL[govBind(o.x.kind)]}`, borderRadius: 8, padding: "7px 10px", cursor: "pointer", color: C.text }}>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{L(o.x.short || o.x.name)}<span style={{ fontSize: 10.5, color: C.dim, fontWeight: 600, marginLeft: 6 }}>{L(GOVREG_RL[o.x.region] || [o.x.region, o.x.region])}・{L(GV_BIND_L[govBind(o.x.kind)])}</span></div>
              <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6, marginTop: 3 }}><span style={{ color: C.dim }}>{L(GOVUC_F[o.f] || [o.f, o.f])}：</span>{L(o.line)}</div>
            </button>
          );
        })}
      </div>
      {curReg ? <GovRegDetail x={curReg.x} en={en} /> : null}

      {groups.length ? (
        <>
          <GV_H>{en ? `Industry rules (${nRules})` : `業界の規定（${nRules}件）`}</GV_H>
          <GV_SUB>{en ? "Grouped by industry." : "業界ごとに並べた。"}</GV_SUB>
          {groups.map((g) => (
            <div key={g.d.key} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{L([g.d.ind, g.d.ind_en])}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {g.rs.map((o) => { const on = rule === o.key; return <button key={o.key} onClick={() => setRule(on ? null : o.key)} title={L(o.r.name)} style={{ background: on ? C.surface2 : C.surface, border: `1px solid ${on ? C.gold : C.line}`, borderLeft: `4px solid ${C.teal}`, borderRadius: 7, color: C.text, fontSize: 11.5, padding: "4px 9px", cursor: "pointer", textAlign: "left", maxWidth: "100%" }}>{cut(o.r)}</button>; })}
              </div>
            </div>
          ))}
          {curRule ? (
            <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal }}>
              <div style={{ fontWeight: 800, color: C.text, fontSize: 13 }}>{L(curRule.r.name)}</div>
              <div style={{ fontSize: 11, color: C.dim, margin: "2px 0 4px" }}>{L([curRule.d.ind, curRule.d.ind_en])}・{L(curRule.r.owner)}・{en ? GOVIND_KIND[curRule.r.kind] || curRule.r.kind : curRule.r.kind}</div>
              {(curRule.r.ai || []).map((a, j) => <div key={j} style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>・{L(a)}</div>)}
              {curRule.r.note ? <div style={{ fontSize: 11, color: C.gold, marginTop: 4 }}>{L(curRule.r.note)}</div> : null}
              <GovSrc src={curRule.r.src} en={en} />
              <button className="gh-btn" style={{ marginTop: 6 }} onClick={() => go("industry", { k: curRule.d.key })}>{en ? "Open this industry's map →" : "この業界の地図を開く →"}</button>
            </div>
          ) : null}
        </>
      ) : (
        <div style={{ ...DGM_HINT, marginTop: 10 }}>{en ? "No industry-specific rules are mapped: this use case cuts across industries. Check the industry map for your sector as well." : "業界の規定は対応づけていない（業界を問わない使い方のため）。自社の業界の地図もあわせて確かめる。"}</div>
      )}

      {inc.length ? (
        <>
          <GV_H>{en ? `Real incidents (${inc.length})` : `実際の事例（${inc.length}件）`}</GV_H>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 6 }}>
            {inc.slice().sort((a, b) => b.date.localeCompare(a.date)).map((x) => (
              <button key={x.id} onClick={() => onIncident && onIncident(x.id)} style={{ textAlign: "left", background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${C.gold}`, borderRadius: 8, padding: "7px 10px", cursor: "pointer", color: C.text }}>
                <div style={{ fontSize: 10.5, color: C.dim }}>{x.date}{x.org ? "・" + L(x.org) : ""}</div>
                <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.5 }}>{L(x.t)} →</div>
              </button>
            ))}
          </div>
        </>
      ) : null}

      <GV_H>{en ? "Practise it" : "練習する"}</GV_H>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
        <button className="gh-btn" disabled={!qs.length} onClick={() => go("quiz", { preset: { label: u.name, ids: qs, n: Date.now() } })} style={{ borderColor: C.teal, color: C.teal, fontWeight: 700 }}>{en ? `Drill the ${qs.length} related questions →` : `関連する${qs.length}問を解く →`}</button>
        <span style={{ fontSize: 11, color: C.dim }}>{en ? "Picked by words in the question (judgement). Your answers count toward the normal drill record." : "設問の語で拾った問題（判断）。解いた記録は通常の判定演習と共通。"}</span>
      </div>
      {scen.length ? <GovScenarios key={u.key} en={en} list={scen} /> : null}

      <GV_H>{en ? "Controls and practice kits" : "統制と実務キット"}</GV_H>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {u.kit.map((t) => <button key={t} className="gh-btn" onClick={() => go("kit", { tab: t })}>{en ? "Kit: " : "実務キット："}{L(GOVUC_KIT[t])} →</button>)}
        {u.lc ? <button className="gh-btn" onClick={() => go("lowcode")}>{en ? "Low-code governance →" : "ローコード統制 →"}</button> : null}
        <button className="gh-btn" onClick={() => go("profile")}>{en ? "My checklist →" : "自社チェック表 →"}</button>
      </div>
      <GovToSales en={en} onTab={onTab} />
    </div>
  );
}

// ---------- ひな形（各行に根拠＝検証済みの要約の1行。根拠から直接言えない勧めは「判断」） ----------
function govSave(name, text, type) {
  try {
    const blob = new Blob([text], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  } catch (e) {}
}
function govTplText(tp, en, md) {
  const L = (x) => GOVX_L(x, en);
  const out = [];
  out.push((md ? "# " : "") + L(tp.name));
  out.push(en
    ? `(Template from the Security & Governance Dojo, sources checked as of ${GOVREG_ASOF}. [Source] lines point to the dojo's checked summaries; [Judgement] lines are the dojo authors' practice advice. Not legal advice: check the original texts and with specialists before adopting.)`
    : `（セキュリティ・ガバナンス道場のひな形。出典の確認日 ${GOVREG_ASOF}。［根拠］は道場の検証済みの要約、［判断］は道場の作成者の実務上の判断。法的助言ではない。自社で使う前に、根拠の原文と専門家の確認を経ること）`);
  out.push("");
  out.push(L(tp.purpose));
  tp.sections.forEach((sec, si) => {
    out.push("");
    out.push((md ? "## " : "") + `${si + 1}. ${L(sec.h)}`);
    sec.lines.forEach((ln, li) => {
      out.push(`${md ? "- " : ""}${si + 1}-${li + 1} ${md ? "[ ] " : "□ "}${L(ln.t)}`);
      if (ln.j) out.push(`${md ? "  - " : "    "}${en ? "[Judgement]" : "［判断］"}`);
      ln.c.forEach((c) => out.push(`${md ? "  - " : "    "}${en ? "[Source] " : "［根拠］"}${L(c.s)}: ${L(c.l)}${c.u.length ? " — " + c.u.map((u) => `${u.name} ${u.url}`).join(" / ") : ""}`));
    });
  });
  return out.join("\n") + "\n";
}
function govTplCsv(tp, en) {
  const L = (x) => GOVX_L(x, en);
  const rows = [[en ? "No." : "番号", en ? "Section" : "節", en ? "Item" : "項目", en ? "Answer / status" : "回答・状況", en ? "Owner" : "担当", en ? "Basis" : "根拠の種類", en ? "Source line" : "根拠の行", en ? "Source" : "出典", en ? "Checked as of" : "確認日"]];
  tp.sections.forEach((sec, si) => sec.lines.forEach((ln, li) => rows.push([`${si + 1}-${li + 1}`, L(sec.h), L(ln.t), "", "", ln.j ? (en ? "Judgement" : "判断") : (en ? "Source" : "根拠"), ln.c.map((c) => `${L(c.s)}: ${L(c.l)}`).join(" / "), ln.c.flatMap((c) => c.u.map((u) => `${u.name} ${u.url}`)).join(" / "), GOVREG_ASOF])));
  return govCsv(rows);
}
function GovTemplates({ en, deep, onTab }) {
  const L = (x) => GOVX_L(x, en);
  const list = (GOVTPL && GOVTPL.list) || [];
  const [id, setId] = useState(deep && list.some((t) => t.id === deep.t) ? deep.t : list.length ? list[0].id : null);
  const [show, setShow] = useState(true);
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(false);
  const tp = list.find((t) => t.id === id);
  if (!tp) return <div style={DGM_HINT}>{en ? "No templates yet." : "ひな形はまだない。"}</div>;
  const lines = tp.sections.flatMap((s) => s.lines);
  const nJ = lines.filter((l) => l.j).length;
  const copy = async () => { try { await navigator.clipboard.writeText(govTplText(tp, en, false)); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) { setCopied("fail"); } };
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 8 }}>
        {en ? "Starting points to rewrite for your own organisation: a policy outline, a use-case review sheet, a vendor questionnaire and an incident first-response runbook. Each line points to the checked summary line it rests on; practice advice that the sources do not state directly is marked as judgement." : "自社用に書き換えて使う出発点：AI利用規程の骨子、ユースケース審査票、ベンダー・モデル審査の質問票、インシデント初動の手順。各行に、拠りどころの検証済みの要約の1行を付けた。根拠から直接は言えない実務上の勧めは「判断」と明記。"}
      </div>
      <div style={{ fontSize: 11, color: C.gold, background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 10px", marginBottom: 12, lineHeight: 1.6 }}>{L(GOVTPL.note)}</div>
      <GovPills items={list.map((t) => [t.id, L(t.name)])} val={id} onPick={(k) => { setId(k); setOpen(null); }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
        <div style={{ flex: "1 1 320px" }}>
          <div style={{ fontWeight: 800, color: C.text, fontSize: 15 }}>{L(tp.name)}</div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 2, lineHeight: 1.6 }}>{L(tp.purpose)}</div>
          <div style={{ fontSize: 11, color: C.dim, marginTop: 3 }}>{en ? `${lines.length} lines · ${lines.length - nJ} with a source · ${nJ} judgement · sources checked as of ${GOVREG_ASOF}` : `${lines.length}行（根拠あり${lines.length - nJ}・判断${nJ}）・出典の確認日 ${GOVREG_ASOF}`}</div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <button className="gh-btn" onClick={copy}>{copied === true ? (en ? "Copied" : "コピーしました") : copied === "fail" ? (en ? "Copy failed — use a download" : "コピーできない。保存を使う") : (en ? "Copy as text" : "テキストでコピー")}</button>
          <button className="gh-btn" onClick={() => govSave(`govdojo_${tp.id}_${GOVREG_ASOF}.md`, govTplText(tp, en, true), "text/markdown;charset=utf-8")}>{en ? "Save as Markdown" : "Markdown で保存"}</button>
          <button className="gh-btn" onClick={() => govSave(`govdojo_${tp.id}_${GOVREG_ASOF}.csv`, govTplCsv(tp, en), "text/csv;charset=utf-8")}>{en ? "Save as CSV" : "CSV で保存"}</button>
          <button className="gh-btn" onClick={() => setShow(!show)}>{show ? (en ? "Hide sources" : "根拠を隠す") : (en ? "Show sources" : "根拠を出す")}</button>
          <GovShare en={en} url={govLink("templates", { t: tp.id })} />
        </div>
      </div>
      {tp.sections.map((sec, si) => (
        <div key={si} style={{ marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: C.text, borderBottom: `2px solid ${C.line}`, paddingBottom: 3, marginBottom: 6 }}>{si + 1}. {L(sec.h)}</div>
          {sec.lines.map((ln, li) => {
            const key = si + "-" + li;
            return (
              <div key={li} style={{ display: "flex", gap: 8, padding: "6px 2px", borderBottom: `1px solid ${C.line}` }}>
                <span style={{ flex: "0 0 34px", fontSize: 11, color: C.dim, paddingTop: 2, fontVariantNumeric: "tabular-nums" }}>{si + 1}-{li + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.65 }}>{L(ln.t)}</div>
                  {show ? (
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 3 }}>
                      {ln.j ? <span style={{ fontSize: 10.5, color: C.gold, border: `1px solid ${C.gold}`, borderRadius: 99, padding: "1px 8px" }}>{en ? "Judgement" : "判断"}</span> : null}
                      {ln.c.map((c, ci) => { const k2 = key + ":" + ci; const on = open === k2; return <button key={ci} onClick={() => setOpen(on ? null : k2)} style={{ fontSize: 10.5, color: C.teal, background: on ? C.surface2 : "transparent", border: `1px solid ${on ? C.teal : C.line}`, borderRadius: 99, padding: "1px 8px", cursor: "pointer", textAlign: "left", maxWidth: "100%" }}>{en ? "Source: " : "根拠："}{L(c.s)}</button>; })}
                    </div>
                  ) : null}
                  {show && open && open.startsWith(key + ":") ? (() => { const c = ln.c[Number(open.split(":")[1])]; return c ? (
                    <div style={{ ...DGM_DETAIL, borderLeftColor: C.teal, marginTop: 6 }}>
                      <div style={{ fontSize: 11, color: C.dim, marginBottom: 2 }}>{L(c.s)}</div>
                      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{L(c.l)}</div>
                      {c.u.length ? <div style={{ fontSize: 11, marginTop: 4 }}>{c.u.map((u, ui) => <a key={ui} href={u.url} target="_blank" rel="noreferrer" style={{ color: C.teal, marginRight: 10 }}>{u.name}</a>)}</div> : null}
                    </div>
                  ) : null; })() : null}
                </div>
              </div>
            );
          })}
        </div>
      ))}
      <GovToSales en={en} onTab={onTab} />
    </div>
  );
}

// ---------- 講師用ワークショップ（シナリオを投影し、討議・挙手・答えの開示を進める） ----------
// 進行のための問いは、道場の作成者が用意した判断（事実の主張ではない）
const GOVWS_PROMPTS = {
  setup: [["この場面で、最初に判断するのは誰か", "Who should make the first call here?"], ["影響を受けるのは誰か（社内・顧客・第三者）", "Who is affected (staff, customers, third parties)?"], ["関わりそうな規定・社内ルールは何か", "Which rules or internal policies are likely to apply?"], ["足りない情報は何か。誰に確かめるか", "What is missing, and whom would you ask?"]],
  reveal: [["選ばなかった選択肢は、どんな前提なら正しくなるか", "Under what assumptions would the other options be right?"], ["自社で同じことが起きたら、どこで止められるか", "If this happened here, where would we catch it?"], ["この原則を、自社の規程や審査票のどこに書くか", "Where in our policy or review sheet would this principle go?"]],
};
const GOVWS_ABC = ["A", "B", "C", "D", "E"];
function GovWorkshop({ en, go }) {
  const L = (x) => GOVX_L(x, en);
  const G = (o, k) => (en && o[k + "En"]) || o[k];
  const ucs = (GOVUC && GOVUC.list) || [];
  const [uc, setUc] = useState("all");
  const [scId, setScId] = useState(null);
  const [si, setSi] = useState(-1); // -1 は状況説明
  const [rev, setRev] = useState(false);
  const [votes, setVotes] = useState({});
  const [done, setDone] = useState(false);
  const [scale, setScale] = useState(1.15);
  const [secs, setSecs] = useState(120);
  const [left, setLeft] = useState(120);
  const [run, setRun] = useState(false);
  const [showP, setShowP] = useState(true);
  const box = useRef(null);
  const sc = GOVDOJO_SCENARIOS.find((x) => x.id === scId);
  const pool = uc === "all" ? GOVDOJO_SCENARIOS : GOVDOJO_SCENARIOS.filter((x) => (ucs.find((u) => u.key === uc) || { scen: [] }).scen.includes(x.id));
  useEffect(() => {
    if (!run) return undefined;
    const t = setInterval(() => setLeft((v) => { if (v <= 1) { setRun(false); return 0; } return v - 1; }), 1000);
    return () => clearInterval(t);
  }, [run]);
  const resetTimer = (n) => { setRun(false); setSecs(n); setLeft(n); };
  const start = (id) => { setScId(id); setSi(-1); setRev(false); setVotes({}); setDone(false); resetTimer(secs); };
  const step = sc && si >= 0 ? sc.steps[si] : null;
  const vk = (i) => (votes[si] || [])[i] || 0;
  const vote = (i, d) => setVotes((v) => { const a = (v[si] || []).slice(); while (a.length <= i) a.push(0); a[i] = Math.max(0, (a[i] || 0) + d); return { ...v, [si]: a }; });
  const next = () => {
    if (!sc) return;
    if (si === -1) { setSi(0); setRev(false); resetTimer(secs); return; }
    if (!rev) { setRev(true); setRun(false); return; }
    if (si < sc.steps.length - 1) { setSi(si + 1); setRev(false); resetTimer(secs); return; }
    setDone(true); setRun(false);
  };
  const back = () => { if (done) { setDone(false); return; } if (rev) { setRev(false); return; } if (si >= 0) { setSi(si - 1); setRev(si - 1 >= 0); } };
  // 講師の操作：→ 次へ（答えを出す）、← 戻る、スペース タイマー、1〜4 挙手を1つ足す
  useEffect(() => {
    if (!sc) return undefined;
    const f = (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
      else if (e.key === " ") { e.preventDefault(); setRun((r) => !r); }
      else if (step && !rev && /^[1-5]$/.test(e.key) && Number(e.key) <= step.choices.length) vote(Number(e.key) - 1, 1);
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });
  const full = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else if (box.current && box.current.requestFullscreen) box.current.requestFullscreen(); } catch (e) {} };
  const mmss = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  const fs = (n) => `${Math.round(n * scale * 10) / 10}px`;
  const rows = () => {
    const out = [[en ? "Scenario" : "シナリオ", en ? "Question" : "問い", en ? "Option" : "選択肢", en ? "Correct" : "正解", en ? "Votes" : "挙手", en ? "Share" : "割合"]];
    sc.steps.forEach((st, k) => { const tot = (votes[k] || []).reduce((a, b) => a + b, 0); st.choices.forEach((c, i) => { const n = (votes[k] || [])[i] || 0; out.push([G(sc, "title"), G(st, "q"), `${GOVWS_ABC[i]}. ${G(c, "t")}`, c.ok ? "○" : "", n, tot ? Math.round((n / tot) * 100) + "%" : ""]); }); });
    return out;
  };

  if (!sc) {
    return (
      <div>
        <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 8 }}>{en ? "For instructors: project a scenario, let the room discuss against a timer, count hands for each option, then reveal the answer with the feedback and principle. Keys: → next / reveal, ← back, space starts or pauses the timer, 1–4 adds a vote." : "講師用。シナリオを投影し、タイマーで討議し、選択肢ごとに挙手を数えてから、答えと解説・原則を開く。操作キー：→ 次へ（答えを出す）、← 戻る、スペース タイマーの開始・停止、1〜4 挙手を1つ足す。"}</div>
        <div style={{ fontSize: 11, color: C.dim, marginBottom: 6 }}>{en ? "Pick scenarios by use case" : "ユースケースで絞る"}</div>
        <GovPills items={[["all", en ? `All (${GOVDOJO_SCENARIOS.length})` : `すべて（${GOVDOJO_SCENARIOS.length}）`], ...ucs.map((u) => [u.key, `${L(u.name)}（${u.scen.length}）`])]} val={uc} onPick={setUc} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: 8 }}>
          {pool.map((x) => (
            <button key={x.id} onClick={() => start(x.id)} style={{ textAlign: "left", background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${GOVDOJO_TIER[x.tier] || C.line}`, borderRadius: 10, padding: "10px 12px", cursor: "pointer", color: C.text }}>
              <div style={{ fontSize: 10.5, color: C.dim }}>{G(x, "industry")}・{L(GOVDOJO_TIER_LABEL[x.tier] || [x.tier, x.tier])}・{en ? `${x.steps.length} questions` : `問い${x.steps.length}つ`}</div>
              <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.45, marginTop: 2 }}>{G(x, "title")}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }
  const tot = (votes[si] || []).reduce((a, b) => a + b, 0);
  const panel = { background: C.surface, border: `1px solid ${C.line}`, borderRadius: 12, padding: "14px 18px" };
  return (
    <div ref={box} style={{ background: C.bg, color: C.text, padding: 12, borderRadius: 12, overflowY: "auto", maxHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <div style={{ fontSize: fs(13), fontWeight: 800, color: C.gold }}>{G(sc, "title")}<span style={{ fontSize: fs(11), color: C.dim, marginLeft: 8, fontWeight: 600 }}>{done ? (en ? "Wrap-up" : "まとめ") : si < 0 ? (en ? "Situation" : "状況") : en ? `Question ${si + 1} of ${sc.steps.length}` : `問い ${si + 1}／${sc.steps.length}`}</span></div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: fs(22), fontWeight: 800, fontVariantNumeric: "tabular-nums", color: left === 0 ? C.wine : run ? C.teal : C.text, minWidth: 64, textAlign: "right" }}>{mmss(left)}</span>
          <button className="gh-btn" onClick={() => setRun(!run)}>{run ? (en ? "Pause" : "止める") : (en ? "Start" : "開始")}</button>
          {[60, 120, 180, 300].map((n) => <button key={n} className="gh-btn" onClick={() => resetTimer(n)} style={secs === n ? { borderColor: C.gold, color: C.gold } : {}}>{n / 60}{en ? "m" : "分"}</button>)}
          <button className="gh-btn" onClick={() => setScale(Math.max(0.9, scale - 0.15))}>A−</button>
          <button className="gh-btn" onClick={() => setScale(Math.min(2, scale + 0.15))}>A＋</button>
          <button className="gh-btn" onClick={full}>{en ? "Full screen" : "全画面"}</button>
          <button className="gh-btn" onClick={() => { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} setScId(null); }}>{en ? "End" : "終える"}</button>
        </div>
      </div>

      {si < 0 && !done ? (
        <div style={panel}>
          <div style={{ fontSize: fs(17), lineHeight: 1.8 }}>{G(sc, "setup")}</div>
        </div>
      ) : null}

      {step && !done ? (
        <div style={panel}>
          <div style={{ fontSize: fs(20), fontWeight: 800, lineHeight: 1.6, marginBottom: 10 }}>{G(step, "q")}</div>
          {step.choices.map((c, i) => {
            const n = vk(i), pct = tot ? Math.round((n / tot) * 100) : 0;
            const good = rev && c.ok, bad = rev && !c.ok;
            return (
              <div key={i} style={{ border: `2px solid ${good ? C.teal : C.line}`, background: good ? "rgba(77,182,172,0.10)" : C.bg, borderRadius: 10, padding: "8px 12px", marginBottom: 8, opacity: bad ? 0.75 : 1 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <span style={{ flex: "0 0 auto", fontSize: fs(18), fontWeight: 800, color: good ? C.teal : C.gold }}>{GOVWS_ABC[i]}{good ? " ✓" : ""}</span>
                  <span style={{ flex: "1 1 220px", minWidth: 0, fontSize: fs(16), lineHeight: 1.6 }}>{G(c, "t")}</span>
                  <span style={{ flex: "0 0 auto", display: "flex", alignItems: "center", gap: 4, marginLeft: "auto" }}>
                    {!rev ? <button className="gh-btn" onClick={() => vote(i, -1)} aria-label="−">−</button> : null}
                    <span style={{ fontSize: fs(18), fontWeight: 800, minWidth: 28, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{n}</span>
                    {!rev ? <button className="gh-btn" onClick={() => vote(i, 1)} aria-label="+">＋</button> : null}
                  </span>
                </div>
                <div style={{ height: 6, background: C.surface2, borderRadius: 99, marginTop: 6, overflow: "hidden" }}><div style={{ width: pct + "%", height: "100%", background: good ? C.teal : C.gold }} /></div>
                {rev ? <div style={{ fontSize: fs(13.5), color: C.muted, lineHeight: 1.65, marginTop: 6 }}>{G(c, "fb")}</div> : null}
              </div>
            );
          })}
          <div style={{ fontSize: fs(12), color: C.dim }}>{en ? `${tot} votes` : `挙手 ${tot}人`}{rev && tot ? (en ? ` · ${Math.round(((vk(step.choices.findIndex((c) => c.ok))) / tot) * 100)}% chose the answer` : `・正解を選んだ割合 ${Math.round((vk(step.choices.findIndex((c) => c.ok)) / tot) * 100)}%`) : ""}</div>
          {rev ? <div style={{ ...DGM_DETAIL, borderLeftColor: C.gold, marginTop: 10, fontSize: fs(14.5), lineHeight: 1.7 }}><b style={{ color: C.gold }}>{en ? "Principle: " : "原則："}</b>{G(step, "principle")}</div> : null}
        </div>
      ) : null}

      {done ? (
        <div style={panel}>
          <div style={{ fontSize: fs(17), fontWeight: 800, marginBottom: 8 }}>{en ? "How the room answered" : "会場の答え"}</div>
          {sc.steps.map((st, k) => {
            const vs = votes[k] || [], t = vs.reduce((a, b) => a + b, 0), ok = st.choices.findIndex((c) => c.ok);
            return (
              <div key={k} style={{ borderBottom: `1px solid ${C.line}`, padding: "6px 0" }}>
                <div style={{ fontSize: fs(14), fontWeight: 700 }}>{k + 1}. {G(st, "q")}</div>
                <div style={{ fontSize: fs(12.5), color: C.muted }}>{en ? "Answer: " : "答え："}{GOVWS_ABC[ok]}{t ? (en ? ` · ${Math.round(((vs[ok] || 0) / t) * 100)}% of ${t} votes` : `・${t}人中 ${Math.round(((vs[ok] || 0) / t) * 100)}%`) : (en ? " · no votes counted" : "・挙手は数えていない")}</div>
                <div style={{ fontSize: fs(12.5), color: C.gold, marginTop: 2 }}>{G(st, "principle")}</div>
              </div>
            );
          })}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
            <button className="gh-btn" onClick={() => govSave(`govdojo_workshop_${sc.id}.csv`, govCsv(rows()), "text/csv;charset=utf-8")}>{en ? "Save the tally (CSV)" : "集計を保存（CSV）"}</button>
            {go && GOVTPL && GOVTPL.list.some((t) => t.id === "review") ? <button className="gh-btn" onClick={() => go("templates", { t: "review" })}>{en ? "Open the use-case review sheet →" : "ユースケース審査票を開く →"}</button> : null}
          </div>
        </div>
      ) : null}

      {showP && !done && (si < 0 || rev) ? (
        <div style={{ ...panel, marginTop: 10, background: C.surface2 }}>
          <div style={{ fontSize: fs(12), color: C.gold, marginBottom: 4 }}>{en ? "Discussion prompts (judgement: prepared by the dojo authors)" : "討議の問い（判断：道場の作成者が用意）"}</div>
          {(si < 0 ? GOVWS_PROMPTS.setup : GOVWS_PROMPTS.reveal).map((p, i) => <div key={i} style={{ fontSize: fs(14.5), lineHeight: 1.7 }}>・{L(p)}</div>)}
        </div>
      ) : null}

      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="gh-btn" onClick={back} disabled={si < 0 && !done}>{en ? "← Back" : "← 戻る"}</button>
          <button className="gh-btn" onClick={() => setShowP(!showP)}>{showP ? (en ? "Hide prompts" : "問いを隠す") : (en ? "Show prompts" : "問いを出す")}</button>
        </div>
        {!done ? <button className="gh-btn" onClick={next} style={{ borderColor: C.teal, color: C.teal, fontWeight: 800 }}>{si < 0 ? (en ? "First question →" : "最初の問いへ →") : !rev ? (en ? "Reveal the answer →" : "答えを出す →") : si < sc.steps.length - 1 ? (en ? "Next question →" : "次の問いへ →") : (en ? "Wrap-up →" : "まとめへ →")}</button> : null}
      </div>
    </div>
  );
}

// ---------- 鮮度・要再確認 ----------
const govToday = () => new Date().toISOString().slice(0, 10);
const govEnd = (d) => (d.length === 7 ? d + "-31" : d.length === 4 ? d + "-12-31" : d);
const govDays = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const GOV_UNCONF = /未確認|確認できず|確認できなかった|unconfirmed|not confirmed|could not be confirmed|has not been confirmed|not verified|could not be checked/i;
const GOV_JA = /[ぁ-んァ-ン一-龥]/;
function govUnconfirmed(en) {
  const L = (x) => GOVX_L(x, en);
  const out = [], seen = new Set();
  const pick = (area, name, val) => {
    const t = L(val);
    if (!t || !GOV_UNCONF.test(t)) return;
    t.split(GOV_JA.test(t) ? /(?<=。)/ : /(?<=\.)\s+(?=[A-Z(])/).forEach((x) => {
      const s = x.trim(), k = area + "|" + name + "|" + s;
      if (s && GOV_UNCONF.test(s) && !seen.has(k)) { seen.add(k); out.push({ area, name, s }); }
    });
  };
  const many = (v) => (Array.isArray(v) && Array.isArray(v[0]) ? v : [v]);
  GOVREG_ITEMS.forEach((x) => ["status", "what", "who", "duty", "penalty", "jp", "note"].forEach((k) => many(x[k]).forEach((y) => pick("reg", L(x.short || x.name), y))));
  GOVIND.forEach((ind) => {
    ind.regs.forEach((r) => [...(r.ai || []), r.note].forEach((y) => pick(ind.key, L(r.name).replace(/（[^）]{12,}）/, ""), y)));
    (ind.watch || []).forEach((w) => pick(ind.key, en ? "Watch points" : "気を付けること", w));
  });
  return out;
}
function GovFresh({ en }) {
  const L = (v) => GOVX_L(v, en);
  const today = govToday(), days = govDays(GOVREG_ASOF, today);
  const tone = days <= 60 ? C.teal : days <= 180 ? C.gold : C.wine;
  const items = useMemo(() => govUnconfirmed(en), [en]);
  const areas = [["reg", en ? "Regulation map" : "規制マップ"], ...GOVIND.map((d) => [d.key, L([d.ind, d.ind_en])])];
  const [area, setArea] = useState("reg");
  const cnt = (a) => items.filter((x) => x.area === a).length;
  const rows = items.filter((x) => x.area === area);
  const past = (GOVREG_CMP.upcoming || []).filter((u) => govEnd(u.d) < today).length;
  let last = "";
  return (
    <div>
      <GvKpi items={[
        [GOVREG_ASOF, en ? "Check date of the facts" : "事実の確認日", C.text],
        [`${days}${en ? " days" : "日"}`, en ? `since the check (today ${today})` : `確認から経過（今日 ${today}）`, tone],
        [past, en ? "milestones passed since the check" : "確認日以降に過ぎた予定", past ? C.wine : C.teal],
        [items.length, en ? "points marked unconfirmed" : "未確認と書いた点", C.gold],
      ]} />
      <div style={{ ...DGM_DETAIL, borderLeftColor: tone }}>
        <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75 }}>
          {en
            ? `Everything in this dojo is a summary as of ${GOVREG_ASOF}, drawn only from official text that was fetched and checked. Rules change: ${days > 180 ? "this check is over six months old — treat it as background only and confirm every point at source." : days > 60 ? "this check is more than two months old — confirm dates and status at source before relying on them." : "confirm at source before relying on any point."} It is learning material, not legal advice.`
            : `この道場の事実は、取得して確かめた公式の本文だけから書いた${GOVREG_ASOF}時点の整理。規制は変わる。${days > 180 ? "確認から半年を超えたので、背景知識として読み、すべて原典で確かめること。" : days > 60 ? "確認から2か月を超えたので、日付と状況は原典で確かめてから使うこと。" : "使う前に原典で確かめること。"}学習用の整理で、法的助言ではない。`}
        </div>
      </div>
      <GV_H>{en ? "Points to re-check (marked unconfirmed)" : "要再確認（未確認と書いた点）"}</GV_H>
      <GV_SUB>{en ? "Sentences that say something could not be confirmed from the fetched official text. Confirm these at source; they are the first things to update." : "取得した公式の本文で確かめられなかった点。使う前に原典で確かめる。更新するときは、ここから手を付ける。"}</GV_SUB>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
        {areas.filter(([a]) => cnt(a)).map(([a, label]) => <button key={a} onClick={() => setArea(a)} style={{ background: a === area ? C.surface2 : "transparent", border: `1px solid ${a === area ? C.gold : C.line}`, color: a === area ? C.gold : C.text, borderRadius: 99, fontSize: 11.5, padding: "3px 10px", cursor: "pointer" }}>{label}<span style={{ color: C.dim, marginLeft: 4 }}>{cnt(a)}</span></button>)}
      </div>
      <div>
        {rows.map((x, i) => {
          const head = x.name !== last ? (last = x.name) : null;
          return (
            <React.Fragment key={i}>
              {head ? <div style={{ fontSize: 12, fontWeight: 800, color: C.text, margin: "10px 0 3px" }}>{head}</div> : null}
              <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, paddingLeft: 10, borderLeft: `2px solid ${C.line}`, marginBottom: 3 }}>{x.s}</div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
// ---------- 自社チェック表（業界 × 進出先・提供先から、当てはまる規定と期限を引く） ----------
const govCsv = (rows) => "﻿" + rows.map((r) => r.map((c) => `"${String(c == null ? "" : c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
const govHasUnc = (o) => GOV_UNCONF.test(JSON.stringify({ ...o, src: undefined }));
const govIsApp = (r) => /当てはめ/.test(JSON.stringify(r.note || "")) || /当てはめ/.test(JSON.stringify(r.ai || ""));
const GOVGAP_ST = [["", "未評価", "Not assessed", C.line], ["done", "対応済", "Done", C.teal], ["part", "一部", "Partly", C.gold], ["todo", "未対応", "Not done", C.wine], ["na", "対象外", "Not applicable", C.dim]];
const GOVGAP_KEY = "govdojo_gap_v1", GOVPROF_KEY = "govdojo_profile_v1";
// これから12か月の期限を1本の帯に並べる（点の色は拘束力。近い点は段をずらす）
const GOV_MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function GovYearStrip({ en, today, list }) {
  const [hi, setHi] = useState(null);
  const W = 900, P = 16, t0 = govDay(today), t1 = t0 + 365 * 86400000;
  const X = (d) => P + ((Math.min(t1, Math.max(t0, govDay(govEnd(d)))) - t0) / (t1 - t0)) * (W - 2 * P);
  const pts = list.map((u, i) => ({ ...u, i, x: X(u.d) })).sort((a, b) => a.x - b.x);
  const ends = []; // 段ごとの、ラベルの右端
  pts.forEach((p) => { const w = Math.min(150, 10 + Math.min(14, p.label.length) * (en ? 5.6 : 9.5)); let lane = ends.findIndex((e) => e < p.x - 4); if (lane < 0) { lane = ends.length; ends.push(0); } ends[lane] = p.x + w; p.lane = lane; p.w = w; });
  const lanes = Math.max(1, ends.length), H = 34 + lanes * 16;
  const [y0, m0] = today.split("-").map(Number);
  const ticks = Array.from({ length: 13 }, (_, k) => { const m = (m0 - 1 + k) % 12, y = y0 + Math.floor((m0 - 1 + k) / 12); const d = `${y}-${String(m + 1).padStart(2, "0")}-01`; return { d, x: X(d), l: en ? GOV_MON_EN[m] : `${m + 1}月`, y: m === 0 ? String(y) : "" }; }).filter((t) => govDay(t.d) >= t0);
  return (
    <div style={{ margin: "4px 0 8px" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", display: "block" }} role="img" aria-label={en ? "Deadlines in the next 12 months" : "これから12か月の期限"}>
        <line x1={P} y1="20" x2={W - P} y2="20" stroke={C.line} strokeWidth="2" />
        {ticks.map((t) => <g key={t.d}><line x1={t.x} y1="16" x2={t.x} y2="24" stroke={C.line} /><text x={t.x} y="11" textAnchor="middle" fill={C.dim} fontSize="8.5">{t.l}{t.y ? ` ${t.y}` : ""}</text></g>)}
        <text x={P} y={H - 2} fill={C.dim} fontSize="8">{en ? "today" : "今日"}</text>
        {pts.map((p) => {
          const y = 34 + p.lane * 16, on = hi === p.i;
          return (
            <g key={p.i} onMouseEnter={() => setHi(p.i)} onMouseLeave={() => setHi(null)} style={{ cursor: "default" }}>
              <line x1={p.x} y1="20" x2={p.x} y2={y - 4} stroke={p.col} strokeOpacity={on ? 1 : 0.45} />
              <circle cx={p.x} cy="20" r={on ? 5.5 : 4.5} fill={p.col} stroke={C.surface} strokeWidth="2" />
              <text x={p.x + 3} y={y} fill={on ? C.text : C.muted} fontSize="9" fontWeight={on ? 700 : 500}>{p.label.length > 14 ? p.label.slice(0, 13) + "…" : p.label}</text>
              <title>{`${p.d}　${p.label}：${p.ev}`}</title>
            </g>
          );
        })}
      </svg>
      <GvLegend en={en} items={[[GV_COL.law, GOVX_L(GV_BIND_L.law, en)], [GV_COL.gov, GOVX_L(GV_BIND_L.gov, en)], [GV_COL.soft, GOVX_L(GV_BIND_L.soft, en)]]} />
    </div>
  );
}
function GovProfile({ en, init, onTab }) {
  const L = (v) => GOVX_L(v, en);
  const today = govToday();
  const regions = GOVREG_ORDER.filter((r) => GOVREG_ITEMS.some((x) => x.region === r));
  const [inds, setInds] = useState(init && init.inds ? init.inds : []);
  const [mk, setMk] = useState(init && init.mk ? init.mk : ["日本"]);
  const [th, setTh] = useState(init && init.th ? init.th : "ALL");
  const [view, setView] = useState(init && init.view ? init.view : "list");
  const [gap, setGap] = useState({});
  const [dec, setDec] = useState([]);
  const [open, setOpen] = useState(null);
  const [only, setOnly] = useState("all");
  const [focus, setFocus] = useState(null); // { a: 領域, st: 状態 or null }：充足度のバーから絞る
  const listTop = useRef(null);
  const [loaded, setLoaded] = useState(false);
  // 端末に保存した評価と選択を読み込む（共有リンクで開いたときは、リンクの選択を優先する）
  useEffect(() => {
    let live = true;
    (async () => {
      try { const r = await window.storage.get(GOVGAP_KEY); if (live && r && r.value) setGap(JSON.parse(r.value)); } catch (e) {}
      try {
        const r = await window.storage.get(GOVPROF_KEY);
        if (live && r && r.value) {
          const p = JSON.parse(r.value);
          if (!init) { if (p.inds) setInds(p.inds); if (p.mk) setMk(p.mk); if (p.th) setTh(p.th); }
          if (p.dec) setDec(p.dec);
        }
      } catch (e) {}
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);
  useEffect(() => { if (loaded) { try { window.storage.set(GOVPROF_KEY, JSON.stringify({ inds, mk, th, dec })); } catch (e) {} } }, [inds, mk, th, dec, loaded]);
  const saveGap = (next) => { setGap(next); try { window.storage.set(GOVGAP_KEY, JSON.stringify(next)); } catch (e) {} };
  const setG = (k, f, v) => saveGap({ ...gap, [k]: { ...(gap[k] || {}), [f]: v } });
  const tog = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const abroad = mk.some((r) => r !== "日本");
  const base = GOVIND_BASE.map((id) => GOVREG_ITEMS.find((y) => y.id === id)).filter((x) => x && mk.includes(x.region));
  const regs = GOVREG_ITEMS.filter((x) => mk.includes(x.region) && !GOVIND_BASE.includes(x.id));
  const sel = GOVIND.filter((d) => inds.includes(d.key));
  const ir = sel.flatMap((d) => d.regs.filter((r) => (r.os ? abroad : mk.includes("日本")) && (th === "ALL" || (r.themes || []).includes(th))).map((r) => ({ d, r })));
  const dl = (GOVREG_CMP.upcoming || []).map((u) => ({ ...u, x: GOVREG_ITEMS.find((y) => y.id === u.id) })).filter((u) => u.x && mk.includes(u.x.region) && govEnd(u.d) >= today);
  const watch = sel.flatMap((d) => (d.watch || []).map((w) => ({ d, w })));
  const kindL = (k) => (en ? GOVIND_KIND[k] || L(GV_BIND_L[govBind(k)]) : k);
  const regL = (r) => L(GOVREG_RL[r] || [r, r]);
  const indL = (d) => L([d.ind, d.ind_en]);
  const cut = (t, n = 140) => (t.length > n ? t.slice(0, n) + "…" : t);
  const stL = (st) => { const x = GOVGAP_ST.find((y) => y[0] === (st || "")); return en ? x[2] : x[1]; };
  // 評価の対象（規定）。キーは名前で持つ（並びが変わっても評価がずれないように）
  const items = [
    ...base.map((x) => ({ k: "r:" + x.id, sec: "base", x, bind: govBind(x.kind) === "law" })),
    ...regs.map((x) => ({ k: "r:" + x.id, sec: "reg", x, bind: govBind(x.kind) === "law" })),
    ...ir.map(({ d, r }) => ({ k: "i:" + d.key + ":" + r.name[0], sec: "ind", d, r, bind: r.kind === "法律" || r.kind === "判例" })),
  ];
  const G = (k) => gap[k] || {};
  const noEv = (k) => G(k).st === "done" && !(G(k).ev || "").trim();
  const shown = (k) => inFocus(k) && shownBy(k);
  const shownBy = (k) => only === "all" || (only === "unrated" && !G(k).st) || (only === "gap" && (G(k).st === "todo" || G(k).st === "part")) || (only === "noev" && noEv(k));
  const cnt = (st) => items.filter((it) => (G(it.k).st || "") === st).length;
  const scored = items.filter((it) => G(it.k).st !== "na");
  const pct = (list) => { const n = list.filter((it) => G(it.k).st !== "na").length; return n ? Math.round((list.filter((it) => G(it.k).st === "done").length + 0.5 * list.filter((it) => G(it.k).st === "part").length) / n * 100) : null; };
  // テーマごとの充足度（業界の規定はテーマで、地域の規制・指針は1行にまとめる）
  const bars = [
    ...(base.length + regs.length ? [[en ? "Laws & guidelines in your markets" : "選んだ地域の規制・指針", items.filter((it) => it.sec !== "ind")]] : []),
    ...GOVIND_TH.map(([t, ja, enl]) => [en ? enl : ja, items.filter((it) => it.sec === "ind" && (it.r.themes || []).includes(t))]).filter(([, l]) => l.length),
  ];
  const focusKeys = focus ? new Set(((bars.find((x) => x[0] === focus.a) || [null, []])[1]).map((it) => it.k)) : null;
  const inFocus = (k) => !focusKeys || (focusKeys.has(k) && (focus.st == null || (G(k).st || "") === focus.st));
  const pickFocus = (a, st) => {
    setFocus(focus && focus.a === a && focus.st === st ? null : { a, st });
    setTimeout(() => { try { listTop.current && listTop.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 30);
  };
  const upcoming12 = dl.filter((u) => govDay(govEnd(u.d)) <= govDay(today) + 365 * 86400000);
  const binding = items.filter((it) => it.sec !== "ind" && it.bind);
  const soonIds = new Set(upcoming12.map((u) => u.id));
  const gaps = items.filter((it) => G(it.k).st === "todo" || G(it.k).st === "part")
    .sort((a, b) => (b.bind - a.bind) || ((b.x && soonIds.has(b.x.id)) - (a.x && soonIds.has(a.x.id))) || ((G(a.k).st === "todo" ? 0 : 1) - (G(b.k).st === "todo" ? 0 : 1)));
  const nameOf = (it) => (it.x ? L(it.x.name) : L(it.r.name));
  const shortOf = (it) => (it.x ? L(it.x.short || it.x.name) : L(it.r.name).replace(/（[^）]{12,}）/, ""));
  const rows = () => {
    const H = en ? ["Section", "Region / industry", "Name", "Kind", "Status / what to check for AI", "Unconfirmed points", "Application (rule does not mention AI)", "Assessment", "Owner", "Due", "Evidence", "Notes", "Source URL", "Check date"] : ["区分", "地域・業界", "名称", "種類", "状況・AIで見る点", "未確認の点", "当てはめ（AIに直接触れていない規定）", "対応状況", "担当", "期限", "根拠資料", "メモ", "出典URL", "確認日"];
    const yes = en ? "yes" : "あり";
    const out = [[en ? "Gov Dojo — my checklist (self-assessment, not audited)" : "ガバナンス道場 自社チェック表（自己評価・未監査）", (en ? "Check date " : "確認日 ") + GOVREG_ASOF, (en ? "Made " : "作成日 ") + today],
      [en ? "A learning summary, not legal advice. The assessment is the user's own and has not been audited. Confirm every point at source before relying on it." : "学習用の整理で、法的助言ではない。対応状況は利用者の自己評価で、監査を経ていない。使う前に、すべて原典で確かめること。"],
      [(en ? "Industries: " : "業界：") + (sel.map(indL).join(" / ") || "-"), (en ? "Markets: " : "進出先・提供先：") + mk.map(regL).join(" / "), (en ? "Theme: " : "テーマ：") + (th === "ALL" ? (en ? "all" : "すべて") : L(GOVIND_TH.find((x) => x[0] === th).slice(1, 3)))],
      [], H];
    const g = (k) => [stL(G(k).st) + (noEv(k) ? (en ? " (no evidence)" : "（根拠未記入）") : ""), G(k).ow || "", G(k).due || "", G(k).ev || "", G(k).memo || ""];
    items.forEach((it) => {
      if (it.sec === "ind") out.push([en ? "Industry rule" : "業界の規定", indL(it.d) + (it.r.os ? (en ? " (overseas)" : "（海外）") : (en ? " (Japan)" : "（国内）")), L(it.r.name), kindL(it.r.kind), L((it.r.ai || [])[0] || ""), govHasUnc(it.r) ? yes : "", govIsApp(it.r) ? yes : "", ...g(it.k), (it.r.src[0] || {}).url, GOVREG_ASOF]);
      else out.push([it.sec === "base" ? (en ? "Cross-industry rule" : "横断ルール") : (en ? "Regional law / guideline" : "地域の規制・指針"), regL(it.x.region), L(it.x.name), kindL(it.x.kind), L(govStage(it.x)) + " — " + L(it.x.status), govHasUnc(it.x) ? yes : "", "", ...g(it.k), (it.x.src[0] || {}).url, GOVREG_ASOF]);
    });
    dl.forEach((u) => out.push([en ? "Upcoming deadline" : "これからの期限", regL(u.x.region), L(u.x.short || u.x.name), "", u.d + " " + L(u.ev), "", "", "", "", "", "", "", (u.x.src[0] || {}).url, GOVREG_ASOF]));
    watch.forEach(({ d, w }) => out.push([en ? "Watch point" : "気を付けること", indL(d), "", "", L(w), GOV_UNCONF.test(L(w)) ? yes : "", "", "", "", "", "", "", "", GOVREG_ASOF]));
    return out;
  };
  const download = () => {
    try {
      const blob = new Blob([govCsv(rows())], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `govdojo_checklist_${today}.csv`;
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    } catch (e) {}
  };
  const resetGap = () => { if (window.confirm(en ? "Clear all assessments saved on this device?" : "この端末に保存した対応状況をすべて消しますか？")) saveGap({}); };
  const Chip = ({ on, onClick, children }) => <button onClick={onClick} style={{ background: on ? C.surface2 : "transparent", border: `1px solid ${on ? C.gold : C.line}`, color: on ? C.gold : C.text, borderRadius: 99, fontSize: 11.5, padding: "4px 10px", cursor: "pointer" }}>{children}</button>;
  const Tag = ({ c, children }) => <span style={{ fontSize: 10, color: c, border: `1px solid ${c}`, borderRadius: 99, padding: "0 6px", marginLeft: 6, whiteSpace: "nowrap" }}>{children}</span>;
  const inp = { background: C.bg, border: `1px solid ${C.line}`, borderRadius: 6, color: C.text, fontSize: 11.5, padding: "4px 6px", width: "100%", boxSizing: "border-box" };
  const Assess = ({ k }) => {
    const g = G(k), op = open === k;
    return (
      <div style={{ marginTop: 5 }}>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
          {GOVGAP_ST.map(([st, ja, enl, col]) => <button key={st || "none"} onClick={() => setG(k, "st", st)} style={{ fontSize: 10.5, padding: "2px 8px", borderRadius: 99, cursor: "pointer", border: `1px solid ${(g.st || "") === st ? col : C.line}`, background: (g.st || "") === st ? col : "transparent", color: (g.st || "") === st ? C.bg : C.muted, fontWeight: (g.st || "") === st ? 800 : 500 }}>{en ? enl : ja}</button>)}
          <button onClick={() => setOpen(op ? null : k)} style={{ fontSize: 10.5, padding: "2px 8px", borderRadius: 99, cursor: "pointer", border: `1px solid ${C.line}`, background: "transparent", color: C.text }}>{op ? (en ? "Close" : "閉じる") : (en ? "Owner, due, evidence" : "担当・期限・根拠")}{g.ow || g.due || g.ev || g.memo ? " ●" : ""}</button>
          {noEv(k) ? <span style={{ fontSize: 10.5, color: C.wineInk }}>{en ? "Add evidence for 'Done'" : "「対応済」には根拠資料を書く"}</span> : null}
        </div>
        {op ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: 6, marginTop: 6 }}>
            <label style={{ fontSize: 10.5, color: C.dim }}>{en ? "Owner" : "担当"}<input style={inp} defaultValue={g.ow || ""} onBlur={(e) => setG(k, "ow", e.target.value)} /></label>
            <label style={{ fontSize: 10.5, color: C.dim }}>{en ? "Due" : "期限"}<input type="date" style={inp} defaultValue={g.due || ""} onChange={(e) => setG(k, "due", e.target.value)} /></label>
            <label style={{ fontSize: 10.5, color: C.dim }}>{en ? "Evidence (document, record)" : "根拠資料（文書・記録）"}<input style={inp} defaultValue={g.ev || ""} onBlur={(e) => setG(k, "ev", e.target.value)} /></label>
            <label style={{ fontSize: 10.5, color: C.dim }}>{en ? "Notes" : "メモ"}<input style={inp} defaultValue={g.memo || ""} onBlur={(e) => setG(k, "memo", e.target.value)} /></label>
          </div>
        ) : null}
      </div>
    );
  };
  const Row = ({ k, title, meta, body, unc, app }) => (
    <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${k ? (GOVGAP_ST.find((y) => y[0] === (G(k).st || ""))[3]) : C.line}`, borderRadius: 8, padding: "6px 9px", marginBottom: 4 }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: C.text, lineHeight: 1.45 }}>{title}{unc ? <Tag c={C.gold}>{en ? "unconfirmed points" : "未確認あり"}</Tag> : null}{app ? <Tag c={C.teal}>{en ? "application" : "当てはめ"}</Tag> : null}</div>
      {meta ? <div style={{ fontSize: 10.5, color: C.dim }}>{meta}</div> : null}
      {body ? <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6, marginTop: 2 }}>{body}</div> : null}
      {k ? <Assess k={k} /> : null}
    </div>
  );
  // 状態ごとの積み上げ。区切りを押すと、その領域のその状態の規定に絞る
  const Bar = ({ list, label }) => {
    const n = list.length || 1;
    return (
      <div style={{ display: "flex", height: 18, borderRadius: 6, overflow: "hidden", background: C.surface2, gap: 2 }}>
        {[["done", C.teal, C.bg], ["part", C.gold, C.bg], ["todo", C.wine, C.text], ["", C.line, C.text], ["na", C.dim, C.text]].map(([st, col, ink]) => {
          const c = list.filter((it) => (G(it.k).st || "") === st).length;
          if (!c) return null;
          const on = focus && focus.a === label && focus.st === st;
          return <button key={st || "none"} onClick={() => pickFocus(label, st)} title={`${label} — ${stL(st)}: ${c}${en ? " (click to list them)" : "（押すと一覧で絞る）"}`} aria-label={`${label} ${stL(st)} ${c}`} style={{ width: `${(c / n) * 100}%`, minWidth: 6, background: col, border: "none", padding: 0, cursor: "pointer", color: ink, fontSize: 10, fontWeight: 800, outline: on ? `2px solid ${C.text}` : "none", outlineOffset: -2 }}>{c / n >= 0.09 ? c : ""}</button>;
        })}
      </div>
    );
  };
  const disclaimer = en ? `A learning summary as of ${GOVREG_ASOF}, not legal advice and not a complete list of what applies to you. Assessments are your own (self-assessment, not audited) and are saved only on this device. Confirm every point at source.` : `${GOVREG_ASOF}時点の学習用の整理で、法的助言でも、自社に当てはまるものの完全な一覧でもない。対応状況は利用者の自己評価（未監査）で、この端末の中だけに保存される。使う前に、すべて原典で確かめること。`;
  const total = pct(items);
  // 経営層向け1枚を、白地の印刷用ページとして組み立てて印刷する（ブラウザの印刷から PDF にも保存できる）
  const printExec = () => {
    const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const li = (arr) => (arr.length ? "<ul>" + arr.map((t) => "<li>" + t + "</li>").join("") + "</ul>" : `<p class="dim">${en ? "None." : "なし。"}</p>`);
    const h = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(en ? "AI governance — for executives" : "AIガバナンス 現状の要点")}</title><style>
body{font-family:"Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif;color:#111;margin:18mm 14mm;font-size:10.5pt;line-height:1.55}
h1{font-size:16pt;margin:0 0 4px}h2{font-size:12pt;margin:14px 0 4px;border-bottom:1px solid #999}
.meta{color:#444;font-size:9pt}.warn{color:#8a1c2b;font-size:9pt;margin:4px 0 10px}.dim{color:#666}ul{margin:2px 0 0 18px;padding:0}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:3px 6px;text-align:left;font-size:9.5pt}</style></head><body>
<h1>${esc(en ? "AI governance: where we stand (for executives)" : "AIガバナンス 現状の要点（経営層向け）")}</h1>
<div class="meta">${esc((en ? "Industries: " : "業界：") + (sel.map(indL).join("・") || "-") + "　" + (en ? "Markets: " : "地域：") + mk.map(regL).join("・") + "　" + (en ? "Check date " : "確認日 ") + GOVREG_ASOF + "　" + (en ? "Made " : "作成日 ") + today)}</div>
<div class="warn">${esc(en ? "Self-assessment, not audited. A learning summary, not legal advice — confirm at source." : "自己評価・未監査。学習用の整理で法的助言ではない。原典で確かめること。")}</div>
<h2>${esc(en ? `1. Deadlines in the next 12 months (${upcoming12.length})` : `1. これから12か月の期限（${upcoming12.length}件）`)}</h2>
${li(upcoming12.map((u) => `<b>${esc(u.d)}</b>　${esc(L(u.x.short || u.x.name))}：${esc(L(u.ev))}`))}
<h2>${esc(en ? `2. Binding laws in your markets (${binding.length})` : `2. 選んだ地域の拘束力のある法令（${binding.length}件）`)}</h2>
${li(binding.map((it) => `<b>${esc(L(it.x.short || it.x.name))}</b>（${esc(regL(it.x.region))}・${esc(stL(G(it.k).st))}）${it.x.penalty ? "　" + esc((en ? "Penalties: " : "罰則：") + cut(L(it.x.penalty), 120)) : ""}`))}
<h2>${esc(en ? "3. Where we stand" : "3. 対応の状況")}</h2>
<p>${esc(en ? `Rules: ${items.length}; assessed ${items.length - cnt("")}; done ${cnt("done")}; partly ${cnt("part")}; not done ${cnt("todo")}; not applicable ${cnt("na")}. Coverage ${total == null ? "-" : total + "%"}. 'Done' without evidence: ${items.filter((it) => noEv(it.k)).length}.` : `規定 ${items.length}件／評価済み ${items.length - cnt("")}件：対応済 ${cnt("done")}・一部 ${cnt("part")}・未対応 ${cnt("todo")}・対象外 ${cnt("na")}。充足度 ${total == null ? "-" : total + "%"}。根拠未記入の「対応済」${items.filter((it) => noEv(it.k)).length}件。`)}</p>
<p><b>${esc(en ? "Main gaps (binding first)" : "主な未対応・一部（拘束力のあるものから）")}</b></p>
${li(gaps.slice(0, 8).map((it) => esc(shortOf(it) + "（" + stL(G(it.k).st) + (G(it.k).ow ? (en ? ", owner " : "・担当 ") + G(it.k).ow : "") + (G(it.k).due ? (en ? ", due " : "・期限 ") + G(it.k).due : "") + "）")))}
<h2>${esc(en ? "4. Decisions to make" : "4. 決めるべき事項")}</h2>
${dec.length ? "<table><tr><th>" + esc(en ? "Decision" : "事項") + "</th><th>" + esc(en ? "Who" : "責任者") + "</th><th>" + esc(en ? "By when" : "期限") + "</th></tr>" + dec.map((d) => `<tr><td>${esc(d.t)}</td><td>${esc(d.who)}</td><td>${esc(d.due)}</td></tr>`).join("") + "</table>" : `<p class="dim">${esc(en ? "None entered." : "未記入。")}</p>`}
</body></html>`;
    try {
      const f = document.createElement("iframe");
      f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
      f.setAttribute("data-gov-print", "1");
      document.body.appendChild(f);
      const d = f.contentWindow.document; d.open(); d.write(h); d.close();
      setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} setTimeout(() => f.remove(), 60000); }, 300);
    } catch (e) {}
  };
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 8 }}>
        {en ? "Pick your industries and the markets where you provide or use AI. The list gathers the matching rules, deadlines and watch points; record where you stand on each rule, then view a one-page summary for executives or save everything as CSV." : "自社の業界と、AIを提供・利用する地域を選ぶと、当てはまる規定・期限・気を付けることを集める。規定ごとに対応状況を記録し、経営層向けの1枚にまとめたり、CSVで保存したりできる。"}
      </div>
      <div style={{ ...DGM_DETAIL, borderLeftColor: C.wine, marginBottom: 10 }}><div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.7 }}>{disclaimer}</div></div>
      <GV_H>{en ? "1. Industries" : "1. 業界（複数選べる）"}</GV_H>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{GOVIND.map((d) => <Chip key={d.key} on={inds.includes(d.key)} onClick={() => tog(inds, setInds, d.key)}>{indL(d)}</Chip>)}</div>
      <GV_H>{en ? "2. Markets where you provide or use AI" : "2. AIを提供・利用する地域（複数選べる）"}</GV_H>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{regions.map((r) => <Chip key={r} on={mk.includes(r)} onClick={() => tog(mk, setMk, r)}>{regL(r)}</Chip>)}</div>
      <GV_H>{en ? "3. Theme (optional, narrows industry rules)" : "3. テーマ（任意。業界の規定を絞る）"}</GV_H>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        <Chip on={th === "ALL"} onClick={() => setTh("ALL")}>{en ? "All" : "すべて"}</Chip>
        {GOVIND_TH.map(([t, ja, enl]) => <Chip key={t} on={th === t} onClick={() => setTh(t)}>{en ? enl : ja}</Chip>)}
      </div>
      <div style={{ marginTop: 12 }}>
        <GvKpi items={[[items.length, en ? "rules to assess" : "評価する規定", C.gold], [`${items.length - cnt("")}/${items.length}`, en ? "assessed" : "評価済み", C.text], [total == null ? "-" : `${total}%`, en ? "coverage (done + half of partly)" : "充足度（対応済＋一部の半分）", C.teal], [cnt("todo") + cnt("part"), en ? "not done or partly" : "未対応・一部", C.wine], [items.filter((it) => noEv(it.k)).length, en ? "'Done' without evidence" : "根拠未記入の「対応済」", C.gold]]} />
      </div>
      <div className="gov-noprint" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 6 }}>
        <GovPills items={[["list", en ? "Rules and assessment" : "規定と対応状況"], ["exec", en ? "One page for executives" : "経営層向け1枚"]]} val={view} onPick={setView} />
        <button onClick={download} disabled={!mk.length} style={{ background: mk.length ? C.teal : C.surface, color: mk.length ? C.bg : C.dim, border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 800, cursor: mk.length ? "pointer" : "default", marginBottom: 12 }}>{en ? "Save as CSV" : "CSV で保存"}</button>
        <button onClick={resetGap} style={{ background: "transparent", color: C.dim, border: `1px solid ${C.line}`, borderRadius: 8, padding: "5px 10px", fontSize: 11, cursor: "pointer", marginBottom: 12 }}>{en ? "Clear assessments" : "対応状況を消す"}</button>
        <span style={{ marginBottom: 12 }}><GovShare en={en} url={govLink("profile", { i: inds.join(","), m: mk.join(","), t: th === "ALL" ? "" : th, v: view === "exec" ? "exec" : "" })} note={en ? "The link carries the selections, not the assessments (those stay on this device)." : "リンクに入るのは選んだ条件だけ。対応状況はこの端末の中だけにある。"} /></span>
      </div>
      {!mk.length ? <div style={DGM_HINT}>{en ? "Pick at least one market." : "地域を1つ以上選ぶ。"}</div> : null}
      {view === "list" ? (
        <>
          {bars.length ? (
            <>
              <GV_H>{en ? "Coverage by area" : "領域ごとの充足度"}</GV_H>
              <GV_SUB>{en ? "Industry rules count under each of their themes." : "業界の規定は、付いているテーマごとに数える。"}</GV_SUB>
              <GvLegend en={en} items={[[C.teal, stL("done")], [C.gold, stL("part")], [C.wine, stL("todo")], [C.line, stL("")], [C.dim, stL("na")]]} />
              <div style={{ display: "grid", gridTemplateColumns: "minmax(110px,190px) minmax(0,1fr) 44px", gap: "4px 8px", alignItems: "center", marginBottom: 6 }}>
                {bars.map(([label, list]) => <React.Fragment key={label}><button onClick={() => pickFocus(label, null)} title={en ? "List the rules in this area" : "この領域の規定を一覧で見る"} style={{ fontSize: 11.5, color: focus && focus.a === label ? C.gold : C.muted, background: "transparent", border: "none", padding: 0, textAlign: "left", cursor: "pointer" }}>{label}<span style={{ color: C.dim }}>（{list.length}）</span></button><Bar list={list} label={label} /><div style={{ fontSize: 11.5, color: C.text, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{pct(list) == null ? "-" : pct(list) + "%"}</div></React.Fragment>)}
              </div>
            </>
          ) : null}
          <div ref={listTop} style={{ scrollMarginTop: 70 }} />
          {focus ? (
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 8, padding: "5px 10px", margin: "8px 0", fontSize: 11.5, color: C.text }}>
              <span>{en ? "Showing: " : "絞り込み中："}<b>{focus.a}</b>{focus.st != null ? `・${stL(focus.st)}` : ""}（{items.filter((it) => inFocus(it.k)).length}{en ? "" : "件"}）</span>
              <button onClick={() => setFocus(null)} style={{ fontSize: 11, padding: "1px 9px", borderRadius: 99, border: `1px solid ${C.line}`, background: "transparent", color: C.muted, cursor: "pointer" }}>{en ? "Clear ×" : "解除 ×"}</button>
            </div>
          ) : null}
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", margin: "8px 0" }}>
            {[["all", en ? "All" : "すべて"], ["unrated", en ? "Not assessed" : "未評価"], ["gap", en ? "Not done / partly" : "未対応・一部"], ["noev", en ? "'Done' without evidence" : "根拠未記入"]].map(([k, lb]) => <Chip key={k} on={only === k} onClick={() => setOnly(k)}>{lb}</Chip>)}
          </div>
          {base.length ? <><GV_H>{en ? "Cross-industry rules to check first" : "まず確かめる横断ルール"}</GV_H>{base.filter((x) => shown("r:" + x.id)).map((x) => <Row key={x.id} k={"r:" + x.id} title={L(x.name)} meta={`${regL(x.region)}・${kindL(x.kind)}・${L(govStage(x))}`} body={cut(L(x.status))} unc={govHasUnc(x)} />)}</> : null}
          {regs.length ? <><GV_H>{en ? `Laws and guidelines in the markets you picked (${regs.length})` : `選んだ地域の規制・指針（${regs.length}件）`}</GV_H>{regs.filter((x) => shown("r:" + x.id)).map((x) => <Row key={x.id} k={"r:" + x.id} title={L(x.name)} meta={`${regL(x.region)}・${kindL(x.kind)}・${L(govStage(x))}`} body={cut(L(x.status))} unc={govHasUnc(x)} />)}</> : null}
          {sel.length ? <><GV_H>{en ? `Industry rules (${ir.length})` : `業界の規定（${ir.length}件）`}</GV_H>{ir.filter(({ d, r }) => shown("i:" + d.key + ":" + r.name[0])).map(({ d, r }) => <Row key={d.key + r.name[0]} k={"i:" + d.key + ":" + r.name[0]} title={L(r.name)} meta={`${indL(d)}・${r.os ? (en ? "overseas" : "海外") : (en ? "Japan" : "国内")}・${kindL(r.kind)}`} body={cut(L((r.ai || [])[0] || ""), 180)} unc={govHasUnc(r)} app={govIsApp(r)} />)}</> : <div style={DGM_HINT}>{en ? "Pick an industry to add its rules and watch points." : "業界を選ぶと、業界の規定と気を付けることが加わる。"}</div>}
          {dl.length ? <><GV_H>{en ? `Deadlines still ahead (${dl.length})` : `これからの期限（${dl.length}件）`}</GV_H>{dl.map((u, i) => <Row key={i} title={`${u.d}　${L(u.x.short || u.x.name)}`} meta={regL(u.x.region)} body={L(u.ev)} />)}</> : null}
          {watch.length ? <><GV_H>{en ? "Watch points" : "気を付けること"}</GV_H>{watch.map(({ d, w }, i) => <Row key={i} title={indL(d)} body={L(w)} unc={GOV_UNCONF.test(L(w))} />)}</> : null}
        </>
      ) : (
        <div className="gov-print" style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 10, padding: "14px 16px" }}>
          <div className="gov-noprint" style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}><button onClick={printExec} style={{ background: C.teal, color: C.bg, border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 800, cursor: "pointer" }}>{en ? "Print / save as PDF" : "印刷・PDFで保存"}</button></div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.text }}>{en ? "AI governance: where we stand (for executives)" : "AIガバナンス 現状の要点（経営層向け）"}</div>
          <div style={{ fontSize: 11, color: C.dim, margin: "2px 0 8px" }}>{(en ? "Industries: " : "業界：") + (sel.map(indL).join("・") || "-")}　{(en ? "Markets: " : "地域：") + mk.map(regL).join("・")}　{(en ? "Check date " : "確認日 ") + GOVREG_ASOF}　{(en ? "Made " : "作成日 ") + today}</div>
          <div style={{ fontSize: 11, color: C.wineInk, marginBottom: 10 }}>{en ? "Self-assessment, not audited. A learning summary, not legal advice — confirm at source." : "自己評価・未監査。学習用の整理で法的助言ではない。原典で確かめること。"}</div>
          {upcoming12.length ? (
            <div className="gov-noprint" style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.text }}>{en ? "The next 12 months at a glance" : "これから12か月（一目で）"}</div>
              <div className="gh-figscroll"><GovYearStrip en={en} today={today} list={upcoming12.map((u) => ({ d: u.d, label: L(u.x.short || u.x.name), ev: L(u.ev), col: GV_COL[govBind(u.x.kind)] }))} /></div>
            </div>
          ) : null}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? `1. Deadlines in the next 12 months (${upcoming12.length})` : `1. これから12か月の期限（${upcoming12.length}件）`}</div>
              {upcoming12.length ? upcoming12.map((u, i) => <div key={i} style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6 }}><b style={{ color: C.text }}>{u.d}</b>　{L(u.x.short || u.x.name)}：{L(u.ev)}</div>) : <div style={{ fontSize: 11.5, color: C.dim }}>{en ? "None in the markets picked." : "選んだ地域にはない。"}</div>}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? `2. Binding laws in your markets (${binding.length})` : `2. 選んだ地域の拘束力のある法令（${binding.length}件）`}</div>
              {binding.map((it) => <div key={it.k} style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6 }}><b style={{ color: C.text }}>{L(it.x.short || it.x.name)}</b>（{regL(it.x.region)}・{stL(G(it.k).st)}）{it.x.penalty ? <span>　{en ? "Penalties: " : "罰則："}{cut(L(it.x.penalty), 90)}</span> : null}</div>)}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? "3. Where we stand" : "3. 対応の状況"}</div>
              <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.7 }}>{en ? `Rules: ${items.length}; assessed ${items.length - cnt("")}; done ${cnt("done")}; partly ${cnt("part")}; not done ${cnt("todo")}; not applicable ${cnt("na")}. Coverage ${total == null ? "-" : total + "%"}. 'Done' without evidence: ${items.filter((it) => noEv(it.k)).length}.` : `規定 ${items.length}件／評価済み ${items.length - cnt("")}件：対応済 ${cnt("done")}・一部 ${cnt("part")}・未対応 ${cnt("todo")}・対象外 ${cnt("na")}。充足度 ${total == null ? "-" : total + "%"}。根拠未記入の「対応済」${items.filter((it) => noEv(it.k)).length}件。`}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.text, margin: "6px 0 2px" }}>{en ? "Main gaps (binding first)" : "主な未対応・一部（拘束力のあるものから）"}</div>
              {gaps.length ? gaps.slice(0, 8).map((it) => <div key={it.k} style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6 }}>・{shortOf(it)}（{stL(G(it.k).st)}{G(it.k).ow ? (en ? ", owner " : "・担当 ") + G(it.k).ow : ""}{G(it.k).due ? (en ? ", due " : "・期限 ") + G(it.k).due : ""}）</div>) : <div style={{ fontSize: 11.5, color: C.dim }}>{en ? "No rule is marked not done or partly yet." : "未対応・一部の規定はまだない（または未評価）。"}</div>}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>{en ? "4. Decisions to make (what, who, by when)" : "4. 決めるべき事項（何を・誰が・いつまでに）"}</div>
              {dec.map((d, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 90px 120px 22px", gap: 4, marginBottom: 4 }}>
                  <input style={inp} defaultValue={d.t} placeholder={en ? "Decision" : "事項"} onBlur={(e) => setDec(dec.map((x, j) => (j === i ? { ...x, t: e.target.value } : x)))} />
                  <input style={inp} defaultValue={d.who} placeholder={en ? "Who" : "責任者"} onBlur={(e) => setDec(dec.map((x, j) => (j === i ? { ...x, who: e.target.value } : x)))} />
                  <input type="date" style={inp} defaultValue={d.due} onChange={(e) => setDec(dec.map((x, j) => (j === i ? { ...x, due: e.target.value } : x)))} />
                  <button className="gov-noprint" onClick={() => setDec(dec.filter((_, j) => j !== i))} style={{ background: "transparent", border: "none", color: C.dim, cursor: "pointer" }}>×</button>
                </div>
              ))}
              <div className="gov-noprint" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button onClick={() => setDec([...dec, { t: "", who: "", due: "" }])} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 99, border: `1px solid ${C.line}`, background: "transparent", color: C.text, cursor: "pointer" }}>{en ? "+ Add" : "＋ 追加"}</button>
                <button onClick={() => setDec([...dec, ...(gaps.some((it) => it.bind) ? gaps.filter((it) => it.bind) : gaps).slice(0, 3).map((it) => ({ t: en ? `Decide the approach and owner for ${shortOf(it)}` : `「${shortOf(it)}」への対応方針と責任者を決める`, who: G(it.k).ow || "", due: G(it.k).due || "" }))])} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 99, border: `1px solid ${C.line}`, background: "transparent", color: C.text, cursor: "pointer" }}>{en ? "Suggest from the main gaps" : "主な未対応から候補を入れる"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <GovToSales en={en} onTab={onTab} />
    </div>
  );
}
function GovDojo({ onTab } = {}) {
  const lang = useLang();
  const en = lang === "en";
  const [deep] = useState(() => govDeep());
  const [mode, setMode] = useState(deep && deep.mode ? deep.mode : "home");
  useEffect(() => { if (deep) { try { window.history.replaceState(null, "", "#megatech/govdojo"); } catch (e) {} } }, []);
  const __opBack = useLocalHistory([[mode, setMode]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  const [focusInc, setFocusInc] = useState(() => (deep && deep.mode === "incidents" && deep.q.id ? { id: deep.q.id, n: 1 } : null));
  const openIncident = (id) => { setFocusInc({ id, n: Date.now() }); setMode("incidents"); };
  // 画面の間の移動（ユースケースから判定演習・業界・実務キットへ）。上の画面切替を押したら消す
  const [nav, setNav] = useState(null);
  // 移った先が画面の外に残らないよう、道場の画面切替の位置まで送る（ページの先頭だとタブ一覧だけが見える）
  const navEl = useRef(null);
  const go = (m, o) => { setNav({ m, ...(o || {}), n: Date.now() }); setMode(m); setTimeout(() => { try { const el = navEl.current; window.scrollTo({ top: el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 60) : 0, behavior: "smooth" }); } catch (e) {} }, 30); };
  const navOf = (m) => (nav && nav.m === m ? nav : null);
  const modes = [["home", ["学習の順路", "Learning path"]], ["agent", ["エージェント・セキュリティ", "Agent security"]], ["usecase", ["ユースケースから引く", "By use case"]], ["diagrams", ["図解", "Diagrams"]], ["incidents", ["インシデント事例", "Incidents"]], ["quiz", ["判定演習", "Drills"]], ["scenario", ["シナリオ", "Scenarios"]], ["workshop", ["講師用ワークショップ", "Workshop (instructor)"]], ["risk", ["リスク評価実務", "Risk practice"]], ["regmap", ["規制マップ", "Regulation map"]], ["industry", ["業界別チェック", "Industry checks"]], ["profile", ["自社チェック表", "My checklist"]], ["templates", ["ひな形", "Templates"]], ["lowcode", ["ローコード統制", "Low-code governance"]], ["kit", ["実務キット", "Practice kits"]], ["fresh", ["鮮度・要再確認", "Freshness & re-check"]], ["taxonomy", ["論点体系", "Issue taxonomy"]], ["exam", ["模試", "Mock exam"]]];
  const modeName = (k) => { const m = modes.find((x) => x[0] === k); return m ? m[1][en ? 1 : 0] : k; };
  return (
    <div>
      <SectionTitle jp="AIセキュリティ・ガバナンス道場 — 読むだけでなく、判断を訓練する" en="AI Security & Governance Dojo — train judgment, not just reading" />
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.7, background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 8, padding: "8px 12px", marginBottom: 12 }}>
        {en ? "Scope: AI-specific security and governance (AI use policy, risk tiering, SoA and vendor review, LLM and agent threats, AI incidents). General IT security that AI sits on — EDR, SWG, CASB, ZTNA, SASE, static IPs, SIEM, DLP, ISMS — is in the IT Security Foundations tab next to this one."
            : "対象：AI固有のセキュリティ・ガバナンス（AI利用規程・リスク階層化・SoA と第三者審査・LLM とエージェントの脅威・AIインシデント）。AIが乗る広義のITセキュリティ（EDR・SWG・CASB・ZTNA・SASE・固定IP・SIEM・DLP・ISMS など）は、隣の「ITセキュリティ基盤」タブにまとめています。"}
      </div>
      <style>{SP_CSS}</style>
      <nav ref={navEl} className="gov-nav" aria-label={en ? "Screens in this dojo" : "道場の画面"}>
        {GOV_NAV_GROUPS.map(([g, ks]) => (
          <React.Fragment key={g[0]}>
            <span>{en ? g[1] : g[0]}</span>
            <div>
              {ks.filter((k) => k !== "templates" || (GOVTPL && GOVTPL.list.length)).map((k) => (
                <button key={k} className="gh-btn" aria-pressed={mode === k} onClick={() => { setNav(null); setMode(k); }} style={{ padding: "6px 11px", fontSize: 12.5, ...(mode === k ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : {}) }}>{modeName(k)}</button>
              ))}
            </div>
          </React.Fragment>
        ))}
      </nav>
      {mode === "home" && <><SecPath en={en} go={go} onTab={onTab} modeName={modeName} /><GovOverview en={en} onMode={(k) => { setNav(null); setMode(k); }} /></>}
      {mode === "agent" && <AgentSec key={(navOf("agent") || {}).n || 0} en={en} p0={navOf("agent") ? navOf("agent").p : null} d0={deep && deep.mode === "agent" ? deep.q.p : null} go={go} onIncident={openIncident} />}
      {mode === "diagrams" && <GovDiagrams en={en} onOpen={openIncident} />}
      {mode === "incidents" && <GovIncidents en={en} focus={focusInc} />}
      {mode === "usecase" && <GovUseCase en={en} go={go} onIncident={openIncident} onTab={onTab} deep={deep && deep.mode === "usecase" ? deep.q : null} />}
      {mode === "quiz" && <GovQuiz en={en} preset={navOf("quiz") ? navOf("quiz").preset : null} />}
      {mode === "scenario" && <GovScenarios key={(navOf("scenario") || {}).n || 0} en={en} theme0={navOf("scenario") ? navOf("scenario").f : null} />}
      {mode === "workshop" && <GovWorkshop en={en} go={go} />}
      {mode === "risk" && <GovRiskPractice en={en} />}
      {mode === "regmap" && <GovRegMap en={en} deep={deep && deep.mode === "regmap" ? deep.q : null} />}
      {mode === "industry" && <GovIndustry en={en} onMode={setMode} onTab={onTab} deep={navOf("industry") ? { k: navOf("industry").k } : deep && deep.mode === "industry" ? deep.q : null} />}
      {mode === "profile" && <GovProfile en={en} onTab={onTab} init={deep && deep.mode === "profile" ? { inds: deep.q.i ? deep.q.i.split(",").filter((k) => GOVIND.some((d) => d.key === k)) : [], mk: deep.q.m ? deep.q.m.split(",").filter((r) => GOVREG_ORDER.includes(r)) : ["日本"], th: deep.q.t || "ALL", view: deep.q.v === "exec" ? "exec" : "list" } : null} />}
      {mode === "templates" && <GovTemplates en={en} onTab={onTab} deep={navOf("templates") ? { t: navOf("templates").t } : deep && deep.mode === "templates" ? deep.q : null} />}
      {mode === "lowcode" && <GovLowCode en={en} />}
      {mode === "kit" && <GovKit en={en} tab0={navOf("kit") ? navOf("kit").tab : null} />}
      {mode === "fresh" && <GovFresh en={en} />}
      {mode === "taxonomy" && <GovTaxonomy en={en} />}
      {mode === "exam" && <GovExam en={en} />}
    </div>
  );
}

// ============ AI出力品質（調査レポート「生成AIアウトプットの品質リスク」） ============
// レポートは図解・タブ・スライダーのスクリプトを含む単一HTML（public/ai-output-quality.html・約0.3MB）。
// 本体や TechHub の別ファイルには埋め込まず、タブを開いたときに別ファイルとして読み込み（novaHubHtml）、Blob URL 化して iframe に表示する。
// 出典などの外部リンクは iframe の中ではなく新しいタブで開く（多くのサイトは埋め込み表示を拒否するため）。
function TabAiQuality() {
  const lang = useLang();
  const en = lang === "en";
  const ref = useRef(null);
  const [st, setSt] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    let alive = true, url = null;
    setSt("loading");
    const linkFix =
      "<script>document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^=\"http\"]');" +
      "if(a){a.target='_blank';a.rel='noopener noreferrer';}},true);<" + "/script>";
    novaHubHtml("ai-output-quality.html").then((src) => {
      if (!alive) return;
      const html = src.includes("</body>") ? src.replace("</body>", linkFix + "</body>") : src + linkFix;
      url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
      iframe.src = url;
      setSt("ok");
    }).catch(() => { if (alive) setSt("fail"); });
    return () => { alive = false; if (url) URL.revokeObjectURL(url); };
  }, [attempt]);
  return (
    <div>
      <SectionTitle jp="AI出力品質 — 生成AIアウトプットの品質リスク" en="AI Output Quality — quality risks in generative AI output" />
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, marginBottom: 12 }}>
        {en
          ? "Research report (Japanese): what makes people read output as machine-made, where it comes from, and what firms should manage."
          : "人が「AIっぽい」と感じる手がかりを、領域・原因・時間変化・事例・規制で整理し、企業が管理すべき対象まで落とし込んだ調査レポート。"}
      </div>
      {st !== "ok" ? <NovaHubStatus state={st} file="ai-output-quality.html" name={en ? "the report" : "レポート"} onRetry={() => setAttempt((n) => n + 1)} /> : null}
      <iframe
        ref={ref}
        title={en ? "AI Output Quality report" : "生成AIアウトプットの品質リスク"}
        style={{ width: "100%", height: "calc(100vh - 160px)", minHeight: 560, border: `1px solid ${C.line}`, borderRadius: 10, background: "#fff", display: st === "ok" ? "block" : "none" }}
      />
    </div>
  );
}

const STORE_KEY = "gafa_hub_v1";

// ---------- TechHub 横断検索（タブ・用語・定量データ・規制・業界・事例・ユースケース・ひな形・企業・問題） ----------
const THS_KIND = { tab: ["タブ", "Tab"], lex: ["用語", "Term"], dev: ["開発の用語", "Dev term"], fb: ["定量データ", "Figure"], reg: ["規制・指針", "Regulation"], ind: ["業界", "Industry"], rule: ["業界の規定", "Industry rule"], inc: ["事例", "Incident"], uc: ["ユースケース", "Use case"], as: ["エージェントの考え方", "Agent principle"], tpl: ["ひな形", "Template"], co: ["企業", "Company"], aidd: ["AI駆動開発の資料", "AI-dev document"], quiz: ["問題", "Questions"] };
const THS_ORDER = ["tab", "uc", "as", "tpl", "reg", "ind", "lex", "dev", "inc", "fb", "rule", "co", "aidd", "quiz"];
function thsTabFromHash() {
  try { const m = (window.location.hash || "").replace(/^#\/?/, "").match(/^megatech\/([a-z0-9_]+)(?:[/?]|$)/); return m && TABS.some((x) => x.id === m[1]) ? m[1] : null; } catch (e) { return null; }
}
function TechHubSearch({ lang, setTab, setJump, narrow }) {
  const en = lang === "en";
  const L = (x) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const inp = useRef(null);
  const goHash = (h) => { try { window.location.hash = h; } catch (e) {} };
  const index = useMemo(() => {
    const out = [];
    const add = (k, label, sub, extra, act) => out.push({ k, label, sub, act, nl: normalizeSearch(label), hay: normalizeSearch([label, sub, extra].filter(Boolean).join(" ")) });
    TABS.forEach((tb) => add("tab", t(lang, tb.k), "", [t("ja", tb.k), t("en", tb.k), tb.id].join(" "), () => setTab(tb.id)));
    ((typeof GOVUC !== "undefined" && GOVUC && GOVUC.list) || []).forEach((u) => add("uc", L(u.name), L(u.ex), [u.name.join(" "), u.ex.join(" ")].join(" "), () => goHash("#megatech/govdojo/usecase?u=" + u.key)));
    AGENTSEC.principles.forEach((x) => add("as", L(x.t), L(x.one), [x.t.join(" "), x.one.join(" "), x.trap.map((w) => w.join(" ")).join(" "), x.why.map((w) => w.t.join(" ")).join(" ")].join(" "), () => goHash("#megatech/govdojo/agent?p=" + x.id)));
    ((typeof GOVTPL !== "undefined" && GOVTPL && GOVTPL.list) || []).forEach((x) => add("tpl", L(x.name), L(x.purpose), x.name.join(" "), () => goHash("#megatech/govdojo/templates?t=" + x.id)));
    GOVREG_ITEMS.forEach((x) => add("reg", L(x.short || x.name), L(GOVREG_RL[x.region] || [x.region, x.region]), [x.name.join(" "), (x.short || []).join(" "), x.id].join(" "), () => goHash("#megatech/govdojo/regmap?id=" + encodeURIComponent(x.id))));
    GOVIND.forEach((d) => {
      add("ind", L([d.ind, d.ind_en]), en ? `${d.regs.length} rules` : `規定${d.regs.length}件`, [d.ind, d.ind_en, d.key].join(" "), () => goHash("#megatech/govdojo/industry?k=" + d.key));
      d.regs.forEach((r) => add("rule", L(r.name).replace(/（[^）]{12,}）/, ""), L([d.ind, d.ind_en]), r.name.join(" "), () => goHash("#megatech/govdojo/industry?k=" + d.key)));
    });
    LEXICON.forEach((g) => add("lex", en ? (g.en || g.t) : g.t, String(en ? (g.dEn || g.d || "") : (g.d || "")).slice(0, 70), [g.t, g.en].filter(Boolean).join(" "), () => setJump({ tab: "lexicon", lexTerm: g.t })));
    GOVDOJO_INCIDENTS.forEach((x) => add("inc", L(x.t), x.date + (x.org ? " ・ " + L(x.org) : ""), x.t.join(" "), () => goHash("#megatech/govdojo/incidents?id=" + x.id)));
    MEGATECH_FACTBOOK.forEach((it) => add("fb", en ? (it.hEn || it.h) : it.h, en ? (it.vEn || it.v) : it.v, [it.h, it.hEn, it.src].filter(Boolean).join(" "), () => setJump({ tab: "factbook", fbq: it.h })));
    COMPANIES.forEach((c) => add("co", c.name, c.org || "", c.prod || "", () => setTab("companies")));
    DEVBASICS.terms.forEach((t) => add("dev", en ? t.en : t.t, (en && t.oneEn) || t.one, [t.t, t.en, t.id, t.one].join(" "), () => setJump({ tab: "devbasics", dbId: t.id })));
    AIDD_LIB.items.forEach((d) => add("aidd", (en && d.titleEn) || d.title, (en && d.pubEn) || d.pub, [d.title, d.titleEn, d.pub, d.pubEn, d.id].filter(Boolean).join(" "), () => setJump({ tab: "aidd", aiddId: d.id })));
    return out;
  }, [lang]);
  const parts = q.trim().split(/[\s　]+/).map(normalizeSearch).filter(Boolean);
  const res = useMemo(() => {
    if (!parts.length) return [];
    const hits = index.filter((x) => parts.every((p) => x.hay.includes(p)))
      .map((x) => ({ ...x, s: x.nl.startsWith(parts[0]) ? 0 : x.nl.includes(parts[0]) ? 1 : 2 }))
      .sort((a, b) => a.s - b.s || THS_ORDER.indexOf(a.k) - THS_ORDER.indexOf(b.k));
    const per = {}; const out = [];
    hits.forEach((x) => { per[x.k] = (per[x.k] || 0) + 1; if (per[x.k] <= 6 && out.length < 36) out.push(x); });
    out.push({ k: "quiz", label: en ? `Drill Tech Dojo questions on “${q.trim()}”` : `技術道場の問題を「${q.trim()}」で絞って解く`, sub: "", act: () => setJump({ tab: "dojo", dojoView: "mcq", quizQuery: q.trim() }) });
    return out;
  }, [q, index]);
  const total = useMemo(() => (parts.length ? index.filter((x) => parts.every((p) => x.hay.includes(p))).length : 0), [q, index]);
  useEffect(() => { setHi(0); }, [q]);
  // 「/」で検索窓へ
  useEffect(() => {
    const f = (e) => { const tg = (e.target && e.target.tagName) || ""; if (e.key === "/" && tg !== "INPUT" && tg !== "TEXTAREA" && tg !== "SELECT") { e.preventDefault(); inp.current && inp.current.focus(); } };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);
  const run = (x) => { if (!x) return; setOpen(false); setQ(""); try { inp.current && inp.current.blur(); } catch (e) {} x.act(); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} };
  return (
    <div style={{ position: "relative", flex: narrow ? "1 1 100%" : "1 1 240px", maxWidth: narrow ? "none" : 360, marginLeft: narrow ? 0 : "auto" }}>
      <input ref={inp} type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 160)}
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setHi(Math.min(res.length - 1, hi + 1)); } else if (e.key === "ArrowUp") { e.preventDefault(); setHi(Math.max(0, hi - 1)); } else if (e.key === "Enter") { e.preventDefault(); run(res[hi]); } else if (e.key === "Escape") { setOpen(false); e.currentTarget.blur(); } }}
        placeholder={en ? "Search TechHub — terms, rules, incidents, figures… ( / )" : "TechHubを検索 — 用語・規制・事例・データ…（ / ）"} aria-label={en ? "Search TechHub" : "TechHubを検索"} role="combobox" aria-expanded={open && res.length > 0} aria-controls="ths-list"
        className="gh-input" style={{ width: "100%", boxSizing: "border-box", fontSize: 12.5, padding: "6px 10px" }} />
      {open && parts.length ? (
        <div id="ths-list" role="listbox" style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, minWidth: narrow ? 0 : 340, zIndex: 60, background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 10, boxShadow: "0 10px 28px rgba(0,0,0,.5)", maxHeight: "60vh", overflowY: "auto", padding: 4 }}>
          <div style={{ fontSize: 10.5, color: C.dim, padding: "3px 8px" }}>{en ? `${total} matches${total > res.length - 1 ? " (top shown)" : ""} · ↑↓ to move, Enter to open` : `${total}件${total > res.length - 1 ? "（上位を表示）" : ""}・↑↓で選び Enter で開く`}</div>
          {res.map((x, i) => (
            <button key={i} role="option" aria-selected={i === hi} onMouseDown={(e) => e.preventDefault()} onClick={() => run(x)} onMouseEnter={() => setHi(i)}
              style={{ display: "flex", gap: 8, alignItems: "baseline", width: "100%", textAlign: "left", background: i === hi ? C.surface : "transparent", border: "none", borderRadius: 7, padding: "6px 8px", cursor: "pointer", color: C.text }}>
              <span style={{ flex: "0 0 auto", fontSize: 10, fontWeight: 800, color: x.k === "quiz" ? C.teal : C.gold, border: `1px solid ${C.line}`, borderRadius: 99, padding: "0 7px" }}>{L(THS_KIND[x.k])}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>{x.label}</span>
                {x.sub ? <span style={{ display: "block", fontSize: 11, color: C.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.sub}</span> : null}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function GafaHub() {
  const [tab, _setTab] = useState(() => (govDeep() ? "govdojo" : thsTabFromHash() || "strategy"));
  const [resetKey, setResetKey] = useState(0); // 「↑トップへ」で現在タブを再マウント→初期化（道場以外）
  // 開いている画面に道場の共有リンクを貼ったとき：道場のタブへ移り、道場を開き直してリンクの位置を読む
  useEffect(() => {
    const f = () => {
      if (govDeep() && govDeep().mode) { _setTab("govdojo"); setResetKey((n) => n + 1); return; }
      const id = thsTabFromHash(); if (id) _setTab((cur) => (cur === id ? cur : id));
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  // 今のタブをアドレスに書く（#megatech/<タブ>）。共有・ブックマーク・再読み込みで同じタブを開ける
  useEffect(() => {
    try { const want = "#megatech/" + tab; const cur = window.location.hash || ""; if (cur !== want && !(tab === "govdojo" && /^#megatech\/govdojo[/?]/.test(cur))) window.history.replaceState(null, "", want); } catch (e) {}
  }, [tab]);
  // 1つ前の画面に戻る（閲覧履歴。setTab 経由のタブ遷移を自動記録）
  const [tabHist, setTabHist] = useState([]);
  const setTab = (k) => { if (k !== tab) setTabHist((h) => [...h, tab]); _setTab(k); };
  // 子(道場/企業→さらに深いクイズ/CloudDojo等)の操作履歴を優先し、無ければタブ履歴を戻る
  const hubBack = useHubBack();
  const goBackTab = () => {
    if (hubBack.ctx.goBack()) { if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (!tabHist.length) return;
    const prev = tabHist[tabHist.length - 1]; setTabHist(tabHist.slice(0, -1)); _setTab(prev);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // タブ一覧：狭い画面では最初たたみ、選んだらたたむ。開閉の選択と最近のタブは端末に保存
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth < 760);
  const [navOpen, setNavOpen] = useState(null); // null は画面幅に任せる
  const [recent, setRecent] = useState([]);
  const [navLoaded, setNavLoaded] = useState(false);
  const navBar = useRef(null);
  useEffect(() => { const f = () => setNarrow(window.innerWidth < 760); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  useEffect(() => {
    (async () => {
      try { const r = await window.storage.get("techhub_nav_v1"); if (r && r.value) { const v = JSON.parse(r.value); if (Array.isArray(v.recent)) setRecent(v.recent); if (typeof v.open === "boolean" && !(typeof window !== "undefined" && window.innerWidth < 760)) setNavOpen(v.open); } } catch (e) {}
      setNavLoaded(true);
    })();
  }, []);
  useEffect(() => { setRecent((r) => [tab, ...r.filter((x) => x !== tab)].slice(0, 8)); }, [tab]);
  useEffect(() => { if (navLoaded) { try { window.storage.set("techhub_nav_v1", JSON.stringify({ recent, open: navOpen })); } catch (e) {} } }, [recent, navOpen, navLoaded]);
  const [lang, setLang] = useState(() => (typeof window !== "undefined" && window.__novaLang) || "ja"); // ポータルの言語で開く
  useEffect(() => { aiSetLang(lang); }, [lang]); // AI講評の窓もこの言語で出す
  const [radarCur, setRadarCur] = useState(() => COMP.map(() => 0)); // 9つの能力の自己評価（0＝未評価）
  const oldRadarRef = useRef(null); // 以前の6軸の自己評価。別トラック用に消さずに持ち回る
  const [jump, setJumpState] = useState(null);
  // ジャンプ発行: 対象タブへ切り替えつつ、絞り込み指示(jump)を配布。nonceで同一指示の再発火も検知可能に。
  const setJump = (j) => {
    if (j && j.tab) setTab(j.tab);
    setJumpState(j ? { ...j, nonce: Date.now() } : null);
  };
  // ポータルの検索から来たとき：#megatech/lexicon?lex=… / #megatech/factbook?fbq=… で該当の項目を開く。
  // タブ名を URL に書き戻す処理が先に動いて ?lex= を消すため、最初の描画の時点の URL を控えておく
  const initHashRef = useRef(typeof window !== "undefined" ? window.location.hash : "");
  useEffect(() => {
    let first = true;
    const f = () => {
      try {
        const h = first ? initHashRef.current : window.location.hash;
        first = false;
        const m = (h || "").match(/^#megatech\/(lexicon|factbook)\?(lex|fbq)=([^&]+)/);
        if (!m) return;
        const v = decodeURIComponent(m[3]);
        setJump(m[2] === "lex" ? { tab: "lexicon", lexTerm: v } : { tab: "factbook", fbq: v });
        window.history.replaceState(null, "", "#megatech/" + m[1]);
      } catch (e) {}
    };
    f();
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(CLOUD_STORE_KEY);
        if (r && r.value) {
          const v = JSON.parse(r.value);
          if (Array.isArray(v.comp) && v.comp.length === COMP.length) setRadarCur(v.comp);
          if (Array.isArray(v.radar)) oldRadarRef.current = v.radar;
          if (v.lang === "en" || v.lang === "ja") setLang(v.lang);
        }
      } catch (e) { /* 初回はキーが無いだけなので無視 */ }
    })();
  }, []);

  const persist = async (next) => {
    try { await window.storage.set(CLOUD_STORE_KEY, JSON.stringify(next)); } catch (e) { console.error("storage save failed", e); }
  };
  const changeRadar = (i, v) => {
    const r = [...radarCur]; r[i] = v;
    setRadarCur(r);
    persist({ ...(oldRadarRef.current ? { radar: oldRadarRef.current } : {}), comp: r, lang });
  };
  const changeLang = (l) => { setLang(l); persist({ ...(oldRadarRef.current ? { radar: oldRadarRef.current } : {}), comp: radarCur, lang: l }); };

  return (
    <LangContext.Provider value={lang}>
    <JumpContext.Provider value={{ jump, setJump }}>
    <div className="gh-root">
      {/* 1つ前の操作画面に戻る（子の深い操作履歴 or タブ履歴がある時に表示。bottom:104） */}
      {(tabHist.length > 0 || hubBack.anyChildCanBack) && (
        <button onClick={goBackTab} aria-label="Back"
          style={{ position: "fixed", right: 16, bottom: 104, zIndex: 45, border: "1.5px solid #1a3a5c", cursor: "pointer", borderRadius: 22, padding: "9px 15px", background: "#fff", color: "#1a3a5c", fontSize: 12.5, fontWeight: 700, boxShadow: "0 4px 14px rgba(0,0,0,.20)" }}>
          {lang === "en" ? "← Back" : "← 戻る"}
        </button>
      )}
      {/* トップへ: 現在のモード（クイズ/図面道場等）のトップ画面へ戻し、ページ先頭へスクロール。bottom:60 */}
      <button
        onClick={() => { setJump({ topReset: true }); setResetKey((k) => k + 1); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); }}
        aria-label="Back to top"
        style={{ position: "fixed", right: 16, bottom: 60, zIndex: 45, border: "none", cursor: "pointer", borderRadius: 22, padding: "10px 15px", background: "#1a3a5c", color: "#fff", fontSize: 12.5, fontWeight: 700, boxShadow: "0 4px 14px rgba(0,0,0,.28)" }}>
        {lang === "en" ? "↑ Top" : "↑ トップへ"}
      </button>
      <style>{GLOBAL_CSS}</style>
      <div className="gh-maxw" style={{ maxWidth: 1080, margin: "0 auto", padding: "28px 18px 60px" }}>
        <header style={{ marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: C.gold, letterSpacing: ".3em" }}>{t(lang, "track")}</div>
              <h1 className="gh-display gh-h1" style={{ fontSize: 30, margin: "6px 0 4px", fontWeight: 700 }}>
                Tech<span style={{ color: C.wineInk }}>Hub</span>
              </h1>
              <div style={{ fontSize: 12.5, color: C.muted }}>{t(lang, "tagline")}</div>
            </div>
            <div style={{ display: "inline-flex", border: `1px solid ${C.line}`, borderRadius: 999, overflow: "hidden", flexShrink: 0, background: C.surface }}>
              <button onClick={() => changeLang("ja")}
                      style={{ border: "none", cursor: "pointer", padding: "7px 14px", fontSize: 12.5, fontWeight: 700, background: lang === "ja" ? C.text : "transparent", color: lang === "ja" ? C.bg : C.muted }}>日本語</button>
              <button onClick={() => changeLang("en")}
                      style={{ border: "none", cursor: "pointer", padding: "7px 14px", fontSize: 12.5, fontWeight: 700, background: lang === "en" ? C.text : "transparent", color: lang === "en" ? C.bg : C.muted }}>EN</button>
            </div>
          </div>
          <div style={{ height: 2, background: `linear-gradient(90deg,${C.wine},${C.gold},transparent)`, marginTop: 14 }} />
        </header>

        {(() => {
          const NAV_G = [
            { g: ["基礎", "CORE"], col: C.gold, ids: ["strategy", "issues", "consult", "aistack", "devbasics", "tacit", "factbook", "checkcore"] },
            { g: ["AX実務", "AX PRACTICE"], col: C.teal, ids: ["value", "assess", "toolbox", "xform", "bpr", "gfirm", "slalom", "sglobal", "proposal", "salesdojo", "casework", "wdrill", "livedojo", "industry", "agentshelf", "agi", "checkax"] },
            { g: ["道場・リサーチ", "DOJO & RESEARCH"], col: C.wine, ids: ["dojo", "aidd", "architect", "archcase", "frontier", "govdojo", "itsec", "postmortem", "aiquality", "companies", "noteissues", "lexicon"] },
            { g: ["AIフォーサイト", "AI FORESIGHT"], col: C.fore, ids: ["fs_macro", "fs_market", "fs_client", "fs_craft", "fs_library", "fs_refresh", "fs_collection"] },
            { g: ["AIツール・エージェント", "AI TOOLS & AGENTS"], col: C.wineInk, ids: ["aitools", "aiagents", "airelated", "aisecurity"] },
          ];
          const curG = NAV_G.find((g) => g.ids.includes(tab)) || NAV_G[0];
          const curT = TABS.find((x) => x.id === tab);
          const open = navOpen == null ? !narrow : navOpen;
          const pick = (id) => { setTab(id); if (narrow) { setNavOpen(false); try { const el = navBar.current; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: "smooth" }); } catch (e) {} } };
          const rec = recent.filter((id) => id !== tab && TABS.some((x) => x.id === id)).slice(0, narrow ? 3 : 5);
          return (
            <>
              <div ref={navBar} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: open ? 12 : 18, background: C.surface, border: `1px solid ${C.line}`, borderLeft: `4px solid ${curG.col}`, borderRadius: 10, padding: "8px 10px" }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: curG.col, letterSpacing: 1.5 }}>{lang === "en" ? curG.g[1] : curG.g[0]}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: C.text, marginRight: 4 }}>{curT ? t(lang, curT.k) : ""}</span>
                <button className="gh-btn" onClick={() => setNavOpen(!open)} aria-expanded={open} aria-controls="techhub-tabs" style={{ fontSize: 12, padding: "5px 11px" }}>{open ? (lang === "en" ? "Hide tabs ▲" : "タブ一覧をたたむ ▲") : (lang === "en" ? `All tabs (${TABS.length}) ▼` : `タブ一覧（${TABS.length}） ▼`)}</button>
                {rec.length ? <span style={{ fontSize: 10.5, color: C.dim, marginLeft: 4 }}>{lang === "en" ? "Recent" : "最近"}</span> : null}
                {rec.map((id) => { const tb = TABS.find((x) => x.id === id); const g = NAV_G.find((x) => x.ids.includes(id)) || curG; return <button key={id} onClick={() => pick(id)} style={{ fontSize: 11.5, padding: "3px 10px", borderRadius: 99, border: `1px solid ${C.line}`, borderLeft: `3px solid ${g.col}`, background: "transparent", color: C.text, cursor: "pointer" }}>{t(lang, tb.k)}</button>; })}
                <TechHubSearch lang={lang} setTab={pick} setJump={setJump} narrow={narrow} />
                <GovShare en={lang === "en"} url={(typeof window !== "undefined" ? window.location.href.split("#")[0] : "") + "#megatech/" + tab} />
              </div>
              {open ? (
                <nav id="techhub-tabs" style={{ display: "flex", flexDirection: "column", gap: narrow ? 12 : 10, marginBottom: 22 }} aria-label="tabs">
                  {NAV_G.map((gr, gi) => (
                    <div key={gi} style={{ display: "flex", flexDirection: narrow ? "column" : "row", alignItems: narrow ? "flex-start" : "center", gap: narrow ? 6 : 12, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: gr.col, letterSpacing: 2, flexShrink: 0, width: narrow ? "auto" : 152, textAlign: narrow ? "left" : "right", opacity: 0.95 }}>{lang === "en" ? gr.g[1] : gr.g[0]}</span>
                      <div style={{ display: "flex", gap: narrow ? 6 : 8, flexWrap: "wrap", borderLeft: `2px solid ${gr.col}`, paddingLeft: narrow ? 8 : 12, flex: "1 1 0", minWidth: 0 }}>
                        {gr.ids.map((id) => { const tb = TABS.find((x) => x.id === id); return tb ? (
                          <button key={id} className="gh-btn" onClick={() => pick(id)} aria-current={tab === id ? "page" : undefined}
                                  style={{ ...(tab === id ? { borderColor: gr.col, background: gr.col, color: C.bg } : { color: C.muted }), fontWeight: 700, fontSize: narrow ? 12 : 13, ...(narrow ? { padding: "6px 10px", minHeight: 34 } : {}) }}>
                            {t(lang, tb.k)}
                          </button>
                        ) : null; })}
                      </div>
                    </div>
                  ))}
                </nav>
              ) : null}
              {open || !narrow ? <GuideStrip setTab={pick} /> : null}
            </>
          );
        })()}

        <HubBackCtx.Provider value={hubBack.ctx}>
        <FoldScope key={"fold-" + tab + "-" + resetKey} scope={tab}>
        {tab === "strategy" && <TabStrategy key={resetKey} radarCur={radarCur} onRadarChange={changeRadar} />}
        {tab === "issues" && <TabIssues key={resetKey} />}
        {tab === "consult" && <TabConsultMap key={resetKey} />}
        {tab === "aistack" && <TabAiStack key={resetKey} />}
        {tab === "tacit" && <TabTacit key={resetKey} />}
        {tab === "value" && <TabValueMap key={resetKey} />}
        {tab === "assess" && <TabAxAssess key={resetKey} />}
        {tab === "toolbox" && <TabToolbox key={resetKey} />}
        {tab === "xform" && <TabXform key={resetKey} />}
        {tab === "bpr" && <TabBpr key={resetKey} />}
        {tab === "gfirm" && <TabGFirm key={resetKey} />}
        {tab === "slalom" && <TabSlalom key={resetKey} />}
        {tab === "sglobal" && <TabSGlobal key={resetKey} />}
        {tab === "proposal" && <TabProposal key={resetKey} />}
        {tab === "salesdojo" && <TabSalesDojo key={resetKey} />}
        {tab === "casework" && <TabCaseWork key={resetKey} />}
        {tab === "wdrill" && <TabWDrill key={resetKey} />}
        {tab === "livedojo" && <LiveDealDojo key={resetKey} />}
        {tab === "agentshelf" && <TabAgentShelf key={resetKey} />}
        {tab === "industry" && <TabIndustry key={resetKey} />}
        {tab === "agi" && <TabAgi key={resetKey} />}
        {tab === "checkcore" && <TabCheckCore key={resetKey} />}
        {tab === "checkax" && <TabCheckAx key={resetKey} />}
        {tab === "factbook" && <TabFactbook key={resetKey} />}
        {tab === "dojo" && <TabDojo />}
        {tab === "architect" && <ArchAcademy key={resetKey} />}
        {tab === "archcase" && <TabArchCases key={resetKey} />}
        {tab === "frontier" && <TabFrontier key={resetKey} />}
        {tab === "govdojo" && <GovDojo key={resetKey} onTab={setTab} />}
        {tab === "itsec" && <TabItSec key={resetKey} />}
        {tab === "postmortem" && <TabPostmortem key={resetKey} />}
        {tab === "aiquality" && <TabAiQuality key={resetKey} />}
        {tab === "companies" && <TabCompanies key={resetKey} />}
        {tab === "lexicon" && <TabLexicon key={resetKey} />}
        {tab === "noteissues" && <TabNoteIssues key={resetKey} />}
        {tab === "aidd" && <TabAidd key={resetKey} />}
        {tab === "devbasics" && <TabDevBasics key={resetKey} />}
        {FS_VIEWS[tab] && <TabForesight key={resetKey + tab} view={tab} />}
        {tab === "aitools" && <TabAiTools key={resetKey} onTab={setTab} />}
        {tab === "aiagents" && <TabAiAgents key={resetKey} onTab={setTab} />}
        {tab === "airelated" && <TabAiRelated key={resetKey} onTab={setTab} />}
        {tab === "aisecurity" && <TabAiSecurity key={resetKey} onTab={setTab} />}
        </FoldScope>
        </HubBackCtx.Provider>
      </div>
    </div>
    </JumpContext.Provider>
    </LangContext.Provider>
  );
}
  // ポータルの目次タグ（タブ数）。ポータルの最初の描画で使うので、ビルドでは vite の lazy-hubs プラグインが計算して埋め込む。
  GafaHub.TAB_COUNT = TABS.length;
  // ポータルの横断検索に出す項目。結果は URL（#megatech/…）で開く。用語集・ファクトブックは ?lex= / ?fbq= で該当の項目を開く
  GafaHub.PORTAL_INDEX = (en) => {
    const lang = en ? "en" : "ja";
    const L = (x) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
    const out = [];
    const add = (label, sub, hash, extra) => out.push({ label, sub, hash, extra });
    TABS.forEach((tb) => add(t(lang, tb.k), en ? "TechHub tab" : "TechHub のタブ", "megatech/" + tb.id, [t("ja", tb.k), t("en", tb.k)].join(" ")));
    ((typeof GOVUC !== "undefined" && GOVUC && GOVUC.list) || []).forEach((u) => add(L(u.name), en ? "Governance Dojo · use case" : "ガバナンス道場・使い方から引く", "megatech/govdojo/usecase?u=" + u.key, u.name.join(" ")));
    ((typeof GOVTPL !== "undefined" && GOVTPL && GOVTPL.list) || []).forEach((x) => add(L(x.name), en ? "Governance Dojo · template" : "ガバナンス道場・ひな形", "megatech/govdojo/templates?t=" + x.id, x.name.join(" ")));
    GOVREG_ITEMS.forEach((x) => add(L(x.short || x.name), en ? "Governance Dojo · regulation" : "ガバナンス道場・規制", "megatech/govdojo/regmap?id=" + x.id, [x.name.join(" "), (x.short || []).join(" ")].join(" ")));
    GOVIND.forEach((d) => add(L([d.ind, d.ind_en]), en ? "Governance Dojo · industry" : "ガバナンス道場・業界", "megatech/govdojo/industry?k=" + d.key, [d.ind, d.ind_en].join(" ")));
    GOVDOJO_INCIDENTS.forEach((x) => add(L(x.t), (en ? "Incident · " : "事例・") + x.date, "megatech/govdojo/incidents?id=" + x.id, x.t.join(" ")));
    LEXICON.forEach((g) => add(en ? (g.en || g.t) : g.t, en ? "TechHub glossary" : "TechHub 用語集", "megatech/lexicon?lex=" + encodeURIComponent(g.t), [g.t, g.en].filter(Boolean).join(" ")));
    MEGATECH_FACTBOOK.forEach((it) => add(en ? (it.hEn || it.h) : it.h, en ? "TechHub factbook" : "TechHub ファクトブック", "megatech/factbook?fbq=" + encodeURIComponent(it.h), [it.h, it.hEn].filter(Boolean).join(" ")));
    COMPANIES.forEach((c) => add(c.name, en ? "TechHub companies" : "TechHub 企業", "megatech/companies", [c.org, c.prod].filter(Boolean).join(" ")));
    return out;
  };
  // ポータルの Mastery Track が問題数を実データから数えるための集計。バンク本体ではなく件数だけを渡す
  // （ビルドではこのハブを開いたときに読み込むので、ポータルの最初の描画に要るこの値はビルド時に計算して埋め込む）。
  //   mcqs: { テーマ名(cat): [問題数, Lv1, Lv2, Lv3, Lv4] }、doms 系: { n: 問題数, doms: [{ id, ja, en, q: 領域の問題数 }] }
  GafaHub.MASTERY_COUNTS = (() => {
    const doms = (bank, ds) => ({ n: bank.length, doms: ds.map((d) => ({ id: d.id, ja: d.ja, en: d.en, q: bank.filter((x) => x.d === d.id).length })) });
    const mcqs = {};
    MCQS.forEach((x) => {
      if (Object.prototype.hasOwnProperty.call(mcqs, x.cat)) return;
      const xs = MCQS.filter((y) => y.cat === x.cat);
      mcqs[x.cat] = [xs.length, ...[1, 2, 3, 4].map((d) => xs.filter((y) => y.d === d).length)];
    });
    return {
      mcqs, glossary: MCQS.filter((x) => String(x.cat).startsWith("用語：")).length,
      dev: DEV_QUIZ.reduce((a, c) => a + (c.questions || []).length, 0),
      acad: ACAD_QUIZ.length, govdojo: GOVDOJO_BANK.length, itsec: ITSEC_BANK.length, companies: COMPANIES.length,
      govScen: GOVDOJO_SCENARIOS.length, bank: BANK.length, saint: SA_INTERVIEW_QA.length,
      arch: Object.values(ARCH_QUIZ).reduce((a, v) => a + v.length, 0),
      checkCore: doms(CHECK_CORE_BANK, CHECK_DOMAINS_CORE), checkAx: doms(CHECK_AX_BANK, CHECK_DOMAINS_AX),
      noteIssue: doms(NOTEISSUE_BANK, NOTEISSUE_DOMAINS), slalom: doms(SLALOM_BANK, SLALOM_DOMAINS),
      aistack: doms(AISTACK_BANK, AISTACK_DOMAINS),
    };
  })();
  return GafaHub;
})();
