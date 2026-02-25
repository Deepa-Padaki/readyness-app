import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Calendar, Clock } from "lucide-react";

const assessments = [
  {
    title: "DSA Mock Test",
    date: "Tomorrow",
    time: "10:00 AM",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "System Design Review",
    date: "Wed",
    time: "2:00 PM",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "HR Interview Prep",
    date: "Friday",
    time: "11:00 AM",
    color: "bg-green-100 text-green-700",
  },
];

const UpcomingAssessments = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {assessments.map((assessment, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${assessment.color}`}
              >
                <Calendar className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">
                  {assessment.title}
                </h4>
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {assessment.date}, {assessment.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default UpcomingAssessments;
