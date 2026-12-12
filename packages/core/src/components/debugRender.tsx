import { onCleanup, onSettled } from 'solid-js'
import { type JSX } from '@solidjs/web'

export interface DebugRenderProps {
  label: string
  children?: JSX.Element | string
}

/**
 * Component for debugging render, mount, unmount, etc.
 */
export function DebugRender(props: DebugRenderProps) {
  onSettled(() => {
    console.log(`[DebugRender] ${props.label} onMount`)
    return console.log(`[DebugRender] ${props.label} onCleanup`)
  })

  return <>{props.children}</>
}
