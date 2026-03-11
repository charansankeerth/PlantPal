import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { mockStats, mockActivity, mockTasks } from "@/src/lib/mockData";
import { Sprout, Droplets, Activity, Plus, CalendarCheck, Scissors } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', health: 85 },
  { name: 'Tue', health: 88 },
  { name: 'Wed', health: 87 },
  { name: 'Thu', health: 90 },
  { name: 'Fri', health: 92 },
  { name: 'Sat', health: 95 },
  { name: 'Sun', health: 94 },
];

export default function DashboardPage() {
  const upcomingTasksCount = mockTasks.filter(t => t.status === 'Pending').length;
  const overdueTasksCount = mockTasks.filter(t => t.status === 'Overdue').length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Good Morning, Jane! 🌿</h1>
          <p className="text-slate-500 mt-1">Here's what's happening with your plants today.</p>
        </div>
        <Link to="/add-plant">
          <Button className="gap-2">
            <Plus size={18} /> Add New Plant
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Plants</CardTitle>
            <Sprout className="h-4 w-4 text-[var(--color-primary)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalPlants}</div>
            <p className="text-xs text-slate-500 mt-1">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Needs Water</CardTitle>
            <Droplets className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.needsWater}</div>
            <p className="text-xs text-slate-500 mt-1">3 plants are thirsty</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Healthy Plants</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.healthy}</div>
            <p className="text-xs text-slate-500 mt-1">75% of your garden</p>
          </CardContent>
        </Card>
        <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Tasks Due</CardTitle>
            <CalendarCheck className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingTasksCount}</div>
            <p className="text-xs text-red-500 mt-1">{overdueTasksCount} overdue</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Overall Garden Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="health" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Care Tasks & Activity Column */}
        <div className="space-y-8">
          {/* Care Tasks Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Care Tasks Today</CardTitle>
              <Link to="/reminders">
                <Button variant="link" className="h-auto p-0 text-sm">View All</Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className={`
                      p-2 rounded-full
                      ${task.type === 'Water' ? 'bg-blue-100 text-blue-600' : 
                        task.type === 'Fertilize' ? 'bg-green-100 text-green-600' : 
                        task.type === 'Prune' ? 'bg-orange-100 text-orange-600' :
                        'bg-slate-100 text-slate-600'}
                    `}>
                      {task.type === 'Water' ? <Droplets size={16} /> : 
                       task.type === 'Fertilize' ? <Sprout size={16} /> : 
                       task.type === 'Prune' ? <Scissors size={16} /> :
                       <CalendarCheck size={16} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{task.type} {task.plantName}</p>
                      <p className={`text-xs ${task.status === 'Overdue' ? 'text-red-500 font-medium' : 'text-slate-500'}`}>
                        {task.status === 'Overdue' ? 'Overdue' : 'Due Today'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center shrink-0
                      ${activity.type === 'water' ? 'bg-blue-100 text-blue-600' : 
                        activity.type === 'issue' ? 'bg-red-100 text-red-600' : 
                        'bg-green-100 text-green-600'}
                    `}>
                      {activity.type === 'water' ? <Droplets size={14} /> : 
                       activity.type === 'issue' ? <Activity size={14} /> : 
                       <Plus size={14} />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {activity.type === 'water' ? `Watered ${activity.plantName}` :
                         activity.type === 'issue' ? `Issue with ${activity.plantName}` :
                         `Added ${activity.plantName}`}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{activity.time}</p>
                    </div>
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
