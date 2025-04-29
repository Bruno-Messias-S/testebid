
import { Control } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { BidFormSection } from "./BidFormSection";
import { BidFormValues } from "@/types/supplier";

interface AdditionalSectionProps {
  control: Control<BidFormValues>;
}

export function AdditionalSection({ control }: AdditionalSectionProps) {
  return (
    <BidFormSection value="additional" title="Informações Adicionais">
      <div className="grid grid-cols-1 gap-4">
        <FormField
          control={control}
          name="additionalCosts"
          render={({ field }) => (
            <FormItem>
              <FormLabel>55. ADD: Additional Costs</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="comments"
          render={({ field }) => (
            <FormItem>
              <FormLabel>56. ADD: Comments</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </BidFormSection>
  );
}
