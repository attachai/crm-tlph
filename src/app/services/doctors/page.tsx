"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { doctors, type Doctor } from "@/content/doctors";
import { branches } from "@/content/branches";
import { centers } from "@/content/centers";

// Search icon component
function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

// Clear/X icon component
function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function DoctorsPage() {
  const [searchName, setSearchName] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedCenter, setSelectedCenter] = useState("");

  // Get branch title by slug
  const getBranchTitle = (slug: string) => {
    const branch = branches.find((b) => b.slug === slug);
    return branch?.title || slug;
  };

  // Get center title by slug
  const getCenterTitle = (slug: string) => {
    const center = centers.find((c) => c.slug === slug);
    return center?.title || slug;
  };

  // Filter doctors based on search criteria
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      // Filter by name
      const matchesName = searchName === "" || 
        doctor.name.toLowerCase().includes(searchName.toLowerCase());

      // Filter by branch
      const matchesBranch = selectedBranch === "" || 
        doctor.branches.includes(selectedBranch);

      // Filter by center/specialization
      const matchesCenter = selectedCenter === "" || 
        doctor.specializations.includes(selectedCenter);

      return matchesName && matchesBranch && matchesCenter;
    });
  }, [searchName, selectedBranch, selectedCenter]);

  // Clear all filters
  const clearFilters = () => {
    setSearchName("");
    setSelectedBranch("");
    setSelectedCenter("");
  };

  const hasActiveFilters = searchName !== "" || selectedBranch !== "" || selectedCenter !== "";

  return (
    <>
      <PageHeader
        title="ค้นหาแพทย์"
        subtitle="ค้นหาสัตวแพทย์ผู้เชี่ยวชาญจากสาขาและศูนย์เฉพาะทาง"
      />

      <Container className="py-8">
        {/* Filter Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-4">
              {/* Search by Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  ค้นหาจากชื่อแพทย์
                </label>
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    placeholder="พิมพ์ชื่อแพทย์..."
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>

              {/* Filter by Branch */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  สาขา
                </label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors bg-white"
                >
                  <option value="">ทุกสาขา</option>
                  {branches.map((branch) => (
                    <option key={branch.slug} value={branch.slug}>
                      {branch.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter by Center/Specialization */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  ศูนย์/คลินิก
                </label>
                <select
                  value={selectedCenter}
                  onChange={(e) => setSelectedCenter(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors bg-white"
                >
                  <option value="">ทุกศูนย์/คลินิก</option>
                  {centers.map((center) => (
                    <option key={center.slug} value={center.slug}>
                      {center.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters & Clear */}
            {hasActiveFilters && (
              <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {searchName && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-100 text-brand-800 text-sm rounded-full">
                      ชื่อ: {searchName}
                      <button onClick={() => setSearchName("")} className="hover:text-brand-600">
                        <XIcon className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                  {selectedBranch && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-sm rounded-full">
                      สาขา: {getBranchTitle(selectedBranch)}
                      <button onClick={() => setSelectedBranch("")} className="hover:text-emerald-600">
                        <XIcon className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                  {selectedCenter && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      ศูนย์: {getCenterTitle(selectedCenter)}
                      <button onClick={() => setSelectedCenter("")} className="hover:text-purple-600">
                        <XIcon className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                </div>
                <button
                  onClick={clearFilters}
                  className="text-sm text-slate-500 hover:text-slate-700 underline"
                >
                  ล้างตัวกรองทั้งหมด
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-slate-600">
            พบ <span className="font-semibold text-slate-900">{filteredDoctors.length}</span> รายการ
            {filteredDoctors.length !== doctors.length && (
              <span className="text-slate-400"> จากทั้งหมด {doctors.length} รายการ</span>
            )}
          </p>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                getBranchTitle={getBranchTitle}
                getCenterTitle={getCenterTitle}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">ไม่พบแพทย์ที่ตรงกับการค้นหา</h3>
              <p className="text-slate-500 mb-4">ลองปรับเงื่อนไขการค้นหาใหม่</p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            </CardContent>
          </Card>
        )}

        {/* Quick Links Section */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="bg-gradient-to-br from-brand-50 to-brand-100 border-brand-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-brand-900 mb-2">ค้นหาตามสาขา</h3>
              <p className="text-brand-700 text-sm mb-4">เลือกสาขาโรงพยาบาลเพื่อดูแพทย์ประจำ</p>
              <div className="flex flex-wrap gap-2">
                {branches.slice(0, 5).map((branch) => (
                  <button
                    key={branch.slug}
                    onClick={() => {
                      clearFilters();
                      setSelectedBranch(branch.slug);
                    }}
                    className="px-3 py-1.5 bg-white text-brand-700 text-sm rounded-full hover:bg-brand-500 hover:text-white transition-colors border border-brand-200"
                  >
                    {branch.title}
                  </button>
                ))}
                {branches.length > 5 && (
                  <span className="px-3 py-1.5 text-brand-600 text-sm">+{branches.length - 5} สาขา</span>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">ค้นหาตามศูนย์เฉพาะทาง</h3>
              <p className="text-purple-700 text-sm mb-4">เลือกศูนย์หรือคลินิกเพื่อดูแพทย์ผู้เชี่ยวชาญ</p>
              <div className="flex flex-wrap gap-2">
                {centers.slice(0, 5).map((center) => (
                  <button
                    key={center.slug}
                    onClick={() => {
                      clearFilters();
                      setSelectedCenter(center.slug);
                    }}
                    className="px-3 py-1.5 bg-white text-purple-700 text-sm rounded-full hover:bg-purple-600 hover:text-white transition-colors border border-purple-200"
                  >
                    {center.title}
                  </button>
                ))}
                {centers.length > 5 && (
                  <span className="px-3 py-1.5 text-purple-600 text-sm">+{centers.length - 5} ศูนย์</span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  );
}

// Doctor Card Component
function DoctorCard({
  doctor,
  getBranchTitle,
  getCenterTitle,
}: {
  doctor: Doctor;
  getBranchTitle: (slug: string) => string;
  getCenterTitle: (slug: string) => string;
}) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow text-center">
      <CardContent className="p-6">
        {/* Circular Profile Image */}
        <div className="flex justify-center mb-4">
          <div className="relative w-28 h-28 rounded-full ring-4 ring-brand-100 overflow-hidden">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Doctor Name */}
        <h3 className="text-lg font-bold text-brand-600 mb-1">{doctor.name}</h3>
        
        {/* Position/English Name */}
        <p className="text-sm text-slate-500 mb-3">{doctor.position}</p>

        {/* Specializations */}
        <div className="text-sm text-brand-600 mb-3">
          {doctor.specializations.map((spec, idx) => (
            <span key={spec}>
              {getCenterTitle(spec)}
              {idx < doctor.specializations.length - 1 && " / "}
            </span>
          ))}
        </div>

        {/* Branch Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {doctor.branches.map((branch) => (
            <span
              key={branch}
              className="px-3 py-1 bg-brand-50 text-brand-600 text-xs rounded-full"
            >
              {getBranchTitle(branch)}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 pt-4 border-t border-slate-100">
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 px-6 py-2 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            ทำนัด
          </Link>
          <button
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            รายละเอียด
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
