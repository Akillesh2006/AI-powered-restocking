import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auditLogs } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function AuditLogPage() {
  const getActionType = (action: string) => {
    if (action.startsWith('Added')) return <Badge variant="secondary" className="bg-green-100 text-green-800">CREATE</Badge>;
    if (action.startsWith('Updated')) return <Badge variant="secondary" className="bg-blue-100 text-blue-800">UPDATE</Badge>;
    if (action.startsWith('Deleted')) return <Badge variant="destructive">DELETE</Badge>;
    return <Badge variant="outline">SYSTEM</Badge>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
        <CardDescription>
          A log of all important actions taken in the system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Action Type</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="text-muted-foreground text-xs">
                  {new Date(log.timestamp).toLocaleString()}
                </TableCell>
                <TableCell className="font-medium">{log.user}</TableCell>
                <TableCell>{getActionType(log.action)}</TableCell>
                <TableCell>{log.action}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
