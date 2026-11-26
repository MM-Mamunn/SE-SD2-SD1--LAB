import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";

export default function BackendInteraction() {
  // State variables for API data, loading status, error message, and HTTP status
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusCode, setStatusCode] = useState(null);

  // API endpoint from our Express backend
  const API_URL = "http://localhost:3000/api/students";

  // Function to fetch data from the Express backend
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);

    try {
      // Send GET request to our local Express backend using Axios
      const response = await axios.get(API_URL);

      // Axios automatically parses JSON and places the payload in response.data
      setData(response.data);
      setStatusCode(response.status);
    } catch (err) {
      console.error("Backend fetch error:", err);
      if (err.response) {
        // The server responded with a status outside the 2xx range
        setError(`Backend responded with error: ${err.response.status} ${err.response.statusText}`);
        setStatusCode(err.response.status);
      } else if (err.request) {
        // The request was made but no response was received (e.g. backend server is not running)
        setError("Cannot connect to backend server. Make sure your Express backend is running on http://localhost:3000.");
        setStatusCode(null);
      } else {
        // Something else caused the error
        setError(`Request error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Run once when the component mounts
  useEffect(() => {
    fetchStudents();
  }, []);

  const studentsList = data?.data && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Navbar />

      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Backend–Frontend Interaction</h1>
        <p className="text-gray-600 mt-1">
          Demonstration of React frontend communicating with our local Express backend API.
        </p>
      </div>

      {/* Endpoint Info Badge */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded">
            GET
          </span>
          <code className="text-sm font-mono text-blue-900">{API_URL}</code>
        </div>
        <button
          onClick={fetchStudents}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5 rounded transition disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Fetching..." : "Re-fetch API"}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="border border-gray-200 bg-white rounded-lg p-8 text-center shadow-sm">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-3"></div>
          <p className="text-gray-600 font-medium">Loading data from backend...</p>
          <p className="text-xs text-gray-400 mt-1">Calling {API_URL}</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="border border-red-200 bg-red-50 rounded-lg p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="text-red-500 text-xl font-bold">⚠️</span>
            <div>
              <h3 className="text-red-800 font-semibold text-lg">Connection Failed</h3>
              <p className="text-red-700 mt-1 text-sm">{error}</p>
              <div className="mt-4 text-xs text-red-600 bg-red-100 p-3 rounded">
                <strong>Troubleshooting Tip:</strong> Open a terminal in the <code>Backend</code> directory and run{" "}
                <code>npm run dev</code> or <code>node index.js</code> to start the Express server.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success State */}
      {!loading && !error && data && (
        <div className="border border-green-200 bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
              <h2 className="text-xl font-semibold text-gray-800">Response Received</h2>
            </div>
            {statusCode && (
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded">
                Status: {statusCode} OK
              </span>
            )}
          </div>

          {/* Formatted Students Display */}
          <div className="bg-gray-50 border rounded p-4 mb-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Students List ({data.count ?? studentsList.length} found):
            </h4>
            {studentsList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {studentsList.map((student) => (
                  <div key={student.id} className="bg-white border rounded p-3 shadow-xs">
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">ID: {student.id}</p>
                    <p className="text-sm text-gray-600">
                      CGPA: <span className="font-medium">{student.cgpa ?? "N/A"}</span>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No students found.</p>
            )}
          </div>

          {/* Raw JSON Data Preview */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Raw JSON Response:
            </h4>
            <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto font-mono">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
