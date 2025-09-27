import { jsPDF } from 'jspdf';

interface WorksheetOptions {
  grade: string;
  subject: string;
  title: string;
  content: string[];
}

class PDFService {
  
  private generateWorksheetPDF(options: WorksheetOptions): Blob {
    const { grade, subject, title, content } = options;
    
    // Create new PDF document
    const doc = new jsPDF();
    
    // Set up the document
    doc.setFontSize(16);
    doc.text('VALENCIA PRIMARY SCHOOL', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`${grade} - ${subject}`, 20, 35);
    
    doc.setFontSize(14);
    doc.text(title, 20, 50);
    
    // Add name and date fields
    doc.setFontSize(10);
    doc.text('Name: _________________________________', 20, 70);
    doc.text('Date: _________________________________', 120, 70);
    
    // Add content
    let yPosition = 90;
    doc.setFontSize(12);
    
    content.forEach((item, index) => {
      if (yPosition > 260) { // Page break
        doc.addPage();
        yPosition = 20;
      }
      
      const lines = doc.splitTextToSize(`${index + 1}. ${item}`, 170);
      doc.text(lines, 20, yPosition);
      yPosition += lines.length * 8 + 5;
    });
    
    // Add footer
    if (yPosition > 240) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(10);
    doc.text('---', 20, yPosition + 10);
    doc.text('Great job! Remember to practice every day.', 20, yPosition + 25);
    doc.text('Valencia Primary School Educational Team', 20, yPosition + 35);
    
    // Return PDF as blob
    return doc.output('blob');
  }

  async generateWorksheet(options: WorksheetOptions): Promise<void> {
    try {
      const blob = this.generateWorksheetPDF(options);
      const filename = `${options.grade}_${options.subject}_${options.title.replace(/\s+/g, '_')}.pdf`;
      
      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.setAttribute('data-testid', 'worksheet-download-link');
      
      // Add to DOM temporarily for testing
      document.body.appendChild(link);
      
      // Trigger download
      link.click();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 100);
      
      // Emit download events for testing
      window.dispatchEvent(new CustomEvent('download:start', {
        detail: { filename, type: 'worksheet', size: blob.size }
      }));
      
      window.dispatchEvent(new CustomEvent('download:success', {
        detail: { filename, type: 'worksheet', bytes: blob.size }
      }));
      
      // Store last download for testing
      if (import.meta.env.VITE_TEST_MODE) {
        (window as any).__LAST_DOWNLOAD__ = { 
          filename, 
          type: 'worksheet', 
          bytes: blob.size,
          timestamp: Date.now()
        };
      }
      
    } catch (error) {
      console.error('Worksheet generation failed:', error);
      
      window.dispatchEvent(new CustomEvent('download:error', {
        detail: { error: error instanceof Error ? error.message : 'Unknown error', type: 'worksheet' }
      }));
      
      throw error;
    }
  }
}

// Create singleton instance
export const pdfService = new PDFService();

// Predefined worksheet content by grade and subject
export const WORKSHEET_CONTENT = {
  R: {
    math: [
      "Count the objects and write the number: 🍎🍎🍎 = ___",
      "Circle the bigger number: 2 or 4",
      "Draw 5 stars: ⭐",
      "Complete the pattern: 1, 2, 3, ___",
      "Color 3 circles: ⭕⭕⭕⭕⭕"
    ],
    literacy: [
      "Trace the letter A: A A A ___",
      "Circle words that start with 'B': Ball, Cat, Book, Dog",
      "Match the picture to the word: 🐱 → cat",
      "Write your name: ________________",
      "Color the pictures that rhyme with 'cat': hat, dog, bat, car"
    ],
    lifeskills: [
      "Draw your family: ",
      "Circle safe behaviors: Looking both ways, Running in traffic",
      "What do you do when you're sad? ________________",
      "Draw healthy foods: ",
      "Color the recycling bin: ♻️"
    ]
  },
  "1": {
    math: [
      "Solve: 5 + 3 = ___",
      "Solve: 8 - 2 = ___",
      "Count by 2s: 2, 4, 6, ___",
      "Which is larger: 15 or 12?",
      "Draw 10 objects and count them"
    ],
    literacy: [
      "Read and write: The cat sat on the mat",
      "Find words with 'sh': ship, cat, shop, dog",
      "Write a sentence about your pet: ________________",
      "Circle the vowels: a, b, e, c, i, f, o, g, u",
      "Rhyming words: cat - ___, sun - ___"
    ],
    lifeskills: [
      "List 3 ways to be a good friend: ________________",
      "What emergency number do you call? ___",
      "Draw foods from each food group",
      "How do you cross the road safely? ________________",
      "Ways to help the environment: ________________"
    ]
  },
  "2": {
    math: [
      "Solve: 15 + 27 = ___",
      "Solve: 32 - 18 = ___",
      "Complete the multiplication: 4 × 3 = ___",
      "Count the money: 2 quarters + 3 dimes = ___",
      "Measure this line: _______ cm"
    ],
    literacy: [
      "Write a story about a magic adventure (3 sentences):",
      "Find compound words: rainbow, elephant, sunshine, tiger",
      "Use these words in sentences: because, although, while",
      "Edit this sentence: 'the dog runned fast'",
      "Write synonyms for: happy, big, fast"
    ],
    lifeskills: [
      "Plan a healthy meal: Breakfast _______, Lunch _______, Dinner _______",
      "List 5 emotions and how to handle them",
      "Draw a map of your neighborhood showing safe places",
      "How can you help someone who is being bullied?",
      "Create a weekly chore schedule"
    ]
  },
  "3": {
    math: [
      "Solve: 125 + 87 = ___",
      "Solve: 84 ÷ 7 = ___",
      "Complete: 8 × 9 = ___",
      "What is 1/4 of 16? ___",
      "Round to the nearest ten: 67 rounds to ___"
    ],
    literacy: [
      "Write a persuasive paragraph about your favorite book",
      "Identify parts of speech: The quick brown fox jumps",
      "Write dialogue between two characters:",
      "Compare and contrast two different animals",
      "Create a poem using alliteration"
    ],
    lifeskills: [
      "Research and write about a South African cultural tradition",
      "Plan a budget for a R100 shopping trip",
      "Design a poster about cybersafety",
      "Write a letter to the mayor about a community issue",
      "Create a presentation about career exploration"
    ]
  }
};