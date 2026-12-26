---
description: Reference for the geojson-precision command, which rounds the coordinates of a GeoJSON file.
---

# Command Line

The package includes the `geojson-precision` command. It reads a GeoJSON file and writes the result to another file.

```sh
npx -p geojson-precision-ts geojson-precision -p 4 input.json output.json
```

## Options

| Option                            | Default | Description                                                          |
| --------------------------------- | ------- | -------------------------------------------------------------------- |
| `-p, --precision <places>`        | `6`     | Decimal places of X and Y.                                           |
| `-e, --extras-precision <places>` | `2`     | Decimal places of Z and later values. Must not be greater than `-p`. |
| `--ignore-point`                  | off     | Leave points unchanged.                                              |
| `--ignore-line-string`            | off     | Leave lines unchanged.                                               |
| `--ignore-polygon`                | off     | Leave polygons unchanged.                                            |
| `--remove-duplicates`             | off     | Remove consecutive duplicate positions.                              |
| `-V, --version`                   |         | Show the version.                                                    |
| `-h, --help`                      |         | Show the help.                                                       |

:::info Difference from `parse`
`parse` removes consecutive duplicates by default. The command removes them only with `--remove-duplicates`.
:::
