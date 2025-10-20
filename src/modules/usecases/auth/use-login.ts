import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  LoginPayload,
  LoginResponse,
  V1ErrorResponse,
  V1MetaResponse,
} from '@/modules/domain/helpdesk-domain';
import { AUTH_TOKEN, SUCCESS_CODE, USER } from '@/constant/constant';
import { setCookie } from 'cookies-next';

export interface IUseLogin {
  payload: LoginPayload;
  onStart: () => void;
  onSuccess: (response: LoginResponse[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseLogin implements BaseUseCase {
  repository = new HelpdeskRepository();
  payload: LoginPayload;
  onStart: () => void;
  onSuccess: (response: LoginResponse[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({ payload, onStart, onSuccess, onError, onFinish }: IUseLogin) {
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.login(this.payload);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta.status)
      ) {
        setCookie(AUTH_TOKEN, data.data?.token);
        this.onSuccess(
          (data.data as LoginResponse[]),
        );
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
