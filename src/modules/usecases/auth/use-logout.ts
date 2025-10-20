import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  V1ErrorResponse,
  V1MetaResponse,
} from '@/modules/domain/helpdesk-domain';
import { AUTH_TOKEN, SUCCESS_CODE } from '@/constant/constant';
import { deleteCookie } from 'cookies-next';

export interface IUseLogout {
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseLogout implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({ onStart, onSuccess, onError, onFinish }: IUseLogout) {
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.logout();
      deleteCookie(AUTH_TOKEN);

      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta.status)
      ) {
        this.onSuccess(data.meta);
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
