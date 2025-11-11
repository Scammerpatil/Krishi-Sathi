import { IconCloudUpload } from "@tabler/icons-react";
import Layout from "./Layout";
import { useState } from "react";
import toast from "react-hot-toast";
import axios, { type AxiosResponse } from "axios";
import { useAuth } from "../../context/AuthContext";
import { DISEASES } from "../../utils/diseases";
import Markdown from "react-markdown";

interface Response {
  disease: string;
  probability: number;
  pesticide: string;
}

const PredictComponent = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<Response | null>(null);
  const predictDisease = async () => {
    const formData = new FormData();
    if (!file) {
      toast.error("Please select a file to upload.");
      return;
    }
    formData.append("file", file);
    const fileName = `${user?.name?.split(" ").join("_")}-${Date.now()}-${
      file.name
    }`;
    const folderName = `${user?.name?.split(" ").join("_")}`;
    const response = axios.post(
      `${
        import.meta.env.VITE_SERVER_URL
      }/api/predict/predict?name=${fileName}&folderName=${folderName}&userEmail=${
        user?.email
      }`,
      formData
    );
    toast.promise(response, {
      loading: "Predicting...",
      success: (data: AxiosResponse) => {
        console.log(data);
        setPrediction(data.data.prediction);
        return "Prediction successful!";
      },
      error: "Prediction failed.",
    });
  };
  const diseaseInfo = prediction
    ? DISEASES.find((item) => item.label === prediction.disease)
    : null;
  return (
    <>
      <h1 className="font-bold text-3xl mb-4 text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Predict The Disease ⭐
      </h1>
      <div className="lg:w-1/2 w-full py-9 bg-base-300/60 rounded-2xl border border-base-content gap-3 grid border-dashed mx-auto">
        <div className="grid gap-1">
          <IconCloudUpload size={32} className="mx-auto" />
          <h2 className="text-center text-base-content text-xs leading-4">
            PNG, JPG, smaller than 10MB
          </h2>
        </div>
        <div className="grid gap-2">
          <h4 className="text-center text-base-content text-sm font-medium leading-snug">
            Drag and Drop your file here or
          </h4>
          <p className="badge badge-dash badge-primary mx-auto my-2">
            {file ? file.name : "No file chosen"}
          </p>
          <div className="flex items-center justify-center">
            <label>
              <input
                type="file"
                hidden
                accept="image/png, image/jpeg"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <div className="btn btn-primary mt-2">Choose File</div>
            </label>
          </div>
          {file && (
            <button
              className="btn btn-secondary mt-4 w-1/4 mx-auto"
              onClick={predictDisease}
            >
              Upload File
            </button>
          )}
        </div>
      </div>
      {prediction && diseaseInfo && (
        <div className="max-w-3xl mx-auto mt-10">
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body space-y-4">
              <h2 className="card-title text-2xl text-accent font-bold text-center flex items-center justify-between">
                {diseaseInfo.crop} - {diseaseInfo.disease}
                <span className="ml-2">
                  <div
                    className="radial-progress text-accent text-base"
                    style={
                      {
                        "--value": prediction.probability,
                      } as React.CSSProperties
                    }
                    aria-valuenow={prediction.probability}
                    role="progressbar"
                  >
                    {prediction.probability}%
                  </div>
                </span>
              </h2>

              <div className="mt-4 bg-base-100 p-4 rounded-lg">
                <p className="text-lg font-semibold">Causes:</p>
                <ul className="list-disc list-inside ml-4">
                  {diseaseInfo.causes.map((cause, idx) => (
                    <li key={idx}>{cause}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 bg-base-100 p-4 rounded-lg">
                <p className="text-lg font-semibold">Remedies:</p>
                <ul className="list-disc list-inside ml-4">
                  {diseaseInfo.remedies.map((remedy, idx) => (
                    <li key={idx}>{remedy}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 bg-base-100 p-4 rounded-lg">
                <span className="font-semibold text-lg">
                  Recommended Pesticide and Treatment Plan:
                </span>{" "}
                <Markdown>{prediction?.pesticide}</Markdown>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default function Predict() {
  return (
    <Layout>
      <PredictComponent />
    </Layout>
  );
}
