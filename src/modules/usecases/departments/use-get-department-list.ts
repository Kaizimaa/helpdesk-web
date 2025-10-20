import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { Departments, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetDepartmenstList {
  onStart: () => void;
  onSuccess: (response: Departments[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
  departmentId?: any;
  isActived?: boolean | null;
  search?: any;
}

export default class UseGetDepartmentsList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Departments[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
  departmentId?: any;
  isActived?: boolean | null;
  search: any;
  constructor({
    page,
    size,
    pageable,
    departmentId,
    isActived,
    search,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetDepartmenstList) {
    this.departmentId = departmentId ? departmentId : '';
    this.page = page;
    this.size = size;
    this.pageable = pageable ? pageable : false;
    this.isActived = isActived;
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.departmentList(
        this.page,
        this.size,
        this.pageable,
        this.departmentId,
        this.search,
        this.isActived,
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
