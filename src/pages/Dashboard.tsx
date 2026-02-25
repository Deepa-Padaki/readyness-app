import OverallReadiness from "../components/OverallReadiness";
import SkillBreakdown from "../components/SkillBreakdown";
import ContinuePractice from "../components/ContinuePractice";
import WeeklyGoals from "../components/WeeklyGoals";
import UpcomingAssessments from "../components/UpcomingAssessments";

const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>

      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness - Circular Progress */}
        <OverallReadiness score={72} />

        {/* Skill Breakdown - Radar Chart */}
        <SkillBreakdown />

        {/* Continue Practice */}
        <ContinuePractice />

        {/* Weekly Goals */}
        <WeeklyGoals />

        {/* Upcoming Assessments - spans full width on mobile, single column on large */}
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
