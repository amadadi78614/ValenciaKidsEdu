import { 
  type User, 
  type InsertUser, 
  type Student, 
  type InsertStudent, 
  type Content, 
  type InsertContent, 
  type Progress, 
  type InsertProgress, 
  type Announcement, 
  type InsertAnnouncement, 
  type Message, 
  type InsertMessage 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Student operations
  getStudentById(id: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  getAllStudents(): Promise<Student[]>;
  getStudentsByGrade(grade: string): Promise<Student[]>;

  // Content operations
  getContentById(id: string): Promise<Content | undefined>;
  createContent(content: InsertContent): Promise<Content>;
  updateContent(id: string, content: Partial<InsertContent>): Promise<Content | undefined>;
  deleteContent(id: string): Promise<boolean>;
  getAllContent(): Promise<Content[]>;
  getContentByGrade(grade: string): Promise<Content[]>;
  getContentBySubject(subject: string): Promise<Content[]>;
  getContentByType(type: string): Promise<Content[]>;

  // Progress operations
  createProgress(progress: InsertProgress): Promise<Progress>;
  getAllProgress(): Promise<Progress[]>;
  getProgressByStudent(studentId: string): Promise<Progress[]>;
  getProgressByContent(contentId: string): Promise<Progress[]>;

  // Announcement operations
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  updateAnnouncement(id: string, announcement: Partial<InsertAnnouncement>): Promise<Announcement | undefined>;
  deleteAnnouncement(id: string): Promise<boolean>;
  getAllAnnouncements(): Promise<Announcement[]>;
  getAnnouncementsByGrade(grade: string): Promise<Announcement[]>;

  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesByUser(userId: string): Promise<Message[]>;
  markMessageAsRead(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private students: Map<string, Student>;
  private content: Map<string, Content>;
  private progress: Map<string, Progress>;
  private announcements: Map<string, Announcement>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.students = new Map();
    this.content = new Map();
    this.progress = new Map();
    this.announcements = new Map();
    this.messages = new Map();

    // Initialize with some sample data for demonstration
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample user (parent)
    const sampleParent: User = {
      id: randomUUID(),
      username: "parent@valencia.edu",
      password: "hashed_password",
      role: "parent",
      email: "parent@valencia.edu",
      createdAt: new Date(),
    };
    this.users.set(sampleParent.id, sampleParent);

    // Sample student
    const sampleStudent: Student = {
      id: randomUUID(),
      name: "Emma Johnson",
      grade: "1",
      parentId: sampleParent.id,
      createdAt: new Date(),
    };
    this.students.set(sampleStudent.id, sampleStudent);

    // Sample content
    const sampleContent: Content = {
      id: randomUUID(),
      title: "Phonics Learning - Letter A",
      type: "worksheet",
      subject: "literacy",
      grade: "R",
      description: "Introduction to the letter A with tracing and recognition exercises",
      filePath: "/worksheets/grade-r/letter-a.pdf",
      metadata: { difficulty: "beginner", duration: 15 },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.content.set(sampleContent.id, sampleContent);

    // Sample announcement
    const sampleAnnouncement: Announcement = {
      id: randomUUID(),
      title: "Parent-Teacher Conference",
      message: "Scheduled for this Friday at 2:00 PM. Please confirm your attendance.",
      targetGrade: null,
      isActive: true,
      createdAt: new Date(),
    };
    this.announcements.set(sampleAnnouncement.id, sampleAnnouncement);

    // Sample progress
    const sampleProgress: Progress = {
      id: randomUUID(),
      studentId: sampleStudent.id,
      contentId: sampleContent.id,
      score: 85,
      completedAt: new Date(),
      timeSpent: 12,
    };
    this.progress.set(sampleProgress.id, sampleProgress);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      role: insertUser.role || "parent",
      id, 
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Student operations
  async getStudentById(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = { 
      ...insertStudent,
      parentId: insertStudent.parentId || null,
      id, 
      createdAt: new Date()
    };
    this.students.set(id, student);
    return student;
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async getStudentsByGrade(grade: string): Promise<Student[]> {
    return Array.from(this.students.values()).filter(student => student.grade === grade);
  }

  // Content operations
  async getContentById(id: string): Promise<Content | undefined> {
    return this.content.get(id);
  }

  async createContent(insertContent: InsertContent): Promise<Content> {
    const id = randomUUID();
    const now = new Date();
    const content: Content = { 
      ...insertContent,
      description: insertContent.description || null,
      filePath: insertContent.filePath || null,
      metadata: insertContent.metadata || null,
      id, 
      isActive: insertContent.isActive ?? true,
      createdAt: now,
      updatedAt: now
    };
    this.content.set(id, content);
    return content;
  }

  async updateContent(id: string, updateData: Partial<InsertContent>): Promise<Content | undefined> {
    const existingContent = this.content.get(id);
    if (!existingContent) {
      return undefined;
    }

    const updatedContent: Content = {
      ...existingContent,
      ...updateData,
      id,
      updatedAt: new Date()
    };
    this.content.set(id, updatedContent);
    return updatedContent;
  }

  async deleteContent(id: string): Promise<boolean> {
    return this.content.delete(id);
  }

  async getAllContent(): Promise<Content[]> {
    return Array.from(this.content.values()).filter(content => content.isActive);
  }

  async getContentByGrade(grade: string): Promise<Content[]> {
    return Array.from(this.content.values()).filter(
      content => content.grade === grade && content.isActive
    );
  }

  async getContentBySubject(subject: string): Promise<Content[]> {
    return Array.from(this.content.values()).filter(
      content => content.subject === subject && content.isActive
    );
  }

  async getContentByType(type: string): Promise<Content[]> {
    return Array.from(this.content.values()).filter(
      content => content.type === type && content.isActive
    );
  }

  // Progress operations
  async createProgress(insertProgress: InsertProgress): Promise<Progress> {
    const id = randomUUID();
    const progress: Progress = { 
      ...insertProgress,
      studentId: insertProgress.studentId || null,
      contentId: insertProgress.contentId || null,
      score: insertProgress.score || null,
      timeSpent: insertProgress.timeSpent || null,
      id, 
      completedAt: new Date()
    };
    this.progress.set(id, progress);
    return progress;
  }

  async getAllProgress(): Promise<Progress[]> {
    return Array.from(this.progress.values());
  }

  async getProgressByStudent(studentId: string): Promise<Progress[]> {
    return Array.from(this.progress.values()).filter(
      progress => progress.studentId === studentId
    );
  }

  async getProgressByContent(contentId: string): Promise<Progress[]> {
    return Array.from(this.progress.values()).filter(
      progress => progress.contentId === contentId
    );
  }

  // Announcement operations
  async createAnnouncement(insertAnnouncement: InsertAnnouncement): Promise<Announcement> {
    const id = randomUUID();
    const announcement: Announcement = { 
      ...insertAnnouncement,
      targetGrade: insertAnnouncement.targetGrade || null,
      id, 
      isActive: insertAnnouncement.isActive ?? true,
      createdAt: new Date()
    };
    this.announcements.set(id, announcement);
    return announcement;
  }

  async updateAnnouncement(id: string, updateData: Partial<InsertAnnouncement>): Promise<Announcement | undefined> {
    const existingAnnouncement = this.announcements.get(id);
    if (!existingAnnouncement) {
      return undefined;
    }

    const updatedAnnouncement: Announcement = {
      ...existingAnnouncement,
      ...updateData,
      id
    };
    this.announcements.set(id, updatedAnnouncement);
    return updatedAnnouncement;
  }

  async deleteAnnouncement(id: string): Promise<boolean> {
    return this.announcements.delete(id);
  }

  async getAllAnnouncements(): Promise<Announcement[]> {
    return Array.from(this.announcements.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAnnouncementsByGrade(grade: string): Promise<Announcement[]> {
    return Array.from(this.announcements.values()).filter(
      announcement => 
        announcement.isActive && 
        (announcement.targetGrade === grade || announcement.targetGrade === null)
    ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Message operations
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage,
      subject: insertMessage.subject || null,
      fromUserId: insertMessage.fromUserId || null,
      toUserId: insertMessage.toUserId || null,
      id, 
      isRead: false,
      createdAt: new Date()
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessagesByUser(userId: string): Promise<Message[]> {
    return Array.from(this.messages.values()).filter(
      message => message.fromUserId === userId || message.toUserId === userId
    ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async markMessageAsRead(id: string): Promise<boolean> {
    const message = this.messages.get(id);
    if (!message) {
      return false;
    }

    const updatedMessage: Message = {
      ...message,
      isRead: true
    };
    this.messages.set(id, updatedMessage);
    return true;
  }
}

export const storage = new MemStorage();
