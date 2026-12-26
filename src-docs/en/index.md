---
description: geojson-precision-ts is a TypeScript library and command that removes meaningless precision from GeoJSON coordinates.
pageType: home

hero:
  name: geojson-precision-ts
  text: Remove meaningless precision from GeoJSON
  tagline: A small TypeScript library and command that rounds GeoJSON coordinates and makes files smaller.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Playground
      link: /playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-precision
features:
  - title: Smaller files
    details: Drops the decimal places that your data does not need.
    icon: 🪶
    link: /guide/choosing-precision
  - title: Altitude aware
    details: Z has its own number of decimal places.
    icon: ⛰️
    link: /api/parse
  - title: All GeoJSON types
    details: Accepts every geometry type, Feature, FeatureCollection, and GeometryCollection.
    icon: 🌐
    link: /guide/introduction
  - title: Keeps the input
    details: Returns a new object and does not modify the one you pass in.
    icon: 🛡️
    link: /api/parse
  - title: Typed
    details: Written in TypeScript. The return type is the same as the type you pass in.
    icon: 📘
    link: /api/
  - title: Command line
    details: Converts a file without writing any code.
    icon: ⌨️
    link: /api/cli
---
