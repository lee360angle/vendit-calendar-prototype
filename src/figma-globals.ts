// The page below was authored as a Figma Make code layer, which expects a small
// host bridge on `globalThis`. Providing it here lets the layer run unmodified.
import * as React from 'react'
import * as ReactJSXRuntime from 'react/jsx-runtime'
import roomPng from './assets/room.png'

const assets: Record<string, string> = {
  'fe2c1d948933288462b33416b3d19dc2015d1fa3.png': roomPng,
}

;(globalThis as any).__GLOBALS__ = {
  React,
  ReactJSXRuntime,
  getAssetURL: (name: string) => assets[name] ?? name,
}

export {}
