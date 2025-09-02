import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Target, TrendingUp, Calendar, CheckCircle, Circle, Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ProfessionalDevelopment = () => {
  const [goals, setGoals] = useState([]);
  const [plans, setPlans] = useState([]);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'skill',
    targetDate: '',
    priority: 'medium'
  });
  const [newPlan, setNewPlan] = useState({
    title: '',
    description: '',
    steps: [''],
    timeline: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    const savedGoals = localStorage.getItem('professionalGoals');
    const savedPlans = localStorage.getItem('developmentPlans');
    
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
    if (savedPlans) {
      setPlans(JSON.parse(savedPlans));
    }
  }, []);

  const saveGoals = (updatedGoals) => {
    localStorage.setItem('professionalGoals', JSON.stringify(updatedGoals));
    setGoals(updatedGoals);
  };

  const savePlans = (updatedPlans) => {
    localStorage.setItem('developmentPlans', JSON.stringify(updatedPlans));
    setPlans(updatedPlans);
  };

  const addGoal = () => {
    if (!newGoal.title.trim() || !newGoal.description.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Title and description are required for goals.",
        variant: "destructive"
      });
      return;
    }

    const goal = {
      id: Date.now(),
      ...newGoal,
      completed: false,
      createdAt: new Date().toISOString()
    };

    saveGoals([...goals, goal]);
    setNewGoal({
      title: '',
      description: '',
      category: 'skill',
      targetDate: '',
      priority: 'medium'
    });

    toast({
      title: "Goal added successfully!",
      description: "Your professional goal has been added to your development plan.",
    });
  };

  const toggleGoalCompletion = (goalId) => {
    const updatedGoals = goals.map(goal =>
      goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
    );
    saveGoals(updatedGoals);
    
    toast({
      title: "Goal updated!",
      description: "Goal completion status has been updated.",
    });
  };

  const addPlan = () => {
    if (!newPlan.title.trim() || !newPlan.description.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Title and description are required for development plans.",
        variant: "destructive"
      });
      return;
    }

    const plan = {
      id: Date.now(),
      ...newPlan,
      steps: newPlan.steps.filter(step => step.trim() !== ''),
      createdAt: new Date().toISOString()
    };

    savePlans([...plans, plan]);
    setNewPlan({
      title: '',
      description: '',
      steps: [''],
      timeline: ''
    });

    toast({
      title: "Development plan added!",
      description: "Your professional development plan has been created.",
    });
  };

  const addStep = () => {
    setNewPlan({
      ...newPlan,
      steps: [...newPlan.steps, '']
    });
  };

  const updateStep = (index, value) => {
    const updatedSteps = [...newPlan.steps];
    updatedSteps[index] = value;
    setNewPlan({
      ...newPlan,
      steps: updatedSteps
    });
  };

  const removeStep = (index) => {
    if (newPlan.steps.length > 1) {
      const updatedSteps = newPlan.steps.filter((_, i) => i !== index);
      setNewPlan({
        ...newPlan,
        steps: updatedSteps
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'skill': return '🎯';
      case 'career': return '🚀';
      case 'education': return '📚';
      case 'certification': return '🏆';
      default: return '📋';
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-color)' }}>
          Professional Development Plan
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Plan your future goals and outline your path for continued professional development in e-learning and beyond.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Goals Section */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: 'var(--primary-color)' }}>
                  <Target className="h-5 w-5" />
                  Set Professional Goals
                </CardTitle>
                <CardDescription>
                  Define your future objectives and career aspirations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-title">Goal Title</Label>
                  <Input
                    id="goal-title"
                    placeholder="e.g., Master Advanced E-Learning Technologies"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="goal-category">Category</Label>
                    <select
                      id="goal-category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={newGoal.category}
                      onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                    >
                      <option value="skill">Skill Development</option>
                      <option value="career">Career Advancement</option>
                      <option value="education">Education</option>
                      <option value="certification">Certification</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal-priority">Priority</Label>
                    <select
                      id="goal-priority"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={newGoal.priority}
                      onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value })}
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goal-target-date">Target Date</Label>
                  <Input
                    id="goal-target-date"
                    type="date"
                    value={newGoal.targetDate}
                    onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goal-description">Description</Label>
                  <Textarea
                    id="goal-description"
                    placeholder="Describe your goal, why it's important, and how you plan to achieve it..."
                    className="min-h-[100px]"
                    value={newGoal.description}
                    onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  />
                </div>

                <Button 
                  onClick={addGoal}
                  className="w-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  Add Goal
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Goals List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle style={{ color: 'var(--primary-color)' }}>
                  My Goals ({goals.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {goals.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No goals set yet. Start planning your professional future!</p>
                    </div>
                  ) : (
                    goals.map((goal) => (
                      <motion.div
                        key={goal.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow ${
                          goal.completed ? 'opacity-75' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-start gap-3">
                            <button
                              onClick={() => toggleGoalCompletion(goal.id)}
                              className="mt-1"
                            >
                              {goal.completed ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <Circle className="h-5 w-5 text-gray-400" />
                              )}
                            </button>
                            <div>
                              <h4 className={`font-semibold ${goal.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                {getCategoryIcon(goal.category)} {goal.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(goal.priority)}`}>
                              {goal.priority}
                            </span>
                            {goal.targetDate && (
                              <div className="flex items-center text-xs text-gray-500">
                                <Calendar className="h-3 w-3 mr-1" />
                                {goal.targetDate}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Development Plans Section */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: '#0891b2' }}>
                  <TrendingUp className="h-5 w-5" />
                  Create Development Plan
                </CardTitle>
                <CardDescription>
                  Outline detailed plans for your professional growth
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="plan-title">Plan Title</Label>
                  <Input
                    id="plan-title"
                    placeholder="e.g., E-Learning Specialist Certification Path"
                    value={newPlan.title}
                    onChange={(e) => setNewPlan({ ...newPlan, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plan-timeline">Timeline</Label>
                  <Input
                    id="plan-timeline"
                    placeholder="e.g., 6 months, 1 year, 2024-2025"
                    value={newPlan.timeline}
                    onChange={(e) => setNewPlan({ ...newPlan, timeline: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plan-description">Description</Label>
                  <Textarea
                    id="plan-description"
                    placeholder="Describe your development plan and its objectives..."
                    className="min-h-[80px]"
                    value={newPlan.description}
                    onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Action Steps</Label>
                  {newPlan.steps.map((step, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder={`Step ${index + 1}...`}
                        value={step}
                        onChange={(e) => updateStep(index, e.target.value)}
                      />
                      {newPlan.steps.length > 1 && (
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeStep(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={addStep}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Step
                  </Button>
                </div>

                <Button 
                  onClick={addPlan}
                  className="w-full"
                  style={{ backgroundColor: '#0891b2' }}
                >
                  Create Plan
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Plans List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-effect card-shadow">
              <CardHeader>
                <CardTitle style={{ color: '#0891b2' }}>
                  My Development Plans ({plans.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {plans.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No development plans created yet. Start planning your growth!</p>
                    </div>
                  ) : (
                    plans.map((plan) => (
                      <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{plan.title}</h4>
                          {plan.timeline && (
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              {plan.timeline}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
                        {plan.steps.length > 0 && (
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-gray-700">Action Steps:</p>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {plan.steps.slice(0, 3).map((step, index) => (
                                <li key={index} className="flex items-center gap-2">
                                  <Circle className="h-2 w-2 fill-current" />
                                  {step}
                                </li>
                              ))}
                              {plan.steps.length > 3 && (
                                <li className="text-gray-500">...and {plan.steps.length - 3} more steps</li>
                              )}
                            </ul>
                          </div>
                        )}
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

export default ProfessionalDevelopment;