import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import UploadZone from '@/components/UploadZone';
import { GraduationCap, FolderOpen, Star, Calendar, FileText, Award } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Coursework = () => {
  const [assignments, setAssignments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    grade: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    date: new Date().toISOString().split('T')[0]
  });
  const { toast } = useToast();

  useEffect(() => {
    const savedAssignments = localStorage.getItem('portfolioAssignments');
    const savedProjects = localStorage.getItem('portfolioProjects');
    
    if (savedAssignments) {
      setAssignments(JSON.parse(savedAssignments));
    }
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  const saveAssignments = (updatedAssignments) => {
    localStorage.setItem('portfolioAssignments', JSON.stringify(updatedAssignments));
    setAssignments(updatedAssignments);
  };

  const saveProjects = (updatedProjects) => {
    localStorage.setItem('portfolioProjects', JSON.stringify(updatedProjects));
    setProjects(updatedProjects);
  };

  const addAssignment = () => {
    if (!newAssignment.title.trim() || !newAssignment.description.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Title and description are required for assignments.",
        variant: "destructive"
      });
      return;
    }

    const assignment = {
      id: Date.now(),
      ...newAssignment,
      createdAt: new Date().toISOString(),
      files: []
    };

    saveAssignments([...assignments, assignment]);
    setNewAssignment({
      title: '',
      description: '',
      grade: '',
      date: new Date().toISOString().split('T')[0]
    });

    toast({
      title: "Assignment added successfully!",
      description: "Your assignment has been added to your portfolio.",
    });
  };

  const addProject = () => {
    if (!newProject.title.trim() || !newProject.description.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Title and description are required for projects.",
        variant: "destructive"
      });
      return;
    }

    const project = {
      id: Date.now(),
      ...newProject,
      createdAt: new Date().toISOString(),
      files: []
    };

    saveProjects([...projects, project]);
    setNewProject({
      title: '',
      description: '',
      technologies: '',
      date: new Date().toISOString().split('T')[0]
    });

    toast({
      title: "Project added successfully!",
      description: "Your project has been added to your portfolio.",
    });
  };

  const handleAssignmentUpload = (files) => {
    toast({
      title: "Files uploaded!",
      description: "Assignment files have been uploaded successfully.",
    });
  };

  const handleProjectUpload = (files) => {
    toast({
      title: "Files uploaded!",
      description: "Project files have been uploaded successfully.",
    });
  };

  const getGradeColor = (grade) => {
    const numGrade = parseFloat(grade);
    if (numGrade >= 90) return 'text-green-600 bg-green-100';
    if (numGrade >= 80) return 'text-blue-600 bg-blue-100';
    if (numGrade >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-color)' }}>
          Coursework Portfolio
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Showcase your academic achievements, assignments, and project work throughout your learning journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Assignments Section */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: 'var(--primary-color)' }}>
                  <GraduationCap className="h-5 w-5" />
                  Add Assignment
                </CardTitle>
                <CardDescription>
                  Upload and document your completed assignments
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="assignment-title">Assignment Title</Label>
                  <Input
                    id="assignment-title"
                    placeholder="e.g., Research Paper on E-Learning"
                    value={newAssignment.title}
                    onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="assignment-grade">Grade (Optional)</Label>
                    <Input
                      id="assignment-grade"
                      placeholder="e.g., 95, A+, Excellent"
                      value={newAssignment.grade}
                      onChange={(e) => setNewAssignment({ ...newAssignment, grade: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="assignment-date">Date Completed</Label>
                    <Input
                      id="assignment-date"
                      type="date"
                      value={newAssignment.date}
                      onChange={(e) => setNewAssignment({ ...newAssignment, date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment-description">Description</Label>
                  <Textarea
                    id="assignment-description"
                    placeholder="Describe the assignment, key learnings, and outcomes..."
                    className="min-h-[100px]"
                    value={newAssignment.description}
                    onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                  />
                </div>

                <Button 
                  onClick={addAssignment}
                  className="w-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  Add Assignment
                </Button>

                <UploadZone
                  title="Upload Assignment Files"
                  onFileUpload={handleAssignmentUpload}
                  multiple={true}
                  acceptedTypes=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Assignments List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle style={{ color: 'var(--primary-color)' }}>
                  My Assignments ({assignments.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {assignments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No assignments added yet. Start building your portfolio!</p>
                    </div>
                  ) : (
                    assignments.map((assignment) => (
                      <motion.div
                        key={assignment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{assignment.title}</h4>
                          <div className="flex items-center gap-2">
                            {assignment.grade && (
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(assignment.grade)}`}>
                                {assignment.grade}
                              </span>
                            )}
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              {assignment.date}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{assignment.description}</p>
                      </motion.div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Projects Section */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: '#0891b2' }}>
                  <FolderOpen className="h-5 w-5" />
                  Add Project
                </CardTitle>
                <CardDescription>
                  Showcase your project work and practical applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="project-title">Project Title</Label>
                  <Input
                    id="project-title"
                    placeholder="e.g., E-Learning Platform Design"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-technologies">Technologies Used</Label>
                    <Input
                      id="project-technologies"
                      placeholder="e.g., React, Node.js, MongoDB"
                      value={newProject.technologies}
                      onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project-date">Completion Date</Label>
                    <Input
                      id="project-date"
                      type="date"
                      value={newProject.date}
                      onChange={(e) => setNewProject({ ...newProject, date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project-description">Project Description</Label>
                  <Textarea
                    id="project-description"
                    placeholder="Describe your project, objectives, methodology, and outcomes..."
                    className="min-h-[100px]"
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  />
                </div>

                <Button 
                  onClick={addProject}
                  className="w-full"
                  style={{ backgroundColor: '#0891b2' }}
                >
                  Add Project
                </Button>

                <UploadZone
                  title="Upload Project Files"
                  onFileUpload={handleProjectUpload}
                  multiple={true}
                  acceptedTypes=".pdf,.doc,.docx,.zip,.jpg,.jpeg,.png,.gif"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Projects List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle style={{ color: '#0891b2' }}>
                  My Projects ({projects.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {projects.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Award className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No projects added yet. Showcase your work!</p>
                    </div>
                  ) : (
                    projects.map((project) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{project.title}</h4>
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="h-3 w-3 mr-1" />
                            {project.date}
                          </div>
                        </div>
                        {project.technologies && (
                          <div className="mb-2">
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              {project.technologies}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                      </motion.div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Coursework;