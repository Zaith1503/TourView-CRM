
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, Database, Server } from 'lucide-react';
import { Progress } from "@/components/ui/progress";

export function DatabasePanel() {
    const dbStatus = 'connected'; // 'connected' or 'disconnected'
    const storageUsed = 67; // Percentage

    return (
        <Card>
            <CardHeader>
                <CardTitle>Database & System Status</CardTitle>
                <CardDescription>Monitor the status of your local database and system resources.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                        <Database className="h-6 w-6 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Local Database</p>
                            <p className="text-sm text-muted-foreground">SQLite Instance</p>
                        </div>
                    </div>
                    {dbStatus === 'connected' ? (
                         <div className="flex items-center gap-2 text-green-500">
                             <CheckCircle2 className="h-5 w-5" />
                             <span className="font-medium">Connected</span>
                         </div>
                    ) : (
                        <div className="flex items-center gap-2 text-red-500">
                            <AlertCircle className="h-5 w-5" />
                            <span className="font-medium">Disconnected</span>
                        </div>
                    )}
                </div>
                 <div className="space-y-3 rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                         <Server className="h-6 w-6 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Storage</p>
                            <p className="text-sm text-muted-foreground">Monitoring local disk space</p>
                        </div>
                    </div>
                    <Progress value={storageUsed} />
                    <p className="text-sm text-right text-muted-foreground">{storageUsed}% of 10 GB used</p>
                </div>
            </CardContent>
        </Card>
    )
}
