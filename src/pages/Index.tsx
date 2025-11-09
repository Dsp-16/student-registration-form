import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StudentForm } from "@/components/StudentForm";
import { StudentList } from "@/components/StudentList";
import { GraduationCap, UserPlus, Users } from "lucide-react";

const Index = () => {
  const [activeTab, setActiveTab] = useState("register");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4 shadow-lg">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Student Registration System
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Streamline your student enrollment with our comprehensive management platform
          </p>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 h-12">
            <TabsTrigger value="register" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Register Student
            </TabsTrigger>
            <TabsTrigger value="students" className="gap-2">
              <Users className="h-4 w-4" />
              All Students
            </TabsTrigger>
          </TabsList>

          <TabsContent value="register" className="mt-0">
            <Card className="p-8 shadow-xl border-0 bg-card/50 backdrop-blur-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">Register New Student</h2>
                <p className="text-muted-foreground">
                  Fill in the student details to complete the registration process
                </p>
              </div>
              <StudentForm onSuccess={() => setActiveTab("students")} />
            </Card>
          </TabsContent>

          <TabsContent value="students" className="mt-0">
            <Card className="p-8 shadow-xl border-0 bg-card/50 backdrop-blur-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">Registered Students</h2>
                <p className="text-muted-foreground">
                  View, search, edit, and manage all student records
                </p>
              </div>
              <StudentList />
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>Built with React, TypeScript & Lovable Cloud</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
