import BaseUseCase from '@/modules/base-use-case';
import { Employee, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetEmployeeList {
  onStart: () => void;
  onSuccess: (response: Employee[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
  departmentId?: any;
  region?: any;
  branch?: any;
  search?: any;
}

export default class UseGetEmployeeList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Employee[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
  departmentId?: any;
  region?: any;
  branch?: any;
  search?: any;
  constructor({
    page,
    size,
    pageable,
    departmentId,
    region,
    branch,
    search,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetEmployeeList) {
    this.page = page;
    this.size = size;
    this.pageable = pageable ? pageable : false;
    this.departmentId = departmentId;
    this.region = region;
    this.branch = branch;
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.employeeList(
        this.page,
        this.size,
        this.pageable,
        this.departmentId,
        this.region,
        this.branch,
        this.search,
      );
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data as any);
      } else {
        this.onError?.(data.meta as V1ErrorResponse);
      }
    } catch (error) {
      if (typeof this.onError === 'function') {
        this.onError(error as V1ErrorResponse);
      }
    } finally {
      if (typeof this.onFinish === 'function') {
        this.onFinish();
      }
    }
  }
}
