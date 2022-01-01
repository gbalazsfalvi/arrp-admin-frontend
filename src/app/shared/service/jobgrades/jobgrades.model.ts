import { Identifiable } from "../../common/base-entity";
import { JobGradesDTO } from "../../openapi/model/jobGradesDTO";
import { JobsDTO } from "../../openapi/model/jobsDTO";
import { JobGradesState } from "./jobgrades.store";



export interface JobGrade extends Identifiable<JobGradesState> {
  jobName?: string;
  grade?: number;
  name?: number;
  label?: string;
  salary?: number;
}
export function toJobGrades(dtos: JobGradesDTO[]): JobGrade[] {
  return dtos.map(dto => toJobGrade(dto));
}
export function toJobGrade(jobDTO: JobGradesDTO): JobGrade {
  return {
    jobName: jobDTO.jobName,
    grade: jobDTO.grade,
    name: jobDTO.name,
    label: jobDTO.label,
    salary: jobDTO.salary

  } as JobGrade;
}
