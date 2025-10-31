import React from 'react';
import { Link } from 'react-router-dom';
import type { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  const img =
    experience.images?.[0] ||
    'https://via.placeholder.com/600x400?text=Experience';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <img
        src={img}
        alt={experience.title}
        className="w-full h-48 object-cover"
      />

      {/* Card Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-base font-semibold text-gray-800">
          {experience.title}
        </h3>

        {/* Location Tag (optional) */}
        {experience.location && (
          <span className="inline-block text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded mt-1">
            {experience.location}
          </span>
        )}

        {/* Description */}
        <p className="text-sm text-gray-600 mt-2">
          {experience.shortDescription ||
            'Curated small-group experience. Certified guide. Safety first with gear included.'}
        </p>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-800 font-medium">
            From <span className="font-semibold">₹{experience.pricePerPerson}</span>
          </p>
          <Link
            to={`/experience/${experience._id}`}
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-md text-sm font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
