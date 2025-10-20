import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  AddTicketsPayload,
  ErrorResponse,
  V1MetaResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUsePostAddTickets {
  payload: any;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UsePostAddTickets implements BaseUseCase {
  repository = new HelpdeskRepository();
  payload: AddTicketsPayload;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUsePostAddTickets) {
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    3;
    const formData = new FormData();
    formData.append('description', this.payload.description ?? '');
    formData.append('departmentId', this.payload.departmentId ?? '');
    formData.append(
      'constraintCategoryId',
      this.payload.constraintCategoryId ?? '',
    );
    formData.append('branchId', this.payload.branchId?.toString() ?? '');
    if (this.payload.attachments && this.payload.attachments.length > 0) {
      this.payload.attachments.forEach((file: File) => {
        formData.append('attachments', file);
      });
    }
    try {
      const { data } = await this.repository.addTickets(formData);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.meta);
      } else {
        this.onError?.(data as ErrorResponse);
      }
    } catch (error) {
      if (typeof this.onError === 'function') {
        this.onError(error as ErrorResponse);
      }
    } finally {
      if (typeof this.onFinish === 'function') {
        this.onFinish();
      }
    }
  }
}
