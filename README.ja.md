# geojson-precision-ts

[English](README.md) | 日本語

[![npm version](https://img.shields.io/npm/v/geojson-precision-ts.svg)](https://www.npmjs.com/package/geojson-precision-ts)
[![NPM Downloads](https://img.shields.io/npm/dm/geojson-precision-ts.svg?style=flat)](https://www.npmjs.com/package/geojson-precision-ts)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/geojson-precision-ts/badge)](https://www.jsdelivr.com/package/npm/geojson-precision-ts)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

GeoJSON から過剰な小数精度を取り除くライブラリです。座標を丸めることでファイルを小さくし、[データの実際の精度よりも細かく見せてしまう](https://gis.stackexchange.com/a/8674/14196)ことを防ぎます。

**[ドキュメント](https://logue.dev/geojson-precision/ja/)** | **[Playground](https://logue.dev/geojson-precision/ja/playground)**

## インストール

```sh
pnpm add geojson-precision-ts
```

## 使い方

```js
import { parse } from 'geojson-precision-ts';

const point = { type: 'Point', coordinates: [18.984375, 57.32652122521709] };

parse(point, 3); // { type: 'Point', coordinates: [18.984, 57.327] }
```

コマンドラインからも使えます。

```sh
npx -p geojson-precision-ts geojson-precision -p 4 input.json output.json
```

詳しくはドキュメントを参照してください。

- [はじめかた](https://logue.dev/geojson-precision/ja/guide/getting-started) — インストール、TypeScript、CDN
- [精度の選び方](https://logue.dev/geojson-precision/ja/guide/choosing-precision) — 小数桁数と距離の関係
- [API](https://logue.dev/geojson-precision/ja/api/) — `parse`、`omit` とオプション
- [コマンドライン](https://logue.dev/geojson-precision/ja/api/cli)

## クレジット

[jczaplew](https://github.com/jczaplew) 氏の [geojson-precision](https://github.com/jczaplew/geojson-precision) を TypeScript に移植したもので、[Logue](https://github.com/logue) が保守しています。次の方々の成果を含みます。

- [frankrowe](https://github.com/frankrowe) — 元のオブジェクトを変更しない処理
- [andrewharvey](https://github.com/andrewharvey) — ジオメトリの種類ごとの除外
- [matthewrj](https://github.com/matthewrj) — 重複する点の削除

原作は [wellknown](https://github.com/mapbox/wellknown/pull/18) と [LilJSON](https://github.com/migurski/LilJSON) から着想を得ています。

## ライセンス

[MIT](LICENSE)
