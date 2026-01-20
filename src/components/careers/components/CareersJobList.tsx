import { MoveRight, Plus } from "lucide-react";

interface CareersJobListProps {
  jobs: string[];
  selectedJob: string | null;
  onSelectJob: (job: string) => void;
}

const CareersJobList = ({
  jobs,
  selectedJob,
  onSelectJob,
}: CareersJobListProps) => {
  return (
    <div className="space-y-4">
      {jobs.map((job) => {
        const isSelected = selectedJob === job;
        return (
          <button
            type="button"
            key={job}
            onClick={() => onSelectJob(job)}
            className={`w-full p-6 rounded-2xl flex justify-between items-center cursor-pointer transition-all duration-300 border text-left ${
              isSelected
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background border-border hover:border-primary/50"
            }`}
          >
            <span className="text-xl font-bold">{job}</span>
            {isSelected ? (
              <MoveRight className="w-6 h-6" />
            ) : (
              <Plus className="w-6 h-6" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export { CareersJobList };
