import { useEffect, useState } from "react";
import Layout from "./Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { DISEASES } from "../../utils/diseases";
import Loading from "../../components/Loading";

export interface Prediction {
  _id: string;
  predictedDisease: string;
  confidence: number;
  filePath: string;
  createdAt: Date;
}

const HistoryComponent = () => {
  const [history, setHistory] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPrediction, setSelectedPrediction] =
    useState<Prediction | null>(null);
  const { user } = useAuth();

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/predict/history?userEmail=${
          user?.email
        }`
      );
      setHistory(response.data);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const diseaseInfo = selectedPrediction
    ? DISEASES.find(
        (item) => item.label === selectedPrediction.predictedDisease
      )
    : null;

  return (
    <>
      <h1 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ User History ⭐
      </h1>

      {loading ? (
        <Loading />
      ) : (
        <div className="overflow-x-auto px-10">
          <table className="table table-zebra bg-base-300">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Predicted Disease</th>
                <th>Confidence</th>
                <th>Action</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {history.length > 0 ? (
                history.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={item.filePath}
                        alt={item.predictedDisease}
                        className="w-12 h-12 object-cover"
                      />
                    </td>
                    <td>{item.predictedDisease}</td>
                    <td>{item.confidence} %</td>
                    <td className="space-x-2">
                      <button
                        className="btn btn-primary"
                        onClick={() => {
                          setSelectedPrediction(item);
                          (
                            document.getElementById(
                              "history-modal"
                            ) as HTMLDialogElement
                          ).showModal();
                        }}
                      >
                        Details
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => {
                          toast("This function will be implemented soon.");
                        }}
                      >
                        Download
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-error"
                        onClick={async () => {
                          const confirmDelete = window.confirm(
                            "Are you sure you want to delete this item?"
                          );
                          if (confirmDelete) {
                            await axios.delete(
                              `${
                                import.meta.env.VITE_SERVER_URL
                              }/api/predict/delete?id=${item._id}`
                            );
                            fetchHistory();
                          }
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">
                    No history found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      <dialog className="modal" id="history-modal">
        <div className="modal-box w-11/12 max-w-5xl h-[80%] my-auto">
          <h3 className="font-bold text-lg mb-4 text-center">
            Details for {selectedPrediction?.predictedDisease}
          </h3>

          <div className="flex flex-col justify-center items-center space-x-4 mb-4">
            <img
              src={selectedPrediction?.filePath}
              alt={selectedPrediction?.predictedDisease}
              className="w-40 h-40 object-cover rounded"
            />
            <div className="flex flex-row gap-10 py-8">
              <p>
                <strong>Disease:</strong> {selectedPrediction?.predictedDisease}
              </p>
              <p>
                <strong>Confidence:</strong> {selectedPrediction?.confidence}%
              </p>
            </div>
          </div>

          <div className="card bg-base-200 shadow-lg">
            <div className="card-body space-y-4">
              <h2 className="card-title text-2xl text-accent font-bold text-center flex items-center justify-between">
                {selectedPrediction?.predictedDisease}
                <span className="ml-2">
                  <div
                    className="radial-progress text-accent text-base"
                    style={
                      {
                        "--value": selectedPrediction?.confidence,
                      } as React.CSSProperties
                    }
                  >
                    {selectedPrediction?.confidence}%
                  </div>
                </span>
              </h2>

              <div className="mt-4 bg-base-100 p-4 rounded-lg">
                <p className="text-lg font-semibold">Causes:</p>
                <ul className="list-disc list-inside ml-4">
                  {diseaseInfo?.causes?.map((cause, idx) => (
                    <li key={idx}>{cause}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 bg-base-100 p-4 rounded-lg">
                <p className="text-lg font-semibold">Remedies:</p>
                <ul className="list-disc list-inside ml-4">
                  {diseaseInfo?.remedies?.map((remedy, idx) => (
                    <li key={idx}>{remedy}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="modal-action">
            <button
              className="btn btn-error w-full"
              onClick={() => {
                (
                  document.getElementById("history-modal") as HTMLDialogElement
                ).close();
              }}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default function History() {
  return (
    <Layout>
      <HistoryComponent />
    </Layout>
  );
}
