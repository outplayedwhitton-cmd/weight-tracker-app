import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function WeightTracker() {
  const [weight, setWeight] = useState("");
  const [entries, setEntries] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("weightEntries");
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("weightEntries", JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!weight) return;

    const newEntry = {
      date: new Date().toLocaleDateString(),
      weight: parseFloat(weight),
    };

    setEntries([...entries, newEntry]);
    setWeight("");
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Input Section */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-bold">Weight Tracker</h2>
          <Input
            type="number"
            placeholder="Enter your weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <Button onClick={addEntry} className="w-full">
            Add Weight
          </Button>

          <div className="max-h-64 overflow-y-auto mt-4 space-y-2">
            {entries.map((entry, index) => (
              <div key={index} className="flex justify-between border-b pb-1">
                <span>{entry.date}</span>
                <span>{entry.weight} kg</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chart Section */}
      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-bold mb-4">Progress Chart</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={entries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
