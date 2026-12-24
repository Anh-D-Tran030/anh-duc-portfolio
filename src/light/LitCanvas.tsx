import { useLayoutEffect, useRef } from 'react'
import { light } from './light'
import type { View } from './shader'

interface Props {
  view: View
  width: number
  height: number
}

/** A still crop of the trained field. It fades in once the network has finished. */
export default function LitCanvas({ view, width, height }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => (ref.current ? light.addCrop(ref.current, view) : undefined), [view])
  return <canvas ref={ref} className="crop" width={width} height={height} aria-hidden="true" />
}
