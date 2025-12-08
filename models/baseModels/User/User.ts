import { Doc } from 'fyo/model/doc';
import { ModelNameEnum, UserAction } from 'models/types';
import { Role } from 'models/baseModels/Role/Role';

export class User extends Doc {
  email?: string;
  username?: string;
  password?: string;
  role?: string;
  isSuperAdmin?: boolean;

  async login(password: string): Promise<boolean> {
    // TODO: Implement password hashing
    return this.password === password;
  }

  async ableTo(action: UserAction, schemaName: string): Promise<boolean> {
    if (this.isSuperAdmin) return true;
    if (!this.role) return false;

    const roleDoc = (await this.fyo.doc.getDoc(
      ModelNameEnum.Role,
      this.role
    )) as Role;
    if (!roleDoc) return false;

    const permissionFieldName = `${action}Access`;
    const permissionEntry = roleDoc.permissions?.find(
      (p) => p.documentType === schemaName
    );

    return permissionEntry ? !!permissionEntry[permissionFieldName] : false;
  }
}
