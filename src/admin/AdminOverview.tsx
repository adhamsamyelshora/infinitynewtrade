import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mockStats } from "./mockData";

const data = [
  { name: "Mon", users: 400 },
  { name: "Tue", users: 300 },
  { name: "Wed", users: 600 },
  { name: "Thu", users: 800 },
  { name: "Fri", users: 500 },
  { name: "Sat", users: 900 },
  { name: "Sun", users: 700 },
];

export default function AdminOverview() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(mockStats).map(([key, value]) => (
          <Card key={key} className="bg-zinc-900/50 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-sm text-zinc-400 uppercase">{key}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-400">{value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl p-6">
        <h3 className="text-xl font-semibold mb-4">Active Users Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
              <XAxis dataKey="name" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#3f3f46" }} />
              <Line type="monotone" dataKey="users" stroke="#22d3ee" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
