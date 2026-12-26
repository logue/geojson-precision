---
description: geojson-precision-ts は、GeoJSON の座標から過剰な小数精度を取り除く TypeScript ライブラリ兼コマンドです。
pageType: home

hero:
  name: geojson-precision-ts
  text: GeoJSON から過剰な精度を取り除く
  tagline: GeoJSON の座標を丸めてファイルを小さくする、小さな TypeScript ライブラリ兼コマンド
  actions:
    - theme: brand
      text: はじめる
      link: /ja/guide/getting-started
    - theme: alt
      text: Playground
      link: /ja/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-precision
features:
  - title: ファイルを小さく
    details: データに必要のない小数桁を取り除きます。
    icon: 🪶
    link: /ja/guide/choosing-precision
  - title: 高度の扱い
    details: Z には専用の小数桁数を指定できます。
    icon: ⛰️
    link: /ja/api/parse
  - title: すべての GeoJSON 型に対応
    details: 各種ジオメトリ、Feature、FeatureCollection、GeometryCollection を渡せます。
    icon: 🌐
    link: /ja/guide/introduction
  - title: 入力を変更しない
    details: 新しいオブジェクトを返し、渡したオブジェクトは書き換えません。
    icon: 🛡️
    link: /ja/api/parse
  - title: 型付き
    details: TypeScript 製です。戻り値の型は、渡した値の型と同じになります。
    icon: 📘
    link: /ja/api/
  - title: コマンドライン
    details: コードを書かずにファイルを変換できます。
    icon: ⌨️
    link: /ja/api/cli
---
