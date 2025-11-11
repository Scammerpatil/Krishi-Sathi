import { useState } from "react";
import Layout from "./Layout";
import { COMMODITIES, STATES, STATES_DISTRICTS } from "../../utils/constants";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "../../components/Loading";

interface MarketPrice {
  State: string;
  District: string;
  Market: string;
  Commodity: string;
  Variety: string;
  Arrival_Date: string;
  Grade: string;
  Min_Price: string;
  Max_Price: string;
  Modal_Price: string;
  Commodity_Code: string;
}

const MarketPriceComponent = () => {
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    state: "",
    district: "",
    commodity: "",
    arrivalDate: {
      from: "",
      to: "",
    },
    sort: "asc",
  });
  const fetchMarketPrices = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24?format=json&api-key=579b464db66ec23bdd000001cdc3b564546246a772a26393094f5645&filters[State]=${filters.state}&filters[District]=${filters.district}&filters[Commodity]=${filters.commodity}&range[Arrival_Date][gte]=${filters.arrivalDate.from}&range[Arrival_Date][lte]=${filters.arrivalDate.to}&sort[Market]=${filters.sort}`
      );
      console.log("Market Prices Response:", response.data);
      setMarketPrices(response.data.records);
    } catch (error) {
      console.error("Error fetching market prices:", error);
      toast.error("Failed to fetch market prices. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <Loading />;
  return (
    <>
      <h1 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Market Prices ⭐
      </h1>
      <div className="px-4 space-y-2 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              State
              <span className="text-error">*</span>
            </legend>
            <select
              value={filters.state}
              onChange={(e) =>
                setFilters({ ...filters, state: e.target.value })
              }
              className="select select-bordered w-full"
            >
              <option value="">Select State</option>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              District
              <span className="text-error">*</span>
            </legend>
            <select
              className="select select-bordered w-full"
              value={filters.district}
              onChange={(e) =>
                setFilters({ ...filters, district: e.target.value })
              }
            >
              <option value="">Select District</option>
              {STATES_DISTRICTS[filters.state]?.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Commodity
              <span className="text-error">*</span>
            </legend>
            <select
              value={filters.commodity}
              onChange={(e) =>
                setFilters({ ...filters, commodity: e.target.value })
              }
              className="select select-bordered w-full"
            >
              <option value="">Select Commodity</option>
              {COMMODITIES.map((commodity) => (
                <option key={commodity} value={commodity}>
                  {commodity}
                </option>
              ))}
            </select>
          </fieldset>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Arrival Date From</legend>
            <input
              type="date"
              className="input input-bordered w-full"
              value={filters.arrivalDate.from}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  arrivalDate: { ...filters.arrivalDate, from: e.target.value },
                })
              }
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Arrival Date To</legend>
            <input
              type="date"
              className="input input-bordered w-full"
              value={filters.arrivalDate.to}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  arrivalDate: { ...filters.arrivalDate, to: e.target.value },
                })
              }
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Sort by Price</legend>
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
              className="select select-bordered w-full"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </fieldset>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
          <button
            className="btn btn-primary w-full"
            onClick={fetchMarketPrices}
          >
            Fetch Prices
          </button>
          <button
            className="btn btn-secondary w-full"
            onClick={() =>
              setFilters({
                state: "",
                district: "",
                commodity: "",
                arrivalDate: { from: "", to: "" },
                sort: "asc",
              })
            }
          >
            Reset Filters
          </button>
        </div>
      </div>
      <div className="overflow-x-auto px-4 mb-6">
        <table className="table table-zebra bg-base-300">
          <thead>
            <tr>
              <th>#</th>
              <th>State</th>
              <th>District</th>
              <th>Market</th>
              <th>Commodity</th>
              <th>Variety</th>
              <th>Arrival Date</th>
              <th>Grade</th>
              <th>Min Price (₹)</th>
              <th>Max Price (₹)</th>
              <th>Modal Price (₹)</th>
            </tr>
          </thead>
          <tbody>
            {marketPrices.length > 0 ? (
              marketPrices.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.State}</td>
                  <td>{item.District}</td>
                  <td>{item.Market}</td>
                  <td>{item.Commodity}</td>
                  <td>{item.Variety}</td>
                  <td>{item.Arrival_Date}</td>
                  <td>{item.Grade}</td>
                  <td>{item.Min_Price}</td>
                  <td>{item.Max_Price}</td>
                  <td>{item.Modal_Price}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={11} className="text-center">
                  No market prices found. Please adjust your filters and try
                  again.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default function MarketPrice() {
  return (
    <Layout>
      <MarketPriceComponent />
    </Layout>
  );
}
