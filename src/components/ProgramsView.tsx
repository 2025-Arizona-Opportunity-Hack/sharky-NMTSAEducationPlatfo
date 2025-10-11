import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ProgramGrid } from './ProgramGrid';
import { AssignedVideos } from './AssignedVideos';
import { DashboardStats } from './DashboardStats';

interface ProgramsViewProps {
  onProgramSelect: (programId: string) => void;
}

export function ProgramsView({ onProgramSelect }: ProgramsViewProps) {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-2">My Programs</h1>
        <p className="text-lg text-[var(--text-gray)]">
          Access your enrolled programs and assigned materials
        </p>
      </div>

      {/* Stats Cards */}
      <DashboardStats />

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="general">General Programs</TabsTrigger>
          <TabsTrigger value="assigned">Assigned by Professional</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-0">
          <ProgramGrid onProgramSelect={onProgramSelect} />
        </TabsContent>

        <TabsContent value="assigned" className="mt-0">
          <AssignedVideos />
        </TabsContent>
      </Tabs>
    </div>
  );
}
