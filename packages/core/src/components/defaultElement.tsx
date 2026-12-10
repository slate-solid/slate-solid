/**
 * The default element renderer.
 */
import { useSlateStatic } from '../hooks/useSlateStatic'
import type { RenderElementProps } from './propTypes'
import { dynamic } from '@solidjs/web'

export const DefaultElement = (props: RenderElementProps) => {
  const editor = useSlateStatic()

  const Element = dynamic(() => (editor().isInline(props.element) ? 'span' : 'div'))

  return (
    <Element {...props.attributes}>
      {props.children}
    </Element>
  )
}
