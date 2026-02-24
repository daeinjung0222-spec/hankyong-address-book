import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { COURSE_OPTIONS } from "@/lib/index";

interface SearchAndFilterProps {
  onSearch: (query: string) => void;
  onFilter: (course: string) => void;
  searchQuery: string;
  selectedCourse: string;
}

export function SearchAndFilter({
  onSearch,
  onFilter,
  searchQuery,
  selectedCourse,
}: SearchAndFilterProps) {
  const handleReset = () => {
    onSearch("");
    onFilter("all");
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-card rounded-xl border border-border shadow-sm">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative w-full flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="성명, 조직명, 부서명으로 검색..."
            className="pl-10 h-11 bg-background/50 focus-visible:ring-primary"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-[240px]">
            <Select
              value={selectedCourse || "all"}
              onValueChange={(value) => onFilter(value)}
            >
              <SelectTrigger className="h-11 bg-background/50 border-border">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="과정 필터" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체 과정</SelectItem>
                {COURSE_OPTIONS.map((course) => (
                  <SelectItem key={course} value={course}>
                    {course}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(searchQuery !== "" || (selectedCourse !== "all" && selectedCourse !== "")) && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleReset}
              className="h-11 w-11 shrink-0 text-muted-foreground hover:text-destructive transition-colors"
              title="검색 조건 초기화"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {selectedCourse && selectedCourse !== "all" && (
          <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1.5">
            {selectedCourse}
            <button 
              onClick={() => onFilter("all")} 
              className="hover:text-primary/70 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        )}
        {searchQuery && (
          <div className="px-3 py-1 rounded-full bg-accent/50 text-accent-foreground text-xs font-medium flex items-center gap-1.5">
            검색어: {searchQuery}
            <button 
              onClick={() => onSearch("")} 
              className="hover:text-accent-foreground/70 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
