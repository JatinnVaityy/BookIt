import ExperienceCard from "../components/ExperienceCard";
import { useFetch } from "../hooks/useFetch";
import { getExperiences } from "../api";
import { useLocation } from "react-router-dom";

export default function Home() {
  const { data, loading, error } = useFetch(getExperiences, []);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  if (loading)
    return <div className="text-center py-20">Loading experiences...</div>;
  if (error)
    return (
      <div className="text-center py-20 text-red-600">
        Failed to load experiences
      </div>
    );

  const filteredData = data?.filter((exp: any) =>
    exp.title.toLowerCase().includes(searchQuery)
  );

  return (
    <main className="h-[calc(100vh-64px)] overflow-y-auto custom-scroll bg-[#F9F9F9]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {searchQuery && (
          <h2 className="text-gray-700 text-sm mb-4">
            Showing results for:{" "}
            <span className="font-medium">"{searchQuery}"</span>
          </h2>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredData?.length ? (
            filteredData.map((exp: any) => (
              <ExperienceCard key={exp._id} experience={exp} />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500">
              No experiences found.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
