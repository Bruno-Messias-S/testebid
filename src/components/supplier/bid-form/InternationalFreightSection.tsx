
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

interface InternationalFreightSectionProps {
  control: Control<BidFormValues>;
}

export function InternationalFreightSection({ control }: InternationalFreightSectionProps) {
  return (
    <BidFormSection value="international" title="Frete Internacional">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="currency2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>15. INTERNATIONAL FREIGHT: Currency</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="minimum"
          render={({ field }) => (
            <FormItem>
              <FormLabel>16. INTERNATIONAL FREIGHT: Minimum</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="fuelPerKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>17. INTERNATIONAL FREIGHT: Fuel Per Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight0To45"
          render={({ field }) => (
            <FormItem>
              <FormLabel>18. INTERNATIONAL FREIGHT: 0 - 45 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight46To100"
          render={({ field }) => (
            <FormItem>
              <FormLabel>19. INTERNATIONAL FREIGHT: 46 - 100 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight101To300"
          render={({ field }) => (
            <FormItem>
              <FormLabel>20. INTERNATIONAL FREIGHT: 101 - 300 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight301To500"
          render={({ field }) => (
            <FormItem>
              <FormLabel>21. INTERNATIONAL FREIGHT: 301 - 500 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight501To1000"
          render={({ field }) => (
            <FormItem>
              <FormLabel>22. INTERNATIONAL FREIGHT: 501 - 1000 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weightAbove1000"
          render={({ field }) => (
            <FormItem>
              <FormLabel>23. INTERNATIONAL FREIGHT: &gt; 1000 Kg</FormLabel>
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
