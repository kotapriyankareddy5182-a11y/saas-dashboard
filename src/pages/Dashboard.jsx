import { stats } from "../data/stats";
import StatsCard from "../components/StatsCard";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const chartData = [
  { month: "Jan", value: 300 },
  { month: "Feb", value: 700 },
  { month: "Mar", value: 500 },
  { month: "Apr", value: 1000 }
];

function Dashboard() {
  return (
    <>
      <div className="grid">
        {stats.map(item => (
          <StatsCard key={item.id} {...item} />
        ))}
      </div>

      <div className="chart">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export default Dashboard;
