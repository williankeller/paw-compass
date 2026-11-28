import { Fragment, type ReactNode } from "react";

/**
 * Like fmt(), but placeholders can be React elements (links, <strong>), so a
 * translated sentence can keep a link in the middle:
 *   rich("Call {vet} now", { vet: <a href="tel:...">your vet</a> })
 */
export function rich(template: string, values: Record<string, ReactNode>): ReactNode {
  return template.split(/(\{\w+\})/g).map((part, i) => {
    const key = part.match(/^\{(\w+)\}$/)?.[1];
    return <Fragment key={i}>{key && key in values ? values[key] : part}</Fragment>;
  });
}
