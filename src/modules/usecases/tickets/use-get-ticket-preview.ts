import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { FilePreview, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetTicketPreview {
  id: string;
  onStart: () => void;
  onSuccess: (response: FilePreview) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseGetTicketPreview implements BaseUseCase {
  repository = new HelpdeskRepository();
  id: string;
  onStart: () => void;
  onSuccess: (response: FilePreview) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    id,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetTicketPreview) {
    this.id = id;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.previewEArchive(this.id);
      data;
      if (data) {
        this.onSuccess(data as any);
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
