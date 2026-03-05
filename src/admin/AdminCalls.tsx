import { Card, CardContent } from "@/components/ui/card";

export default function AdminCalls() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Call Sessions</h2>
      <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl">
        <CardContent className="p-6">
          <p className="text-zinc-400">No active calls.</p>
        </CardContent>
      </Card>
    </div>
  );
}
