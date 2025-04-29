
import { Control } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BidFormSection } from "./BidFormSection";
import { BidFormValues } from "@/types/supplier";

interface GeneralSectionProps {
  control: Control<BidFormValues>;
  selectedSupplier: any;
  supplierData: any[];
  onSupplierChange: (value: string) => void;
}

export function GeneralSection({ 
  control, 
  selectedSupplier, 
  supplierData, 
  onSupplierChange 
}: GeneralSectionProps) {
  return (
    <BidFormSection value="general" title="Informações Gerais">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="supplier"
          render={({ field }) => (
            <FormItem>
              <FormLabel>1. GENERAL: SUPPLIER</FormLabel>
              <Select 
                onValueChange={onSupplierChange} 
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o fornecedor" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {supplierData.map((supplier) => (
                    <SelectItem 
                      key={supplier.id} 
                      value={supplier.supplier}
                    >
                      {supplier.supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>2. GENERAL: Country</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="local"
          render={({ field }) => (
            <FormItem>
              <FormLabel>3. GENERAL: Local</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="incoterm"
          render={({ field }) => (
            <FormItem>
              <FormLabel>4. GENERAL: Incoterm</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="originAirport"
          render={({ field }) => (
            <FormItem>
              <FormLabel>5. GENERAL: Origin Airport</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="destination"
          render={({ field }) => (
            <FormItem>
              <FormLabel>6. GENERAL: Destination</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="currency"
          render={({ field }) => (
            <FormItem>
              <FormLabel>7. GENERAL: Currency</FormLabel>
              <FormControl>
                <Input {...field} readOnly={!!selectedSupplier} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="departureFrequency"
          render={({ field }) => (
            <FormItem>
              <FormLabel>8. GENERAL: Departure Frequency [Days per Week]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="departureDays"
          render={({ field }) => (
            <FormItem>
              <FormLabel>9. GENERAL: Departure [Days of the Week]</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Ex: Mon, Wed, Fri" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="transitTimeInland"
          render={({ field }) => (
            <FormItem>
              <FormLabel>10. GENERAL: Transit Time (Inland) [Days]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="transitTimeFreight"
          render={({ field }) => (
            <FormItem>
              <FormLabel>11. GENERAL: Transit Time (Freight) [Days]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="transitTimeDTA"
          render={({ field }) => (
            <FormItem>
              <FormLabel>12. GENERAL: Transit Time (DTA) [Days]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="totalTransitTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>13. GENERAL: Total Transit Time [Days]</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="freeTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>14. GENERAL: Free Time [Days]</FormLabel>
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
