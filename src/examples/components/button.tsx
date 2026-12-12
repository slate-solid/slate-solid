import { omit } from 'solid-js'
import { type JSX } from '@solidjs/web'
import { classNames } from '../utils/cssUtils'
import styles from './button.module.css'

export type ButtonProps = {
  class?: string
  ref?: HTMLSpanElement
  active?: boolean
  reversed?: boolean
  children: JSX.Element
} & JSX.HTMLAttributes<HTMLSpanElement>

export function Button(props: ButtonProps) {
  const restProps = omit(props, 
    'ref',
    'children',
    'class',
    'active',
    'reversed',
  )
  return (
    <span
      {...restProps}
      ref={props.ref}
      class={classNames(
        styles.button,
        props.class,
        props.active && styles.active,
        props.reversed && styles.reversed,
      )}
    >
      {props.children}
    </span>
  )
}
