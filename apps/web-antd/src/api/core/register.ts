import { requestClient } from '#/api/request';

export namespace RegisterApi {
  export interface RegisterParams {
    username: string;
    account: string;
    code: string;
    password: string;
    organizationId: number[][];
  }

  export interface OrgNode {
    id: number;
    code: string;
    name: string;
    level: number;
    parentId: number;
    children?: OrgNode[];
  }
}

/** 发送邮箱验证码 */
export function sendEmailCodeApi(email: string) {
  return requestClient.get('/v1/Satff/Emailcode', { params: { email } });
}

/** 注册 */
export function registerApi(data: RegisterApi.RegisterParams) {
  return requestClient.post('/v1/Satff/Register', data);
}

/** 获取组织架构树（无需认证，返回嵌套树结构） */
export async function getOrgTreeApi() {
  const flatList = await requestClient.get<RegisterApi.OrgNode[]>(
    '/v1/Organizationstructure/GetAllOrganizationstructure',
    { params: { isGetToken: false } },
  );
  return buildTree(flatList);
}

function buildTree(flatList: RegisterApi.OrgNode[]): RegisterApi.OrgNode[] {
  const map = new Map<number, RegisterApi.OrgNode>();
  const roots: RegisterApi.OrgNode[] = [];

  for (const item of flatList) {
    map.set(item.id, { ...item, children: [] });
  }

  for (const item of flatList) {
    const node = map.get(item.id);
    if (!node) continue;
    const parent = map.get(item.parentId);
    if (item.parentId === 0 || !parent) {
      roots.push(node);
    } else if (parent.children) {
      parent.children.push(node);
    }
  }

  return roots;
}
