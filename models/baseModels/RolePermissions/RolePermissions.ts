import { Doc } from 'fyo/model/doc';

export class RolePermissions extends Doc {
  documentType?: string;
  readAccess?: boolean;
  writeAccess?: boolean;
  deleteAccess?: boolean;
  submitAccess?: boolean;
  cancelAccess?: boolean;
}
