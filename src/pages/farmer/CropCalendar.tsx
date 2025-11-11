import { useState } from "react";
import Layout from "./Layout";
import { STATES, STATES_DISTRICTS } from "../../utils/constants";
import axios from "axios";
import Loading from "../../components/Loading";

interface CropCalendarProps {
  State: string;
  Districts: {
    "District Name": string;
    "District Code": number;
    Crops: {
      Crop: string;
      Season: string;
      "Sowing Period": string;
      "Harvesting Period": string;
    };
  }[];
}

const CropCalendarComponent = () => {
  const [calendarData, setCalendarData] = useState<CropCalendarProps[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    state: "",
    district: "",
  });
  const fetchCalendar = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/crop-calendar`,
        {
          state: filters.state,
          district: filters.district,
        }
      );
      console.log("Calendar Data:", res.data);
      setCalendarData(res.data);
    } catch (error) {
      console.error("Error fetching calendar data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <>
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Our Crop Calendar ⭐
      </h1>
      <div className="px-4 space-y-2 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            State
            <span className="text-error">*</span>
          </legend>
          <select
            value={filters.state}
            onChange={(e) => setFilters({ ...filters, state: e.target.value })}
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
        <button
          className="btn btn-primary w-full md:mt-8"
          onClick={fetchCalendar}
        >
          Fetch Calendar
        </button>
      </div>
    </>
  );
};

export default function CropCalendar() {
  return (
    <Layout>
      <CropCalendarComponent />
    </Layout>
  );
}
