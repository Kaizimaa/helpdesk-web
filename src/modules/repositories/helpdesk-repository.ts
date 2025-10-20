import { api as axios } from '@/plugins/axios';
import { getCookie } from 'cookies-next';
import { AxiosResponse } from 'axios';
import {
  AddRolesPayload,
  AddRolesResponse,
  DepartmentsListResponse,
  EmployeeListResponse,
  AddEmployeePayload,
  AddDepartmentsPayload,
  AddDepartmentsResponse,
  AddEmployeeResponse,
  ModifyRolesResponse,
  LoginPayload,
  LoginResponse,
  LogoutResponse,
  ModifyRolesPayload,
  NIPValidationResponse,
  OTPRequestPayload,
  OTPRequestResponse,
  OTPValidatePayload,
  OTPValidateResponse,
  ProfileResponse,
  RegisterPayload,
  RegisterResponse,
  RolesListResponse,
  TargetCompletionListResponse,
  UpdateProfilePayload,
  ConstraintCategoryListResponse,
  UsersListResponse,
  DeleteEmployeeResponse,
  ModifyEmployeePayload,
  ModifyEmployeeResponse,
  AddUsersPayload,
  AddUsersResponse,
  ModifyUsersPayload,
  ModifyUsersResponse,
  DeleteUsersResponse,
  ModifyDepartmentsPayload,
  ModifyDepartmentsResponse,
  DeleteDepartmentsResponse,
  AddTargetCompletionPayload,
  AddTargetCompletionResponse,
  ModifyTargetCompletionPayload,
  ModifyTargetCompletionResponse,
  DeleteRolesResponse,
  DeleteTargetCompletionResponse,
  AddTicketsResponse,
  TicketsListResponse,
  ForgotPasswordResponse,
  AddConstraintCategoryPayload,
  AddConstraintCategoryResponse,
  DeleteConstraintCategoryResponse,
  ModifyConstraintCategoryPayload,
  ModifyConstraintCategoryResponse,
  DispositionPayload,
  TicketsPreviewResponse,
  DashboardResponse,
  RegionsPayload,
  RegionsResponse,
  RegionResponse,
  BranchsPayload,
  BranchResponse,
  BranchsResponse,
  WorkingHoursListResponse,
  WorkingHourResponse,
  WorkingHoursPayload,
} from '@/modules/domain/helpdesk-domain';
import { AUTH_TOKEN } from '@/constant/constant';

export default class HelpdeskRepository {
  loginParam(
    encryptedNip: string
  ): Promise<AxiosResponse<LoginResponse>> {
    return axios.post<LoginResponse>(`/authenticateByNip?encryptedNip=${encryptedNip}`);
  }
  login(payload: LoginPayload): Promise<AxiosResponse<LoginResponse>> {
    return axios.post<LoginResponse>('/authenticate', payload);
  }

  logout(): Promise<AxiosResponse<LogoutResponse>> {
    return axios.post<LogoutResponse>('/logout');
  }

  updateProfile(
    id: any,
    payload: UpdateProfilePayload,
  ): Promise<AxiosResponse<ProfileResponse>> {
    return axios.patch<ProfileResponse>(`users/${id}/profile`, payload);
  }

  register(payload: RegisterPayload): Promise<AxiosResponse<RegisterResponse>> {
    return axios.post<RegisterResponse>('/users/register', payload);
  }

  forgotPassword(
    value: string,
  ): Promise<AxiosResponse<ForgotPasswordResponse>> {
    return axios.get<ForgotPasswordResponse>(
      `/users/forgotpwd?nipOrEmail=${value}`,
    );
  }

  nipValidation(nip: string): Promise<AxiosResponse<NIPValidationResponse>> {
    return axios.get<NIPValidationResponse>(`/employee/validate?nip=${nip}`);
  }

  otpRequest(
    payload: OTPRequestPayload,
  ): Promise<AxiosResponse<OTPRequestResponse>> {
    return axios.post<OTPRequestResponse>('/otp/send', payload);
  }

  otpValidation(
    payload: OTPValidatePayload,
  ): Promise<AxiosResponse<OTPValidateResponse>> {
    return axios.post<OTPValidateResponse>('/otp/validate', payload);
  }

  // EMPLOYEE SERVICE

  employeeList(
    page: number,
    size: number,
    pageable: boolean,
    departmentId?: any,
    region?: any,
    branch?: any,
    search?: any,
  ): Promise<AxiosResponse<EmployeeListResponse>> {
    return axios.get<EmployeeListResponse>('/employee', {
      params: {
        page: page,
        size: size,
        pageable: pageable,
        departmentId: departmentId,
        region: region,
        branch: branch,
        search: search,
      },
    });
  }

  addEmployee(
    payload: AddEmployeePayload,
  ): Promise<AxiosResponse<AddEmployeeResponse>> {
    return axios.post<AddEmployeeResponse>('/employee/create', payload);
  }

  modifyEmployee(
    payload: ModifyEmployeePayload,
    id: number,
  ): Promise<AxiosResponse<ModifyEmployeeResponse>> {
    return axios.patch<ModifyEmployeeResponse>(
      `/employee/${id}/update`,
      payload,
    );
  }

  deleteEmployee(id: number): Promise<AxiosResponse<DeleteEmployeeResponse>> {
    return axios.delete<DeleteEmployeeResponse>(`/employee/${id}/delete`);
  }

  // ROLE SERVICE
  rolesList(
    search?: any,
  ): Promise<AxiosResponse<RolesListResponse>> {
    return axios.get<RolesListResponse>(`/roles`, {
      params: {
        search: search,
      }
    });
  }

  addRoles(payload: AddRolesPayload): Promise<AxiosResponse<AddRolesResponse>> {
    return axios.post<AddRolesResponse>('/roles/create', payload);
  }

  modifyRoles(
    payload: ModifyRolesPayload,
    id: string,
  ): Promise<AxiosResponse<ModifyRolesResponse>> {
    return axios.patch<ModifyRolesResponse>(`/roles/${id}/update`, payload);
  }
  deleteRoles(id: string): Promise<AxiosResponse<DeleteRolesResponse>> {
    return axios.delete<DeleteRolesResponse>(`/roles/${id}/delete`);
  }

  // DEPARTMENT SERVICE

  departmentList(
    page: number,
    size: number,
    pageable: boolean,
    departmentId: number,
    search: any,
    isActived?: boolean | null,
  ): Promise<AxiosResponse<DepartmentsListResponse>> {
    return axios.get<DepartmentsListResponse>('/departments', {
      params: {
        page: page,
        size: size,
        pageable: pageable,
        departmentId: departmentId,
        isActived: isActived,
        search: search,
      },
    });
  }
  addDepartements(
    payload: AddDepartmentsPayload,
  ): Promise<AxiosResponse<AddDepartmentsResponse>> {
    return axios.post<AddDepartmentsResponse>('/departments/create', payload);
  }
  modifyDepartments(
    payload: ModifyDepartmentsPayload,
    id: number,
  ): Promise<AxiosResponse<ModifyDepartmentsResponse>> {
    return axios.patch<ModifyDepartmentsResponse>(
      `/departments/${id}/update`,
      payload,
    );
  }
  deleteDepartments(
    id: number,
  ): Promise<AxiosResponse<DeleteDepartmentsResponse>> {
    return axios.delete<DeleteDepartmentsResponse>(`/departments/${id}/delete`);
  }

  // REGION SERVICE

  regionsList(
    pageable: boolean,
    page?: number,
    size?: number,
    regionId?: number,
    isActived?: boolean | null,
    search?: string,
  ): Promise<AxiosResponse<RegionsResponse>> {
    return axios.get<RegionsResponse>('/regions', {
      params: {
        regionId: regionId,
        pageable: pageable,
        page: page,
        size: size,
        isActived: isActived,
        search: search,
      },
    });
  }
  addRegions(
    payload: RegionsPayload,
  ): Promise<AxiosResponse<RegionResponse>> {
    return axios.post<RegionResponse>('/regions/create', payload);
  }
  modifyRegions(
    payload: RegionsPayload,
    id: number,
  ): Promise<AxiosResponse<RegionResponse>> {
    return axios.patch<RegionResponse>(`/regions/${id}/update`, payload);
  }
  deleteRegions(id: number): Promise<AxiosResponse<RegionResponse>> {
    return axios.delete<RegionResponse>(`/regions/${id}/delete`);
  }

  // BRANCH SERVICE

  branchsList(
    pageable: boolean,
    page?: number,
    size?: number,
    regionId?: number | null,
    isActived?: boolean | null,
    search?: string,
  ): Promise<AxiosResponse<BranchsResponse>> {
    return axios.get<BranchsResponse>('/branchs', {
      params: {
        pageable: pageable,
        page: page,
        size: size,
        regionId: regionId,
        isActived: isActived,
        search: search,
      },
    });
  }
  addBranchs(
    payload: BranchsPayload,
  ): Promise<AxiosResponse<BranchResponse>> {
    return axios.post<BranchResponse>('/branchs/create', payload);
  }
  modifyBranchs(
    payload: BranchsPayload,
    id: any,
  ): Promise<AxiosResponse<BranchResponse>> {
    return axios.patch<BranchResponse>(`/branchs/${id}/update`, payload);
  }
  deleteBranchs(id: number): Promise<AxiosResponse<BranchResponse>> {
    return axios.delete<BranchResponse>(`/branchs/${id}/delete`);
  }
  // TARGET COMPLETION SERVICE
  targetCompletionList(
    page: number,
    size: number,
  ): Promise<AxiosResponse<TargetCompletionListResponse>> {
    return axios.get<TargetCompletionListResponse>('/target-completion', {
      params: {
        page: page,
        size: size,
      },
    });
  }
  addTargetCompletion(
    payload: AddTargetCompletionPayload,
  ): Promise<AxiosResponse<AddTargetCompletionResponse>> {
    return axios.post<AddTargetCompletionResponse>(
      '/target-completion/create',
      payload,
    );
  }
  modifyTargetCompletion(
    payload: ModifyTargetCompletionPayload,
    id: number,
  ): Promise<AxiosResponse<ModifyTargetCompletionResponse>> {
    return axios.patch<ModifyTargetCompletionResponse>(
      `/target-completion/${id}/update`,
      payload,
    );
  }
  deleteTargetCompletion(
    id: number,
  ): Promise<AxiosResponse<DeleteTargetCompletionResponse>> {
    return axios.delete<DeleteTargetCompletionResponse>(
      `/target-completion/${id}/delete`,
    );
  }
  // CONSTRAINT CATEGORY SERVICE
  constraintCategoryList(
    page: number,
    size: number,
  ): Promise<AxiosResponse<ConstraintCategoryListResponse>> {
    return axios.get<ConstraintCategoryListResponse>('/constraint-category', {
      params: {
        page: page,
        size: size,
      },
    });
  }
  addConstraintCategory(
    payload: AddConstraintCategoryPayload,
  ): Promise<AxiosResponse<AddConstraintCategoryResponse>> {
    return axios.post<AddConstraintCategoryResponse>(
      '/constraint-category/create',
      payload,
    );
  }

  modifyConstraintCategory(
    payload: ModifyConstraintCategoryPayload,
    id: any,
  ): Promise<AxiosResponse<ModifyConstraintCategoryResponse>> {
    return axios.patch<ModifyConstraintCategoryResponse>(
      `/constraint-category/${id}/update`,
      payload,
    );
  }

  deleteConstraintCategory(
    id: any,
  ): Promise<AxiosResponse<DeleteConstraintCategoryResponse>> {
    return axios.delete<DeleteConstraintCategoryResponse>(
      `/constraint-category/${id}/delete`,
    );
  }
  // USER SERVICE
  usersList(
    page: number,
    size: number,
    pageable: boolean,
    departmentId?: any,
    region?: any,
    branch?: any,
    roleId?: any,
    search?: any,
  ): Promise<AxiosResponse<UsersListResponse>> {
    return axios.get<UsersListResponse>('/users', {
      params: {
        page: page,
        size: size,
        pageable: pageable,
        departmentId: departmentId,
        region: region,
        branch: branch,
        roleId: roleId,
        search: search,
      },
    });
  }
  addUsers(payload: AddUsersPayload): Promise<AxiosResponse<AddUsersResponse>> {
    return axios.post<AddUsersResponse>('/users/create', payload);
  }

  approvalUsers(
    payload: ModifyUsersPayload,
    nip: any,
  ): Promise<AxiosResponse<ModifyUsersResponse>> {
    return axios.patch<ModifyUsersResponse>(`/users/${nip}/approval`, payload);
  }
  modifyUsers(
    payload: ModifyUsersPayload,
    id: any,
  ): Promise<AxiosResponse<ModifyUsersResponse>> {
    return axios.patch<ModifyUsersResponse>(`/users/${id}/update`, payload);
  }

  deleteUsers(id: any): Promise<AxiosResponse<DeleteUsersResponse>> {
    return axios.delete<DeleteUsersResponse>(`/users/${id}/delete`);
  }
  // TICKET SERVICE

  ticketsList(
    pageable: boolean,
    page: number,
    size: number,
    department?: string | null,
    region?: string | null,
    branch?: string | null,
    status?: string | null,
    priority?: string | null,
    excludeStatus?: string | null,
    search?: any,
  ): Promise<AxiosResponse<TicketsListResponse>> {
    return axios.get<TicketsListResponse>('/tickets', {
      params: {
        pageable: pageable,
        page: page,
        size: size,
        department: department,
        region: region,
        branch: branch,
        status: status,
        priority: priority,
        exclude: excludeStatus,
        search: search
      },
    });
  }
  ticketsDetail(id: number): Promise<AxiosResponse<TicketsListResponse>> {
    return axios.get<TicketsListResponse>(`/tickets/${id}/detail`);
  }
  addTickets(formData: FormData): Promise<AxiosResponse<AddTicketsResponse>> {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const config = { headers: headers };
    return axios.post<AddTicketsResponse>('/tickets/create', formData, config);
  }
  processTickets(id: any): Promise<AxiosResponse<ModifyUsersResponse>> {
    return axios.patch<ModifyUsersResponse>(`/tickets/${id}/process`);
  }
  dispositionTickets(
    payload: DispositionPayload,
    id: any,
  ): Promise<AxiosResponse<ModifyUsersResponse>> {
    return axios.patch<ModifyUsersResponse>(
      `/tickets/${id}/disposition`,
      payload,
    );
  }
  closedTickets(
    payload: FormData,
    id: any,
  ): Promise<AxiosResponse<ModifyUsersResponse>> {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const config = { headers: headers };
    return axios.patch<ModifyUsersResponse>(`/tickets/${id}/closed`, payload, config);
  }
  downloadTickets(start: string, end: string): Promise<AxiosResponse<Blob>> {
    const headers = {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      Authorization: 'Bearer ' + getCookie(AUTH_TOKEN),
    };
    const config = { headers: headers, responseType: 'blob' as const };

    return axios.get<Blob>(`/tickets/report?start=${start}&end=${end}`, config);
  }

  previewEArchive(id: string): Promise<AxiosResponse<TicketsPreviewResponse>> {
    if (getCookie(AUTH_TOKEN)) {
      return axios.get<TicketsPreviewResponse>(`/attachment/view/${id}`);
    } else {
      const headers = {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + getCookie(AUTH_TOKEN),
      };
      const config = { headers: headers };
      return axios.get<TicketsPreviewResponse>(
        `/attachment/view/${id}`,
        config,
      );
    }
  }
  dashboard(
    start: string,
    end: string,
  ): Promise<AxiosResponse<DashboardResponse>> {
    return axios.get<DashboardResponse>(`/dashboard`, {
      params: {
        start: start,
        end: end,
      },
    });
  }
  // WORKING HOUR SERVICE
  workingHourList(
    pageable: boolean,
    page?: number,
    size?: number,
  ): Promise<AxiosResponse<WorkingHoursListResponse>> {
    return axios.get<WorkingHoursListResponse>('/config/working-hour', {
      params: {
        pageable: pageable,
        page: page,
        size: size
      },
    });
  }
  addWorkingHours(
    payload: WorkingHoursPayload,
  ): Promise<AxiosResponse<WorkingHourResponse>> {
    return axios.post<WorkingHourResponse>('/config/working-hour/create', payload);
  }
  modifyWorkingHours(
    payload: WorkingHoursPayload,
    id: any,
  ): Promise<AxiosResponse<WorkingHourResponse>> {
    return axios.patch<WorkingHourResponse>(`/config/working-hour/${id}/update`, payload);
  }
  deleteWorkingHours(id: number): Promise<AxiosResponse<WorkingHourResponse>> {
    return axios.delete<WorkingHourResponse>(`/config/working-hour/${id}/delete`);
  }
}
