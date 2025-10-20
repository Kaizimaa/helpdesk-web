import BaseUseCase from '@/modules/base-use-case';
import { Tickets, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetDetailTicket {
  id: any;
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseGetDetailTicketList implements BaseUseCase {
  id: any;
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    id,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetDetailTicket) {
    this.id = id;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.ticketsDetail(this.id);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.data as []);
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
