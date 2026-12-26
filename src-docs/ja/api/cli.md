---
description: GeoJSON ファイルの座標を丸める geojson-precision コマンドのリファレンスです。
---

# コマンドライン

パッケージには `geojson-precision` コマンドが含まれます。GeoJSON ファイルを読み込み、結果を別のファイルに書き出します。

```sh
npx -p geojson-precision-ts geojson-precision -p 4 input.json output.json
```

## オプション

| オプション                        | 既定値 | 説明                                                    |
| --------------------------------- | ------ | ------------------------------------------------------- |
| `-p, --precision <places>`        | `6`    | X と Y の小数桁数                                       |
| `-e, --extras-precision <places>` | `2`    | Z 以降の値の小数桁数。`-p` より大きい値は指定できません |
| `--ignore-point`                  | オフ   | 点を変更しない                                          |
| `--ignore-line-string`            | オフ   | 線を変更しない                                          |
| `--ignore-polygon`                | オフ   | ポリゴンを変更しない                                    |
| `--remove-duplicates`             | オフ   | 連続する重複座標を削除する                              |
| `-V, --version`                   |        | バージョンを表示する                                    |
| `-h, --help`                      |        | ヘルプを表示する                                        |

:::info `parse` との違い
`parse` は既定で連続する重複を削除します。コマンドで削除するには `--remove-duplicates` の指定が必要です。
:::
