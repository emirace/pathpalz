export interface IInstructorProgressRequest {
  course_module_id: number;
  session_id?: number;
  sub_type_id?: number;
  type_id?: number;
  training_date: string;
  meeting_link?: string;
  recorded_link?: string;
  instructor_marked?: string;
  lesson_note?: File;
}

export interface IInstructorProgressResponse {
  message: string;
  module: {
    id: number;
    training_track_id: number;
    type_id: number;
    sub_type_id: number;
    course_module_header_id: number;
    title: string;
    created_at: string;
    updated_at: string;
    track?: any;
  };
  progress: {
    id: number;
    user_id: number;
    training_track_id: number;
    course_module_id: number;
    module_title: string;
    course_video_url: string | null;
    student_completed: any;
    instructor_marked: string;
    update_status_datetime: any[];
    completed_at: string | null;
    created_at: string;
    updated_at: string;
  };
}

export interface IInstructorGetProgressRequest {
  success: boolean;
  message: string;
  data: {
    progress_id: number;
    module: {
      id: number;
      title: string;
    };
    sessions: {
      session_id: string;
      training_date: string;
      meeting_link: string | null;
      recorded_link: string | null;
      status: string;
      created_at: string;
      updated_at: string;
    }[];
    status: string;
    status_history: [
      {
        status: string;
        updated_at: string;
      },
    ];
    completed_at: string | null;
  }[];
}

export interface IInstructorModuleResponse {
  message: string;
  training_track: {
    id: number;
    title: string;
    description: string;
  };
  modules: Array<{
    id: number;
    training_track_id: number;
    type_id: number;
    sub_type_id: number;
    course_module_header_id: number;
    title: string;
    created_at: string;
    updated_at: string;
  }>;
}

export interface IAssignedTrack {
  instructor_id: number;
  description: string;
  assigned_to: "TypeSub" | "Type" | "TrainingTrack";
  track: {
    id: number;
    title: string;
    type?: {
      id: number;
      title: string;
    };
    sub_type?: {
      id: number;
      title: string;
    };
  };
}

export interface IGetInstructorAssignedTracksResponse {
  success: boolean;
  data: IAssignedTrack[];
}

export interface IGetProgressResponse {
  message: string;
  data: {
    progress_id: number;
    module: {
      id: number;
      title: string;
    };
    sessions: {
      session_id: string;
      training_date: string;
      meeting_link: string | null;
      recorded_link: string | null;
      status: string;
      updated_at: string;
    }[];
    status: string;
    status_history: {
      status: string;
      updated_at: string;
    }[];
    completed_at: string;
  }[];
  success: boolean;
}

export interface IStudentAttendace {
  id: number;
  external_id: string;
  email: string;
  first_name: string;
  last_name: string;
  usertype: string[];
  created_at: string;
  updated_at: string;
  attendances: {
    id: number;
    course_module_id: number;
    user_id: number;
    attended: boolean;
    created_at: string;
    updated_at: string;
  }[];
}
export interface IGetAttendanceByModule {
  success: boolean;
  module: {
    id: number;
    title: string;
  };
  data: IStudentAttendace[];
}

export interface IInstructorProfile {
  id: number;
  user_id: number;
  description: string | null;
  is_published: boolean | number;
  social_media_link: string | null;
  profile_image?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface IInstructorProfileResponse {
  success: boolean;
  data: IInstructorProfile;
}

export interface IAssignmentAnalytics {
  success: boolean,
  data: {
    total_assignments: number,
    total_submissions: number,
    submitted_count: number,
    graded_count: number,
    passed_count: number,
    failed_count: number,
    submitted_assignments: number,
    not_submitted_assignments: number,
    average_score: number
  }
}
