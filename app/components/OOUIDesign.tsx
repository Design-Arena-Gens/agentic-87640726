'use client'

export function OOUIDesign() {
  return (
    <div className="container">
      <header className="header">
        <h1>OOUI設計システム - BtoB請求管理SaaS</h1>
        <p>Object-Oriented User Interface設計プロセスの体系的実行</p>
        <div className="meta-info">
          <div className="meta-item">
            <span className="meta-label">対象プロダクト</span>
            <span className="meta-value">BtoB向けSaaS請求管理システム</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">想定ユーザー</span>
            <span className="meta-value">業務担当者／管理者</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">プラットフォーム</span>
            <span className="meta-value">Web（PC）</span>
          </div>
        </div>
      </header>

      <section className="section">
        <h2>Step 1: オブジェクトの抽出</h2>

        <h3>1.1 タスク列挙</h3>
        <div className="info-box">
          <strong>定義:</strong> ユーザーが請求管理システムで実行する可能性のある作業を列挙する。タスク志向ではなく、ユーザーが操作する「対象物」を見出すための準備工程である。
        </div>
        <ul className="task-list">
          <li>新規の請求書を作成する</li>
          <li>既存の請求書を編集する</li>
          <li>請求書のステータスを確認する</li>
          <li>請求書を顧客に送信する</li>
          <li>請求書の支払い状況を確認する</li>
          <li>顧客情報を登録する</li>
          <li>顧客情報を更新する</li>
          <li>顧客の契約内容を確認する</li>
          <li>商品・サービスのマスタを登録する</li>
          <li>商品・サービスの価格を設定する</li>
          <li>請求金額を計算する</li>
          <li>入金情報を記録する</li>
          <li>入金と請求書を紐付ける</li>
          <li>未払い請求書をリストアップする</li>
          <li>請求レポートを出力する</li>
          <li>月次の売上集計を確認する</li>
          <li>請求書テンプレートを編集する</li>
          <li>定期請求の設定を行う</li>
          <li>定期請求を自動実行する</li>
          <li>請求書の履歴を閲覧する</li>
          <li>税率設定を変更する</li>
          <li>消費税額を計算する</li>
        </ul>

        <h3>1.2 名詞抽出と分類</h3>
        <div className="info-box">
          <strong>定義:</strong> 列挙したタスクから名詞を機械的に抽出し、意味的類似性に基づいて分類する。抽象度を統一し、重複を排除する。
        </div>

        <div style={{marginTop: '1rem'}}>
          <h4 style={{fontSize: '1rem', marginBottom: '0.75rem', color: '#2d3748'}}>抽出された名詞一覧（カテゴリ別）</h4>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ 文書・記録系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              請求書、請求書テンプレート、請求レポート、履歴
            </div>
          </div>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ 取引主体系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              顧客、顧客情報、契約、契約内容
            </div>
          </div>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ 商品・サービス系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              商品、サービス、マスタ、価格
            </div>
          </div>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ 金銭・決済系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              請求金額、入金、入金情報、支払い、未払い、売上、税率、消費税額
            </div>
          </div>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ ステータス・状態系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              ステータス、支払い状況
            </div>
          </div>

          <div style={{background: '#f7fafc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem'}}>
            <strong style={{color: '#2c5282'}}>▸ 自動化・設定系</strong>
            <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
              定期請求、定期請求の設定、税率設定
            </div>
          </div>
        </div>

        <h3>1.3 オブジェクト候補の絞り込み</h3>
        <div className="info-box">
          <strong>根拠:</strong> 名詞のうち、以下の条件を満たすものをオブジェクトとして採用する。
          <ul style={{marginTop: '0.5rem', marginLeft: '1.5rem'}}>
            <li>独立した実体として扱われる（単独で識別可能）</li>
            <li>複数のプロパティを持つ</li>
            <li>ユーザーが直接操作する対象である</li>
            <li>他のオブジェクトのプロパティとして扱うべきでない</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>名詞</th>
              <th>判定</th>
              <th>理由</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>請求書</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>中核エンティティ。独立した識別子（請求書番号）を持ち、複数のプロパティとアクションを伴う。</td>
            </tr>
            <tr>
              <td>顧客</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>独立したエンティティ。顧客IDで識別され、請求書の発行先として機能する。</td>
            </tr>
            <tr>
              <td>商品</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>請求明細の基礎となるエンティティ。商品コードで識別され、価格情報を持つ。</td>
            </tr>
            <tr>
              <td>入金</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>金銭の受領を記録する独立したイベントエンティティ。入金IDで識別される。</td>
            </tr>
            <tr>
              <td>定期請求</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>繰り返し請求書を生成する設定エンティティ。独立したスケジュール管理が必要。</td>
            </tr>
            <tr>
              <td>契約</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>顧客との取引条件を定義するエンティティ。契約番号で識別され、請求の根拠となる。</td>
            </tr>
            <tr>
              <td>請求書テンプレート</td>
              <td><span className="badge badge-success">オブジェクト</span></td>
              <td>請求書の形式を定義する再利用可能なエンティティ。テンプレートIDで識別される。</td>
            </tr>
            <tr>
              <td>請求金額</td>
              <td><span className="badge badge-secondary">プロパティ</span></td>
              <td>請求書オブジェクトの属性値。単独では存在しない。</td>
            </tr>
            <tr>
              <td>支払い状況</td>
              <td><span className="badge badge-secondary">プロパティ</span></td>
              <td>請求書オブジェクトのステータス属性。列挙型の値として表現される。</td>
            </tr>
            <tr>
              <td>税率</td>
              <td><span className="badge badge-secondary">プロパティ</span></td>
              <td>システム設定または商品の属性。独立したオブジェクトとする必要性が低い。</td>
            </tr>
            <tr>
              <td>請求レポート</td>
              <td><span className="badge badge-warning">除外</span></td>
              <td>請求書の集計ビュー。オブジェクトではなく、既存オブジェクトのビュー表現。</td>
            </tr>
          </tbody>
        </table>

        <h3>1.4 最終オブジェクト集合の決定</h3>
        <div className="info-box">
          <strong>結論:</strong> 以下の7つをオブジェクトとして採用する。抽象度は「業務上の実体」レベルで統一されている。
        </div>

        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem'}}>
          <span className="badge badge-primary">請求書</span>
          <span className="badge badge-primary">顧客</span>
          <span className="badge badge-primary">商品</span>
          <span className="badge badge-primary">入金</span>
          <span className="badge badge-primary">定期請求</span>
          <span className="badge badge-primary">契約</span>
          <span className="badge badge-primary">請求書テンプレート</span>
        </div>

        <h3>1.5 オブジェクト間の関係性</h3>
        <div className="info-box">
          <strong>定義:</strong> 各オブジェクト間の多重性と依存関係を明示する。記法は「オブジェクトA [多重性] - [関係性] - [多重性] オブジェクトB」とする。
        </div>

        <div className="relation-diagram">
          <div className="relation-item">請求書 [*] ── belongs to ── [1] 顧客</div>
          <div className="relation-item">請求書 [*] ── contains ── [*] 商品（明細経由）</div>
          <div className="relation-item">請求書 [1] ── paid by ── [*] 入金</div>
          <div className="relation-item">請求書 [*] ── generated from ── [1] 定期請求</div>
          <div className="relation-item">請求書 [*] ── based on ── [1] 契約</div>
          <div className="relation-item">請求書 [*] ── uses ── [1] 請求書テンプレート</div>
          <div className="relation-item">顧客 [1] ── has ── [*] 契約</div>
          <div className="relation-item">契約 [1] ── includes ── [*] 商品</div>
          <div className="relation-item">定期請求 [1] ── belongs to ── [1] 顧客</div>
          <div className="relation-item">定期請求 [1] ── based on ── [1] 契約</div>
        </div>

        <h3>1.6 オブジェクトのプロパティとアクション</h3>
        <div className="info-box">
          <strong>定義:</strong> 各オブジェクトが保持する属性（プロパティ）と、そのオブジェクトに対して実行可能な操作（アクション）を定義する。
        </div>

        <div className="object-grid">
          <div className="object-card">
            <h4>請求書</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>請求書番号</li>
                <li>発行日</li>
                <li>支払期限</li>
                <li>請求金額</li>
                <li>税額</li>
                <li>ステータス（未送付／送付済／入金済／延滞）</li>
                <li>顧客ID</li>
                <li>契約ID</li>
                <li>明細リスト</li>
                <li>備考</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規作成</li>
                <li>編集</li>
                <li>送信</li>
                <li>キャンセル</li>
                <li>PDFダウンロード</li>
                <li>複製</li>
                <li>再送信</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>顧客</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>顧客ID</li>
                <li>顧客名</li>
                <li>請求先住所</li>
                <li>メールアドレス</li>
                <li>電話番号</li>
                <li>担当者名</li>
                <li>請求方法（メール／郵送）</li>
                <li>支払条件</li>
                <li>登録日</li>
                <li>ステータス（有効／無効）</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規登録</li>
                <li>編集</li>
                <li>無効化</li>
                <li>契約一覧を表示</li>
                <li>請求履歴を表示</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>商品</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>商品コード</li>
                <li>商品名</li>
                <li>単価</li>
                <li>単位</li>
                <li>税区分（課税／非課税／免税）</li>
                <li>カテゴリ</li>
                <li>説明</li>
                <li>ステータス（販売中／販売停止）</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規登録</li>
                <li>編集</li>
                <li>価格変更</li>
                <li>販売停止</li>
                <li>使用履歴を表示</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>入金</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>入金ID</li>
                <li>入金日</li>
                <li>入金額</li>
                <li>入金方法（振込／口座引落／カード／その他）</li>
                <li>顧客ID</li>
                <li>紐付け請求書ID</li>
                <li>備考</li>
                <li>記録日時</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規記録</li>
                <li>編集</li>
                <li>請求書と紐付け</li>
                <li>紐付け解除</li>
                <li>削除</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>定期請求</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>定期請求ID</li>
                <li>顧客ID</li>
                <li>契約ID</li>
                <li>請求サイクル（月次／四半期／年次）</li>
                <li>開始日</li>
                <li>終了日</li>
                <li>次回請求予定日</li>
                <li>請求金額</li>
                <li>ステータス（有効／一時停止／終了）</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規作成</li>
                <li>編集</li>
                <li>一時停止</li>
                <li>再開</li>
                <li>終了</li>
                <li>手動実行</li>
                <li>生成履歴を表示</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>契約</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>契約番号</li>
                <li>顧客ID</li>
                <li>契約名</li>
                <li>契約開始日</li>
                <li>契約終了日</li>
                <li>契約金額</li>
                <li>請求サイクル</li>
                <li>契約商品リスト</li>
                <li>ステータス（有効／終了）</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規作成</li>
                <li>編集</li>
                <li>更新</li>
                <li>終了</li>
                <li>請求書を生成</li>
                <li>履歴を表示</li>
              </ul>
            </div>
          </div>

          <div className="object-card">
            <h4>請求書テンプレート</h4>
            <div className="property-list">
              <h5>プロパティ</h5>
              <ul>
                <li>テンプレートID</li>
                <li>テンプレート名</li>
                <li>レイアウト設定（JSON形式）</li>
                <li>ヘッダー文言</li>
                <li>フッター文言</li>
                <li>ロゴ画像URL</li>
                <li>作成日</li>
                <li>更新日</li>
              </ul>
            </div>
            <div className="action-list">
              <h5>アクション</h5>
              <ul>
                <li>新規作成</li>
                <li>編集</li>
                <li>複製</li>
                <li>削除</li>
                <li>プレビュー</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Step 2: ビューとナビゲーションの設計</h2>

        <h3>2.1 ビューの機械的生成</h3>
        <div className="info-box">
          <strong>定義:</strong> 各オブジェクトに対して、コレクションビュー（一覧表示）とシングルビュー（詳細表示）を機械的に生成する。これはOOUIの原則に従い、すべてのオブジェクトに対して一貫した操作体験を提供するための基礎となる。
        </div>

        <div className="view-grid">
          <div className="view-card">
            <h4>請求書一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 請求書番号、顧客名、発行日、金額、ステータス</li>
              <li><strong>フィルタ:</strong> ステータス別、期間別、顧客別</li>
              <li><strong>ソート:</strong> 発行日、金額、ステータス</li>
              <li><strong>アクション:</strong> 新規作成、一括送信、CSVエクスポート</li>
              <li><strong>遷移先:</strong> 請求書詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>請求書詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ、明細テーブル、入金履歴</li>
              <li><strong>アクション:</strong> 編集、送信、キャンセル、PDF生成、複製</li>
              <li><strong>関連情報:</strong> 顧客詳細へのリンク、契約詳細へのリンク</li>
              <li><strong>遷移先:</strong> 請求書編集画面、顧客詳細、契約詳細</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>顧客一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 顧客名、担当者、登録日、契約数、ステータス</li>
              <li><strong>フィルタ:</strong> ステータス別、登録期間別</li>
              <li><strong>検索:</strong> 顧客名、担当者名</li>
              <li><strong>アクション:</strong> 新規登録、一括インポート</li>
              <li><strong>遷移先:</strong> 顧客詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>顧客詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ</li>
              <li><strong>埋め込みコレクション:</strong> 契約一覧、請求書一覧</li>
              <li><strong>アクション:</strong> 編集、無効化、請求書作成</li>
              <li><strong>遷移先:</strong> 契約詳細、請求書詳細、顧客編集画面</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>商品一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 商品コード、商品名、単価、カテゴリ、ステータス</li>
              <li><strong>フィルタ:</strong> カテゴリ別、税区分別、ステータス別</li>
              <li><strong>検索:</strong> 商品名、商品コード</li>
              <li><strong>アクション:</strong> 新規登録、一括価格変更</li>
              <li><strong>遷移先:</strong> 商品詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>商品詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ、価格履歴</li>
              <li><strong>埋め込み情報:</strong> 使用契約数、請求書での使用回数</li>
              <li><strong>アクション:</strong> 編集、価格変更、販売停止</li>
              <li><strong>遷移先:</strong> 商品編集画面、使用履歴一覧</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>入金一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 入金日、顧客名、入金額、入金方法、紐付けステータス</li>
              <li><strong>フィルタ:</strong> 期間別、顧客別、入金方法別</li>
              <li><strong>アクション:</strong> 新規記録、一括インポート</li>
              <li><strong>遷移先:</strong> 入金詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>入金詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ</li>
              <li><strong>関連情報:</strong> 紐付け請求書、顧客詳細へのリンク</li>
              <li><strong>アクション:</strong> 編集、請求書と紐付け、削除</li>
              <li><strong>遷移先:</strong> 入金編集画面、請求書詳細、顧客詳細</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>定期請求一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 顧客名、請求サイクル、次回請求日、金額、ステータス</li>
              <li><strong>フィルタ:</strong> ステータス別、請求サイクル別</li>
              <li><strong>アクション:</strong> 新規作成、一括手動実行</li>
              <li><strong>遷移先:</strong> 定期請求詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>定期請求詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ</li>
              <li><strong>埋め込み情報:</strong> 生成された請求書一覧、実行履歴</li>
              <li><strong>アクション:</strong> 編集、一時停止、再開、終了、手動実行</li>
              <li><strong>遷移先:</strong> 定期請求編集画面、請求書詳細、顧客詳細</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>契約一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> 契約番号、顧客名、契約開始日、契約金額、ステータス</li>
              <li><strong>フィルタ:</strong> ステータス別、期間別</li>
              <li><strong>アクション:</strong> 新規作成</li>
              <li><strong>遷移先:</strong> 契約詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>契約詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ、契約商品リスト</li>
              <li><strong>埋め込み情報:</strong> 関連請求書一覧、定期請求設定</li>
              <li><strong>アクション:</strong> 編集、更新、終了、請求書生成</li>
              <li><strong>遷移先:</strong> 契約編集画面、請求書詳細、顧客詳細</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>テンプレート一覧</h4>
            <span className="view-type">コレクションビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> テンプレート名、作成日、更新日</li>
              <li><strong>アクション:</strong> 新規作成、複製</li>
              <li><strong>遷移先:</strong> テンプレート詳細（シングルビュー）</li>
            </ul>
          </div>

          <div className="view-card">
            <h4>テンプレート詳細</h4>
            <span className="view-type">シングルビュー</span>
            <ul className="view-features">
              <li><strong>表示項目:</strong> すべてのプロパティ、レイアウトプレビュー</li>
              <li><strong>アクション:</strong> 編集、複製、削除、プレビュー</li>
              <li><strong>遷移先:</strong> テンプレート編集画面</li>
            </ul>
          </div>
        </div>

        <h3>2.2 ナビゲーション構造</h3>
        <div className="info-box">
          <strong>定義:</strong> ビュー間の遷移経路を定義する。OOUIでは、オブジェクト間の関連性に基づいてナビゲーションを設計する。
        </div>

        <div className="navigation-flow">
          <div className="nav-item">
            <div className="nav-path">メインメニュー → 請求書一覧</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              エントリーポイント。請求書オブジェクトのコレクションビューへ直接アクセス。
            </div>
          </div>

          <div className="nav-item">
            <div className="nav-path">請求書一覧 → 請求書詳細</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              一覧内のアイテムをクリックすることでシングルビューへ遷移。標準的なドリルダウンパターン。
            </div>
          </div>

          <div className="nav-item">
            <div className="nav-path">請求書詳細 → 顧客詳細</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              関連オブジェクトへのリンク。請求書の「顧客名」をクリックで遷移。
            </div>
          </div>

          <div className="nav-item">
            <div className="nav-path">顧客詳細 → 契約一覧（埋め込み） → 契約詳細</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              シングルビュー内に関連コレクションを埋め込み、そこから子オブジェクトの詳細へ遷移。
            </div>
          </div>

          <div className="nav-item">
            <div className="nav-path">定期請求詳細 → 生成請求書一覧（埋め込み） → 請求書詳細</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              親オブジェクトから生成された子オブジェクトへの参照ナビゲーション。
            </div>
          </div>

          <div className="nav-item">
            <div className="nav-path">入金詳細 → 請求書詳細（紐付け先）</div>
            <div style={{marginTop: '0.5rem', color: '#4a5568'}}>
              多対一の関連性を持つオブジェクト間のナビゲーション。
            </div>
          </div>
        </div>

        <h3>2.3 グローバルナビゲーション構造</h3>
        <div className="info-box">
          <strong>定義:</strong> すべてのビューからアクセス可能なメインナビゲーション。オブジェクトのコレクションビューへの直接アクセスを提供する。
        </div>

        <table>
          <thead>
            <tr>
              <th>ナビゲーション項目</th>
              <th>遷移先</th>
              <th>優先度</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>請求書</td>
              <td>請求書一覧（コレクションビュー）</td>
              <td>高</td>
            </tr>
            <tr>
              <td>顧客</td>
              <td>顧客一覧（コレクションビュー）</td>
              <td>高</td>
            </tr>
            <tr>
              <td>定期請求</td>
              <td>定期請求一覧（コレクションビュー）</td>
              <td>高</td>
            </tr>
            <tr>
              <td>入金</td>
              <td>入金一覧（コレクションビュー）</td>
              <td>中</td>
            </tr>
            <tr>
              <td>契約</td>
              <td>契約一覧（コレクションビュー）</td>
              <td>中</td>
            </tr>
            <tr>
              <td>商品</td>
              <td>商品一覧（コレクションビュー）</td>
              <td>中</td>
            </tr>
            <tr>
              <td>設定</td>
              <td>テンプレート一覧（コレクションビュー）</td>
              <td>低</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="section">
        <h2>最終成果物のサマリー</h2>

        <h3>1. OOUIオブジェクトモデル</h3>
        <div className="info-box">
          <strong>結論:</strong> 以下の7オブジェクトで構成される請求管理システムのオブジェクトモデルを確定した。各オブジェクトは独立した識別子を持ち、明確に定義されたプロパティとアクションを持つ。
        </div>

        <table>
          <thead>
            <tr>
              <th>オブジェクト</th>
              <th>プロパティ数</th>
              <th>アクション数</th>
              <th>関連オブジェクト数</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>請求書</strong></td>
              <td>10</td>
              <td>7</td>
              <td>5（顧客、商品、入金、契約、テンプレート）</td>
            </tr>
            <tr>
              <td><strong>顧客</strong></td>
              <td>10</td>
              <td>5</td>
              <td>3（請求書、契約、定期請求）</td>
            </tr>
            <tr>
              <td><strong>商品</strong></td>
              <td>8</td>
              <td>5</td>
              <td>2（請求書、契約）</td>
            </tr>
            <tr>
              <td><strong>入金</strong></td>
              <td>8</td>
              <td>5</td>
              <td>2（顧客、請求書）</td>
            </tr>
            <tr>
              <td><strong>定期請求</strong></td>
              <td>9</td>
              <td>7</td>
              <td>3（顧客、契約、請求書）</td>
            </tr>
            <tr>
              <td><strong>契約</strong></td>
              <td>9</td>
              <td>6</td>
              <td>3（顧客、商品、請求書）</td>
            </tr>
            <tr>
              <td><strong>請求書テンプレート</strong></td>
              <td>8</td>
              <td>5</td>
              <td>1（請求書）</td>
            </tr>
          </tbody>
        </table>

        <h3>2. ビュー構成・ナビゲーション構造</h3>
        <div className="info-box">
          <strong>結論:</strong> 7オブジェクト × 2ビュータイプ（コレクション／シングル）= 14ビューを基本構成とする。各ビュー間のナビゲーションは、オブジェクト間の関連性に基づいて設計されている。
        </div>

        <table>
          <thead>
            <tr>
              <th>ビューペア</th>
              <th>コレクションビュー機能</th>
              <th>シングルビュー機能</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>請求書</td>
              <td>フィルタ、ソート、一括操作、新規作成</td>
              <td>全プロパティ表示、編集、送信、関連オブジェクトへのリンク</td>
            </tr>
            <tr>
              <td>顧客</td>
              <td>検索、フィルタ、新規登録、インポート</td>
              <td>全プロパティ表示、契約・請求書の埋め込みコレクション</td>
            </tr>
            <tr>
              <td>商品</td>
              <td>カテゴリフィルタ、検索、価格一括変更</td>
              <td>価格履歴、使用状況統計</td>
            </tr>
            <tr>
              <td>入金</td>
              <td>期間フィルタ、インポート</td>
              <td>請求書紐付け機能、顧客情報表示</td>
            </tr>
            <tr>
              <td>定期請求</td>
              <td>ステータスフィルタ、一括手動実行</td>
              <td>実行履歴、生成請求書一覧、スケジュール管理</td>
            </tr>
            <tr>
              <td>契約</td>
              <td>期間フィルタ、新規作成</td>
              <td>商品リスト、請求書生成、関連定期請求</td>
            </tr>
            <tr>
              <td>テンプレート</td>
              <td>複製、新規作成</td>
              <td>レイアウト編集、プレビュー</td>
            </tr>
          </tbody>
        </table>

        <h3>3. 設計原則の遵守確認</h3>
        <div className="info-box">
          <strong>検証:</strong> 本設計が OOUI の原則を遵守していることを確認する。
        </div>

        <table>
          <thead>
            <tr>
              <th>OOUI原則</th>
              <th>遵守状況</th>
              <th>根拠</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>オブジェクトファースト</td>
              <td>✓ 遵守</td>
              <td>すべてのUIがオブジェクトを起点に設計されている。「請求書を作成する」ではなく「請求書 → 新規作成」の構造。</td>
            </tr>
            <tr>
              <td>名詞ベース設計</td>
              <td>✓ 遵守</td>
              <td>ナビゲーションとビューがすべて名詞（オブジェクト名）で表現されている。動詞は各オブジェクトのアクションとして付随。</td>
            </tr>
            <tr>
              <td>一貫したビュー構造</td>
              <td>✓ 遵守</td>
              <td>すべてのオブジェクトにコレクション／シングルビューのペアが存在。同一パターンの反復適用。</td>
            </tr>
            <tr>
              <td>関連性ベースナビゲーション</td>
              <td>✓ 遵守</td>
              <td>オブジェクト間の遷移がデータモデルの関連性に基づいて設計されている。</td>
            </tr>
            <tr>
              <td>コンテキスト保持</td>
              <td>✓ 遵守</td>
              <td>シングルビュー内に関連オブジェクトのコレクションを埋め込み、コンテキストを保持している。</td>
            </tr>
          </tbody>
        </table>

        <div style={{background: '#f0fff4', border: '2px solid #48bb78', borderRadius: '8px', padding: '1.5rem', marginTop: '2rem'}}>
          <h4 style={{color: '#276749', marginBottom: '0.75rem'}}>✓ 設計完了</h4>
          <p style={{color: '#22543d', margin: 0}}>
            BtoB請求管理SaaSのOOUI設計プロセスを完了した。7つのコアオブジェクトと14のビューで構成される、論理的に一貫したオブジェクト指向UIアーキテクチャを確立した。すべての設計判断は明示的な定義と根拠に基づいて行われている。
          </p>
        </div>
      </section>
    </div>
  )
}
