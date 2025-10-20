import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { Branchs, BranchsResponse, ErrorResponse, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetBranchsList {
  onStart: () => void;
  onSuccess: (response: BranchsResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  page?: number;
  size?: number;
  regionId?: number | null;
  isActived?: boolean | null;
  search?: string;
}

export default class UseGetBranchsList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: BranchsResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  page?: number;
  size?: number;
  regionId?: number | null;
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
  }: IUseGetBranchsList) {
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
      const { data } = await this.repository.branchsList(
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
