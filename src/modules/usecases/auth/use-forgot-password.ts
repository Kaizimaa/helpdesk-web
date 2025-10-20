import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  ForgotPasswordResponse,
  V1ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseForgotPassword {
  payload: any;
  onStart: () => void;
  onSuccess: (response: ForgotPasswordResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseForgotPassword implements BaseUseCase {
  repository = new HelpdeskRepository();
  payload: any;
  onStart: () => void;
  onSuccess: (response: ForgotPasswordResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseForgotPassword) {
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }
  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.forgotPassword(this.payload);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta.status)
      ) {
        this.onSuccess(data.meta as ForgotPasswordResponse);
      } else {
        this.onError?.(data as V1ErrorResponse);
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
