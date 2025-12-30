import { MapPin, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Project } from '../../../data/types';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  // Calculate discount percentage if both prices exist
  const calculateDiscount = () => {
    if (project.originalPrice && project.offerPrice) {
      const original = parseFloat(project.originalPrice.replace(/[₹,]/g, ''));
      const offer = parseFloat(project.offerPrice.replace(/[₹,]/g, ''));
      const discount = Math.round(((original - offer) / original) * 100);
      return discount;
    }
    return 0;
  };

  const discount = calculateDiscount();

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all border border-gray-200">
      <div className="relative h-52">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-md flex items-center gap-1">
            <Tag className="w-4 h-4" />
            {discount}% OFF
          </div>
        )}
        <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-lg text-sm font-medium shadow-md ${
          project.status === 'available' ? 'bg-[#1F5E3B] text-white' : 'bg-white text-gray-700'
        }`}>
          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </div>
      </div>
      <CardContent className="p-5">
        <h3 className="mb-2">{project.name}</h3>
        <div className="flex items-start gap-2 mb-4">
          <MapPin className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
          <span className="text-gray-600 text-sm">{project.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div>
            {project.originalPrice && project.offerPrice ? (
              <div className="space-y-1">
                <div className="text-gray-400 text-sm line-through">{project.originalPrice} <span className="text-xs">per Sq Yd</span></div>
                <div className="text-[#1F5E3B] font-semibold text-xl">{project.offerPrice} <span className="text-sm text-gray-600">per Sq Yd</span></div>
              </div>
            ) : (
              <div className="text-[#1F5E3B] font-semibold text-lg">{project.price} <span className="text-sm text-gray-600">per Sq Yd</span></div>
            )}
            <div className="text-sm text-gray-500 mt-1">{project.area}</div>
          </div>
        </div>
        <Link to={`/projects/${project.id}`}>
          <button
            className="w-full px-4 py-2.5 border-2 border-[#1F5E3B] text-[#1F5E3B] hover:bg-[#1F5E3B] hover:text-white rounded-lg transition-colors font-medium"
          >
            View Details
          </button>
        </Link>
      </CardContent>
    </Card>
  );
}