import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { ProjectCard } from '../components/common/ProjectCard';
import { projectService } from '../../data/services';
import { Search, Loader2 } from 'lucide-react';
import { Project } from '../../data/types';

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectService.syncAll();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <PageHeader
        title="Our Projects"
        subtitle="Explore our verified agricultural land projects"
      />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-w-3xl">
          <div>
            <label className="block mb-2 text-sm text-gray-700">Search Projects</label>
            <input
              type="text"
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm text-gray-700">Filter by Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
            >
              <option value="all">All Projects</option>
              <option value="available">Available</option>
              <option value="upcoming">Upcoming</option>
              <option value="sold">Sold Out</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            {isLoading ? (
              'Loading projects...'
            ) : (
              <>
                Showing <span className="font-semibold text-[#1F5E3B]">{filteredProjects.length}</span> project{filteredProjects.length !== 1 ? 's' : ''}
              </>
            )}
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
            <p className="text-gray-500">Fetching latest projects...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {!isLoading && filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-[#f1f3f1] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="mb-2 text-gray-700">No projects found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}