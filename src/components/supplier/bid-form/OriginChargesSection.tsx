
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

interface OriginChargesSectionProps {
  control: Control<BidFormValues>;
}

export function OriginChargesSection({ control }: OriginChargesSectionProps) {
  return (
    <BidFormSection value="origin" title="Encargos de Origem">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="currency4"
          render={({ field }) => (
            <FormItem>
              <FormLabel>32. ORIGIN CHARGES: Currency</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="airportTransferKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>33. ORIGIN CHARGES: Airport Transfer (Kg)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="airportTransferMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>34. ORIGIN CHARGES: Airport Transfer (Min)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="handlingPerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>35. ORIGIN CHARGES: Handling - Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="exportSecurityKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>36. ORIGIN CHARGES: Export Security (Kg)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="exportSecurityMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>37. ORIGIN CHARGES: Export Security (Min)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="awbFeePerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>38. ORIGIN CHARGES: AWB Fee Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xRayPerKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>39. ORIGIN CHARGES: X Ray - Per Kg</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xRayMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>40. ORIGIN CHARGES: X Ray - Min</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="scfPerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>41. ORIGIN CHARGES: SCF - Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="scfPerWR"
          render={({ field }) => (
            <FormItem>
              <FormLabel>42. ORIGIN CHARGES: SCF - Per WR</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="ensAmsFeePerAWB"
          render={({ field }) => (
            <FormItem>
              <FormLabel>43. ORIGIN CHARGES: ENS / AMS Fee Per AWB</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="terminalHandlingKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>44. ORIGIN CHARGES: Terminal Handling (Kg)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="assemblyFeePerMR"
          render={({ field }) => (
            <FormItem>
              <FormLabel>45. ORIGIN CHARGES: Assembly Fee Per MR</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="inAndOutPerKgWeek"
          render={({ field }) => (
            <FormItem>
              <FormLabel>46. ORIGIN CHARGES: In & Out - Per Kg/Week</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="inAndOutMin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>47. ORIGIN CHARGES: In & Out - Min</FormLabel>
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
