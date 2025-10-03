import { debounce, type DebouncedFunc } from 'lodash';

export const createDebouncedFetcher = (
  fetcher: (data?: any) => void,
  delay: number = 300
) => {
  return debounce(fetcher, delay);
};

type AnyFunc = (...args: any[]) => any;

export function createDebouncedFunction<F extends AnyFunc>(
  fn: F,
  delay = 500
): DebouncedFunc<F> {
  return debounce(fn, delay);
}
