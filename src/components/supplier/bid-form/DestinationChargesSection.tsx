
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

interface DestinationChargesSectionProps {
  control: Control<BidFormValues>;
}

export function DestinationChargesSection({ control }: DestinationChargesSectionProps) {
  return (
    <BidFormSection value="destination" title="Encargos de Destino">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="destinationHandlingPerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>48. DESTINATION CHARGES (USD): Destination Handling - Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="admFeePerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>49. DESTINATION CHARGES (USD): Adm Fee - Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="collectFeePerAWBPercent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>50. DESTINATION CHARGES (USD): Collect Fee - Per AWB [%]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="collectFeeMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>51. DESTINATION CHARGES (USD): Collect Fee - Min</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="remotionPerKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>52. DESTINATION CHARGES (USD): Remotion - Per Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="remotionMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>53. DESTINATION CHARGES (USD): Remotion - Min</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="adValorem"
          render={({ field }) => (
            <FormItem>
              <FormLabel>54. DESTINATION CHARGES (USD): Ad Valorem [%]</FormLabel>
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
