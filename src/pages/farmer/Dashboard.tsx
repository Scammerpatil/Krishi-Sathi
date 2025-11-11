import {
  IconActivity,
  IconAlertTriangle,
  IconCloud,
} from "@tabler/icons-react";
import Layout from "./Layout";
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Prediction } from "./History";
import { useAuth } from "../../context/AuthContext";
import { DISEASES } from "../../utils/diseases";

const DashboardComponent = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<Prediction[]>([]);
  const [dashboardData, setDashboardData] = useState({
    totalPredictions: 0,
    healthyPlants: 0,
    diseasedPlants: 0,
    weather: "0",
  });

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/predict/history?userEmail=${
          user?.email
        }`
      );
      setHistory(response.data);
      setDashboardData({
        ...dashboardData,
        totalPredictions: response.data.length,
        healthyPlants: response.data.filter(
          (item: Prediction) => item.predictedDisease === "Healthy"
        ).length,
        diseasedPlants: response.data.filter(
          (item: Prediction) => item.predictedDisease !== "Healthy"
        ).length,
      });
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const fetchWeatherData = async () => {
    try {
      const cachedWeather = JSON.parse(sessionStorage.getItem("weather")!);
      if (cachedWeather) {
        setDashboardData((prevData: any) => ({
          ...prevData,
          weather: kelvinToCelsius(cachedWeather.main.temp),
        }));
        return;
      }

      const geoLocation = await new Promise<GeolocationCoordinates>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (position) => resolve(position.coords),
            (error) => reject(error)
          );
        }
      );

      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${
          geoLocation.latitude
        }&lon=${geoLocation.longitude}&appid=${
          import.meta.env.VITE_OPENWEATHER_API_KEY
        }`
      );

      const temperatureCelsius = kelvinToCelsius(
        weatherResponse.data.main.temp
      );
      setDashboardData((prevData: any) => ({
        ...prevData,
        weather: temperatureCelsius,
      }));

      sessionStorage.setItem("weather", JSON.stringify(weatherResponse.data));
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const kelvinToCelsius = (kelvin: number) => {
    return Math.round(kelvin - 273.15);
  };

  useEffect(() => {
    fetchHistory();
    fetchWeatherData();
  }, []);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <div className="w-full px-10 py-8 space-y-4">
        {/* Greeting Section */}
        <h1 className="text-center text-2xl sm:text-3xl font-semibold text-primary">
          👋 Hello {user?.name}, Welcome to your Dashboard
        </h1>
        <p className="text-center text-base text-base-content/60">
          Monitor your cotton crop health, view predictions, and get treatment
          guidance in one place.
        </p>

        {/* Stats Section */}
        <div className="stats shadow w-full bg-base-300">
          <div className="stat">
            <div className="stat-figure text-primary">
              <IconActivity className="mx-auto text-primary mb-2" size={32} />
            </div>
            <div className="stat-title">Total Predictions</div>
            <div className="stat-value text-primary">{history.length}</div>
            <div className="stat-desc">Since you joined us</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-primary">
              <IconCloud className="mx-auto text-success mb-2" size={32} />
            </div>
            <div className="stat-title">Healthy Plants</div>
            <div className="stat-value text-success">
              {dashboardData.healthyPlants}
            </div>
            <div className="stat-desc">Keep up the good work!</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-error">
              <IconAlertTriangle
                className="mx-auto text-error mb-2"
                size={32}
              />
            </div>
            <div className="stat-title">Diseased Plants</div>
            <div className="stat-value text-error">
              {dashboardData.diseasedPlants}
            </div>
            <div className="stat-desc">Take action promptly!</div>
          </div>
          <div className="stat">
            <div className="stat-figure text-secondary">
              <div className="avatar avatar-online">
                <div className="w-16 rounded-full">
                  <img src={user?.profileImage} />
                </div>
              </div>
            </div>
            <div className="stat-value text-primary">
              {" "}
              🌤️ {dashboardData.weather.toString()}°C
            </div>
            <div className="stat-title">Weather (Today)</div>
            <div className="stat-desc">Based on your location</div>
          </div>
        </div>
        {/* Recent Predictions */}
        <div className="mt-8 bg-base-300 rounded-2xl p-4">
          <h2 className="text-xl font-semibold text-primary mb-4 uppercase text-center">
            Recent Predictions
          </h2>
          <div className="overflow-x-auto bg-base-100 rounded-lg p-4">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="bg-base-200 text-left text-base-content">
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Plant Image</th>
                  <th className="px-4 py-2">Result</th>
                  <th className="px-4 py-2">Treatment</th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      No recent predictions found.
                    </td>
                  </tr>
                ) : (
                  history.map((prediction) => (
                    <tr key={prediction._id}>
                      <td className="px-4 py-2">
                        {new Date(prediction.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-2">
                        <img
                          src={prediction.filePath}
                          alt="Plant"
                          className="h-12 w-12 rounded-md object-cover"
                        />
                      </td>
                      <td
                        className={`px-4 py-2 font-semibold ${
                          prediction.predictedDisease === "Healthy"
                            ? "text-success"
                            : "text-error"
                        }`}
                      >
                        {prediction.predictedDisease}
                      </td>
                      <td className="px-4 py-2">
                        <a href="/user/history">View</a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISEASES.map((item, index) => (
            <div key={index} className="card bg-base-300 shadow-md">
              <div className="card-body">
                <h2 className="card-title text-xl font-semibold mb-2">
                  {item.label.split("__").join(" ").split("_").join(" ")}
                </h2>
                <p className="text-sm mb-2 text-base-content capitalize">
                  <strong>Crop:</strong> {item.crop}
                  <br />
                  <strong>Disease:</strong> {item.disease}
                  <br />
                  <strong>Severity:</strong> {item.severity}
                </p>
                <div role="tablist" className="tabs tabs-border">
                  <input
                    type="radio"
                    name="my_tabs_2"
                    className="tab"
                    aria-label="Causes"
                    defaultChecked
                  />
                  <div className="tab-content">
                    <p className="text-sm my-1 mb-2 text-base-content">
                      {item.causes.map((cause, index) => (
                        <span key={index} className="block">
                          {index + 1}. {cause}
                        </span>
                      ))}
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="my_tabs_2"
                    className="tab"
                    aria-label="Remedies"
                  />
                  <div className="tab-content">
                    <p className="text-sm my-2 text-base-content">
                      {item.remedies.map((remedy, index) => (
                        <span key={index} className="block">
                          {index + 1}. {remedy}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default function Dashboard() {
  return (
    <Layout>
      <DashboardComponent />
    </Layout>
  );
}
