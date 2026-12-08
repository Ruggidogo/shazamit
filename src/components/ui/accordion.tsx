/**
 * Accordion di shadcn/ui (installato dal registro 21st.dev), adattato ai token Shazam:
 * filetti al posto delle card, domanda in serif, segno + / − rosso.
 */
import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => <AccordionPrimitive.Item ref={ref} className={cn('border-b border-border-strong', className)} {...props} />);
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'group flex min-h-11 flex-1 cursor-pointer items-start justify-between gap-6 py-6 text-left font-display text-h4 text-fg transition-colors hover:text-brand-blue',
        className,
      )}
      {...props}
    >
      {children}
      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent" aria-hidden="true">
        <Plus size={16} strokeWidth={2.5} className="transition-transform group-data-open:rotate-45" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    // Sempre nel DOM (nascosto quando chiuso): le risposte restano nell'HTML statico per Google
    forceMount
    className="overflow-hidden data-closed:hidden data-open:animate-accordion-down"
    {...props}
  >
    <div className={cn('pb-6 pr-12 text-body-lg text-fg-muted', className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
