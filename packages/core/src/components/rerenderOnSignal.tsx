import { children, type Accessor } from 'solid-js'
import { type JSX } from '@solidjs/web'

/**
 * Re-render children whenever a signal updates.
 */
export function RerenderOnSignal<T>(props: {
  children: JSX.Element
  signal: Accessor<T>
}) {
  const resolved = children(() => {
    props.signal()
    return props.children
  })

  return <>{resolved()}</>
}
