import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { Users, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetUsersList {
  onStart: () => void;
  onSuccess: (response: Users[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable: boolean;
  departmentId?: any;
  region?: any;
  branch?: any;
  roleId?: any;
  search?: any;
}

export default class UseGetUsersList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Users[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
  departmentId?: any;
  region?: any;
  branch?: any;
  roleId?: any;
  search?: any;
  constructor({
    page,
    size,
    pageable,
    departmentId,
    region,
    branch,
    roleId,
    search,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetUsersList) {
    this.page = page;
    this.size = size;
    this.pageable = pageable;
    this.departmentId = departmentId;
    this.region = region,
    this.branch = branch,
    this.roleId = roleId;
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.usersList(
        this.page,
        this.size,
        this.pageable,
        this.departmentId,
        this.region,
        this.branch,
        this.roleId,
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
