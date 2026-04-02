import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-10 text-sm leading-relaxed text-foreground">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">利用規約</h1>
        <p className="text-xs text-muted-foreground">最終更新日: 2026年4月2日</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第1条（本サービスについて）</h2>
        <p>
          「大学ファクトブックViewer」（以下「本サービス」）は、経済産業省が公表する
          「大学ファクトブック」のデータを閲覧・比較するための<strong>非公式の個人開発ツール</strong>です。
          経済産業省・文部科学省およびその他の政府機関とは一切関係がなく、
          これらの機関による承認・推奨を受けたものではありません。
        </p>
        <p>
          本サービスは gmoriki（以下「運営者」）が個人として運営しています。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第2条（データの出典と著作権）</h2>
        <p>
          本サービスで表示するデータは、文部科学省「大学等における産学連携等実施状況について」
          （産連調査）の調査結果をもとに経済産業省が作成した「大学ファクトブック」を出典としています。
        </p>
        <p>
          元データは「政府標準利用規約（第2.0版）」に準拠して公開されており、
          出典を明示した上での複製・公衆送信・翻訳・変形等の二次利用が認められています。
          本サービスはこの規約に基づき、出典を明記した上でデータの加工・可視化を行っています。
        </p>
        <p>
          本サービス独自のUI・コード・デザイン等の著作権は運営者に帰属します。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第3条（免責事項）</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            本サービスで提供する情報の正確性・完全性・最新性について、運営者は保証いたしません。
            データの転記・加工・集計の過程で誤りが生じている可能性があります。
            正確な情報が必要な場合は、必ず経済産業省の公式サイトで原典を確認してください。
          </li>
          <li>
            本サービスの利用により生じた損害（データの誤りに基づく判断を含む）について、
            運営者は一切の責任を負いません。
            本サービスの情報を意思決定の唯一の根拠として使用しないでください。
          </li>
          <li>
            偏差値・ランキング・AI分析サマリー等の派生指標は運営者が独自に算出したものであり、
            経済産業省・文部科学省の公式見解ではありません。
          </li>
          <li>
            本サービスは予告なく内容の変更・中断・終了を行う場合があります。
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第4条（禁止事項）</h2>
        <p>利用者は、本サービスの利用にあたり、以下の行為を行わないものとします。</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>本サービスのデータを、あたかも公式データであるかのように第三者に提供する行為</li>
          <li>本サービスに対する不正アクセス、サーバーへの過度な負荷をかける行為</li>
          <li>本サービスの運営を妨害する行為</li>
          <li>その他、運営者が不適切と判断する行為</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第5条（リンクについて）</h2>
        <p>
          本サービスへのリンクは原則として自由です。
          ただし、本サービスの内容が正確でないとの誤解を招く形でのリンクはご遠慮ください。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第6条（規約の変更）</h2>
        <p>
          運営者は、必要と判断した場合、利用者への事前の通知なく本規約を変更できるものとします。
          変更後の利用規約は、本ページに掲載した時点で効力を生じるものとします。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold">第7条（準拠法・管轄裁判所）</h2>
        <p>
          本規約の解釈および適用は、日本法に準拠します。
          本サービスに関する紛争が生じた場合は、運営者の所在地を管轄する裁判所を
          第一審の専属的合意管轄裁判所とします。
        </p>
      </section>

      <section className="rounded-xl border border-border/40 p-6 space-y-2 text-muted-foreground">
        <p>
          <strong className="text-foreground">お問い合わせ</strong>
        </p>
        <p>
          本サービスに関するご意見・ご質問は、運営者のウェブサイト（
          <a href="https://gmoriki.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            gmoriki.com
          </a>
          ）よりお寄せください。
        </p>
      </section>

      <div className="pt-4 text-center">
        <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
          ← ダッシュボードに戻る
        </Link>
      </div>
    </div>
  );
}
