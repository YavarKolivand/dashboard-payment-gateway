import { Link } from "react-router";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function Chart() {
  const data = [
    {
      name: "فروردین",
      pay: 1_000_000,
    },
    {
      name: "اردیبهشت",
      pay: 8_390_000,
    },
    {
      name: "خرداد",
      pay: 2_380_000,
    },
    {
      name: "تیر",
      pay: 6_040_000,
    },
    {
      name: "مرداد",
      pay: 3_000_900,
    },
    {
      name: "شهریور",
      pay: 9_670_000,
    },
    {
      name: "مهر",
      pay: 700_000,
    },
    {
      name: "آبان",
      pay: 5_700_000,
    },
  ];

  return (
    <>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data}
          margin={{ top: 10, left: 20, right: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="gray" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#89c2d9",
              borderColor: "#e9f5db",
            }}
          />
          <XAxis dataKey="name" />
          <YAxis />
          <Line
            type="monotone"
            name="مبلغ"
            dataKey="pay"
            stroke="#023e8a"
            activeDot={{ r: 6, stroke: "#03045e" }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="container flex justify-center mt-5 mx-auto">
        <Link
          to="/"
          className="bg-sky-500 py-2 px-4 rounded-sm
        text-white font-semibold cursor-pointer hover:bg-sky-600"
        >
          درگاه پرداخت
        </Link>
      </div>
    </>
  );
}

export default Chart;
