import { useQuery } from "@tanstack/react-query";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const COLORS = ["#4ADE80", "#FB923C", "#EF4444", "#8884D8", "#0EA5E9"];

const Statistics = () => {
  const axiosSecure = useAxiosSecure();

  const { data = {}, isLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/stats");
      return res.data;
    },
  });

  // Calculate percentages for the pie chart data
  const totalProducts =
    (data.accepted || 0) + (data.pending || 0) + (data.rejected || 0);
  const totalItemsForPie =
    totalProducts + (data.users || 0) + (data.reviews || 0);

  const pieData = [
    { name: "Accepted Products", value: data.accepted || 0 },
    { name: "Pending Products", value: data.pending || 0 },
    { name: "Rejected Products", value: data.rejected || 0 }, // Added Rejected Products
    { name: "Users", value: data.users || 0 },
    { name: "Reviews", value: data.reviews || 0 },
  ];

  // Helper function to render custom legend with percentages
  const renderColorfulLegendText = (value, entry) => {
    const { color, payload } = entry;
    let percentage = 0;

    if (payload && payload.value && totalItemsForPie > 0) {
      percentage = ((payload.value / totalItemsForPie) * 100).toFixed(1);
    }

    return (
      <span style={{ color }}>
        {value} {percentage > 0 ? `(${percentage}%)` : ""}
      </span>
    );
  };

  if (isLoading)
    return (
      <p className="text-center text-lg text-white mt-8">Loading stats...</p>
    );

  // Destructure data for easier access
  const {
    accepted = 0,
    pending = 0,
    rejected = 0,
    users = 0,
    reviews = 0,
  } = data;

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-gray-900 min-h-screen text-white">
      <h2 className="text-3xl font-bold text-blue-400 mb-8">
        📊 Site Statistics
      </h2>

      {/* Top Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        {/* Total Products Card */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col items-start">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-xl font-bold">#</span>{" "}
              {/* Placeholder icon */}
            </div>
            <h3 className="text-xl font-semibold">Total Products</h3>
          </div>
          <p className="text-lg">
            Accepted:{" "}
            <span className="font-bold text-green-400">{accepted}</span>
          </p>
          <p className="text-lg">
            Pending:{" "}
            <span className="font-bold text-orange-400">{pending}</span>
          </p>
          <p className="text-lg">
            Rejected: <span className="font-bold text-red-400">{rejected}</span>
          </p>
        </div>

        {/* Total Users Card */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col items-start">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-xl font-bold">👤</span>{" "}
              {/* Placeholder icon */}
            </div>
            <h3 className="text-xl font-semibold">Total Users</h3>
          </div>
          <p className="text-4xl font-bold text-green-400 mt-2">{users}</p>
        </div>

        {/* Total Reviews Card */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col items-start">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-xl font-bold">💬</span>{" "}
              {/* Placeholder icon */}
            </div>
            <h3 className="text-xl font-semibold">Total Reviews</h3>
          </div>
          <p className="text-4xl font-bold text-red-400 mt-2">{reviews}</p>
        </div>
      </div>

      {/* Pie Chart Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-center text-white">
            Data Distribution
          </h3>
          <div className="w-full h-[250px] sm:h-[300px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  labelLine={false}
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                  animationBegin={0}
                  animationDuration={800}
                  animationEasing="ease-out"
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${name}: ${value}`, "Count"]}
                  contentStyle={{
                    background: "#333",
                    borderColor: "#555",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Legend
                  layout="horizontal"
                  align="center"
                  verticalAlign="bottom"
                  wrapperStyle={{ paddingTop: "10px" }}
                  formatter={renderColorfulLegendText}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
