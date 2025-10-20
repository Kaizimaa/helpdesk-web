import BaseUseCase from '@/modules/base-use-case';
import { Tickets, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetTickets {
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  start?: any;
  end?: any;
}

export default class UseGetTicketsDownload implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  start?: any;
  end?: any;

  constructor({
    start,
    end,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetTickets) {
    this.start = start;
    this.end = end;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.downloadTickets(
        this.start,
        this.end,
      );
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
