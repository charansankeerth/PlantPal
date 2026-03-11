import { useParams, Link } from "react-router-dom";
import { mockPlants } from "@/src/lib/mockData";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { ArrowLeft, Droplets, Sun, Thermometer, Wind, Calendar, CheckCircle2 } from "lucide-react";

export default function PlantDetailsPage() {
  const { id } = useParams();
  const plant = mockPlants.find(p => p.id === id);

  if (!plant) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Plant not found</h2>
        <Link to="/plants">
          <Button className="mt-4">Back to My Plants</Button>
        </Link>
      </div>
    );
  }

  const statusVariant = (
    plant.healthStatus === 'Healthy' ? 'success' : 
    plant.healthStatus === 'Needs Attention' ? 'warning' : 
    'critical'
  ) as "success" | "warning" | "critical";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <Link to="/plants" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to My Plants
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Image & Quick Actions */}
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 aspect-[3/4] relative group">
            <img 
              src={plant.image} 
              alt={plant.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 right-4">
              <Badge variant={statusVariant} className="text-sm px-3 py-1 bg-white/90 backdrop-blur shadow-sm">
                {plant.healthStatus}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button className="w-full" size="lg">
              <Droplets className="mr-2 h-4 w-4" /> Water
            </Button>
            <Button variant="outline" className="w-full" size="lg">
              <CheckCircle2 className="mr-2 h-4 w-4" /> Check
            </Button>
          </div>
        </div>

        {/* Right Column: Details & History */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">{plant.name}</h1>
            <p className="text-xl text-slate-500">{plant.type}</p>
          </div>

          {/* Environmental Conditions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-blue-50 border-blue-100">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <Droplets className="h-6 w-6 text-blue-500 mb-2" />
                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Humidity</span>
                <span className="text-lg font-bold text-slate-900">{plant.humidity}%</span>
              </CardContent>
            </Card>
            <Card className="bg-orange-50 border-orange-100">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <Sun className="h-6 w-6 text-orange-500 mb-2" />
                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Light</span>
                <span className="text-lg font-bold text-slate-900">{plant.light}</span>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-100">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <Thermometer className="h-6 w-6 text-red-500 mb-2" />
                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Temp</span>
                <span className="text-lg font-bold text-slate-900">{plant.temperature}°C</span>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-100">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <Wind className="h-6 w-6 text-green-500 mb-2" />
                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Location</span>
                <span className="text-lg font-bold text-slate-900">{plant.location}</span>
              </CardContent>
            </Card>
          </div>

          {/* Care Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Care Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl">
                <div className="bg-white p-2 rounded-lg shadow-sm text-blue-500">
                  <Droplets size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Watering Schedule</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Water every 7-10 days. Allow the top inch of soil to dry out between waterings.
                    Next watering due: <span className="font-medium text-slate-900">{plant.nextWatering}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl">
                 <div className="bg-white p-2 rounded-lg shadow-sm text-orange-500">
                  <Sun size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Light Requirements</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Thrives in bright, indirect light. Avoid direct sunlight which can scorch leaves.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* History Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Plant History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative border-l-2 border-slate-100 ml-3 space-y-8 pl-8 py-2">
                {plant.history.map((event, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-[var(--color-primary)] shadow-sm" />
                    <p className="text-sm font-medium text-slate-900">{event.event}</p>
                    <p className="text-xs text-slate-500">{event.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
