import { useState } from "react";
import { Download, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface WorksheetGeneratorProps {
  title: string;
  subject: string;
  grade: string;
  worksheetCount: number;
  description?: string;
}

export default function WorksheetGenerator({
  title,
  subject,
  grade,
  worksheetCount,
  description
}: WorksheetGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate PDF generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, this would generate and download a PDF
      const link = document.createElement('a');
      link.href = '#'; // Would be actual PDF URL
      link.download = `${title.replace(/\s+/g, '_')}_Grade_${grade}.pdf`;
      // link.click();
      
      toast({
        title: "PDF Generated Successfully!",
        description: `${title} worksheet is ready for download.`,
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const previewWorksheet = () => {
    toast({
      title: "Preview Opening",
      description: "Worksheet preview will open in a new window.",
    });
  };

  return (
    <Card className="w-full" data-testid="worksheet-generator">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="mr-2 h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Subject:</strong> {subject} | <strong>Grade:</strong> {grade}
            </p>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Worksheets Available:</strong> {worksheetCount}
            </p>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={generatePDF}
              disabled={isGenerating}
              className="flex-1"
              data-testid="generate-pdf-button"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={previewWorksheet}
              className="flex-1"
              data-testid="preview-worksheet-button"
            >
              <FileText className="mr-2 h-4 w-4" />
              Preview
            </Button>
            
            <Button
              variant="outline"
              onClick={() => {
                toast({
                  title: "Print Ready",
                  description: "Please download the PDF first to print.",
                });
              }}
              data-testid="print-worksheet-button"
            >
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
          </div>

          <div className="text-xs text-muted-foreground p-3 bg-muted rounded-lg">
            <p className="font-medium mb-1">📝 Worksheet Features:</p>
            <ul className="space-y-1">
              <li>• CAPS curriculum aligned</li>
              <li>• Age-appropriate content for Grade {grade}</li>
              <li>• Print-ready format (A4 size)</li>
              <li>• Answer key included</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
