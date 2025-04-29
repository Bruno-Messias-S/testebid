
import { ReactNode } from "react";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface BidFormSectionProps {
  value: string;
  title: string;
  children: ReactNode;
}

export function BidFormSection({ value, title, children }: BidFormSectionProps) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="text-lg font-semibold">
        {title}
      </AccordionTrigger>
      <AccordionContent>{children}</AccordionContent>
    </AccordionItem>
  );
}
