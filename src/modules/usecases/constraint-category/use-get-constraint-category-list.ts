import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  ConstraintCategory,
  V1ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetDepartmenstList {
  onStart: () => void;
  onSuccess: (response: ConstraintCategory[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
}

export default class UseGetConstraintCategoryList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: ConstraintCategory[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;

  constructor({
    onStart,
    onSuccess,
    onError,
    onFinish,
    page,
    size,
  }: IUseGetDepartmenstList) {
    this.page = page;
    this.size = size;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.constraintCategoryList(
        this.page,
        this.size,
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
