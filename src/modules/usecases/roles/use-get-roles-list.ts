import BaseUseCase from '@/modules/base-use-case';
import {
  Roles,
  RolesListResponse,
  V1ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetRolesList {
  page?: any;
  size?: any;
  search?: any;
  onStart: () => void;
  onSuccess: (response: Roles[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseGetRolesList implements BaseUseCase {
  repository = new HelpdeskRepository();
  page?: any;
  size?: any;
  search?: any;
  onStart: () => void;
  onSuccess: (response: Roles[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({ search, onStart, onSuccess, onError, onFinish }: IUseGetRolesList) {
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.rolesList(this.search);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta.status)
      ) {
        this.onSuccess(data.data as Roles[]);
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
