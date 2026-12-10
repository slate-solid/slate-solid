import { omit } from 'solid-js'
import { type JSX } from '@solidjs/web'
import styles from './menu.module.css'

export type MenuProps = {
  class?: string
  ref?: HTMLDivElement
  children: JSX.Element
} & JSX.HTMLAttributes<HTMLDivElement>

export function Menu(props: MenuProps) {
  const restProps = omit(props, 'class', 'children', 'ref')
  return (
    <div
      {...restProps}
      data-test-id="menu"
      ref={props.ref}
      class={[styles.menu, props.class].join(' ')}
    >
      {props.children}
    </div>
  )
}
