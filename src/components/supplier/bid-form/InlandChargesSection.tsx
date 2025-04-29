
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

interface InlandChargesSectionProps {
  control: Control<BidFormValues>;
}

export function InlandChargesSection({ control }: InlandChargesSectionProps) {
  return (
    <BidFormSection value="inland" title="Encargos Terrestres">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="currency3"
          render={({ field }) => (
            <FormItem>
              <FormLabel>24. INLAND CHARGES: Currency</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="minimum2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>25. INLAND CHARGES: Minimum</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight0To45_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>26. INLAND CHARGES: 0 - 45 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight46To100_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>27. INLAND CHARGES: 46 - 100 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight101To300_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>28. INLAND CHARGES: 101 - 300 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight301To500_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>29. INLAND CHARGES: 301 - 500 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weight501To1000_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>30. INLAND CHARGES: 501 - 1000 Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="weightAbove1000_2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>31. INLAND CHARGES: &gt; 1000 Kg</FormLabel>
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
