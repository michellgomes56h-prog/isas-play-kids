"use client";
import * as A from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
export function Faq({ items }: { items: string[][] }) {
  return (
    <A.Root type="single" collapsible>
      {items.map(([q, a]) => (
        <A.Item className="faq-item" key={q} value={q}>
          <A.Header>
            <A.Trigger>
              {q}
              <ChevronDown size={19} />
            </A.Trigger>
          </A.Header>
          <A.Content className="faq-answer">
            <p>{a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
