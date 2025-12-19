import { Doc } from 'fyo/model/doc';
import { RolePermissions } from 'models/baseModels/RolePermissions/RolePermissions';

export class Role extends Doc {
  name?: string;
  permissions?: RolePermissions;
}
