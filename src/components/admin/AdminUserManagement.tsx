import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, MapPin, Award, CheckCircle2, XCircle, Search, UserCheck } from 'lucide-react';

export const AdminUserManagement: React.FC = () => {
  const { artisans, verifyArtisan } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArtisans = artisans.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.craft.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-heritage-lightBeige">
        <div>
          <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
            Artisan & User Governance (कारीगर व उपयोगकर्ता प्रबंधन)
          </h1>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Verify GI Tag certifications, manage artisan credentials, and audit user accounts.
          </p>
        </div>

        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-3 text-heritage-mutedBrown" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search artisan or craft..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none"
          />
        </div>
      </div>

      {/* Artisans Table */}
      <div className="bg-white rounded-3xl border-2 border-heritage-sandLight shadow-heritage overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-heritage-deepBrown">
            <thead className="bg-heritage-cream/60 border-b border-heritage-sandLight text-heritage-mutedBrown font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-4">Artisan & Craft</th>
                <th className="p-4">Location / Guild</th>
                <th className="p-4">Experience</th>
                <th className="p-4">Monthly Capacity</th>
                <th className="p-4">GI Certification</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-heritage-lightBeige">
              {filteredArtisans.map((artisan) => (
                <tr key={artisan.id} className="hover:bg-heritage-cream/20 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={artisan.avatar}
                        alt={artisan.name}
                        className="w-10 h-10 rounded-full object-cover border border-heritage-sandLight"
                      />
                      <div>
                        <span className="font-bold block text-heritage-deepBrown">{artisan.name}</span>
                        <span className="text-[11px] text-heritage-terracotta">{artisan.craft}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-heritage-terracotta" /> {artisan.location}
                    </span>
                  </td>
                  <td className="p-4 font-semibold">{artisan.experienceYears} Years</td>
                  <td className="p-4 font-semibold">{artisan.monthlyCapacity}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        artisan.isVerified
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{artisan.isVerified ? 'GI Tag Verified' : 'Pending Verification'}</span>
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => verifyArtisan(artisan.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition shadow-sm ${
                        artisan.isVerified
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          : 'bg-green-700 text-white hover:bg-green-800'
                      }`}
                    >
                      {artisan.isVerified ? 'Revoke Status' : 'Verify Artisan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
