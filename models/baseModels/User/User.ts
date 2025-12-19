import { Doc } from 'fyo/model/doc';
import { Role } from 'models/baseModels/Role/Role';
import { ModelNameEnum, UserAction } from 'models/types';

export class User extends Doc {
  authName?: string;
  authPass?: string;
  name?: string;
  role?: Role;

  // TODO: implement login
  async login(name: string, pass: string) {
    if (name === pass) {
      return Promise.resolve();
    } else {
      return Promise.reject();
    }
  }

  // TODO: implement logout
  async logout() {
    return Promise.resolve();
  }

  /** Check whether the user is able to do certain action
   *  on a schema/doc.
   */
  async isAbleTo(action: UserAction, schemaName: string) {
    if (this.name === 'Administrator') {
      return true;
    }

    if (!this.role) return false;

    const roleDoc = (await this.fyo.doc.getDoc(
      ModelNameEnum.Role,
      this.role.name
    )) as Role;

    if (!roleDoc) return false;

    const permissionFieldName = `${action}Access`;
    const permissionEntry = roleDoc.permissions;

    if (permissionEntry?.documentType !== schemaName) return false;

    return !!permissionEntry[permissionFieldName];
  }
}
