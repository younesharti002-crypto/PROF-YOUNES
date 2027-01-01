export type CurriculumPath = "ORDINARY" | "PIONEER";

export type StudentAcademicScope = {
  levelId: string;
  streamId: string | null;
  curriculumPath: CurriculumPath;
};

export type GroupAcademicScope = {
  levelId: string;
  streamId: string | null;
  curriculumPath: CurriculumPath;
  active: boolean;
};

export type GroupAssignmentValidation =
  | { ok: true }
  | {
      ok: false;
      reason: "GROUP_INACTIVE" | "LEVEL_MISMATCH" | "STREAM_MISMATCH" | "CURRICULUM_PATH_MISMATCH";
    };

export function validateGroupAssignment(
  student: StudentAcademicScope,
  group: GroupAcademicScope,
): GroupAssignmentValidation {
  if (!group.active) {
    return { ok: false, reason: "GROUP_INACTIVE" };
  }

  if (student.levelId !== group.levelId) {
    return { ok: false, reason: "LEVEL_MISMATCH" };
  }

  if (student.curriculumPath !== group.curriculumPath) {
    return { ok: false, reason: "CURRICULUM_PATH_MISMATCH" };
  }

  if (group.streamId !== null && student.streamId !== group.streamId) {
    return { ok: false, reason: "STREAM_MISMATCH" };
  }

  return { ok: true };
}
