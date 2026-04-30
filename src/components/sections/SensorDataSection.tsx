"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TrackingData {
  timestamp: string;
  location_lat: number;
  location_long: number;
  individual_local_identifier: string;
}

export default function SensorDataSection() {
  const [data, setData] = useState<TrackingData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://www.movebank.org/movebank/service/direct-read?entity_type=event&study_id=2911040&attributes=timestamp,location_lat,location_long,individual_local_identifier&limit=100"
        );
        if (!response.ok) throw new Error("Failed to fetch data");
        const csvText = await response.text();
        const lines = csvText.split("\n").slice(1); // Skip header
        const parsed = lines
          .filter(line => line.trim())
          .slice(0, 50) // Take first 50 points
          .map(line => {
            const parts = line.split(",");
            return {
              timestamp: parts[0] || "",
              location_lat: parseFloat(parts[1]) || 0,
              location_long: parseFloat(parts[2]) || 0,
              individual_local_identifier: parts[3] || "",
            };
          });
        setData(parsed);
      } catch (err) {
        setError("Failed to load tracking data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="sensor-data" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Sensor Data Visualization
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl"
        >
          {loading && (
            <div className="text-center text-zinc-400 py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
              Loading tracking data from Movebank API...
            </div>
          )}

          {error && (
            <div className="text-center text-red-400 py-8">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-zinc-100 mb-2">
                  Galapagos Albatross Tracking Data
                </h3>
                <p className="text-zinc-400 text-sm">
                  Showing {data.length} tracking points from study 2911040
                </p>
              </div>

              <div className="bg-zinc-900/50 rounded-xl p-4 mb-6 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-zinc-700">
                      <th className="p-2 text-zinc-400">Timestamp</th>
                      <th className="p-2 text-zinc-400">Latitude</th>
                      <th className="p-2 text-zinc-400">Longitude</th>
                      <th className="p-2 text-zinc-400">Bird ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((point, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.02 }}
                        className="border-b border-zinc-800/30 hover:bg-white/5"
                      >
                        <td className="p-2 text-zinc-300">{point.timestamp}</td>
                        <td className="p-2 text-zinc-300">{point.location_lat.toFixed(4)}</td>
                        <td className="p-2 text-zinc-300">{point.location_long.toFixed(4)}</td>
                        <td className="p-2 text-zinc-300">{point.individual_local_identifier}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex gap-4 justify-center">
                <a
                  href="https://www.movebank.org/cms/webapp?gt=page=studies,path=study2911040"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors text-sm"
                >
                  View on Movebank
                </a>
                <a
                  href="https://github.com/movebank/movebank-api-doc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 glass border border-zinc-700 hover:border-blue-500/50 rounded-lg transition-colors text-sm"
                >
                  API Documentation
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
