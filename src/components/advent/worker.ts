import * as R from 'remeda'
import type {AdventProps} from './types'
import * as days from '.'

self.addEventListener('message', (event: any) => {
  console.log('worker received:', event.data)
  const props = event.data as AdventProps
  ;(globalThis as any).dbg = props.debug
    ? (x: any, ...args: any[]) => {
        self.postMessage({debug: [x, ...args].map(stringify).join(' ')})
        return x
      }
    : (x: any) => x
  const dayFns = days as unknown as Record<
    string,
    (props: AdventProps) => unknown
  >
  const fn = dayFns[`d${props.day}${props.part}`] || dayFns[`d${props.day}`]
  const result = fn(props)
  self.postMessage({result})
})

function stringify(x: any): string {
  return Array.isArray(x) || R.isObject(x)
    ? JSON.stringify(x, (_, v) => v?.dbg?.() || v)
    : `${x}`
}
