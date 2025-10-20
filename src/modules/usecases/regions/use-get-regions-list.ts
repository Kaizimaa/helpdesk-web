import BaseUseCase from '@/modules/base-use-case';
import { ErrorResponse, RegionsResponse, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetRegionsList {
  onStart: () => void;
  onSuccess: (response: RegionsResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  regionId?: any;
  page?: any;
  size?: any;
  isActived?: boolean | null;
  search?: any;
}

export default class UseGetRegionsList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: RegionsResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  page?: number;
  size?: number;
  regionId?: number;
  isActived?: boolean | null;
  search?: string;
  constructor({
    pageable,
    page,
    size,
    regionId,
    isActived,
    search,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetRegionsList) {
    this.pageable = pageable;
    this.page = page;
    this.size = size;
    this.regionId = regionId;
    this.isActived = isActived;
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.regionsList(
        this.pageable,
        this.page,
        this.size,
        this.regionId,
        this.isActived,
        this.search,
      );
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data);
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
