import type { JSX } from '@solidjs/web'
import styles from './exampleContent.module.css'

export interface ExampleContentProps {
  children?: JSX.Element
}

export function ExampleContent(props: ExampleContentProps) {
  return <div class={styles.exampleContent}>{props.children}</div>
}
