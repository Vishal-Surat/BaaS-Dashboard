import { useState } from "react";
import { useRoute } from "wouter";
import { useTables, useAddRow, useDeleteRow } from "@/hooks/use-database";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Trash2, Database as DbIcon, FileJson } from "lucide-react";

export default function Database() {
  const [, params] = useRoute("/projects/:id/database");
  const projectId = params?.id || "";
  const { data: tables, isLoading } = useTables(projectId);
  const { mutate: addRow, isPending: isAdding } = useAddRow();
  const { mutate: deleteRow } = useDeleteRow();

  const [selectedTableId, setSelectedTableId] = useState<string>("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newRowData, setNewRowData] = useState<Record<string, string>>({});

  // Auto-select first table when loaded
  if (tables && tables.length > 0 && !selectedTableId) {
    setSelectedTableId(tables[0].id);
  }

  const activeTable = tables?.find(t => t.id === selectedTableId);

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTable) return;
    
    // Convert types loosely for the mock
    const processedRow = { ...newRowData };
    activeTable.columns.forEach(col => {
      if (col.type === 'number' && processedRow[col.name]) {
        processedRow[col.name] = Number(processedRow[col.name]) as any;
      }
      if (col.type === 'boolean' && processedRow[col.name]) {
        processedRow[col.name] = (processedRow[col.name] === 'true') as any;
      }
    });

    addRow({ tableId: activeTable.id, projectId, row: processedRow }, {
      onSuccess: () => {
        setIsAddModalOpen(false);
        setNewRowData({});
      }
    });
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-6 pb-8 h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <DbIcon className="h-6 w-6 text-primary" />
              Table Editor
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {tables && tables.length > 0 && (
              <Select value={selectedTableId} onValueChange={setSelectedTableId}>
                <SelectTrigger className="w-[200px] bg-card">
                  <SelectValue placeholder="Select a table" />
                </SelectTrigger>
                <SelectContent>
                  {tables.map(t => (
                    <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button disabled={!activeTable} className="shadow-sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Insert row
                </Button>
              </DialogTrigger>
              {activeTable && (
                <DialogContent>
                  <form onSubmit={handleAddRow}>
                    <DialogHeader>
                      <DialogTitle>Insert row into <code className="text-primary">{activeTable.name}</code></DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto px-1">
                      {activeTable.columns.filter(c => c.name !== 'id' && c.name !== 'created_at').map(col => (
                        <div key={col.name} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            {col.name} <span className="text-[10px] text-muted-foreground uppercase border px-1 rounded">{col.type}</span>
                          </Label>
                          {col.type === 'boolean' ? (
                            <Select 
                              value={newRowData[col.name] || ""} 
                              onValueChange={(v) => setNewRowData({...newRowData, [col.name]: v})}
                            >
                              <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">True</SelectItem>
                                <SelectItem value="false">False</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input 
                              type={col.type === 'number' ? 'number' : 'text'}
                              value={newRowData[col.name] || ""}
                              onChange={(e) => setNewRowData({...newRowData, [col.name]: e.target.value})}
                              placeholder={`Enter ${col.name}`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                      <Button type="submit" disabled={isAdding}>
                        {isAdding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              )}
            </Dialog>
          </div>
        </div>

        <Card className="flex-1 border-border/50 bg-card overflow-hidden flex flex-col shadow-lg shadow-black/5">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : !activeTable ? (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
              <FileJson className="h-12 w-12 mb-4 opacity-20" />
              <p>No tables found or selected</p>
            </div>
          ) : (
            <div className="overflow-auto flex-1">
              <Table>
                <TableHeader className="bg-muted/50 sticky top-0 z-10 shadow-sm">
                  <TableRow className="hover:bg-transparent border-b-border/50">
                    {activeTable.columns.map(col => (
                      <TableHead key={col.name} className="whitespace-nowrap h-10 py-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-foreground font-semibold">{col.name}</span>
                          <span className="text-[10px] text-muted-foreground">{col.type}</span>
                        </div>
                      </TableHead>
                    ))}
                    <TableHead className="w-[50px] sticky right-0 bg-muted/50"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeTable.rows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={activeTable.columns.length + 1} className="h-32 text-center text-muted-foreground">
                        No rows in this table
                      </TableCell>
                    </TableRow>
                  ) : activeTable.rows.map((row, i) => (
                    <TableRow key={row.id || i} className="group border-b-border/50 hover:bg-muted/30">
                      {activeTable.columns.map(col => (
                        <TableCell key={col.name} className="py-2.5 font-mono text-sm max-w-[200px] truncate text-muted-foreground group-hover:text-foreground transition-colors">
                          {row[col.name] === null || row[col.name] === undefined ? (
                            <span className="text-muted-foreground/50 italic">null</span>
                          ) : typeof row[col.name] === 'boolean' ? (
                            row[col.name] ? 'true' : 'false'
                          ) : (
                            String(row[col.name])
                          )}
                        </TableCell>
                      ))}
                      <TableCell className="py-2.5 sticky right-0 bg-card group-hover:bg-muted/30 text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 opacity-0 group-hover:opacity-100 text-destructive hover:bg-destructive/10 transition-all"
                          onClick={() => deleteRow({ tableId: activeTable.id, projectId, rowId: row.id })}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </div>
    </AppLayout>
  );
}
