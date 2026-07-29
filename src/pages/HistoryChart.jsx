import Chart from "../components/charts/Chart";

function HistoryChart() {
  return (
    <>
      <div className="container mx-auto w-full max-w-7xl px-4">
        <div className="rounded-xl border bg-gray-100 p-4 my-10">
          <h2 className="flex justify-center font-semibold text-gray-600 text-xl mb-6">
            تاریخچه پرداخت
          </h2>
          <Chart />
        </div>
      </div>
    </>
  );
}

export default HistoryChart;
