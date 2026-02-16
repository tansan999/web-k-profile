// src/pages/my-work/useWork.js
import { projects } from "../../data/projects";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

export const useWork = () => {
  const outlet = useOutletContext();

  const isHeroOpen = outlet?.isHeroOpen ?? false;
  const toggleHero = outlet?.toggleHero ?? (() => {});

  const [activeTab, setActiveTab] = useState("work");
  const [activeFilter, setActiveFilter] = useState("All");

  const handleTabChange = (newValue) => setActiveTab(newValue);
  const handleFilterChange = (newFilter) => setActiveFilter(newFilter);

  const filters = ["All", "Sites", "Design", "Replicas", "Live Projects"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // преобразуем stack -> tech для Work.jsx
  const normalizedProjects = filteredProjects.map((p) => ({
    ...p,
    tech: p.stack ?? p.tech ?? [],
  }));

  return {
    isHeroOpen,
    toggleHero,
    activeTab,
    handleTabChange,
    activeFilter,
    handleFilterChange,
    filters,
    projects: normalizedProjects,
  };
};
