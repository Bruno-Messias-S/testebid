
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { BidEntry } from "@/types/supplier";

interface MultipleBidEntriesProps {
  currentEntry: string;
  entries: BidEntry[];
  onAddEntry: () => void;
  onRemoveEntry: (id: string) => void;
  onSelectEntry: (id: string) => void;
}

export function MultipleBidEntries({
  currentEntry,
  entries,
  onAddEntry,
  onRemoveEntry,
  onSelectEntry,
}: MultipleBidEntriesProps) {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleRemoveEntry = (id: string) => {
    if (entries.length <= 1) {
      toast({
        title: "Não é possível remover",
        description: "Você precisa ter pelo menos uma rota na proposta.",
        variant: "destructive",
      });
      return;
    }

    setIsDeleting(true);
    
    // Set a small timeout to allow for animation/feedback
    setTimeout(() => {
      onRemoveEntry(id);
      setIsDeleting(false);
    }, 300);
  };

  return (
    <div className="mb-6 border rounded-md">
      <div className="p-4 bg-muted/30 border-b flex justify-between items-center">
        <h3 className="font-medium">Rotas/Destinos</h3>
        <Button 
          onClick={onAddEntry} 
          variant="outline" 
          size="sm"
        >
          <Plus className="h-4 w-4 mr-1" /> Adicionar Rota
        </Button>
      </div>
      
      <ScrollArea className="w-full" style={{ maxHeight: entries.length > 3 ? '200px' : 'auto' }}>
        <Tabs value={currentEntry} onValueChange={onSelectEntry} className="w-full">
          <div className="px-4 pt-2">
            <TabsList className="w-full h-auto flex-wrap justify-start bg-transparent space-x-2 space-y-2">
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-center">
                  <TabsTrigger 
                    value={entry.id}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground relative"
                  >
                    {entry.label || entry.supplier || `Rota ${entries.indexOf(entry) + 1}`}
                    
                    {entries.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 absolute -right-3 -top-2 opacity-70 hover:opacity-100 text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveEntry(entry.id);
                        }}
                        disabled={isDeleting}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </TabsTrigger>
                </div>
              ))}
            </TabsList>
          </div>
          
          {entries.map((entry) => (
            <TabsContent key={entry.id} value={entry.id} className="mt-0 pt-4">
              {/* Content will be managed by parent component */}
            </TabsContent>
          ))}
        </Tabs>
      </ScrollArea>
    </div>
  );
}
