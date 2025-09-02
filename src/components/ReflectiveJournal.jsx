import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import UploadZone from '@/components/UploadZone';
import { BookOpen, FileText, Lightbulb, Plus, Calendar } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ReflectiveJournal = () => {
  const [entries, setEntries] = useState({
    courseContent: [],
    assignments: [],
    learningProcess: []
  });
  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0]
  });
  const { toast } = useToast();

  useEffect(() => {
    const savedEntries = localStorage.getItem('reflectiveJournalEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  const saveEntries = (updatedEntries) => {
    localStorage.setItem('reflectiveJournalEntries', JSON.stringify(updatedEntries));
    setEntries(updatedEntries);
  };

  const addEntry = (category) => {
    if (!newEntry.title.trim() || !newEntry.content.trim()) {
      toast({
        title: "Please fill in all fields",
        description: "Both title and content are required for journal entries.",
        variant: "destructive"
      });
      return;
    }

    const entry = {
      id: Date.now(),
      ...newEntry,
      createdAt: new Date().toISOString()
    };

    const updatedEntries = {
      ...entries,
      [category]: [...entries[category], entry]
    };

    saveEntries(updatedEntries);
    setNewEntry({ title: '', content: '', date: new Date().toISOString().split('T')[0] });
    
    toast({
      title: "Entry added successfully!",
      description: "Your reflection has been saved to your journal.",
    });
  };

  const handleFileUpload = (category, files) => {
    const fileEntries = Array.isArray(files) ? files : [files];
    const entries_with_files = fileEntries.map(file => ({
      id: Date.now() + Math.random(),
      title: file.name,
      content: `Uploaded file: ${file.name}`,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      isFile: true,
      fileData: file
    }));

    const updatedEntries = {
      ...entries,
      [category]: [...entries[category], ...entries_with_files]
    };

    saveEntries(updatedEntries);
  };

  const tabData = [
    {
      id: 'courseContent',
      label: 'Course Content',
      icon: BookOpen,
      description: 'Reflect on course materials, lectures, and key concepts',
      color: 'var(--primary-color)'
    },
    {
      id: 'assignments',
      label: 'Assignments',
      icon: FileText,
      description: 'Document your assignment experiences and learnings',
      color: '#0891b2'
    },
    {
      id: 'learningProcess',
      label: 'Learning Process',
      icon: Lightbulb,
      description: 'Track your learning journey and personal insights',
      color: 'var(--link-hover-color)'
    }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-color)' }}>
          Reflective Journal
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Document your learning journey through thoughtful reflection on course content, 
          assignments, and your personal learning process.
        </p>
      </motion.div>

      <Tabs defaultValue="courseContent" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          {tabData.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2">
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabData.map((tab) => (
          <TabsContent key={tab.id} value={tab.id}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Add New Entry */}
              <Card className="glass-effect card-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: tab.color }}>
                    <tab.icon className="h-5 w-5" />
                    Add New Entry
                  </CardTitle>
                  <CardDescription>{tab.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter entry title..."
                      value={newEntry.title}
                      onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newEntry.date}
                      onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Reflection Content</Label>
                    <Textarea
                      id="content"
                      placeholder="Write your reflection here..."
                      className="min-h-[120px]"
                      value={newEntry.content}
                      onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                    />
                  </div>

                  <Button 
                    onClick={() => addEntry(tab.id)}
                    className="w-full"
                    style={{ backgroundColor: tab.color }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Entry
                  </Button>

                  <div className="pt-4 border-t">
                    <UploadZone
                      title="Upload Content"
                      onFileUpload={(files) => handleFileUpload(tab.id, files)}
                      multiple={true}
                      acceptedTypes=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Entries List */}
              <Card className="glass-effect card-shadow">
                <CardHeader>
                  <CardTitle style={{ color: tab.color }}>
                    Recent Entries ({entries[tab.id].length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {entries[tab.id].length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <tab.icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No entries yet. Start reflecting on your learning journey!</p>
                      </div>
                    ) : (
                      entries[tab.id].map((entry) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{entry.title}</h4>
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              {entry.date}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-3">{entry.content}</p>
                          {entry.isFile && (
                            <div className="mt-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                              📎 File attachment
                            </div>
                          )}
                        </motion.div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ReflectiveJournal;