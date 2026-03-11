import { useState } from "react";
import { mockLibrary } from "@/src/lib/mockData";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Search, Filter, Droplets, Sun, BarChart } from "lucide-react";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const filteredPlants = mockLibrary.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficultyFilter === "All" || plant.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Plant Care Library</h1>
        <p className="text-lg text-slate-600">
          Discover detailed care guides for hundreds of indoor and outdoor plants.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <Input 
            placeholder="Search for a plant..." 
            className="pl-10 h-12 text-lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'Easy', 'Medium', 'Hard'].map((level) => (
            <Button 
              key={level}
              variant={difficultyFilter === level ? "default" : "outline"}
              onClick={() => setDifficultyFilter(level)}
              className="h-12 px-6"
            >
              {level}
            </Button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPlants.map((plant) => (
          <Card key={plant.id} className="hover:shadow-lg transition-shadow duration-300 group cursor-pointer">
            <div className="relative h-56 overflow-hidden rounded-t-2xl">
              <img 
                src={plant.image} 
                alt={plant.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-white/90 backdrop-blur shadow-sm">
                  {plant.difficulty}
                </Badge>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-xl">{plant.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-slate-600">
                <Droplets size={18} className="text-blue-500" />
                <span>{plant.water}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Sun size={18} className="text-orange-500" />
                <span>{plant.light}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
