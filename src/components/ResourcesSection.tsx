import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Download,
  Eye,
  Star,
  Clock,
  BookOpen,
  HelpCircle,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const mockResources = [
  {
    id: 1,
    title: "Data Structures and Algorithms",
    type: "textbook",
    subject: "CSE",
    pages: 450,
    size: "15.2 MB",
    downloads: 1234,
    rating: 4.8,
    year: "2024",
    author: "Thomas H. Cormen",
  },
  {
    id: 2,
    title: "Previous Year Questions - DSA",
    type: "question_paper",
    subject: "CSE",
    pages: 45,
    size: "2.1 MB",
    downloads: 890,
    rating: 4.6,
    year: "2023",
    author: "Department",
  },
  {
    id: 3,
    title: "Database Management Systems",
    type: "textbook",
    subject: "CSE",
    pages: 680,
    size: "22.5 MB",
    downloads: 756,
    rating: 4.7,
    year: "2024",
    author: "Raghu Ramakrishnan",
  },
  {
    id: 4,
    title: "Computer Networks Lab Manual",
    type: "lab_manual",
    subject: "CSE",
    pages: 120,
    size: "5.8 MB",
    downloads: 445,
    rating: 4.4,
    year: "2024",
    author: "Lab Faculty",
  },
  {
    id: 5,
    title: "Mock Test Papers - Mid Sem",
    type: "question_paper",
    subject: "CSE",
    pages: 25,
    size: "1.2 MB",
    downloads: 1100,
    rating: 4.9,
    year: "2024",
    author: "Faculty Team",
  },
];

const resourceTypeColors = {
  textbook: "bg-primary",
  question_paper: "bg-success",
  lab_manual: "bg-warning",
  notes: "bg-accent",
};

const resourceTypeIcons = {
  textbook: BookOpen,
  question_paper: HelpCircle,
  lab_manual: FileText,
  notes: FileText,
};

export function ResourcesSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [downloading, setDownloading] = useState<number | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const filteredResources = mockResources.filter(
    (resource) =>
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownload = async (resourceId: number) => {
    setDownloading(resourceId);
    setDownloadProgress(0);

    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(null);
          setDownloadProgress(0);
          return 0;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Resources & Downloads
        </CardTitle>
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search books, papers, notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          {filteredResources.map((resource) => {
            const TypeIcon = resourceTypeIcons[resource.type as keyof typeof resourceTypeIcons];
            const isDownloading = downloading === resource.id;

            return (
              <div
                key={resource.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-2 rounded-lg bg-muted">
                    <TypeIcon className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{resource.title}</h4>
                      <Badge
                        variant="secondary"
                        className={`${
                          resourceTypeColors[resource.type as keyof typeof resourceTypeColors]
                        } text-white text-xs`}
                      >
                        {resource.type.replace("_", " ").toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>By {resource.author}</span>
                      <span>•</span>
                      <span>{resource.pages} pages</span>
                      <span>•</span>
                      <span>{resource.size}</span>
                      <span>•</span>
                      <span>{resource.year}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        <span>{resource.downloads}</span>
                      </div>
                    </div>

                    {isDownloading && (
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-3 w-3" />
                          <span>Downloading... {downloadProgress}%</span>
                        </div>
                        <Progress value={downloadProgress} className="h-1" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDownload(resource.id)}
                    disabled={isDownloading}
                  >
                    <Download className="h-4 w-4 mr-1" />
                    {isDownloading ? "Downloading..." : "Download"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}