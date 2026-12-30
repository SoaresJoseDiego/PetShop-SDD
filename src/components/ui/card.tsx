import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

function Card({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(
          'flex flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground md:p-7',
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: 'card' },
  })
}

export { Card }
