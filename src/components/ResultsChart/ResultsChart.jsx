import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const resultsData = [
  { id: 1, name: "Rahim", physics: 85, chemistry: 78, math: 92 },
  { id: 2, name: "Karim", physics: 72, chemistry: 88, math: 76 },
  { id: 3, name: "Sakib", physics: 90, chemistry: 85, math: 95 },
  { id: 4, name: "Nusrat", physics: 68, chemistry: 75, math: 82 },
  { id: 5, name: "Ayesha", physics: 95, chemistry: 92, math: 89 },
  { id: 6, name: "Hasan", physics: 55, chemistry: 64, math: 70 },
  { id: 7, name: "Tanvir", physics: 78, chemistry: 81, math: 85 },
  { id: 8, name: "Mim", physics: 88, chemistry: 90, math: 94 },
  { id: 9, name: "Fahim", physics: 62, chemistry: 70, math: 58 },
  { id: 10, name: "Sumaiya", physics: 82, chemistry: 86, math: 91 },
];

const ResultsChart = () => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={resultsData}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

          <Legend />

          <Line type="monotone" dataKey="math" stroke="blue" strokeWidth={3} />

          <Line
            type="monotone"
            dataKey="chemistry"
            stroke="green"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="physics"
            stroke="red"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultsChart;
