import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  RegisterPayload,
  RegisterResponse,
  Registration,
  V1ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseRegister {
  payload: RegisterPayload;
  onStart: () => void;
  onSuccess: (response: Registration) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseRegister implements BaseUseCase {
  repository = new HelpdeskRepository();
  payload: RegisterPayload;
  onStart: () => void;
  onSuccess: (response: Registration) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseRegister) {
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.register(this.payload);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.meta as any);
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
