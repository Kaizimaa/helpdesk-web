import { DialogIconColor } from '@/themes/color_token';

const getStatusColor = (status: boolean, type: string) => {
  switch (type) {
    case 'delete':
      return status ? DialogIconColor.gray : null;
    case 'approve':
      return status ? null : DialogIconColor.yellow;
    case 'active':
      return status ? DialogIconColor.success : DialogIconColor.error;
    default:
      return null;
  }
};

const statusTypes = ['delete', 'approve', 'active'];

const getBackgroundColor = (
  isActive: boolean,
  isApprove: boolean,
  isDelete: boolean,
) => {
  const status = [isDelete, isApprove, isActive];
  return statusTypes.reduce(
    (
      color:
        | DialogIconColor.success
        | DialogIconColor.error
        | DialogIconColor.yellow
        | DialogIconColor.gray
        | null,
      type,
      index,
    ) => {
      if (status[index]) return getStatusColor(true, type);
      return color;
    },
    null,
  );
};

const getCellTitle = (
  isActive: boolean,
  isApprove: boolean,
  isDelete: boolean,
) => {
  const status = [isDelete, isApprove, isActive];
  return statusTypes.reduce((title, type, index) => {
    if (status[index]) return type;
    return title;
  }, '');
};

const getStatusTicket = (status: string) => {
  let color = '';
  switch (status) {
    case 'OPEN':
      color = DialogIconColor.success;
      break;
    case 'DISPOSITION':
      color = DialogIconColor.purple;
      break;
    case 'PROGRESS':
      color = DialogIconColor.yellow;
      break;
    case 'CLOSED':
      color = DialogIconColor.black;
      break;
    default:
      return '';
  }
  return color;
};
const getPriorityTicket = (status: string) => {
  let color = '';
  switch (status) {
    case 'LOW':
      color = DialogIconColor.blue;
      break;
    case 'MEDIUM':
      color = DialogIconColor.yellow;
      break;
    case 'HIGH':
      color = DialogIconColor.error;
      break;
    default:
      return '';
  }
  return color;
};

export { getBackgroundColor, getCellTitle, getStatusTicket, getPriorityTicket };
