
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  FileSpreadsheet,
  Filter,
  RefreshCcw,
  FileText,
} from "lucide-react";
import * as XLSX from 'xlsx';

interface BidSummaryItem {
  id: string;
  bidId: string;
  supplierName: string;
  supplierCountry: string;
  supplierLocal: string;
  incoterm: string;
  originAirport: string;
  destination: string;
  currency: string;
  departureFrequency: string;
  departureDays: string;
  transitTimeInland: string;
  transitTimeFreight: string;
  transitTimeDTA: string;
  totalTransitTime: string;
  freeTime: string;
  
  // International Freight
  intlFreightCurrency: string;
  intlFreightMinimum: string;
  intlFreightFuelPerKg: string;
  intlFreightWeight0To45: string;
  intlFreightWeight46To100: string;
  intlFreightWeight101To300: string;
  intlFreightWeight301To500: string;
  intlFreightWeight501To1000: string;
  intlFreightWeightAbove1000: string;
  
  // Inland Charges
  inlandChargesCurrency: string;
  inlandChargesMinimum: string;
  inlandChargesWeight0To45: string;
  inlandChargesWeight46To100: string;
  inlandChargesWeight101To300: string;
  inlandChargesWeight301To500: string;
  inlandChargesWeight501To1000: string;
  inlandChargesWeightAbove1000: string;
  
  // Origin Charges
  originChargesCurrency: string;
  originChargesAirportTransferKg: string;
  originChargesAirportTransferMin: string;
  originChargesHandlingPerAWB: string;
  originChargesExportSecurityKg: string;
  originChargesExportSecurityMin: string;
  originChargesAWBFee: string;
  originChargesXRayKg: string;
  originChargesXRayMin: string;
  originChargesSCFPerAWB: string;
  originChargesSCFPerWR: string;
  originChargesENSAMS: string;
  originChargesTerminalHandlingKg: string;
  originChargesAssemblyFee: string;
  originChargesInAndOutKgWeek: string;
  originChargesInAndOutMin: string;
  
  // Destination Charges
  destChargesDestHandlingPerAWB: string;
  destChargesAdmFeePerAWB: string;
  destChargesCollectFeePercent: string;
  destChargesCollectFeeMin: string;
  destChargesRemotionKg: string;
  destChargesRemotionMin: string;
  destChargesAdValorem: string;
  
  // Additional
  additionalCosts: string;
  comments: string;
}

const mockSummaryData: BidSummaryItem[] = [
  {
    id: "1",
    bidId: "BID-2023-001",
    supplierName: "Transportes Brasil Ltda",
    supplierCountry: "Brasil",
    supplierLocal: "São Paulo",
    incoterm: "FOB",
    originAirport: "GRU",
    destination: "Miami",
    currency: "USD",
    departureFrequency: "5",
    departureDays: "Seg, Ter, Qua, Qui, Sex",
    transitTimeInland: "1",
    transitTimeFreight: "3",
    transitTimeDTA: "1",
    totalTransitTime: "5",
    freeTime: "3",
    
    // International Freight
    intlFreightCurrency: "USD",
    intlFreightMinimum: "150",
    intlFreightFuelPerKg: "0.85",
    intlFreightWeight0To45: "5.20",
    intlFreightWeight46To100: "4.85",
    intlFreightWeight101To300: "4.50",
    intlFreightWeight301To500: "4.30",
    intlFreightWeight501To1000: "4.10",
    intlFreightWeightAbove1000: "3.90",
    
    // Inland Charges
    inlandChargesCurrency: "USD",
    inlandChargesMinimum: "80",
    inlandChargesWeight0To45: "1.20",
    inlandChargesWeight46To100: "1.10",
    inlandChargesWeight101To300: "1.00",
    inlandChargesWeight301To500: "0.90",
    inlandChargesWeight501To1000: "0.85",
    inlandChargesWeightAbove1000: "0.80",
    
    // Origin Charges
    originChargesCurrency: "USD",
    originChargesAirportTransferKg: "0.03",
    originChargesAirportTransferMin: "45",
    originChargesHandlingPerAWB: "75",
    originChargesExportSecurityKg: "0.015",
    originChargesExportSecurityMin: "25",
    originChargesAWBFee: "35",
    originChargesXRayKg: "0.10",
    originChargesXRayMin: "20",
    originChargesSCFPerAWB: "45",
    originChargesSCFPerWR: "15",
    originChargesENSAMS: "35",
    originChargesTerminalHandlingKg: "0.15",
    originChargesAssemblyFee: "30",
    originChargesInAndOutKgWeek: "0.25",
    originChargesInAndOutMin: "50",
    
    // Destination Charges
    destChargesDestHandlingPerAWB: "85",
    destChargesAdmFeePerAWB: "30",
    destChargesCollectFeePercent: "5",
    destChargesCollectFeeMin: "50",
    destChargesRemotionKg: "0.05",
    destChargesRemotionMin: "35",
    destChargesAdValorem: "0.5%",
    
    // Additional
    additionalCosts: "Taxa de segurança: USD 15",
    comments: "Proposta válida por 30 dias."
  },
  {
    id: "2",
    bidId: "BID-2023-001",
    supplierName: "Global Logistics Inc",
    supplierCountry: "EUA",
    supplierLocal: "Nova York",
    incoterm: "CIF",
    originAirport: "JFK",
    destination: "São Paulo",
    currency: "USD",
    departureFrequency: "3",
    departureDays: "Seg, Qua, Sex",
    transitTimeInland: "1",
    transitTimeFreight: "4",
    transitTimeDTA: "1",
    totalTransitTime: "6",
    freeTime: "2",
    
    // International Freight
    intlFreightCurrency: "USD",
    intlFreightMinimum: "175",
    intlFreightFuelPerKg: "0.90",
    intlFreightWeight0To45: "5.50",
    intlFreightWeight46To100: "5.10",
    intlFreightWeight101To300: "4.75",
    intlFreightWeight301To500: "4.40",
    intlFreightWeight501To1000: "4.20",
    intlFreightWeightAbove1000: "4.00",
    
    // Inland Charges
    inlandChargesCurrency: "USD",
    inlandChargesMinimum: "95",
    inlandChargesWeight0To45: "1.30",
    inlandChargesWeight46To100: "1.20",
    inlandChargesWeight101To300: "1.10",
    inlandChargesWeight301To500: "1.00",
    inlandChargesWeight501To1000: "0.95",
    inlandChargesWeightAbove1000: "0.90",
    
    // Origin Charges
    originChargesCurrency: "USD",
    originChargesAirportTransferKg: "0.04",
    originChargesAirportTransferMin: "50",
    originChargesHandlingPerAWB: "80",
    originChargesExportSecurityKg: "0.018",
    originChargesExportSecurityMin: "30",
    originChargesAWBFee: "40",
    originChargesXRayKg: "0.12",
    originChargesXRayMin: "22",
    originChargesSCFPerAWB: "50",
    originChargesSCFPerWR: "18",
    originChargesENSAMS: "40",
    originChargesTerminalHandlingKg: "0.18",
    originChargesAssemblyFee: "35",
    originChargesInAndOutKgWeek: "0.28",
    originChargesInAndOutMin: "55",
    
    // Destination Charges
    destChargesDestHandlingPerAWB: "90",
    destChargesAdmFeePerAWB: "35",
    destChargesCollectFeePercent: "5.5",
    destChargesCollectFeeMin: "55",
    destChargesRemotionKg: "0.06",
    destChargesRemotionMin: "40",
    destChargesAdValorem: "0.6%",
    
    // Additional
    additionalCosts: "Inspeção aduaneira: USD 25",
    comments: "Possibilidade de negociação para volumes maiores."
  },
];

export default function BidSummary() {
  const { toast } = useToast();
  const [selectedBid, setSelectedBid] = useState<string>("all");
  const [filteredData, setFilteredData] = useState<BidSummaryItem[]>(mockSummaryData);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedView, setExpandedView] = useState(false);

  const uniqueBids = Array.from(new Set(mockSummaryData.map(item => item.bidId)));

  const handleBidFilterChange = (value: string) => {
    setSelectedBid(value);
    
    if (value === "all") {
      setFilteredData(mockSummaryData);
    } else {
      setFilteredData(mockSummaryData.filter(item => item.bidId === value));
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Dados atualizados",
        description: "As propostas foram atualizadas com sucesso.",
      });
    }, 1000);
  };

  const downloadCSV = () => {
    const headers = [
      "ID da Concorrência",
      "1. GENERAL: SUPPLIER",
      "2. GENERAL: Country",
      "3. GENERAL: Local",
      "4. GENERAL: Incoterm",
      "5. GENERAL: Origin Airport",
      "6. GENERAL: Destination",
      "7. GENERAL: Currency",
      "8. GENERAL: Departure Frequency [Days per Week]",
      "9. GENERAL: Departure [Days of the Week]",
      "10. GENERAL: Transit Time (Inland) [Days]",
      "11. GENERAL: Transit Time (Freight) [Days]",
      "12. GENERAL: Transit Time (DTA) [Days]",
      "13. GENERAL: Total Transit Time [Days]",
      "14. GENERAL: Free Time [Days]",
      "15. INTERNATIONAL FREIGHT: Currency2",
      "16. INTERNATIONAL FREIGHT: Minimum",
      "17. INTERNATIONAL FREIGHT: Fuel Per Kg",
      "18. INTERNATIONAL FREIGHT: 0 - 45 Kg",
      "19. INTERNATIONAL FREIGHT: 46 - 100 Kg",
      "20. INTERNATIONAL FREIGHT: 101 - 300 Kg",
      "21. INTERNATIONAL FREIGHT: 301 - 500 Kg",
      "22. INTERNATIONAL FREIGHT: 501 - 1000 Kg",
      "23. INTERNATIONAL FREIGHT: > 1000 Kg",
      "24. INLAND CHARGES: Currency3",
      "25. INLAND CHARGES: Minimum2",
      "26. INLAND CHARGES: 0 - 45 Kg2",
      "27. INLAND CHARGES: 46 - 100 Kg2",
      "28. INLAND CHARGES: 101 - 300 Kg2",
      "29. INLAND CHARGES: 301 - 500 Kg2",
      "30. INLAND CHARGES: 501 - 1000 Kg2",
      "31. INLAND CHARGES: > 1000 Kg2",
      "32. ORIGIN CHARGES: Currency4",
      "33. ORIGIN CHARGES: Airport Transfer (Kg)",
      "34. ORIGIN CHARGES: Airport Transfer (Min)",
      "35. ORIGIN CHARGES: Handling - Per AWB",
      "36. ORIGIN CHARGES: Export Security (Kg)",
      "37. ORIGIN CHARGES: Export Security (Min)",
      "38. ORIGIN CHARGES: AWB Fee Per AWB",
      "39. ORIGIN CHARGES: X Ray - Per Kg",
      "40. ORIGIN CHARGES: X Ray - Min",
      "41. ORIGIN CHARGES: SCF - Per AWB",
      "42. ORIGIN CHARGES: SCF - Per WR",
      "43. ORIGIN CHARGES: ENS / AMS Fee Per AWB",
      "44. ORIGIN CHARGES: Terminal Handling (Kg)",
      "45. ORIGIN CHARGES: Assembly Fee Per MR",
      "46. ORIGIN CHARGES: In & Out - Per Kg/Week",
      "47. ORIGIN CHARGES: In & Out - Min",
      "48. DESTINATION CHARGES (USD): Destination Handling - Per AWB",
      "49. DESTINATION CHARGES (USD): Adm Fee - Per AWB",
      "50. DESTINATION CHARGES (USD): Collect Fee - Per AWB [%]",
      "51. DESTINATION CHARGES (USD): Collect Fee - Min",
      "52. DESTINATION CHARGES (USD): Remotion - Per Kg",
      "53. DESTINATION CHARGES (USD): Remotion - Min",
      "54. DESTINATION CHARGES (USD): Ad Valorem [%]",
      "55. ADD: Additional Costs",
      "56. ADD: Comments"
    ].join(",");

    const csvRows = filteredData.map(item => {
      const values = [
        item.bidId,
        item.supplierName,
        item.supplierCountry,
        item.supplierLocal,
        item.incoterm,
        item.originAirport,
        item.destination,
        item.currency,
        item.departureFrequency,
        item.departureDays,
        item.transitTimeInland,
        item.transitTimeFreight,
        item.transitTimeDTA,
        item.totalTransitTime,
        item.freeTime,
        item.intlFreightCurrency,
        item.intlFreightMinimum,
        item.intlFreightFuelPerKg,
        item.intlFreightWeight0To45,
        item.intlFreightWeight46To100,
        item.intlFreightWeight101To300,
        item.intlFreightWeight301To500,
        item.intlFreightWeight501To1000,
        item.intlFreightWeightAbove1000,
        item.inlandChargesCurrency,
        item.inlandChargesMinimum,
        item.inlandChargesWeight0To45,
        item.inlandChargesWeight46To100,
        item.inlandChargesWeight101To300,
        item.inlandChargesWeight301To500,
        item.inlandChargesWeight501To1000,
        item.inlandChargesWeightAbove1000,
        item.originChargesCurrency,
        item.originChargesAirportTransferKg,
        item.originChargesAirportTransferMin,
        item.originChargesHandlingPerAWB,
        item.originChargesExportSecurityKg,
        item.originChargesExportSecurityMin,
        item.originChargesAWBFee,
        item.originChargesXRayKg,
        item.originChargesXRayMin,
        item.originChargesSCFPerAWB,
        item.originChargesSCFPerWR,
        item.originChargesENSAMS,
        item.originChargesTerminalHandlingKg,
        item.originChargesAssemblyFee,
        item.originChargesInAndOutKgWeek,
        item.originChargesInAndOutMin,
        item.destChargesDestHandlingPerAWB,
        item.destChargesAdmFeePerAWB,
        item.destChargesCollectFeePercent,
        item.destChargesCollectFeeMin,
        item.destChargesRemotionKg,
        item.destChargesRemotionMin,
        item.destChargesAdValorem,
        item.additionalCosts,
        `"${item.comments}"`
      ];
      
      return values.join(",");
    });

    const csvContent = [headers, ...csvRows].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    
    link.setAttribute("href", url);
    link.setAttribute("download", `propostas-${selectedBid !== "all" ? selectedBid : "todas"}.csv`);
    link.style.visibility = "hidden";
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Download iniciado",
      description: "O arquivo CSV foi gerado com sucesso.",
    });
  };

  const downloadXLSX = () => {
    const xlsxData = filteredData.map(item => ({
      "ID da Concorrência": item.bidId,
      "1. GENERAL: SUPPLIER": item.supplierName,
      "2. GENERAL: Country": item.supplierCountry,
      "3. GENERAL: Local": item.supplierLocal,
      "4. GENERAL: Incoterm": item.incoterm,
      "5. GENERAL: Origin Airport": item.originAirport,
      "6. GENERAL: Destination": item.destination,
      "7. GENERAL: Currency": item.currency,
      "8. GENERAL: Departure Frequency [Days per Week]": item.departureFrequency,
      "9. GENERAL: Departure [Days of the Week]": item.departureDays,
      "10. GENERAL: Transit Time (Inland) [Days]": item.transitTimeInland,
      "11. GENERAL: Transit Time (Freight) [Days]": item.transitTimeFreight,
      "12. GENERAL: Transit Time (DTA) [Days]": item.transitTimeDTA,
      "13. GENERAL: Total Transit Time [Days]": item.totalTransitTime,
      "14. GENERAL: Free Time [Days]": item.freeTime,
      "15. INTERNATIONAL FREIGHT: Currency2": item.intlFreightCurrency,
      "16. INTERNATIONAL FREIGHT: Minimum": item.intlFreightMinimum,
      "17. INTERNATIONAL FREIGHT: Fuel Per Kg": item.intlFreightFuelPerKg,
      "18. INTERNATIONAL FREIGHT: 0 - 45 Kg": item.intlFreightWeight0To45,
      "19. INTERNATIONAL FREIGHT: 46 - 100 Kg": item.intlFreightWeight46To100,
      "20. INTERNATIONAL FREIGHT: 101 - 300 Kg": item.intlFreightWeight101To300,
      "21. INTERNATIONAL FREIGHT: 301 - 500 Kg": item.intlFreightWeight301To500,
      "22. INTERNATIONAL FREIGHT: 501 - 1000 Kg": item.intlFreightWeight501To1000,
      "23. INTERNATIONAL FREIGHT: > 1000 Kg": item.intlFreightWeightAbove1000,
      "24. INLAND CHARGES: Currency3": item.inlandChargesCurrency,
      "25. INLAND CHARGES: Minimum2": item.inlandChargesMinimum,
      "26. INLAND CHARGES: 0 - 45 Kg2": item.inlandChargesWeight0To45,
      "27. INLAND CHARGES: 46 - 100 Kg2": item.inlandChargesWeight46To100,
      "28. INLAND CHARGES: 101 - 300 Kg2": item.inlandChargesWeight101To300,
      "29. INLAND CHARGES: 301 - 500 Kg2": item.inlandChargesWeight301To500,
      "30. INLAND CHARGES: 501 - 1000 Kg2": item.inlandChargesWeight501To1000,
      "31. INLAND CHARGES: > 1000 Kg2": item.inlandChargesWeightAbove1000,
      "32. ORIGIN CHARGES: Currency4": item.originChargesCurrency,
      "33. ORIGIN CHARGES: Airport Transfer (Kg)": item.originChargesAirportTransferKg,
      "34. ORIGIN CHARGES: Airport Transfer (Min)": item.originChargesAirportTransferMin,
      "35. ORIGIN CHARGES: Handling - Per AWB": item.originChargesHandlingPerAWB,
      "36. ORIGIN CHARGES: Export Security (Kg)": item.originChargesExportSecurityKg,
      "37. ORIGIN CHARGES: Export Security (Min)": item.originChargesExportSecurityMin,
      "38. ORIGIN CHARGES: AWB Fee Per AWB": item.originChargesAWBFee,
      "39. ORIGIN CHARGES: X Ray - Per Kg": item.originChargesXRayKg,
      "40. ORIGIN CHARGES: X Ray - Min": item.originChargesXRayMin,
      "41. ORIGIN CHARGES: SCF - Per AWB": item.originChargesSCFPerAWB,
      "42. ORIGIN CHARGES: SCF - Per WR": item.originChargesSCFPerWR,
      "43. ORIGIN CHARGES: ENS / AMS Fee Per AWB": item.originChargesENSAMS,
      "44. ORIGIN CHARGES: Terminal Handling (Kg)": item.originChargesTerminalHandlingKg,
      "45. ORIGIN CHARGES: Assembly Fee Per MR": item.originChargesAssemblyFee,
      "46. ORIGIN CHARGES: In & Out - Per Kg/Week": item.originChargesInAndOutKgWeek,
      "47. ORIGIN CHARGES: In & Out - Min": item.originChargesInAndOutMin,
      "48. DESTINATION CHARGES (USD): Destination Handling - Per AWB": item.destChargesDestHandlingPerAWB,
      "49. DESTINATION CHARGES (USD): Adm Fee - Per AWB": item.destChargesAdmFeePerAWB,
      "50. DESTINATION CHARGES (USD): Collect Fee - Per AWB [%]": item.destChargesCollectFeePercent,
      "51. DESTINATION CHARGES (USD): Collect Fee - Min": item.destChargesCollectFeeMin,
      "52. DESTINATION CHARGES (USD): Remotion - Per Kg": item.destChargesRemotionKg,
      "53. DESTINATION CHARGES (USD): Remotion - Min": item.destChargesRemotionMin,
      "54. DESTINATION CHARGES (USD): Ad Valorem [%]": item.destChargesAdValorem,
      "55. ADD: Additional Costs": item.additionalCosts,
      "56. ADD: Comments": item.comments
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(xlsxData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Propostas");
    
    XLSX.writeFile(workbook, `propostas-${selectedBid !== "all" ? selectedBid : "todas"}.xlsx`);
    
    toast({
      title: "Download iniciado",
      description: "O arquivo XLSX foi gerado com sucesso.",
    });
  };

  const viewDetails = (item: BidSummaryItem) => {
    toast({
      title: "Detalhes da proposta",
      description: `Detalhes completos da proposta de ${item.supplierName} para ${item.originAirport} → ${item.destination}.`,
    });
  };

  return (
    <Layout>
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Compilador de Propostas</CardTitle>
              <CardDescription>
                Visualize e compare todas as propostas recebidas dos concorrentes
              </CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select
                  value={selectedBid}
                  onValueChange={handleBidFilterChange}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filtrar por concorrência" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as concorrências</SelectItem>
                    {uniqueBids.map(bid => (
                      <SelectItem key={bid} value={bid}>{bid}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  disabled={isLoading}
                >
                  <RefreshCcw className="h-4 w-4 mr-2" />
                  Atualizar
                </Button>
                <div className="flex gap-2">
                  <Button onClick={downloadCSV} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                  <Button onClick={downloadXLSX}>
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    XLSX
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center mt-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setExpandedView(!expandedView)}
              className="gap-2"
            >
              <FileText className="h-4 w-4" />
              {expandedView ? "Visualização Compacta" : "Visualização Detalhada"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">ID Concorrência</TableHead>
                  <TableHead className="whitespace-nowrap">1. Concorrente</TableHead>
                  <TableHead className="whitespace-nowrap">2. País</TableHead>
                  <TableHead className="whitespace-nowrap">3. Local</TableHead>
                  <TableHead className="whitespace-nowrap">4. Incoterm</TableHead>
                  <TableHead className="whitespace-nowrap">5. Aeroporto Origem</TableHead>
                  <TableHead className="whitespace-nowrap">6. Destino</TableHead>
                  <TableHead className="whitespace-nowrap">7. Moeda</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">8. Frequência Partida [Dias/Semana]</TableHead>
                      <TableHead className="whitespace-nowrap">9. Dias de Partida</TableHead>
                      <TableHead className="whitespace-nowrap">10. Tempo Trânsito (Terrestre) [Dias]</TableHead>
                      <TableHead className="whitespace-nowrap">11. Tempo Trânsito (Frete) [Dias]</TableHead>
                      <TableHead className="whitespace-nowrap">12. Tempo Trânsito (DTA) [Dias]</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">13. Tempo Total [Dias]</TableHead>
                  <TableHead className="whitespace-nowrap">14. Free Time [Dias]</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">15. Moeda Frete Int.</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">16. Frete Int. (Mínimo)</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">17. Combustível Por Kg</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">18. Frete Int. (0-45kg)</TableHead>
                  <TableHead className="whitespace-nowrap">19. Frete Int. (46-100kg)</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">20. Frete Int. (101-300kg)</TableHead>
                      <TableHead className="whitespace-nowrap">21. Frete Int. (301-500kg)</TableHead>
                      <TableHead className="whitespace-nowrap">22. Frete Int. (501-1000kg)</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">23. Frete Int. (&gt;1000kg)</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">24. Moeda Encargos Terrestres</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">25. Enc. Terrestres (Mín)</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">26. Enc. Terrestres (0-45kg)</TableHead>
                      <TableHead className="whitespace-nowrap">27. Enc. Terrestres (46-100kg)</TableHead>
                      <TableHead className="whitespace-nowrap">28. Enc. Terrestres (101-300kg)</TableHead>
                      <TableHead className="whitespace-nowrap">29. Enc. Terrestres (301-500kg)</TableHead>
                      <TableHead className="whitespace-nowrap">30. Enc. Terrestres (501-1000kg)</TableHead>
                      <TableHead className="whitespace-nowrap">31. Enc. Terrestres (&gt;1000kg)</TableHead>
                      <TableHead className="whitespace-nowrap">32. Moeda Encargos Origem</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">33. Airport Transfer (Kg)</TableHead>
                  <TableHead className="whitespace-nowrap">34. Airport Transfer (Mín)</TableHead>
                  <TableHead className="whitespace-nowrap">35. Handling - Per AWB</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">36. Export Security (Kg)</TableHead>
                      <TableHead className="whitespace-nowrap">37. Export Security (Mín)</TableHead>
                      <TableHead className="whitespace-nowrap">38. AWB Fee Per AWB</TableHead>
                      <TableHead className="whitespace-nowrap">39. X-Ray - Per Kg</TableHead>
                      <TableHead className="whitespace-nowrap">40. X-Ray - Mín</TableHead>
                      <TableHead className="whitespace-nowrap">41. SCF - Per AWB</TableHead>
                      <TableHead className="whitespace-nowrap">42. SCF - Per WR</TableHead>
                      <TableHead className="whitespace-nowrap">43. ENS/AMS Fee Per AWB</TableHead>
                      <TableHead className="whitespace-nowrap">44. Terminal Handling (Kg)</TableHead>
                      <TableHead className="whitespace-nowrap">45. Assembly Fee Per MR</TableHead>
                      <TableHead className="whitespace-nowrap">46. In & Out - Per Kg/Week</TableHead>
                      <TableHead className="whitespace-nowrap">47. In & Out - Mín</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">48. Destination Handling</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">49. ADM Fee</TableHead>
                      <TableHead className="whitespace-nowrap">50. Collect Fee [%]</TableHead>
                      <TableHead className="whitespace-nowrap">51. Collect Fee - Mín</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">52. Remotion - Per Kg</TableHead>
                  <TableHead className="whitespace-nowrap">53. Remotion - Mín</TableHead>
                  
                  {expandedView && (
                    <>
                      <TableHead className="whitespace-nowrap">54. Ad Valorem [%]</TableHead>
                      <TableHead className="whitespace-nowrap">55. Custos Adicionais</TableHead>
                      <TableHead className="whitespace-nowrap">56. Comentários</TableHead>
                    </>
                  )}
                  
                  <TableHead className="whitespace-nowrap">Detalhes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={expandedView ? 57 : 20} className="text-center py-6 text-muted-foreground">
                      Nenhuma proposta encontrada para os filtros selecionados.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.bidId}</TableCell>
                      <TableCell>{item.supplierName}</TableCell>
                      <TableCell>{item.supplierCountry}</TableCell>
                      <TableCell>{item.supplierLocal}</TableCell>
                      <TableCell>{item.incoterm}</TableCell>
                      <TableCell>{item.originAirport}</TableCell>
                      <TableCell>{item.destination}</TableCell>
                      <TableCell>{item.currency}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.departureFrequency}</TableCell>
                          <TableCell>{item.departureDays}</TableCell>
                          <TableCell>{item.transitTimeInland}</TableCell>
                          <TableCell>{item.transitTimeFreight}</TableCell>
                          <TableCell>{item.transitTimeDTA}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.totalTransitTime}</TableCell>
                      <TableCell>{item.freeTime}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.intlFreightCurrency}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.intlFreightMinimum}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.intlFreightFuelPerKg}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.intlFreightWeight0To45}</TableCell>
                      <TableCell>{item.intlFreightWeight46To100}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.intlFreightWeight101To300}</TableCell>
                          <TableCell>{item.intlFreightWeight301To500}</TableCell>
                          <TableCell>{item.intlFreightWeight501To1000}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.intlFreightWeightAbove1000}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.inlandChargesCurrency}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.inlandChargesMinimum}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.inlandChargesWeight0To45}</TableCell>
                          <TableCell>{item.inlandChargesWeight46To100}</TableCell>
                          <TableCell>{item.inlandChargesWeight101To300}</TableCell>
                          <TableCell>{item.inlandChargesWeight301To500}</TableCell>
                          <TableCell>{item.inlandChargesWeight501To1000}</TableCell>
                          <TableCell>{item.inlandChargesWeightAbove1000}</TableCell>
                          <TableCell>{item.originChargesCurrency}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.originChargesAirportTransferKg}</TableCell>
                      <TableCell>{item.originChargesAirportTransferMin}</TableCell>
                      <TableCell>{item.originChargesHandlingPerAWB}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.originChargesExportSecurityKg}</TableCell>
                          <TableCell>{item.originChargesExportSecurityMin}</TableCell>
                          <TableCell>{item.originChargesAWBFee}</TableCell>
                          <TableCell>{item.originChargesXRayKg}</TableCell>
                          <TableCell>{item.originChargesXRayMin}</TableCell>
                          <TableCell>{item.originChargesSCFPerAWB}</TableCell>
                          <TableCell>{item.originChargesSCFPerWR}</TableCell>
                          <TableCell>{item.originChargesENSAMS}</TableCell>
                          <TableCell>{item.originChargesTerminalHandlingKg}</TableCell>
                          <TableCell>{item.originChargesAssemblyFee}</TableCell>
                          <TableCell>{item.originChargesInAndOutKgWeek}</TableCell>
                          <TableCell>{item.originChargesInAndOutMin}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.destChargesDestHandlingPerAWB}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.destChargesAdmFeePerAWB}</TableCell>
                          <TableCell>{item.destChargesCollectFeePercent}</TableCell>
                          <TableCell>{item.destChargesCollectFeeMin}</TableCell>
                        </>
                      )}
                      
                      <TableCell>{item.destChargesRemotionKg}</TableCell>
                      <TableCell>{item.destChargesRemotionMin}</TableCell>
                      
                      {expandedView && (
                        <>
                          <TableCell>{item.destChargesAdValorem}</TableCell>
                          <TableCell>{item.additionalCosts}</TableCell>
                          <TableCell>{item.comments}</TableCell>
                        </>
                      )}
                      
                      <TableCell>
                        <Button
                          variant="ghost" 
                          size="sm"
                          onClick={() => viewDetails(item)}
                        >
                          <FileSpreadsheet className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
}
