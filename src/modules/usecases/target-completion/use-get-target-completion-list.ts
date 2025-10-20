import BaseUseCase from '@/modules/base-use-case';
import {
  TargetCompletion,
  V1ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetTargetCompletion {
  onStart: () => void;
  onSuccess: (response: TargetCompletion[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;
  pageable?: any;
}

export default class UseGetTargetCompletionList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: TargetCompletion[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  page?: any;
  size?: any;

  constructor({
    page,
    size,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetTargetCompletion) {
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
      const { data } = await this.repository.targetCompletionList(
        this.page,
        this.size,
      );
      if (data.meta?.status != null) {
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
