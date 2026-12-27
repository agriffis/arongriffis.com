import {drop, first, pipe, reduce} from 'iter-tools-es'

export function* iterate(fn: (x: any) => any, x: any) {
  while (true) {
    yield x
    x = fn(x)
  }
}

export function reiterable<T>(iterable: Iterable<T>) {
  let arr: T[] = []
  let next = {} as IteratorResult<T>
  const iter = iterable[Symbol.iterator]()
  return {
    [Symbol.iterator]: function* () {
      for (let i = 0; i < arr.length || !next.done; ) {
        if (i < arr.length) {
          yield arr[i++]
        } else {
          next = iter.next()
          if (!next.done) {
            arr.push(next.value)
          }
        }
      }
    },
  }
}

export const min = reduce((best: any, x: any) => (x < best ? x : best))

export const max = reduce((best: any, x: any) => (x > best ? x : best))

export function combinations(...arrs: any[][]): Iterable<any[]> {
  function* _combinations([arr, ...arrs]: any[][], xs: any[]): Generator<any[]> {
    if (arrs.length) {
      for (let x of arr) {
        yield* _combinations(arrs as [any, ...any[]], [...xs, x])
      }
    } else {
      for (let x of arr) {
        yield [...xs, x]
      }
    }
  }
  return arrs.length === 0 ? [] : _combinations(arrs as [any, ...any[]], [])
}

export const denumerate = ([_, x]: [unknown, any]) => x

export const second = pipe(drop(1), first)
