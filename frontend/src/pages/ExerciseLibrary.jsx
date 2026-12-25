import { Filter, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import SearchBar from "../components/SearchBar";
import { useAuth } from "../context/AuthContext";
import { EQUIPMENT_LIST, EXERCISES_DATA, MUSCLE_CATEGORIES } from "../data/exercisesData";

const PAGE_SIZE = 9;

function ExerciseLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, toggleFavorite } = useAuth();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [muscle, setMuscle] = useState(searchParams.get("muscle") || "All");
  const [equipment, setEquipment] = useState(searchParams.get("equipment") || "All");
  const [difficulty, setDifficulty] = useState(searchParams.get("difficulty") || "All");
  const [exerciseType, setExerciseType] = useState(searchParams.get("type") || "All");
  const [sortBy, setSortBy] = useState("name-asc");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const urlMuscle = searchParams.get("muscle");
    const urlType = searchParams.get("type");
    if (urlMuscle) setMuscle(urlMuscle);
    if (urlType) setExerciseType(urlType);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = EXERCISES_DATA.filter((ex) => {
      const matchesMuscle = muscle === "Traps" ? ex.muscleGroup === "Back" : ex.muscleGroup === muscle;
      if (muscle !== "All" && !matchesMuscle) return false;
      if (equipment !== "All" && ex.equipment !== equipment) return false;
      if (difficulty !== "All" && ex.difficulty !== difficulty) return false;
      if (exerciseType !== "All" && ex.exerciseType !== exerciseType) return false;
      if (favoritesOnly && !favorites.includes(ex.id)) return false;
      if (q) {
        const haystack = `${ex.name} ${ex.muscleGroup} ${ex.equipment} ${ex.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const diffOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 };
    return [...list].sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "difficulty-asc") return diffOrder[a.difficulty] - diffOrder[b.difficulty];
      if (sortBy === "difficulty-desc") return diffOrder[b.difficulty] - diffOrder[a.difficulty];
      return 0;
    });
  }, [difficulty, equipment, exerciseType, favorites, favoritesOnly, muscle, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetFilters = () => {
    setSearch("");
    setMuscle("All");
    setEquipment("All");
    setDifficulty("All");
    setExerciseType("All");
    setFavoritesOnly(false);
    setSortBy("name-asc");
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
            Exercise Directory
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-1">
            Exercise Library
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            {EXERCISES_DATA.length} movements organized by muscle group, equipment, difficulty, and
            movement pattern.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={resetFilters}>
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Filters
        </Button>
      </div>

      {/* Filters Bar */}
      <div className="bg-surface border border-border rounded-md p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setPage(1);
              }}
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <select
              aria-label="Filter by muscle group"
              value={muscle}
              onChange={(e) => {
                setMuscle(e.target.value);
                setPage(1);
              }}
              className="h-11 px-3 bg-canvas border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
            >
              <option value="All">All Muscles</option>
              {MUSCLE_CATEGORIES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by equipment"
              value={equipment}
              onChange={(e) => {
                setEquipment(e.target.value);
                setPage(1);
              }}
              className="h-11 px-3 bg-canvas border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
            >
              <option value="All">All Equipment</option>
              {EQUIPMENT_LIST.map((eq) => (
                <option key={eq} value={eq}>
                  {eq}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by difficulty"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value);
                setPage(1);
              }}
              className="h-11 px-3 bg-canvas border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              aria-label="Filter by exercise type"
              value={exerciseType}
              onChange={(e) => {
                setExerciseType(e.target.value);
                setPage(1);
              }}
              className="h-11 px-3 bg-canvas border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
            >
              <option value="All">All Types</option>
              <option value="Compound">Compound</option>
              <option value="Isolation">Isolation</option>
              <option value="Core">Core</option>
              <option value="Mobility">Mobility</option>
              <option value="Cardio">Cardio</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-ink-secondary">
              <Filter className="w-3.5 h-3.5 text-lime" />
              Showing <strong className="text-ink-primary">{filtered.length}</strong> exercises
            </span>
            <button
              type="button"
              onClick={() => {
                setFavoritesOnly((prev) => !prev);
                setPage(1);
              }}
              className={`px-2.5 py-1 rounded border font-medium transition-colors ${
                favoritesOnly
                  ? "border-lime bg-lime/15 text-lime"
                  : "border-border bg-canvas text-ink-secondary hover:text-ink-primary"
              }`}
            >
              Saved Only ({favorites.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-ink-secondary">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-8 px-2.5 bg-canvas border border-border rounded text-xs text-ink-primary focus:outline-none focus:border-lime"
            >
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="difficulty-asc">Difficulty (Beginner first)</option>
              <option value="difficulty-desc">Difficulty (Advanced first)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {paginated.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginated.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              isFavorite={favorites.includes(exercise.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-md p-12 text-center space-y-3">
          <p className="font-display font-bold text-lg">No exercises matched your filters</p>
          <p className="text-sm text-ink-secondary">
            Try clearing your search query or switching muscle/equipment filters.
          </p>
          <Button variant="primary" size="sm" onClick={resetFilters}>
            Reset All Filters
          </Button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="text-xs text-ink-secondary px-3">
            Page <strong className="text-ink-primary">{currentPage}</strong> of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

export default ExerciseLibrary;
