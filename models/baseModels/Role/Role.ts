import { Doc } from 'fyo/model/doc';
import { RolePermission } from 'models/baseModels/RolePermission/RolePermission';

export class Role extends Doc {
  roleName?: string;
  permissions?: RolePermission[];
}
