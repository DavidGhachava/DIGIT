export type UserRole = "USER" | "WORKER" | "MANAGER" | "ADMIN";

export type JobStatus =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type WorkerApplicationStatus = "PENDING" | "APPROVED" | "REJECTED";

export type JobCategory =
  | "WEBSITE"
  | "APP"
  | "COMPUTER_REPAIR"
  | "DESIGN"
  | "SOCIAL_MEDIA"
  | "NETWORKING"
  | "OTHER";

type Profile = {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  preferred_language: string;
  created_at: string;
};

type Job = {
  id: string;
  user_id: string;
  manager_id: string | null;
  worker_id: string | null;
  title: string;
  description: string;
  category: JobCategory;
  location: string;
  contact_phone: string | null;
  status: JobStatus;
  created_at: string;
  updated_at: string;
};

type JobImage = {
  id: string;
  job_id: string;
  image_url: string;
  created_at: string;
};

type WorkerApplication = {
  id: string;
  user_id: string;
  skills: string[];
  experience: string;
  portfolio_url: string | null;
  status: WorkerApplicationStatus;
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
};

type Message = {
  id: string;
  job_id: string;
  sender_id: string;
  body: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Pick<Profile, "id"> & Partial<Omit<Profile, "id" | "created_at">>;
        Update: Partial<Omit<Profile, "id" | "created_at">>;
        Relationships: [];
      };
      jobs: {
        Row: Job;
        Insert: Pick<Job, "user_id" | "title" | "description"> &
          Partial<Omit<Job, "id" | "user_id" | "title" | "description" | "created_at" | "updated_at">>;
        Update: Partial<Omit<Job, "id" | "user_id" | "created_at" | "updated_at">>;
        Relationships: [];
      };
      job_images: {
        Row: JobImage;
        Insert: Pick<JobImage, "job_id" | "image_url"> & Partial<Pick<JobImage, "id">>;
        Update: Partial<Omit<JobImage, "id" | "created_at">>;
        Relationships: [];
      };
      worker_applications: {
        Row: WorkerApplication;
        Insert: Pick<WorkerApplication, "user_id" | "skills" | "experience"> &
          Partial<Omit<WorkerApplication, "id" | "user_id" | "skills" | "experience" | "created_at" | "updated_at">>;
        Update: Partial<Omit<WorkerApplication, "id" | "user_id" | "created_at" | "updated_at">>;
        Relationships: [];
      };
      messages: {
        Row: Message;
        Insert: Pick<Message, "job_id" | "sender_id" | "body"> & Partial<Pick<Message, "id">>;
        Update: Partial<Omit<Message, "id" | "created_at">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      job_status: JobStatus;
      job_category: JobCategory;
      worker_application_status: WorkerApplicationStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
